#!/usr/bin/env python3
"""Submit URLs from sitemap.xml (or explicit --url args) to IndexNow."""

from __future__ import annotations

import argparse
import json
import os
import re
import sys
import urllib.error
import urllib.request
import xml.etree.ElementTree as ET
from pathlib import Path

HOST = "agent-engine-optimization.com"
ENDPOINT = "https://api.indexnow.org/indexnow"
SM_NS = {"sm": "http://www.sitemaps.org/schemas/sitemap/0.9"}
KEY_RE = re.compile(r"^[0-9a-f]{32}$")
BATCH_SIZE = 10_000


def detect_key(repo_root: Path) -> str:
    env_key = os.environ.get("INDEXNOW_KEY", "").strip()
    if env_key:
        if not KEY_RE.match(env_key):
            raise ValueError("INDEXNOW_KEY must be a 32-character lowercase hex string.")
        return env_key
    candidates = [
        p for p in (repo_root / "static").glob("*.txt") if KEY_RE.match(p.stem)
    ]
    if len(candidates) != 1:
        raise RuntimeError(
            f"Expected exactly 1 IndexNow key file in static/, found {len(candidates)}."
        )
    key = candidates[0].read_text(encoding="utf-8").strip()
    if key != candidates[0].stem:
        raise RuntimeError(
            f"Key file {candidates[0].name} contents do not match filename."
        )
    return key


def fetch_xml(url: str) -> bytes:
    req = urllib.request.Request(
        url, headers={"User-Agent": "agent-engine-optimization-indexnow/1.0"}
    )
    with urllib.request.urlopen(req, timeout=30) as resp:
        return resp.read()


def collect_sitemap_urls(source: str, is_url: bool) -> list[str]:
    urls: list[str] = []
    seen: set[str] = set()

    def walk(src: str) -> None:
        raw = fetch_xml(src) if is_url else Path(src).read_bytes()
        root = ET.fromstring(raw)
        for sub in root.findall("sm:sitemap/sm:loc", SM_NS):
            loc = (sub.text or "").strip()
            if not loc:
                continue
            if is_url:
                walk(loc)
            else:
                rel = loc.replace(f"https://{HOST}/", "")
                walk(str(Path(src).parent / rel))
        for loc_el in root.findall("sm:url/sm:loc", SM_NS):
            loc = (loc_el.text or "").strip()
            if loc and loc not in seen:
                seen.add(loc)
                urls.append(loc)

    walk(source)
    return urls


def submit_batch(key: str, urls: list[str], dry_run: bool) -> int:
    payload = {
        "host": HOST,
        "key": key,
        "keyLocation": f"https://{HOST}/{key}.txt",
        "urlList": urls,
    }
    if dry_run:
        print(
            f"[dry-run] Would POST {len(urls)} URLs to {ENDPOINT} "
            f"(keyLocation={payload['keyLocation']})"
        )
        return 200

    body = json.dumps(payload).encode("utf-8")
    req = urllib.request.Request(
        ENDPOINT,
        data=body,
        headers={"Content-Type": "application/json; charset=utf-8"},
        method="POST",
    )
    try:
        with urllib.request.urlopen(req, timeout=30) as resp:
            print(f"IndexNow submitted {len(urls)} URLs -> HTTP {resp.status}")
            return resp.status
    except urllib.error.HTTPError as err:
        detail = err.read().decode("utf-8", errors="replace")[:500]
        print(
            f"ERROR: IndexNow returned HTTP {err.code} for {len(urls)} URLs: {detail}",
            file=sys.stderr,
        )
        return err.code


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument(
        "--sitemap-url",
        default="",
        help="Live sitemap index URL to fetch recursively (e.g. https://agent-engine-optimization.com/sitemap.xml).",
    )
    parser.add_argument(
        "--sitemap-file",
        default="",
        help="Local sitemap.xml path (defaults to public/sitemap.xml if no --sitemap-url or --url given).",
    )
    parser.add_argument(
        "--url",
        action="append",
        dest="urls",
        default=[],
        help="Explicit URL to submit (repeatable).",
    )
    parser.add_argument("--dry-run", action="store_true")
    args = parser.parse_args()

    repo_root = Path(__file__).resolve().parent.parent
    key = detect_key(repo_root)

    if args.urls:
        urls = list(dict.fromkeys(args.urls))
    elif args.sitemap_url:
        urls = collect_sitemap_urls(args.sitemap_url, is_url=True)
    else:
        sm_path = Path(args.sitemap_file) if args.sitemap_file else repo_root / "public" / "sitemap.xml"
        urls = collect_sitemap_urls(str(sm_path), is_url=False)

    # IndexNow accepts only URLs on the same host
    urls = [u for u in urls if u.startswith(f"https://{HOST}/")]
    if not urls:
        print("No matching URLs found to submit.", file=sys.stderr)
        return 1

    ok = True
    for i in range(0, len(urls), BATCH_SIZE):
        status = submit_batch(key, urls[i : i + BATCH_SIZE], dry_run=args.dry_run)
        if status not in (200, 202):
            ok = False

    return 0 if ok else 1


if __name__ == "__main__":
    raise SystemExit(main())

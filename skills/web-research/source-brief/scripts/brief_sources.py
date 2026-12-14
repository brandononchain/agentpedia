#!/usr/bin/env python3
"""Build a source brief table from pasted titles, URLs, and claims."""
from __future__ import annotations
import argparse
from pathlib import Path

def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('sources', type=Path)
    args = parser.parse_args()
    items = []
    cur = {}
    for line in args.sources.read_text(encoding='utf-8').splitlines():
        if not line.strip():
            continue
        key, _, value = line.partition('=')
        cur[key] = value
        if set(cur) >= {'title','url','claim'}:
            items.append(cur)
            cur = {}
    print(f'sources={len(items)}')
    for item in items:
        print(f'title={item["title"]}')
        print(f'has_url={"yes" if item["url"].startswith("http") else "no"}')
    print('fetches=no')
    print('invents_sources=no')

if __name__ == '__main__':
    main()

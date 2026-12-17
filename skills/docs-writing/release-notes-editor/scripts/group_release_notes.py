#!/usr/bin/env python3
"""Group release note lines by type. Does not publish a release."""
from __future__ import annotations
import argparse, re
from pathlib import Path

LINE = re.compile(r'^type=(?P<type>\S+)\s+text=(?P<text>.+)$')

def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('changes', type=Path)
    args = parser.parse_args()
    rows = [LINE.match(line).groupdict() for line in args.changes.read_text(encoding='utf-8').splitlines() if line.strip()]
    counts = {}
    for row in rows:
        counts[row['type']] = counts.get(row['type'], 0) + 1
    print(f'changes={len(rows)}')
    for key in sorted(counts):
        print(f'{key}={counts[key]}')
    print(f'has_breaking={"yes" if counts.get("breaking") else "no"}')
    print('publishes=no')

if __name__ == '__main__':
    main()

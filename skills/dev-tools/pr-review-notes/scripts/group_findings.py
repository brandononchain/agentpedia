#!/usr/bin/env python3
"""Group PR review findings by severity. Does not approve or merge."""
from __future__ import annotations
import argparse, re
from pathlib import Path

LINE = re.compile(r'^severity=(?P<sev>\S+)\s+path=(?P<path>\S+)\s+note=(?P<note>.+)$')

def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('findings', type=Path)
    args = parser.parse_args()
    rows = []
    for line in args.findings.read_text(encoding='utf-8').splitlines():
        if not line.strip():
            continue
        m = LINE.match(line)
        if not m:
            raise SystemExit(f'bad line: {line}')
        rows.append(m.groupdict())
    blocking = [r for r in rows if r['sev'] == 'blocking']
    nits = [r for r in rows if r['sev'] == 'nit']
    print(f'findings={len(rows)}')
    print(f'blocking={len(blocking)}')
    print(f'nits={len(nits)}')
    print(f'ready_to_merge={"no" if blocking else "yes"}')
    print('approves=no')
    print('merges=no')

if __name__ == '__main__':
    main()

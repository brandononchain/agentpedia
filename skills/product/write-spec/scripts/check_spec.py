#!/usr/bin/env python3
"""Check a product spec stub for problem, goal, non-goal, success."""
from __future__ import annotations
import argparse
from pathlib import Path

REQUIRED = ['problem','goal','non_goal','success']

def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('spec', type=Path)
    args = parser.parse_args()
    fields = {}
    for line in args.spec.read_text(encoding='utf-8').splitlines():
        if '=' in line:
            k,_,v = line.partition('=')
            fields[k.strip()] = v.strip()
    missing = [k for k in REQUIRED if not fields.get(k)]
    print(f'fields={len(fields)}')
    print(f'missing={len(missing)}')
    print(f'ready={"yes" if not missing else "no"}')
    print('ships_code=no')

if __name__ == '__main__':
    main()

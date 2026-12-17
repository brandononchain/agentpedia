#!/usr/bin/env python3
"""Check discovery notes for pain, buyer, budget, next step. Does not CRM-write."""
from __future__ import annotations
import argparse
from pathlib import Path

REQUIRED = ['pain','buyer','budget','next_step']

def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('call', type=Path)
    args = parser.parse_args()
    fields = {}
    for line in args.call.read_text(encoding='utf-8').splitlines():
        if '=' in line:
            k,_,v = line.partition('=')
            fields[k.strip()] = v.strip()
    missing = [k for k in REQUIRED if not fields.get(k)]
    print(f'fields={len(fields)}')
    print(f'missing={len(missing)}')
    print(f'has_competitor={"yes" if fields.get("competitor") else "no"}')
    print(f'ready={"yes" if not missing else "no"}')
    print('writes_crm=no')

if __name__ == '__main__':
    main()

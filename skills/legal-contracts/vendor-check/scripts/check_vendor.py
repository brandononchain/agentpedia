#!/usr/bin/env python3
"""Score a vendor paste against required diligence fields. Not legal advice."""
from __future__ import annotations
import argparse
from pathlib import Path

REQUIRED = ['name','dpa','subprocessors','security_page','breach_notice_days','data_location']

def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('vendor', type=Path)
    args = parser.parse_args()
    fields = {}
    for line in args.vendor.read_text(encoding='utf-8').splitlines():
        if '=' in line:
            k, _, v = line.partition('=')
            fields[k.strip()] = v.strip()
    missing = [k for k in REQUIRED if k not in fields or fields[k] in {'','no','missing'}]
    print(f'fields={len(fields)}')
    print(f'missing={len(missing)}')
    for key in missing:
        print(f'missing_field={key}')
    print(f'ready={"yes" if not missing else "no"}')
    print('legal_advice=no')
    print('signs_contract=no')

if __name__ == '__main__':
    main()

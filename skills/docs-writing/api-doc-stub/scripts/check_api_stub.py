#!/usr/bin/env python3
"""Check an API doc stub has method, path, auth, params, and errors."""
from __future__ import annotations
import argparse
from pathlib import Path

REQUIRED = ['method','path','auth','params','errors']

def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('endpoint', type=Path)
    args = parser.parse_args()
    fields = {}
    for line in args.endpoint.read_text(encoding='utf-8').splitlines():
        if '=' in line:
            k,_,v = line.partition('=')
            fields[k.strip()] = v.strip()
    missing = [k for k in REQUIRED if not fields.get(k)]
    print(f'fields={len(fields)}')
    print(f'missing={len(missing)}')
    print(f'method={fields.get("method","")}')
    print(f'path={fields.get("path","")}')
    print(f'ready={"yes" if not missing else "no"}')
    print('calls_api=no')

if __name__ == '__main__':
    main()

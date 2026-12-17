#!/usr/bin/env python3
"""Check pricing plan lines for name, price, and includes. Does not publish."""
from __future__ import annotations
import argparse, re
from pathlib import Path

LINE = re.compile(r'^plan=(?P<plan>.+?)\s+price=(?P<price>\S+)\s+includes=(?P<includes>.+)$')

def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('plans', type=Path)
    args = parser.parse_args()
    rows = [LINE.match(line).groupdict() for line in args.plans.read_text(encoding='utf-8').splitlines() if line.strip()]
    missing_price = sum(1 for r in rows if not r['price'])
    print(f'plans={len(rows)}')
    print(f'missing_price={missing_price}')
    print(f'has_free={"yes" if any(r["plan"].lower()=="free" for r in rows) else "no"}')
    print('publishes=no')
    print('invents_discounts=no')

if __name__ == '__main__':
    main()

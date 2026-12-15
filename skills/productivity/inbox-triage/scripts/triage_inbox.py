#!/usr/bin/env python3
"""Bucket inbox rows into now, later, or archive. Does not send mail."""
from __future__ import annotations
import argparse, re
from pathlib import Path

LINE = re.compile(r'^from=(?P<frm>\S+)\s+subject=(?P<sub>.+)$')

def bucket(frm: str, sub: str) -> str:
    lower = (frm + ' ' + sub).lower()
    if any(w in lower for w in ('invoice','due','need','by friday','asap','urgent')):
        return 'now'
    if any(w in lower for w in ('digest','newsletter','unsubscribe','promo')):
        return 'archive'
    return 'later'

def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('inbox', type=Path)
    args = parser.parse_args()
    rows = [LINE.match(line).groupdict() for line in args.inbox.read_text(encoding='utf-8').splitlines() if line.strip()]
    counts = {'now':0,'later':0,'archive':0}
    for row in rows:
        b = bucket(row['frm'], row['sub'])
        counts[b] += 1
        print(f'bucket={b}')
    print(f'messages={len(rows)}')
    for key, value in counts.items():
        print(f'{key}={value}')
    print('sends_mail=no')

if __name__ == '__main__':
    main()

#!/usr/bin/env python3
"""Bucket support tickets into reply, wait, bug, or billing. Does not reply."""
from __future__ import annotations
import argparse, re
from pathlib import Path

def bucket(text: str) -> str:
    lower = text.lower()
    if any(w in lower for w in ('refund','invoice','billing','charge')):
        return 'billing' if 'policy' in lower else 'wait'
    if any(w in lower for w in ('broken','does nothing','error','bug','crash','stopped working')):
        return 'bug'
    if any(w in lower for w in ('how do','help center','docs','reset')):
        return 'reply'
    return 'wait'

def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('tickets', type=Path)
    parser.add_argument('--policy-present', choices=['yes','no'], default='no')
    args = parser.parse_args()
    rows = []
    for line in args.tickets.read_text(encoding='utf-8').splitlines():
        m = re.match(r'^id=(\S+)\s+text=(.+)$', line)
        if m:
            rows.append((m.group(1), m.group(2)))
    print(f'tickets={len(rows)}')
    for tid, text in rows:
        b = bucket(text)
        if b == 'billing' and args.policy_present == 'no' and 'refund' in text.lower():
            b = 'wait'
        print(f'{tid}={b}')
    print('drafts_reply=no')
    print('approves_refund=no')

if __name__ == '__main__':
    main()

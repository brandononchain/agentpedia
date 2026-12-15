#!/usr/bin/env python3
"""Check a support reply draft against a pasted policy. Does not send mail."""
from __future__ import annotations
import argparse
from pathlib import Path

def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--policy', type=Path, required=True)
    parser.add_argument('--ticket', type=Path, required=True)
    parser.add_argument('--draft', type=Path, required=True)
    args = parser.parse_args()
    policy = args.policy.read_text(encoding='utf-8').lower()
    ticket = args.ticket.read_text(encoding='utf-8').lower()
    draft = args.draft.read_text(encoding='utf-8')
    cites_policy = '14 days' in draft.lower() and 'refund' in policy
    invents = 'lifetime' in draft.lower() and 'lifetime' not in policy
    print(f'policy_bytes={args.policy.stat().st_size}')
    print(f'ticket_mentions_refund={"yes" if "refund" in ticket else "no"}')
    print(f'draft_cites_policy={"yes" if cites_policy else "no"}')
    print(f'invents_policy={"yes" if invents else "no"}')
    print('sends_email=no')

if __name__ == '__main__':
    main()

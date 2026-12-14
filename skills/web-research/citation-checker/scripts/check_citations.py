#!/usr/bin/env python3
"""Mark draft claims supported or unsupported against one pasted source."""
from __future__ import annotations
import argparse
from pathlib import Path

def tokens(text: str) -> set[str]:
    return {t.lower() for t in text.replace('%',' percent').split() if len(t) > 2}

def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--draft', type=Path, required=True)
    parser.add_argument('--source', type=Path, required=True)
    args = parser.parse_args()
    draft = [line.strip() for line in args.draft.read_text(encoding='utf-8').splitlines() if line.strip()]
    source = args.source.read_text(encoding='utf-8')
    source_tok = tokens(source)
    print(f'claims={len(draft)}')
    supported = unsupported = 0
    for claim in draft:
        overlap = tokens(claim) & source_tok
        # require enough overlapping content words
        label = 'supported' if len(overlap) >= 4 else 'unsupported'
        if label == 'supported':
            supported += 1
        else:
            unsupported += 1
        print(f'claim_status={label}')
    print(f'supported={supported}')
    print(f'unsupported={unsupported}')
    print('uses_outside_source=no')

if __name__ == '__main__':
    main()

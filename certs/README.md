# Certificates

`records/<id>.json` is the claim: tier, source commit, content digest, issue date, and an optional human review.

`checks/<id>.json` is the manifest `tools/verify_checks.py` runs. Checks live outside the skill folder so they do not change the entry digest.

The digest hashes the entry directory. It covers the instructions and the assets. Two catalog fields in the frontmatter are left out before hashing: `category` and `subshelf`, on a skill's `metadata` block or at the top of an agent manifest. The shelf number, the order of sub-shelves, and the call number live in `skills/<shelf>/category.json`, which is outside the entry directory, so a reorder does not change the digest. Editing a step, a script, a reference, or any other file still does.

`results/<id>.json` is a harness result. Commit one only after the harness writes it. Do not hand-edit `ok` or the stdout.

The catalog build issues a Listed record for every skill with a skill-lint score of 100, and for every agent whose bundled skills all score 100, including an entry the static audit puts on hold so the badge can say so. Listing still requires the audit status to be anything but on hold. A Listed record is updated to the current digest when that gate still passes. Verified and Certified go re-check pending when the digest changes. The build refuses a Verified or Certified claim that lacks a matching passing result. Certified also requires `review.reviewer`, `review.date`, and `review.notes`, and the reviewer cannot be the recorded author.

## Verified checks

Manifests live in `checks/`. Run them with:

```bash
python3 tools/verify_checks.py --write
```

The harness copies each entry into a disposable sandbox: scrubbed environment (no secrets), blocked sockets unless the manifest sets `"network": true`, a timeout, and a memory ceiling. A passing run writes `results/<id>.json` and promotes the record to Verified. A failing run keeps or returns the record to Listed.

## Certified review

Verified entries waiting for a human review are listed at `/review-queue` and by:

```bash
python3 tools/review.py queue
python3 tools/review.py show csv-profile
python3 tools/review.py approve csv-profile --reviewer brandon --notes "security … scope … boundaries …"
```

The checklist is `data/review-checklist.json`. Approval is the CLI or a PR that edits the record. There is no public form. Do not invent a Certified review in automation.

## Signing

Certificates stay published when `AGENTPEDIA_SIGNING_KEY` is absent: every record is clearly `signed: false` with a null signature. When the secret exists, the same build path signs automatically.

```bash
python3 tools/signing_keygen.py
```

That writes `agentpedia-signing-key.txt` (mode 600, gitignored) and `certs/public-key.json`. The private file is a base64 32-byte seed. The command prints the paths and does not print the key. Commit the public JSON only. `node tools/gen_signing_key.mjs` still writes a PEM if you prefer that form.

Owner steps to turn signing on:

1. Run `python3 tools/signing_keygen.py` (or `node tools/gen_signing_key.mjs` for PEM).
2. Commit only `certs/public-key.json`.
3. Set `AGENTPEDIA_SIGNING_KEY` on Vercel (Production and Preview) and as a GitHub Actions secret if a workflow should sign.
4. Redeploy. The build fails if the secret’s public key does not match the pinned file.
5. Confirm with `python3 tools/verify_certificate.py https://agentpedia.sh/cert/skill-csv-profile.json` (exit 0 matches, exit 2 means unsigned, exit 1 means mismatch).

`npm run build` runs `tools/cert_sign.mjs` after the catalog. With the secret set, every `/cert/<id>.json` gets an Ed25519 signature over the canonical payload. Without it, badges and pages still publish and say the record is unsigned.

The public key is served at `https://agentpedia.sh/.well-known/agentpedia-signing-key.json`. That origin comes from `config/site.json`.

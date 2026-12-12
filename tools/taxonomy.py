"""Load and validate the hierarchical Agentpedia taxonomy.

data/taxonomy.json is the source of truth for domains, shelves, and
sub-shelves. skills/<shelf>/category.json mirrors shelf rows for tools that
still read the filesystem. Adding a shelf is a taxonomy data entry; create
skills/<slug>/ only when the first entry lands.
"""

from __future__ import annotations

import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
TAXONOMY_PATH = ROOT / "data" / "taxonomy.json"
SKILLS_DIR = ROOT / "skills"

try:
    from skill_lint.shelf_case import shelf_label_error
except ImportError:  # pragma: no cover - when skill-lint is not on path yet
    def shelf_label_error(label: str) -> str | None:  # type: ignore[misc]
        return None


def load_taxonomy(path: Path = TAXONOMY_PATH) -> dict:
    if not path.is_file():
        raise SystemExit(f"missing taxonomy at {path}")
    try:
        data = json.loads(path.read_text(encoding="utf-8"))
    except json.JSONDecodeError as exc:
        raise SystemExit(f"invalid JSON in {path}: {exc}") from exc
    if not isinstance(data, dict):
        raise SystemExit(f"{path} must be an object")
    return data


def validate_taxonomy(data: dict, skills_dir: Path = SKILLS_DIR) -> list[dict]:
    """Return shelf records ready for the catalog. Raise SystemExit on errors."""
    problems: list[str] = []
    domains_raw = data.get("domains")
    shelves_raw = data.get("shelves")
    if not isinstance(domains_raw, list) or not domains_raw:
        raise SystemExit("taxonomy needs a non-empty domains list")
    if not isinstance(shelves_raw, list) or not shelves_raw:
        raise SystemExit("taxonomy needs a non-empty shelves list")

    domains: list[dict] = []
    domain_slugs: set[str] = set()
    domain_numbers: set[int] = set()
    for index, item in enumerate(domains_raw, start=1):
        if not isinstance(item, dict):
            problems.append(f"domain {index} is not an object")
            continue
        slug = str(item.get("slug") or "").strip()
        label = str(item.get("label") or "").strip()
        description = str(item.get("description") or "").strip()
        number = item.get("number")
        shelf_ids = item.get("shelves")
        if not slug or not label or not description:
            problems.append(f"domain {index} needs slug, label, and description")
            continue
        reason = shelf_label_error(label)
        if reason:
            problems.append(f"domain {slug} label is not title case: {reason}")
        if not isinstance(number, int) or number < 1:
            problems.append(f"domain {slug} needs a positive integer number")
        elif number in domain_numbers:
            problems.append(f"domain number {number} is repeated")
        else:
            domain_numbers.add(number)
        if slug in domain_slugs:
            problems.append(f"domain slug {slug} is repeated")
        else:
            domain_slugs.add(slug)
        if not isinstance(shelf_ids, list):
            problems.append(f"domain {slug} needs a shelves list")
            shelf_ids = []
        domains.append(
            {
                "slug": slug,
                "label": label,
                "description": description,
                "number": number if isinstance(number, int) else 0,
                "shelves": [str(s).strip() for s in shelf_ids if str(s).strip()],
            }
        )

    shelves: list[dict] = []
    shelf_slugs: set[str] = set()
    shelf_numbers: set[int] = set()
    aliases_seen: dict[str, str] = {}
    for index, item in enumerate(shelves_raw, start=1):
        if not isinstance(item, dict):
            problems.append(f"shelf {index} is not an object")
            continue
        slug = str(item.get("slug") or "").strip()
        label = str(item.get("label") or "").strip()
        blurb = str(item.get("blurb") or "").strip()
        number = item.get("number")
        domain = str(item.get("domain") or "").strip()
        aliases = item.get("aliases") or []
        raw_subs = item.get("subshelves")
        if not slug or not label or not blurb or not domain:
            problems.append(f"shelf {index} needs slug, label, blurb, and domain")
            continue
        if domain not in domain_slugs:
            problems.append(f"shelf {slug} domain {domain} is unknown")
        reason = shelf_label_error(label)
        if reason:
            problems.append(f"shelf {slug} label is not title case: {reason}")
        if not isinstance(number, int) or number < 1:
            problems.append(f"shelf {slug} needs a positive integer number")
        elif number in shelf_numbers:
            problems.append(f"shelf number {number} is repeated")
        else:
            shelf_numbers.add(number)
        if slug in shelf_slugs:
            problems.append(f"shelf slug {slug} is repeated")
        else:
            shelf_slugs.add(slug)
        if slug in aliases_seen:
            problems.append(f"shelf slug {slug} collides with an alias of {aliases_seen[slug]}")
        if not isinstance(aliases, list):
            problems.append(f"shelf {slug} aliases must be a list")
            aliases = []
        clean_aliases: list[str] = []
        for alias in aliases:
            alias_s = str(alias or "").strip()
            if not alias_s:
                continue
            if alias_s == slug:
                problems.append(f"shelf {slug} lists itself as an alias")
                continue
            if alias_s in aliases_seen or alias_s in shelf_slugs:
                problems.append(f"alias {alias_s} on {slug} collides with {aliases_seen.get(alias_s, alias_s)}")
                continue
            aliases_seen[alias_s] = slug
            clean_aliases.append(alias_s)
        if not isinstance(raw_subs, list) or not raw_subs:
            problems.append(f"shelf {slug} needs a non-empty subshelves list")
            continue
        subshelves = []
        seen_sub: set[str] = set()
        for sub_index, sub in enumerate(raw_subs, start=1):
            if not isinstance(sub, dict):
                problems.append(f"shelf {slug} subshelf {sub_index} is not an object")
                continue
            sub_slug = str(sub.get("slug") or "").strip()
            sub_label = str(sub.get("label") or "").strip()
            description = str(sub.get("description") or "").strip()
            if not sub_slug or not sub_label or not description:
                problems.append(f"shelf {slug} subshelf {sub_index} needs slug, label, and description")
                continue
            if sub_slug in seen_sub:
                problems.append(f"shelf {slug} repeats subshelf {sub_slug}")
                continue
            seen_sub.add(sub_slug)
            sub_reason = shelf_label_error(sub_label)
            if sub_reason:
                problems.append(f"shelf {slug} subshelf {sub_slug} is not title case: {sub_reason}")
            subshelves.append(
                {
                    "slug": sub_slug,
                    "label": sub_label,
                    "description": description,
                    "number": sub_index,
                    "skills": 0,
                    "agents": 0,
                }
            )
        shelves.append(
            {
                "id": slug,
                "label": label,
                "blurb": blurb,
                "number": number if isinstance(number, int) else 0,
                "domain": domain,
                "aliases": clean_aliases,
                "subshelves": subshelves,
                "count": 0,
                "agentCount": 0,
            }
        )

    # Domain membership: every shelf listed, no orphans, no unknown refs
    listed: set[str] = set()
    for domain in domains:
        for shelf_id in domain["shelves"]:
            if shelf_id not in shelf_slugs:
                problems.append(f"domain {domain['slug']} lists unknown shelf {shelf_id}")
            if shelf_id in listed:
                problems.append(f"shelf {shelf_id} is listed under more than one domain")
            listed.add(shelf_id)
    for shelf in shelves:
        if shelf["id"] not in listed:
            problems.append(f"shelf {shelf['id']} is an orphan (not listed under its domain)")
        elif shelf["domain"] not in domain_slugs:
            problems.append(f"shelf {shelf['id']} has unknown domain {shelf['domain']}")
        else:
            domain = next(d for d in domains if d["slug"] == shelf["domain"])
            if shelf["id"] not in domain["shelves"]:
                problems.append(f"shelf {shelf['id']} domain is {shelf['domain']} but that domain does not list it")

    # category.json mirrors must match when present
    if skills_dir.is_dir():
        for folder in sorted(path for path in skills_dir.iterdir() if path.is_dir()):
            meta_path = folder / "category.json"
            if not meta_path.is_file():
                # skill trees without taxonomy membership are orphans
                if any(child.is_dir() and (child / "SKILL.md").is_file() for child in folder.iterdir()):
                    if folder.name not in shelf_slugs:
                        problems.append(f"skills/{folder.name}/ has entries but no taxonomy shelf")
                continue
            shelf = next((item for item in shelves if item["id"] == folder.name), None)
            if shelf is None:
                problems.append(f"{meta_path.relative_to(ROOT)} has no matching taxonomy shelf")
                continue
            try:
                mirror = json.loads(meta_path.read_text(encoding="utf-8"))
            except json.JSONDecodeError as exc:
                problems.append(f"invalid JSON in {meta_path}: {exc}")
                continue
            if str(mirror.get("label") or "") != shelf["label"]:
                problems.append(f"{meta_path.relative_to(ROOT)} label must match taxonomy ({shelf['label']})")
            if str(mirror.get("blurb") or "") != shelf["blurb"]:
                problems.append(f"{meta_path.relative_to(ROOT)} blurb must match taxonomy")
            if mirror.get("number") != shelf["number"]:
                problems.append(f"{meta_path.relative_to(ROOT)} number must match taxonomy ({shelf['number']})")
            mirror_subs = mirror.get("subshelves") or []
            expected = [{"slug": s["slug"], "label": s["label"], "description": s["description"]} for s in shelf["subshelves"]]
            got = []
            if isinstance(mirror_subs, list):
                for sub in mirror_subs:
                    if isinstance(sub, dict):
                        got.append(
                            {
                                "slug": str(sub.get("slug") or ""),
                                "label": str(sub.get("label") or ""),
                                "description": str(sub.get("description") or ""),
                            }
                        )
            if got != expected:
                problems.append(f"{meta_path.relative_to(ROOT)} subshelves must match taxonomy")

    if problems:
        for problem in problems:
            print(f"error: {problem}", file=__import__("sys").stderr)
        raise SystemExit(1)

    domains.sort(key=lambda item: item["number"])
    shelves.sort(key=lambda item: item["number"])
    # Attach domain labels for catalog consumers
    domain_by_slug = {item["slug"]: item for item in domains}
    for shelf in shelves:
        domain = domain_by_slug[shelf["domain"]]
        shelf["domainLabel"] = domain["label"]
        shelf["domainNumber"] = domain["number"]
    return {"domains": domains, "shelves": shelves}


def shelf_by_id(taxonomy: dict, shelf_id: str) -> dict | None:
    for shelf in taxonomy["shelves"]:
        if shelf["id"] == shelf_id:
            return shelf
        if shelf_id in shelf.get("aliases", []):
            return shelf
    return None


def write_category_mirror(shelf: dict, skills_dir: Path = SKILLS_DIR) -> Path:
    """Write skills/<slug>/category.json from a taxonomy shelf row."""
    folder = skills_dir / shelf["id"]
    folder.mkdir(parents=True, exist_ok=True)
    payload = {
        "label": shelf["label"],
        "blurb": shelf["blurb"],
        "number": shelf["number"],
        "subshelves": [
            {"slug": s["slug"], "label": s["label"], "description": s["description"]}
            for s in shelf["subshelves"]
        ],
    }
    path = folder / "category.json"
    path.write_text(json.dumps(payload, indent=2) + "\n", encoding="utf-8")
    return path


def occupied_shelves(shelves: list[dict]) -> list[dict]:
    """Shelves that have at least one skill or agent (for browse pages)."""
    return [shelf for shelf in shelves if shelf.get("count", 0) + shelf.get("agentCount", 0) > 0]

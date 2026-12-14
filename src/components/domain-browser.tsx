import Link from "next/link";
import type { CatalogDomain, CatalogShelf } from "@/lib/catalog";

const TOP_SHELVES = 4;

function topShelves(shelves: CatalogShelf[]) {
  return [...shelves]
    .filter((shelf) => shelf.count + shelf.agentCount > 0)
    .sort((a, b) => b.count - a.count || a.number - b.number || a.label.localeCompare(b.label))
    .slice(0, TOP_SHELVES);
}

export function DomainBrowser({
  domains,
  shelves,
}: {
  domains: CatalogDomain[];
  shelves: CatalogShelf[];
}) {
  const ordered = [...domains].sort((a, b) => a.number - b.number || a.label.localeCompare(b.label));

  return (
    <div className="domain-browser">
      <header className="domain-browser-head">
        <h2 className="domain-browser-title">Browse by domain</h2>
        <p className="domain-browser-lede">
          Domains group related shelves. Open a domain, pick a shelf, then read a skill.
        </p>
      </header>

      <ul className="domain-card-grid">
        {ordered.map((domain) => {
          const domainShelves = shelves.filter((shelf) => shelf.domain === domain.slug);
          const occupied = domainShelves.filter((shelf) => shelf.count + shelf.agentCount > 0);
          const featured = topShelves(domainShelves);
          const empty = domain.skills === 0 && domain.agents === 0;

          return (
            <li key={domain.slug} className="domain-card" id={`domain-${domain.slug}`}>
              <div className="domain-card-main">
                <h3 className="domain-card-title">
                  <Link href={`/domain/${domain.slug}`}>{domain.label}</Link>
                </h3>
                <p className="domain-card-blurb">{domain.description}</p>
                <p className="domain-card-meta">
                  <span>
                    {domain.skills} {domain.skills === 1 ? "skill" : "skills"}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>
                    {occupied.length} {occupied.length === 1 ? "shelf" : "shelves"}
                    {domainShelves.length > occupied.length
                      ? ` open of ${domainShelves.length}`
                      : ""}
                  </span>
                </p>
              </div>

              {empty ? (
                <p className="domain-card-empty quiet">This domain is being written.</p>
              ) : (
                <ul className="domain-card-shelves">
                  {featured.map((shelf) => (
                    <li key={shelf.id}>
                      <Link href={`/category/${shelf.id}`}>
                        <span className="domain-shelf-name">{shelf.label}</span>
                        <span className="domain-shelf-count">
                          {shelf.count} {shelf.count === 1 ? "skill" : "skills"}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}

              <p className="domain-card-action">
                <Link href={`/domain/${domain.slug}`}>
                  {empty ? "Preview domain" : `All shelves in ${domain.label}`}
                </Link>
              </p>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

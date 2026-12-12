"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { CatalogDomain, CatalogShelf } from "@/lib/catalog";
import { cn } from "@/lib/utils";

const PAGE_SIZE = 12;

export function ShelfBrowser({
  domains,
  shelves,
}: {
  domains: CatalogDomain[];
  shelves: CatalogShelf[];
}) {
  const [query, setQuery] = useState("");
  const [domainFilter, setDomainFilter] = useState("");
  const [openDomains, setOpenDomains] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(domains.map((domain) => [domain.slug, true])),
  );
  const [pageByDomain, setPageByDomain] = useState<Record<string, number>>({});

  const occupied = useMemo(
    () => shelves.filter((shelf) => shelf.count + shelf.agentCount > 0),
    [shelves],
  );

  const needle = query.trim().toLowerCase();

  const filtered = useMemo(() => {
    return occupied.filter((shelf) => {
      if (domainFilter && shelf.domain !== domainFilter) return false;
      if (!needle) return true;
      const haystack = [
        shelf.id,
        shelf.label,
        shelf.blurb,
        shelf.domain,
        shelf.domainLabel,
        ...(shelf.aliases ?? []),
        ...shelf.subshelves.map((sub) => `${sub.slug} ${sub.label} ${sub.description}`),
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(needle);
    });
  }, [occupied, domainFilter, needle]);

  const grouped = useMemo(() => {
    return domains
      .map((domain) => ({
        domain,
        shelves: filtered
          .filter((shelf) => shelf.domain === domain.slug)
          .sort((a, b) => a.number - b.number || a.label.localeCompare(b.label)),
      }))
      .filter((group) => group.shelves.length > 0);
  }, [domains, filtered]);

  function toggleDomain(slug: string) {
    setOpenDomains((current) => ({ ...current, [slug]: !current[slug] }));
  }

  return (
    <div className="shelf-browser">
      <div className="shelf-browser-controls">
        <label className="sr-only" htmlFor="shelf-filter">
          Filter shelves
        </label>
        <input
          id="shelf-filter"
          className="field shelf-browser-search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Filter shelves by name, domain, or topic"
        />
        <div className="shelf-domain-chips" role="group" aria-label="Domains">
          <button
            type="button"
            className={cn("shelf-domain-chip", !domainFilter && "is-active")}
            aria-pressed={!domainFilter}
            onClick={() => setDomainFilter("")}
          >
            All <span className="quiet">{occupied.length}</span>
          </button>
          {domains.map((domain) => {
            const count = occupied.filter((shelf) => shelf.domain === domain.slug).length;
            if (count === 0) return null;
            return (
              <button
                key={domain.slug}
                type="button"
                className={cn("shelf-domain-chip", domainFilter === domain.slug && "is-active")}
                aria-pressed={domainFilter === domain.slug}
                onClick={() => setDomainFilter(domainFilter === domain.slug ? "" : domain.slug)}
              >
                {domain.label} <span className="quiet">{count}</span>
              </button>
            );
          })}
        </div>
      </div>

      {grouped.length === 0 ? (
        <p className="empty-note">No occupied shelves match that filter.</p>
      ) : (
        <div className="domain-stack">
          {grouped.map(({ domain, shelves: domainShelves }) => {
            const open = openDomains[domain.slug] !== false;
            const page = pageByDomain[domain.slug] ?? 0;
            const pageCount = Math.max(1, Math.ceil(domainShelves.length / PAGE_SIZE));
            const safePage = Math.min(page, pageCount - 1);
            const slice = domainShelves.slice(safePage * PAGE_SIZE, safePage * PAGE_SIZE + PAGE_SIZE);
            const skillTotal = domainShelves.reduce((sum, shelf) => sum + shelf.count, 0);
            return (
              <section key={domain.slug} className="domain-block" id={`domain-${domain.slug}`}>
                <div className="domain-head">
                  <button
                    type="button"
                    className="domain-toggle"
                    aria-expanded={open}
                    onClick={() => toggleDomain(domain.slug)}
                  >
                    <span className="domain-title">{domain.label}</span>
                    <span className="quiet">
                      {domainShelves.length} {domainShelves.length === 1 ? "shelf" : "shelves"} · {skillTotal}{" "}
                      {skillTotal === 1 ? "skill" : "skills"}
                    </span>
                  </button>
                  <p className="domain-blurb quiet">{domain.description}</p>
                </div>
                {open ? (
                  <>
                    <ul className="shelf-grid">
                      {slice.map((category) => (
                        <li key={category.id} id={`shelf-${category.id}`}>
                          <Link href={`/category/${category.id}`}>
                            <span className="shelf-id">
                              <span className="shelf-number">{category.number}</span>
                              <span className="shelf-name">{category.label}</span>
                            </span>
                            <span className="shelf-count">{category.count}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                    {pageCount > 1 ? (
                      <div className="shelf-page-nav">
                        <button
                          type="button"
                          className="text-button"
                          disabled={safePage === 0}
                          onClick={() =>
                            setPageByDomain((current) => ({ ...current, [domain.slug]: safePage - 1 }))
                          }
                        >
                          Previous
                        </button>
                        <span className="quiet">
                          {safePage + 1} / {pageCount}
                        </span>
                        <button
                          type="button"
                          className="text-button"
                          disabled={safePage >= pageCount - 1}
                          onClick={() =>
                            setPageByDomain((current) => ({ ...current, [domain.slug]: safePage + 1 }))
                          }
                        >
                          Next
                        </button>
                      </div>
                    ) : null}
                  </>
                ) : null}
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}

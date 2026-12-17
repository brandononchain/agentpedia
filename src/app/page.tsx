import type { Metadata } from "next";
import Link from "next/link";
import { certificates } from "@/lib/certificates";
import { catalog, getAgent, getSkill, occupiedShelves } from "@/lib/catalog";
import { FaqList } from "@/components/faq-list";
import { JsonLd } from "@/components/json-ld";
import { DomainBrowser } from "@/components/domain-browser";
import { HOME_DEFINITION, HOME_FAQ, HOME_TITLE, homeDescription, homeGraph } from "@/lib/seo";
import { SITE_NAME, SITE_TAGLINE, siteMeta } from "@/lib/site";
import {
  didYouKnow,
  featuredSkill,
  firstSentence,
  MODULE_LIST_PREVIEW,
  SHELF_EXPANSION_DATE,
  SHELF_EXPANSION_IDS,
} from "@/lib/wiki";
import { formatDropDate } from "@/lib/format";

export const metadata: Metadata = siteMeta("/", {
  absoluteTitle: HOME_TITLE,
  description: homeDescription(),
  keywords: ["Agentpedia", "agent skills", "AI agents", "SKILL.md", "encyclopedia", "shelves"],
});

export default function HomePage() {
  const featured = featuredSkill();
  const featuredAgent = featured ? getAgentFor(featured.name) : undefined;
  const latest = catalog.drops[0];
  const facts = didYouKnow();
  const { stats } = catalog;
  const domains = catalog.domains ?? [];
  const visibleShelves = occupiedShelves();
  const domainTotal = stats.domains ?? domains.length;
  const listed = certificates.stats.listed;
  const verified = certificates.stats.verified;

  return (
    <div className="portal">
      <JsonLd data={homeGraph()} />
      <h1 className="portal-name">{SITE_NAME}</h1>
      <p className="portal-tagline">{SITE_TAGLINE}</p>
      <div className="portal-rule" aria-hidden="true" />
      <p className="portal-definition">{HOME_DEFINITION}</p>
      <form className="portal-search" action="/browse" role="search">
        <label htmlFor="q" className="sr-only">
          Search entries
        </label>
        <input id="q" name="q" placeholder="Search skills, agents, and shelves" />
        <button type="submit">Search</button>
      </form>

      <ul className="portal-stats" aria-label="Catalog size">
        <li>
          <span className="portal-stat-value">{stats.skills}</span>
          <span className="portal-stat-label">skills</span>
        </li>
        <li>
          <span className="portal-stat-value">{stats.agents}</span>
          <span className="portal-stat-label">agents</span>
        </li>
        <li>
          <span className="portal-stat-value">{visibleShelves.length}</span>
          <span className="portal-stat-label">shelves</span>
        </li>
        <li>
          <span className="portal-stat-value">{domainTotal}</span>
          <span className="portal-stat-label">domains</span>
        </li>
      </ul>
      <p className="portal-trust quiet">
        Every listed entry scores 100 on lint.
        {listed ? (
          <>
            {" "}
            <Link href="/certification">Certification</Link>
            {verified ? ` · ${verified} verified` : ""}.
          </>
        ) : null}{" "}
        <Link href="/submit">Submit an entry</Link>
      </p>

      <section id="domains" aria-label="Domains">
        <DomainBrowser domains={domains} shelves={catalog.categories} />
      </section>
      {/* Keep legacy shelf anchor for older links */}
      <div id="shelves" className="sr-only" aria-hidden="true" />

      <div className="modules">
        <section>
          <h2>Featured entry</h2>
          {featured ? (
            <div className="module-copy">
              <p>
                <Link href={`/skills/${featured.name}`}>{featured.title}</Link>
                {featuredAgent ? (
                  <>
                    {" "}
                    is bundled by <Link href={`/agents/${featuredAgent.name}`}>{featuredAgent.name}</Link>
                  </>
                ) : null}
                .
              </p>
              <p className="quiet">{firstSentence(featured.description)}</p>
              <p>
                <Link href={`/skills/${featured.name}`}>Read the entry</Link>
              </p>
            </div>
          ) : null}
        </section>

        <section>
          <h2>
            Newly added{latest ? <> <time dateTime={latest.date}>{formatDropDate(latest.date)}</time></> : null}
          </h2>
          {latest?.date === SHELF_EXPANSION_DATE ? (
            <ShelfExpansionPreview />
          ) : latest ? (
            <NewlyAddedPreview latest={latest} />
          ) : (
            <p className="module-copy quiet">No dated entries yet.</p>
          )}
        </section>

        <section className="module-did-you-know">
          <h2>Did you know</h2>
          <FaqList items={facts} className="faq-list module-faq" />
          <p className="module-more">
            <Link href="/lint">How an entry is checked</Link>
          </p>
        </section>
      </div>
      <section className="portal-faq" id="faq">
        <h2 className="section-title">Questions</h2>
        <FaqList items={HOME_FAQ} />
      </section>
    </div>
  );
}

function getAgentFor(name: string) {
  return catalog.agents.find((agent) => agent.skills.includes(name));
}

function ShelfExpansionPreview() {
  const shelves = catalog.categories
    .filter((category) => (SHELF_EXPANSION_IDS as readonly string[]).includes(category.id))
    .sort(
      (a, b) =>
        SHELF_EXPANSION_IDS.indexOf(a.id as (typeof SHELF_EXPANSION_IDS)[number]) -
        SHELF_EXPANSION_IDS.indexOf(b.id as (typeof SHELF_EXPANSION_IDS)[number]),
    );
  const preview = shelves.slice(0, MODULE_LIST_PREVIEW);
  const remaining = shelves.length - preview.length;

  return (
    <div className="module-copy">
      <p>Shelf expansion. Eleven shelves joined the catalog. Each one has three skills and an anchor agent.</p>
      <ul className="module-list module-list-preview">
        {preview.map((category) => (
          <li key={category.id}>
            <Link href={`/category/${category.id}`}>{category.label}</Link>
          </li>
        ))}
      </ul>
      <p className="module-more">
        <Link href={remaining > 0 ? "/entries" : "/changelog"}>
          {remaining > 0 ? `View all (${shelves.length})` : "Recent changes"}
        </Link>
      </p>
    </div>
  );
}

function NewlyAddedPreview({
  latest,
}: {
  latest: { date: string; skills: string[]; agents: string[] };
}) {
  const rows: { key: string; href: string; title: string; meta: string }[] = [];
  for (const name of latest.skills) {
    const skill = getSkill(name);
    if (!skill) continue;
    rows.push({
      key: `skill-${name}`,
      href: `/skills/${skill.name}`,
      title: skill.title,
      meta: skill.categoryLabel,
    });
  }
  for (const name of latest.agents) {
    const agent = getAgent(name);
    if (!agent) continue;
    rows.push({
      key: `agent-${name}`,
      href: `/agents/${agent.name}`,
      title: agent.name,
      meta: "Agent",
    });
  }

  const preview = rows.slice(0, MODULE_LIST_PREVIEW);
  const hasMore = rows.length > MODULE_LIST_PREVIEW;

  return (
    <>
      <ul className="module-list module-list-preview">
        {preview.map((row) => (
          <li key={row.key}>
            <Link href={row.href}>{row.title}</Link>
            <span className="quiet"> {row.meta}</span>
          </li>
        ))}
      </ul>
      <p className="module-more">
        <Link href={hasMore ? "/entries" : "/changelog"}>
          {hasMore ? `View all (${rows.length})` : "Recent changes"}
        </Link>
      </p>
    </>
  );
}

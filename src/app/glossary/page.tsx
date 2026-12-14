import type { Metadata } from "next";
import Link from "next/link";
import { ArticleFrame } from "@/components/article-frame";
import { Contents } from "@/components/contents";
import { catalog } from "@/lib/catalog";
import { SITE_NAME, SITE_ORIGIN, siteMeta } from "@/lib/site";
import { definedTermSetLd, SITE_IDENTITY, SITE_NOT } from "@/lib/structured";

function ShelfLink({ id }: { id: string }) {
  const shelf = catalog.categories.find((item) => item.id === id);
  if (!shelf) return id;
  return <Link href={`/category/${shelf.id}`}>{shelf.label}</Link>;
}

export const metadata: Metadata = siteMeta("/glossary", {
  title: "Glossary",
  description: `Definitions for the words ${SITE_NAME} uses: skill, agent, shelf, lint score, and drop.`,
  keywords: ["glossary", "agent skill", "shelf", SITE_NAME],
});

const TERMS = [
  {
    id: "agentpedia",
    term: "Agentpedia",
    body: (
      <>
        {SITE_IDENTITY} {SITE_NOT}
      </>
    ),
  },
  {
    id: "skill",
    term: "Skill",
    body: (
      <>
        A folder with a <code>SKILL.md</code> file an agent can follow. Each skill in this encyclopedia is one article,
        with steps, an example, and a lint score. See <Link href="/skills/skill-author">Skill author</Link>.
      </>
    ),
  },
  {
    id: "agent",
    term: "Agent",
    body: (
      <>
        A named bundle: a job, the skills that do it, and any connectors it may use. A skill belongs to one agent. The
        list is the <Link href="/agents">agent index</Link>.
      </>
    ),
  },
  {
    id: "shelf",
    term: "Shelf",
    body: (
      <>
        A numbered category of skills. Each shelf holds sub-shelves, and a skill or agent is a book on one of them.
        The call number is the shelf number, then the sub-shelf, as in 11.2. The portal lists every shelf, including{" "}
        <ShelfLink id="trading" />, <ShelfLink id="security-compliance" />, and <ShelfLink id="legal-contracts" />.
        Legal pages say they are not legal advice. Health notes on <ShelfLink id="personal-life" /> are informational
        only. <ShelfLink id="crypto-onchain" /> skills do not move funds or sign transactions.
      </>
    ),
  },
  {
    id: "lint-score",
    term: "Lint score",
    body: (
      <>
        The result of skill-lint on an entry. A skill starts at 100. Errors, warnings, and notes subtract from it. This
        catalog ships only entries with no errors and no warnings. The rule list is{" "}
        <Link href="/lint">How we lint</Link>.
      </>
    ),
  },
  {
    id: "drop",
    term: "Drop",
    body: (
      <>
        The day an entry was added. The date lives on the entry. <Link href="/changelog">Recent changes</Link> lists
        them. The site does not backdate a page.
      </>
    ),
  },
  {
    id: "certificate",
    term: "Certificate",
    body: (
      <>
        A public record that a skill or agent passed a named check at one commit, including the static audit of that
        tree. Tiers are Listed, Verified, and Certified. On hold means the audit blocked listing. The definitions are
        on <Link href="/certification">Certification</Link>.
      </>
    ),
  },
  {
    id: "version",
    term: "Version",
    body: (
      <>
        Not recorded on these entries. The infobox says so rather than inventing a number. The added date is the
        edition the catalog knows.
      </>
    ),
  },
];

export default function GlossaryPage() {
  const toc = TERMS.map((term) => ({ id: term.id, text: term.term, depth: 2 as const }));
  return (
    <ArticleFrame
      title="Glossary"
      lede={`The words ${SITE_NAME} uses for its own contents. Entry names elsewhere in the encyclopedia link to their articles.`}
      path="/glossary"
      crumbs={[
        { href: "/", label: "Home" },
        { label: "Glossary" },
      ]}
      structuredData={[definedTermSetLd(SITE_ORIGIN)]}
      toc={toc}
    >
      <Contents items={toc} mobileOnly />
      <dl className="glossary">
        {TERMS.map((term) => (
          <div key={term.id}>
            <dt id={term.id}>{term.term}</dt>
            <dd>{term.body}</dd>
          </div>
        ))}
      </dl>
    </ArticleFrame>
  );
}

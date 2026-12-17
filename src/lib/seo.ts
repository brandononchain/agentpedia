import { catalog } from "@/lib/catalog";
import { latestDate } from "@/lib/git-dates";
import { absoluteUrl, ORGANIZATION_SAME_AS, SITE_NAME, SITE_ORIGIN, SITE_TAGLINE } from "@/lib/site";
import { SITE_IDENTITY, SITE_NOT } from "@/lib/structured";

export const HOME_TITLE = `${SITE_NAME} — ${SITE_TAGLINE}`;

export const HOME_DEFINITION =
  "An open, audited encyclopedia of agent skills and the agents that bundle them.";

export function homeDescription() {
  return "Agentpedia (agentpedia.sh) is the open, audited encyclopedia of AI agent skills (SKILL.md) and agents. It is not the Microsoft Agent wiki or AgentPedia.so.";
}

/** published_time from the catalog added date. modified_time is the newer of the git date and the audit date. */
export function articleTimes(added: string, sourcePath: string, auditedAt?: string) {
  const publishedTime = /^\d{4}-\d{2}-\d{2}$/.test(added) ? `${added}T00:00:00.000Z` : new Date(added).toISOString();
  let modified = latestDate([sourcePath], publishedTime);
  if (auditedAt) {
    const parsed = new Date(/^\d{4}-\d{2}-\d{2}$/.test(auditedAt) ? `${auditedAt}T00:00:00.000Z` : auditedAt);
    if (!Number.isNaN(parsed.getTime()) && parsed.getTime() > modified.getTime()) modified = parsed;
  }
  return { publishedTime, modifiedTime: modified.toISOString() };
}

/** Collapse a frontmatter description into a meta description. */
export function metaDescription(text: string) {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= 160) return clean;
  const slice = clean.slice(0, 157);
  const cut = slice.lastIndexOf(" ");
  return `${slice.slice(0, cut > 90 ? cut : 157).replace(/[.,;: ]+$/, "")}…`;
}

export type FaqItem = { q: string; a: string; href?: string; linkLabel?: string };

export const HOME_FAQ: FaqItem[] = [
  {
    q: "What is Agentpedia?",
    a: `${SITE_IDENTITY} A skill is a SKILL.md file with a lint score and a static security audit. An agent bundles those skills for one job. Domains group shelves; shelves group skills by the work they do.`,
    href: "/browse",
    linkLabel: "Browse the catalog",
  },
  {
    q: "Is Agentpedia the Microsoft Agent wiki or AgentPedia.so?",
    a: `No. ${SITE_IDENTITY} ${SITE_NOT}`,
  },
  {
    q: "What is a domain, a shelf, and a sub-shelf?",
    a: "A domain is a broad field of work. A shelf is a topic inside that domain. A sub-shelf is a section inside a shelf. Breadcrumbs read Domain → Shelf → Skill.",
    href: "/#domains",
    linkLabel: "See domains",
  },
  {
    q: "What does a lint score of 100 mean?",
    a: "The score starts at 100. An error subtracts 25, a warning subtracts 8, and an info finding subtracts 2, so 100 means zero of each. The build does not publish a skill that has an error or a warning.",
    href: "/lint",
    linkLabel: "How an entry is checked",
  },
  {
    q: "What does a certificate mean?",
    a: "A certificate records a tier and the static audit on that same tree. Listed is lint 100 and an audit that is not on hold. Verified adds a recorded check run. Certified adds a named review. Phase 1 reads the files and does not execute the entry.",
    href: "/certification",
    linkLabel: "Read the certification guide",
  },
  {
    q: "How are new entries added?",
    a: "Each skill and agent carries an added date in its file. Recent changes lists those dates. The date is not backdated.",
    href: "/changelog",
    linkLabel: "Recent changes",
  },
];

export const CERT_FAQ: FaqItem[] = [
  {
    q: "What does Listed mean?",
    a: "A skill is Listed when skill-lint scores 100 and the static audit is not on hold. An agent is Listed when its manifest is accepted, every bundled skill scores 100, and its own audit is not on hold. A high finding inside the grace period is a warning and can still be listed. Listed does not execute the entry.",
    href: "/lint",
    linkLabel: "How an entry is checked",
  },
  {
    q: "What does Verified mean?",
    a: "Verified is Listed plus a recorded run of tools/verify_checks.py. The harness copies the entry into a disposable sandbox with a scrubbed environment, a timeout, a memory ceiling, and blocked sockets unless the manifest declares network. The run shows that the declared checks printed what the manifest required.",
    href: "/security/methodology",
    linkLabel: "Security methodology",
  },
  {
    q: "What does Certified mean?",
    a: "Certified is a current Verified run plus a human review stored in the certificate: a GitHub login, a date, and notes against the maintainer checklist. Approval is through tools/review.py or a pull request. The review queue lists Verified entries waiting for that review. When an author login is recorded, that person cannot review their own entry. The publisher does not invent the review.",
    href: "/review-queue",
    linkLabel: "Open the review queue",
  },
  {
    q: "What does re-check pending mean?",
    a: "The entry, the harness, or the declared checks changed after the certificate was written, so the old claim is no longer current. Re-check pending takes priority over an expiry date.",
    href: "/certification",
    linkLabel: "Certification overview",
  },
];

export function faqNode(items: FaqItem[]) {
  return {
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.href
          ? `${item.a} ${item.linkLabel ?? "Learn more"}: ${absoluteUrl(item.href)}`
          : item.a,
      },
    })),
  };
}

export function homeGraph() {
  const origin = SITE_ORIGIN;
  const description = homeDescription();
  const org = `${origin}/#organization`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": org,
        name: SITE_NAME,
        url: origin,
        logo: `${origin}/icon-512.png`,
        sameAs: [...ORGANIZATION_SAME_AS],
      },
      {
        "@type": "WebSite",
        "@id": `${origin}/#website`,
        name: SITE_NAME,
        url: origin,
        description,
        inLanguage: "en",
        publisher: { "@id": org },
        potentialAction: {
          "@type": "SearchAction",
          target: `${origin}/browse?q={search_term_string}`,
          "query-input": "required name=search_term_string",
        },
      },
      {
        "@type": "Dataset",
        name: `${SITE_NAME} catalog`,
        description: `Machine-readable catalog of ${catalog.stats.skills} skills and ${catalog.stats.agents} agents on ${catalog.stats.categories} shelves.`,
        url: `${origin}/catalog.json`,
        creator: { "@id": org },
        isAccessibleForFree: true,
        distribution: {
          "@type": "DataDownload",
          encodingFormat: "application/json",
          contentUrl: `${origin}/catalog.json`,
        },
      },
      faqNode(HOME_FAQ),
    ],
  };
}

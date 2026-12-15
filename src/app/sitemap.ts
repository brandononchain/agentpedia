import type { MetadataRoute } from "next";
import { certificates } from "@/lib/certificates";
import { catalog } from "@/lib/catalog";
import { latestDate } from "@/lib/git-dates";
import { absoluteUrl } from "@/lib/site";
import { isChapterOrReadPath } from "@/lib/structured";

const STATIC_PAGES: { path: string; files: string[] }[] = [
  { path: "/", files: ["src/app/page.tsx", "data/catalog.json"] },
  { path: "/browse", files: ["src/app/browse/page.tsx", "src/components/browse-explorer.tsx"] },
  { path: "/agents", files: ["src/app/agents/page.tsx"] },
  { path: "/lint", files: ["src/app/lint/page.tsx"] },
  { path: "/changelog", files: ["data/catalog.json", "src/app/changelog/page.tsx"] },
  { path: "/compare/skills-sh", files: ["src/app/compare/skills-sh/page.tsx", "data/catalog.json"] },
  { path: "/az", files: ["src/app/az/page.tsx"] },
  { path: "/az/numbered", files: ["src/app/az/numbered/page.tsx"] },
  { path: "/glossary", files: ["src/app/glossary/page.tsx"] },
  { path: "/certification", files: ["src/app/certification/page.tsx"] },
  { path: "/review-queue", files: ["src/app/review-queue/page.tsx", "data/review-checklist.json", "data/certificates.json"] },
  { path: "/certify", files: ["src/app/certify/page.tsx"] },
  { path: "/security", files: ["src/app/security/page.tsx", "data/catalog.json"] },
  { path: "/security/methodology", files: ["src/app/security/methodology/page.tsx", "data/catalog.json"] },
  { path: "/submit", files: ["src/app/submit/page.tsx"] },
  { path: "/wanted", files: ["src/app/wanted/page.tsx", "data/catalog.json"] },
  { path: "/authors", files: ["src/app/authors/page.tsx", "data/catalog.json"] },
  { path: "/brain", files: ["src/app/brain/page.tsx", "src/lib/brain/plans.ts"] },
  { path: "/submit.md", files: ["src/app/submit.md/route.ts", "src/lib/submit-spec.ts"] },
  { path: "/feed.xml", files: ["src/app/feed.xml/route.ts", "data/catalog.json"] },
  { path: "/atom.xml", files: ["src/app/atom.xml/route.ts", "data/catalog.json"] },
  { path: "/llms.txt", files: ["src/app/llms.txt/route.ts", "data/catalog.json"] },
  { path: "/llms-full.txt", files: ["src/app/llms-full.txt/route.ts", "skills", "agents"] },
  { path: "/catalog.json", files: ["data/catalog.json"] },
  { path: "/og.png", files: ["src/app/og.png/route.ts", "data/catalog.json"] },
];

function catalogLastModified() {
  const generated = new Date(catalog.generatedAt);
  if (!Number.isNaN(generated.getTime())) return generated;
  return latestDate(["data/catalog.json"], new Date().toISOString());
}

export default function sitemap(): MetadataRoute.Sitemap {
  const fallback = catalog.generatedAt;
  const catalogModified = catalogLastModified();
  const staticRoutes = STATIC_PAGES.map((page) => ({
    url: absoluteUrl(page.path),
    lastModified:
      page.path === "/changelog" || page.path === "/catalog.json"
        ? catalogModified
        : latestDate(page.files, fallback),
  }));
  const domains = (catalog.domains ?? [])
    .filter((domain) => domain.skills + domain.agents > 0)
    .map((domain) => ({
      url: absoluteUrl(`/domain/${domain.slug}`),
      lastModified: latestDate(["data/taxonomy.json", "src/app/domain"], fallback),
    }));
  const categories = catalog.categories
    .filter((category) => category.count + category.agentCount > 0)
    .map((category) => ({
      url: absoluteUrl(`/category/${category.id}`),
      lastModified: latestDate([`skills/${category.id}`, `src/app/category`], fallback),
    }));
  const subshelves = catalog.categories
    .filter((category) => category.count + category.agentCount > 0)
    .flatMap((category) =>
      category.subshelves
        .filter((subshelf) => subshelf.skills + subshelf.agents > 0)
        .map((subshelf) => ({
          url: absoluteUrl(`/category/${category.id}/${subshelf.slug}`),
          lastModified: latestDate([`skills/${category.id}`, `src/app/category`], fallback),
        })),
    );
  const skills = catalog.skills.flatMap((skill) => {
    const lastModified = latestDate([skill.sourcePath], `${skill.added}T00:00:00Z`);
    return [
      { url: absoluteUrl(`/skills/${skill.name}`), lastModified },
      { url: absoluteUrl(`/skills/${skill.name}.md`), lastModified },
    ];
  });
  const agents = catalog.agents.flatMap((agent) => {
    const lastModified = latestDate([agent.sourcePath], `${agent.added}T00:00:00Z`);
    return [
      { url: absoluteUrl(`/agents/${agent.name}`), lastModified },
      { url: absoluteUrl(`/agents/${agent.name}.md`), lastModified },
    ];
  });
  const certs = certificates.certificates.map((document) => ({
    url: absoluteUrl(`/cert/${document.payload.id}`),
    lastModified: latestDate(
      [`certs/records/${document.payload.id}.json`],
      `${document.payload.issuedAt}T00:00:00Z`,
    ),
  }));
  return [...staticRoutes, ...domains, ...categories, ...subshelves, ...skills, ...agents, ...certs].filter(
    (entry) => !isChapterOrReadPath(entry.url),
  );
}

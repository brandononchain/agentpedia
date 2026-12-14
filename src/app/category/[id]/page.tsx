import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArticleFrame } from "@/components/article-frame";
import { TierMark } from "@/components/tier-mark";
import { certificateFor } from "@/lib/certificates";
import { catalog } from "@/lib/catalog";
import { metaDescription } from "@/lib/seo";
import { absoluteUrl, siteMeta } from "@/lib/site";
import { collectionPageLd } from "@/lib/structured";
import { firstSentence } from "@/lib/wiki";

type Params = { id: string };

export const dynamicParams = false;

export function generateStaticParams() {
  return catalog.categories.map((category) => ({ id: category.id }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { id } = await params;
  const category = catalog.categories.find((item) => item.id === id);
  if (!category) return { title: "Shelf" };
  const occupied = category.count + category.agentCount > 0;
  return siteMeta(`/category/${category.id}`, {
    title: category.label,
    description: metaDescription(
      occupied
        ? `${category.blurb} ${category.count} ${category.count === 1 ? "skill" : "skills"}.`
        : `${category.blurb} This shelf is being written.`,
    ),
    keywords: [category.label, "agent skills", "shelf"],
    image: `/category/${category.id}/opengraph-image`,
    imageAlt: `${category.label} shelf. ${occupied ? `${category.count} skills.` : "Being written."}`,
    noindex: !occupied,
  });
}

export default async function CategoryPage({ params }: { params: Promise<Params> }) {
  const { id } = await params;
  const category = catalog.categories.find((item) => item.id === id);
  if (!category) notFound();

  const skills = catalog.skills.filter((skill) => skill.category === category.id);
  const agents = catalog.agents.filter((agent) => agent.category === category.id);
  const occupied = category.count + category.agentCount > 0;

  const crumbs = [
    { href: "/", label: "Home" },
    ...(category.domain && category.domainLabel
      ? [{ href: `/domain/${category.domain}`, label: category.domainLabel }]
      : [{ href: "/#domains", label: "Domains" }]),
    { label: category.label },
  ];

  return (
    <ArticleFrame
      current={`/category/${category.id}`}
      mark={category.domainLabel ? `Shelf · ${category.domainLabel}` : "Shelf"}
      title={category.label}
      lede={
        <>
          {category.blurb}{" "}
          {occupied
            ? `${category.count} ${category.count === 1 ? "skill" : "skills"}, grouped by sub-shelf.`
            : "This shelf is being written."}
        </>
      }
      path={`/category/${category.id}`}
      crumbs={crumbs}
      structuredData={[
        collectionPageLd({
          name: category.label,
          description: category.blurb,
          url: absoluteUrl(`/category/${category.id}`),
          items: skills.map((skill) => ({
            name: skill.title,
            url: absoluteUrl(`/skills/${skill.name}`),
          })),
        }),
      ]}
    >
      {skills.length === 0 && agents.length === 0 ? (
        <p className="empty-note">This shelf is being written. Its sub-shelves are reserved.</p>
      ) : (
        <div className="shelf-sections">
          {category.subshelves.map((subshelf) => {
            const sectionSkills = skills.filter((skill) => skill.subshelf === subshelf.slug);
            const sectionAgents = agents.filter((agent) => agent.subshelf === subshelf.slug);
            if (sectionSkills.length + sectionAgents.length === 0) return null;
            return (
              <section key={subshelf.slug} className="shelf-section" id={subshelf.slug}>
                <div className="shelf-section-head">
                  <h2 className="shelf-section-title">
                    <Link href={`/category/${category.id}/${subshelf.slug}`}>{subshelf.label}</Link>
                  </h2>
                  <p className="quiet">{subshelf.description}</p>
                </div>
                <ul className="letter-list">
                  {sectionSkills.map((skill) => (
                    <li key={skill.name}>
                      <Link href={`/skills/${skill.name}`}>{skill.title}</Link>
                      {certificateFor("skill", skill.name) ? (
                        <>
                          <span className="quiet"> · </span>
                          <TierMark
                            id={certificateFor("skill", skill.name)!.payload.id}
                            tier={certificateFor("skill", skill.name)!.payload.displayTier}
                            grade={skill.audit?.grade}
                          />
                        </>
                      ) : null}
                      <span className="quiet"> — {firstSentence(skill.description)}</span>
                    </li>
                  ))}
                  {sectionAgents.map((agent) => (
                    <li key={agent.name}>
                      <Link href={`/agents/${agent.name}`}>{agent.name}</Link>
                      <span className="quiet"> · Agent — {firstSentence(agent.description)}</span>
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>
      )}
    </ArticleFrame>
  );
}

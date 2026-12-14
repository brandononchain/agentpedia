import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArticleFrame } from "@/components/article-frame";
import { catalog, getDomain, shelvesForDomain } from "@/lib/catalog";
import { metaDescription } from "@/lib/seo";
import { absoluteUrl, siteMeta } from "@/lib/site";
import { collectionPageLd } from "@/lib/structured";

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams() {
  return (catalog.domains ?? []).map((domain) => ({ slug: domain.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const domain = getDomain(slug);
  if (!domain) return { title: "Domain" };
  const occupied = domain.occupiedShelfCount;
  return siteMeta(`/domain/${domain.slug}`, {
    title: domain.label,
    description: metaDescription(
      occupied
        ? `${domain.description} ${domain.skills} ${domain.skills === 1 ? "skill" : "skills"} across ${occupied} ${occupied === 1 ? "shelf" : "shelves"}.`
        : `${domain.description} This domain is being written.`,
    ),
    keywords: [domain.label, "agent skills", "domain"],
    noindex: domain.skills + domain.agents === 0,
  });
}

export default async function DomainPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const domain = getDomain(slug);
  if (!domain) notFound();

  const shelves = shelvesForDomain(domain.slug).sort(
    (a, b) => a.number - b.number || a.label.localeCompare(b.label),
  );
  const occupied = shelves.filter((shelf) => shelf.count + shelf.agentCount > 0);
  const empty = domain.skills + domain.agents === 0;

  return (
    <ArticleFrame
      title={domain.label}
      lede={
        <>
          {domain.description}{" "}
          {empty
            ? "This domain is being written."
            : `${domain.skills} ${domain.skills === 1 ? "skill" : "skills"} across ${occupied.length} ${occupied.length === 1 ? "shelf" : "shelves"}.`}
        </>
      }
      path={`/domain/${domain.slug}`}
      crumbs={[
        { href: "/", label: "Home" },
        { href: "/#domains", label: "Domains" },
        { label: domain.label },
      ]}
      structuredData={[
        collectionPageLd({
          name: domain.label,
          description: domain.description,
          url: absoluteUrl(`/domain/${domain.slug}`),
          items: occupied.map((shelf) => ({
            name: shelf.label,
            url: absoluteUrl(`/category/${shelf.id}`),
          })),
        }),
      ]}
    >
      <p className="quiet domain-ladder">
        Domain → shelf → skill. Open a shelf to browse its sub-shelves and entries.
      </p>
      {shelves.length === 0 ? (
        <p className="empty-note">No shelves are defined for this domain yet.</p>
      ) : (
        <ul className="shelf-index">
          {shelves.map((shelf) => {
            const open = shelf.count + shelf.agentCount > 0;
            return (
              <li key={shelf.id}>
                <Link href={`/category/${shelf.id}`} className={open ? undefined : "is-quiet"}>
                  <span className="shelf-index-name">{shelf.label}</span>
                  <span className="shelf-index-meta">
                    {open
                      ? `${shelf.count} ${shelf.count === 1 ? "skill" : "skills"}`
                      : "Being written"}
                  </span>
                  <span className="shelf-index-blurb quiet">{shelf.blurb}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </ArticleFrame>
  );
}

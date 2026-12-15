import Link from "next/link";
import { catalog } from "@/lib/catalog";
import { REPO_URL, SITE_NAME, SITE_TAGLINE } from "@/lib/site";

const LINKS: { href: string; label: string }[] = [
  { href: "/#domains", label: "Domains" },
  { href: "/agents", label: "Agents" },
  { href: "/submit", label: "Submit" },
  { href: "/brain", label: "Brain API" },
  { href: "/security", label: "Security" },
  { href: "/lint", label: "How we lint" },
  { href: "/certification", label: "Certification" },
  { href: "/review-queue", label: "Review queue" },
  { href: REPO_URL, label: "GitHub" },
  { href: `${REPO_URL}/blob/main/LICENSE`, label: "License" },
];

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-foot">
      <div className="site-foot-inner">
        <p className="foot-brand">
          <span className="foot-name">{SITE_NAME}</span>
          <span className="foot-tagline quiet">{SITE_TAGLINE}</span>
        </p>
        <nav className="foot-nav" aria-label="Footer">
          <ul className="foot-links">
            {LINKS.map((link) => {
              const external = link.href.startsWith("http");
              return (
                <li key={link.href}>
                  {external ? (
                    <a href={link.href} rel="noopener noreferrer">
                      {link.label}
                    </a>
                  ) : (
                    <Link href={link.href}>{link.label}</Link>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>
        <p className="foot-legal quiet">
          © {year} {catalog.owner.name}. Apache-2.0.{" "}
          <a href={`${REPO_URL}/blob/main/NOTICE`}>NOTICE</a>
        </p>
      </div>
    </footer>
  );
}

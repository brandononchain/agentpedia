"use client";

import Link from "next/link";
import { useEffect, useState, type SyntheticEvent } from "react";
import { useRouter } from "next/navigation";

type Shelf = { id: string; label: string; count: number };

export function WikiRail({
  current,
  names,
  categories,
}: {
  current?: string;
  names: string[];
  categories: Shelf[];
}) {
  const router = useRouter();
  const [wide, setWide] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 1100px)");
    function sync() {
      setWide(media.matches);
    }
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  function keepOpenOnWide(event: SyntheticEvent<HTMLDetailsElement>) {
    if (window.matchMedia("(min-width: 1100px)").matches) {
      event.currentTarget.open = true;
    }
  }

  return (
    <nav className="wiki-rail" aria-label="Encyclopedia">
      <details className="rail-panel rail-find" open={wide} onToggle={keepOpenOnWide}>
        <summary className="rail-panel-summary">
          <span className="rail-label">Find</span>
        </summary>
        <div className="rail-group">
          <Link href="/az">Index</Link>
          <Link href="/glossary">Glossary</Link>
          <Link href="/changelog">Recent changes</Link>
          <Link href="/lint">How we lint</Link>
          <Link href="/certification">Certification</Link>
          <Link href="/brain">Brain</Link>
          <Link href="/submit">Submit</Link>
          <button
            type="button"
            className="rail-button"
            onClick={() => {
              const name = names[Math.floor(Math.random() * names.length)];
              if (name) router.push(`/skills/${name}`);
            }}
          >
            Random entry
          </button>
        </div>
      </details>
      <details className="rail-panel rail-shelves" open={wide} onToggle={keepOpenOnWide}>
        <summary className="rail-panel-summary">
          <span className="rail-label">Shelves</span>
          <span className="quiet">{categories.length}</span>
        </summary>
        <div className="rail-group rail-shelves-list">
          {categories.map((category) => {
            const href = `/category/${category.id}`;
            return (
              <Link key={category.id} href={href} aria-current={current === href ? "page" : undefined}>
                {category.label}
                <span className="quiet"> {category.count}</span>
              </Link>
            );
          })}
        </div>
      </details>
    </nav>
  );
}

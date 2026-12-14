"use client";

import { useEffect, useState } from "react";
import type { TocItem } from "@/lib/wiki";

const MIN_ITEMS = 3;

export function PageToc({ items }: { items: TocItem[] }) {
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    if (items.length < MIN_ITEMS) return;
    const nodes = items
      .map((item) => document.getElementById(item.id))
      .filter((node): node is HTMLElement => Boolean(node));
    if (nodes.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) setActive(visible[0].target.id);
      },
      {
        rootMargin: "-20% 0px -60% 0px",
        threshold: [0, 0.25, 0.5, 1],
      },
    );
    for (const node of nodes) observer.observe(node);
    return () => observer.disconnect();
  }, [items]);

  if (items.length < MIN_ITEMS) return null;

  return (
    <nav className="page-toc" aria-label="On this page">
      <p className="page-toc-label">On this page</p>
      <ol className="page-toc-list">
        {items.map((item) => (
          <li key={item.id} className={item.depth === 3 ? "is-depth-3" : undefined}>
            <a href={`#${item.id}`} aria-current={active === item.id ? "location" : undefined}>
              {item.text}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

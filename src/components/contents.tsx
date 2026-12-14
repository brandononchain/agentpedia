import type { TocItem } from "@/lib/wiki";

export function Contents({ items, mobileOnly = false }: { items: TocItem[]; mobileOnly?: boolean }) {
  if (items.length === 0) return null;
  return (
    <nav className={mobileOnly ? "contents is-mobile-only" : "contents"} aria-label="Contents">
      <h2>Contents</h2>
      <ol>
        {items.map((item) => (
          <li key={item.id} className={item.depth === 3 ? "depth-3" : undefined}>
            <a href={`#${item.id}`}>{item.text}</a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

import Link from "next/link";
import type { FaqItem } from "@/lib/seo";

export function FaqList({ items, className = "faq-list" }: { items: FaqItem[]; className?: string }) {
  return (
    <div className={className}>
      {items.map((item) => (
        <details key={item.q} className="faq-item">
          <summary className="faq-summary">
            <span className="faq-summary-text">{item.q}</span>
            <svg className="faq-chevron" viewBox="0 0 12 8" width="12" height="8" aria-hidden="true">
              <path d="M1 1.5 6 6.5 11 1.5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </summary>
          <div className="faq-panel">
            <div className="faq-panel-inner">
              <p className="faq-answer">{item.a}</p>
              {item.href ? (
                <p className="faq-link">
                  <Link href={item.href}>{item.linkLabel ?? "Learn more"}</Link>
                </p>
              ) : null}
            </div>
          </div>
        </details>
      ))}
    </div>
  );
}

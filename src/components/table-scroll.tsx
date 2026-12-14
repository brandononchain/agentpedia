"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/** Contained horizontal scroll only when the table truly overflows. */
export function TableScroll({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [scrollable, setScrollable] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const measure = () => {
      setScrollable(node.scrollWidth > node.clientWidth + 1);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={scrollable ? "table-scroll is-scrollable" : "table-scroll"}
      tabIndex={scrollable ? 0 : undefined}
    >
      {children}
    </div>
  );
}

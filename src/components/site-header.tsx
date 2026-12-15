"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ThemeToggle } from "@/components/theme-toggle";
import { SITE_NAME } from "@/lib/site";

const LINKS = [
  { href: "/az", label: "Index" },
  { href: "/#domains", label: "Domains" },
  { href: "/agents", label: "Agents" },
  { href: "/changelog", label: "Recent changes", secondary: true },
  { href: "/lint", label: "How we lint", secondary: true },
  { href: "/security", label: "Security" },
  { href: "/certification", label: "Certification", secondary: true },
  { href: "/review-queue", label: "Review queue", secondary: true },
  { href: "/brain", label: "Brain" },
  { href: "/submit", label: "Submit" },
];

function SearchIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.75" />
      <path d="M20 20l-3.5-3.5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
    </svg>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const searchToggleRef = useRef<HTMLButtonElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const menuRef = useRef<HTMLElement>(null);
  const hideHeadSearch = pathname === "/";

  useEffect(() => {
    setOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  useEffect(() => {
    function onResize() {
      if (window.innerWidth > 860) {
        setOpen(false);
        setSearchOpen(false);
      }
    }
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const first = menuRef.current?.querySelector("a");
    first?.focus();
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  useEffect(() => {
    if (!searchOpen) return;
    searchInputRef.current?.focus();
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setSearchOpen(false);
        searchToggleRef.current?.focus();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [searchOpen]);

  return (
    <header className="site-head">
      {open ? (
        <button type="button" className="nav-backdrop" aria-label="Close menu" onClick={() => setOpen(false)} />
      ) : null}
      <div
        className={[
          "site-head-inner",
          hideHeadSearch ? "is-portal-home" : "",
          searchOpen ? "is-search-open" : "",
        ]
          .filter(Boolean)
          .join(" ")}
      >
        <Link href="/" className="wordmark">
          {SITE_NAME}
        </Link>
        <nav id="site-menu" ref={menuRef} className={open ? "site-nav is-open" : "site-nav"} aria-label="Primary">
          {LINKS.map((link) => {
            const active =
              link.href !== "/#domains" && (pathname === link.href || pathname.startsWith(`${link.href}/`));
            return (
              <Link
                key={link.href}
                href={link.href}
                className={link.secondary ? "is-secondary" : undefined}
                aria-current={active ? "page" : undefined}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
        {hideHeadSearch ? null : (
          <form
            className={searchOpen ? "head-search is-expanded" : "head-search"}
            action="/browse"
            role="search"
          >
            <label htmlFor="head-q" className="sr-only">
              Search the encyclopedia
            </label>
            <input ref={searchInputRef} id="head-q" name="q" placeholder="Search" />
            <button type="submit">Search</button>
          </form>
        )}
        <div className="head-tools">
          {hideHeadSearch ? null : (
            <button
              ref={searchToggleRef}
              type="button"
              className="search-toggle"
              aria-expanded={searchOpen}
              aria-controls="head-q"
              aria-label={searchOpen ? "Close search" : "Open search"}
              onClick={() => {
                setOpen(false);
                setSearchOpen((value) => !value);
              }}
            >
              <SearchIcon />
            </button>
          )}
          <ThemeToggle />
          <button
            ref={toggleRef}
            type="button"
            className="nav-toggle"
            aria-expanded={open}
            aria-controls="site-menu"
            onClick={() => {
              setSearchOpen(false);
              setOpen((value) => !value);
            }}
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>
    </header>
  );
}

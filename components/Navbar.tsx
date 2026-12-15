"use client";

import { useEffect, useState } from "react";
import { profile } from "../data/portfolio";
import { ThemeToggle } from "./Controls";

const navItems = [
  { href: "#work", label: "Work" },
  { href: "#services", label: "Services" },
  { href: "#experience", label: "Experience" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <header
      id="page-top"
      tabIndex={-1}
      className={`sticky top-0 z-40 w-full transition-colors duration-300 ${
        scrolled || menuOpen
          ? "border-b border-rule bg-[var(--bg-glass)] backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-[4.5rem] max-w-[1160px] items-center justify-between gap-4 px-6 sm:px-10 lg:px-12">
        <a
          href="#page-top"
          className="inline-flex items-baseline gap-1.5 font-serif text-xl font-medium tracking-tight text-ink transition-opacity hover:opacity-85 sm:text-[1.35rem]"
        >
          <span>{profile.name}</span>
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-7 md:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-mono text-[13px] tracking-wide text-secondary transition-colors duration-200 hover:text-accent"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5 sm:gap-3">
          <span className="hidden items-center gap-2 rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-3.5 py-1.5 font-mono text-xs text-ink sm:inline-flex">
            <span className="status-dot" aria-hidden="true" />
            <span>{profile.availability}</span>
          </span>

          <ThemeToggle />

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-rule bg-surface text-ink transition-colors hover:border-[var(--accent-border)] md:hidden"
          >
            {menuOpen ? (
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            ) : (
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile Navigation"
          className="border-t border-rule bg-[var(--bg)] px-6 py-6 md:hidden"
        >
          <div className="flex flex-col gap-4">
            {navItems.map((item, idx) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-between border-b border-rule pb-3 font-mono text-sm text-secondary transition-colors hover:text-accent"
              >
                <span>
                  <span className="mr-2.5 text-accent">0{idx + 1}.</span>
                  {item.label}
                </span>
                <span aria-hidden="true">→</span>
              </a>
            ))}
            <div className="pt-2">
              <span className="inline-flex items-center gap-2 rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-3.5 py-1.5 font-mono text-xs text-ink">
                <span className="status-dot" aria-hidden="true" />
                <span>{profile.availability}</span>
              </span>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}

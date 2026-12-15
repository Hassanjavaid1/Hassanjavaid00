"use client";

import { useEffect, useRef, useState } from "react";

async function copyToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    /* Fallback below */
  }

  try {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

function useCopyState(text: string) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  async function copy() {
    const ok = await copyToClipboard(text);
    if (!ok) return;
    setCopied(true);
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setCopied(false), 2000);
  }

  return { copied, copy };
}

function CopyIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="var(--accent)"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

export function ThemeToggle() {
  const [dark, setDark] = useState(true);

  useEffect(() => {
    setDark(document.documentElement.dataset.theme !== "light");
  }, []);

  function toggle() {
    const nextTheme =
      document.documentElement.dataset.theme === "light" ? "dark" : "light";
    document.documentElement.dataset.theme = nextTheme;
    setDark(nextTheme === "dark");
    try {
      localStorage.setItem("hassan-theme", nextTheme);
    } catch {
      /* Storage can be disabled in private contexts. */
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
      aria-pressed={dark}
      title={dark ? "Switch to light theme" : "Switch to dark theme"}
      className="theme-toggle inline-flex h-9 w-9 items-center justify-center rounded-full border border-rule bg-surface text-secondary transition-colors duration-200 hover:border-[var(--accent-border)] hover:text-ink"
    >
      <span className="theme-toggle-icon" aria-hidden="true">
        {dark ? (
          <svg
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
          </svg>
        ) : (
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
          </svg>
        )}
      </span>
    </button>
  );
}

export function CopyEmailButton({
  email,
  label = "Copy email",
  copiedLabel = "Copied",
  variant = "pill",
}: {
  email: string;
  label?: string;
  copiedLabel?: string;
  variant?: "pill" | "hero";
}) {
  const { copied, copy } = useCopyState(email);

  const classes =
    variant === "hero"
      ? "inline-flex items-center gap-2 rounded-full border border-rule bg-surface px-7 py-3.5 text-sm font-medium text-ink transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-border)] hover:text-accent"
      : "inline-flex items-center gap-2 rounded-full border border-rule bg-surface px-4 py-2 font-mono text-xs tracking-wide text-secondary transition-colors duration-200 hover:border-[var(--accent-border)] hover:text-ink";

  return (
    <button
      type="button"
      onClick={copy}
      aria-live="polite"
      title={`Copy ${email}`}
      className={classes}
    >
      {copied ? (
        <>
          <CheckIcon />
          <span className="text-accent">{copiedLabel}</span>
        </>
      ) : (
        <>
          <CopyIcon />
          <span>{label}</span>
        </>
      )}
    </button>
  );
}

export function CopyEmailAddress({ email }: { email: string }) {
  const { copied, copy } = useCopyState(email);

  return (
    <button
      type="button"
      onClick={copy}
      aria-live="polite"
      title={`Copy ${email}`}
      className="group inline-flex flex-wrap items-center gap-4 text-left"
    >
      <span className="font-serif text-[1.22rem] tracking-tight text-ink underline decoration-[var(--accent-border)] decoration-2 underline-offset-8 transition-colors duration-200 group-hover:text-accent sm:text-2xl md:text-3xl">
        {email}
      </span>

      <span className="inline-flex items-center gap-2 rounded-full border border-rule bg-surface px-4 py-2 font-mono text-xs tracking-wide text-secondary transition-colors duration-200 group-hover:border-[var(--accent-border)] group-hover:text-ink">
        {copied ? (
          <>
            <CheckIcon />
            <span className="text-accent">Copied</span>
          </>
        ) : (
          <>
            <CopyIcon />
            <span>Copy</span>
          </>
        )}
      </span>
    </button>
  );
}

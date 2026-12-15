"use client";

import { useEffect, useRef } from "react";
import type { Project } from "../data/portfolio";

type CaseStudyModalProps = {
  project: Project | null;
  onClose: () => void;
};

export function CaseStudyModal({ project, onClose }: CaseStudyModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!project) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby={`case-study-title-${project.id}`}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8"
    >
      <div
        onClick={onClose}
        aria-hidden="true"
        className="backdrop-enter fixed inset-0 bg-black/75 backdrop-blur-sm"
      />

      <div className="drawer-enter relative z-10 max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-[var(--rule-strong)] bg-surface p-6 shadow-2xl sm:p-10">
        <div className="flex items-start justify-between gap-6 border-b border-rule pb-6">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent">
              // Case Study {project.index} · {project.categoryLabel}
            </p>
            <h3
              id={`case-study-title-${project.id}`}
              className="mt-3 font-serif text-3xl font-normal tracking-tight text-ink sm:text-4xl"
            >
              {project.name}
            </h3>
            <p className="mt-2 text-base text-secondary">{project.tagline}</p>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-rule bg-canvas text-secondary transition-colors hover:border-[var(--accent-border)] hover:text-ink"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-[1.05fr_1fr] lg:gap-10">
          <div className="space-y-6">
            <div className="overflow-hidden rounded-xl border border-rule bg-canvas">
              <img
                src={project.image}
                alt={project.alt}
                className="aspect-[16/10] w-full object-cover object-top"
              />
            </div>

            <div className="rounded-xl border border-rule bg-canvas p-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                Deployment
              </p>
              <p className="mt-2 text-sm leading-relaxed text-secondary">
                {project.caseStudy.deployment}
              </p>
            </div>

            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                Technology Stack
              </p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {project.stack.map((item) => (
                  <li
                    key={item}
                    className="rounded-md border border-rule bg-canvas px-2.5 py-1 font-mono text-xs text-secondary"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="space-y-7">
            <div>
              <h4 className="font-mono text-xs uppercase tracking-[0.16em] text-accent">
                Overview
              </h4>
              <p className="mt-2.5 text-[15px] leading-[1.75] text-secondary">
                {project.caseStudy.overview}
              </p>
            </div>

            <div>
              <h4 className="font-mono text-xs uppercase tracking-[0.16em] text-accent">
                Problem Solved
              </h4>
              <p className="mt-2.5 text-[15px] leading-[1.75] text-secondary">
                {project.caseStudy.problem}
              </p>
            </div>

            <div>
              <h4 className="font-mono text-xs uppercase tracking-[0.16em] text-accent">
                Architecture
              </h4>
              <p className="mt-2.5 text-[15px] leading-[1.75] text-secondary">
                {project.caseStudy.architecture}
              </p>
            </div>

            <div>
              <h4 className="font-mono text-xs uppercase tracking-[0.16em] text-accent">
                Key Implementation Details
              </h4>
              <ul className="mt-3 space-y-2.5">
                {project.caseStudy.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex items-start gap-3 text-sm leading-[1.65] text-secondary"
                  >
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                      aria-hidden="true"
                    />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-9 flex flex-wrap items-center gap-4 border-t border-rule pt-6">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-medium text-accentInk transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--accent-hover)]"
            >
              <span>Visit Live App</span>
              <span aria-hidden="true">↗</span>
            </a>
          )}

          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-rule bg-canvas px-6 py-3 text-sm font-medium text-ink transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-border)] hover:text-accent"
            >
              <span>View Source Code</span>
              <span aria-hidden="true">↗</span>
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

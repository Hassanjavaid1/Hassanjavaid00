"use client";

import { useState } from "react";
import {
  profile,
  projectCategories,
  projects,
  type Project,
  type ProjectCategory,
} from "../data/portfolio";
import { CaseStudyModal } from "./CaseStudyModal";

export function SelectedWork() {
  const [activeCategory, setActiveCategory] = useState<"all" | ProjectCategory>(
    "all"
  );
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const visibleProjects =
    activeCategory === "all"
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="editorial-rule py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1160px] px-6 sm:px-10 lg:px-12">
        <div
          data-reveal
          className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between"
        >
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
              01 / Selected Work
            </p>
            <h2
              id="work-heading"
              className="mt-4 font-serif text-3xl font-normal tracking-tight text-ink sm:text-4xl lg:text-[2.75rem]"
            >
              Deployed systems &{" "}
              <em className="italic text-accent">case studies</em>.
            </h2>
            <p className="mt-4 text-base leading-[1.7] text-secondary sm:text-lg">
              Full-stack web applications engineered end to end, alongside a
              structure ready for upcoming WordPress client showcases.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="inline-flex shrink-0 flex-wrap gap-1.5 self-start rounded-2xl border border-rule bg-surface p-1.5 sm:flex-nowrap sm:rounded-full"
          >
            {projectCategories.map((category) => {
              const isSelected = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(category.id)}
                  className={`whitespace-nowrap rounded-full px-4 py-2 font-mono text-xs transition-colors duration-200 ${
                    isSelected
                      ? "bg-accent font-medium text-accentInk"
                      : "text-secondary hover:text-ink"
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>
        </div>

        {visibleProjects.length > 0 ? (
          <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-10">
            {visibleProjects.map((project) => (
              <article
                key={project.id}
                data-reveal
                className="surface-card surface-card-interactive group flex flex-col overflow-hidden rounded-2xl"
              >
                <div className="border-b border-rule bg-canvas/70 p-4 sm:p-5">
                  <div className="overflow-hidden rounded-xl border border-rule bg-canvas">
                    <img
                      src={project.image}
                      alt={project.alt}
                      loading="lazy"
                      className="aspect-[16/10] w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                    />
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-7 sm:p-9">
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono text-xs tracking-[0.14em] text-accent">
                      {project.index} · {project.categoryLabel}
                    </span>

                    <div className="flex items-center gap-3">
                      {project.repoUrl && (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${project.name} source code on GitHub`}
                          className="font-mono text-xs text-muted transition-colors hover:text-ink"
                        >
                          Code ↗
                        </a>
                      )}
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Visit ${project.name} live application`}
                          className="font-mono text-xs text-accent transition-colors hover:text-[var(--accent-hover)]"
                        >
                          Live ↗
                        </a>
                      )}
                    </div>
                  </div>

                  <h3 className="mt-4 font-serif text-2xl font-normal tracking-tight text-ink sm:text-[1.85rem]">
                    {project.name}
                  </h3>

                  <p className="mt-3 text-[15px] leading-[1.75] text-secondary">
                    {project.summary}
                  </p>

                  <ul className="mt-6 space-y-2 border-t border-rule pt-5">
                    {project.caseStudy.highlights.slice(0, 2).map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-start gap-2.5 text-sm leading-[1.6] text-secondary"
                      >
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                          aria-hidden="true"
                        />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-7 flex flex-wrap gap-2">
                    {project.stack.slice(0, 6).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-rule bg-canvas px-2.5 py-1 font-mono text-[11px] text-muted"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.stack.length > 6 && (
                      <span className="rounded-md border border-rule bg-canvas px-2.5 py-1 font-mono text-[11px] text-muted">
                        +{project.stack.length - 6} more
                      </span>
                    )}
                  </div>

                  <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-rule pt-6">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center gap-2 rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-5 py-2.5 font-mono text-xs font-medium text-accent transition-colors duration-200 hover:bg-accent hover:text-accentInk"
                    >
                      <span>Read Case Study</span>
                      <span aria-hidden="true">→</span>
                    </button>

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-mono text-xs text-secondary transition-colors hover:text-ink"
                      >
                        <span>Visit Project</span>
                        <span
                          aria-hidden="true"
                          className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        >
                          ↗
                        </span>
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="surface-card mt-14 rounded-2xl p-8 sm:p-12">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent">
              // WordPress Showcase Track
            </p>
            <h3 className="mt-4 font-serif text-2xl font-normal text-ink sm:text-3xl">
              WordPress demonstration projects are ready to be featured here.
            </h3>
            <p className="mt-4 max-w-2xl text-base leading-[1.75] text-secondary">
              This portfolio is structured to organize both Custom Development
              applications and WordPress demonstration builds side by side. Reach
              out directly if you would like to collaborate on a WordPress build
              or subcontracting engagement.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <button
                type="button"
                onClick={() => setActiveCategory("all")}
                className="inline-flex items-center gap-2 rounded-full border border-rule bg-canvas px-5 py-2.5 font-mono text-xs text-ink transition-colors hover:border-[var(--accent-border)]"
              >
                ← View Custom Development Work
              </button>
              <a
                href={`mailto:${profile.email}?subject=WordPress%20Development%20Inquiry`}
                className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 font-mono text-xs font-medium text-accentInk transition-colors hover:bg-[var(--accent-hover)]"
              >
                Inquire via Email ↗
              </a>
            </div>
          </div>
        )}
      </div>

      <CaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}

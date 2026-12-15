import { profile } from "../data/portfolio";

export function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative pb-24 pt-16 sm:pb-32 sm:pt-24 lg:pt-28"
    >
      <div className="hero-atmosphere" aria-hidden="true" />

      <div className="mx-auto max-w-[1160px] px-6 sm:px-10 lg:px-12">
        <p className="hero-stagger hero-stagger-1 font-mono text-xs uppercase tracking-[0.18em] text-accent sm:text-[13px]">
          // {profile.role} · {profile.location}
        </p>

        <h1
          id="hero-heading"
          className="hero-stagger hero-stagger-2 mt-6 max-w-4xl font-serif text-[clamp(2.75rem,6vw,5.25rem)] font-normal leading-[1.08] tracking-[-0.025em] text-ink"
        >
          {profile.headlineLead}{" "}
          <em className="italic text-accent">{profile.headlineEmphasis}</em>{" "}
          {profile.headlineTail}
        </h1>

        <p className="hero-stagger hero-stagger-3 mt-8 max-w-2xl text-lg leading-[1.75] text-secondary sm:text-xl">
          {profile.intro}
        </p>

        <div className="hero-stagger hero-stagger-4 mt-10 flex flex-wrap items-center gap-4">
          <a
            href="#work"
            className="inline-flex items-center gap-2.5 rounded-full bg-accent px-7 py-3.5 text-sm font-medium text-accentInk transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--accent-hover)]"
          >
            <span>Explore Selected Work</span>
            <span aria-hidden="true">↓</span>
          </a>

          <a
            href={`mailto:${profile.email}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-rule bg-surface px-7 py-3.5 text-sm font-medium text-ink transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-border)] hover:text-accent"
          >
            <span>Email Me Directly</span>
            <span aria-hidden="true">↗</span>
          </a>

          <div className="flex items-center gap-5 pl-1 sm:pl-3">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-xs tracking-wide text-muted transition-colors hover:text-accent"
            >
              GitHub ↗
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-xs tracking-wide text-muted transition-colors hover:text-accent"
            >
              LinkedIn ↗
            </a>
          </div>
        </div>

        <div className="hero-stagger hero-stagger-5 mt-16 border-t border-rule pt-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-muted">
              Core Stack
            </span>
            <ul
              aria-label="Core technologies"
              className="flex flex-wrap gap-2.5"
            >
              {profile.coreStack.map((tech) => (
                <li
                  key={tech}
                  className="rounded-md border border-rule bg-surface px-3 py-1.5 font-mono text-xs text-secondary"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

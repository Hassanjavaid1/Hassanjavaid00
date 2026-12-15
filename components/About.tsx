import { about } from "../data/portfolio";

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="editorial-rule py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1160px] px-6 sm:px-10 lg:px-12">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <div data-reveal>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
              04 / About
            </p>
            <h2
              id="about-heading"
              className="mt-4 font-serif text-3xl font-normal leading-[1.16] tracking-tight text-ink sm:text-4xl lg:text-[2.6rem]"
            >
              {about.heading}
            </h2>

            <div className="mt-7 space-y-5 text-base leading-[1.8] text-secondary sm:text-[1.0625rem]">
              {about.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>

          <div
            data-reveal
            className="surface-card self-start rounded-2xl p-7 sm:p-9"
          >
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted">
              Technical Toolkit
            </p>

            <div className="mt-6 space-y-7 divide-y divide-rule">
              {about.toolkit.map((group, idx) => (
                <div key={group.label} className={idx > 0 ? "pt-6" : ""}>
                  <h3 className="font-mono text-xs tracking-wide text-accent">
                    {group.label}
                  </h3>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="rounded-md border border-rule bg-canvas px-3 py-1.5 font-mono text-xs text-secondary transition-colors duration-200 hover:border-[var(--accent-border)] hover:text-ink"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

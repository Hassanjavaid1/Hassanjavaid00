import { profile, services } from "../data/portfolio";

export function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="editorial-rule py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1160px] px-6 sm:px-10 lg:px-12">
        <div data-reveal className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
            02 / Services
          </p>
          <h2
            id="services-heading"
            className="mt-4 font-serif text-3xl font-normal tracking-tight text-ink sm:text-4xl lg:text-[2.75rem]"
          >
            Two focused ways we can{" "}
            <em className="italic text-accent">work together</em>.
          </h2>
          <p className="mt-4 text-base leading-[1.7] text-secondary sm:text-lg">
            Available for direct freelance projects and agency subcontracting
            across custom web engineering and WordPress builds.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-10">
          {services.map((service) => (
            <article
              key={service.slug}
              data-reveal
              className="surface-card surface-card-interactive flex flex-col justify-between rounded-2xl p-8 sm:p-10"
            >
              <div>
                <div className="flex items-center justify-between gap-4 border-b border-rule pb-5">
                  <span className="font-mono text-xs tracking-[0.16em] text-accent">
                    {service.number} · {service.subtitle}
                  </span>
                </div>

                <h3 className="mt-6 font-serif text-2xl font-normal tracking-tight text-ink sm:text-[1.9rem]">
                  {service.title}
                </h3>

                <p className="mt-4 text-[15px] leading-[1.75] text-secondary">
                  {service.description}
                </p>

                <ul className="mt-7 space-y-3 border-t border-rule pt-6">
                  {service.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm leading-[1.65] text-ink"
                    >
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-rule pt-6">
                <p className="max-w-sm text-xs leading-relaxed text-muted">
                  {service.idealFor}
                </p>

                <a
                  href={`mailto:${profile.email}?subject=${encodeURIComponent(
                    `${service.title} Inquiry`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-xs text-accent transition-colors hover:text-[var(--accent-hover)]"
                >
                  Discuss project ↗
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

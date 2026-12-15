import { experience } from "../data/portfolio";

export function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="editorial-rule py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1160px] px-6 sm:px-10 lg:px-12">
        <div
          data-reveal
          className="grid grid-cols-1 gap-12 lg:grid-cols-[0.85fr_1.4fr] lg:gap-16"
        >
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
              03 / Experience
            </p>
            <h2
              id="experience-heading"
              className="mt-4 font-serif text-3xl font-normal tracking-tight text-ink sm:text-4xl lg:text-[2.75rem]"
            >
              Where I&apos;ve <em className="italic text-accent">worked</em>.
            </h2>
          </div>

          <div className="relative pl-7 sm:pl-9">
            <div
              aria-hidden="true"
              className="absolute bottom-3 left-[4px] top-3 w-px bg-rule"
            />

            <div className="divide-y divide-rule">
              {experience.map((job, idx) => (
                <article
                  key={`${job.company}-${job.dates}`}
                  data-reveal
                  className={`group relative ${
                    idx === 0 ? "pb-9 pt-1" : "py-9"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className="absolute -left-7 top-2.5 h-2.5 w-2.5 rounded-full border-2 border-accent bg-canvas transition-transform duration-200 group-hover:scale-125 sm:-left-9"
                  />

                  <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
                    <div>
                      <h3 className="font-serif text-2xl font-normal tracking-tight text-ink transition-transform duration-300 group-hover:translate-x-1 sm:text-[1.75rem]">
                        {job.company}
                      </h3>
                      <p className="mt-1 text-base font-medium text-ink/90">
                        {job.role}
                      </p>
                    </div>

                    <p className="font-mono text-xs tracking-wide text-muted transition-colors duration-200 group-hover:text-ink sm:text-[13px]">
                      {job.dates}
                    </p>
                  </div>

                  <p className="mt-3 max-w-xl text-[15px] leading-[1.7] text-secondary">
                    {job.summary}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

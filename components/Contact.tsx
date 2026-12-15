import { profile } from "../data/portfolio";
import { CopyEmailButton, EmailLink } from "./Controls";

export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="editorial-rule py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1160px] px-6 sm:px-10 lg:px-12">
        <div
          data-reveal
          className="surface-card rounded-2xl p-8 sm:p-12 lg:p-14"
        >
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
              05 / Contact
            </p>
            <h2
              id="contact-heading"
              className="mt-4 font-serif text-3xl font-normal leading-[1.15] tracking-tight text-ink sm:text-4xl lg:text-5xl"
            >
              Let&apos;s work <em className="italic text-accent">together</em>.
            </h2>
            <p className="mt-5 text-base leading-[1.75] text-secondary sm:text-lg">
              Have a custom web app or WordPress build in mind? Send me an email
              directly.
            </p>
          </div>

          <div className="mt-10 flex flex-col gap-6 border-t border-rule pt-8 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-wrap items-center gap-4">
              <EmailLink
                email={profile.email}
                className="font-serif text-[1.22rem] tracking-tight text-ink underline decoration-[var(--accent-border)] decoration-2 underline-offset-8 transition-colors duration-200 hover:text-accent sm:text-2xl md:text-3xl"
              />
              <CopyEmailButton email={profile.email} />
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="whitespace-nowrap font-mono text-xs tracking-wide text-secondary transition-colors hover:text-accent"
              >
                GitHub ↗
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="whitespace-nowrap font-mono text-xs tracking-wide text-secondary transition-colors hover:text-accent"
              >
                {profile.linkedinLabel} ↗
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

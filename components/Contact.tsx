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
          <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
                05 / Contact
              </p>
              <h2
                id="contact-heading"
                className="mt-4 font-serif text-3xl font-normal leading-[1.15] tracking-tight text-ink sm:text-4xl lg:text-5xl"
              >
                Open for freelance &{" "}
                <em className="italic text-accent">subcontracting</em>.
              </h2>
              <p className="mt-5 text-base leading-[1.75] text-secondary sm:text-lg">
                Have a custom web application or WordPress build in mind? Send
                an email directly—no forms or extra steps.
              </p>
            </div>

            <span className="inline-flex shrink-0 items-center gap-2.5 self-start whitespace-nowrap rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-4 py-2 font-mono text-xs text-ink lg:self-auto">
              <span className="status-dot" aria-hidden="true" />
              <span>{profile.availability} · {profile.location}</span>
            </span>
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

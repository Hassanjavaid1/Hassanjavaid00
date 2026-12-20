import { getWhatsAppUrl, profile } from "../data/portfolio";
import { CopyEmailAddress } from "./Controls";

function WhatsAppIcon() {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
    </svg>
  );
}

export function Contact() {
  const whatsappUrl = getWhatsAppUrl();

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
              {whatsappUrl
                ? "Have a freelance build, WordPress site, or white-label agency project in mind? Copy my email or message me directly on WhatsApp."
                : "Have a freelance build, WordPress site, or white-label agency project in mind? Click below to copy my email address."}
            </p>
          </div>

          <div className="mt-10 flex flex-col gap-6 border-t border-rule pt-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap items-center gap-4">
              <CopyEmailAddress email={profile.email} />

              {whatsappUrl && (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-5 py-2.5 font-mono text-xs font-medium text-accent transition-colors duration-200 hover:bg-accent hover:text-accentInk"
                >
                  <WhatsAppIcon />
                  <span>Message on WhatsApp</span>
                  <span aria-hidden="true">↗</span>
                </a>
              )}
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

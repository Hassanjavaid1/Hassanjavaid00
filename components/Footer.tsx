import { profile } from "../data/portfolio";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="editorial-rule pb-12 pt-10">
      <div className="mx-auto max-w-[1160px] px-6 sm:px-10 lg:px-12">
        <div className="signature-wrap overflow-hidden py-4" data-reveal>
          <p
            className="signature-text select-none font-serif font-normal text-ink/90"
            aria-label={profile.name}
          >
            {profile.name}
          </p>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-rule pt-6">
          <p className="font-mono text-xs text-muted">
            © {year} {profile.name} · {profile.location}
          </p>

          <a
            href="#page-top"
            className="inline-flex items-center gap-2 rounded-full border border-rule bg-surface px-4 py-2 font-mono text-xs text-secondary transition-colors duration-200 hover:border-[var(--accent-border)] hover:text-ink"
          >
            <span>Back to top</span>
            <span aria-hidden="true">↑</span>
          </a>
        </div>
      </div>
    </footer>
  );
}

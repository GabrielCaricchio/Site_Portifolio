import type { PortfolioData } from '../shared/types';

interface FooterProps {
  data: PortfolioData;
  onNavigateAdmin: () => void;
}

export function Footer({ data, onNavigateAdmin }: FooterProps) {
  return (
    <footer className="border-t border-[var(--border-hairline)] bg-[var(--surface)] px-4 py-8 text-sm text-[var(--text-secondary)] md:px-6">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <span className="font-semibold text-[var(--text-primary)]">
            © {new Date().getFullYear()} {data.footer.copyrightOwner}
          </span>
          <span className="mx-2" aria-hidden="true">
            ·
          </span>
          <span>{data.footer.tagline}</span>
        </div>

        <div className="flex flex-wrap items-center gap-5">
          {data.profile.resumeUrl && (
            <a
              href={data.profile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center font-medium text-[var(--text-primary)] hover:text-[var(--accent-blood)] hover:underline"
            >
              Abrir Currículo
            </a>
          )}
          <button
            type="button"
            onClick={onNavigateAdmin}
            className="min-h-[40px] font-semibold text-[var(--accent-blood)] hover:underline cursor-pointer"
          >
            Painel Admin (/admin)
          </button>
        </div>
      </div>
    </footer>
  );
}

import { ArrowDownRight, Edit3, ExternalLink, FileText, MapPin, Moon, Sun } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import type { ColorTheme, PortfolioData } from '../shared/types';

interface HeroSectionProps {
  data: PortfolioData;
  theme: ColorTheme;
  onToggleTheme: () => void;
  onNavigateAdmin: () => void;
  onOpenResume: () => void;
}

export function HeroSection({
  data,
  theme,
  onToggleTheme,
  onNavigateAdmin,
  onOpenResume,
}: HeroSectionProps) {
  const [imgError, setImgError] = useState(false);

  const heroImage = data.profile.heroImageUrl || data.profile.avatarUrl;

  return (
    <section id="topo" className="px-4 pt-8 pb-12 md:px-6 md:pt-14 md:pb-16">
      <div className="mx-auto max-w-6xl">
        {/* Toolbar discreto abaixo do cabeçalho (fora do Top Bar Contract) */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-hairline)] pb-3 text-xs text-[var(--text-secondary)]">
          <div className="flex flex-col gap-0.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-2">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-[var(--accent-blood)]" aria-hidden="true" />
              <span>{data.profile.location}</span>
            </span>
            <span className="hidden sm:inline" aria-hidden="true">·</span>
            <span>{data.profile.headlineRole}</span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Mudar para modo claro' : 'Mudar para modo escuro'}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md border border-[var(--border-hairline)] bg-[var(--surface)] px-3 py-1.5 font-medium text-[var(--text-primary)] hover:border-[var(--accent-blood)] cursor-pointer whitespace-nowrap shrink-0"
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="h-3.5 w-3.5 text-[var(--accent-blood)]" aria-hidden="true" />
                  <span>Modo Claro</span>
                </>
              ) : (
                <>
                  <Moon className="h-3.5 w-3.5 text-[var(--accent-blood)]" aria-hidden="true" />
                  <span>Modo Escuro</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={onNavigateAdmin}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md border border-[var(--border-hairline)] bg-[var(--surface)] px-3 py-1.5 font-medium text-[var(--accent-blood)] hover:border-[var(--accent-blood)] cursor-pointer whitespace-nowrap shrink-0"
            >
              <Edit3 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Editar Portfólio</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center lg:col-span-7"
          >
            <p className="mb-3 text-sm font-semibold text-[var(--accent-blood)]">
              {data.hero.kicker}
            </p>
            <h1 className="font-display mb-5 text-[clamp(2.25rem,4.4vw,3.75rem)] leading-[1.06] font-bold tracking-tight text-[var(--text-primary)] [text-wrap:balance]">
              {data.hero.title}
            </h1>
            <p className="mb-7 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] md:text-lg">
              {data.hero.bio}
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#projetos"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[var(--accent-blood)] px-5 py-2.5 text-sm font-semibold text-white transition-all duration-150 hover:bg-[var(--accent-blood-hover)] whitespace-nowrap shrink-0"
              >
                <span>{data.hero.primaryCtaLabel}</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              {data.profile.resumeUrl ? (
                <a
                  href={data.profile.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface)] px-5 py-2.5 text-sm font-semibold text-[var(--text-primary)] transition-colors duration-150 hover:border-[var(--accent-blood)] whitespace-nowrap shrink-0"
                >
                  <FileText className="h-4 w-4 text-[var(--accent-blood)]" aria-hidden="true" />
                  <span>{data.hero.secondaryCtaLabel || 'Abrir Currículo'}</span>
                  <ExternalLink className="h-3.5 w-3.5 text-[var(--text-secondary)]" aria-hidden="true" />
                </a>
              ) : (
                <button
                  type="button"
                  onClick={onOpenResume}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface)] px-5 py-2.5 text-sm font-semibold text-[var(--text-primary)] transition-colors duration-150 hover:border-[var(--accent-blood)] cursor-pointer whitespace-nowrap shrink-0"
                >
                  <FileText className="h-4 w-4 text-[var(--accent-blood)]" aria-hidden="true" />
                  <span>{data.hero.secondaryCtaLabel || 'Abrir Currículo'}</span>
                </button>
              )}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative h-full min-h-[260px] overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface-muted)]">
              {heroImage && !imgError ? (
                <img
                  src={heroImage}
                  alt={`Ambiente de trabalho e retrato editorial de ${data.profile.fullName}`}
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover lg:h-full"
                />
              ) : (
                <div className="flex h-full min-h-[260px] flex-col items-center justify-center bg-gradient-to-br from-[var(--surface-muted)] to-[var(--accent-blood-soft)] p-6 text-center">
                  <span className="font-display text-5xl font-bold text-[var(--accent-blood)]">
                    {data.profile.fullName
                      .split(' ')
                      .slice(0, 2)
                      .map((part) => part[0])
                      .join('')}
                  </span>
                  <span className="mt-2 text-sm font-medium text-[var(--text-secondary)]">
                    {data.profile.fullName}
                  </span>
                </div>
              )}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent p-5 text-white">
                <div className="text-sm font-semibold">{data.profile.fullName}</div>
                <div className="text-xs text-white/85">{data.about.targetAreas}</div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Faixa de Métricas Full-Width abaixo do Hero Split */}
        {data.hero.metrics.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.16 }}
            className="mt-8 grid grid-cols-2 overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--surface)] md:grid-cols-4"
          >
            {data.hero.metrics.map((metric, idx) => (
              <div
                key={metric.id}
                className={`p-4 sm:p-5 ${
                  idx < data.hero.metrics.length - 1
                    ? 'border-b border-r border-[var(--border-hairline)] md:border-b-0'
                    : ''
                }`}
              >
                <div className="font-mono-tabular text-lg font-bold text-[var(--accent-blood)] sm:text-xl">
                  {metric.value}
                </div>
                <div className="mt-1 text-xs leading-snug text-[var(--text-secondary)] sm:text-sm">
                  {metric.label}
                </div>
              </div>
            ))}
          </motion.div>
        )}
      </div>
    </section>
  );
}

import { ArrowUpRight, Search } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { filterProjects, type ProjectFilterOption } from '../shared/portfolioLogic';
import type { PortfolioData, ProjectItem } from '../shared/types';

interface ProjectsSectionProps {
  data: PortfolioData;
  onSelectProject: (project: ProjectItem) => void;
}

const FILTERS: ProjectFilterOption[] = ['Todos', 'Concluído', 'Em Desenvolvimento'];

function ProjectArtworkFallback({ title }: { title: string }) {
  const initials = title
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0] ?? '')
    .join('')
    .toUpperCase();

  return (
    <div
      className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[var(--surface-muted)]"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 360 220"
        className="h-full w-full opacity-75"
        preserveAspectRatio="none"
      >
        <defs>
          <pattern id={`grid-${initials}`} width="24" height="24" patternUnits="userSpaceOnUse">
            <path
              d="M 24 0 L 0 0 0 24"
              fill="none"
              stroke="var(--border-hairline)"
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect width="360" height="220" fill={`url(#grid-${initials})`} />
        <path
          d="M 24 176 L 118 82 L 204 134 L 332 44"
          fill="none"
          stroke="var(--accent-blood)"
          strokeWidth="2.5"
        />
        <circle cx="118" cy="82" r="5" fill="var(--accent-blood)" />
        <circle cx="204" cy="134" r="4" fill="var(--text-secondary)" />
        <circle cx="332" cy="44" r="5" fill="var(--accent-blood)" />
      </svg>
      <span className="font-display absolute text-5xl font-bold tracking-tight text-[var(--accent-blood)]/30">
        {initials}
      </span>
    </div>
  );
}

export function ProjectsSection({ data, onSelectProject }: ProjectsSectionProps) {
  const [statusFilter, setStatusFilter] = useState<ProjectFilterOption>('Todos');
  const [searchQuery, setSearchQuery] = useState('');
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  const visibleProjects = filterProjects(data.projects, statusFilter, searchQuery);

  return (
    <section
      id="projetos"
      className="border-t border-[var(--border-hairline)] px-4 py-14 md:px-6 md:py-20"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="mb-2 text-sm font-semibold text-[var(--accent-blood)]">
              {data.projectsSection.kicker}
            </p>
            <h2 className="font-display mb-2 text-3xl font-bold tracking-tight text-[var(--text-primary)] md:text-4xl">
              {data.projectsSection.title}
            </h2>
            <p className="max-w-2xl text-base text-[var(--text-secondary)]">
              {data.projectsSection.subtitle}
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div
              role="group"
              aria-label="Filtrar projetos por status"
              className="flex flex-nowrap items-center gap-1 overflow-x-auto rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-muted)] p-1"
            >
              {FILTERS.map((option) => {
                const active = statusFilter === option;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setStatusFilter(option)}
                    aria-pressed={active}
                    className={`min-h-[38px] rounded-md px-2.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer sm:px-3 ${
                      active
                        ? 'bg-[var(--accent-blood)] text-white'
                        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>

            <div className="relative">
              <label htmlFor="project-search" className="sr-only">
                Buscar projetos por tecnologia ou nome
              </label>
              <Search
                className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[var(--text-secondary)]"
                aria-hidden="true"
              />
              <input
                id="project-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar stack ou nome..."
                className="min-h-[42px] w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--surface)] pr-3 pl-9 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] focus:border-[var(--accent-blood)] focus:outline-none sm:w-56"
              />
            </div>
          </div>
        </div>

        {visibleProjects.length === 0 ? (
          <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface)] p-10 text-center">
            <p className="text-base font-medium text-[var(--text-primary)]">
              Nenhum projeto encontrado para este filtro.
            </p>
            <button
              type="button"
              onClick={() => {
                setStatusFilter('Todos');
                setSearchQuery('');
              }}
              className="mt-4 min-h-[44px] rounded-lg border border-[var(--border-hairline)] px-4 text-sm font-semibold text-[var(--accent-blood)] hover:border-[var(--accent-blood)] cursor-pointer"
            >
              Limpar filtros
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visibleProjects.map((project, index) => {
              const showImage = Boolean(project.imageUrl) && !brokenImages[project.id];
              return (
                <motion.article
                  key={project.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.38, delay: Math.min(index * 0.05, 0.25) }}
                  className={`flex flex-col overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface)] transition-transform duration-200 hover:-translate-y-0.5 ${
                    project.featured && index === 0 ? 'md:col-span-2 lg:col-span-2' : ''
                  }`}
                >
                  <div className="aspect-[16/10] w-full overflow-hidden border-b border-[var(--border-hairline)] bg-[var(--surface-muted)]">
                    {showImage ? (
                      <img
                        src={project.imageUrl}
                        alt={`Imagem ilustrativa do projeto ${project.title}`}
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        onError={() =>
                          setBrokenImages((prev) => ({ ...prev, [project.id]: true }))
                        }
                        className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.02]"
                      />
                    ) : (
                      <ProjectArtworkFallback title={project.title} />
                    )}
                  </div>

                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <div className="mb-2 flex flex-wrap items-center gap-2 text-xs text-[var(--text-secondary)]">
                      <span className="font-semibold text-[var(--accent-blood)]">
                        {project.status}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{project.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono-tabular">{project.year}</span>
                    </div>

                    <h3 className="text-xl font-bold text-[var(--text-primary)]">
                      {project.title}
                    </h3>
                    <p className="mt-0.5 text-sm font-medium text-[var(--text-secondary)]">
                      {project.subtitle}
                    </p>

                    <p className="mt-3 flex-1 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {project.summary}
                    </p>

                    <p className="font-mono-tabular mt-4 border-t border-[var(--border-hairline)] pt-3 text-xs text-[var(--text-secondary)]">
                      {project.technologies.join(' · ')}
                    </p>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        aria-label={`Ver detalhes do projeto ${project.title}`}
                        className="min-h-[44px] rounded-lg bg-[var(--accent-blood)] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[var(--accent-blood-hover)] cursor-pointer whitespace-nowrap shrink-0"
                      >
                        Ver Projeto
                      </button>

                      {project.repoUrl && (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Abrir código de ${project.title} no GitHub`}
                          className="inline-flex min-h-[44px] items-center gap-1 text-xs font-semibold text-[var(--text-primary)] hover:text-[var(--accent-blood)] whitespace-nowrap shrink-0"
                        >
                          <span>GitHub</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}

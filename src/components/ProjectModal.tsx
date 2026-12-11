import { ArrowUpRight, X } from 'lucide-react';
import { useEffect } from 'react';
import type { ProjectItem } from '../shared/types';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface)] p-5 text-[var(--text-primary)] shadow-2xl sm:p-7">
        <div className="flex items-start justify-between gap-4 border-b border-[var(--border-hairline)] pb-4">
          <div>
            <div className="mb-1.5 flex flex-wrap items-center gap-2 text-xs text-[var(--text-secondary)]">
              <span className="font-semibold text-[var(--accent-blood)]">{project.status}</span>
              <span aria-hidden="true">·</span>
              <span>{project.category}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono-tabular">{project.year}</span>
            </div>
            <h3 id="project-modal-title" className="font-display text-3xl font-bold">
              {project.title}
            </h3>
            <p className="text-sm font-medium text-[var(--text-secondary)]">{project.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar detalhes do projeto"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] hover:border-[var(--accent-blood)] cursor-pointer shrink-0"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {project.imageUrl && (
          <div className="mt-5 overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-muted)]">
            <img
              src={project.imageUrl}
              alt={`Visualização ampliada de ${project.title}`}
              referrerPolicy="no-referrer"
              className="max-h-72 w-full object-cover"
            />
          </div>
        )}

        <div className="mt-5 space-y-4">
          <p className="text-base leading-relaxed text-[var(--text-primary)]">
            {project.details || project.summary}
          </p>

          <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--canvas)] p-4">
            <div className="mb-1 text-xs font-semibold text-[var(--text-secondary)]">
              Stack Tecnológica
            </div>
            <div className="font-mono-tabular text-sm text-[var(--text-primary)]">
              {project.technologies.join(' · ')}
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-[var(--border-hairline)] pt-4">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] px-4 text-sm font-semibold hover:border-[var(--accent-blood)]"
            >
              <span>Abrir Demonstração</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          )}
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg bg-[var(--accent-blood)] px-4 text-sm font-semibold text-white hover:bg-[var(--accent-blood-hover)]"
            >
              <span>Ver no GitHub</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          )}
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] rounded-lg border border-[var(--border-hairline)] px-4 text-sm font-semibold hover:border-[var(--accent-blood)] cursor-pointer"
          >
            Fechar
          </button>
        </div>
      </div>
    </div>
  );
}

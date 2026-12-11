import { Download, FileText, X } from 'lucide-react';
import { useEffect } from 'react';
import { generatePortfolioTextCv } from '../shared/portfolioLogic';
import type { PortfolioData } from '../shared/types';

interface ResumeModalProps {
  open: boolean;
  data: PortfolioData;
  onClose: () => void;
}

export function ResumeModal({ open, data, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const cvContent = generatePortfolioTextCv(data);

  const handleDownloadTxt = () => {
    const blob = new Blob([cvContent], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Curriculo-${data.profile.fullName.replace(/\s+/g, '-')}.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface)] text-[var(--text-primary)] shadow-2xl">
        <div className="flex items-center justify-between gap-4 border-b border-[var(--border-hairline)] px-6 py-4">
          <div className="flex items-center gap-2.5">
            <FileText className="h-5 w-5 text-[var(--accent-blood)]" aria-hidden="true" />
            <div>
              <h2 id="resume-modal-title" className="font-display text-2xl font-bold">
                Currículo — {data.profile.fullName}
              </h2>
              <p className="text-xs text-[var(--text-secondary)]">
                {data.profile.headlineRole}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar currículo"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] hover:border-[var(--accent-blood)] cursor-pointer shrink-0"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="overflow-y-auto p-6 space-y-5 text-sm">
          <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--canvas)] p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-[var(--accent-blood)]">
              Contato &amp; Objetivo
            </p>
            <p className="mt-1 font-semibold text-[var(--text-primary)]">
              {data.profile.location} · {data.profile.phone} · {data.profile.email}
            </p>
            <p className="mt-2 leading-relaxed text-[var(--text-secondary)]">{data.about.lead}</p>
          </div>

          <div>
            <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-[var(--accent-blood)]">
              Formação &amp; Trajetória
            </h3>
            <ul className="space-y-2.5">
              {data.education.map((edu) => (
                <li
                  key={edu.id}
                  className="rounded-xl border border-[var(--border-hairline)] bg-[var(--canvas)] p-3.5"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="font-semibold text-[var(--text-primary)]">{edu.title}</span>
                    <span className="font-mono-tabular text-xs text-[var(--text-secondary)]">
                      {edu.period}
                    </span>
                  </div>
                  <div className="text-xs font-medium text-[var(--accent-blood)]">
                    {edu.institution}
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {edu.description}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-[var(--accent-blood)]">
              Projetos Principais
            </h3>
            <ul className="space-y-2">
              {data.projects.slice(0, 4).map((proj) => (
                <li
                  key={proj.id}
                  className="rounded-xl border border-[var(--border-hairline)] bg-[var(--canvas)] p-3.5"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="font-semibold text-[var(--text-primary)]">
                      {proj.title} — {proj.subtitle}
                    </span>
                    <span className="font-mono-tabular text-xs text-[var(--text-secondary)]">
                      {proj.year}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-[var(--text-secondary)]">{proj.summary}</p>
                </li>
              ))}
            </ul>
          </div>

          {data.certificates.length > 0 && (
            <div>
              <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-[var(--accent-blood)]">
                Certificados
              </h3>
              <ul className="space-y-2">
                {data.certificates.map((cert) => (
                  <li
                    key={cert.id}
                    className="rounded-xl border border-[var(--border-hairline)] bg-[var(--canvas)] p-3"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="font-semibold text-[var(--text-primary)]">{cert.name}</span>
                      <span className="font-mono-tabular text-xs text-[var(--text-secondary)]">
                        {cert.date}
                      </span>
                    </div>
                    <div className="text-xs text-[var(--text-secondary)]">
                      {cert.issuer}
                      {cert.verificationCode ? ` · Código: ${cert.verificationCode}` : ''}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-end gap-3 border-t border-[var(--border-hairline)] bg-[var(--canvas)] px-6 py-4">
          <button
            type="button"
            onClick={handleDownloadTxt}
            className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[var(--accent-blood)] px-4 py-2 text-xs font-semibold text-white hover:bg-[var(--accent-blood-hover)] cursor-pointer"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>Baixar Currículo (.txt)</span>
          </button>
        </div>
      </div>
    </div>
  );
}

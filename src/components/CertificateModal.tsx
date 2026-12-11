import { ArrowUpRight, Check, Copy, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { CertificateItem } from '../shared/types';
import { CertificateArtworkFallback } from './CertificatesSection';

interface CertificateModalProps {
  certificate: CertificateItem | null;
  onClose: () => void;
}

export function CertificateModal({ certificate, onClose }: CertificateModalProps) {
  const [brokenImage, setBrokenImage] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setBrokenImage(false);
    setCopied(false);
  }, [certificate]);

  useEffect(() => {
    if (!certificate) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [certificate, onClose]);

  if (!certificate) return null;

  const showImage = Boolean(certificate.imageUrl) && !brokenImage;

  const handleCopy = async () => {
    if (!certificate.verificationCode) return;
    try {
      await navigator.clipboard.writeText(certificate.verificationCode);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore if clipboard unavailable
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="certificate-modal-title"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface)] p-6 shadow-2xl md:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[var(--border-hairline)] pb-4">
          <div>
            <div className="mb-1 flex flex-wrap items-center gap-2 text-xs text-[var(--text-secondary)]">
              <span className="font-mono-tabular font-semibold text-[var(--accent-blood)]">
                {certificate.date || 'Sem data'}
              </span>
              {certificate.issuer && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>{certificate.issuer}</span>
                </>
              )}
            </div>
            <h2
              id="certificate-modal-title"
              className="font-display text-2xl font-bold text-[var(--text-primary)] md:text-3xl"
            >
              {certificate.name}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar detalhes do certificado"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-muted)] text-[var(--text-primary)] hover:border-[var(--accent-blood)] cursor-pointer shrink-0"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-5 overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-muted)]">
          {showImage ? (
            <img
              src={certificate.imageUrl}
              alt={`Certificado ${certificate.name}`}
              referrerPolicy="no-referrer"
              onError={() => setBrokenImage(true)}
              className="max-h-[420px] w-full object-contain bg-[var(--canvas)]"
            />
          ) : (
            <div className="aspect-[16/10] w-full">
              <CertificateArtworkFallback
                name={certificate.name}
                verificationCode={certificate.verificationCode}
              />
            </div>
          )}
        </div>

        <div className="mt-5 space-y-4">
          {certificate.description && (
            <div>
              <h3 className="mb-1 text-sm font-semibold text-[var(--text-primary)]">Descrição</h3>
              <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                {certificate.description}
              </p>
            </div>
          )}

          {certificate.verificationCode && (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--canvas)] p-3.5">
              <div>
                <span className="block text-xs font-medium text-[var(--text-secondary)]">
                  Código de Verificação
                </span>
                <span className="font-mono-tabular text-sm font-bold text-[var(--text-primary)]">
                  {certificate.verificationCode}
                </span>
              </div>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface)] px-3 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent-blood)] cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[var(--accent-blood)]" aria-hidden="true" />
                    <span>Código Copiado</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copiar Código</span>
                  </>
                )}
              </button>
            </div>
          )}

          {certificate.credentialUrl && (
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={certificate.credentialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[var(--accent-blood)] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[var(--accent-blood-hover)]"
              >
                <span>Abrir Credencial / Verificação</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

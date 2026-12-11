import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import type { CertificateItem, PortfolioData } from '../shared/types';

interface CertificatesSectionProps {
  data: PortfolioData;
  onSelectCertificate: (certificate: CertificateItem) => void;
}

export function CertificateArtworkFallback({
  name,
  verificationCode,
}: {
  name: string;
  verificationCode?: string;
}) {
  const initials =
    name
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((w) => w[0] ?? '')
      .join('')
      .toUpperCase() || 'CR';

  return (
    <div
      className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[var(--surface-muted)] p-4"
      aria-hidden="true"
    >
      <svg viewBox="0 0 360 220" className="h-full w-full" preserveAspectRatio="xMidYMid meet">
        <rect
          x="16"
          y="16"
          width="328"
          height="188"
          rx="10"
          fill="var(--surface)"
          stroke="var(--border-hairline)"
          strokeWidth="1.5"
        />
        <rect
          x="26"
          y="26"
          width="308"
          height="168"
          rx="6"
          fill="none"
          stroke="var(--accent-blood)"
          strokeWidth="0.9"
          strokeDasharray="4 4"
          opacity="0.55"
        />
        <line
          x1="48"
          y1="62"
          x2="176"
          y2="62"
          stroke="var(--border-hairline)"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <line
          x1="48"
          y1="82"
          x2="232"
          y2="82"
          stroke="var(--border-hairline)"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <line
          x1="48"
          y1="100"
          x2="196"
          y2="100"
          stroke="var(--border-hairline)"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle
          cx="280"
          cy="142"
          r="26"
          fill="var(--accent-blood)"
          fillOpacity="0.12"
          stroke="var(--accent-blood)"
          strokeWidth="1.8"
        />
        <circle
          cx="280"
          cy="142"
          r="19"
          fill="none"
          stroke="var(--accent-blood)"
          strokeWidth="1"
          opacity="0.7"
        />
        <text
          x="280"
          y="148"
          textAnchor="middle"
          fontSize="15"
          fontWeight="700"
          fill="var(--accent-blood)"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          {initials}
        </text>
        {verificationCode && (
          <text
            x="48"
            y="166"
            fontSize="11"
            fill="var(--text-secondary)"
            opacity="0.85"
            style={{ fontFamily: 'var(--font-mono)' }}
          >
            {verificationCode.slice(0, 26)}
          </text>
        )}
      </svg>
    </div>
  );
}

export function CertificatesSection({ data, onSelectCertificate }: CertificatesSectionProps) {
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopyCode = async (id: string, code: string) => {
    if (!code) return;
    try {
      await navigator.clipboard.writeText(code);
      setCopiedId(id);
      window.setTimeout(() => {
        setCopiedId((current) => (current === id ? null : current));
      }, 2000);
    } catch {
      // Clipboard API unavailable in non-HTTPS contexts
    }
  };

  return (
    <section
      id="certificados"
      className="scroll-mt-20 border-t border-[var(--border-hairline)] px-4 py-14 md:px-6 md:py-20"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 max-w-2xl">
          <p className="mb-2 text-sm font-semibold text-[var(--accent-blood)]">
            {data.certificatesSection.kicker}
          </p>
          <h2 className="font-display mb-2 text-3xl font-bold tracking-tight text-[var(--text-primary)] md:text-4xl">
            {data.certificatesSection.title}
          </h2>
          <p className="text-base text-[var(--text-secondary)]">
            {data.certificatesSection.subtitle}
          </p>
        </div>

        {data.certificates.length === 0 ? (
          <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface)] p-10 text-center">
            <p className="text-sm text-[var(--text-secondary)]">
              Nenhum certificado cadastrado no momento. Adicione certificados pelo Painel Admin.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {data.certificates.map((cert, index) => {
              const showImage = Boolean(cert.imageUrl) && !brokenImages[cert.id];
              const isCopied = copiedId === cert.id;
              return (
                <motion.article
                  key={cert.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.36, delay: Math.min(index * 0.05, 0.25) }}
                  className="flex flex-col overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface)] transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <div className="aspect-[16/10] w-full overflow-hidden border-b border-[var(--border-hairline)] bg-[var(--surface-muted)]">
                    {showImage ? (
                      <img
                        src={cert.imageUrl}
                        alt={`Imagem do certificado ${cert.name}`}
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        onError={() =>
                          setBrokenImages((prev) => ({ ...prev, [cert.id]: true }))
                        }
                        className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.02]"
                      />
                    ) : (
                      <CertificateArtworkFallback
                        name={cert.name}
                        verificationCode={cert.verificationCode}
                      />
                    )}
                  </div>

                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <div className="mb-2 flex flex-wrap items-center gap-2 text-xs text-[var(--text-secondary)]">
                      <span className="font-mono-tabular font-semibold text-[var(--accent-blood)]">
                        {cert.date || 'Sem data'}
                      </span>
                      {cert.issuer && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>{cert.issuer}</span>
                        </>
                      )}
                    </div>

                    <h3 className="text-lg font-bold text-[var(--text-primary)]">{cert.name}</h3>

                    <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {cert.description}
                    </p>

                    {cert.verificationCode && (
                      <div className="mt-4 flex items-center justify-between gap-2 border-t border-[var(--border-hairline)] pt-3">
                        <div className="min-w-0">
                          <span className="block text-[11px] font-medium text-[var(--text-secondary)]">
                            Código de verificação
                          </span>
                          <span className="font-mono-tabular block truncate text-xs font-semibold text-[var(--text-primary)]">
                            {cert.verificationCode}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleCopyCode(cert.id, cert.verificationCode)}
                          aria-label={`Copiar código de verificação de ${cert.name}`}
                          className="inline-flex min-h-[38px] items-center gap-1 rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] px-2.5 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent-blood)] cursor-pointer whitespace-nowrap shrink-0"
                        >
                          {isCopied ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-[var(--accent-blood)]" aria-hidden="true" />
                              <span>Copiado</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Copiar</span>
                            </>
                          )}
                        </button>
                      </div>
                    )}

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => onSelectCertificate(cert)}
                        aria-label={`Ver detalhes do certificado ${cert.name}`}
                        className="min-h-[44px] rounded-lg bg-[var(--accent-blood)] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[var(--accent-blood-hover)] cursor-pointer whitespace-nowrap shrink-0"
                      >
                        Ver Certificado
                      </button>

                      {cert.credentialUrl && (
                        <a
                          href={cert.credentialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Validar certificado ${cert.name} externamente`}
                          className="inline-flex min-h-[44px] items-center gap-1 text-xs font-semibold text-[var(--text-primary)] hover:text-[var(--accent-blood)] whitespace-nowrap shrink-0"
                        >
                          <span>Validar Link</span>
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

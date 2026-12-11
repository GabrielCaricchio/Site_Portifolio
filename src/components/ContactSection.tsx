import { ArrowUpRight, Mail, MapPin, Phone, Send } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { validateContactMessage } from '../shared/portfolioLogic';
import type { PortfolioData } from '../shared/types';

interface ContactSectionProps {
  data: PortfolioData;
}

export function ContactSection({ data }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFeedback(null);

    const validated = validateContactMessage({ name, email, message });
    if (!validated.ok) {
      setFeedback({ type: 'err', text: validated.error });
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(validated.value),
      });
      const body = await res.json();
      if (!res.ok) {
        throw new Error(body.error || 'Erro ao enviar mensagem.');
      }
      setFeedback({
        type: 'ok',
        text: 'Mensagem recebida com sucesso. Obrigada pelo contato!',
      });
      setName('');
      setEmail('');
      setMessage('');
    } catch (err) {
      setFeedback({
        type: 'err',
        text: err instanceof Error ? err.message : 'Não foi possível enviar no momento.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contato"
      className="border-t border-[var(--border-hairline)] px-4 py-14 md:px-6 md:py-20"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="mb-2 text-sm font-semibold text-[var(--accent-blood)]">
            {data.contactSection.kicker}
          </p>
          <h2 className="font-display mb-3 text-3xl font-bold tracking-tight text-[var(--text-primary)] md:text-4xl">
            {data.contactSection.title}
          </h2>
          <p className="mb-6 text-base leading-relaxed text-[var(--text-secondary)]">
            {data.contactSection.subtitle}
          </p>

          <div className="space-y-3 rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface)] p-5 text-sm">
            <div className="flex items-center gap-3">
              <MapPin className="h-4 w-4 shrink-0 text-[var(--accent-blood)]" aria-hidden="true" />
              <span>{data.profile.location}</span>
            </div>
            <div className="flex items-center gap-3">
              <Mail className="h-4 w-4 shrink-0 text-[var(--accent-blood)]" aria-hidden="true" />
              <a
                href={`mailto:${data.profile.email}`}
                className="break-all hover:text-[var(--accent-blood)]"
              >
                {data.profile.email}
              </a>
            </div>
            <div className="flex items-center gap-3">
              <Phone className="h-4 w-4 shrink-0 text-[var(--accent-blood)]" aria-hidden="true" />
              <span>{data.profile.phone}</span>
            </div>

            <div className="flex flex-wrap gap-4 border-t border-[var(--border-hairline)] pt-3">
              {data.profile.githubUrl && (
                <a
                  href={data.profile.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-1 font-semibold text-[var(--accent-blood)] hover:underline"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
              {data.profile.linkedinUrl && (
                <a
                  href={data.profile.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-1 font-semibold text-[var(--accent-blood)] hover:underline"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
              {data.profile.whatsappUrl && (
                <a
                  href={data.profile.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-1 font-semibold text-[var(--accent-blood)] hover:underline"
                >
                  <span>WhatsApp</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
              {data.profile.resumeUrl && (
                <a
                  href={data.profile.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-1 font-semibold text-[var(--accent-blood)] hover:underline"
                >
                  <span>Currículo</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="space-y-4 rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface)] p-5 sm:p-7"
          >
            <div>
              <label
                htmlFor="contact-name"
                className="mb-1.5 block text-sm font-semibold text-[var(--text-primary)]"
              >
                Nome Completo
              </label>
              <input
                id="contact-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                placeholder="Seu nome"
                className="min-h-[44px] w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] px-3.5 py-2 text-sm text-[var(--text-primary)] focus:border-[var(--accent-blood)] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="mb-1.5 block text-sm font-semibold text-[var(--text-primary)]"
              >
                E-mail
              </label>
              <input
                id="contact-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="voce@empresa.com"
                className="min-h-[44px] w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] px-3.5 py-2 text-sm text-[var(--text-primary)] focus:border-[var(--accent-blood)] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="mb-1.5 block text-sm font-semibold text-[var(--text-primary)]"
              >
                Mensagem
              </label>
              <textarea
                id="contact-message"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
                placeholder="Descreva a oportunidade, projeto ou contato..."
                className="w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] focus:border-[var(--accent-blood)] focus:outline-none"
              />
            </div>

            {feedback && (
              <div
                role="status"
                aria-live="polite"
                className={`rounded-lg border px-4 py-3 text-sm font-medium ${
                  feedback.type === 'ok'
                    ? 'border-emerald-600/40 bg-emerald-500/10 text-[var(--text-primary)]'
                    : 'border-[var(--accent-blood)] bg-[var(--accent-blood-soft)] text-[var(--text-primary)]'
                }`}
              >
                {feedback.type === 'ok' ? 'Confirmado: ' : 'Atenção: '}
                {feedback.text}
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg bg-[var(--accent-blood)] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-blood-hover)] disabled:opacity-60 cursor-pointer"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>{submitting ? 'Enviando...' : data.contactSection.submitLabel}</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

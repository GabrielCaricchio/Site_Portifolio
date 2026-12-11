import {
  ArrowLeft,
  ArrowUp,
  ArrowDown,
  LogOut,
  Mail,
  Moon,
  Plus,
  RotateCcw,
  Save,
  Sun,
  Trash2,
} from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import type {
  CertificateItem,
  ColorTheme,
  ContactMessage,
  EducationItem,
  HardSkill,
  PortfolioData,
  ProjectItem,
  TestimonialItem,
} from '../shared/types';
import { ImageUploaderField } from './admin/ImageUploaderField';
import { ResumeUploaderField } from './admin/ResumeUploaderField';

interface AdminPanelProps {
  data: PortfolioData;
  theme: ColorTheme;
  authToken: string | null;
  onToggleTheme: () => void;
  onSave: (nextData: PortfolioData) => Promise<PortfolioData>;
  onReset: () => Promise<PortfolioData>;
  onLogout: () => void;
  onUnauthorized: () => void;
  onBackToSite: () => void;
}

type AdminTab =
  | 'perfil'
  | 'textos'
  | 'projetos'
  | 'stacks'
  | 'formacao'
  | 'certificados'
  | 'aparencia'
  | 'mensagens';

const TABS: Array<{ id: AdminTab; label: string }> = [
  { id: 'perfil', label: 'Perfil & Currículo' },
  { id: 'textos', label: 'Textos & Hero' },
  { id: 'projetos', label: 'Projetos & Posts' },
  { id: 'stacks', label: 'Stacks & Skills' },
  { id: 'formacao', label: 'Formação & Depoimentos' },
  { id: 'certificados', label: 'Certificados' },
  { id: 'aparencia', label: 'Aparência & SEO' },
  { id: 'mensagens', label: 'Mensagens' },
];

const BLOOD_PRESETS = [
  { name: 'Vermelho Sangue', light: '#9E0B16', dark: '#E0313D' },
  { name: 'Carmesim Escuro', light: '#7F0911', dark: '#DC2626' },
  { name: 'Rubi Editorial', light: '#B91C1C', dark: '#EF4444' },
  { name: 'Bordô Profundo', light: '#6E0D1B', dark: '#E11D48' },
];

export function AdminPanel({
  data,
  theme,
  authToken,
  onToggleTheme,
  onSave,
  onReset,
  onLogout,
  onUnauthorized,
  onBackToSite,
}: AdminPanelProps) {
  const [draft, setDraft] = useState<PortfolioData>(() => structuredClone(data));
  const [activeTab, setActiveTab] = useState<AdminTab>('perfil');
  const [saving, setSaving] = useState(false);
  const [statusMsg, setStatusMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [loadingMessages, setLoadingMessages] = useState(false);

  useEffect(() => {
    setDraft(structuredClone(data));
  }, [data]);

  const loadMessages = useCallback(async () => {
    setLoadingMessages(true);
    try {
      const res = await fetch('/api/messages', {
        headers: authToken ? { Authorization: `Bearer ${authToken}` } : {},
      });
      if (res.status === 401) {
        onUnauthorized();
        return;
      }
      if (res.ok) {
        const list = (await res.json()) as ContactMessage[];
        setMessages(list);
      }
    } finally {
      setLoadingMessages(false);
    }
  }, [authToken, onUnauthorized]);

  useEffect(() => {
    if (activeTab === 'mensagens') {
      void loadMessages();
    }
  }, [activeTab, loadMessages]);

  const handleSave = async () => {
    setSaving(true);
    setStatusMsg(null);
    try {
      const saved = await onSave(draft);
      setDraft(structuredClone(saved));
      setStatusMsg({
        type: 'ok',
        text: 'Alterações salvas com sucesso no portfólio.',
      });
    } catch (err) {
      if ((err as { status?: number })?.status === 401) {
        onUnauthorized();
        return;
      }
      setStatusMsg({
        type: 'err',
        text: err instanceof Error ? err.message : 'Erro ao salvar.',
      });
    } finally {
      setSaving(false);
    }
  };

  const handleReset = async () => {
    setSaving(true);
    setStatusMsg(null);
    try {
      const fresh = await onReset();
      setDraft(structuredClone(fresh));
      setStatusMsg({ type: 'ok', text: 'Portfólio restaurado para os dados padrão do currículo.' });
    } catch (err) {
      if ((err as { status?: number })?.status === 401) {
        onUnauthorized();
        return;
      }
      setStatusMsg({
        type: 'err',
        text: err instanceof Error ? err.message : 'Erro ao restaurar.',
      });
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteMessage = async (id: string) => {
    const res = await fetch(`/api/messages/${id}`, {
      method: 'DELETE',
      headers: authToken ? { Authorization: `Bearer ${authToken}` } : {},
    });
    if (res.status === 401) {
      onUnauthorized();
      return;
    }
    if (res.ok) {
      setMessages((prev) => prev.filter((m) => m.id !== id));
    }
  };

  const moveProject = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= draft.projects.length) return;
    const next = [...draft.projects];
    const [item] = next.splice(index, 1);
    next.splice(target, 0, item);
    setDraft({ ...draft, projects: next });
  };

  const addProject = () => {
    const newProj: ProjectItem = {
      id: `proj-${Date.now()}`,
      title: 'Novo Projeto',
      subtitle: 'Descrição curta do projeto',
      category: 'Desenvolvimento Web',
      status: 'Em Desenvolvimento',
      year: String(new Date().getFullYear()),
      summary: 'Resumo objetivo do problema resolvido e funcionalidades principais.',
      details: 'Detalhamento completo da arquitetura, integrações e aprendizado.',
      technologies: ['Java', 'TypeScript', 'SQL'],
      repoUrl: draft.profile.githubUrl,
      liveUrl: '',
      imageUrl: '',
      featured: false,
    };
    setDraft({ ...draft, projects: [newProj, ...draft.projects] });
  };

  const addHardSkill = () => {
    const next: HardSkill = {
      id: `sk-${Date.now()}`,
      name: 'Nova Tecnologia',
      category: 'Back-End',
      level: 'Intermediário',
    };
    setDraft({ ...draft, hardSkills: [...draft.hardSkills, next] });
  };

  const addEducation = () => {
    const next: EducationItem = {
      id: `edu-${Date.now()}`,
      title: 'Nova Formação ou Certificação',
      institution: 'Instituição',
      period: String(new Date().getFullYear()),
      description: 'Descrição das competências desenvolvidas.',
      type: 'Extensão',
    };
    setDraft({ ...draft, education: [...draft.education, next] });
  };

  const addTestimonial = () => {
    const next: TestimonialItem = {
      id: `test-${Date.now()}`,
      author: 'Nome da Pessoa',
      role: 'Cargo',
      organization: 'Empresa ou Projeto',
      quote: 'Depoimento sobre colaboração e entregas.',
    };
    setDraft({ ...draft, testimonials: [...draft.testimonials, next] });
  };

  const moveCertificate = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= draft.certificates.length) return;
    const next = [...draft.certificates];
    const [item] = next.splice(index, 1);
    next.splice(target, 0, item);
    setDraft({ ...draft, certificates: next });
  };

  const addCertificate = () => {
    const next: CertificateItem = {
      id: `cert-${Date.now()}`,
      name: 'Novo Certificado',
      issuer: 'Instituição Emissora',
      description: 'Descrição das competências e carga horária do certificado.',
      date: String(new Date().getFullYear()),
      verificationCode: '',
      credentialUrl: '',
      imageUrl: '',
    };
    setDraft({ ...draft, certificates: [next, ...draft.certificates] });
  };

  return (
    <div className="min-h-screen bg-[var(--canvas)] pb-24 text-[var(--text-primary)]">
      {/* Top Admin Header */}
      <header className="sticky top-0 z-40 border-b border-[var(--border-hairline)] bg-[var(--surface)] px-4 py-3 md:px-6">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onBackToSite}
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] px-3 text-xs font-semibold hover:border-[var(--accent-blood)] cursor-pointer whitespace-nowrap shrink-0"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Voltar ao Portfólio</span>
            </button>
            <div>
              <h1 className="font-display text-xl font-bold sm:text-2xl">
                Painel Administrativo GUI
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label="Alternar modo claro e escuro no painel"
              className="inline-flex min-h-[42px] min-w-[42px] items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] hover:border-[var(--accent-blood)] cursor-pointer"
            >
              {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
            <button
              type="button"
              onClick={handleSave}
              disabled={saving}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[var(--accent-blood)] px-4 text-xs font-semibold text-white hover:bg-[var(--accent-blood-hover)] disabled:opacity-60 cursor-pointer whitespace-nowrap shrink-0"
            >
              <Save className="h-4 w-4" aria-hidden="true" />
              <span>{saving ? 'Salvando...' : 'Salvar Alterações'}</span>
            </button>
            <button
              type="button"
              onClick={onLogout}
              aria-label="Sair do painel administrativo"
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] px-3 text-xs font-semibold text-[var(--accent-blood)] hover:border-[var(--accent-blood)] cursor-pointer whitespace-nowrap shrink-0"
            >
              <LogOut className="h-4 w-4" aria-hidden="true" />
              <span>Sair</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 pt-6 md:px-6">
        {statusMsg && (
          <div
            role="status"
            aria-live="polite"
            className={`mb-5 rounded-xl border px-4 py-3 text-sm font-medium ${
              statusMsg.type === 'ok'
                ? 'border-emerald-600/40 bg-emerald-500/10 text-[var(--text-primary)]'
                : 'border-[var(--accent-blood)] bg-[var(--accent-blood-soft)] text-[var(--text-primary)]'
            }`}
          >
            {statusMsg.text}
          </div>
        )}

        {/* Navigation Tabs */}
        <div
          role="tablist"
          aria-label="Seções de edição do portfólio"
          className="mb-6 flex gap-1.5 overflow-x-auto rounded-xl border border-[var(--border-hairline)] bg-[var(--surface)] p-1.5"
        >
          {TABS.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`min-h-[40px] rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[var(--accent-blood)] text-white'
                    : 'text-[var(--text-secondary)] hover:bg-[var(--surface-muted)] hover:text-[var(--text-primary)]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* TAB: PERFIL & FOTOS */}
        {activeTab === 'perfil' && (
          <div className="space-y-6">
            <section className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface)] p-5 sm:p-6">
              <h2 className="mb-4 text-lg font-bold">Identidade &amp; Contato</h2>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div>
                  <label htmlFor="adm-brand" className="mb-1 block text-xs font-semibold">
                    Nome no Cabeçalho
                  </label>
                  <input
                    id="adm-brand"
                    type="text"
                    value={draft.profile.brandName}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        profile: { ...draft.profile, brandName: e.target.value },
                      })
                    }
                    className="min-h-[42px] w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] px-3 text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="adm-fullname" className="mb-1 block text-xs font-semibold">
                    Nome Completo
                  </label>
                  <input
                    id="adm-fullname"
                    type="text"
                    value={draft.profile.fullName}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        profile: { ...draft.profile, fullName: e.target.value },
                      })
                    }
                    className="min-h-[42px] w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] px-3 text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="adm-role" className="mb-1 block text-xs font-semibold">
                    Subtítulo / Cargo Principal
                  </label>
                  <input
                    id="adm-role"
                    type="text"
                    value={draft.profile.headlineRole}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        profile: { ...draft.profile, headlineRole: e.target.value },
                      })
                    }
                    className="min-h-[42px] w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] px-3 text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="adm-location" className="mb-1 block text-xs font-semibold">
                    Localização
                  </label>
                  <input
                    id="adm-location"
                    type="text"
                    value={draft.profile.location}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        profile: { ...draft.profile, location: e.target.value },
                      })
                    }
                    className="min-h-[42px] w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] px-3 text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="adm-email" className="mb-1 block text-xs font-semibold">
                    E-mail
                  </label>
                  <input
                    id="adm-email"
                    type="email"
                    value={draft.profile.email}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        profile: { ...draft.profile, email: e.target.value },
                      })
                    }
                    className="min-h-[42px] w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] px-3 text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="adm-phone" className="mb-1 block text-xs font-semibold">
                    Telefone
                  </label>
                  <input
                    id="adm-phone"
                    type="text"
                    value={draft.profile.phone}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        profile: { ...draft.profile, phone: e.target.value },
                      })
                    }
                    className="min-h-[42px] w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] px-3 text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="adm-github" className="mb-1 block text-xs font-semibold">
                    URL do GitHub
                  </label>
                  <input
                    id="adm-github"
                    type="url"
                    value={draft.profile.githubUrl}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        profile: { ...draft.profile, githubUrl: e.target.value },
                      })
                    }
                    className="min-h-[42px] w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] px-3 text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="adm-linkedin" className="mb-1 block text-xs font-semibold">
                    URL do LinkedIn
                  </label>
                  <input
                    id="adm-linkedin"
                    type="url"
                    value={draft.profile.linkedinUrl}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        profile: { ...draft.profile, linkedinUrl: e.target.value },
                      })
                    }
                    className="min-h-[42px] w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] px-3 text-sm"
                  />
                </div>
              </div>
            </section>

            <section className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface)] p-5 sm:p-6">
              <h2 className="mb-4 text-lg font-bold">Foto Principal / Capa</h2>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <ImageUploaderField
                  id="adm-hero-img"
                  label="Imagem da Seção Inicial (Hero)"
                  value={draft.profile.heroImageUrl}
                  authToken={authToken}
                  onChange={(url) =>
                    setDraft({
                      ...draft,
                      profile: { ...draft.profile, heroImageUrl: url, avatarUrl: url },
                    })
                  }
                />
                <div className="flex flex-col justify-center rounded-xl border border-[var(--border-hairline)] bg-[var(--canvas)] p-4 text-xs text-[var(--text-secondary)]">
                  <p className="font-semibold text-[var(--text-primary)]">
                    Dica de uso de fotos:
                  </p>
                  <p className="mt-1">
                    Você pode enviar uma foto direto do seu computador/celular (PNG, JPG, WEBP até
                    4MB) ou colar a URL do seu avatar do GitHub.
                  </p>
                  <button
                    type="button"
                    onClick={() =>
                      setDraft({
                        ...draft,
                        profile: {
                          ...draft.profile,
                          heroImageUrl: 'https://avatars.githubusercontent.com/u/229673223?v=4',
                          avatarUrl: 'https://avatars.githubusercontent.com/u/229673223?v=4',
                        },
                      })
                    }
                    className="mt-3 min-h-[38px] self-start rounded-lg border border-[var(--border-hairline)] bg-[var(--surface)] px-3 font-semibold text-[var(--accent-blood)] hover:border-[var(--accent-blood)] cursor-pointer"
                  >
                    Usar Foto Atual do GitHub
                  </button>
                </div>
              </div>
            </section>

            <section className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface)] p-5 sm:p-6">
              <h2 className="mb-1 text-lg font-bold">Currículo (Link ou Arquivo)</h2>
              <p className="mb-4 text-xs text-[var(--text-secondary)]">
                Anexe o PDF/documento do currículo ou informe um link externo para o botão Abrir
                Currículo na página inicial.
              </p>
              <ResumeUploaderField
                id="adm-resume-url"
                label="Arquivo ou Link do Currículo"
                value={draft.profile.resumeUrl}
                authToken={authToken}
                onChange={(url) =>
                  setDraft({
                    ...draft,
                    profile: { ...draft.profile, resumeUrl: url },
                  })
                }
              />
            </section>

            <section className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface)] p-5 sm:p-6">
              <div className="mb-4 flex items-center justify-between gap-2">
                <h2 className="text-lg font-bold">Métricas de Destaque (Faixa Hero)</h2>
                <button
                  type="button"
                  onClick={() =>
                    setDraft({
                      ...draft,
                      hero: {
                        ...draft.hero,
                        metrics: [
                          ...draft.hero.metrics,
                          { id: `m-${Date.now()}`, value: 'Novo', label: 'Descrição da métrica' },
                        ],
                      },
                    })
                  }
                  className="inline-flex min-h-[38px] items-center gap-1 rounded-lg border border-[var(--border-hairline)] px-3 text-xs font-semibold text-[var(--accent-blood)] cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>Adicionar Métrica</span>
                </button>
              </div>
              <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                {draft.hero.metrics.map((metric, idx) => (
                  <div
                    key={metric.id}
                    className="flex flex-col gap-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--canvas)] p-3 sm:flex-row sm:items-center"
                  >
                    <input
                      type="text"
                      aria-label={`Valor da métrica ${idx + 1}`}
                      value={metric.value}
                      onChange={(e) => {
                        const next = [...draft.hero.metrics];
                        next[idx] = { ...metric, value: e.target.value };
                        setDraft({ ...draft, hero: { ...draft.hero, metrics: next } });
                      }}
                      className="min-h-[40px] w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--surface)] px-3 text-sm font-bold sm:w-32"
                    />
                    <input
                      type="text"
                      aria-label={`Rótulo da métrica ${idx + 1}`}
                      value={metric.label}
                      onChange={(e) => {
                        const next = [...draft.hero.metrics];
                        next[idx] = { ...metric, label: e.target.value };
                        setDraft({ ...draft, hero: { ...draft.hero, metrics: next } });
                      }}
                      className="min-h-[40px] flex-1 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface)] px-3 text-sm"
                    />
                    <button
                      type="button"
                      aria-label={`Remover métrica ${metric.label}`}
                      onClick={() => {
                        const next = draft.hero.metrics.filter((_, i) => i !== idx);
                        setDraft({ ...draft, hero: { ...draft.hero, metrics: next } });
                      }}
                      className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg border border-[var(--border-hairline)] text-[var(--accent-blood)] cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* TAB: TEXTOS & HERO */}
        {activeTab === 'textos' && (
          <div className="space-y-6">
            <section className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface)] p-5 sm:p-6 space-y-4">
              <h2 className="text-lg font-bold">Seção Inicial (Hero)</h2>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                <div>
                  <label htmlFor="adm-hero-kicker" className="mb-1 block text-xs font-semibold">
                    Subtítulo Superior (Kicker)
                  </label>
                  <input
                    id="adm-hero-kicker"
                    type="text"
                    value={draft.hero.kicker}
                    onChange={(e) =>
                      setDraft({ ...draft, hero: { ...draft.hero, kicker: e.target.value } })
                    }
                    className="min-h-[42px] w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] px-3 text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="adm-hero-cta1" className="mb-1 block text-xs font-semibold">
                    Botão Primário
                  </label>
                  <input
                    id="adm-hero-cta1"
                    type="text"
                    value={draft.hero.primaryCtaLabel}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        hero: { ...draft.hero, primaryCtaLabel: e.target.value },
                      })
                    }
                    className="min-h-[42px] w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] px-3 text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="adm-hero-cta2" className="mb-1 block text-xs font-semibold">
                    Botão de Currículo
                  </label>
                  <input
                    id="adm-hero-cta2"
                    type="text"
                    value={draft.hero.secondaryCtaLabel}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        hero: { ...draft.hero, secondaryCtaLabel: e.target.value },
                      })
                    }
                    className="min-h-[42px] w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] px-3 text-sm"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="adm-hero-title" className="mb-1 block text-xs font-semibold">
                  Título Principal (Headline)
                </label>
                <input
                  id="adm-hero-title"
                  type="text"
                  value={draft.hero.title}
                  onChange={(e) =>
                    setDraft({ ...draft, hero: { ...draft.hero, title: e.target.value } })
                  }
                  className="min-h-[42px] w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] px-3 text-sm font-semibold"
                />
              </div>
              <div>
                <label htmlFor="adm-hero-bio" className="mb-1 block text-xs font-semibold">
                  Bio de Apresentação
                </label>
                <textarea
                  id="adm-hero-bio"
                  rows={3}
                  value={draft.hero.bio}
                  onChange={(e) =>
                    setDraft({ ...draft, hero: { ...draft.hero, bio: e.target.value } })
                  }
                  className="w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] p-3 text-sm"
                />
              </div>
            </section>

            <section className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface)] p-5 sm:p-6 space-y-4">
              <h2 className="text-lg font-bold">Seção Sobre Mim</h2>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div>
                  <label htmlFor="adm-about-title" className="mb-1 block text-xs font-semibold">
                    Título da Seção
                  </label>
                  <input
                    id="adm-about-title"
                    type="text"
                    value={draft.about.title}
                    onChange={(e) =>
                      setDraft({ ...draft, about: { ...draft.about, title: e.target.value } })
                    }
                    className="min-h-[42px] w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] px-3 text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="adm-about-areas" className="mb-1 block text-xs font-semibold">
                    Áreas Alvo
                  </label>
                  <input
                    id="adm-about-areas"
                    type="text"
                    value={draft.about.targetAreas}
                    onChange={(e) =>
                      setDraft({ ...draft, about: { ...draft.about, targetAreas: e.target.value } })
                    }
                    className="min-h-[42px] w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] px-3 text-sm"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="adm-about-lead" className="mb-1 block text-xs font-semibold">
                  Parágrafo de Destaque
                </label>
                <textarea
                  id="adm-about-lead"
                  rows={2}
                  value={draft.about.lead}
                  onChange={(e) =>
                    setDraft({ ...draft, about: { ...draft.about, lead: e.target.value } })
                  }
                  className="w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] p-3 text-sm"
                />
              </div>
              <div>
                <label htmlFor="adm-about-body" className="mb-1 block text-xs font-semibold">
                  Texto Detalhado
                </label>
                <textarea
                  id="adm-about-body"
                  rows={4}
                  value={draft.about.body}
                  onChange={(e) =>
                    setDraft({ ...draft, about: { ...draft.about, body: e.target.value } })
                  }
                  className="w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] p-3 text-sm"
                />
              </div>
              <div>
                <label htmlFor="adm-about-highlights" className="mb-1 block text-xs font-semibold">
                  Destaques (um por linha)
                </label>
                <textarea
                  id="adm-about-highlights"
                  rows={4}
                  value={draft.about.highlights.join('\n')}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      about: {
                        ...draft.about,
                        highlights: e.target.value.split('\n').filter((l) => l.trim().length > 0),
                      },
                    })
                  }
                  className="w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] p-3 text-sm"
                />
              </div>
            </section>

            <section className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface)] p-5 sm:p-6 space-y-4">
              <h2 className="text-lg font-bold">Contato &amp; Rodapé</h2>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div>
                  <label htmlFor="adm-contact-title" className="mb-1 block text-xs font-semibold">
                    Título de Contato
                  </label>
                  <input
                    id="adm-contact-title"
                    type="text"
                    value={draft.contactSection.title}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        contactSection: { ...draft.contactSection, title: e.target.value },
                      })
                    }
                    className="min-h-[42px] w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] px-3 text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="adm-footer-tag" className="mb-1 block text-xs font-semibold">
                    Texto do Rodapé
                  </label>
                  <input
                    id="adm-footer-tag"
                    type="text"
                    value={draft.footer.tagline}
                    onChange={(e) =>
                      setDraft({ ...draft, footer: { ...draft.footer, tagline: e.target.value } })
                    }
                    className="min-h-[42px] w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] px-3 text-sm"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="adm-contact-sub" className="mb-1 block text-xs font-semibold">
                  Subtítulo de Contato
                </label>
                <input
                  id="adm-contact-sub"
                  type="text"
                  value={draft.contactSection.subtitle}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      contactSection: { ...draft.contactSection, subtitle: e.target.value },
                    })
                  }
                  className="min-h-[42px] w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] px-3 text-sm"
                />
              </div>
            </section>
          </div>
        )}

        {/* TAB: PROJETOS & POSTS */}
        {activeTab === 'projetos' && (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface)] p-5">
              <div>
                <h2 className="text-lg font-bold">Posts de Projetos ({draft.projects.length})</h2>
                <p className="text-xs text-[var(--text-secondary)]">
                  Adicione novos projetos, altere fotos, stacks, links do GitHub e ordem de exibição.
                </p>
              </div>
              <button
                type="button"
                onClick={addProject}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[var(--accent-blood)] px-4 text-xs font-semibold text-white hover:bg-[var(--accent-blood-hover)] cursor-pointer"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
                <span>Adicionar Projeto</span>
              </button>
            </div>

            {draft.projects.map((proj, idx) => (
              <article
                key={proj.id}
                className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface)] p-5 sm:p-6 space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-hairline)] pb-3">
                  <div className="flex items-center gap-2">
                    <span className="font-mono-tabular text-xs font-bold text-[var(--accent-blood)]">
                      #{idx + 1}
                    </span>
                    <h3 className="text-base font-bold">{proj.title || 'Sem título'}</h3>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => moveProject(idx, -1)}
                      disabled={idx === 0}
                      aria-label={`Mover ${proj.title} para cima`}
                      className="inline-flex min-h-[38px] min-w-[38px] items-center justify-center rounded-lg border border-[var(--border-hairline)] disabled:opacity-40 cursor-pointer"
                    >
                      <ArrowUp className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => moveProject(idx, 1)}
                      disabled={idx === draft.projects.length - 1}
                      aria-label={`Mover ${proj.title} para baixo`}
                      className="inline-flex min-h-[38px] min-w-[38px] items-center justify-center rounded-lg border border-[var(--border-hairline)] disabled:opacity-40 cursor-pointer"
                    >
                      <ArrowDown className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setDraft({
                          ...draft,
                          projects: draft.projects.filter((p) => p.id !== proj.id),
                        })
                      }
                      aria-label={`Excluir projeto ${proj.title}`}
                      className="inline-flex min-h-[38px] min-w-[38px] items-center justify-center rounded-lg border border-[var(--border-hairline)] text-[var(--accent-blood)] hover:border-[var(--accent-blood)] cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                  <div>
                    <label
                      htmlFor={`p-title-${proj.id}`}
                      className="mb-1 block text-xs font-semibold"
                    >
                      Nome do Projeto
                    </label>
                    <input
                      id={`p-title-${proj.id}`}
                      type="text"
                      value={proj.title}
                      onChange={(e) => {
                        const next = [...draft.projects];
                        next[idx] = { ...proj, title: e.target.value };
                        setDraft({ ...draft, projects: next });
                      }}
                      className="min-h-[42px] w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] px-3 text-sm"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor={`p-sub-${proj.id}`}
                      className="mb-1 block text-xs font-semibold"
                    >
                      Subtítulo
                    </label>
                    <input
                      id={`p-sub-${proj.id}`}
                      type="text"
                      value={proj.subtitle}
                      onChange={(e) => {
                        const next = [...draft.projects];
                        next[idx] = { ...proj, subtitle: e.target.value };
                        setDraft({ ...draft, projects: next });
                      }}
                      className="min-h-[42px] w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] px-3 text-sm"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor={`p-cat-${proj.id}`}
                      className="mb-1 block text-xs font-semibold"
                    >
                      Categoria
                    </label>
                    <input
                      id={`p-cat-${proj.id}`}
                      type="text"
                      value={proj.category}
                      onChange={(e) => {
                        const next = [...draft.projects];
                        next[idx] = { ...proj, category: e.target.value };
                        setDraft({ ...draft, projects: next });
                      }}
                      className="min-h-[42px] w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] px-3 text-sm"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor={`p-status-${proj.id}`}
                      className="mb-1 block text-xs font-semibold"
                    >
                      Status
                    </label>
                    <select
                      id={`p-status-${proj.id}`}
                      value={proj.status}
                      onChange={(e) => {
                        const next = [...draft.projects];
                        next[idx] = {
                          ...proj,
                          status: e.target.value as ProjectItem['status'],
                        };
                        setDraft({ ...draft, projects: next });
                      }}
                      className="min-h-[42px] w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] px-3 text-sm"
                    >
                      <option value="Concluído">Concluído</option>
                      <option value="Em Desenvolvimento">Em Desenvolvimento</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor={`p-year-${proj.id}`}
                      className="mb-1 block text-xs font-semibold"
                    >
                      Ano
                    </label>
                    <input
                      id={`p-year-${proj.id}`}
                      type="text"
                      value={proj.year}
                      onChange={(e) => {
                        const next = [...draft.projects];
                        next[idx] = { ...proj, year: e.target.value };
                        setDraft({ ...draft, projects: next });
                      }}
                      className="min-h-[42px] w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] px-3 text-sm"
                    />
                  </div>

                  <div className="flex items-end pb-2">
                    <label className="inline-flex cursor-pointer items-center gap-2 text-sm font-medium">
                      <input
                        type="checkbox"
                        checked={proj.featured}
                        onChange={(e) => {
                          const next = [...draft.projects];
                          next[idx] = { ...proj, featured: e.target.checked };
                          setDraft({ ...draft, projects: next });
                        }}
                        className="h-4 w-4 accent-[var(--accent-blood)]"
                      />
                      <span>Destacar Card Principal</span>
                    </label>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div>
                    <label
                      htmlFor={`p-summary-${proj.id}`}
                      className="mb-1 block text-xs font-semibold"
                    >
                      Resumo do Card
                    </label>
                    <textarea
                      id={`p-summary-${proj.id}`}
                      rows={2}
                      value={proj.summary}
                      onChange={(e) => {
                        const next = [...draft.projects];
                        next[idx] = { ...proj, summary: e.target.value };
                        setDraft({ ...draft, projects: next });
                      }}
                      className="w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] p-3 text-sm"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor={`p-details-${proj.id}`}
                      className="mb-1 block text-xs font-semibold"
                    >
                      Descrição Completa (Modal)
                    </label>
                    <textarea
                      id={`p-details-${proj.id}`}
                      rows={2}
                      value={proj.details}
                      onChange={(e) => {
                        const next = [...draft.projects];
                        next[idx] = { ...proj, details: e.target.value };
                        setDraft({ ...draft, projects: next });
                      }}
                      className="w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] p-3 text-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                  <div>
                    <label
                      htmlFor={`p-tech-${proj.id}`}
                      className="mb-1 block text-xs font-semibold"
                    >
                      Tecnologias (separadas por vírgula)
                    </label>
                    <input
                      id={`p-tech-${proj.id}`}
                      type="text"
                      value={proj.technologies.join(', ')}
                      onChange={(e) => {
                        const next = [...draft.projects];
                        next[idx] = {
                          ...proj,
                          technologies: e.target.value
                            .split(',')
                            .map((t) => t.trim())
                            .filter(Boolean),
                        };
                        setDraft({ ...draft, projects: next });
                      }}
                      className="min-h-[42px] w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] px-3 text-sm"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor={`p-repo-${proj.id}`}
                      className="mb-1 block text-xs font-semibold"
                    >
                      Link do GitHub
                    </label>
                    <input
                      id={`p-repo-${proj.id}`}
                      type="url"
                      value={proj.repoUrl}
                      onChange={(e) => {
                        const next = [...draft.projects];
                        next[idx] = { ...proj, repoUrl: e.target.value };
                        setDraft({ ...draft, projects: next });
                      }}
                      className="min-h-[42px] w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] px-3 text-sm"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor={`p-live-${proj.id}`}
                      className="mb-1 block text-xs font-semibold"
                    >
                      Link da Demonstração (opcional)
                    </label>
                    <input
                      id={`p-live-${proj.id}`}
                      type="url"
                      value={proj.liveUrl}
                      onChange={(e) => {
                        const next = [...draft.projects];
                        next[idx] = { ...proj, liveUrl: e.target.value };
                        setDraft({ ...draft, projects: next });
                      }}
                      className="min-h-[42px] w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] px-3 text-sm"
                    />
                  </div>
                </div>

                <ImageUploaderField
                  id={`p-img-${proj.id}`}
                  label="Imagem de Capa do Projeto (ou deixe vazio para arte vetorial automática)"
                  value={proj.imageUrl}
                  authToken={authToken}
                  onChange={(url) => {
                    const next = [...draft.projects];
                    next[idx] = { ...proj, imageUrl: url };
                    setDraft({ ...draft, projects: next });
                  }}
                />
              </article>
            ))}
          </div>
        )}

        {/* TAB: STACKS & SKILLS */}
        {activeTab === 'stacks' && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <section className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface)] p-5 sm:p-6 lg:col-span-7">
              <div className="mb-4 flex items-center justify-between gap-2">
                <h2 className="text-lg font-bold">Hard Skills &amp; Stacks</h2>
                <button
                  type="button"
                  onClick={addHardSkill}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[var(--accent-blood)] px-3 text-xs font-semibold text-white cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>Adicionar Stack</span>
                </button>
              </div>

              <div className="space-y-3">
                {draft.hardSkills.map((sk, idx) => (
                  <div
                    key={sk.id}
                    className="grid grid-cols-1 gap-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--canvas)] p-3 sm:grid-cols-12"
                  >
                    <input
                      type="text"
                      aria-label={`Nome da tecnologia ${idx + 1}`}
                      value={sk.name}
                      onChange={(e) => {
                        const next = [...draft.hardSkills];
                        next[idx] = { ...sk, name: e.target.value };
                        setDraft({ ...draft, hardSkills: next });
                      }}
                      className="min-h-[40px] rounded-lg border border-[var(--border-hairline)] bg-[var(--surface)] px-3 text-sm sm:col-span-4"
                    />
                    <select
                      aria-label={`Categoria de ${sk.name}`}
                      value={sk.category}
                      onChange={(e) => {
                        const next = [...draft.hardSkills];
                        next[idx] = {
                          ...sk,
                          category: e.target.value as HardSkill['category'],
                        };
                        setDraft({ ...draft, hardSkills: next });
                      }}
                      className="min-h-[40px] rounded-lg border border-[var(--border-hairline)] bg-[var(--surface)] px-2 text-sm sm:col-span-4"
                    >
                      <option value="Back-End">Back-End</option>
                      <option value="Front-End">Front-End</option>
                      <option value="Banco de Dados">Banco de Dados</option>
                      <option value="Ferramentas & Gestão">Ferramentas &amp; Gestão</option>
                    </select>
                    <input
                      type="text"
                      aria-label={`Nível ou foco de ${sk.name}`}
                      value={sk.level}
                      onChange={(e) => {
                        const next = [...draft.hardSkills];
                        next[idx] = { ...sk, level: e.target.value };
                        setDraft({ ...draft, hardSkills: next });
                      }}
                      className="min-h-[40px] rounded-lg border border-[var(--border-hairline)] bg-[var(--surface)] px-3 text-sm sm:col-span-3"
                    />
                    <button
                      type="button"
                      aria-label={`Remover stack ${sk.name}`}
                      onClick={() =>
                        setDraft({
                          ...draft,
                          hardSkills: draft.hardSkills.filter((item) => item.id !== sk.id),
                        })
                      }
                      className="inline-flex min-h-[40px] items-center justify-center rounded-lg border border-[var(--border-hairline)] text-[var(--accent-blood)] sm:col-span-1 cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface)] p-5 sm:p-6 lg:col-span-5">
              <h2 className="mb-2 text-lg font-bold">Soft Skills</h2>
              <p className="mb-3 text-xs text-[var(--text-secondary)]">
                Uma competência por linha.
              </p>
              <textarea
                aria-label="Lista de Soft Skills"
                rows={12}
                value={draft.softSkills.join('\n')}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    softSkills: e.target.value.split('\n').filter((line) => line.trim().length > 0),
                  })
                }
                className="w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--canvas)] p-3 text-sm"
              />
            </section>
          </div>
        )}

        {/* TAB: FORMAÇÃO & DEPOIMENTOS */}
        {activeTab === 'formacao' && (
          <div className="space-y-6">
            <section className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface)] p-5 sm:p-6 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-lg font-bold">Formação &amp; Extensão</h2>
                <button
                  type="button"
                  onClick={addEducation}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[var(--accent-blood)] px-3 text-xs font-semibold text-white cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>Adicionar Formação</span>
                </button>
              </div>
              {draft.education.map((edu, idx) => (
                <div
                  key={edu.id}
                  className="space-y-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--canvas)] p-4"
                >
                  <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
                    <input
                      type="text"
                      aria-label={`Título da formação ${idx + 1}`}
                      value={edu.title}
                      onChange={(e) => {
                        const next = [...draft.education];
                        next[idx] = { ...edu, title: e.target.value };
                        setDraft({ ...draft, education: next });
                      }}
                      className="min-h-[40px] rounded-lg border border-[var(--border-hairline)] bg-[var(--surface)] px-3 text-sm font-semibold"
                    />
                    <input
                      type="text"
                      aria-label={`Instituição ${idx + 1}`}
                      value={edu.institution}
                      onChange={(e) => {
                        const next = [...draft.education];
                        next[idx] = { ...edu, institution: e.target.value };
                        setDraft({ ...draft, education: next });
                      }}
                      className="min-h-[40px] rounded-lg border border-[var(--border-hairline)] bg-[var(--surface)] px-3 text-sm"
                    />
                    <div className="flex gap-2">
                      <input
                        type="text"
                        aria-label={`Período ${idx + 1}`}
                        value={edu.period}
                        onChange={(e) => {
                          const next = [...draft.education];
                          next[idx] = { ...edu, period: e.target.value };
                          setDraft({ ...draft, education: next });
                        }}
                        className="min-h-[40px] flex-1 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface)] px-3 text-sm"
                      />
                      <button
                        type="button"
                        aria-label={`Remover formação ${edu.title}`}
                        onClick={() =>
                          setDraft({
                            ...draft,
                            education: draft.education.filter((item) => item.id !== edu.id),
                          })
                        }
                        className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg border border-[var(--border-hairline)] text-[var(--accent-blood)] cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                  <textarea
                    rows={2}
                    aria-label={`Descrição da formação ${edu.title}`}
                    value={edu.description}
                    onChange={(e) => {
                      const next = [...draft.education];
                      next[idx] = { ...edu, description: e.target.value };
                      setDraft({ ...draft, education: next });
                    }}
                    className="w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--surface)] p-2.5 text-sm"
                  />
                </div>
              ))}
            </section>

            <section className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface)] p-5 sm:p-6 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-lg font-bold">Depoimentos</h2>
                <button
                  type="button"
                  onClick={addTestimonial}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[var(--accent-blood)] px-3 text-xs font-semibold text-white cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>Adicionar Depoimento</span>
                </button>
              </div>
              {draft.testimonials.map((t, idx) => (
                <div
                  key={t.id}
                  className="space-y-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--canvas)] p-4"
                >
                  <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
                    <input
                      type="text"
                      aria-label={`Autor ${idx + 1}`}
                      value={t.author}
                      onChange={(e) => {
                        const next = [...draft.testimonials];
                        next[idx] = { ...t, author: e.target.value };
                        setDraft({ ...draft, testimonials: next });
                      }}
                      className="min-h-[40px] rounded-lg border border-[var(--border-hairline)] bg-[var(--surface)] px-3 text-sm font-semibold"
                    />
                    <input
                      type="text"
                      aria-label={`Cargo ${idx + 1}`}
                      value={t.role}
                      onChange={(e) => {
                        const next = [...draft.testimonials];
                        next[idx] = { ...t, role: e.target.value };
                        setDraft({ ...draft, testimonials: next });
                      }}
                      className="min-h-[40px] rounded-lg border border-[var(--border-hairline)] bg-[var(--surface)] px-3 text-sm"
                    />
                    <div className="flex gap-2">
                      <input
                        type="text"
                        aria-label={`Organização ${idx + 1}`}
                        value={t.organization}
                        onChange={(e) => {
                          const next = [...draft.testimonials];
                          next[idx] = { ...t, organization: e.target.value };
                          setDraft({ ...draft, testimonials: next });
                        }}
                        className="min-h-[40px] flex-1 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface)] px-3 text-sm"
                      />
                      <button
                        type="button"
                        aria-label={`Remover depoimento de ${t.author}`}
                        onClick={() =>
                          setDraft({
                            ...draft,
                            testimonials: draft.testimonials.filter((item) => item.id !== t.id),
                          })
                        }
                        className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg border border-[var(--border-hairline)] text-[var(--accent-blood)] cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                  <textarea
                    rows={2}
                    aria-label={`Texto do depoimento de ${t.author}`}
                    value={t.quote}
                    onChange={(e) => {
                      const next = [...draft.testimonials];
                      next[idx] = { ...t, quote: e.target.value };
                      setDraft({ ...draft, testimonials: next });
                    }}
                    className="w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--surface)] p-2.5 text-sm"
                  />
                </div>
              ))}
            </section>
          </div>
        )}

        {/* TAB: CERTIFICADOS */}
        {activeTab === 'certificados' && (
          <div className="space-y-5">
            <section className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface)] p-5 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-lg font-bold">
                    Certificados ({draft.certificates.length})
                  </h2>
                  <p className="text-xs text-[var(--text-secondary)]">
                    Adicione certificados com imagem por arquivo ou link, nome, descrição, data e código de verificação.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={addCertificate}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[var(--accent-blood)] px-4 text-xs font-semibold text-white hover:bg-[var(--accent-blood-hover)] cursor-pointer"
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                  <span>Adicionar Certificado</span>
                </button>
              </div>

              <div className="grid grid-cols-1 gap-4 border-t border-[var(--border-hairline)] pt-4 md:grid-cols-3">
                <div>
                  <label htmlFor="adm-cert-kicker" className="mb-1 block text-xs font-semibold">
                    Subtítulo Superior
                  </label>
                  <input
                    id="adm-cert-kicker"
                    type="text"
                    value={draft.certificatesSection.kicker}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        certificatesSection: {
                          ...draft.certificatesSection,
                          kicker: e.target.value,
                        },
                      })
                    }
                    className="min-h-[42px] w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] px-3 text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="adm-cert-title" className="mb-1 block text-xs font-semibold">
                    Título da Seção
                  </label>
                  <input
                    id="adm-cert-title"
                    type="text"
                    value={draft.certificatesSection.title}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        certificatesSection: {
                          ...draft.certificatesSection,
                          title: e.target.value,
                        },
                      })
                    }
                    className="min-h-[42px] w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] px-3 text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="adm-cert-sub" className="mb-1 block text-xs font-semibold">
                    Descrição da Seção
                  </label>
                  <input
                    id="adm-cert-sub"
                    type="text"
                    value={draft.certificatesSection.subtitle}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        certificatesSection: {
                          ...draft.certificatesSection,
                          subtitle: e.target.value,
                        },
                      })
                    }
                    className="min-h-[42px] w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] px-3 text-sm"
                  />
                </div>
              </div>
            </section>

            {draft.certificates.map((cert, idx) => (
              <article
                key={cert.id}
                className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface)] p-5 sm:p-6 space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-hairline)] pb-3">
                  <div className="flex items-center gap-2">
                    <span className="font-mono-tabular text-xs font-bold text-[var(--accent-blood)]">
                      #{idx + 1}
                    </span>
                    <h3 className="text-base font-bold">{cert.name || 'Sem nome'}</h3>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => moveCertificate(idx, -1)}
                      disabled={idx === 0}
                      aria-label={`Mover certificado ${cert.name} para cima`}
                      className="inline-flex min-h-[38px] min-w-[38px] items-center justify-center rounded-lg border border-[var(--border-hairline)] disabled:opacity-40 cursor-pointer"
                    >
                      <ArrowUp className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => moveCertificate(idx, 1)}
                      disabled={idx === draft.certificates.length - 1}
                      aria-label={`Mover certificado ${cert.name} para baixo`}
                      className="inline-flex min-h-[38px] min-w-[38px] items-center justify-center rounded-lg border border-[var(--border-hairline)] disabled:opacity-40 cursor-pointer"
                    >
                      <ArrowDown className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setDraft({
                          ...draft,
                          certificates: draft.certificates.filter((item) => item.id !== cert.id),
                        })
                      }
                      aria-label={`Excluir certificado ${cert.name}`}
                      className="inline-flex min-h-[38px] min-w-[38px] items-center justify-center rounded-lg border border-[var(--border-hairline)] text-[var(--accent-blood)] hover:border-[var(--accent-blood)] cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                  <div>
                    <label
                      htmlFor={`c-name-${cert.id}`}
                      className="mb-1 block text-xs font-semibold"
                    >
                      Nome do Certificado
                    </label>
                    <input
                      id={`c-name-${cert.id}`}
                      type="text"
                      value={cert.name}
                      onChange={(e) => {
                        const next = [...draft.certificates];
                        next[idx] = { ...cert, name: e.target.value };
                        setDraft({ ...draft, certificates: next });
                      }}
                      className="min-h-[42px] w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] px-3 text-sm"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor={`c-issuer-${cert.id}`}
                      className="mb-1 block text-xs font-semibold"
                    >
                      Instituição Emissora
                    </label>
                    <input
                      id={`c-issuer-${cert.id}`}
                      type="text"
                      value={cert.issuer}
                      onChange={(e) => {
                        const next = [...draft.certificates];
                        next[idx] = { ...cert, issuer: e.target.value };
                        setDraft({ ...draft, certificates: next });
                      }}
                      className="min-h-[42px] w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] px-3 text-sm"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor={`c-date-${cert.id}`}
                      className="mb-1 block text-xs font-semibold"
                    >
                      Data
                    </label>
                    <input
                      id={`c-date-${cert.id}`}
                      type="text"
                      placeholder="Ex: 03/2026 ou 2026"
                      value={cert.date}
                      onChange={(e) => {
                        const next = [...draft.certificates];
                        next[idx] = { ...cert, date: e.target.value };
                        setDraft({ ...draft, certificates: next });
                      }}
                      className="min-h-[42px] w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] px-3 text-sm"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor={`c-code-${cert.id}`}
                      className="mb-1 block text-xs font-semibold"
                    >
                      Código de Verificação
                    </label>
                    <input
                      id={`c-code-${cert.id}`}
                      type="text"
                      placeholder="Ex: CERT-2026-XYZ"
                      value={cert.verificationCode}
                      onChange={(e) => {
                        const next = [...draft.certificates];
                        next[idx] = { ...cert, verificationCode: e.target.value };
                        setDraft({ ...draft, certificates: next });
                      }}
                      className="font-mono-tabular min-h-[42px] w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] px-3 text-sm"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label
                      htmlFor={`c-url-${cert.id}`}
                      className="mb-1 block text-xs font-semibold"
                    >
                      Link de Validação Online (opcional)
                    </label>
                    <input
                      id={`c-url-${cert.id}`}
                      type="url"
                      placeholder="https://..."
                      value={cert.credentialUrl}
                      onChange={(e) => {
                        const next = [...draft.certificates];
                        next[idx] = { ...cert, credentialUrl: e.target.value };
                        setDraft({ ...draft, certificates: next });
                      }}
                      className="min-h-[42px] w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] px-3 text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor={`c-desc-${cert.id}`}
                    className="mb-1 block text-xs font-semibold"
                  >
                    Descrição
                  </label>
                  <textarea
                    id={`c-desc-${cert.id}`}
                    rows={2}
                    value={cert.description}
                    onChange={(e) => {
                      const next = [...draft.certificates];
                      next[idx] = { ...cert, description: e.target.value };
                      setDraft({ ...draft, certificates: next });
                    }}
                    className="w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] p-3 text-sm"
                  />
                </div>

                <ImageUploaderField
                  id={`c-img-${cert.id}`}
                  label="Imagem do Certificado (envie um arquivo ou cole um link)"
                  value={cert.imageUrl}
                  authToken={authToken}
                  onChange={(url) => {
                    const next = [...draft.certificates];
                    next[idx] = { ...cert, imageUrl: url };
                    setDraft({ ...draft, certificates: next });
                  }}
                />
              </article>
            ))}
          </div>
        )}

        {/* TAB: APARÊNCIA & SEO */}
        {activeTab === 'aparencia' && (
          <div className="space-y-6">
            <section className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface)] p-5 sm:p-6 space-y-4">
              <h2 className="text-lg font-bold">Paleta Vermelho Sangue &amp; Tema</h2>
              <div className="flex flex-wrap gap-2">
                {BLOOD_PRESETS.map((preset) => (
                  <button
                    key={preset.name}
                    type="button"
                    onClick={() =>
                      setDraft({
                        ...draft,
                        theme: {
                          ...draft.theme,
                          accentHex: preset.light,
                          accentDarkHex: preset.dark,
                        },
                      })
                    }
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] px-3.5 text-xs font-semibold hover:border-[var(--accent-blood)] cursor-pointer"
                  >
                    <span
                      className="h-3.5 w-3.5 rounded-sm"
                      style={{ backgroundColor: preset.light }}
                      aria-hidden="true"
                    />
                    <span>{preset.name}</span>
                  </button>
                ))}
              </div>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                <div>
                  <label htmlFor="adm-accent-light" className="mb-1 block text-xs font-semibold">
                    Cor Destaque (Modo Claro)
                  </label>
                  <input
                    id="adm-accent-light"
                    type="color"
                    value={draft.theme.accentHex}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        theme: { ...draft.theme, accentHex: e.target.value },
                      })
                    }
                    className="h-11 w-full cursor-pointer rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] p-1"
                  />
                </div>
                <div>
                  <label htmlFor="adm-accent-dark" className="mb-1 block text-xs font-semibold">
                    Cor Destaque (Modo Escuro)
                  </label>
                  <input
                    id="adm-accent-dark"
                    type="color"
                    value={draft.theme.accentDarkHex}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        theme: { ...draft.theme, accentDarkHex: e.target.value },
                      })
                    }
                    className="h-11 w-full cursor-pointer rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] p-1"
                  />
                </div>
                <div>
                  <label htmlFor="adm-def-theme" className="mb-1 block text-xs font-semibold">
                    Tema Inicial Padrão
                  </label>
                  <select
                    id="adm-def-theme"
                    value={draft.theme.defaultTheme}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        theme: {
                          ...draft.theme,
                          defaultTheme: e.target.value as ColorTheme,
                        },
                      })
                    }
                    className="min-h-[44px] w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] px-3 text-sm"
                  >
                    <option value="light">Modo Claro</option>
                    <option value="dark">Modo Escuro</option>
                  </select>
                </div>
              </div>
            </section>

            <section className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface)] p-5 sm:p-6 space-y-4">
              <h2 className="text-lg font-bold">Visibilidade de Seções &amp; SEO</h2>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {(
                  [
                    ['about', 'Sobre Mim'],
                    ['projects', 'Projetos'],
                    ['skills', 'Stacks & Skills'],
                    ['education', 'Formação'],
                    ['certificates', 'Certificados'],
                    ['testimonials', 'Depoimentos'],
                    ['contact', 'Contato'],
                  ] as const
                ).map(([key, label]) => (
                  <label
                    key={key}
                    className="flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] px-3 text-sm font-medium"
                  >
                    <input
                      type="checkbox"
                      checked={draft.sectionsVisible[key]}
                      onChange={(e) =>
                        setDraft({
                          ...draft,
                          sectionsVisible: {
                            ...draft.sectionsVisible,
                            [key]: e.target.checked,
                          },
                        })
                      }
                      className="h-4 w-4 accent-[var(--accent-blood)]"
                    />
                    <span>{label}</span>
                  </label>
                ))}
              </div>

              <div className="grid grid-cols-1 gap-4 pt-2">
                <div>
                  <label htmlFor="adm-seo-title" className="mb-1 block text-xs font-semibold">
                    Título SEO da Página
                  </label>
                  <input
                    id="adm-seo-title"
                    type="text"
                    value={draft.seo.title}
                    onChange={(e) =>
                      setDraft({ ...draft, seo: { ...draft.seo, title: e.target.value } })
                    }
                    className="min-h-[42px] w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] px-3 text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="adm-seo-desc" className="mb-1 block text-xs font-semibold">
                    Meta Descrição SEO
                  </label>
                  <textarea
                    id="adm-seo-desc"
                    rows={2}
                    value={draft.seo.description}
                    onChange={(e) =>
                      setDraft({ ...draft, seo: { ...draft.seo, description: e.target.value } })
                    }
                    className="w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] p-3 text-sm"
                  />
                </div>
              </div>
            </section>

            <section className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface)] p-5 sm:p-6">
              <h2 className="mb-2 text-lg font-bold">Restauração de Dados</h2>
              <p className="mb-4 text-xs text-[var(--text-secondary)]">
                Restaure os textos, projetos e configurações padrão originais do portfólio.
              </p>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[var(--border-hairline)] px-4 text-xs font-semibold text-[var(--accent-blood)] hover:border-[var(--accent-blood)] cursor-pointer"
                >
                  <RotateCcw className="h-4 w-4" />
                  <span>Restaurar Dados Padrão do Currículo</span>
                </button>
              </div>
            </section>
          </div>
        )}

        {/* TAB: MENSAGENS */}
        {activeTab === 'mensagens' && (
          <section className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface)] p-5 sm:p-6">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-bold">Mensagens Recebidas</h2>
              <button
                type="button"
                onClick={loadMessages}
                className="min-h-[38px] rounded-lg border border-[var(--border-hairline)] px-3 text-xs font-semibold cursor-pointer"
              >
                Atualizar
              </button>
            </div>
            {loadingMessages ? (
              <p className="text-sm text-[var(--text-secondary)]">Carregando mensagens...</p>
            ) : messages.length === 0 ? (
              <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--canvas)] p-8 text-center text-sm text-[var(--text-secondary)]">
                <Mail className="mx-auto mb-2 h-6 w-6 text-[var(--accent-blood)]" />
                Nenhuma mensagem enviada pelo formulário ainda.
              </div>
            ) : (
              <div className="space-y-3">
                {messages.map((msg) => (
                  <article
                    key={msg.id}
                    className="flex flex-col justify-between gap-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--canvas)] p-4 sm:flex-row sm:items-start"
                  >
                    <div>
                      <div className="text-sm font-bold">{msg.name}</div>
                      <div className="text-xs text-[var(--text-secondary)]">
                        {msg.email} · {new Date(msg.createdAt).toLocaleString('pt-BR')}
                      </div>
                      <p className="mt-2 text-sm text-[var(--text-primary)]">{msg.message}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleDeleteMessage(msg.id)}
                      aria-label={`Excluir mensagem de ${msg.name}`}
                      className="inline-flex min-h-[38px] min-w-[38px] items-center justify-center rounded-lg border border-[var(--border-hairline)] text-[var(--accent-blood)] cursor-pointer shrink-0"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </article>
                ))}
              </div>
            )}
          </section>
        )}
      </main>
    </div>
  );
}

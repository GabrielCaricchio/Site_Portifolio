import { DEFAULT_PORTFOLIO_DATA } from './defaultPortfolio';
import type { ContactMessage, PortfolioData, ProjectItem, ProjectStatus } from './types';

export type ProjectFilterOption = 'Todos' | ProjectStatus;

export function filterProjects(
  projects: ProjectItem[],
  statusFilter: ProjectFilterOption,
  searchQuery = ''
): ProjectItem[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();
  return projects.filter((project) => {
    const matchesStatus = statusFilter === 'Todos' || project.status === statusFilter;
    if (!matchesStatus) return false;
    if (!normalizedQuery) return true;
    const haystack = [
      project.title,
      project.subtitle,
      project.category,
      project.summary,
      ...project.technologies,
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(normalizedQuery);
  });
}

export function clampFontScale(scale: number): number {
  if (!Number.isFinite(scale)) return 100;
  return Math.min(150, Math.max(87.5, Math.round(scale * 2) / 2));
}

export function isValidHexColor(value: string): boolean {
  return /^#[0-9A-Fa-f]{6}$/.test(value.trim());
}

export function sanitizeUrl(url: string): string {
  const trimmed = url.trim();
  if (!trimmed) return '';
  if (
    trimmed.startsWith('http://') ||
    trimmed.startsWith('https://') ||
    trimmed.startsWith('mailto:') ||
    trimmed.startsWith('/') ||
    trimmed.startsWith('data:image/')
  ) {
    return trimmed;
  }
  return '';
}

export function normalizePortfolioData(raw: unknown): PortfolioData {
  if (!raw || typeof raw !== 'object') {
    return structuredClone(DEFAULT_PORTFOLIO_DATA);
  }
  const input = raw as Partial<PortfolioData>;
  const defaults = DEFAULT_PORTFOLIO_DATA;

  return {
    profile: { ...defaults.profile, ...(input.profile ?? {}) },
    hero: {
      ...defaults.hero,
      ...(input.hero ?? {}),
      metrics: Array.isArray(input.hero?.metrics) ? input.hero.metrics : defaults.hero.metrics,
    },
    about: {
      ...defaults.about,
      ...(input.about ?? {}),
      highlights: Array.isArray(input.about?.highlights)
        ? input.about.highlights
        : defaults.about.highlights,
    },
    projectsSection: { ...defaults.projectsSection, ...(input.projectsSection ?? {}) },
    projects: Array.isArray(input.projects) ? input.projects : defaults.projects,
    skillsSection: { ...defaults.skillsSection, ...(input.skillsSection ?? {}) },
    hardSkills: Array.isArray(input.hardSkills) ? input.hardSkills : defaults.hardSkills,
    softSkills: Array.isArray(input.softSkills) ? input.softSkills : defaults.softSkills,
    educationSection: { ...defaults.educationSection, ...(input.educationSection ?? {}) },
    education: Array.isArray(input.education) ? input.education : defaults.education,
    certificatesSection: {
      ...defaults.certificatesSection,
      ...(input.certificatesSection ?? {}),
    },
    certificates: Array.isArray(input.certificates) ? input.certificates : defaults.certificates,
    testimonialsSection: {
      ...defaults.testimonialsSection,
      ...(input.testimonialsSection ?? {}),
    },
    testimonials: Array.isArray(input.testimonials) ? input.testimonials : defaults.testimonials,
    contactSection: { ...defaults.contactSection, ...(input.contactSection ?? {}) },
    footer: { ...defaults.footer, ...(input.footer ?? {}) },
    seo: { ...defaults.seo, ...(input.seo ?? {}) },
    sectionsVisible: { ...defaults.sectionsVisible, ...(input.sectionsVisible ?? {}) },
    theme: {
      defaultTheme: input.theme?.defaultTheme === 'dark' ? 'dark' : 'light',
      accentHex: isValidHexColor(input.theme?.accentHex ?? '')
        ? input.theme!.accentHex.trim()
        : defaults.theme.accentHex,
      accentDarkHex: isValidHexColor(input.theme?.accentDarkHex ?? '')
        ? input.theme!.accentDarkHex.trim()
        : defaults.theme.accentDarkHex,
    },
  };
}

export function validatePortfolioPayload(
  raw: unknown
): { ok: true; data: PortfolioData } | { ok: false; error: string } {
  if (!raw || typeof raw !== 'object') {
    return { ok: false, error: 'Payload inválido.' };
  }
  const normalized = normalizePortfolioData(raw);
  if (!normalized.profile.fullName.trim()) {
    return { ok: false, error: 'O nome completo no perfil não pode ficar vazio.' };
  }
  if (!normalized.profile.brandName.trim()) {
    return { ok: false, error: 'O nome da marca no cabeçalho não pode ficar vazio.' };
  }
  if (!normalized.hero.title.trim()) {
    return { ok: false, error: 'O título principal da seção inicial é obrigatório.' };
  }
  for (const project of normalized.projects) {
    if (!project.title.trim()) {
      return { ok: false, error: 'Todos os projetos precisam ter um título.' };
    }
    project.repoUrl = sanitizeUrl(project.repoUrl);
    project.liveUrl = sanitizeUrl(project.liveUrl);
    project.imageUrl = sanitizeUrl(project.imageUrl);
  }
  for (const cert of normalized.certificates) {
    if (!cert.name.trim()) {
      return { ok: false, error: 'Todos os certificados precisam ter um nome.' };
    }
    cert.imageUrl = sanitizeUrl(cert.imageUrl);
    cert.credentialUrl = sanitizeUrl(cert.credentialUrl);
  }
  normalized.profile.avatarUrl = sanitizeUrl(normalized.profile.avatarUrl);
  normalized.profile.heroImageUrl = sanitizeUrl(normalized.profile.heroImageUrl);
  normalized.profile.resumeUrl = sanitizeUrl(normalized.profile.resumeUrl);
  normalized.profile.githubUrl = sanitizeUrl(normalized.profile.githubUrl);
  normalized.profile.linkedinUrl = sanitizeUrl(normalized.profile.linkedinUrl);
  normalized.profile.whatsappUrl = sanitizeUrl(normalized.profile.whatsappUrl);

  return { ok: true, data: normalized };
}

export function validateContactMessage(input: {
  name?: unknown;
  email?: unknown;
  message?: unknown;
}):
  | { ok: true; value: Omit<ContactMessage, 'id' | 'createdAt'> }
  | { ok: false; error: string } {
  const name = typeof input.name === 'string' ? input.name.trim() : '';
  const email = typeof input.email === 'string' ? input.email.trim() : '';
  const message = typeof input.message === 'string' ? input.message.trim() : '';

  if (name.length < 2) {
    return { ok: false, error: 'Informe seu nome completo (mínimo 2 caracteres).' };
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { ok: false, error: 'Informe um endereço de e-mail válido.' };
  }
  if (message.length < 10) {
    return { ok: false, error: 'Escreva uma mensagem com pelo menos 10 caracteres.' };
  }

  return { ok: true, value: { name, email, message } };
}

export function generatePortfolioTextCv(data: PortfolioData): string {
  const lines: string[] = [
    data.profile.fullName.toUpperCase(),
    `${data.profile.location} | ${data.profile.phone} | ${data.profile.email}`,
    `GitHub: ${data.profile.githubUrl} | LinkedIn: ${data.profile.linkedinUrl}`,
    '',
    'OBJETIVO',
    `Áreas Alvo: ${data.about.targetAreas}`,
    data.about.lead,
    data.about.body,
    '',
    'FORMAÇÃO E TRAJETÓRIA',
    ...data.education.map(
      (edu) => `- ${edu.title} | ${edu.institution} (${edu.period})\n  ${edu.description}`
    ),
    '',
    'CERTIFICADOS',
    ...data.certificates.map(
      (cert) =>
        `- ${cert.name}${cert.issuer ? ` | ${cert.issuer}` : ''} (${cert.date})${cert.verificationCode ? ` | Código: ${cert.verificationCode}` : ''}\n  ${cert.description}`
    ),
    '',
    'PROJETOS DE DESTAQUE',
    ...data.projects.map(
      (proj) =>
        `- ${proj.title} | ${proj.subtitle} | ${proj.status} (${proj.year})\n  Tecnologias: ${proj.technologies.join(', ')}\n  ${proj.summary}`
    ),
    '',
    'HABILIDADES TÉCNICAS (HARD SKILLS)',
    data.hardSkills.map((s) => `${s.name} (${s.category})`).join(' | '),
    '',
    'COMPETÊNCIAS COMPORTAMENTAIS (SOFT SKILLS)',
    data.softSkills.join(' | '),
  ];

  return lines.join('\n');
}

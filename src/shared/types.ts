export type ProjectStatus = 'Concluído' | 'Em Desenvolvimento';

export type ColorVisionMode =
  | 'default'
  | 'protanopia'
  | 'deuteranopia'
  | 'tritanopia'
  | 'achromatopsia';

export type ColorTheme = 'light' | 'dark';

export interface AccessibilitySettings {
  fontScale: number; // 87.5 to 150
  dyslexiaFont: boolean;
  visionMode: ColorVisionMode;
  highContrast: boolean;
  reducedMotion: boolean;
  focusHighlight: boolean;
}

export interface StatMetric {
  id: string;
  value: string;
  label: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  status: ProjectStatus;
  year: string;
  summary: string;
  details: string;
  technologies: string[];
  repoUrl: string;
  liveUrl: string;
  imageUrl: string;
  featured: boolean;
}

export interface HardSkill {
  id: string;
  name: string;
  category: 'Back-End' | 'Front-End' | 'Banco de Dados' | 'Ferramentas & Gestão';
  level: string;
}

export interface EducationItem {
  id: string;
  title: string;
  institution: string;
  period: string;
  description: string;
  type: 'Graduação' | 'Extensão' | 'Pesquisa';
}

export interface TestimonialItem {
  id: string;
  author: string;
  role: string;
  organization: string;
  quote: string;
}

export interface CertificateItem {
  id: string;
  name: string;
  issuer: string;
  description: string;
  date: string;
  verificationCode: string;
  credentialUrl: string;
  imageUrl: string;
}

export interface SectionVisibility {
  about: boolean;
  projects: boolean;
  skills: boolean;
  education: boolean;
  certificates: boolean;
  testimonials: boolean;
  contact: boolean;
}

export interface ThemeConfig {
  defaultTheme: ColorTheme;
  accentHex: string;
  accentDarkHex: string;
}

export interface PortfolioData {
  profile: {
    brandName: string;
    fullName: string;
    headlineRole: string;
    location: string;
    email: string;
    phone: string;
    whatsappUrl: string;
    githubUrl: string;
    linkedinUrl: string;
    avatarUrl: string;
    heroImageUrl: string;
    resumeUrl: string;
  };
  hero: {
    kicker: string;
    title: string;
    bio: string;
    primaryCtaLabel: string;
    secondaryCtaLabel: string;
    metrics: StatMetric[];
  };
  about: {
    kicker: string;
    title: string;
    targetAreas: string;
    lead: string;
    body: string;
    highlights: string[];
  };
  projectsSection: {
    kicker: string;
    title: string;
    subtitle: string;
  };
  projects: ProjectItem[];
  skillsSection: {
    kicker: string;
    title: string;
    subtitle: string;
  };
  hardSkills: HardSkill[];
  softSkills: string[];
  educationSection: {
    kicker: string;
    title: string;
  };
  education: EducationItem[];
  certificatesSection: {
    kicker: string;
    title: string;
    subtitle: string;
  };
  certificates: CertificateItem[];
  testimonialsSection: {
    kicker: string;
    title: string;
  };
  testimonials: TestimonialItem[];
  contactSection: {
    kicker: string;
    title: string;
    subtitle: string;
    submitLabel: string;
  };
  footer: {
    tagline: string;
    copyrightOwner: string;
  };
  seo: {
    title: string;
    description: string;
  };
  sectionsVisible: SectionVisibility;
  theme: ThemeConfig;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  message: string;
  createdAt: string;
}

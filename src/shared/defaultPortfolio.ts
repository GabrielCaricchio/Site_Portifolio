import type { AccessibilitySettings, PortfolioData } from './types';

export const DEFAULT_ACCESSIBILITY_SETTINGS: AccessibilitySettings = {
  fontScale: 100,
  dyslexiaFont: false,
  visionMode: 'default',
  highContrast: false,
  reducedMotion: false,
  focusHighlight: false,
};

export const DEFAULT_PORTFOLIO_DATA: PortfolioData = {
  profile: {
    brandName: 'Ingrid Motta',
    fullName: 'Ingrid Motta Santos',
    headlineRole: 'Sistemas de Informação · Desenvolvimento Java & Web',
    location: 'Janga, Paulista · Pernambuco',
    email: 'ingrid.motta.santos.06@gmail.com',
    phone: '+55 (81) 98210-2006',
    whatsappUrl:
      'https://wa.me/5581982102006?text=Ol%C3%A1%20Ingrid%2C%20vi%20seu%20portf%C3%B3lio%20e%20gostaria%20de%20conversar.',
    githubUrl: 'https://github.com/Ingrid-Motta06',
    linkedinUrl: 'https://www.linkedin.com/in/ingrid-motta-santos-dev/',
    avatarUrl: '/src/assets/images/hero_workspace_editorial_1797027995834.jpg',
    heroImageUrl: '/src/assets/images/hero_workspace_editorial_1797027995834.jpg',
    resumeUrl: '',
  },
  hero: {
    kicker: 'Sistemas de Informação · UNINASSAU',
    title: 'Software organizado para saúde, educação e gestão digital.',
    bio: 'Graduanda no 4º período de Sistemas de Informação, com foco em desenvolvimento Java, TypeScript, bancos de dados SQL e aplicações web acessíveis com impacto social.',
    primaryCtaLabel: 'Explorar Projetos',
    secondaryCtaLabel: 'Abrir Currículo',
    metrics: [
      { id: 'm-1', value: '4º Período', label: 'Sistemas de Informação · UNINASSAU' },
      { id: 'm-2', value: '12/2028', label: 'Previsão de Conclusão' },
      { id: 'm-3', value: '5+', label: 'Projetos Aplicados com Impacto' },
      { id: 'm-4', value: '10', label: 'Repositórios Públicos no GitHub' },
    ],
  },
  about: {
    kicker: 'Perfil Profissional',
    title: 'Sobre Mim',
    targetAreas: 'Tecnologia · Suporte · Administrativo',
    lead: 'Estudante de Sistemas de Informação pela UNINASSAU Olinda, com experiência em projetos de desenvolvimento de software, organização digital e ferramentas corporativas.',
    body: 'Atuo na construção de plataformas voltadas para triagem médica, alfabetização hospitalar, gestão documental e conscientização em cibersegurança. Tenho facilidade para aprender novas linguagens, trabalhar em equipe e manter código limpo com foco em usabilidade, banco de dados relacional e comunicação clara.',
    highlights: [
      'Desenvolvimento Back-End com Java, Spring Boot e Python',
      'Interfaces Web responsivas com TypeScript, Angular, HTML5 e CSS3',
      'Modelagem e consultas em SQL, MySQL e MongoDB',
      'Domínio de Google Workspace, Canva, Linux Ubuntu e Metodologias Ágeis',
    ],
  },
  projectsSection: {
    kicker: 'Portfólio Selecionado',
    title: 'Projetos em Destaque',
    subtitle: 'Soluções desenvolvidas entre a graduação, ações de extensão e estudos práticos.',
  },
  projects: [
    {
      id: 'proj-humanazy-med',
      title: 'Humanazy Med',
      subtitle: 'Plataforma de triagem de atendimento médico',
      category: 'Saúde & IA',
      status: 'Concluído',
      year: '2026',
      summary:
        'Sistema de triagem de atendimento médico utilizando inteligência artificial e direcionamento para clínicas próximas ao paciente.',
      details:
        'Aplicação desenvolvida para agilizar a pré-avaliação de sintomas e orientar pacientes às unidades de atendimento adequadas conforme proximidade e especialidade, unindo front-end tipado em TypeScript com back-end em Python e persistência SQL.',
      technologies: ['TypeScript', 'HTML', 'CSS', 'Python', 'SQL', 'Git/GitHub'],
      repoUrl: 'https://github.com/Ingrid-Motta06',
      liveUrl: '',
      imageUrl: '/src/assets/images/project_humanazy_med_1797027996975.jpg',
      featured: true,
    },
    {
      id: 'proj-alfabetizai',
      title: 'AlfabetizAI',
      subtitle: 'Alfabetização para crianças internadas em hospitais',
      category: 'Educação & Impacto Social',
      status: 'Concluído',
      year: '2026',
      summary:
        'Site interativo para auxiliar na alfabetização de crianças hospitalizadas (como no IMIP), com arquitetura em camadas e geração de quiz via API da OpenAI.',
      details:
        'Projetado para oferecer continuidade pedagógica lúdica e acessível em ambiente hospitalar. Utiliza arquitetura em camadas em Python, banco SQL, interface web interativa e integração com inteligência artificial para gerar atividades adaptadas.',
      technologies: ['JavaScript', 'HTML', 'CSS', 'Python', 'SQL', 'OpenAI API'],
      repoUrl: 'https://github.com/Ingrid-Motta06/IMIP-Cloves',
      liveUrl: '',
      imageUrl: '/src/assets/images/project_alfabetizai_1797027995845.jpg',
      featured: true,
    },
    {
      id: 'proj-notecore',
      title: 'NoteCore',
      subtitle: 'Sistema corporativo de gestão de arquivos',
      category: 'Gestão Documental',
      status: 'Em Desenvolvimento',
      year: '2026',
      summary:
        'Sistema web de organização, criação e edição de arquivos empresariais com suporte a DOCX, Markdown, PDF, TXT e imagens.',
      details:
        'Construído com back-end em Java e Spring Boot integrado a banco de dados SQL e front-end em TypeScript. Permite centralizar documentos em múltiplos formatos (docx, md, pdf, txt, svg, png, jpg, webp e gif) com fluxo intuitivo para equipes.',
      technologies: ['TypeScript', 'Java', 'Spring Boot', 'SQL', 'HTML', 'CSS'],
      repoUrl: 'https://github.com/Ingrid-Motta06',
      liveUrl: '',
      imageUrl: '/src/assets/images/project_notecore_1797027995820.jpg',
      featured: true,
    },
    {
      id: 'proj-medicalcare',
      title: 'MedicalCare',
      subtitle: 'Sistema de guichê médico inteligente',
      category: 'Gestão Clínica',
      status: 'Concluído',
      year: '2026',
      summary:
        'Sistema de guichê para atendimento médico em clínicas focado em organização de filas, gestão e redução de tempo de espera.',
      details:
        'Implementado originalmente como Smart Guichê na disciplina de desenvolvimento web com Angular, TypeScript/JavaScript e SQL para organizar chamadas, triagem e fluxo de recepção clínica.',
      technologies: ['Angular', 'TypeScript', 'JavaScript', 'HTML', 'CSS', 'SQL'],
      repoUrl: 'https://github.com/Ingrid-Motta06/Trabalho_Web_Smart_Guiche',
      liveUrl: '',
      imageUrl: '',
      featured: false,
    },
    {
      id: 'proj-security-info',
      title: 'Security Info',
      subtitle: 'Quiz educativo e palestra de cibersegurança',
      category: 'Cibersegurança & Extensão',
      status: 'Concluído',
      year: '2025',
      summary:
        'Site de informação e conscientização sobre segurança digital com quiz interativo, apresentado em palestra no Sesc de Casa Amarela.',
      details:
        'Projeto de extensão universitária voltado à inclusão e proteção digital da comunidade, explicando boas práticas contra golpes, senhas seguras e privacidade por meio de conteúdo visual e quiz dinâmico.',
      technologies: ['JavaScript', 'HTML', 'CSS', 'Canva', 'Git/GitHub'],
      repoUrl: 'https://github.com/Ingrid-Motta06/Security-Info',
      liveUrl: '',
      imageUrl: '',
      featured: false,
    },
    {
      id: 'proj-angular-weather',
      title: 'AngularWeather & Projetos Web',
      subtitle: 'Aplicação de previsão climática e estudos front-end',
      category: 'Front-End & Extensão',
      status: 'Concluído',
      year: '2026',
      summary:
        'Conjunto de projetos acadêmicos no GitHub incluindo painel meteorológico em Angular, relógio digital e jogos em JavaScript.',
      details:
        'Repositórios dedicados à consolidação de fundamentos de programação web, consumo de APIs, manipulação de DOM, responsividade CSS e versionamento contínuo com Git.',
      technologies: ['Angular', 'TypeScript', 'JavaScript', 'HTML', 'CSS'],
      repoUrl: 'https://github.com/Ingrid-Motta06/AngularWeather',
      liveUrl: '',
      imageUrl: '',
      featured: false,
    },
  ],
  skillsSection: {
    kicker: 'Competências Técnicas & Comportamentais',
    title: 'Stacks & Habilidades',
    subtitle: 'Tecnologias utilizadas em projetos acadêmicos, extensão universitária e rotina de desenvolvimento.',
  },
  hardSkills: [
    { id: 'sk-java', name: 'Java', category: 'Back-End', level: 'Foco Principal' },
    { id: 'sk-spring', name: 'Spring Boot', category: 'Back-End', level: 'Projetos Web' },
    { id: 'sk-python', name: 'Python', category: 'Back-End', level: 'APIs & IA' },
    { id: 'sk-ts', name: 'TypeScript', category: 'Front-End', level: 'Aplicações Tipadas' },
    { id: 'sk-js', name: 'JavaScript', category: 'Front-End', level: 'Interatividade' },
    { id: 'sk-angular', name: 'Angular', category: 'Front-End', level: 'SPAs' },
    { id: 'sk-html-css', name: 'HTML5 & CSS3', category: 'Front-End', level: 'Semântica & Layout' },
    { id: 'sk-sql', name: 'SQL & MySQL', category: 'Banco de Dados', level: 'Modelagem Relacional' },
    { id: 'sk-mongo', name: 'MongoDB', category: 'Banco de Dados', level: 'NoSQL' },
    { id: 'sk-git', name: 'Git & GitHub', category: 'Ferramentas & Gestão', level: 'Versionamento' },
    { id: 'sk-workspace', name: 'Google Docs & Planilhas', category: 'Ferramentas & Gestão', level: 'Produtividade' },
    { id: 'sk-linux', name: 'Linux (Ubuntu) & Suporte', category: 'Ferramentas & Gestão', level: 'Manutenção & CLI' },
    { id: 'sk-agile', name: 'Metodologias Ágeis & Canva', category: 'Ferramentas & Gestão', level: 'Gestão & Design' },
  ],
  softSkills: [
    'Organização',
    'Proatividade',
    'Trabalho em equipe',
    'Adaptabilidade',
    'Aprendizado rápido',
    'Disposição e busca por aprendizado',
    'Carisma',
    'Empatia',
    'Comunicação clara',
  ],
  educationSection: {
    kicker: 'Trajetória Acadêmica & Extensão',
    title: 'Formação & Atuação',
  },
  education: [
    {
      id: 'edu-uninassau',
      title: 'Bacharelado em Sistemas de Informação',
      institution: 'UNINASSAU Olinda',
      period: '4º Período · Previsão 12/2028',
      description:
        'Formação superior com ênfase em engenharia de software, estruturas de dados, bancos de dados relacionais, desenvolvimento web e gestão de tecnologia.',
      type: 'Graduação',
    },
    {
      id: 'edu-sesc',
      title: 'Palestra & Projeto de Extensão: Security Info',
      institution: 'Sesc de Casa Amarela',
      period: '2025',
      description:
        'Condução de palestra comunitária e desenvolvimento de plataforma educativa com quiz sobre segurança digital e prevenção de fraudes.',
      type: 'Extensão',
    },
    {
      id: 'edu-imip',
      title: 'Desenvolvimento Social & Saúde Digital (AlfabetizAI / Humanazy Med)',
      institution: 'Projetos Aplicados · Ambiente Hospitalar (IMIP)',
      period: '2025 — 2026',
      description:
        'Criação de soluções tecnológicas acessíveis voltadas para alfabetização de crianças hospitalizadas e triagem inteligente de clínicas.',
      type: 'Pesquisa',
    },
  ],
  certificatesSection: {
    kicker: 'Credenciais & Qualificações',
    title: 'Certificados',
    subtitle: 'Cursos, extensões universitárias e certificações técnicas com código de verificação.',
  },
  certificates: [
    {
      id: 'cert-java-spring',
      name: 'Desenvolvimento Back-End com Java & Spring Boot',
      issuer: 'Formação Acadêmica & Extensão',
      description:
        'Construção de APIs RESTful, programação orientada a objetos, boas práticas de arquitetura em camadas e integração com bancos SQL.',
      date: '2026',
      verificationCode: 'CERT-IMS-JAVA-2026',
      credentialUrl: 'https://github.com/Ingrid-Motta06',
      imageUrl: '',
    },
    {
      id: 'cert-security-info',
      name: 'Extensão Universitária: Conscientização em Cibersegurança',
      issuer: 'Sesc Casa Amarela · UNINASSAU',
      description:
        'Certificado de apresentação e desenvolvimento de plataforma educativa sobre segurança digital, senhas fortes e prevenção a golpes.',
      date: '2025',
      verificationCode: 'EXT-SESC-SEC-2025',
      credentialUrl: 'https://github.com/Ingrid-Motta06/Security-Info',
      imageUrl: '',
    },
    {
      id: 'cert-sql-dados',
      name: 'Modelagem de Banco de Dados Relacional & SQL',
      issuer: 'Sistemas de Informação · UNINASSAU',
      description:
        'Modelagem entidade-relacionamento, normalização, consultas SQL estruturadas em MySQL e persistência para aplicações web.',
      date: '2025',
      verificationCode: 'CERT-IMS-SQL-2025',
      credentialUrl: '',
      imageUrl: '',
    },
  ],
  testimonialsSection: {
    kicker: 'Recomendações',
    title: 'Depoimentos',
  },
  testimonials: [
    {
      id: 'test-1',
      author: 'Carlos Eduardo Nunes',
      role: 'Gerente de Projetos',
      organization: 'TechNova',
      quote:
        'Ingrid demonstra uma curva de aprendizado rápida, dedicação constante e muito cuidado com a organização e a usabilidade dos seus projetos.',
    },
    {
      id: 'test-2',
      author: 'Juliana Prado Santos',
      role: 'Senior Product Designer',
      organization: 'Inovação Social',
      quote:
        'A sensibilidade técnica da Ingrid em projetos de impacto social como o AlfabetizAI e o Security Info inspira toda a equipe.',
    },
    {
      id: 'test-3',
      author: 'Marcos Vinícius Alves',
      role: 'Tech Lead',
      organization: 'CodeBridge',
      quote:
        'Código estruturado, interesse genuíno em boas práticas de arquitetura e comunicação clara em todas as entregas.',
    },
  ],
  contactSection: {
    kicker: 'Contato Direto',
    title: 'Vamos Conversar',
    subtitle:
      'Aberta a oportunidades em Tecnologia, Desenvolvimento Java/Web, Suporte e áreas Administrativas.',
    submitLabel: 'Enviar Mensagem',
  },
  footer: {
    tagline: 'Portfólio profissional editável com acessibilidade e modo claro/escuro.',
    copyrightOwner: 'Ingrid Motta Santos',
  },
  seo: {
    title: 'Ingrid Motta Santos — Sistemas de Informação & Desenvolvimento',
    description:
      'Portfólio profissional de Ingrid Motta Santos: projetos em Java, TypeScript, Python, SQL e impacto social.',
  },
  sectionsVisible: {
    about: true,
    projects: true,
    skills: true,
    education: true,
    certificates: true,
    testimonials: true,
    contact: true,
  },
  theme: {
    defaultTheme: 'light',
    accentHex: '#9E0B16',
    accentDarkHex: '#E0313D',
  },
};

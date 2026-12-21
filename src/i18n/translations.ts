import type { CategoryFilter, Locale } from '../data/resources';

export interface TranslationDict {
  nav: {
    brandSlug: string;
    resourcesLabel: string;
    backToSite: string;
    toggleTitle: string;
    siteVisitsLabel: string;
  };
  header: {
    eyebrow: string;
    title: string;
    subtitle: string;
    cliCopy: string;
    cliCopied: string;
    searchPlaceholder: string;
    metricsSkills: string;
    metricsClicks: string;
    metricsVisits: string;
    emptySearch: string;
  };
  filters: Record<CategoryFilter, string>;
  skills: {
    kicker: string;
    title: string;
    copyInstallBtn: string;
    copiedBtn: string;
    openGithub: string;
    clicksUnit: string;
    hardSkillsTitle: string;
    hardSkillsList: string;
    viewStackBtn: string;
  };
  coupons: {
    kicker: string;
    title: string;
    copyCode: string;
  };
  roadmaps: {
    kicker: string;
    title: string;
  };
  personal: {
    kicker: string;
    title: string;
    viewDetails: string;
    copyContext: string;
  };
  opensource: {
    kicker: string;
    title: string;
    githubLink: string;
    viewDetails: string;
    copyContext: string;
  };
  modal: {
    close: string;
    hardSkillsTitle: string;
    hardSkillsSubtitle: string;
    highlightsTitle: string;
    openRepo: string;
    skillPromptLabel: string;
    skillCliLabel: string;
    copyPromptBtn: string;
    copyCliBtn: string;
    openSkillMd: string;
  };
  footer: {
    tagline: string;
    mainSite: string;
    copyEmail: string;
  };
  toast: {
    copiedPrompt: string;
    copiedCli: string;
    copiedContext: string;
    copiedCoupon: string;
    copiedEmail: string;
    copyError: string;
  };
}

export const TRANSLATIONS: Record<Locale, TranslationDict> = {
  pt: {
    nav: {
      brandSlug: 'recursos',
      resourcesLabel: 'diretório',
      backToSite: 'laricode.com',
      toggleTitle: 'Switch to English',
      siteVisitsLabel: 'acessos',
    },
    header: {
      eyebrow: 'LARICODE · DIRETÓRIO DE RECURSOS',
      title: 'Skills, Cupons & Roadmaps',
      subtitle: 'Hub minimalista com Agent Skills, cupons de parceiros, trilhas de estudo e projetos open source.',
      cliCopy: 'Copiar',
      cliCopied: 'Copiado',
      searchPlaceholder: 'Buscar skills, cupons, roadmaps ou projetos...',
      metricsSkills: 'skills',
      metricsClicks: 'cliques em skills',
      metricsVisits: 'acessos ao site',
      emptySearch: 'Nenhum recurso encontrado para essa busca.',
    },
    filters: {
      all: 'Todos',
      skills: 'Skills',
      coupons: 'Cupons (5)',
      roadmaps: 'Roadmaps',
      personal: 'Projetos Pessoais',
      opensource: 'Open Source',
    },
    skills: {
      kicker: 'AGENT SKILLS · LARI-SKILLS',
      title: 'Diretório de Skills',
      copyInstallBtn: 'Copiar pedido pro agente',
      copiedBtn: 'Copiado!',
      openGithub: 'GitHub',
      clicksUnit: 'acessos',
      hardSkillsTitle: 'Hard Skills & Stack Técnica',
      hardSkillsList: 'IA Generativa · AI Agents · RAG · MCP · React · Next.js · NestJS · TypeScript · Cloud',
      viewStackBtn: 'Ver stack completa',
    },
    coupons: {
      kicker: 'PARCERIAS OFICIAIS',
      title: 'Cupons Exclusivos',
      copyCode: 'Copiar',
    },
    roadmaps: {
      kicker: 'TRILHA DE ESTUDOS',
      title: 'O que estou estudando',
    },
    personal: {
      kicker: 'EXPERIMENTOS & PRODUTOS',
      title: 'Projetos Pessoais',
      viewDetails: 'Ver detalhes',
      copyContext: 'Copiar contexto',
    },
    opensource: {
      kicker: 'CÓDIGO ABERTO',
      title: 'Open Source',
      githubLink: 'GitHub @larialbu',
      viewDetails: 'Ver detalhes',
      copyContext: 'Copiar contexto',
    },
    modal: {
      close: 'Fechar',
      hardSkillsTitle: 'Hard Skills & Stack Técnica',
      hardSkillsSubtitle: 'Tecnologias, protocolos e ferramentas que utilizo no dia a dia.',
      highlightsTitle: 'Destaques',
      openRepo: 'Abrir no GitHub',
      skillPromptLabel: 'Prompt pronto para copiar pro seu agente',
      skillCliLabel: 'Instalação direta via CLI',
      copyPromptBtn: 'Copiar prompt',
      copyCliBtn: 'Copiar CLI',
      openSkillMd: 'Abrir SKILL.md no GitHub',
    },
    footer: {
      tagline: 'recursos.laricode — Larissa Albuquerque',
      mainSite: 'laricode.com',
      copyEmail: 'Copiar e-mail',
    },
    toast: {
      copiedPrompt: 'Prompt copiado!',
      copiedCli: 'Comando CLI copiado!',
      copiedContext: 'Contexto copiado!',
      copiedCoupon: 'Cupom copiado:',
      copiedEmail: 'E-mail copiado:',
      copyError: 'Não foi possível copiar automaticamente.',
    },
  },
  en: {
    nav: {
      brandSlug: 'resources',
      resourcesLabel: 'directory',
      backToSite: 'laricode.com',
      toggleTitle: 'Mudar para Português',
      siteVisitsLabel: 'visits',
    },
    header: {
      eyebrow: 'LARICODE · RESOURCES DIRECTORY',
      title: 'Skills, Coupons & Roadmaps',
      subtitle: 'Minimalist hub for Agent Skills, partner coupons, study tracks, and open-source projects.',
      cliCopy: 'Copy',
      cliCopied: 'Copied',
      searchPlaceholder: 'Search skills, coupons, roadmaps, or projects...',
      metricsSkills: 'skills',
      metricsClicks: 'skill clicks',
      metricsVisits: 'site visits',
      emptySearch: 'No resources matched your search.',
    },
    filters: {
      all: 'All',
      skills: 'Skills',
      coupons: 'Coupons (5)',
      roadmaps: 'Roadmaps',
      personal: 'Personal Projects',
      opensource: 'Open Source',
    },
    skills: {
      kicker: 'AGENT SKILLS · LARI-SKILLS',
      title: 'Skills Directory',
      copyInstallBtn: 'Copy agent prompt',
      copiedBtn: 'Copied!',
      openGithub: 'GitHub',
      clicksUnit: 'clicks',
      hardSkillsTitle: 'Hard Skills & Tech Stack',
      hardSkillsList: 'Generative AI · AI Agents · RAG · MCP · React · Next.js · NestJS · TypeScript · Cloud',
      viewStackBtn: 'View full stack',
    },
    coupons: {
      kicker: 'OFFICIAL PARTNERSHIPS',
      title: 'Exclusive Coupons',
      copyCode: 'Copy',
    },
    roadmaps: {
      kicker: 'LEARNING TRACKS',
      title: 'What I’m Studying',
    },
    personal: {
      kicker: 'EXPERIMENTS & PRODUCTS',
      title: 'Personal Projects',
      viewDetails: 'View details',
      copyContext: 'Copy context',
    },
    opensource: {
      kicker: 'OPEN SOURCE',
      title: 'Open Source',
      githubLink: 'GitHub @larialbu',
      viewDetails: 'View details',
      copyContext: 'Copy context',
    },
    modal: {
      close: 'Close',
      hardSkillsTitle: 'Hard Skills & Tech Stack',
      hardSkillsSubtitle: 'Technologies, protocols, and tools I work with daily.',
      highlightsTitle: 'Highlights',
      openRepo: 'Open on GitHub',
      skillPromptLabel: 'Ready-to-copy prompt for your agent',
      skillCliLabel: 'Direct CLI install',
      copyPromptBtn: 'Copy prompt',
      copyCliBtn: 'Copy CLI',
      openSkillMd: 'Open SKILL.md on GitHub',
    },
    footer: {
      tagline: 'resources.laricode — Larissa Albuquerque',
      mainSite: 'laricode.com',
      copyEmail: 'Copy email',
    },
    toast: {
      copiedPrompt: 'Prompt copied!',
      copiedCli: 'CLI command copied!',
      copiedContext: 'Context copied!',
      copiedCoupon: 'Coupon copied:',
      copiedEmail: 'Email copied:',
      copyError: 'Could not copy automatically.',
    },
  },
};

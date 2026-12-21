export type Locale = 'pt' | 'en';

export type CategoryFilter =
  | 'all'
  | 'skills'
  | 'coupons'
  | 'roadmaps'
  | 'personal'
  | 'opensource';

export interface LocalizedText {
  pt: string;
  en: string;
}

export interface SkillItem {
  command: string;
  description: LocalizedText;
  url: string;
}

export interface CouponItem {
  id: string;
  partner: string;
  code: string | null;
  title: LocalizedText;
  description: LocalizedText;
  ctaLabel: LocalizedText;
  url: string;
}

export interface RoadmapPhase {
  phase: string;
  statusType: 'done' | 'active' | 'next';
  statusLabel: LocalizedText;
  title: LocalizedText;
  items: LocalizedText[];
  tags: string[];
}

export interface RoadmapTrack {
  id: string;
  label: LocalizedText;
  progress: LocalizedText;
  phases: RoadmapPhase[];
}

export interface ProjectDetailItem {
  id: string;
  kind: 'personal' | 'opensource';
  eyebrow: LocalizedText;
  title: LocalizedText;
  summary: LocalizedText;
  details: LocalizedText;
  highlights: LocalizedText[];
  tags: string[];
  repoUrl: string | null;
  repoSlug?: string;
  stars: number;
  forks: number;
}

export interface HardSkillGroup {
  category: LocalizedText;
  items: string[];
}

export const LARICODE_HOME_URL = 'https://www.laricode.com/';
export const LARI_APPS_URL = 'https://larialbu.github.io/lari-apps/';
export const GITHUB_PROFILE_URL = 'https://github.com/larialbu';
export const LARI_SKILLS_REPO_URL = 'https://github.com/larialbu/lari-skills';
export const CONTACT_EMAIL = 'contato.lari.devcode@gmail.com';

export const SKILLS_INSTALL_PROMPT: LocalizedText = {
  pt: 'Instale as 13 Agent Skills do repositório https://github.com/larialbu/lari-skills no meu ambiente e liste os comandos disponíveis após concluir.',
  en: 'Install the 13 Agent Skills from https://github.com/larialbu/lari-skills in my environment and list the available commands once done.',
};

export const SKILLS: SkillItem[] = [
  {
    command: '/sdd-architect',
    description: {
      pt: 'Transforma uma ideia vaga em spec.md, requirements.md e context-architecture.md antes de codar.',
      en: 'Turns a vague idea into spec.md, requirements.md, and context-architecture.md before coding.',
    },
    url: 'https://github.com/larialbu/lari-skills/blob/main/skills/beta/sdd-architect/SKILL.md',
  },
  {
    command: '/context-harness',
    description: {
      pt: 'Audita prompts, limites de MCPs/ferramentas e memória para reduzir alucinações e inchaço.',
      en: 'Audits prompts, MCP/tool limits, and memory to reduce hallucinations and context bloat.',
    },
    url: 'https://github.com/larialbu/lari-skills/blob/main/skills/beta/context-harness/SKILL.md',
  },
  {
    command: '/rag-reviewer',
    description: {
      pt: 'Diagnostica falhas em pipelines RAG e sugere ajustes de chunking, metadados e avaliação.',
      en: 'Diagnoses RAG pipeline failures and suggests chunking, metadata, and evaluation improvements.',
    },
    url: 'https://github.com/larialbu/lari-skills/blob/main/skills/beta/rag-reviewer/SKILL.md',
  },
  {
    command: '/research-structurer',
    description: {
      pt: 'Transforma notas soltas em projeto de pesquisa/TCC com problema, objetivos, metodologia e lacunas.',
      en: 'Turns loose notes into a structured research/thesis project with problem, goals, methodology, and gaps.',
    },
    url: 'https://github.com/larialbu/lari-skills/blob/main/skills/beta/research-structurer/SKILL.md',
  },
  {
    command: '/collab-visibility',
    description: {
      pt: 'Guia documentação viva, InnerSource, rituais leves e métricas claras de progresso em equipe.',
      en: 'Guides living documentation, InnerSource, lightweight rituals, and clear team progress metrics.',
    },
    url: 'https://github.com/larialbu/lari-skills/blob/main/skills/beta/collab-visibility/SKILL.md',
  },
  {
    command: '/literature-synthesizer',
    description: {
      pt: 'Extrai metodologias, resultados, convergências e divergências entre múltiplos artigos.',
      en: 'Extracts methodologies, results, convergences, and divergences across multiple papers.',
    },
    url: 'https://github.com/larialbu/lari-skills/blob/main/skills/beta/literature-synthesizer/SKILL.md',
  },
  {
    command: '/hackathon-architect',
    description: {
      pt: 'Gera cronograma, desafios técnicos, critérios de avaliação e roteiros para hackathons.',
      en: 'Generates schedules, technical challenges, judging criteria, and scripts for hackathons.',
    },
    url: 'https://github.com/larialbu/lari-skills/blob/main/skills/beta/hackathon-architect/SKILL.md',
  },
  {
    command: '/cfp-curator',
    description: {
      pt: 'Avalia propostas de CFP, equilibra trilhas e senioridade na grade e orienta palestrantes.',
      en: 'Evaluates CFP proposals, balances tracks and seniority in the schedule, and mentors speakers.',
    },
    url: 'https://github.com/larialbu/lari-skills/blob/main/skills/beta/cfp-curator/SKILL.md',
  },
  {
    command: '/tech-content-scripter',
    description: {
      pt: 'Transforma temas complexos de engenharia e IA em roteiros de Reels ou carrosséis sem clichês.',
      en: 'Turns complex engineering and AI topics into cliché-free Reels or carousel scripts.',
    },
    url: 'https://github.com/larialbu/lari-skills/blob/main/skills/beta/tech-content-scripter/SKILL.md',
  },
  {
    command: '/socratic-code-mentor',
    description: {
      pt: 'Faz code review com perguntas guiadas para ensinar fundamentos sem entregar a resposta pronta.',
      en: 'Performs code reviews with guided questions to teach fundamentals without giving away the answer.',
    },
    url: 'https://github.com/larialbu/lari-skills/blob/main/skills/beta/socratic-code-mentor/SKILL.md',
  },
  {
    command: '/video-edit-style',
    description: {
      pt: 'Mantém um guia vivo edit-style.md, calibra por vídeos de referência e registra correções.',
      en: 'Maintains a living edit-style.md guide, calibrates via reference videos, and logs corrections.',
    },
    url: 'https://github.com/larialbu/lari-skills/blob/main/skills/beta/video-edit-style/SKILL.md',
  },
  {
    command: '/lesson',
    description: {
      pt: 'Aula única em HTML: mapa do mundo, cenário, falha, causa raiz e conceito com fontes primárias.',
      en: 'Single-page HTML lesson: world map, scenario, failure, root cause, and concept with primary sources.',
    },
    url: 'https://github.com/larialbu/lari-skills/blob/main/skills/beta/lesson/SKILL.md',
  },
  {
    command: '/token-saver',
    description: {
      pt: 'Modo enxuto sem enrolação que economiza tokens mantendo 100% dos fatos técnicos e códigos.',
      en: 'No-fluff lean mode that saves tokens while keeping 100% of technical facts and code.',
    },
    url: 'https://github.com/larialbu/lari-skills/blob/main/skills/beta/token-saver/SKILL.md',
  },
];

export const HARD_SKILL_GROUPS: HardSkillGroup[] = [
  {
    category: { pt: 'IA Aplicada & Agentes', en: 'Applied AI & Agents' },
    items: ['IA Generativa', 'AI Agents', 'RAG', 'MCP', 'Context Engineering', 'Spec-Driven Development', 'Mastra', 'Evals'],
  },
  {
    category: { pt: 'Frontend & Web', en: 'Frontend & Web' },
    items: ['React', 'Next.js', 'TypeScript', 'HTML5 / CSS3', 'Design Systems', 'Acessibilidade (a11y)'],
  },
  {
    category: { pt: 'Backend, Dados & Cloud', en: 'Backend, Data & Cloud' },
    items: ['NestJS', 'Node.js', 'REST / GraphQL', 'Vector DBs', 'Docker', 'Cloud & CI/CD'],
  },
];

export const COUPONS: CouponItem[] = [
  {
    id: 'hostgator',
    partner: 'HOSTGATOR',
    code: 'LARIDEV',
    title: {
      pt: 'HostGator AllPass & Hospedagem',
      en: 'HostGator AllPass & Hosting',
    },
    description: {
      pt: 'Plataforma all-in-one da HostGator que reúne ChatGPT, Claude, Gemini e Grok em uma única assinatura com desconto especial.',
      en: 'HostGator all-in-one platform combining ChatGPT, Claude, Gemini, and Grok in a single discounted subscription.',
    },
    ctaLabel: { pt: 'Acessar HostGator', en: 'Visit HostGator' },
    url: 'https://www.hostgator.com.br/allpass',
  },
  {
    id: 'alura',
    partner: 'ALURA',
    code: 'star_lari',
    title: {
      pt: 'Assinatura Alura com Desconto',
      en: 'Alura Discounted Subscription',
    },
    description: {
      pt: 'Desconto exclusivo para a maior plataforma tech do Brasil.',
      en: 'Exclusive discount for Brazil’s largest tech learning platform.',
    },
    ctaLabel: { pt: 'Obter desconto', en: 'Get discount' },
    url: 'https://www.alura.com.br/indique-e-ganhe/larissaamca',
  },
  {
    id: 'useti',
    partner: 'USE_T.I',
    code: 'laridev',
    title: {
      pt: 'Embaixadora Senior',
      en: 'Senior Ambassador',
    },
    description: {
      pt: 'Moda para quem vive de código! Use o meu cupom e garanta o estilo da laridev.',
      en: 'Apparel for people who live and breathe code! Use my coupon for the laridev look.',
    },
    ctaLabel: { pt: 'Visitar Loja', en: 'Visit Store' },
    url: 'https://www.useti.shop/useti',
  },
  {
    id: 'casadocodigo',
    partner: 'CASA DO CÓDIGO',
    code: 'AF-b5d2572e',
    title: {
      pt: 'Livros para Devs!',
      en: 'Books for Devs!',
    },
    description: {
      pt: 'Editora de livros de TI com o selo de didática do grupo Alura.',
      en: 'Tech book publisher with the Alura group didactic seal.',
    },
    ctaLabel: { pt: 'Ver Livros', en: 'Browse Books' },
    url: 'https://www.casadocodigo.com.br/?cupom=AF-b5d2572e',
  },
  {
    id: 'fiap',
    partner: 'FIAP',
    code: null,
    title: {
      pt: 'Bolsa de estudos',
      en: 'Scholarship',
    },
    description: {
      pt: 'Bolsa de descontos em graduações e pós graduações na melhor faculdade de tecnologia.',
      en: 'Discount scholarship for undergraduate and graduate programs at a top tech university.',
    },
    ctaLabel: { pt: 'Saiba mais no Instagram', en: 'Learn more on Instagram' },
    url: 'https://www.instagram.com/lari.devcode',
  },
];

export const ROADMAP_TRACKS: RoadmapTrack[] = [
  {
    id: 'ai-agents',
    label: { pt: 'IA Aplicada & Agentes', en: 'Applied AI & Agents' },
    progress: { pt: '1/3 concluídas', en: '1/3 completed' },
    phases: [
      {
        phase: 'FASE 01',
        statusType: 'done',
        statusLabel: { pt: '✓ Concluído & Aplicado', en: '✓ Completed & Applied' },
        title: {
          pt: 'LLMs, Harness, Context Engineering & Spec-Driven Development',
          en: 'LLMs, Harness, Context Engineering & Spec-Driven Development',
        },
        items: [
          { pt: 'Arquitetura de contexto, system prompts e redução de alucinações', en: 'Context architecture, system prompts, and hallucination reduction' },
          { pt: 'Fluxo Spec-Driven Development (PRD → TechSpec → Tasks → QA)', en: 'Spec-Driven Development workflow (PRD → TechSpec → Tasks → QA)' },
          { pt: 'Criação de Agent Skills reutilizáveis e Rules declarativas', en: 'Reusable Agent Skills and declarative Rules authoring' },
          { pt: 'Integração inicial de ferramentas com Mastra e MCP', en: 'Initial tool integration with Mastra and MCP' },
        ],
        tags: ['LLM', 'Harness', 'Context Engineering', 'Rules', 'Skills', 'MCPs', 'Spec-Driven Development', 'Mastra'],
      },
      {
        phase: 'FASE 02',
        statusType: 'active',
        statusLabel: { pt: '● Em andamento · Foco Atual', en: '● In progress · Current Focus' },
        title: {
          pt: 'Agentes Autônomos, Construção de Agentes & Protocolo MCP',
          en: 'Autonomous Agents, Agent Engineering & MCP Protocol',
        },
        items: [
          { pt: 'Servidores MCP customizados com recursos, prompts e ferramentas tipadas', en: 'Custom MCP servers with typed resources, prompts, and tools' },
          { pt: 'Orquestração multi-agente, memória de curto/longo prazo e handoffs', en: 'Multi-agent orchestration, short/long-term memory, and handoffs' },
          { pt: 'Padrões de guardrails, tool-calling confiável e fallback', en: 'Guardrail patterns, reliable tool-calling, and fallbacks' },
          { pt: 'Automação de fluxos reais com Mastra e agentes especializados', en: 'Real workflow automation with Mastra and specialized agents' },
        ],
        tags: ['Agentes Autônomos', 'Construção de Agentes', 'Mastra', 'MCPs', 'Skills', 'Rules'],
      },
      {
        phase: 'FASE 03',
        statusType: 'next',
        statusLabel: { pt: '○ Próximos Passos', en: '○ Next Steps' },
        title: {
          pt: 'RAG Avançado, Second Brain & Governança em Produção',
          en: 'Advanced RAG, Second Brain & Production Governance',
        },
        items: [
          { pt: 'Chunking semântico, reranking híbrido e metadados estruturados', en: 'Semantic chunking, hybrid reranking, and structured metadata' },
          { pt: 'Second Brain pessoal conectado a pipelines de recuperação', en: 'Personal Second Brain connected to retrieval pipelines' },
          { pt: 'Pipelines de Evals automatizados e métricas de fidelidade', en: 'Automated Evals pipelines and faithfulness metrics' },
          { pt: 'Observabilidade, rastreamento de custos e governança em produção', en: 'Observability, cost tracking, and production governance' },
        ],
        tags: ['RAG', 'Second Brain', 'Vector DBs', 'Evals', 'Observability'],
      },
    ],
  },
  {
    id: 'architecture',
    label: { pt: 'Arquitetura & Full Stack', en: 'Architecture & Full Stack' },
    progress: { pt: '2/3 concluídas', en: '2/3 completed' },
    phases: [
      {
        phase: 'FASE 01',
        statusType: 'done',
        statusLabel: { pt: '✓ Concluído & Aplicado', en: '✓ Completed & Applied' },
        title: {
          pt: 'Fundamentos Modernos: TypeScript, React & Next.js',
          en: 'Modern Foundations: TypeScript, React & Next.js',
        },
        items: [
          { pt: 'Design Systems com tokens CSS, acessibilidade e performance web', en: 'Design Systems with CSS tokens, accessibility, and web performance' },
          { pt: 'Arquitetura de componentes React e SSR/SSG com Next.js', en: 'React component architecture and SSR/SSG with Next.js' },
        ],
        tags: ['TypeScript', 'React', 'Next.js', 'Design Systems'],
      },
      {
        phase: 'FASE 02',
        statusType: 'done',
        statusLabel: { pt: '✓ Concluído & Aplicado', en: '✓ Completed & Applied' },
        title: {
          pt: 'APIs Escaláveis com NestJS, Clean Architecture & Testes',
          en: 'Scalable APIs with NestJS, Clean Architecture & Testing',
        },
        items: [
          { pt: 'Módulos desacoplados, injeção de dependências e contratos DTO', en: 'Decoupled modules, dependency injection, and DTO contracts' },
          { pt: 'Testes automatizados de unidade, integração e E2E', en: 'Automated unit, integration, and E2E testing' },
        ],
        tags: ['NestJS', 'Clean Architecture', 'Testing', 'Node.js'],
      },
      {
        phase: 'FASE 03',
        statusType: 'active',
        statusLabel: { pt: '● Em andamento · Foco Atual', en: '● In progress · Current Focus' },
        title: {
          pt: 'Sistemas Distribuídos, Cloud & AI-Native Backends',
          en: 'Distributed Systems, Cloud & AI-Native Backends',
        },
        items: [
          { pt: 'Filas assíncronas, streaming de respostas LLM e tolerância a falhas', en: 'Async queues, LLM response streaming, and fault tolerance' },
          { pt: 'Deploy contínuo, telemetria e otimização de latência em Cloud', en: 'Continuous deployment, telemetry, and cloud latency optimization' },
        ],
        tags: ['Cloud', 'Streaming', 'Distributed Systems', 'Observability'],
      },
    ],
  },
  {
    id: 'research',
    label: { pt: 'Pesquisa (CIn/UFPE)', en: 'Research (CIn/UFPE)' },
    progress: { pt: '1/3 concluídas', en: '1/3 completed' },
    phases: [
      {
        phase: 'FASE 01',
        statusType: 'done',
        statusLabel: { pt: '✓ Concluído & Aplicado', en: '✓ Completed & Applied' },
        title: {
          pt: 'Mapeamento Bibliográfico & Estruturação Científica',
          en: 'Literature Mapping & Scientific Structuring',
        },
        items: [
          { pt: 'Síntese sistemática de artigos em Engenharia de Software e IA', en: 'Systematic synthesis of Software Engineering and AI papers' },
          { pt: 'Definição de questões de pesquisa e lacunas experimentais', en: 'Definition of research questions and experimental gaps' },
        ],
        tags: ['CIn/UFPE', 'Literature Review', 'Methodology'],
      },
      {
        phase: 'FASE 02',
        statusType: 'active',
        statusLabel: { pt: '● Em andamento · Foco Atual', en: '● In progress · Current Focus' },
        title: {
          pt: 'Protocolos Experimentais com Agentes & Context Engineering',
          en: 'Experimental Protocols with Agents & Context Engineering',
        },
        items: [
          { pt: 'Avaliação empírica de pipelines SDD e agentes em tarefas reais', en: 'Empirical evaluation of SDD pipelines and agents in real tasks' },
          { pt: 'Coleta de métricas de qualidade, custo de tokens e reprodutibilidade', en: 'Collection of quality metrics, token cost, and reproducibility' },
        ],
        tags: ['Empirical SE', 'AI Agents', 'Evals', 'SDD'],
      },
      {
        phase: 'FASE 03',
        statusType: 'next',
        statusLabel: { pt: '○ Próximos Passos', en: '○ Next Steps' },
        title: {
          pt: 'Publicação, Artefatos Abertos & Transferência Tecnológica',
          en: 'Publication, Open Artifacts & Tech Transfer',
        },
        items: [
          { pt: 'Consolidação dos resultados e escrita acadêmica', en: 'Results consolidation and academic writing' },
          { pt: 'Disponibilização de benchmarks e ferramentas open source', en: 'Release of open-source benchmarks and tools' },
        ],
        tags: ['Open Science', 'Benchmarks', 'Writing'],
      },
    ],
  },
];

export const PERSONAL_PROJECTS: ProjectDetailItem[] = [
  {
    id: 'agents-rag-second-brain',
    kind: 'personal',
    eyebrow: { pt: 'IA & PRODUTIVIDADE', en: 'AI & PRODUCTIVITY' },
    title: {
      pt: 'Agentes Autônomos, RAG & Second Brain',
      en: 'Autonomous Agents, RAG & Second Brain',
    },
    summary: {
      pt: 'Experimentos práticos com Context Engineering, Rules, Skills, Mastra e pipelines RAG para organização de conhecimento.',
      en: 'Hands-on experiments with Context Engineering, Rules, Skills, Mastra, and RAG pipelines for knowledge organization.',
    },
    details: {
      pt: 'Conjunto de protótipos e fluxos de produção pessoal conectando notas técnicas, artigos científicos e repositórios de código a agentes autônomos com recuperação semântica precisa e baixo ruído de contexto.',
      en: 'A set of personal production prototypes and workflows connecting technical notes, research papers, and code repositories to autonomous agents with accurate semantic retrieval and low context noise.',
    },
    highlights: [
      { pt: 'Indexação incremental de notas e PDFs com metadados estruturados', en: 'Incremental indexing of notes and PDFs with structured metadata' },
      { pt: 'Agentes orquestrados via Mastra e ferramentas expostas por MCP', en: 'Agents orchestrated via Mastra and tools exposed through MCP' },
      { pt: 'Avaliação contínua de respostas para evitar alucinações', en: 'Continuous response evaluation to prevent hallucinations' },
    ],
    tags: ['Mastra', 'MCPs', 'RAG', 'TypeScript'],
    repoUrl: GITHUB_PROFILE_URL,
    stars: 0,
    forks: 0,
  },
];

export const OPEN_SOURCE_PROJECTS: ProjectDetailItem[] = [
  {
    id: 'lari-skills',
    kind: 'opensource',
    eyebrow: { pt: 'AGENT SKILL · OPEN SOURCE', en: 'AGENT SKILL · OPEN SOURCE' },
    title: {
      pt: 'lari-skills (13 Agent Skills)',
      en: 'lari-skills (13 Agent Skills)',
    },
    summary: {
      pt: 'Repositório open source com 13 skills atômicas para agentes de IA, incluindo socratic-code-mentor, sdd-architect e rag-reviewer.',
      en: 'Open-source repository with 13 atomic skills for AI agents, including socratic-code-mentor, sdd-architect, and rag-reviewer.',
    },
    details: {
      pt: 'Coleção aberta de habilidades modulares no formato SKILL.md para potencializar agentes de codificação, pesquisa, curadoria de conteúdo e revisão técnica com instruções determinísticas e enxutas.',
      en: 'Open collection of modular capabilities in SKILL.md format to empower coding, research, content curation, and technical review agents with lean, deterministic instructions.',
    },
    highlights: [
      { pt: '13 skills prontas para uso com comandos slash claros', en: '13 ready-to-use skills with clear slash commands' },
      { pt: 'Foco em economia de tokens, clareza arquitetural e rigor técnico', en: 'Focused on token efficiency, architectural clarity, and technical rigor' },
      { pt: 'Compatível com múltiplos clientes e ambientes de agentes', en: 'Compatible with multiple AI agent clients and environments' },
    ],
    tags: ['Agent Skills', 'SKILL.md', 'MCP', 'Code Review'],
    repoUrl: LARI_SKILLS_REPO_URL,
    repoSlug: 'larialbu/lari-skills',
    stars: 0,
    forks: 0,
  },
  {
    id: 'lari-sdd',
    kind: 'opensource',
    eyebrow: { pt: 'SDD · OPEN SOURCE', en: 'SDD · OPEN SOURCE' },
    title: {
      pt: 'lari-sdd (Spec-Driven Development)',
      en: 'lari-sdd (Spec-Driven Development)',
    },
    summary: {
      pt: 'Framework open source de Spec-Driven Development para especificar, planejar e validar entregas com agentes de IA.',
      en: 'Open-source Spec-Driven Development framework to specify, plan, and validate deliveries with AI agents.',
    },
    details: {
      pt: 'Servidor MCP e metodologia estruturada que guia o ciclo completo PRD → TechSpec → Tasks → Execução → Code Review → QA, garantindo rastreabilidade entre requisitos e código entregue.',
      en: 'MCP server and structured methodology guiding the full PRD → TechSpec → Tasks → Execution → Code Review → QA lifecycle, ensuring traceability between requirements and shipped code.',
    },
    highlights: [
      { pt: 'Fluxo padronizado com templates para PRD, TechSpec, Tasks e QA', en: 'Standardized workflow with templates for PRD, TechSpec, Tasks, and QA' },
      { pt: 'Execução via npx github:larialbu/lari-sdd como servidor MCP', en: 'Runs via npx github:larialbu/lari-sdd as an MCP server' },
      { pt: 'Utilizado na construção deste próprio site standalone', en: 'Used to build this very standalone website' },
    ],
    tags: ['SDD', 'Spec-Driven', 'AI Agents', 'Architecture'],
    repoUrl: 'https://github.com/larialbu/lari-sdd',
    repoSlug: 'larialbu/lari-sdd',
    stars: 0,
    forks: 0,
  },
  {
    id: 'templates-fullstack',
    kind: 'opensource',
    eyebrow: { pt: 'OPEN SOURCE', en: 'OPEN SOURCE' },
    title: {
      pt: 'Templates Full Stack, MCP & Agentes IA',
      en: 'Full Stack, MCP & AI Agent Templates',
    },
    summary: {
      pt: 'Repositórios públicos no GitHub com arquiteturas limpas em React, Next.js, NestJS e integrações com IA.',
      en: 'Public GitHub repositories featuring clean architectures in React, Next.js, NestJS, and AI integrations.',
    },
    details: {
      pt: 'Modelos iniciais opinativos para acelerar novos projetos web e APIs com TypeScript estrito, testes automatizados e padrões prontos para produção.',
      en: 'Opinionated starter templates to accelerate new web apps and APIs with strict TypeScript, automated testing, and production-ready patterns.',
    },
    highlights: [
      { pt: 'Estruturas modulares em React, Next.js e NestJS', en: 'Modular structures in React, Next.js, and NestJS' },
      { pt: 'Exemplos práticos de servidores MCP e integração com LLMs', en: 'Practical MCP server examples and LLM integrations' },
    ],
    tags: ['TypeScript', 'NestJS', 'Next.js', 'MCP'],
    repoUrl: GITHUB_PROFILE_URL,
    stars: 0,
    forks: 0,
  },
];

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Language = "pt-BR" | "en";

export const languages: { code: Language; shortLabel: string; name: string }[] = [
  { code: "pt-BR", shortLabel: "PT", name: "Português" },
  { code: "en", shortLabel: "EN", name: "English" },
];

const ptBR = {
  meta: {
    title: "Gean Luca - Desenvolvedor Full Stack | React, TypeScript e APIs",
    description:
      "Portfólio de Gean Luca, desenvolvedor full stack em Pelotas, RS. Aplicações web completas com React, TypeScript, Node.js e Python, de APIs e bancos de dados ao deploy na borda.",
  },
  skipLink: "Pular para o conteúdo",
  opensNewTab: "abre em nova aba",
  header: {
    navLabel: "Navegação principal",
    openMenu: "Abrir menu",
    closeMenu: "Fechar menu",
    languageLabel: "Idioma",
    lightMode: "Ativar tema claro",
    darkMode: "Ativar tema escuro",
    nav: {
      inicio: "Início",
      sobre: "Sobre",
      tecnologias: "Stack",
      projetos: "Projetos",
      contato: "Contato",
    },
    cta: "Fale comigo",
  },
  hero: {
    role: "Desenvolvedor Full Stack",
    focus: "React, TypeScript, Node.js e Python",
    description:
      "Construo aplicações web completas com React, TypeScript, Node.js e Python — da interface responsiva às APIs, bancos de dados e deploy.",
    viewProjects: "Ver projetos",
    downloadCv: "Baixar currículo",
    profileAlt: "Retrato de Gean Luca",
    factsLabel: "Resumo profissional",
    facts: {
      projects: { label: "Projetos publicados", detail: "Com demo e código aberto" },
      focus: { label: "Stack", value: "Full Stack Web", detail: "React, TS, Node.js e Python" },
      education: { label: "Formação", value: "ADS · Senac RS", detail: "Concluída em 2026" },
      location: { label: "Base", value: "Pelotas, RS", detail: "Aberto a trabalho remoto" },
    },
    factsMobile: {
      projects: { label: "Projetos", detail: "Demo e código aberto" },
      focus: { label: "Stack", value: "React & APIs", detail: "TS, Node.js e Python" },
      education: { label: "Formação", value: "ADS · Senac RS", detail: "Concluída em 2026" },
      location: { label: "Base", value: "Pelotas, RS", detail: "Aberto a remoto" },
    },
  },
  about: {
    title: "Aplicações completas, da interface ao banco.",
    paragraphs: [
      "Sou desenvolvedor full stack formado em Análise e Desenvolvimento de Sistemas pelo Senac RS. Construo tanto a camada de interface — com React, Next.js, TypeScript e Tailwind CSS — quanto o back-end que sustenta o produto, cuidando de usabilidade, tipagem e organização do código.",
      "No servidor, desenvolvo APIs REST e serviços serverless com Node.js (Express e Hono) e Python (Django REST Framework e Flask), integrando autenticação JWT, validação com Zod, bancos relacionais (PostgreSQL, MySQL, SQLite e D1) e deploy com Docker e Cloudflare.",
    ],
    pillarsLabel: "O que eu faço",
    evidenceLabel: "Aplicado em",
    pillars: {
      interfaces: {
        title: "Interfaces modernas",
        text: "Componentes tipados em React, Next.js e TypeScript, layouts responsivos e cuidado real com acessibilidade.",
      },
      apis: {
        title: "Back-end e APIs",
        text: "Construção de APIs REST e rotas serverless em Node.js e Python, com autenticação JWT, regras de negócio e validação com Zod.",
      },
      delivery: {
        title: "Dados, infra e deploy",
        text: "Persistência em PostgreSQL, SQLite e Cloudflare D1, ambientes com Docker e publicação na borda em Cloudflare Workers e Pages.",
      },
    },
  },
  technologies: {
    title: "Tecnologias com que trabalho.",
    intro:
      "Atuo de ponta a ponta com TypeScript, React, Node.js e Python — escolhendo a arquitetura, o banco de dados e o ambiente de deploy certos para cada aplicação.",
    tabsLabel: "Categorias de tecnologias",
    groups: {
      frontend: {
        tab: "Front-end",
        title: "Front-end",
        summary: "Interfaces rápidas, acessíveis e responsivas.",
      },
      backend: {
        tab: "Back-end",
        title: "Back-end",
        summary: "APIs REST, serviços serverless, autenticação e regras de negócio.",
      },
      delivery: {
        tab: "Dados",
        title: "Dados e entrega",
        summary: "Bancos relacionais, containers e deploy na borda.",
      },
    },
  },
  projects: {
    title: "Trabalhos selecionados.",
    intro: "Todos com demo publicada e código aberto no GitHub.",
    moreOnGithub: "Ver todos no GitHub",
    screenshotAlt: "Captura de tela do projeto",
    viewProject: "Ver projeto",
    viewCode: "Código",
    stackLabel: "Tecnologias utilizadas",
    readMore: "Ver mais",
    readLess: "Ver menos",
    expandStackAria: "Mostrar todas as tecnologias de",
    zoomShot: "Ampliar",
    zoomAria: "Ampliar captura de tela de",
    closePreview: "Fechar visualização",
    panHint: "Arraste para o lado para ver a tela completa",
    entries: {
      "pulso-tv": {
        category: "Aplicação Full Stack · Streaming",
        highlight: "SSR na borda · Rotas de servidor em Cloudflare Workers",
        description:
          "Plataforma de canais e transmissões ao vivo com grade de programação e player integrado. Combina interface em React e TypeScript com rotas no servidor para integração de APIs, políticas de origem e deploy na borda com Cloudflare Workers.",
      },
      "sistema-de-folgas": {
        category: "Aplicação Full Stack · Gestão",
        highlight: "React + Django REST · Autenticação JWT e PostgreSQL",
        description:
          "Sistema completo para solicitar e aprovar folgas, com portal público em React e painel administrativo protegido por JWT. Back-end construído em Django REST Framework com regras de aprovação e banco PostgreSQL no Supabase.",
      },
      "api-pulso": {
        category: "Back-end, Banco & Painel Admin",
        highlight: "API Hono + D1 · Painel React com JWT e sincronização diária",
        description:
          "API serverless em Hono sobre Cloudflare Workers com banco D1, validação com Zod e sincronização diária automática da grade, acompanhada de painel administrativo e player público em React e TypeScript.",
      },
      "books-library": {
        category: "Aplicação Full Stack · Catálogo",
        highlight: "Next.js + API Flask · SQLite e ambiente Docker",
        description:
          "Aplicação full stack para gerenciar e buscar um acervo de livros por título e autor, integrando interface em Next.js e TypeScript a uma API REST em Flask com SQLite e ambiente containerizado em Docker.",
      },
    },
  },
  contact: {
    title: "Vamos conversar?",
    text: "Estou aberto a oportunidades como desenvolvedor full stack (estágio ou júnior, inclusive remotas), além de projetos e colaborações. Escreva pelo formulário ou pelo canal que preferir.",
    channelsLabel: "Canais diretos",
    formTitle: "Envie uma mensagem",
    name: "Nome",
    namePlaceholder: "Seu nome",
    emailPlaceholder: "voce@empresa.com",
    message: "Mensagem",
    messagePlaceholder: "Conte sobre a vaga, o projeto ou a ideia…",
    submit: "Enviar mensagem",
    sending: "Enviando…",
    formHint: "A mensagem chega direto na minha caixa de entrada. Se preferir, escreva para",
    successTitle: "Mensagem enviada.",
    successText: "Obrigado pelo contato! Recebi sua mensagem e retorno assim que possível.",
    sendAnother: "Enviar outra mensagem",
    email: "E-mail",
    copyAria: "Copiar e-mail",
    copiedTitle: "E-mail copiado!",
    copiedDescription: "Agora é só colar onde preferir.",
    resume: "Currículo",
    resumeDetail: "PDF para download",
    errorTitle: "Não foi possível enviar a mensagem.",
    errorDescription: "Tente novamente ou escreva diretamente por e-mail.",
    shortcutHint: "Ctrl + Enter para enviar",
    validation: {
      nameMin: "O nome deve ter pelo menos 2 caracteres.",
      nameMax: "O nome é muito longo.",
      emailInvalid: "Digite um endereço de e-mail válido.",
      emailMax: "O e-mail é muito longo.",
      messageMin: "A mensagem deve ter pelo menos 10 caracteres.",
      messageMax: "A mensagem é muito longa.",
    },
  },
  footer: {
    tagline: "Desenvolvedor Full Stack · Pelotas, RS",
    rightsReserved: "Todos os direitos reservados.",
    copyEmail: "Copiar e-mail",
    backToTop: "Voltar ao topo",
  },
};

type DeepString<T> = T extends string
  ? string
  : T extends readonly unknown[]
    ? { [K in keyof T]: DeepString<T[K]> }
    : T extends object
      ? { [K in keyof T]: DeepString<T[K]> }
      : T;

export type Messages = DeepString<typeof ptBR>;

const en: Messages = {
  meta: {
    title: "Gean Luca - Full-Stack Developer | React, TypeScript & APIs",
    description:
      "Portfolio of Gean Luca, a full-stack developer based in Pelotas, Brazil. End-to-end web applications with React, TypeScript, Node.js and Python, from APIs and databases to edge deployment.",
  },
  skipLink: "Skip to content",
  opensNewTab: "opens in a new tab",
  header: {
    navLabel: "Main navigation",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    languageLabel: "Language",
    lightMode: "Switch to light theme",
    darkMode: "Switch to dark theme",
    nav: {
      inicio: "Home",
      sobre: "About",
      tecnologias: "Stack",
      projetos: "Projects",
      contato: "Contact",
    },
    cta: "Get in touch",
  },
  hero: {
    role: "Full-Stack Developer",
    focus: "React, TypeScript, Node.js and Python",
    description:
      "I build complete web applications with React, TypeScript, Node.js and Python — from responsive interfaces to APIs, databases and deploy.",
    viewProjects: "View projects",
    downloadCv: "Download résumé",
    profileAlt: "Portrait of Gean Luca",
    factsLabel: "Professional summary",
    facts: {
      projects: { label: "Live projects", detail: "With demo and open-source code" },
      focus: {
        label: "Stack",
        value: "Full-Stack Web",
        detail: "React, TS, Node.js and Python",
      },
      education: {
        label: "Education",
        value: "Systems Dev. · Senac RS",
        detail: "Completed in 2026",
      },
      location: { label: "Based in", value: "Pelotas, Brazil", detail: "Open to remote work" },
    },
    factsMobile: {
      projects: { label: "Projects", detail: "Live demo & open source" },
      focus: { label: "Stack", value: "React & APIs", detail: "TS, Node.js & Python" },
      education: { label: "Degree", value: "ADS · Senac RS", detail: "Completed in 2026" },
      location: { label: "Location", value: "Pelotas, BR", detail: "Open to remote" },
    },
  },
  about: {
    title: "Complete applications, from UI to database.",
    paragraphs: [
      "I'm a full-stack developer with a degree in Systems Analysis and Development from Senac RS. I build both the user interface — with React, Next.js, TypeScript and Tailwind CSS — and the back-end behind the product, caring for usability, type safety and clean code.",
      "On the server side, I build REST APIs and serverless services with Node.js (Express and Hono) and Python (Django REST Framework and Flask), combining JWT authentication, Zod validation, relational databases (PostgreSQL, MySQL, SQLite and D1) and deployment with Docker and Cloudflare.",
    ],
    pillarsLabel: "What I do",
    evidenceLabel: "Applied in",
    pillars: {
      interfaces: {
        title: "Modern interfaces",
        text: "Typed components in React, Next.js and TypeScript, responsive layouts and real attention to accessibility.",
      },
      apis: {
        title: "Back-end and APIs",
        text: "Building REST APIs and serverless routes in Node.js and Python, with JWT authentication, business rules and Zod validation.",
      },
      delivery: {
        title: "Data, infra and deployment",
        text: "Persistence with PostgreSQL, SQLite and Cloudflare D1, Docker environments and edge deployment on Cloudflare Workers and Pages.",
      },
    },
  },
  technologies: {
    title: "Technologies I work with.",
    intro:
      "I work end to end with TypeScript, React, Node.js and Python — picking the right architecture, database and deployment target for each application.",
    tabsLabel: "Technology categories",
    groups: {
      frontend: {
        tab: "Front-end",
        title: "Front-end",
        summary: "Fast, accessible and responsive interfaces.",
      },
      backend: {
        tab: "Back-end",
        title: "Back-end",
        summary: "REST APIs, serverless services, authentication and business rules.",
      },
      delivery: {
        tab: "Data",
        title: "Data and delivery",
        summary: "Relational databases, containers and edge deployment.",
      },
    },
  },
  projects: {
    title: "Selected work.",
    intro: "Every project has a live demo and open-source code on GitHub.",
    moreOnGithub: "See everything on GitHub",
    screenshotAlt: "Screenshot of the project",
    viewProject: "View project",
    viewCode: "Code",
    stackLabel: "Technologies used",
    readMore: "Read more",
    readLess: "Show less",
    expandStackAria: "Show all technologies for",
    zoomShot: "Zoom",
    zoomAria: "Zoom screenshot of",
    closePreview: "Close preview",
    panHint: "Swipe sideways to explore the full screen",
    entries: {
      "pulso-tv": {
        category: "Full-Stack App · Live Streaming",
        highlight: "Edge SSR · Server routes on Cloudflare Workers",
        description:
          "Live channel catalog and broadcast platform with a programming schedule and embedded player. Pairs a React and TypeScript interface with server routes for external API integration, origin policies and edge deployment on Cloudflare Workers.",
      },
      "sistema-de-folgas": {
        category: "Full-Stack App · Management",
        highlight: "React + Django REST · JWT auth & PostgreSQL",
        description:
          "End-to-end platform to request and approve days off, featuring a public React portal and a JWT-protected admin dashboard. Back-end built with Django REST Framework, approval workflows and PostgreSQL on Supabase.",
      },
      "api-pulso": {
        category: "Back-end, Database & Admin Panel",
        highlight: "Hono API + D1 · React admin with JWT & daily sync",
        description:
          "Serverless Hono API running on Cloudflare Workers with a D1 database, Zod validation and automated daily schedule sync, paired with a React and TypeScript admin dashboard and public player.",
      },
      "books-library": {
        category: "Full-Stack App · Catalog",
        highlight: "Next.js + Flask API · SQLite & Docker",
        description:
          "Full-stack application to manage and search a book catalog by title and author, connecting a Next.js and TypeScript interface to a Flask REST API with SQLite persistence in a Dockerized environment.",
      },
    },
  },
  contact: {
    title: "Let's talk?",
    text: "I'm open to full-stack developer opportunities (internships or junior roles, including remote), as well as projects and collaborations. Reach out through the form or whichever channel you prefer.",
    channelsLabel: "Direct channels",
    formTitle: "Send a message",
    name: "Name",
    namePlaceholder: "Your name",
    emailPlaceholder: "you@company.com",
    message: "Message",
    messagePlaceholder: "Tell me about the role, the project or the idea…",
    submit: "Send message",
    sending: "Sending…",
    formHint: "Your message goes straight to my inbox. If you prefer, email me at",
    successTitle: "Message sent.",
    successText:
      "Thanks for reaching out! I received your message and will reply as soon as I can.",
    sendAnother: "Send another message",
    email: "Email",
    copyAria: "Copy email",
    copiedTitle: "Email copied!",
    copiedDescription: "You can paste it wherever you prefer.",
    resume: "Résumé",
    resumeDetail: "PDF download",
    errorTitle: "The message could not be sent.",
    errorDescription: "Please try again or email me directly.",
    shortcutHint: "Ctrl + Enter to send",
    validation: {
      nameMin: "Name must be at least 2 characters.",
      nameMax: "Name is too long.",
      emailInvalid: "Enter a valid email address.",
      emailMax: "Email is too long.",
      messageMin: "Message must be at least 10 characters.",
      messageMax: "Message is too long.",
    },
  },
  footer: {
    tagline: "Full-Stack Developer · Pelotas, Brazil",
    rightsReserved: "All rights reserved.",
    copyEmail: "Copy email",
    backToTop: "Back to top",
  },
};

const messages: Record<Language, Messages> = { "pt-BR": ptBR, en };

type LanguageContextValue = {
  language: Language;
  setLanguage: (language: Language) => void;
  messages: Messages;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

function isLanguage(value: string | null): value is Language {
  return value === "pt-BR" || value === "en";
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>("pt-BR");

  useEffect(() => {
    const savedLanguage = window.localStorage.getItem("portfolio-language");
    if (isLanguage(savedLanguage)) setLanguageState(savedLanguage);
  }, []);

  useEffect(() => {
    const currentMessages = messages[language];
    document.documentElement.lang = language;
    document.title = currentMessages.meta.title;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", currentMessages.meta.description);
  }, [language]);

  const setLanguage = (nextLanguage: Language) => {
    setLanguageState(nextLanguage);
    window.localStorage.setItem("portfolio-language", nextLanguage);
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, messages: messages[language] }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used within LanguageProvider");
  return context;
}

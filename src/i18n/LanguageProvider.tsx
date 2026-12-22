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
    languageLabel: "Idioma",
    lightMode: "Ativar tema claro",
    darkMode: "Ativar tema escuro",
    nav: {
      inicio: "Início",
      projetos: "Projetos",
      sobre: "Sobre",
      tecnologias: "Stack",
      contato: "Contato",
    },
    cta: "Fale comigo",
  },
  layers: {
    interface: "Interface",
    api: "API",
    data: "Dados",
    deploy: "Deploy",
  },
  hero: {
    title: "Sistemas web completos, da\u00a0tela ao servidor.",
    description:
      "Sou Gean Luca, desenvolvedor full stack em Pelotas, RS. Trabalho com React e TypeScript no front-end, Node.js e Python no back-end.",
    portraitAlt: "Retrato de Gean Luca",
    viewProjects: "Ver projetos",
    downloadCv: "Baixar currículo",
    availability: "Aberto a vagas de estágio e júnior, inclusive remotas.",
  },
  projects: {
    title: "Projetos que você pode abrir.",
    intro:
      "O código de todos é público. Use “Ver por dentro” para separar cada aplicação em camadas.",
    moreOnGithub: "Ver todos no GitHub",
    screenshotAlt: "Captura de tela do projeto",
    viewProject: "Abrir projeto",
    viewCode: "Ver código",
    openLayers: "Ver por dentro",
    closeLayers: "Juntar camadas",
    layersLabel: "Tecnologias por camada",
    entries: {
      "pulso-tv":
        "Plataforma para acompanhar canais e jogos ao vivo, com agenda esportiva, busca global e player integrado. As rotas de servidor rodam em Cloudflare Workers e buscam jogos na API Pulso.",
      "sistema-de-folgas":
        "Sistema para pedir e aprovar folgas. O portal em React grava as solicitações no PostgreSQL do Supabase e atualiza a escala em tempo real. O painel administrativo entra com JWT emitido por uma API em Django REST Framework.",
      "api-pulso":
        "API serverless que alimenta o Pulso TV, com banco D1, validação com Zod e autenticação JWT. Sincroniza a grade de jogos a cada 4 horas e tem painel administrativo em React.",
      "books-library":
        "Aplicação para cadastrar livros e buscar por título ou autor, com interface em Next.js ligada a uma API REST em Flask com SQLite, tudo em containers Docker.",
    },
  },
  about: {
    title: "Formado em ADS, com projetos no ar.",
    paragraphs: [
      "Sou formado em Análise e Desenvolvimento de Sistemas pelo Senac RS. Construo tanto a interface, com React, Next.js, TypeScript e Tailwind CSS, quanto o back-end que sustenta o produto, cuidando de usabilidade, tipagem e organização do código.",
      "No servidor, desenvolvo APIs REST e serviços serverless com Node.js (Express e Hono) e Python (Django REST Framework e Flask), com autenticação JWT, validação com Zod, bancos relacionais e deploy em Docker e Cloudflare.",
    ],
    factsLabel: "Resumo profissional",
    facts: {
      education: { label: "Formação", value: "ADS no Senac RS, concluída em 2026" },
      location: { label: "Base", value: "Pelotas, RS" },
      opportunity: { label: "Busco", value: "Estágio ou vaga júnior, inclusive remota" },
    },
  },
  technologies: {
    title: "O que uso em cada camada.",
    listLabel: "Tecnologias da camada",
    layers: {
      interface: "Componentes tipados, layouts responsivos e cuidado com acessibilidade.",
      api: "APIs REST e rotas serverless, com autenticação, validação e regras de negócio.",
      data: "Bancos relacionais, do SQLite local ao PostgreSQL gerenciado.",
      deploy: "Containers e publicação na borda, com o código versionado no Git.",
    },
  },
  contact: {
    title: "Vamos conversar?",
    text: "Estou aberto a vagas de desenvolvedor full stack (estágio ou júnior, inclusive remotas), projetos e colaborações. Escreva pelo formulário ou pelo canal que preferir.",
    channelsLabel: "Canais diretos",
    formTitle: "Envie uma mensagem",
    name: "Nome",
    namePlaceholder: "Seu nome",
    emailPlaceholder: "voce@empresa.com",
    message: "Mensagem",
    messagePlaceholder: "Conte sobre a vaga, o projeto ou a ideia…",
    submit: "Enviar mensagem",
    sending: "Enviando…",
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
    languageLabel: "Language",
    lightMode: "Switch to light theme",
    darkMode: "Switch to dark theme",
    nav: {
      inicio: "Home",
      projetos: "Projects",
      sobre: "About",
      tecnologias: "Stack",
      contato: "Contact",
    },
    cta: "Get in touch",
  },
  layers: {
    interface: "Interface",
    api: "API",
    data: "Data",
    deploy: "Deploy",
  },
  hero: {
    title: "Complete web systems, from\u00a0screen to server.",
    description:
      "I'm Gean Luca, a full-stack developer based in Pelotas, Brazil. I work with React and TypeScript on the front end, Node.js and Python on the back end.",
    portraitAlt: "Portrait of Gean Luca",
    viewProjects: "View projects",
    downloadCv: "Download résumé",
    availability: "Open to internships and junior roles, including remote.",
  },
  projects: {
    title: "Projects you can open up.",
    intro: "All the code is public. Use “Look inside” to pull each application apart by layer.",
    moreOnGithub: "See everything on GitHub",
    screenshotAlt: "Screenshot of the project",
    viewProject: "Open project",
    viewCode: "View code",
    openLayers: "Look inside",
    closeLayers: "Close layers",
    layersLabel: "Technologies by layer",
    entries: {
      "pulso-tv":
        "A platform for following live channels and matches, with a sports schedule, global search and an embedded player. Its server routes run on Cloudflare Workers and fetch matches from API Pulso.",
      "sistema-de-folgas":
        "A system for requesting and approving days off. The React portal writes requests to PostgreSQL on Supabase and updates the schedule in real time. The admin panel signs in with a JWT issued by a Django REST Framework API.",
      "api-pulso":
        "The serverless API that feeds Pulso TV, with a D1 database, Zod validation and JWT authentication. It syncs the match schedule every 4 hours and has a React admin panel.",
      "books-library":
        "An application for adding books and searching by title or author, with a Next.js interface connected to a Flask REST API on SQLite, all in Docker containers.",
    },
  },
  about: {
    title: "Degree completed, projects live.",
    paragraphs: [
      "I have a degree in Systems Analysis and Development from Senac RS. I build both the interface, with React, Next.js, TypeScript and Tailwind CSS, and the back-end behind the product, caring for usability, type safety and clean code.",
      "On the server side, I build REST APIs and serverless services with Node.js (Express and Hono) and Python (Django REST Framework and Flask), with JWT authentication, Zod validation, relational databases and deployment on Docker and Cloudflare.",
    ],
    factsLabel: "Professional summary",
    facts: {
      education: { label: "Education", value: "Systems Development, Senac RS, completed in 2026" },
      location: { label: "Based in", value: "Pelotas, Brazil" },
      opportunity: { label: "Looking for", value: "Internship or junior role, including remote" },
    },
  },
  technologies: {
    title: "What I use in each layer.",
    listLabel: "Technologies in this layer",
    layers: {
      interface: "Typed components, responsive layouts and attention to accessibility.",
      api: "REST APIs and serverless routes, with authentication, validation and business rules.",
      data: "Relational databases, from local SQLite to managed PostgreSQL.",
      deploy: "Containers and edge deployment, with code versioned in Git.",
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

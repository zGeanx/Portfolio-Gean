import { createContext, useContext, type ReactNode } from "react";

export type Language = "pt-BR" | "en";

/** `locale` é o trecho do endereço: o português fica na raiz e o inglês em `/en`. */
export const languages: {
  code: Language;
  locale: "en" | undefined;
  shortLabel: string;
  name: string;
}[] = [
  { code: "pt-BR", locale: undefined, shortLabel: "PT", name: "Português" },
  { code: "en", locale: "en", shortLabel: "EN", name: "English" },
];

const ptBR = {
  meta: {
    title: "Gean Luca - Desenvolvedor Full Stack | React, TypeScript e APIs",
    description:
      "Portfólio de Gean Luca, desenvolvedor full stack em Pelotas, RS. Aplicações web completas com React, TypeScript, Node.js e Python, de APIs e bancos de dados ao deploy na borda.",
    role: "Desenvolvedor Full Stack",
    ogLocale: "pt_BR",
    socialImage: "/og-image.png",
  },
  resumeFile: "/gean-luca-cv.pdf",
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
      "Sou Gean Luca, desenvolvedor full stack em Pelotas, RS. Disponível para trabalho remoto.",
    layersLabel: "O que uso em cada camada",
    portraitAlt: "Retrato de Gean Luca",
    viewProjects: "Ver projetos",
    viewCv: "Ver currículo",
  },
  projects: {
    title: "Projetos que você pode abrir.",
    intro: "Use “Ver por dentro” para separar cada aplicação em camadas.",
    moreOnGithub: "Ver mais no GitHub",
    screenshotAlt: "Captura de tela do projeto",
    viewProject: "Abrir projeto",
    viewEndpoints: "Ver endpoints",
    viewCode: "Ver código",
    openLayers: "Ver por dentro",
    closeLayers: "Juntar camadas",
    layersLabel: "Tecnologias por camada",
    entries: {
      "pulso-tv":
        "Plataforma para acompanhar canais e jogos ao vivo, com agenda esportiva, busca global e player integrado. As rotas de servidor rodam em Cloudflare Workers e buscam jogos na API Pulso.",
      "sistema-de-folgas":
        "Sistema para pedir e aprovar folgas. O portal em React envia os pedidos a uma API em Django REST Framework, que grava no PostgreSQL do Supabase. O painel administrativo entra com JWT.",
      "api-pulso":
        "API serverless que alimenta o Pulso TV, com banco D1, validação com Zod e autenticação JWT. Sincroniza a grade de jogos a cada 4 horas e tem painel administrativo em React.",
      "books-library":
        "Aplicação para cadastrar livros e buscar por título ou autor, com interface em Next.js ligada a uma API REST em Flask com SQLite, tudo em containers Docker.",
    },
    decisions: {
      "pulso-tv":
        "Os jogos vêm de duas fontes, e a mesma partida aparecia repetida. Fiz uma mescla que reconhece o mesmo confronto no mesmo dia e mostra um cartão só. Se uma fonte cai, a outra mantém a agenda.",
      "sistema-de-folgas":
        "Deixei as regras e as permissões na API: ninguém repete dia e turno nem passa de três pedidos ativos, e só um administrador aprova. O portal público mostra apenas a escala aprovada.",
      "api-pulso":
        "Ela começou em Express com MySQL. Para levá-la ao Cloudflare Workers sem reescrever tudo, criei adaptadores que fazem os mesmos controladores responder com Hono e D1.",
      "books-library":
        "Nasceu de um teste técnico: a API em Flask veio pronta e eu construí a interface. Também estendi a API para buscar título e autor em um campo só.",
    },
  },
  about: {
    title: "No último semestre de ADS, com projetos no ar.",
    paragraphs: [
      "Estou no último semestre de Análise e Desenvolvimento de Sistemas no Senac RS. Construo tanto a interface quanto o back-end que sustenta o produto, cuidando de usabilidade, tipagem e organização do código.",
      "No servidor, desenvolvo APIs REST e serviços serverless com autenticação, validação de dados e bancos relacionais, e cuido também da publicação.",
    ],
    factsLabel: "Resumo profissional",
    facts: {
      education: { label: "Formação", value: "ADS no Senac RS, último semestre" },
      location: { label: "Base", value: "Pelotas, RS" },
      opportunity: { label: "Busco", value: "Vaga full stack remota" },
    },
  },
  technologies: {
    title: "O que uso em cada camada.",
    listLabel: "Tecnologias da camada",
    others: "Também uso",
    layers: {
      interface: "Componentes tipados, layouts responsivos e cuidado com acessibilidade.",
      api: "APIs REST e rotas serverless, com autenticação, validação e regras de negócio.",
      data: "Bancos relacionais, do SQLite local ao PostgreSQL gerenciado.",
      deploy: "Containers e publicação na borda, com o código versionado no Git.",
    },
  },
  contact: {
    title: "Vamos conversar?",
    text: "Estou aberto a vagas remotas de desenvolvedor full stack, projetos e colaborações. Escreva pelo formulário ou pelo canal que preferir.",
    whatsapp: "Chamar no WhatsApp",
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
    copyErrorTitle: "Não foi possível copiar o e-mail.",
    copyErrorDescription: "Selecione o endereço e copie manualmente.",
    resume: "Currículo",
    resumeDetail: "Abrir em PDF",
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
    role: "Full-Stack Developer",
    ogLocale: "en_US",
    socialImage: "/og-image-en.png",
  },
  resumeFile: "/gean-luca-cv-en.pdf",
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
      "I'm Gean Luca, a full-stack developer based in Pelotas, Brazil. Available for remote work.",
    layersLabel: "What I use in each layer",
    portraitAlt: "Portrait of Gean Luca",
    viewProjects: "View projects",
    viewCv: "View résumé",
  },
  projects: {
    title: "Projects you can open up.",
    intro: "Use “Look inside” to pull each application apart by layer.",
    moreOnGithub: "See more on GitHub",
    screenshotAlt: "Screenshot of the project",
    viewProject: "Open project",
    viewEndpoints: "View endpoints",
    viewCode: "View code",
    openLayers: "Look inside",
    closeLayers: "Close layers",
    layersLabel: "Technologies by layer",
    entries: {
      "pulso-tv":
        "A platform for following live channels and matches, with a sports schedule, global search and an embedded player. Its server routes run on Cloudflare Workers and fetch matches from API Pulso.",
      "sistema-de-folgas":
        "A system for requesting and approving days off. The React portal sends requests to a Django REST Framework API, which stores them in PostgreSQL on Supabase. The admin panel signs in with JWT.",
      "api-pulso":
        "The serverless API that feeds Pulso TV, with a D1 database, Zod validation and JWT authentication. It syncs the match schedule every 4 hours and has a React admin panel.",
      "books-library":
        "An application for adding books and searching by title or author, with a Next.js interface connected to a Flask REST API on SQLite, all in Docker containers.",
    },
    decisions: {
      "pulso-tv":
        "Matches come from two sources, and the same game used to show up twice. I built a merge that recognizes the same fixture on the same day and shows a single card. If one source goes down, the other keeps the schedule running.",
      "sistema-de-folgas":
        "I kept the rules and permissions in the API: nobody can repeat a day and shift or go over three active requests, and only an admin approves. The public portal shows nothing but the approved schedule.",
      "api-pulso":
        "It started on Express with MySQL. To move it to Cloudflare Workers without a rewrite, I built adapters that let the same controllers run on Hono and D1.",
      "books-library":
        "It started as a technical test: the Flask API was provided and I built the interface. I also extended the API to search title and author from a single field.",
    },
  },
  about: {
    title: "Final semester, projects already live.",
    paragraphs: [
      "I'm in the final semester of a Systems Analysis and Development degree at Senac RS. I build both the interface and the back end behind the product, caring for usability, type safety and clean code.",
      "On the server side, I build REST APIs and serverless services with authentication, data validation and relational databases, and I handle the deployment too.",
    ],
    factsLabel: "Professional summary",
    facts: {
      education: { label: "Education", value: "Systems Development at Senac RS, final semester" },
      location: { label: "Based in", value: "Pelotas, Brazil" },
      opportunity: { label: "Looking for", value: "Remote full-stack role" },
    },
  },
  technologies: {
    title: "What I use in each layer.",
    listLabel: "Technologies in this layer",
    others: "I also use",
    layers: {
      interface: "Typed components, responsive layouts and attention to accessibility.",
      api: "REST APIs and serverless routes, with authentication, validation and business rules.",
      data: "Relational databases, from local SQLite to managed PostgreSQL.",
      deploy: "Containers and edge deployment, with code versioned in Git.",
    },
  },
  contact: {
    title: "Let's talk?",
    text: "I'm open to remote full-stack developer roles, projects and collaborations. Reach out through the form or whichever channel you prefer.",
    whatsapp: "Message me on WhatsApp",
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
    copyErrorTitle: "The email could not be copied.",
    copyErrorDescription: "Select the address and copy it manually.",
    resume: "Résumé",
    resumeDetail: "Open PDF",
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

export const messages: Record<Language, Messages> = { "pt-BR": ptBR, en };

type LanguageContextValue = {
  language: Language;
  messages: Messages;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

/** O idioma vem do endereço da página (`/` ou `/en`). */
export function LanguageProvider({
  language,
  children,
}: {
  language: Language;
  children: ReactNode;
}) {
  return (
    <LanguageContext.Provider value={{ language, messages: messages[language] }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used within LanguageProvider");
  return context;
}

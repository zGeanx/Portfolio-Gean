import booksLibraryShot from "@/assets/books-library.webp";
import profileShot from "@/assets/profile.webp";
import pulsoApiShot from "@/assets/pulso-api.webp";
import pulsoTvShot from "@/assets/pulso-tv.webp";
import sistemaFolgasShot from "@/assets/sistema-de-folgas.webp";

export const siteUrl = "https://geanluca.dev/";

export const profile = {
  brand: "geanluca.dev",
  name: "Gean Luca",
  role: "Desenvolvedor Full Stack",
  portrait: profileShot,
  institution: "Senac RS",
  location: { city: "Pelotas", region: "RS", country: "BR" },
};

export const links = {
  github: "https://github.com/zGeanx",
  githubHandle: "@zGeanx",
  linkedin: "https://www.linkedin.com/in/gean-luca-a758b5215",
  email: "geanlucadias12@gmail.com",
  resume: "/gean-luca-cv.pdf",
};

export const sectionIds = ["inicio", "projetos", "sobre", "tecnologias", "contato"] as const;
export type SectionId = (typeof sectionIds)[number];

/** Camadas de uma aplicação, da mais próxima do usuário à mais próxima da infraestrutura. */
export const layerIds = ["interface", "api", "data", "deploy"] as const;
export type LayerId = (typeof layerIds)[number];

/** Resumo de cada camada nas abas da abertura. Precisa caber em uma linha no celular. */
export const layerSummary: Record<LayerId, string> = {
  interface: "React, TypeScript",
  api: "Node.js, Python",
  data: "PostgreSQL, SQLite",
  deploy: "Docker, Cloudflare",
};

export const techByLayer: Record<LayerId, readonly string[]> = {
  interface: [
    "React",
    "TypeScript",
    "Next.js",
    "TanStack Start",
    "Vite",
    "Tailwind CSS",
    "shadcn/ui",
  ],
  api: [
    "Node.js",
    "Python",
    "Hono",
    "Django",
    "Django REST Framework",
    "Flask",
    "REST API",
    "JWT",
    "Zod",
  ],
  data: ["PostgreSQL", "SQLite", "Cloudflare D1", "Supabase"],
  deploy: ["Docker", "Cloudflare Workers", "Cloudflare Pages", "Render", "Git"],
};

/** Tecnologias que não aparecem em nenhum dos projetos da página. */
export const otherTechByLayer: Record<LayerId, readonly string[]> = {
  interface: ["Vue.js", "Vinext"],
  api: ["Express", "Java"],
  data: ["MySQL"],
  deploy: [],
};

/** Conteúdo desenhado em cada placa da vista explodida. Tudo vem do código dos repositórios. */
export type StackFaces = {
  image: string;
  imageSize: readonly [width: number, height: number];
  routes: readonly (readonly [method: string, path: string])[];
  tables: readonly { name: string; columns: readonly string[] }[];
  platforms: readonly string[];
  host: string;
};

export type ProjectId = "pulso-tv" | "sistema-de-folgas" | "api-pulso" | "books-library";

export type Project = {
  id: ProjectId;
  name: string;
  layers: Record<LayerId, readonly string[]>;
  faces: StackFaces;
  /** Separa as camadas sozinho na primeira vez que o cartão entra na tela. */
  opensOnScroll?: boolean;
  demo: string | null;
  repo: string;
};

const matchTables = [
  { name: "matches", columns: ["slug", "home_team", "away_team", "kickoff_at", "status"] },
  { name: "embeds", columns: ["slug", "title", "status", "enabled"] },
] as const;

export const projects: Project[] = [
  {
    id: "pulso-tv",
    name: "Pulso TV",
    layers: {
      interface: ["React", "TypeScript", "Tailwind CSS"],
      api: ["TanStack Start"],
      data: ["API Pulso"],
      deploy: ["Cloudflare Workers"],
    },
    faces: {
      image: pulsoTvShot,
      imageSize: [1440, 900],
      routes: [
        ["GET", "/api/pulso/matches"],
        ["GET", "/api/pulso/embeds"],
      ],
      tables: matchTables,
      platforms: ["Cloudflare Workers"],
      host: "pulso-tv.online",
    },
    opensOnScroll: true,
    demo: "https://www.pulso-tv.online/",
    repo: "https://github.com/zGeanx/pulso-tv/tree/v2",
  },
  {
    id: "sistema-de-folgas",
    name: "Sistema de Folgas",
    layers: {
      interface: ["React", "Vite", "Tailwind CSS"],
      api: ["Django REST Framework", "JWT"],
      data: ["PostgreSQL", "Supabase"],
      deploy: ["Cloudflare Pages", "Render"],
    },
    faces: {
      image: sistemaFolgasShot,
      imageSize: [1280, 800],
      routes: [
        ["POST", "/api/auth/login/"],
        ["GET", "/api/auth/me/"],
        ["GET", "/api/solicitacoes/"],
      ],
      tables: [
        {
          name: "solicitacoes_folga",
          columns: ["cartomante_nome", "dia_semana", "turno", "status"],
        },
      ],
      platforms: ["Cloudflare Pages", "Render"],
      host: "sistema-de-folgas.pages.dev",
    },
    demo: "https://sistema-de-folgas.pages.dev",
    repo: "https://github.com/zGeanx/Sistema_De_Folgas",
  },
  {
    id: "api-pulso",
    name: "API Pulso",
    layers: {
      interface: ["React", "TypeScript"],
      api: ["Hono", "Zod", "JWT"],
      data: ["Cloudflare D1"],
      deploy: ["Cloudflare Workers"],
    },
    faces: {
      image: pulsoApiShot,
      imageSize: [960, 600],
      routes: [
        ["GET", "/api/public/matches"],
        ["GET", "/api/public/embeds"],
        ["GET", "/api/matches/:slug"],
      ],
      tables: matchTables,
      platforms: ["Cloudflare Workers"],
      host: "api.pulso-tv.online",
    },
    opensOnScroll: true,
    demo: "https://api.pulso-tv.online/",
    repo: "https://github.com/zGeanx/api",
  },
  {
    id: "books-library",
    name: "Books Library",
    layers: {
      interface: ["Next.js", "TypeScript", "shadcn/ui"],
      api: ["Flask"],
      data: ["SQLite"],
      deploy: ["Docker", "Render"],
    },
    faces: {
      image: booksLibraryShot,
      imageSize: [924, 578],
      routes: [
        ["GET", "/api/v1/books"],
        ["POST", "/api/v1/books"],
        ["GET", "/api/v1/authors"],
      ],
      tables: [
        { name: "book", columns: ["title", "author_id", "isbn13", "pages"] },
        { name: "author", columns: ["title", "slug", "biography"] },
      ],
      platforms: ["Docker", "Render"],
      host: "docker-compose.yml",
    },
    // A demo saiu do ar (o domínio não resolve). Ao republicar, basta informar a URL aqui.
    demo: null,
    repo: "https://github.com/zGeanx/Books-Library",
  },
];

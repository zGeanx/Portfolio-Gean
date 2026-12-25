# 🗺️ Mapa Arquitetural do Portfólio (Codebase Map)

> **Aviso para Modelos / Agentes de IA:**
> Este documento mapeia **100% da arquitetura, dependências, componentes, fluxos de dados, estados e estilos** deste projeto.
> **Não é necessário ler os arquivos do repositório um a um.** Todas as decisões, tipos e estruturas essenciais estão sintetizados aqui.

---

## 1. Visão Geral da Stack & Topologia

- **Framework**: [TanStack Start](https://tanstack.com/start) (Full-stack SSR com React 19 e Vite 8)
- **Roteamento**: TanStack Router com _file-based routing_ (`src/routes/`)
- **Estilização**: Tailwind CSS v4 (`@tailwindcss/vite`), identidade "camada por camada" em OKLCH (ver `DESIGN.md`)
- **Animações**: CSS nativo (keyframes, transições, View Transitions) + `IntersectionObserver`, sem bibliotecas, com tratamento de `prefers-reduced-motion`
- **Fontes**: Funnel Display e Funnel Sans, servidas pelo próprio site (`@fontsource-variable/*`)
- **Validação & Formulários**: React Hook Form + Zod (`@hookform/resolvers/zod`)
- **Comunicação Server-Side**: `createServerFn` do TanStack Start com envio de e-mails transacionais via Resend API
- **Build & Deploy**: Nitro (`cloudflare-module` preset) direcionado a Cloudflare Workers & Pages

---

## 2. Mapa Visual da Arquitetura (Graphify)

```mermaid
graph TD
  subgraph ClientApp["Aplicação Cliente (Browser)"]
    RootHtml["html lang='pt-BR' (RootShell)"]
    ThemeBoot["Inline themeBootstrapScript (Zero-Flicker)"]
    ThemeProv["ThemeProvider (dark / light)"]
    LangProv["LanguageProvider (pt-BR / en)"]
    SkipLink["Skip to Content (#conteudo)"]

    subgraph PageLayout["Single Page Shell (src/routes/{-$locale}.tsx)"]
      Header["Header (nav + idioma + tema + CTA) e dock inferior no celular"]

      subgraph MainContent["Main Section (#conteudo)"]
        Hero["Hero (título, CTAs e retrato com abas das camadas)"]
        Proj["Projects (cartões com 'Ver por dentro')"]
        About["About (texto + fatos)"]
        Tech["Technologies (faixas por camada)"]
        Contact["Contact (Canais diretos + Formulário Validado)"]
      end

      Footer["Footer (Nome + BackToTop)"]
      Sonner["Sonner Toaster (Notificações, montado na página)"]
    end
  end

  subgraph ServerLayer["Camada Full-Stack / SSR (TanStack Start & Nitro)"]
    ServerEntry["server.ts (fetch entrypoint + error-capture)"]
    StartMiddleware["start.ts (errorMiddleware + CSRF protection)"]
    ContactFn["sendContactMessage (createServerFn)"]
    ContactValidator["contactSchema (Zod Validation)"]
    ContactMail["contact-mail.server.ts (deliverContactMessage)"]
  end

  subgraph ExternalServices["Serviços Externos & Cloud"]
    Resend["Resend API (https://api.resend.com/emails)"]
    Cloudflare["Cloudflare Worker Runtime"]
  end

  RootHtml --> ThemeBoot
  RootHtml --> ThemeProv
  ThemeProv --> LangProv
  LangProv --> Header
  LangProv --> MainContent
  MainContent --> Hero
  MainContent --> Proj
  MainContent --> About
  MainContent --> Tech
  Proj --> LayerStack["LayerStack (vista explodida)"]
  MainContent --> Contact
  LangProv --> Footer
  LangProv --> Sonner

  Contact -->|POST ContactFormData| ContactFn
  ContactFn --> ContactValidator
  ContactFn --> StartMiddleware
  ContactFn --> ContactMail
  ContactMail -->|Fetch HTTPS| Resend
  ServerEntry --> Cloudflare
```

---

## 3. Catálogo Detalhado de Arquivos e Responsabilidades

### 3.1. Núcleo da Aplicação & Configurações de Rota

| Arquivo          | Caminho                     | Responsabilidade & Detalhes                                                                                                                                                                                                                                            | Exports Principais         | Dependências Chave                                                              |
| ---------------- | --------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------- | ------------------------------------------------------------------------------- |
| **Entry Server** | `src/server.ts`             | Entrypoint do servidor SSR Nitro/Cloudflare. Captura erros críticos não tratados da camada h3 e renderiza página de fallback estática.                                                                                                                                 | `export default { fetch }` | `@tanstack/react-start/server-entry`, `./lib/error-capture`, `./lib/error-page` |
| **Start Config** | `src/start.ts`              | Configuração do TanStack Start com middlewares de CSRF para `serverFn` e middleware global de captura de erro 500.                                                                                                                                                     | `startInstance`            | `@tanstack/react-start`, `./lib/error-page`                                     |
| **Router Setup** | `src/router.tsx`            | Instancia o `createRouter` com `scrollRestoration` como função (não devolve ao topo quem rolou antes da hidratação).                                                                                                                                                   | `getRouter()`              | `@tanstack/react-router`, `./routeTree.gen`                                     |
| **Root Shell**   | `src/routes/__root.tsx`     | Layout raiz HTML/Head. Meta tags globais, script inline anti-flicker (claro por padrão, escuro só com preferência salva), preload das fontes Funnel Display e Funnel Sans, `NotFoundComponent` e `ErrorComponent` (via `StatusPage`).                                  | `Route`                    | `@tanstack/react-router`, `@/data/portfolio`, `@/theme/theme-config`            |
| **Home Page**    | `src/routes/{-$locale}.tsx` | Rota única para `/` (pt-BR) e `/en`; qualquer outro valor dá 404. Trocar de idioma não remonta a página. Providers, SEO por idioma (Open Graph `profile`, Twitter, canonical, `hreflang`, JSON-LD `Person`), `useRevealOnScroll()`, skip link, seções e `<Toaster />`. | `Route`                    | Componentes de portfolio, dados de `portfolio.ts`, providers                    |
| **Route Tree**   | `src/routeTree.gen.ts`      | Árvore de rotas gerada automaticamente pelo plugin TanStack Router. **Não editar manualmente**.                                                                                                                                                                        | `routeTree`                | `@tanstack/react-router`                                                        |

---

### 3.2. Estado Global e Internacionalização

| Arquivo               | Caminho                         | Responsabilidade & Detalhes                                                                                                                                                                                                                                                                                                                          | Exports Principais                                                                         |
| --------------------- | ------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| **Theme Config**      | `src/theme/theme-config.ts`     | Tipo `Theme`, chave `portfolio-theme` e cores de `theme-color` (`#191715` dark, `#151312` light), compartilhados com o script anti-flicker.                                                                                                                                                                                                          | `Theme`, `themeStorageKey`, `themeColors`                                                  |
| **Theme Provider**    | `src/theme/ThemeProvider.tsx`   | Controla tema `dark` / `light` (sincroniza com a classe aplicada pelo script). Claro é o padrão, sem seguir o sistema; escuro usa a classe `.dark`. `toggleTheme(origem?)` abre a troca em círculo com View Transitions.                                                                                                                             | `ThemeProvider`, `useTheme()`, tipo `Theme`                                                |
| **Language Provider** | `src/i18n/LanguageProvider.tsx` | Dicionários `pt-BR` (padrão) e `en`. O idioma vem do endereço, por prop. Textos de seções indexados por id (`projects.entries[projectId]`, `projects.decisions[projectId]`, `layers[layerId]`, `technologies.layers[layerId]`), mais título, imagem social e arquivo do currículo de cada idioma. Paridade de chaves garantida pelo tipo `Messages`. | `LanguageProvider`, `useLanguage()`, `languages`, `messages`, tipos `Language`, `Messages` |

---

### 3.3. Componentes da Interface (`src/components/portfolio/`)

| Componente       | Arquivo                 | Responsabilidade                                                                                                                                                                                                                                                                                                                                        |
| ---------------- | ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Header**       | `Header.tsx`            | Barra `sticky` a partir de 768px (nav com pílula deslizante, idioma, tema, CTA). No celular a barra rola com a página e a navegação vira um dock fixo embaixo (Projetos, Sobre, Stack, Contato), que só aparece depois da abertura e some enquanto um campo do formulário está em foco.                                                                 |
| **LogoMark**     | `LogoMark.tsx`          | Marca em SVG: três placas empilhadas. Usada no cabeçalho e na `StatusPage`; o favicon é a mesma forma.                                                                                                                                                                                                                                                  |
| **LayerStack**   | `LayerStack.tsx`        | Vista explodida em CSS (isométrica, sem perspectiva) dos projetos: tela, rotas, tabelas e plataforma. Props `faces`, `open`, `activeLayer`. As placas são decorativas (`aria-hidden`); a imagem tem `alt`.                                                                                                                                              |
| **Hero**         | `Hero.tsx`              | Sobre o preto: `h1` revelado palavra por palavra, descrição, CTAs e o retrato com quatro abas atrás, uma por camada, com o texto de `layerSummary` (`.hero-portrait`, `.hero-plate`).                                                                                                                                                                   |
| **Projects**     | `Projects.tsx`          | Dois cartões largos e dois lado a lado. O botão "Ver por dentro" separa as camadas; projetos com `opensOnScroll` abrem sozinhos uma única vez ao entrar na tela (nunca com movimento reduzido ou depois de um clique). A tabela ao lado lista a tecnologia de cada uma. Os links de demo e de código só aparecem quando `demo` e `repo` não são `null`. |
| **About**        | `About.tsx`             | Título à esquerda, texto e link do currículo à direita; embaixo, formação, base e o que procura em três colunas. O retrato fica só no Hero.                                                                                                                                                                                                             |
| **Technologies** | `Technologies.tsx`      | Uma faixa de cor por camada, com a linha "Também uso" (`otherTechByLayer`); em telas com 780px ou mais de altura elas empilham com `position: sticky`.                                                                                                                                                                                                  |
| **TechIcon**     | `TechIcon.tsx`          | Ícones de tecnologias (`react-icons/si` + `lucide-react`).                                                                                                                                                                                                                                                                                              |
| **Contact**      | `Contact.tsx`           | Botão do WhatsApp, canais diretos (copiar e-mail, LinkedIn, GitHub, currículo) + formulário Zod bilíngue com React Hook Form, `Ctrl/Cmd + Enter`, `aria-busy`, alerta de erro e foco movido para o título de sucesso.                                                                                                                                   |
| **Footer**       | `Footer.tsx`            | Nome, tagline e "Voltar ao topo".                                                                                                                                                                                                                                                                                                                       |
| **Internal Nav** | `internalNavigation.ts` | `scrollToSection(event, id)`: rolagem suave (instantânea com movimento reduzido) e foco programático no destino.                                                                                                                                                                                                                                        |

---

### 3.4. Componentes UI Reutilizáveis (`src/components/ui/`)

| Componente        | Arquivo                              | Descrição                                                                                                      |
| ----------------- | ------------------------------------ | -------------------------------------------------------------------------------------------------------------- |
| **Button styles** | `src/components/ui/button-styles.ts` | `buttonClasses(variant, size, className)` com `primary` (ferrugem), `solid` e `outline`; tamanhos `sm` e `md`. |
| **Sonner**        | `src/components/ui/sonner.tsx`       | Provedor de toasts leves integrado com as classes do Tailwind e variáveis de tema.                             |

---

### 3.5. Funções de Servidor, Utilitários & Hooks

| Módulo                | Arquivo                           | Responsabilidade                                                                                                                                                                                                                                                   |
| --------------------- | --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Contact Client/Fn** | `src/lib/contact.ts`              | Define `createContactSchema(messages)` (validação Zod bilíngue), `contactSchema` (Zod server-side: `name`, `email`, `message`), o envelope com `website` (honeypot) e `startedAt`, e a função servidora `sendContactMessage = createServerFn({ method: "POST" })`. |
| **Contact Guard**     | `src/lib/contact-guard.server.ts` | Só no servidor. Rate limit por IP (5/10 min) + limite global por isolate, leitura de `CF-Connecting-IP`, binding opcional `CONTACT_RATE_LIMITER` e detecção de bot (honeypot + tempo mínimo).                                                                      |
| **Contact Mailer**    | `src/lib/contact-mail.server.ts`  | Executado exclusivamente no servidor. Lê variáveis de ambiente (`RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`), escapa HTML e envia requisição HTTPS para a API do Resend.                                                                            |
| **useRevealOnScroll** | `src/hooks/useRevealOnScroll.ts`  | Marca como `pending` apenas os elementos `[data-reveal]` abaixo da dobra e os revela com `IntersectionObserver`. Sem JS ou com movimento reduzido, tudo fica visível.                                                                                              |
| **Error Capture**     | `src/lib/error-capture.ts`        | Intercepta erros não capturados e chamadas `console.error` para contornar limitações do h3, mantendo stack traces e causas de erro.                                                                                                                                |
| **Error Page**        | `src/lib/error-page.ts`           | Template HTML puro para respostas 500 caso ocorra falha catastrófica de SSR sem quebrar a resposta HTTP.                                                                                                                                                           |
| **Utils**             | `src/lib/utils.ts`                | `cn(...inputs)` (`clsx` + `tailwind-merge`) e `prefersReducedMotion()`.                                                                                                                                                                                            |
| **useCopyEmail**      | `src/hooks/useCopyEmail.ts`       | Copia o e-mail para `navigator.clipboard`, altera ícone temporariamente por 2s e dispara toast no Sonner (com ajuste mobile/desktop).                                                                                                                              |
| **useActiveSection**  | `src/hooks/useActiveSection.ts`   | Scroll-spy. Retorna `[active, goTo]`; `goTo` trava o destaque no destino durante a rolagem iniciada por clique.                                                                                                                                                    |
| **useMobile**         | `src/hooks/use-mobile.tsx`        | Hook que escuta a media query `(max-width: 767px)` para alternar layouts e comportamentos dinâmicos.                                                                                                                                                               |

---

### 3.6. Dados Estáticos do Portfólio (`src/data/portfolio.ts`)

Centraliza todas as informações do profissional:

- `profile`: nome, cargo, `portrait` (WebP), instituição (Senac RS) e localização.
- `links`: GitHub (`zGeanx`), LinkedIn, e-mail, WhatsApp (`wa.me`). O currículo fica em `messages.resumeFile`, um PDF por idioma, aberto em nova aba.
- `sectionIds`: ids das seções, na ordem da página (`inicio`, `projetos`, `sobre`, `tecnologias`, `contato`).
- `layerIds`: `interface`, `api`, `data`, `deploy`. Estrutura toda a página.
- `techByLayer` e `otherTechByLayer`: tecnologias principais e secundárias por camada (seção Stack e `knowsAbout` do JSON-LD).
- `layerSummary`: resumo de cada camada nas abas da abertura; precisa caber em uma linha no celular.
- `projects`: por projeto, `layers` (tecnologias por camada), `faces` (imagem, rotas, tabelas, plataformas e host desenhados nas placas; tudo vem do código dos repositórios), `demo` e `repo` (`string | null`). Textos em `messages.projects.entries[id]`.
- Se uma demo sair do ar, use `demo: null`: o botão "Abrir projeto" some do cartão. Repositório privado: `repo: null`.
- `faces.imageSrcSet` lista as versões menores da captura (`*-640.webp`, `*-960.webp`). Ao trocar uma captura, gere as versões dela de novo.
- `demoIsApi`: a demo é uma lista de endpoints, então o botão vira "Ver endpoints".

---

## 4. Fluxo do Formulário de Contato (Sequence Diagram)

```mermaid
sequenceDiagram
  autonumber
  actor User as Visitante
  participant UI as Contact.tsx (React Hook Form)
  participant Val as Zod (contactSchema)
  participant ServerFn as sendContactMessage (TanStack Start)
  participant Mailer as contact-mail.server.ts
  participant Resend as Resend API
  participant Toast as Sonner Toast

  User->>UI: Preenche Nome, E-mail, Mensagem
  User->>UI: Clica em "Enviar mensagem"
  UI->>Val: Valida campos no cliente
  alt Erro de Validação
    Val-->>UI: Retorna mensagens de erro de campo
    UI-->>User: Exibe erros em vermelho abaixo dos inputs
  else Dados Válidos
    UI->>UI: Define status = "submitting" (mostra spinner)
    UI->>ServerFn: POST com payload JSON
    ServerFn->>Val: Valida no servidor (.validator)
    ServerFn->>Mailer: deliverContactMessage(data)
    Mailer->>Mailer: Lê RESEND_API_KEY do ambiente (Worker/process.env)
    Mailer->>Resend: POST https://api.resend.com/emails
    alt Sucesso no Envio
      Resend-->>Mailer: 200 OK { id: "..." }
      Mailer-->>ServerFn: { success: true, timestamp }
      ServerFn-->>UI: Resposta de sucesso
      UI->>UI: Define status = "success" e reseta form
      UI-->>User: Exibe card de confirmação com botão de nova mensagem
    else Falha no Envio / Chave Ausente
      Resend-->>Mailer: Erro HTTP ou Timeout
      Mailer-->>ServerFn: Lança Error("Não foi possível entregar...")
      ServerFn-->>UI: Exception HTTP 500
      UI->>UI: Define status = "error"
      UI-->>User: Exibe alerta de erro e convida a usar e-mail direto
      UI->>Toast: Opcional: Notificação de erro
    end
  end
```

---

## 5. Ciclo de Vida do Tema & Anti-Flicker (State Flow)

```mermaid
stateDiagram-v2
  [*] --> HTMLParsing: Carregamento do HTML Inicial
  HTMLParsing --> BootstrapScript: Executa inline <script> no <head>

  state BootstrapScript {
    [*] --> ReadStorage: localStorage.getItem("portfolio-theme")
    ReadStorage --> ApplyDark: Se "dark"
    ReadStorage --> ApplyLight: Se "light" ou null
    ApplyDark --> SetDarkMeta: classList.add("dark") & theme-color = #191715
    ApplyLight --> SetLightMeta: classList.remove("dark") & theme-color = #151312
  }

  BootstrapScript --> ReactHydration: Hidratação do React
  ReactHydration --> ThemeProviderInit: ThemeProvider lê a classe aplicada no html

  state UserInteraction {
    [*] --> ThemeToggleClicked: Usuário clica no botão de Sol/Lua
    ThemeToggleClicked --> ToggleState: Alterna "dark" <-> "light"
    ToggleState --> UpdateDOM: Atualiza classes, colorScheme e meta theme-color
    UpdateDOM --> SaveStorage: Salva no localStorage("portfolio-theme")
  }
```

---

## 6. Sistema de Animação & Motion Pipeline

1. **Abertura**: as palavras do título sobem de trás de uma máscara (`word-up`), o retrato se revela de baixo para cima (`portrait-in`) e as abas das camadas sobem de trás dele (`plate-up`). Texto e botões entram com `.rise`.
2. **Requisição**: um pulso ferrugem desce pelas placas em 3 ciclos, só com a pilha aberta e visível.
3. **Projetos**: `data-open` em `LayerStack` usa transições com curva de mola, então abrir e fechar pode ser interrompido. Pulso TV e API Pulso abrem sozinhos na primeira vez.
4. **Faixas da stack**: empilham com `sticky`. No celular e no tablet, a última tem `min-height` para cobrir a mais alta no fim da pilha.
5. **Revelação ao rolar (`useRevealOnScroll`)**: `data-reveal` nos cartões e no formulário.
6. **Tema**: View Transition em círculo a partir do botão; sem suporte, a troca é imediata.
7. **Movimento reduzido**: a pilha já aparece montada, sem pulso, sem deslocamentos. Impressão força tudo visível.

---

## 7. Tokens de Design & Tailwind CSS v4

Tokens em `src/styles.css` (`:root` claro, `:root.dark` escuro) expostos por `@theme inline`. Regras de uso em `DESIGN.md`.

- **Camadas**: `--layer-0` a `--layer-3`, com `-edge` (lateral da placa) e `--on-layer-*` (texto).
- **Ação**: `--signal`, `--signal-hover`, `--signal-foreground`. **Erro**: `--alert`.
- **Preto**: `--abyss*` (cabeçalho, abertura, contato, rodapé); `.on-abyss` adapta texto, borda e foco. Também `--stage` (palco dos projetos) e `--dock`.
- **Utilitários**: `shell`, `display`, `section-title`, `link-line`.

---

## 8. Comandos e Scripts de Automação

- `npm run dev`: Inicia o servidor Vite local na porta configurada (`http://localhost:8080`).
- `npm run build`: Executa `vite build` gerando a saída SSR Nitro em `.output/`. Nenhum segredo é lido ou gravado no build.
- `npm run preview`: serve o `.output/` do último build com o Wrangler, no mesmo runtime da produção (porta 8787).
- `npm test`: testes de `test/` com o executor do Node (validação, anti-bot e limite de envios do formulário). O CI (`.github/workflows/ci.yml`) roda lint, tipos, testes e build.
- `python scripts/build_portfolio_assets.py`: regenera os PDFs do currículo (`gean-luca-cv.pdf` e `gean-luca-cv-en.pdf`). Mude o texto nos dois idiomas.
- `public/og-image.png` e `public/og-image-en.png` (1200x630) são capturas do próprio Hero; `public/favicon.png` é a `LogoMark` sobre preto. Atualize todos se a identidade mudar.
- **Segredos**: `RESEND_API_KEY` deve ser registrada como Worker secret (`npx wrangler secret put RESEND_API_KEY`), nunca como `vars` no `wrangler.json`.
- **Headers de segurança**: aplicados por `securityHeadersMiddleware` em `src/start.ts` (CSP, HSTS, `X-Frame-Options`, `nosniff`, `Referrer-Policy`, `Permissions-Policy`, `COOP`).

---

## 9. Regras de Ouro para Qualquer Modelo que for Alterar o Código

1. **Não introduzir convenções Next.js ou Remix**: TanStack Start usa apenas `src/routes/` e o layout raiz é `src/routes/__root.tsx`. Não criar `app/` ou `pages/`.
2. **Nunca editar `src/routeTree.gen.ts` manualmente**: Ele é gerado e sincronizado pelo compilador do TanStack Router.
3. **Respeitar `prefers-reduced-motion`**: Qualquer nova animação interativa DEVE respeitar a preferência de movimento reduzido do sistema operacional.
4. **Respeitar o Bilinguismo**: Novos textos visíveis devem ser adicionados tanto em `ptBR` quanto no bloco correspondente `en` em `src/i18n/LanguageProvider.tsx`.
5. **Verificação de Build**: Qualquer alteração de código deve ser validada com `npm run build`.

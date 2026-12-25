# Portfólio — Gean Luca

Portfólio profissional de Gean Luca, Desenvolvedor Full Stack focado em construir aplicações web completas — de interfaces modernas em React e TypeScript a APIs, bancos de dados e deploy na borda.

## 🚀 Tecnologias

- **Framework**: [TanStack Start](https://tanstack.com/start) / React 19
- **Linguagem**: TypeScript
- **Estilização**: Tailwind CSS v4
- **Roteamento**: TanStack Router
- **Deploy**: Cloudflare

## 💻 Desenvolvimento Local

Pré-requisitos: Node.js 22.18+ e npm.

```sh
# Instalar dependências
npm install

# Rodar servidor de desenvolvimento
npm run dev

# Gerar build de produção
npm run build

# Pré-visualizar o último build em http://localhost:8787
npm run preview

# Verificar: lint, tipos e testes
npm run lint
npm run typecheck
npm test
```

O GitHub Actions roda essas verificações e o build a cada push (`.github/workflows/ci.yml`).

## ☁️ Publicação

A publicação é manual; push no GitHub não atualiza o site.

```sh
npm run build
npx wrangler deploy --keep-vars
```

`--keep-vars` preserva as variáveis cadastradas no painel da Cloudflare.

## 🔐 Segurança e deploy

- **Segredos só como Worker secret.** `RESEND_API_KEY` é lida em runtime e nunca é
  gravada no build. Registre-a assim:

  ```sh
  npx wrangler secret put RESEND_API_KEY
  ```

  Use uma chave do Resend com escopo **Sending access** (nunca Full access).
  `CONTACT_TO_EMAIL` e `CONTACT_FROM_EMAIL` podem ser `vars` normais, pois não são credenciais.

- **Headers de segurança** (CSP, HSTS, `X-Frame-Options`, `X-Content-Type-Options`,
  `Referrer-Policy`, `Permissions-Policy`, `COOP`) são aplicados pelo middleware em
  `src/start.ts`, inclusive nas respostas SSR. `public/_headers` não cobre HTML gerado
  pelo Worker, por isso os headers ficam no código.

- **Formulário de contato.** O endpoint `POST /_serverFn/*` tem:
  - campo-armadilha (honeypot) e tempo mínimo de preenchimento;
  - limite por IP (5 envios / 10 min) e limite global por isolate;
  - resposta `429` com `Retry-After` quando o limite é atingido.

  Para proteção completa, crie uma regra de **Rate limiting** no WAF da Cloudflare
  para `/_serverFn/*` (por exemplo: 5 requisições por minuto por IP → block por 10 min).
  Opcionalmente, ative o Turnstile no formulário.

- **Binding opcional de rate limit.** Se você declarar `CONTACT_RATE_LIMITER` no
  `wrangler.json`, o código passa a usá-lo automaticamente, sem mudanças:

  ```jsonc
  {
    "ratelimits": [
      {
        "name": "CONTACT_RATE_LIMITER",
        "namespace_id": "1001",
        "simple": { "limit": 5, "period": 60 },
      },
    ],
  }
  ```

- **Rotação.** Se a chave já foi publicada como `var` em algum deploy, gere uma nova
  no Resend, atualize o secret e revogue a antiga.

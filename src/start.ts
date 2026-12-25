import { createStart, createCsrfMiddleware, createMiddleware } from "@tanstack/react-start";

import { renderErrorPage } from "./lib/error-page";

const isProduction = process.env["NODE_ENV"] === "production";

const contentSecurityPolicy = [
  "default-src 'self'",
  "base-uri 'none'",
  "object-src 'none'",
  "frame-ancestors 'none'",
  "form-action 'self'",
  // O bootstrap de tema e a hidratação do TanStack usam scripts inline.
  // O domínio externo é o Web Analytics da Cloudflare, que envia os dados por /cdn-cgi/rum.
  "script-src 'self' 'unsafe-inline' https://static.cloudflareinsights.com",
  "style-src 'self' 'unsafe-inline'",
  "font-src 'self' data:",
  "img-src 'self' data:",
  "connect-src 'self'",
  "manifest-src 'self'",
  "worker-src 'self'",
  ...(isProduction ? ["upgrade-insecure-requests"] : []),
].join("; ");

function applySecurityHeaders(response: Response): Response {
  const headers = new Headers(response.headers);

  headers.set("X-Content-Type-Options", "nosniff");
  headers.set("X-Frame-Options", "DENY");
  headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  headers.set("Cross-Origin-Opener-Policy", "same-origin");
  headers.set("Permissions-Policy", "camera=(), microphone=(), geolocation=(), payment=()");
  headers.set("Strict-Transport-Security", "max-age=31536000");

  if (!headers.has("Content-Security-Policy")) {
    headers.set("Content-Security-Policy", contentSecurityPolicy);
  }

  const { status, statusText } = response;

  // Estes status não podem carregar corpo.
  if (status === 101 || status === 204 || status === 205 || status === 304) {
    return new Response(null, { status, statusText, headers });
  }

  return new Response(response.body, { status, statusText, headers });
}

const securityHeadersMiddleware = createMiddleware().server(async ({ next }) => {
  try {
    const result = await next();
    return { ...result, response: applySecurityHeaders(result.response) };
  } catch (error) {
    // Respostas lançadas (redirecionamentos, 429 etc.) também recebem os headers.
    if (error instanceof Response) throw applySecurityHeaders(error);
    throw error;
  }
});

const errorMiddleware = createMiddleware().server(async ({ next }) => {
  try {
    return await next();
  } catch (error) {
    // Respostas lançadas intencionalmente (ex.: 429 do formulário de contato)
    // e erros HTTP do roteador devem chegar ao cliente intactos.
    if (error instanceof Response) throw error;
    if (error != null && typeof error === "object" && "statusCode" in error) {
      throw error;
    }
    console.error(error);
    return new Response(renderErrorPage(), {
      status: 500,
      headers: { "content-type": "text/html; charset=utf-8" },
    });
  }
});

const csrfMiddleware = createCsrfMiddleware({
  filter: (ctx) => ctx.handlerType === "serverFn",
});

export const startInstance = createStart(() => ({
  requestMiddleware: [securityHeadersMiddleware, errorMiddleware, csrfMiddleware],
}));

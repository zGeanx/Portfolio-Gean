import { getRequest } from "@tanstack/react-start/server";

const WINDOW_MS = 10 * 60 * 1000;
const PER_IP_LIMIT = 5;
const PER_ISOLATE_LIMIT = 40;
const MAX_TRACKED_IPS = 2_000;
const MIN_FILL_TIME_MS = 800;

type Bucket = { count: number; resetAt: number };

type RateLimiterBinding = {
  limit(input: { key: string }): Promise<{ success: boolean }>;
};

/**
 * Limitador best-effort por isolate. O Workers não compartilha memória entre
 * isolates, então isto NÃO substitui uma regra de rate limiting no edge.
 * Serve como segunda camada para rajadas que caem no mesmo isolate.
 */
const ipBuckets = new Map<string, Bucket>();
let isolateBucket: Bucket = { count: 0, resetAt: 0 };

function nextBucket(previous: Bucket | undefined, now: number): Bucket {
  return previous !== undefined && previous.resetAt > now
    ? previous
    : { count: 0, resetAt: now + WINDOW_MS };
}

function readClientKey(request: Request): string {
  // CF-Connecting-IP é sempre sobrescrito pela Cloudflare em requisições
  // proxied. Nunca use X-Forwarded-For aqui: o cliente controla o valor inicial.
  const cloudflareIp = request.headers.get("cf-connecting-ip")?.trim();
  return cloudflareIp ? cloudflareIp : "local";
}

function readRateLimiterBinding(): RateLimiterBinding | undefined {
  const runtimeEnv = (globalThis as { __env__?: Record<string, unknown> }).__env__;
  const binding = runtimeEnv?.["CONTACT_RATE_LIMITER"];
  if (
    typeof binding === "object" &&
    binding !== null &&
    typeof (binding as { limit?: unknown }).limit === "function"
  ) {
    return binding as RateLimiterBinding;
  }
  return undefined;
}

export type ContactRateLimitResult =
  { allowed: true } | { allowed: false; retryAfterSeconds: number };

export async function checkContactRateLimit(): Promise<ContactRateLimitResult> {
  const request = getRequest();
  const key = readClientKey(request);

  // 1) Binding nativo da Cloudflare, quando declarado no wrangler.json.
  const binding = readRateLimiterBinding();
  if (binding) {
    try {
      const { success } = await binding.limit({ key });
      if (!success) return { allowed: false, retryAfterSeconds: 60 };
    } catch {
      // Binding indisponível ou com erro: cai para a camada em memória.
    }
  }

  const now = Date.now();
  const perIp = nextBucket(ipBuckets.get(key), now);

  if (perIp.count >= PER_IP_LIMIT) {
    return {
      allowed: false,
      retryAfterSeconds: Math.max(1, Math.ceil((perIp.resetAt - now) / 1000)),
    };
  }

  isolateBucket = nextBucket(isolateBucket, now);
  if (isolateBucket.count >= PER_ISOLATE_LIMIT) {
    return {
      allowed: false,
      retryAfterSeconds: Math.max(1, Math.ceil((isolateBucket.resetAt - now) / 1000)),
    };
  }

  perIp.count += 1;
  isolateBucket.count += 1;

  // Evita crescimento ilimitado da memória com IPs forjados/rotativos.
  if (ipBuckets.size >= MAX_TRACKED_IPS && !ipBuckets.has(key)) {
    ipBuckets.clear();
  }
  ipBuckets.set(key, perIp);

  return { allowed: true };
}

export type ContactSubmissionSignals = {
  website?: string | undefined;
  startedAt?: number | undefined;
};

/**
 * Camada anti-bot de baixo custo: campo-armadilha oculto e tempo mínimo de
 * preenchimento. Não é uma barreira forte sozinha — o rate limit e uma regra
 * de WAF/Turnstile no edge continuam sendo o controle principal.
 */
export function looksLikeBot(input: ContactSubmissionSignals): boolean {
  if (input.website && input.website.trim().length > 0) {
    return true;
  }

  if (typeof input.startedAt !== "number") {
    return false;
  }

  const elapsed = Date.now() - input.startedAt;
  return elapsed >= 0 && elapsed < MIN_FILL_TIME_MS;
}

import assert from "node:assert/strict";
import { test } from "node:test";
import { createServerEntry } from "@tanstack/react-start/server";
import { checkContactRateLimit, looksLikeBot } from "../src/lib/contact-guard.server.ts";
import { contactSchema } from "../src/lib/contact.ts";

const valid = { name: "Ana", email: "ana@example.com", message: "Olá, tudo bem?" };

test("aceita uma mensagem válida e remove espaços das pontas", () => {
  assert.deepEqual(contactSchema.parse({ ...valid, name: "  Ana  " }), valid);
});

test("recusa campos fora dos limites", () => {
  const invalid = [
    { name: "A" },
    { name: "a".repeat(101) },
    { email: "ana@" },
    { message: "   curta   " },
    { message: "a".repeat(3001) },
  ];
  for (const field of invalid) {
    assert.equal(contactSchema.safeParse({ ...valid, ...field }).success, false);
  }
});

test("reconhece robôs pelo campo-armadilha e pelo envio rápido demais", () => {
  assert.equal(looksLikeBot({ website: "http://spam.example" }), true);
  assert.equal(looksLikeBot({ website: "", startedAt: Date.now() }), true);
  assert.equal(looksLikeBot({ website: "", startedAt: Date.now() - 5_000 }), false);
  assert.equal(looksLikeBot({}), false);
});

test("libera cinco envios por IP e bloqueia o sexto, sem afetar outro IP", async () => {
  const entry = createServerEntry({
    fetch: async () => Response.json(await checkContactRateLimit()),
  });
  const send = async (ip: string) => {
    const request = new Request("https://example.com/", { headers: { "cf-connecting-ip": ip } });
    return (await entry.fetch(request)).json();
  };

  for (let index = 0; index < 5; index += 1) {
    assert.deepEqual(await send("192.0.2.1"), { allowed: true });
  }
  const blocked = await send("192.0.2.1");
  assert.equal(blocked.allowed, false);
  assert.ok(blocked.retryAfterSeconds > 0 && blocked.retryAfterSeconds <= 600);
  assert.deepEqual(await send("192.0.2.2"), { allowed: true });
});

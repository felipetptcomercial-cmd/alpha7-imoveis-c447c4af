import { createHmac } from "node:crypto";
import { describe, expect, it } from "vitest";
import { secretsMatch, signCrmPayload } from "./crm-crypto";

describe("Assinatura do CRM", () => {
  it("gera HMAC SHA-256 do corpo exato no cabeçalho X-Alpha7-Signature", async () => {
    const body = JSON.stringify({ versao: 1, tipo: "lead_novo" });
    const secret = "segredo-de-teste";
    const expected = createHmac("sha256", secret).update(body).digest("hex");

    expect(await signCrmPayload(body, secret)).toBe(`sha256=${expected}`);
  });

  it("aceita somente o segredo idêntico no reenvio protegido", async () => {
    expect(await secretsMatch("segredo-correto", "segredo-correto")).toBe(true);
    expect(await secretsMatch("segredo-incorreto", "segredo-correto")).toBe(false);
  });
});

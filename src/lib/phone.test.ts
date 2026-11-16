import { describe, it, expect } from "vitest";
import { normalizePhoneBR } from "./phone";

describe("normalizePhoneBR", () => {
  it("normaliza celular de SP com 11 dígitos", () => expect(normalizePhoneBR("(11) 98765-4321")).toBe("+5511987654321"));
  it("aceita fixo com 10 dígitos", () => expect(normalizePhoneBR("1133334444")).toBe("+551133334444"));
  it("aceita prefixo 55", () => expect(normalizePhoneBR("+55 11 98765-4321")).toBe("+5511987654321"));
  it("rejeita DDD inexistente", () => expect(normalizePhoneBR("(20) 98765-4321")).toBeNull());
  it("rejeita menos de 10 dígitos", () => expect(normalizePhoneBR("119876543")).toBeNull());
  it("rejeita celular de 11 dígitos sem 9", () => expect(normalizePhoneBR("11887654321")).toBeNull());
});

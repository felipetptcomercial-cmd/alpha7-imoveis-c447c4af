import { describe, expect, it } from "vitest";
import { SITE } from "./site";

describe("Telefone comercial", () => {
  it("usa o número informado e o link telefônico correspondente", () => {
    expect(SITE.telefone).toBe("+55 11 5197-9944");
    expect(SITE.telefoneHref).toBe("tel:+551151979944");
  });
});

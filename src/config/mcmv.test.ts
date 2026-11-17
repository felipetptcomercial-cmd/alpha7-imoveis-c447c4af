import { describe, expect, it } from "vitest";
import { MCMV_AVISO, MCMV_FAIXAS } from "./mcmv";

describe("Referências do Minha Casa Minha Vida", () => {
  it("mantém os quatro limites gerais informados para o programa", () => {
    expect(MCMV_FAIXAS.map((faixa) => faixa.renda)).toEqual([
      "Renda familiar mensal de até R$ 3.200",
      "Renda familiar mensal de até R$ 5.000",
      "Renda familiar mensal de até R$ 9.600",
      "Renda familiar mensal de até R$ 13.000",
    ]);
  });

  it("exige a conferência dos valores vigentes e a análise de crédito", () => {
    expect(MCMV_AVISO).toContain("Confira os valores vigentes");
    expect(MCMV_AVISO).toContain("análise de crédito e enquadramento");
  });
});

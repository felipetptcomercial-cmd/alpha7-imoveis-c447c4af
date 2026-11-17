import { describe, expect, it } from "vitest";
import { buildLeadMessage } from "./lead-message";

describe("buildLeadMessage", () => {
  it("inclui as preferências opcionais somente no texto da observação", () => {
    const message = buildLeadMessage({
      mensagem: "Quero conhecer as condições.",
      regiao: "Penha",
      dormitorios: "2 dormitórios",
      renda: "R$ 3.200 a 5.000",
    });

    expect(message).toBe("Quero conhecer as condições.\nRegião ou bairro de interesse: Penha\nDormitórios desejados: 2 dormitórios\nFaixa de renda familiar informada: R$ 3.200 a 5.000");
  });

  it("não cria observação quando nenhum campo opcional foi preenchido", () => {
    expect(buildLeadMessage({})).toBe("");
    expect(buildLeadMessage({ mensagem: "   ", regiao: "   " })).toBe("");
  });
});

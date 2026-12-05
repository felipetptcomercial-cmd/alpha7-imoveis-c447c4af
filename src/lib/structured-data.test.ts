import { describe, expect, it } from "vitest";
import { realEstateAgentLd, empreendimentoLd, AGENT_ID } from "./structured-data";
import { buildLlmsTxt } from "./llms-txt";
import { SITE } from "@/config/site";
import type { Empreendimento } from "./imoveis.functions";

const item = {
  id: "1",
  slug: "teste-itaquera",
  nome: "Teste Itaquera",
  tipo: "Apartamento",
  zona: "leste",
  bairro: "Itaquera",
  cidade: "São Paulo",
  endereco: "Rua X, 10",
  tipologias: [{ area_m2: "33 m²" }, { area_m2: "40 m²" }],
  dorms_min: 2,
  dorms_max: 2,
  vagas: null,
  status_obra: "Lançamento",
  previsao_entrega: "2029-05-01",
  programa: "MCMV",
  lazer: ["Piscina"],
  texto_legal: null,
  registro_incorporacao: null,
  capa_url: "/imoveis/teste/capa.webp",
  og_image_url: null,
  galeria: [],
  fonte_mes: null,
  indisponivel: false,
  ativo: true,
  construtora: { nome: "MRV", slug: "mrv" },
} as unknown as Empreendimento;

describe("dados estruturados", () => {
  it("descreve a imobiliária com endereço completo, CRECI e domínio oficial", () => {
    const ld = realEstateAgentLd();
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const agent: any = ld["@graph"][0];
    expect(agent["@type"]).toBe("RealEstateAgent");
    expect(agent.address.postalCode).toBe("08210-660");
    expect(agent.identifier.value).toBe("046346-J");
    expect(agent.logo).toBe(`${SITE.url}/images/logo-alpha7-dourada.webp`);
    expect(JSON.parse(JSON.stringify(ld))).toEqual(ld);
  });

  it("gera ficha do empreendimento com imagens absolutas e navegação", () => {
    const ld = empreendimentoLd(item, "desc");
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const [complex, crumbs]: any[] = ld["@graph"];
    expect(complex.url).toBe(`${SITE.url}/imoveis/teste-itaquera`);
    expect(complex.image[0]).toBe(`${SITE.url}/imoveis/teste/capa.webp`);
    expect(complex.provider["@id"]).toBe(AGENT_ID);
    expect(complex.additionalProperty).toContainEqual({
      "@type": "PropertyValue",
      name: "Metragem",
      value: "33 a 40 m²",
    });
    expect(crumbs.itemListElement).toHaveLength(3);
  });
});

describe("llms.txt", () => {
  it("lista a imobiliária e os empreendimentos com links do domínio", () => {
    const txt = buildLlmsTxt([item]);
    expect(txt.startsWith("# Alpha7 Imóveis")).toBe(true);
    expect(txt).toContain(`(${SITE.url}/imoveis/teste-itaquera)`);
    expect(txt).toContain("CEP 08210-660");
  });
});

import { textoEmpreendimento, SLUGS_COM_TEXTO } from "@/content/empreendimentos-textos";

describe("textos dos empreendimentos", () => {
  it("cada texto tem empreendimento, região e fechamento", () => {
    expect(SLUGS_COM_TEXTO.length).toBeGreaterThanOrEqual(50);
    for (const slug of SLUGS_COM_TEXTO) {
      const paragrafos = textoEmpreendimento(slug);
      expect(paragrafos).toHaveLength(3);
      for (const p of paragrafos ?? []) expect(p.length).toBeGreaterThan(80);
    }
  });
  it("retorna null para slug sem texto", () => {
    expect(textoEmpreendimento("nao-existe")).toBeNull();
  });
});

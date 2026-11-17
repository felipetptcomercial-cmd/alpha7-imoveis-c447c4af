import { describe, expect, it } from "vitest";
import { areaRangeLabel, areaText, dormsText } from "./area";
import type { Tipologia } from "./imoveis.functions";

// Forma real gravada em public.empreendimentos.tipologias (área como TEXTO).
const real = [{ dorms: "2 dormitórios", area_m2: "33 a 35 m²", descricao: "Apartamentos de 2 dormitórios, 33 a 35 m²" }];

describe("areaText", () => {
  it("mostra o texto da área como está, sem duplicar a unidade", () => {
    expect(areaText("33 a 35 m²")).toBe("33 a 35 m²");
  });

  it("completa a unidade quando o texto não traz", () => {
    expect(areaText("33 a 35")).toBe("33 a 35 m²");
  });

  it("trata número puro", () => {
    expect(areaText(35)).toBe("35 m²");
    expect(areaText(33.5)).toBe("33,5 m²");
  });

  it("oculta metragem vazia em vez de gerar NaN", () => {
    expect(areaText(null)).toBe("");
    expect(areaText(undefined)).toBe("");
    expect(areaText("")).toBe("");
    expect(areaText("   ")).toBe("");
    expect(areaText(Number.NaN)).toBe("");
  });

  it("mantém texto sem números", () => {
    expect(areaText("Consulte")).toBe("Consulte");
  });
});

describe("areaRangeLabel", () => {
  it("usa o próprio texto quando há uma tipologia", () => {
    expect(areaRangeLabel(real as Tipologia[])).toBe("33 a 35 m²");
  });

  it("calcula a faixa geral a partir dos números de várias tipologias", () => {
    expect(
      areaRangeLabel([
        { area_m2: "26 a 34 m²" },
        { area_m2: "42 a 83 m²" },
      ] as Tipologia[]),
    ).toBe("26 a 83 m²");
  });

  it("junta textos distintos quando não há números", () => {
    expect(areaRangeLabel([{ area_m2: "Consulte" }, { area_m2: "Sob consulta" }] as Tipologia[])).toBe(
      "Consulte | Sob consulta",
    );
  });

  it("ignora tipologias sem metragem", () => {
    expect(areaRangeLabel([{ area_m2: "" }, { area_m2: null }] as Tipologia[])).toBe("");
  });

  it("retorna vazio sem tipologias", () => {
    expect(areaRangeLabel([])).toBe("");
    expect(areaRangeLabel(null)).toBe("");
    expect(areaRangeLabel(undefined)).toBe("");
  });

  it("nunca produz NaN", () => {
    const cases = [
      real as Tipologia[],
      [{ area_m2: "33 a 35" }, { area_m2: "60 m²" }] as Tipologia[],
      [{ area_m2: "33,5 m²" }, { area_m2: "40 m²" }] as Tipologia[],
      [{ area_m2: "abc" }] as Tipologia[],
      [{ area_m2: null }] as Tipologia[],
    ];
    for (const tipologias of cases) {
      const label = areaRangeLabel(tipologias);
      expect(label).not.toContain("NaN");
      expect(label).not.toMatch(/undefined/);
    }
    expect(areaRangeLabel([{ area_m2: "33,5 m²" }, { area_m2: "40 m²" }] as Tipologia[])).toBe("33,5 a 40 m²");
  });
});

describe("dormsText", () => {
  it("não duplica a palavra quando o texto já traz", () => {
    expect(dormsText("2 dormitórios")).toBe("2 dormitórios");
    expect(dormsText("1 dormitório")).toBe("1 dormitório");
    expect(dormsText("1 a 3 dormitórios")).toBe("1 a 3 dormitórios");
  });

  it("completa o rótulo quando vem número", () => {
    expect(dormsText(2)).toBe("2 dorms");
    expect(dormsText(1)).toBe("1 dorm");
  });

  it("oculta valor vazio", () => {
    expect(dormsText(null)).toBe("");
    expect(dormsText("")).toBe("");
  });
});

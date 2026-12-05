import { describe, expect, it } from "vitest";
import { filterEmpreendimentos } from "./catalog-filters";
import type { Empreendimento } from "./imoveis.functions";

const items = [
  { id: "leste-2", tipo: "Apartamento", zona: "Zona Leste", dorms_min: 2, dorms_max: 2, status_obra: "Em obras" },
  { id: "leste-3", tipo: "Sobrado", zona: "Zona Leste", dorms_min: 2, dorms_max: 3, status_obra: "Lançamento" },
  { id: "norte-1", tipo: "Casa", zona: "Zona Norte", dorms_min: 1, dorms_max: 1, status_obra: "Pronto para morar" },
  { id: "grande-sp-3", zona: "Grande SP", dorms_min: 3, dorms_max: 3, status_obra: "Em obras" },
] as Empreendimento[];

describe("Filtros do catálogo", () => {
  it("filtra pela zona selecionada sem misturar regiões", () => {
    expect(filterEmpreendimentos(items, { zona: "Zona Leste" }).map((item) => item.id)).toEqual(["leste-2", "leste-3"]);
    expect(filterEmpreendimentos(items, { zona: "Grande SP" }).map((item) => item.id)).toEqual(["grande-sp-3"]);
  });

  it("considera o intervalo de dormitórios, incluindo a opção 3 ou mais", () => {
    expect(filterEmpreendimentos(items, { dorms: "2" }).map((item) => item.id)).toEqual(["leste-2", "leste-3"]);
    expect(filterEmpreendimentos(items, { dorms: "3+" }).map((item) => item.id)).toEqual(["leste-3", "grande-sp-3"]);
  });

  it("combina região, dormitórios e estágio da obra", () => {
    expect(filterEmpreendimentos(items, { zona: "Zona Leste", dorms: "3+", status: "Lançamento" }).map((item) => item.id)).toEqual(["leste-3"]);
    expect(filterEmpreendimentos(items, { zona: "Zona Norte", status: "Em obras" })).toEqual([]);
  });

  it("filtra por tipo de imóvel e trata registro sem tipo como apartamento", () => {
    expect(filterEmpreendimentos(items, { tipo: "Apartamento" }).map((item) => item.id)).toEqual(["leste-2", "grande-sp-3"]);
    expect(filterEmpreendimentos(items, { tipo: "Casa" }).map((item) => item.id)).toEqual(["norte-1"]);
    expect(filterEmpreendimentos(items, { tipo: "Sobrado", zona: "Zona Leste" }).map((item) => item.id)).toEqual(["leste-3"]);
  });
});

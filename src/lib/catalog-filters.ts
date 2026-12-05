import type { Empreendimento } from "@/lib/imoveis.functions";

export const TIPOS = ["Apartamento", "Casa", "Sobrado"] as const;
export const DORMS = ["1", "2", "3+"] as const;
export const STATUS_OBRA = ["Lançamento", "Em obras", "Pronto para morar"] as const;
export const ZONAS = ["Zona Leste", "Zona Oeste", "Zona Sul", "Zona Norte", "Centro", "Grande SP"] as const;

export type Tipo = (typeof TIPOS)[number];
export type Dorm = (typeof DORMS)[number];
export type StatusObra = (typeof STATUS_OBRA)[number];
export type Zona = (typeof ZONAS)[number];

export type CatalogFilters = {
  tipo?: Tipo;
  dorms?: Dorm;
  status?: StatusObra;
  zona?: Zona;
};

function matchDorms(empreendimento: Empreendimento, dorm: Dorm) {
  const min = empreendimento.dorms_min ?? 0;
  const max = empreendimento.dorms_max ?? min;
  if (dorm === "3+") return max >= 3;
  const value = Number(dorm);
  return value >= min && value <= max;
}

export function filterEmpreendimentos(items: Empreendimento[], filters: CatalogFilters) {
  return items.filter((empreendimento) =>
    (!filters.tipo || (empreendimento.tipo ?? "Apartamento") === filters.tipo) &&
    (!filters.zona || empreendimento.zona === filters.zona) &&
    (!filters.dorms || matchDorms(empreendimento, filters.dorms)) &&
    (!filters.status || empreendimento.status_obra === filters.status));
}

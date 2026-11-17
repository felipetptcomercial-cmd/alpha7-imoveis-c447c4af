// Metragem e dormitórios vêm do catálogo como TEXTO livre em `tipologias`
// (ex.: { dorms: "2 dormitórios", area_m2: "33 a 35 m²" }).
// Nada aqui converte isso em número de forma cega: sem números encontrados,
// o texto é exibido como está e nunca aparece "NaN".

export type TipologiaLike = {
  dorms?: string | number | null;
  area_m2?: string | number | null;
  descricao?: string;
};

const NUMBER = /\d+(?:[.,]\d+)*/g;

function toNumber(raw: string): number {
  // "33,5" -> 33.5 | "1.500" -> 1500 | "33.5" -> 33.5
  const normalized = raw.includes(",")
    ? raw.replace(/\./g, "").replace(",", ".")
    : /^\d+\.\d{3}$/.test(raw)
      ? raw.replace(".", "")
      : raw;
  return Number(normalized);
}

function numbersIn(text: string): number[] {
  return (text.match(NUMBER) ?? []).map(toNumber).filter((value) => Number.isFinite(value));
}

function formatNumber(value: number): string {
  return Number.isInteger(value) ? String(value) : value.toLocaleString("pt-BR", { maximumFractionDigits: 2 });
}

/** Texto de metragem de UMA tipologia, sempre com a unidade "m²" uma única vez. */
export function areaText(value: string | number | null | undefined): string {
  if (value === null || value === undefined) return "";
  if (typeof value === "number") return Number.isFinite(value) ? `${formatNumber(value)} m²` : "";
  const text = String(value).trim();
  if (!text) return "";
  if (/m[²2]|\u33a1/i.test(text)) return text;
  return numbersIn(text).length ? `${text} m²` : text;
}

/**
 * Metragem resumida de um empreendimento: texto único quando há uma tipologia,
 * faixa mínima–máxima quando há várias, "" quando não há metragem informada.
 */
export function areaRangeLabel(tipologias: TipologiaLike[] | null | undefined): string {
  const texts = (tipologias ?? []).map((tipologia) => areaText(tipologia?.area_m2)).filter(Boolean);
  const unique = Array.from(new Set(texts));
  if (!unique.length) return "";
  if (unique.length === 1) return unique[0] ?? "";
  const numbers = unique.flatMap(numbersIn);
  if (numbers.length) {
    const min = Math.min(...numbers);
    const max = Math.max(...numbers);
    return min === max ? `${formatNumber(min)} m²` : `${formatNumber(min)} a ${formatNumber(max)} m²`;
  }
  return unique.join(" | ");
}

/** Rótulo de dormitórios de UMA tipologia, sem duplicar a palavra "dorm". */
export function dormsText(value: string | number | null | undefined): string {
  if (value === null || value === undefined) return "";
  if (typeof value === "number") return Number.isFinite(value) ? `${value} dorm${value === 1 ? "" : "s"}` : "";
  const text = String(value).trim();
  if (!text) return "";
  if (/dorm/i.test(text)) return text;
  const parsed = Number(text);
  return Number.isFinite(parsed) ? `${parsed} dorm${parsed === 1 ? "" : "s"}` : text;
}

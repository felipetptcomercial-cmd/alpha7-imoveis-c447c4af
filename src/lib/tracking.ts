type Optional = string | undefined;
export type Attribution = {
  utm_source?: Optional;
  utm_medium?: Optional;
  utm_campaign?: Optional;
  fbclid?: Optional;
  gclid?: Optional;
  landing_path?: Optional;
  referrer?: Optional;
};

const KEY = "a7_attr";

/** Chamar uma vez no cliente: grava a origem da primeira página da sessão. */
export function captureAttribution() {
  if (typeof window === "undefined") return;
  if (sessionStorage.getItem(KEY)) return;
  const params = new URLSearchParams(window.location.search);
  const attribution: Attribution = {
    landing_path: window.location.pathname + window.location.search,
    referrer: document.referrer || undefined,
  };
  for (const key of ["utm_source", "utm_medium", "utm_campaign", "fbclid", "gclid"] as const) {
    const value = params.get(key);
    if (value) attribution[key] = value.slice(0, 200);
  }
  sessionStorage.setItem(KEY, JSON.stringify(attribution));
}

export function getAttribution(): Attribution {
  if (typeof window === "undefined") return {};
  try {
    return JSON.parse(sessionStorage.getItem(KEY) || "{}");
  } catch {
    return {};
  }
}

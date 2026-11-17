import { genRefCode } from "./whatsapp";

type O = string | undefined;
export type Attribution = {
  utm_source?: O; utm_medium?: O; utm_campaign?: O;
  fbclid?: O; gclid?: O; landing_path?: O; referrer?: O;
};
const KEY = "a7_attr";
const REF = "a7_ref";

/** Chamar uma vez no cliente: grava a origem da primeira página da sessão. */
export function captureAttribution() {
  if (typeof window === "undefined") return;
  if (sessionStorage.getItem(KEY)) return;
  const p = new URLSearchParams(window.location.search);
  const a: Attribution = { landing_path: window.location.pathname + window.location.search, referrer: document.referrer || undefined };
  for (const k of ["utm_source", "utm_medium", "utm_campaign", "fbclid", "gclid"] as const) {
    const v = p.get(k);
    if (v) a[k] = v.slice(0, 200);
  }
  sessionStorage.setItem(KEY, JSON.stringify(a));
}

export function getAttribution(): Attribution {
  if (typeof window === "undefined") return {};
  try { return JSON.parse(sessionStorage.getItem(KEY) || "{}"); } catch { return {}; }
}

export function getSessionRef(): string {
  if (typeof window === "undefined") return "";
  let r = sessionStorage.getItem(REF);
  if (!r) { r = genRefCode(); sessionStorage.setItem(REF, r); }
  return r;
}

/** Registra o clique em segundo plano sem bloquear a navegação. */
export function trackWhatsappClick(empreendimentoId?: string) {
  try {
    const a = getAttribution();
    const body = JSON.stringify({
      tipo: "whatsapp_click", empreendimento_id: empreendimentoId ?? null,
      utm_source: a.utm_source, utm_medium: a.utm_medium, utm_campaign: a.utm_campaign,
      fbclid: a.fbclid, gclid: a.gclid, referrer: a.referrer,
      landing_path: a.landing_path ?? window.location.pathname,
    });
    const blob = new Blob([body], { type: "application/json" });
    if (!navigator.sendBeacon?.("/api/public/track", blob)) {
      fetch("/api/public/track", { method: "POST", body, keepalive: true, headers: { "content-type": "application/json" } }).catch(() => {});
    }
  } catch { /* nunca bloquear */ }
}

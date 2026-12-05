import { TRACKING } from "@/config/tracking";

// Carrega Meta Pixel e GA4 só no navegador e só quando o ID estiver preenchido em src/config/tracking.ts.
// Visualizações de página em navegação interna: o GA4 conta sozinho (medição otimizada, histórico do navegador)
// e o Pixel também acompanha mudanças de URL por padrão; por isso não disparamos PageView manualmente.

type Params = Record<string, unknown>;
type Fbq = ((...args: unknown[]) => void) & {
  callMethod?: (...args: unknown[]) => void;
  queue: unknown[];
  push: Fbq;
  loaded: boolean;
  version: string;
};
declare global {
  interface Window {
    fbq?: Fbq;
    _fbq?: Fbq;
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

const valid = {
  pixel: (id: string) => /^\d{5,20}$/.test(id),
  ga4: (id: string) => /^G-[A-Z0-9]{4,15}$/.test(id),
};

let started = false;

function addScript(src: string) {
  const script = document.createElement("script");
  script.async = true;
  script.src = src;
  document.head.appendChild(script);
}

export function initAnalytics(
  config: { metaPixelId: string; ga4MeasurementId: string } = TRACKING,
) {
  if (typeof window === "undefined" || started) return;
  started = true;

  const pixelId = config.metaPixelId.trim();
  if (pixelId && valid.pixel(pixelId) && !window.fbq) {
    const fbq = function (...args: unknown[]) {
      if (fbq.callMethod) fbq.callMethod(...args);
      else fbq.queue.push(args);
    } as Fbq;
    fbq.push = fbq;
    fbq.loaded = true;
    fbq.version = "2.0";
    fbq.queue = [];
    window.fbq = fbq;
    window._fbq = fbq;
    addScript("https://connect.facebook.net/en_US/fbevents.js");
    fbq("init", pixelId);
    fbq("track", "PageView");
  }

  const gaId = config.ga4MeasurementId.trim().toUpperCase();
  if (gaId && valid.ga4(gaId) && !window.gtag) {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag() {
      // gtag.js exige o objeto "arguments" original.
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer!.push(arguments);
    };
    window.gtag("js", new Date());
    window.gtag("config", gaId);
    addScript(`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`);
  }
}

function fb(kind: "track" | "trackCustom", name: string, params?: Params, eventId?: string) {
  if (!window.fbq) return;
  if (eventId) window.fbq(kind, name, params ?? {}, { eventID: eventId });
  else window.fbq(kind, name, params ?? {});
}

function ga(name: string, params?: Params) {
  window.gtag?.("event", name, params ?? {});
}

/** Lead enviado com sucesso pelo formulário. */
export function trackLead(data: {
  codigo?: string | undefined;
  empreendimento?: string | undefined;
}) {
  if (typeof window === "undefined") return;
  const params = { content_name: data.empreendimento || "Geral", content_category: "formulario" };
  fb("track", "Lead", params, data.codigo);
  ga("generate_lead", {
    form: "atendimento",
    empreendimento: data.empreendimento || "Geral",
    lead_ref: data.codigo,
  });
}

/** Visualização da página de um empreendimento. */
export function trackViewEmpreendimento(data: {
  id: string;
  slug: string;
  nome: string;
  bairro?: string | null;
}) {
  if (typeof window === "undefined") return;
  fb("track", "ViewContent", {
    content_ids: [data.slug],
    content_name: data.nome,
    content_type: "product",
    content_category: data.bairro ?? undefined,
  });
  ga("view_item", {
    items: [{ item_id: data.slug, item_name: data.nome, item_category: data.bairro ?? undefined }],
  });
}

export type ContactKind = "whatsapp" | "telefone" | "instagram" | "mapa";

export function contactKind(href: string): ContactKind | null {
  const h = href.toLowerCase();
  if (
    h.startsWith("whatsapp:") ||
    /\/\/(wa\.me|api\.whatsapp\.com|web\.whatsapp\.com|chat\.whatsapp\.com)\b/.test(h)
  )
    return "whatsapp";
  if (h.startsWith("tel:")) return "telefone";
  if (/\/\/(www\.)?instagram\.com\b/.test(h)) return "instagram";
  if (/\/\/(www\.)?google\.[a-z.]+\/maps\b|\/\/maps\.google\.|\/\/maps\.app\.goo\.gl\b/.test(h))
    return "mapa";
  return null;
}

/** Clique em WhatsApp, telefone, Instagram ou mapa. */
export function trackContact(kind: ContactKind) {
  if (kind === "whatsapp" || kind === "telefone")
    fb("track", "Contact", { content_category: kind });
  else fb("trackCustom", kind === "instagram" ? "InstagramClick" : "MapClick");
  ga(`click_${kind}`, { page_path: window.location.pathname });
}

/** Escuta cliques em qualquer link do site (inclusive botões de WhatsApp que forem criados depois). */
export function listenContactClicks() {
  if (typeof document === "undefined") return () => {};
  const onClick = (event: MouseEvent) => {
    const link = (event.target as Element | null)?.closest?.("a[href]");
    if (!link) return;
    const kind = contactKind(link.getAttribute("href") || "");
    if (kind) trackContact(kind);
  };
  document.addEventListener("click", onClick, { capture: true });
  return () => document.removeEventListener("click", onClick, { capture: true });
}

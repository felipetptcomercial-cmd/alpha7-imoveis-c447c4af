import { describe, expect, it } from "vitest";
import { TRACKING } from "@/config/tracking";
import { contactKind, initAnalytics } from "./analytics";

describe("contactKind", () => {
  it("reconhece links de contato", () => {
    expect(contactKind("https://wa.me/5511999999999?text=Oi")).toBe("whatsapp");
    expect(contactKind("https://api.whatsapp.com/send?phone=55")).toBe("whatsapp");
    expect(contactKind("tel:+551151979944")).toBe("telefone");
    expect(contactKind("https://www.instagram.com/alpha7.imoveis")).toBe("instagram");
    expect(contactKind("https://www.google.com/maps/search/?api=1&query=x")).toBe("mapa");
    expect(contactKind("/imoveis")).toBeNull();
  });
});

describe("initAnalytics", () => {
  it("não carrega nada com os IDs vazios", () => {
    expect(TRACKING.metaPixelId).toBe("");
    expect(TRACKING.ga4MeasurementId).toBe("");
    initAnalytics({ metaPixelId: "", ga4MeasurementId: "" });
    expect(window.fbq).toBeUndefined();
    expect(window.gtag).toBeUndefined();
    expect(document.querySelectorAll("script[src]").length).toBe(0);
  });
});

describe("initAnalytics com IDs", () => {
  it("carrega Pixel e GA4 e envia o evento de lead", async () => {
    const { vi } = await import("vitest");
    vi.resetModules();
    const mod = await import("./analytics");
    mod.initAnalytics({ metaPixelId: "123456789012345", ga4MeasurementId: "G-TESTE12345" });
    const srcs = [...document.querySelectorAll("script[src]")].map((s) => s.getAttribute("src"));
    expect(srcs).toContain("https://connect.facebook.net/en_US/fbevents.js");
    expect(srcs).toContain("https://www.googletagmanager.com/gtag/js?id=G-TESTE12345");
    mod.trackLead({ codigo: "A7-TESTE", empreendimento: "Vibra" });
    expect(window.fbq!.queue).toContainEqual([
      "track",
      "Lead",
      { content_name: "Vibra", content_category: "formulario" },
      { eventID: "A7-TESTE" },
    ]);
    const last = Array.from(window.dataLayer!.at(-1) as IArguments);
    expect(last[0]).toBe("event");
    expect(last[1]).toBe("generate_lead");
  });
});

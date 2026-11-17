import { createFileRoute } from "@tanstack/react-router";

const s = (v: unknown, n = 200) => (typeof v === "string" && v.trim() ? v.trim().slice(0, n) : null);
const ALLOWED = new Set(["whatsapp_click"]);

export const Route = createFileRoute("/api/public/track")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        try {
          const text = await request.text();
          if (text.length > 4000) return new Response(null, { status: 413 });
          const b = JSON.parse(text);
          if (!ALLOWED.has(b?.tipo)) return new Response(null, { status: 400 });
          const emp = typeof b.empreendimento_id === "string" && /^[0-9a-f-]{36}$/i.test(b.empreendimento_id) ? b.empreendimento_id : null;
          const event = {
            tipo: "whatsapp_click",
            empreendimento_id: emp,
            utm_source: s(b.utm_source),
            utm_medium: s(b.utm_medium),
            utm_campaign: s(b.utm_campaign),
            landing_path: s(b.landing_path, 500),
          };
          const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
          const { data: saved, error } = await supabaseAdmin.from("eventos").insert(event).select("id,created_at").single();
          if (error) throw error;

          const { enqueueEventDelivery } = await import("@/lib/crm.server");
          await enqueueEventDelivery({
            id: saved.id,
            created_at: saved.created_at,
            ...event,
            fbclid: s(b.fbclid, 500),
            gclid: s(b.gclid, 500),
            referrer: s(b.referrer, 500),
          });
        } catch (e) { console.error("track", e); }
        return new Response(null, { status: 204 });
      },
    },
  },
});

import { createServerFn } from "@tanstack/react-start";
import { normalizePhoneBR } from "./phone";
import { genRefCode } from "./whatsapp";

type O = string | undefined;
export type LeadInput = {
  nome: string; telefone: string; email?: O; empreendimento_id?: string | null | undefined;
  mensagem?: O; optin_marketing?: boolean | undefined; website?: O; started_at: number;
  utm_source?: O; utm_medium?: O; utm_campaign?: O; fbclid?: O; gclid?: O;
  landing_path?: O; referrer?: O;
};

const s = (v: unknown, n = 200) => (typeof v === "string" && v.trim() ? v.trim().slice(0, n) : null);
const UUID = /^[0-9a-f-]{36}$/i;

export const submitLead = createServerFn({ method: "POST" })
  .inputValidator((d: LeadInput) => d)
  .handler(async ({ data }) => {
    // Honeypot e tempo mínimo: finge sucesso para robôs.
    if (data.website || !data.started_at || Date.now() - Number(data.started_at) < 3000) {
      return { ok: true as const, codigo_ref: genRefCode() };
    }
    const nome = s(data.nome, 120);
    const telefone = normalizePhoneBR(String(data.telefone ?? ""));
    const email = s(data.email, 200);
    if (!nome || nome.length < 2) return { ok: false as const, error: "Informe seu nome." };
    if (!telefone) return { ok: false as const, error: "WhatsApp inválido. Use DDD + número." };
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { ok: false as const, error: "E-mail inválido." };
    const empId = data.empreendimento_id && UUID.test(data.empreendimento_id) ? data.empreendimento_id : null;

    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const since = new Date(Date.now() - 24 * 3600 * 1000).toISOString();
    let q = supabaseAdmin.from("leads").select("codigo_ref").eq("telefone", telefone).gte("created_at", since).limit(1);
    q = empId ? q.eq("empreendimento_id", empId) : q.is("empreendimento_id", null);
    const { data: dup } = await q;
    if (dup && dup[0]) return { ok: true as const, codigo_ref: dup[0].codigo_ref, duplicate: true };

    const codigo_ref = genRefCode();
    const lead = {
      nome, telefone, email, empreendimento_id: empId, codigo_ref, mensagem: s(data.mensagem, 1000),
      utm_source: s(data.utm_source), utm_medium: s(data.utm_medium), utm_campaign: s(data.utm_campaign),
      fbclid: s(data.fbclid, 500), gclid: s(data.gclid, 500), landing_path: s(data.landing_path, 500),
      referrer: s(data.referrer, 500), aceite_privacidade: true, optin_marketing: !!data.optin_marketing,
    };
    const { data: saved, error } = await supabaseAdmin.from("leads").insert(lead).select("id,created_at").single();
    if (error) { console.error("lead insert", error); return { ok: false as const, error: "Não conseguimos salvar agora.", codigo_ref }; }

    let empNome: string | null = null;
    if (empId) {
      const { data: e } = await supabaseAdmin.from("empreendimentos").select("nome").eq("id", empId).maybeSingle();
      empNome = e?.nome ?? null;
    }

    // A fila é registrada antes da tentativa de envio. Nenhuma falha do CRM impede o sucesso.
    try {
      const { enqueueLeadDelivery } = await import("@/lib/crm.server");
      await enqueueLeadDelivery({
        id: saved.id,
        created_at: saved.created_at,
        codigo_ref,
        nome,
        telefone,
        email,
        empreendimento_id: empId,
        empreendimento_nome: empNome,
        mensagem: lead.mensagem,
        optin_marketing: lead.optin_marketing,
        utm_source: lead.utm_source,
        utm_medium: lead.utm_medium,
        utm_campaign: lead.utm_campaign,
        fbclid: lead.fbclid,
        gclid: lead.gclid,
        landing_path: lead.landing_path,
        referrer: lead.referrer,
      });
    } catch (crmError) {
      console.error("Integração com CRM indisponível", crmError);
    }

    await notifyOwners({ nome, telefone, empNome, codigo_ref, origem: lead.utm_source ?? lead.landing_path ?? "direto" });
    return { ok: true as const, codigo_ref };
  });

/**
 * Notificação por e-mail para LEAD_NOTIFY_EMAILS.
 * PENDENTE: requer domínio de e-mail verificado no Lovable. Enquanto não houver,
 * apenas registra no log do servidor. O contato já está salvo no banco.
 */
async function notifyOwners(p: { nome: string; telefone: string; empNome: string | null; codigo_ref: string; origem: string }) {
  const to = (process.env["LEAD_NOTIFY_EMAILS"] ?? "").split(",").map((x) => x.trim()).filter(Boolean);
  const link = `https://wa.me/${p.telefone.replace(/\D/g, "")}`;
  console.log("[lead] novo lead", { ...p, link, destinatarios: to.length, email: "pendente: domínio de e-mail não configurado" });
}

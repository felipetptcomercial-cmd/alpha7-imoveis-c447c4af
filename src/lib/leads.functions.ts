import { createServerFn } from "@tanstack/react-start";
import { normalizePhoneBR } from "./phone";
import { genRefCode } from "./reference";

type Optional = string | undefined;
export type LeadInput = {
  nome: string;
  telefone: string;
  email?: Optional;
  empreendimento_id?: string | null | undefined;
  mensagem?: Optional;
  optin_marketing?: boolean | undefined;
  website?: Optional;
  started_at: number;
  utm_source?: Optional;
  utm_medium?: Optional;
  utm_campaign?: Optional;
  fbclid?: Optional;
  gclid?: Optional;
  landing_path?: Optional;
  referrer?: Optional;
};

const clean = (value: unknown, length = 200) => (typeof value === "string" && value.trim() ? value.trim().slice(0, length) : null);
const UUID = /^[0-9a-f-]{36}$/i;

export const submitLead = createServerFn({ method: "POST" })
  .inputValidator((data: LeadInput) => data)
  .handler(async ({ data }) => {
    // Honeypot e tempo mínimo: finge sucesso para robôs.
    if (data.website || !data.started_at || Date.now() - Number(data.started_at) < 3000) {
      return { ok: true as const, codigo_ref: genRefCode() };
    }
    const nome = clean(data.nome, 120);
    const telefone = normalizePhoneBR(String(data.telefone ?? ""));
    const email = clean(data.email, 200);
    if (!nome || nome.length < 2) return { ok: false as const, error: "Informe seu nome." };
    if (!telefone) return { ok: false as const, error: "Telefone inválido. Use DDD + número." };
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { ok: false as const, error: "E-mail inválido." };
    const empId = data.empreendimento_id && UUID.test(data.empreendimento_id) ? data.empreendimento_id : null;

    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const since = new Date(Date.now() - 24 * 3600 * 1000).toISOString();
    let query = supabaseAdmin.from("leads").select("id", { head: true, count: "exact" }).eq("telefone", telefone).gte("created_at", since);
    query = empId ? query.eq("empreendimento_id", empId) : query.is("empreendimento_id", null);
    const { count: duplicateCount } = await query;
    if ((duplicateCount ?? 0) > 0) return { ok: true as const, codigo_ref: genRefCode() };

    const codigo_ref = genRefCode();
    const lead = {
      nome,
      telefone,
      email,
      empreendimento_id: empId,
      codigo_ref,
      mensagem: clean(data.mensagem, 2000),
      utm_source: clean(data.utm_source),
      utm_medium: clean(data.utm_medium),
      utm_campaign: clean(data.utm_campaign),
      fbclid: clean(data.fbclid, 500),
      gclid: clean(data.gclid, 500),
      landing_path: clean(data.landing_path, 500),
      referrer: clean(data.referrer, 500),
      aceite_privacidade: true,
      optin_marketing: !!data.optin_marketing,
    };
    const { data: saved, error } = await supabaseAdmin.from("leads").insert(lead).select("id,created_at").single();
    if (error) {
      console.error("Falha ao salvar contato", error);
      return { ok: false as const, error: "Não conseguimos salvar agora. Tente novamente.", codigo_ref };
    }

    let empNome: string | null = null;
    if (empId) {
      const { data: empreendimento } = await supabaseAdmin.from("empreendimentos").select("nome").eq("id", empId).maybeSingle();
      empNome = empreendimento?.nome ?? null;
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

    await notifyOwners({ codigo_ref, origem: lead.utm_source ?? lead.landing_path ?? "direto" });
    return { ok: true as const, codigo_ref };
  });

/** A notificação por e-mail continua pendente de um domínio verificado. */
async function notifyOwners(params: { codigo_ref: string; origem: string }) {
  const recipients = (process.env["LEAD_NOTIFY_EMAILS"] ?? "").split(",").map((item) => item.trim()).filter(Boolean);
  console.log("[lead] Novo contato salvo", {
    ...params,
    destinatarios: recipients.length,
    email: "pendente: domínio de e-mail não configurado",
  });
}

import type { Json } from "@/integrations/supabase/types";
import { supabaseAdmin } from "@/integrations/supabase/client.server";
import { signCrmPayload } from "./crm-crypto";

type DeliveryRow = {
  id: string;
  lead_id: string | null;
  evento_id: string | null;
  payload: Json;
  tentativas: number;
};

export type LeadDeliveryInput = {
  id: string;
  created_at: string;
  codigo_ref: string;
  nome: string;
  telefone: string;
  email: string | null;
  empreendimento_id: string | null;
  empreendimento_nome: string | null;
  mensagem: string | null;
  optin_marketing: boolean;
  utm_source: string | null;
  utm_medium: string | null;
  utm_campaign: string | null;
  fbclid: string | null;
  gclid: string | null;
  landing_path: string | null;
  referrer: string | null;
};

export type EventDeliveryInput = {
  id: string;
  created_at: string;
  empreendimento_id: string | null;
  utm_source: string | null;
  utm_medium: string | null;
  utm_campaign: string | null;
  fbclid: string | null;
  gclid: string | null;
  landing_path: string | null;
  referrer: string | null;
};

function crmConfig() {
  const url = process.env["CRM_WEBHOOK_URL"]?.trim();
  const secret = process.env["CRM_WEBHOOK_SECRET"]?.trim();
  return url && secret ? { url, secret } : null;
}

export async function enqueueLeadDelivery(lead: LeadDeliveryInput) {
  try {
    const payload = {
      versao: 1,
      tipo: "lead_novo",
      gerado_em: new Date().toISOString(),
      lead,
    } satisfies Record<string, Json>;
    const { data, error } = await supabaseAdmin.from("lead_entregas").insert({
      lead_id: lead.id,
      destino: "crm",
      payload,
    }).select("id").single();
    if (error) throw error;
    await deliverCrm(data.id);
  } catch (error) {
    console.error("Falha ao enfileirar contato para o CRM", error);
  }
}

export async function enqueueEventDelivery(event: EventDeliveryInput) {
  try {
    const payload = {
      versao: 1,
      tipo: "whatsapp_click",
      gerado_em: new Date().toISOString(),
      evento: { ...event, tipo: "whatsapp_click" },
    } satisfies Record<string, Json>;
    const { data, error } = await supabaseAdmin.from("lead_entregas").insert({
      evento_id: event.id,
      destino: "crm",
      payload,
    }).select("id").single();
    if (error) throw error;
    await deliverCrm(data.id);
  } catch (error) {
    console.error("Falha ao enfileirar evento para o CRM", error);
  }
}

export async function deliverCrm(id: string) {
  const config = crmConfig();
  if (!config) return "pendente" as const;

  const { data, error } = await supabaseAdmin.from("lead_entregas").select("id,lead_id,evento_id,payload,tentativas").eq("id", id).single();
  if (error || !data) {
    console.error("Entrega do CRM não encontrada", error);
    return "erro" as const;
  }
  const delivery = data as DeliveryRow;
  const body = JSON.stringify(delivery.payload);

  try {
    const signature = await signCrmPayload(body, config.secret);
    const response = await fetch(config.url, {
      method: "POST",
      headers: { "content-type": "application/json", "X-Alpha7-Signature": signature },
      body,
      redirect: "manual",
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) throw new Error(`CRM respondeu com status ${response.status}`);

    let crmId: string | null = null;
    try {
      const result = await response.json() as { id?: unknown; crm_id?: unknown };
      const value = result.crm_id ?? result.id;
      if (typeof value === "string" || typeof value === "number") crmId = String(value).slice(0, 200);
    } catch {
      // Uma resposta 2xx sem JSON também confirma a entrega.
    }

    const sentAt = new Date().toISOString();
    const { error: updateError } = await supabaseAdmin.from("lead_entregas").update({
      status: "enviado",
      tentativas: delivery.tentativas + 1,
      ultimo_erro: null,
      enviado_em: sentAt,
    }).eq("id", delivery.id);
    if (updateError) throw updateError;

    if (delivery.lead_id) {
      const { error: leadError } = await supabaseAdmin.from("leads").update({
        crm_sincronizado_em: sentAt,
        ...(crmId ? { crm_id: crmId } : {}),
      }).eq("id", delivery.lead_id);
      if (leadError) console.error("Entrega confirmada, mas o contato não foi atualizado", leadError);
    }
    return "enviado" as const;
  } catch (error) {
    const message = error instanceof Error ? error.message.slice(0, 500) : "Falha desconhecida no envio";
    await supabaseAdmin.from("lead_entregas").update({
      status: "erro",
      tentativas: delivery.tentativas + 1,
      ultimo_erro: message,
    }).eq("id", delivery.id);
    console.error("Falha no envio ao CRM", message);
    return "erro" as const;
  }
}

export async function retryCrmDeliveries() {
  if (!crmConfig()) return { processadas: 0, enviadas: 0, erros: 0, pendentes: 0 };
  const { data, error } = await supabaseAdmin.from("lead_entregas").select("id").in("status", ["pendente", "erro"]).order("created_at").limit(25);
  if (error) throw error;
  let enviadas = 0;
  let erros = 0;
  for (const item of data ?? []) {
    const result = await deliverCrm(item.id);
    if (result === "enviado") enviadas += 1;
    if (result === "erro") erros += 1;
  }
  return { processadas: data?.length ?? 0, enviadas, erros, pendentes: 0 };
}

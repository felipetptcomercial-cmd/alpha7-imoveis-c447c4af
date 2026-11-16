import { createServerFn } from "@tanstack/react-start";
import { getRequest } from "@tanstack/react-start/server";
import { createClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";

export type Tipologia = { dorms: number; area_m2: number; descricao?: string };
export type Empreendimento = {
  id: string; slug: string; nome: string; zona: string; bairro: string; cidade: string;
  endereco: string | null; tipologias: Tipologia[]; dorms_min: number | null; dorms_max: number | null;
  vagas: string | null; status_obra: string; previsao_entrega: string | null; programa: string;
  lazer: string[]; texto_legal: string | null; registro_incorporacao: string | null;
  capa_url: string | null; og_image_url: string | null; galeria: string[]; fonte_mes: string | null;
  indisponivel: boolean; ativo: boolean; construtora: { nome: string; slug: string } | null;
};

const COLS =
  "id,slug,nome,zona,bairro,cidade,endereco,tipologias,dorms_min,dorms_max,vagas,status_obra,previsao_entrega,programa,lazer,texto_legal,registro_incorporacao,capa_url,og_image_url,galeria,fonte_mes,indisponivel,ativo,construtora:construtoras(nome,slug)";

function publicClient() {
  const url = process.env["SUPABASE_URL"]!;
  const key = process.env["SUPABASE_PUBLISHABLE_KEY"]!;
  return createClient<Database>(url, key, {
    auth: { persistSession: false },
    global: {
      fetch: (input, init) => {
        const h = new Headers(init?.headers);
        if (key.startsWith("sb_") && h.get("Authorization") === `Bearer ${key}`) h.delete("Authorization");
        h.set("apikey", key);
        return fetch(input, { ...init, headers: h });
      },
    },
  });
}

function origin() {
  const req = getRequest();
  const url = new URL(req.url);
  const sandboxHost = url.hostname === "localhost" ? req.headers.get("x-forwarded-host") : null;
  return sandboxHost ? `https://${sandboxHost}` : url.origin;
}

export const getOrigin = createServerFn({ method: "GET" }).handler(async () => origin());

export const listEmpreendimentos = createServerFn({ method: "GET" }).handler(async () => {
  const { data, error } = await publicClient()
    .from("empreendimentos").select(COLS).eq("ativo", true).eq("indisponivel", false).order("created_at");
  if (error) { console.error(error); return { items: [] as Empreendimento[], origin: origin() }; }
  return { items: data as unknown as Empreendimento[], origin: origin() };
});

export const getEmpreendimento = createServerFn({ method: "GET" })
  .inputValidator((d: { slug: string }) => ({ slug: String(d.slug).slice(0, 200) }))
  .handler(async ({ data }) => {
    const sb = publicClient();
    const { data: item, error } = await sb.from("empreendimentos").select(COLS).eq("slug", data.slug).maybeSingle();
    if (error) console.error(error);
    if (!item) return { item: null, similares: [] as Empreendimento[], origin: origin() };
    const e = item as unknown as Empreendimento;
    const { data: sim } = await sb.from("empreendimentos").select(COLS)
      .eq("zona", e.zona as Database["public"]["Enums"]["zona_sp"]).eq("ativo", true).eq("indisponivel", false).neq("id", e.id).limit(3);
    return { item: e, similares: (sim ?? []) as unknown as Empreendimento[], origin: origin() };
  });

export const listSlugs = createServerFn({ method: "GET" }).handler(async () => {
  const { data } = await publicClient().from("empreendimentos").select("slug,updated_at").eq("ativo", true);
  return data ?? [];
});

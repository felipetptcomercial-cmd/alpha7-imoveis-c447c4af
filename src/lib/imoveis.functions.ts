import { createServerFn } from "@tanstack/react-start";
import { getRequest } from "@tanstack/react-start/server";
import { createClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";
import { SITE } from "@/config/site";

// Área e dormitórios chegam do catálogo como TEXTO (ex.: "33 a 35 m²", "2 dormitórios").
// `plantas`: imagens das plantas (public/imoveis/<slug>/pNN.webp) daquela tipologia, quando houver.
export type Tipologia = { dorms?: string | number | null; area_m2?: string | number | null; descricao?: string; plantas?: string[] | null };
export type Empreendimento = {
  id: string;
  slug: string;
  nome: string;
  tipo: string;
  zona: string;
  bairro: string;
  cidade: string;
  endereco: string | null;
  tipologias: Tipologia[];
  dorms_min: number | null;
  dorms_max: number | null;
  vagas: string | null;
  status_obra: string;
  previsao_entrega: string | null;
  programa: string;
  lazer: string[];
  texto_legal: string | null;
  registro_incorporacao: string | null;
  capa_url: string | null;
  og_image_url: string | null;
  galeria: string[];
  fonte_mes: string | null;
  indisponivel: boolean;
  ativo: boolean;
  construtora: { nome: string; slug: string } | null;
};

export type EmpreendimentoOption = { id: string; nome: string };

const COLS = "id,slug,nome,tipo,zona,bairro,cidade,endereco,tipologias,dorms_min,dorms_max,vagas,status_obra,previsao_entrega,programa,lazer,texto_legal,registro_incorporacao,capa_url,og_image_url,galeria,fonte_mes,indisponivel,ativo,construtora:construtoras(nome,slug)";

function publicClient() {
  const url = process.env["SUPABASE_URL"]!;
  const key = process.env["SUPABASE_PUBLISHABLE_KEY"]!;
  return createClient<Database>(url, key, {
    auth: { persistSession: false },
    global: {
      fetch: (input, init) => {
        const headers = new Headers(init?.headers);
        if (key.startsWith("sb_") && headers.get("Authorization") === `Bearer ${key}`) headers.delete("Authorization");
        headers.set("apikey", key);
        return fetch(input, { ...init, headers });
      },
    },
  });
}

function origin() {
  const request = getRequest();
  const url = new URL(request.url);
  // Em desenvolvimento (localhost) usa o endereço da própria requisição.
  if (url.hostname === "localhost") {
    const sandboxHost = request.headers.get("x-forwarded-host");
    return sandboxHost ? `https://${sandboxHost}` : url.origin;
  }
  // Publicado: canonical, og:url e imagens sempre no domínio oficial,
  // para a cópia em *.lovable.app não competir com o site no Google.
  return SITE.url;
}

export const getOrigin = createServerFn({ method: "GET" }).handler(async () => origin());

export const listEmpreendimentos = createServerFn({ method: "GET" }).handler(async () => {
  const { data, error } = await publicClient()
    .from("empreendimentos").select(COLS).eq("ativo", true).eq("indisponivel", false).order("created_at");
  if (error) {
    console.error(error);
    return { items: [] as Empreendimento[], origin: origin() };
  }
  return { items: data as unknown as Empreendimento[], origin: origin() };
});

export const getEmpreendimento = createServerFn({ method: "GET" })
  .inputValidator((data: { slug: string }) => ({ slug: String(data.slug).slice(0, 200) }))
  .handler(async ({ data }) => {
    const supabase = publicClient();
    const { data: item, error } = await supabase.from("empreendimentos").select(COLS).eq("slug", data.slug).maybeSingle();
    if (error) console.error(error);
    if (!item) return { item: null, similares: [] as Empreendimento[], opcoes: [] as EmpreendimentoOption[], origin: origin() };
    const empreendimento = item as unknown as Empreendimento;
    const [similarResult, optionResult] = await Promise.all([
      supabase.from("empreendimentos").select(COLS)
        .eq("zona", empreendimento.zona as Database["public"]["Enums"]["zona_sp"])
        .eq("ativo", true).eq("indisponivel", false).neq("id", empreendimento.id).limit(3),
      supabase.from("empreendimentos").select("id,nome").eq("ativo", true).order("nome"),
    ]);
    return {
      item: empreendimento,
      similares: (similarResult.data ?? []) as unknown as Empreendimento[],
      opcoes: (optionResult.data ?? []) as EmpreendimentoOption[],
      origin: origin(),
    };
  });

export const listSlugs = createServerFn({ method: "GET" }).handler(async () => {
  const { data } = await publicClient().from("empreendimentos").select("slug,updated_at").eq("ativo", true);
  return data ?? [];
});

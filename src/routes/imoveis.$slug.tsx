import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { useState } from "react";
import { AlertTriangle, MapPin } from "lucide-react";
import { getEmpreendimento } from "@/lib/imoveis.functions";
import { ImovelCard, StatusBadge, dormsLabel, areaLabel } from "@/components/site/ImovelCard";
import { LeadForm } from "@/components/site/LeadForm";
import { WhatsAppLink } from "@/components/site/WhatsAppLink";
import { SITE } from "@/config/site";

const abs = (o: string, u?: string | null) => (!u ? "" : /^https?:\/\//.test(u) ? u : `${o}${u}`);
const fmtDate = (d: string) => new Date(d + "T12:00:00").toLocaleDateString("pt-BR", { month: "long", year: "numeric" });

export const Route = createFileRoute("/imoveis/$slug")({
  loader: async ({ params }) => {
    const r = await getEmpreendimento({ data: { slug: params.slug } });
    if (!r.item) throw notFound();
    return r;
  },
  head: ({ loaderData, params }) => {
    if (!loaderData?.item) return { meta: [{ title: `Empreendimento | ${SITE.name}` }, { name: "robots", content: "noindex" }] };
    const { item: e, origin: o } = loaderData;
    const title = `${e.nome} | ${e.bairro}, ${e.zona} | ${SITE.name}`;
    const desc = `${e.nome} em ${e.bairro} (${e.zona}). ${dormsLabel(e)}${areaLabel(e) ? `, ${areaLabel(e)}` : ""}. ${e.status_obra}. Consulte condições com a Alpha7 pelo WhatsApp.`;
    const url = `${o}/imoveis/${params.slug}`;
    const img = abs(o, e.og_image_url || e.capa_url);
    return {
      meta: [
        { title },
        { name: "description", content: desc },
        { property: "og:title", content: title },
        { property: "og:description", content: desc },
        { property: "og:url", content: url },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
        ...(img ? [{ property: "og:image", content: img }, { name: "twitter:image", content: img }] : []),
        ...(e.indisponivel ? [{ name: "robots", content: "noindex" }] : []),
      ],
      links: [{ rel: "canonical", href: url }],
    };
  },
  component: Detalhe,
  notFoundComponent: () => (
    <div className="mx-auto max-w-xl px-4 py-20 text-center">
      <h1 className="text-3xl font-extrabold">Empreendimento não encontrado</h1>
      <p className="mt-2 text-muted-foreground">Veja outras opções disponíveis.</p>
      <Link to="/imoveis" className="mt-6 inline-block font-semibold text-gold-dark underline">Ver empreendimentos</Link>
    </div>
  ),
});

function Detalhe() {
  const { item, similares } = Route.useLoaderData();
  const [idx, setIdx] = useState(0);
  if (!item) return null;
  const e = item;
  const fotos = [e.capa_url, ...e.galeria].filter((v, i, a): v is string => !!v && a.indexOf(v) === i);
  const emp = { id: e.id, nome: e.nome };
  const mapsUrl = e.endereco ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(e.endereco)}` : null;

  return (
    <div className="pb-24 md:pb-0">
      {e.indisponivel && (
        <div className="bg-accent text-accent-foreground">
          <p className="mx-auto flex max-w-6xl items-center gap-2 px-4 py-3 text-sm font-semibold"><AlertTriangle className="size-4" />Indisponível no momento | veja opções parecidas na região</p>
        </div>
      )}
      <div className="mx-auto max-w-6xl px-4 pt-6">
        <div className="overflow-hidden rounded-2xl bg-muted">
          {fotos[idx] && <img src={fotos[idx]} alt={`${e.nome} | imagem ilustrativa`} width={1200} height={630} className="aspect-[16/9] w-full object-cover md:aspect-[21/9]" />}
        </div>
        {fotos.length > 1 && (
          <div className="mt-3 flex gap-2 overflow-x-auto">
            {fotos.map((f, i) => (
              <button key={f} onClick={() => setIdx(i)} aria-label={`Imagem ${i + 1}`} className={`shrink-0 overflow-hidden rounded-lg border-2 ${i === idx ? "border-accent" : "border-transparent"}`}>
                <img src={f} alt="" loading="lazy" className="h-16 w-28 object-cover" />
              </button>
            ))}
          </div>
        )}
        <p className="mt-2 text-xs text-muted-foreground">Imagens meramente ilustrativas.</p>
      </div>

      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-8 lg:grid-cols-[1fr_380px]">
        <div className="space-y-10">
          <div>
            <div className="flex flex-wrap items-center gap-2"><StatusBadge status={e.status_obra} /><span className="rounded-full bg-secondary px-2.5 py-1 text-xs font-bold text-secondary-foreground">{e.programa}</span></div>
            <h1 className="mt-3 text-3xl font-extrabold md:text-4xl">{e.nome}</h1>
            <p className="mt-1 flex items-center gap-1 text-muted-foreground"><MapPin className="size-4" />{e.bairro} · {e.zona} · {e.cidade}</p>
            {e.construtora && <p className="mt-1 text-sm">Construtora: <strong>{e.construtora.nome}</strong></p>}
            <div className="mt-5 hidden md:block"><WhatsAppLink empreendimento={emp}>Consultar condições no WhatsApp</WhatsAppLink></div>
          </div>

          <section>
            <h2 className="text-2xl font-bold">Ficha técnica</h2>
            <dl className="mt-4 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2">
              <Item k="Zona" v={e.zona} />
              <Item k="Bairro" v={e.bairro} />
              <Item k="Endereço" v={e.endereco ? <>{e.endereco}{mapsUrl && <> · <a href={mapsUrl} target="_blank" rel="noopener" className="font-semibold text-gold-dark underline">Ver no mapa</a></>}</> : "Consulte"} />
              <Item k="Dormitórios" v={dormsLabel(e) || "Consulte"} />
              <Item k="Metragem" v={areaLabel(e) || "Consulte"} />
              <Item k="Vagas" v={e.vagas || "Consulte"} />
              <Item k="Status da obra" v={e.status_obra} />
              <Item k="Previsão de entrega da incorporadora" v={e.previsao_entrega ? fmtDate(e.previsao_entrega) : e.status_obra === "Pronto para morar" ? "Pronto" : "Consulte"} />
            </dl>
          </section>

          {e.tipologias.length > 0 && (
            <section>
              <h2 className="text-2xl font-bold">Plantas e tipologias</h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {e.tipologias.map((t, i) => (
                  <div key={i} className="rounded-2xl border border-border bg-card p-4">
                    <p className="font-display text-2xl font-extrabold text-primary">{t.area_m2} m²</p>
                    <p className="font-semibold">{t.dorms} dorm{t.dorms === 1 ? "" : "s"}</p>
                    {t.descricao && <p className="text-sm text-muted-foreground">{t.descricao}</p>}
                  </div>
                ))}
              </div>
            </section>
          )}

          {e.lazer.length > 0 && (
            <section>
              <h2 className="text-2xl font-bold">Lazer</h2>
              <ul className="mt-4 flex flex-wrap gap-2">{e.lazer.map((l) => <li key={l} className="rounded-full bg-secondary px-3 py-1.5 text-sm font-medium text-secondary-foreground">{l}</li>)}</ul>
            </section>
          )}

          {e.indisponivel && similares.length > 0 && (
            <section>
              <h2 className="text-2xl font-bold">Opções parecidas na {e.zona}</h2>
              <div className="mt-4 grid gap-6 sm:grid-cols-2">{similares.map((s) => <ImovelCard key={s.id} e={s} />)}</div>
            </section>
          )}

          <section className="space-y-2 rounded-2xl bg-muted p-5 text-xs text-muted-foreground">
            {e.texto_legal && <p>{e.texto_legal}</p>}
            {e.registro_incorporacao && <p>Registro de incorporação: {e.registro_incorporacao}</p>}
            <p>Fonte das informações: {e.fonte_mes ?? "não informada"}. Dados sujeitos a disponibilidade.</p>
          </section>
        </div>

        <aside className="lg:sticky lg:top-24 lg:self-start">
          <LeadForm empreendimento={emp} />
        </aside>
      </div>

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 p-3 backdrop-blur md:hidden">
        <WhatsAppLink empreendimento={emp} className="w-full">Consultar condições no WhatsApp</WhatsAppLink>
      </div>
    </div>
  );
}

function Item({ k, v }: { k: string; v: React.ReactNode }) {
  return (
    <div className="bg-card p-4">
      <dt className="text-xs font-bold uppercase tracking-wide text-muted-foreground">{k}</dt>
      <dd className="mt-1 font-medium">{v}</dd>
    </div>
  );
}

import { createFileRoute, notFound, Link, useRouter } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { trackViewEmpreendimento } from "@/lib/analytics";
import { AlertTriangle, ArrowLeft, Expand, MapPin } from "lucide-react";
import { areaText, dormsText } from "@/lib/area";
import { loadPublicEmpreendimento } from "@/lib/public-loaders";
import { ImovelCard, StatusBadge, dormsLabel, areaLabel } from "@/components/site/ImovelCard";
import { LeadForm } from "@/components/site/LeadForm";
import { PhotoLightbox } from "@/components/site/PhotoLightbox";
import { SITE } from "@/config/site";
import { empreendimentoLd } from "@/lib/structured-data";
import { textoEmpreendimento } from "@/content/empreendimentos-textos";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const absolute = (origin: string, url?: string | null) => (!url ? "" : /^https?:\/\//.test(url) ? url : `${origin}${url}`);
const formatDate = (date: string) => new Date(date + "T12:00:00").toLocaleDateString("pt-BR", { month: "long", year: "numeric" });

export const Route = createFileRoute("/imoveis/$slug")({
  loader: async ({ params }) => {
    const result = await loadPublicEmpreendimento(params.slug);
    if (!result.loadError && !result.item) throw notFound();
    return result;
  },
  head: ({ loaderData, params }) => {
    if (!loaderData?.item) return { meta: [{ title: `Empreendimento | ${SITE.name}` }, { name: "robots", content: "noindex" }] };
    const { item, origin } = loaderData;
    const title = `${item.nome} | ${item.bairro}, São Paulo | ${SITE.name}`;
    const description = `${item.nome} em ${item.bairro}. ${dormsLabel(item)}${areaLabel(item) ? `, ${areaLabel(item)}` : ""}. ${item.status_obra}. Solicite atendimento à Alpha7 para conhecer as condições.`;
    const url = `${origin}/imoveis/${params.slug}`;
    const image = absolute(origin, item.og_image_url || item.capa_url);
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:url", content: url },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
        ...(image ? [{ property: "og:image", content: image }, { name: "twitter:image", content: image }] : []),
        ...(item.indisponivel ? [{ name: "robots", content: "noindex" }] : [{ "script:ld+json": empreendimentoLd(item, textoEmpreendimento(item.slug)?.[0] ?? description) }]),
      ],
      links: [{ rel: "canonical", href: url }],
    };
  },
  component: Detalhe,
  notFoundComponent: () => (
    <div className="site-container py-20">
      <h1 className="text-3xl font-bold">Empreendimento não encontrado</h1>
      <p className="mt-2 text-muted-foreground">Veja outras opções disponíveis.</p>
      <Link to="/imoveis" className="mt-6 inline-block font-semibold text-gold-dark underline">Ver empreendimentos</Link>
    </div>
  ),
});

function Detalhe() {
  const { item, similares, opcoes, loadError } = Route.useLoaderData();
  const [index, setIndex] = useState(0);
  const [fullscreen, setFullscreen] = useState(false);
  const [plantas, setPlantas] = useState<string[]>([]);
  const [plantaIndex, setPlantaIndex] = useState(0);
  const [plantaOpen, setPlantaOpen] = useState(false);
  useEffect(() => {
    if (item) trackViewEmpreendimento({ id: item.id, slug: item.slug, nome: item.nome, bairro: item.bairro });
  }, [item?.id]); // eslint-disable-line react-hooks/exhaustive-deps
  if (loadError) return <DetailLoadError />;
  if (!item) return null;
  const photos = [item.capa_url, ...item.galeria].filter((value, position, all): value is string => !!value && all.indexOf(value) === position);
  const current = { id: item.id, nome: item.nome };
  const texto = textoEmpreendimento(item.slug);
  const displayAddress = item.endereco?.replaceAll(" - ", ", ") ?? null;
  const mapsUrl = item.endereco ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(item.endereco)}` : null;

  return (
    <div className="pb-24 md:pb-0">
      {item.indisponivel && (
        <div className="border-b border-gold/30 bg-secondary text-secondary-foreground">
          <p className="site-container flex items-center gap-2 py-3 text-sm font-semibold"><AlertTriangle className="size-4 text-gold-dark" />Indisponível no momento | veja outras opções para comparar</p>
        </div>
      )}
      <div className="site-container pt-6 md:pt-8">
        <Link to="/imoveis" className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-gold-dark"><ArrowLeft className="size-4" />Voltar aos empreendimentos</Link>
        <div className="relative overflow-hidden rounded-xl bg-muted">
          {photos[index] && (
            <button type="button" onClick={() => setFullscreen(true)} aria-label="Ver imagem em tela cheia" className="group block w-full cursor-zoom-in">
              <img src={photos[index]} alt={`${item.nome} | imagem ilustrativa`} width={1200} height={630} className="aspect-[16/9] w-full object-cover md:aspect-[21/9]" />
              <span className="absolute bottom-3 right-3 inline-flex items-center gap-2 rounded-full bg-black/60 px-3 py-1.5 text-xs font-semibold text-white transition group-hover:bg-black/80"><Expand className="size-4" />Tela cheia</span>
            </button>
          )}
        </div>
        <PhotoLightbox photos={photos} index={index} open={fullscreen} title={item.nome} onOpenChange={setFullscreen} onIndexChange={setIndex} />
        {photos.length > 1 && (
          <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
            {photos.map((photo, photoIndex) => (
              <button key={photo} onClick={() => setIndex(photoIndex)} aria-label={`Imagem ${photoIndex + 1}`} className={`shrink-0 overflow-hidden rounded-md border-2 ${photoIndex === index ? "border-gold-dark" : "border-transparent"}`}>
                <img src={photo} alt="" loading="lazy" className="h-16 w-28 object-cover" />
              </button>
            ))}
          </div>
        )}
        <p className="mt-2 text-xs text-muted-foreground">Imagens meramente ilustrativas.</p>
      </div>

      <div className="site-container grid gap-12 py-10 md:py-14 lg:grid-cols-12">
        <div className="space-y-12 lg:col-span-7">
          <div>
            <div className="flex flex-wrap items-center gap-2"><StatusBadge status={item.status_obra} /><span className="rounded-full bg-secondary px-2.5 py-1 text-xs font-bold text-secondary-foreground">{item.programa}</span></div>
            <h1 className="mt-5 text-4xl font-bold leading-tight md:text-5xl">{item.nome}</h1>
            <p className="mt-3 flex items-center gap-2 text-muted-foreground"><MapPin className="size-4 text-gold-dark" />{item.bairro} | {item.cidade}</p>
            {item.construtora && <p className="mt-2 text-sm">Construtora: <strong>{item.construtora.nome}</strong></p>}
            <a href="#atendimento" className={cn(buttonVariants({ size: "xl" }), "mt-6 hidden md:inline-flex")}>Quero atendimento</a>
          </div>

          <section>
            <h2 className="text-2xl font-bold">Ficha técnica</h2>
            <dl className="mt-5 grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2">
              <Item label="Bairro" value={item.bairro} />
              <Item label="Cidade" value={item.cidade} />
              <Item label="Endereço" value={displayAddress ? <>{displayAddress}{mapsUrl && <> | <a href={mapsUrl} target="_blank" rel="noopener" className="font-semibold text-gold-dark underline">Ver no mapa</a></>}</> : "Consulte"} />
              <Item label="Dormitórios" value={dormsLabel(item) || "Consulte"} />
              <Item label="Metragem" value={areaLabel(item) || "Consulte"} />
              <Item label="Vagas" value={item.vagas || "Consulte"} />
              <Item label="Status da obra" value={item.status_obra} />
              <Item label="Previsão de entrega da incorporadora" value={item.previsao_entrega ? formatDate(item.previsao_entrega) : item.status_obra === "Pronto para morar" ? "Pronto" : "Consulte"} />
            </dl>
          </section>

          {texto && (
            <section>
              <h2 className="text-2xl font-bold">Sobre o {item.nome}</h2>
              <div className="mt-4 max-w-3xl space-y-4 leading-7 text-muted-foreground">
                {texto.map((paragrafo) => <p key={paragrafo}>{paragrafo}</p>)}
              </div>
            </section>
          )}

          {(item.tipologias ?? []).length > 0 && (
            <section>
              <h2 className="text-2xl font-bold">Plantas e tipologias</h2>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {(item.tipologias ?? []).map((tipologia, tipologiaIndex) => {
                  const plantasTipologia = (tipologia.plantas ?? []).filter(Boolean);
                  return (
                    <div key={tipologiaIndex} className={cn("border-t border-gold/60 bg-card p-5", plantasTipologia.length > 0 && "sm:col-span-2")}>
                      {areaText(tipologia.area_m2) && <p className="font-display text-2xl font-bold text-gold-dark">{areaText(tipologia.area_m2)}</p>}
                      {dormsText(tipologia.dorms) && <p className="mt-1 font-semibold">{dormsText(tipologia.dorms)}</p>}
                      {tipologia.descricao && <p className="mt-2 text-sm leading-6 text-muted-foreground">{tipologia.descricao}</p>}
                      {plantasTipologia.length > 0 && (
                        <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
                          {plantasTipologia.map((planta, plantaPosicao) => (
                            <li key={planta}>
                              <button
                                type="button"
                                onClick={() => { setPlantas(plantasTipologia); setPlantaIndex(plantaPosicao); setPlantaOpen(true); }}
                                aria-label={`Ver planta ${plantaPosicao + 1} em tela cheia`}
                                className="group relative block w-full cursor-zoom-in overflow-hidden rounded-md border border-border bg-white transition hover:border-gold-dark"
                              >
                                <img src={planta} alt={`Planta ${plantaPosicao + 1} | ${item.nome}`} loading="lazy" className="aspect-[4/3] w-full object-contain p-1" />
                                <span className="absolute bottom-1.5 right-1.5 inline-flex items-center rounded-full bg-black/60 p-1.5 text-white transition group-hover:bg-black/80"><Expand className="size-3.5" /></span>
                              </button>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  );
                })}
              </div>
              {(item.tipologias ?? []).some((tipologia) => (tipologia.plantas ?? []).length > 0) && (
                <p className="mt-2 text-xs text-muted-foreground">Plantas ilustrativas. Toque na planta para ver em tela cheia.</p>
              )}
              <PhotoLightbox photos={plantas} index={plantaIndex} open={plantaOpen} title={`${item.nome} | plantas`} onOpenChange={setPlantaOpen} onIndexChange={setPlantaIndex} />
            </section>
          )}

          {item.lazer.length > 0 && (
            <section>
              <h2 className="text-2xl font-bold">Lazer</h2>
              <ul className="mt-5 flex flex-wrap gap-2">{item.lazer.map((itemLazer) => <li key={itemLazer} className="rounded-full bg-secondary px-3 py-1.5 text-sm font-medium text-secondary-foreground">{itemLazer}</li>)}</ul>
            </section>
          )}

          {item.indisponivel && similares.length > 0 && (
            <section>
              <h2 className="text-2xl font-bold">Outras opções para comparar</h2>
              <div className="mt-5 grid items-stretch gap-6 sm:grid-cols-2">{similares.map((similar) => <ImovelCard key={similar.id} e={similar} />)}</div>
            </section>
          )}

          <section className="space-y-2 rounded-xl bg-muted p-5 text-xs leading-6 text-muted-foreground">
            {item.texto_legal && <p>{item.texto_legal}</p>}
            {item.registro_incorporacao && <p>Registro de incorporação: {item.registro_incorporacao}</p>}
            <p>Fonte das informações: {item.fonte_mes ?? "não informada"}. Dados sujeitos a disponibilidade.</p>
          </section>
        </div>

        <aside id="atendimento" className="scroll-mt-28 lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <LeadForm empreendimento={current} empreendimentos={opcoes} title="Consultar este empreendimento" subtitle="Deixe seus dados e um consultor vai retornar com informações e condições." />
          </div>
        </aside>
      </div>

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 p-3 backdrop-blur md:hidden">
        <a href="#atendimento" className={cn(buttonVariants({ size: "lg" }), "w-full")}>Quero atendimento</a>
      </div>
    </div>
  );
}

function DetailLoadError() {
  const router = useRouter();
  return (
    <section className="site-container py-16 md:py-24">
      <p className="text-[0.7rem] font-bold uppercase tracking-[0.18em] text-gold-dark">Catálogo Alpha7</p>
      <div className="gold-rule mt-4" />
      <h1 className="mt-6 max-w-2xl text-4xl font-bold">Não foi possível carregar este empreendimento</h1>
      <p className="mt-4 max-w-xl leading-7 text-muted-foreground">Houve uma falha temporária de conexão. Tente novamente ou volte à lista para continuar navegando.</p>
      <div className="mt-7 flex flex-wrap gap-3">
        <button type="button" onClick={() => { void router.invalidate(); }} className={cn(buttonVariants({ size: "lg" }))}>Tentar novamente</button>
        <Link to="/imoveis" className={cn(buttonVariants({ variant: "outline", size: "lg" }))}>Ver empreendimentos</Link>
      </div>
    </section>
  );
}

function Item({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="bg-card p-4">
      <dt className="text-[0.7rem] font-bold uppercase tracking-[0.1em] text-muted-foreground">{label}</dt>
      <dd className="mt-1 font-medium leading-6">{value}</dd>
    </div>
  );
}

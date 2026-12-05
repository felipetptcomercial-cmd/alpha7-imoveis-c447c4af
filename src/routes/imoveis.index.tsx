import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowRight, FilterX } from "lucide-react";
import { loadPublicCatalog } from "@/lib/public-loaders";
import { ImovelCard } from "@/components/site/ImovelCard";
import { EmpreendimentoFilters } from "@/components/site/EmpreendimentoFilters";
import { CatalogLoadNotice } from "@/components/site/CatalogLoadNotice";
import { DORMS, STATUS_OBRA, TIPOS, ZONAS, filterEmpreendimentos, type CatalogFilters, type Dorm, type StatusObra, type Tipo, type Zona } from "@/lib/catalog-filters";
import { SectionHeading } from "@/components/site/Content";
import { SITE } from "@/config/site";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";

type ImoveisSearch = CatalogFilters;

export const Route = createFileRoute("/imoveis/")({
  validateSearch: (input): ImoveisSearch => {
    const result: ImoveisSearch = {};
    if (TIPOS.includes(input["tipo"] as Tipo)) result.tipo = input["tipo"] as Tipo;
    if (ZONAS.includes(input["zona"] as Zona)) result.zona = input["zona"] as Zona;
    if (DORMS.includes(input["dorms"] as Dorm)) result.dorms = input["dorms"] as Dorm;
    if (STATUS_OBRA.includes(input["status"] as StatusObra)) result.status = input["status"] as StatusObra;
    return result;
  },
  loader: () => loadPublicCatalog(),
  head: ({ loaderData }) => {
    const origin = loaderData?.origin ?? "";
    const title = `Imóveis novos e usados em São Paulo | ${SITE.name}`;
    const description = "Compare imóveis novos e usados por região, dormitórios e estágio da obra. Receba orientação Alpha7 sobre Minha Casa Minha Vida.";
    const image = `${origin}/images/alpha7-share.jpg`;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:url", content: `${origin}/imoveis` },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
        ...(origin ? [{ property: "og:image", content: image }, { name: "twitter:image", content: image }] : []),
      ],
      links: [{ rel: "canonical", href: `${origin}/imoveis` }],
    };
  },
  component: ImoveisPage,
});

function ImoveisPage() {
  const { items, loadError } = Route.useLoaderData();
  const search = Route.useSearch();
  const navigate = useNavigate();
  const filtered = filterEmpreendimentos(items, search);
  const hasFilters = Boolean(search.tipo || search.zona || search.dorms || search.status);

  return (
    <>
      <section className="border-b border-border bg-card">
        <div className="site-container py-14 md:py-20">
          <p className="text-[0.7rem] font-bold uppercase tracking-[0.2em] text-gold-dark">Catálogo Alpha7</p>
          <div className="gold-rule mt-4" />
          <h1 className="mt-5 max-w-3xl text-4xl font-bold leading-tight md:text-5xl">Imóveis em São Paulo</h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-muted-foreground">Compare tipo de imóvel, região, dormitórios e estágio da obra. Quando encontrar uma opção interessante, peça atendimento para conhecer as condições.</p>
        </div>
      </section>

      <section className="site-container py-14 md:py-20">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7"><SectionHeading eyebrow="Refine sua busca" title="O que combina com o seu plano?" /></div>
          <div className="lg:col-span-5 lg:justify-self-end">
            {hasFilters && <Link to="/imoveis" className="inline-flex items-center gap-1.5 text-sm font-semibold text-gold-dark hover:underline"><FilterX className="size-4" />Limpar filtros</Link>}
          </div>
        </div>
        {loadError && <div className="mt-8"><CatalogLoadNotice /></div>}
        <div className="mt-8">
          <EmpreendimentoFilters filters={search} onChange={(filters) => navigate({ to: "/imoveis", search: filters })} />
        </div>

        <div className="mt-12 flex items-end justify-between gap-4">
          <div><p className="text-sm font-semibold text-gold-dark">{filtered.length} {filtered.length === 1 ? "empreendimento" : "empreendimentos"}</p><h2 className="mt-1 text-2xl font-bold">Opções para comparar</h2></div>
        </div>
        <div className="mt-7 grid items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((empreendimento) => <ImovelCard key={empreendimento.id} e={empreendimento} />)}
        </div>
        {!loadError && !filtered.length && (
          <div className="mt-8 rounded-xl border border-border bg-card p-8">
            <h3 className="text-xl font-bold">Nenhuma opção com esses filtros</h3>
            <p className="mt-2 text-muted-foreground">Conte o que você procura para receber outras alternativas no atendimento.</p>
            <Link to="/contato" className={cn(buttonVariants({ size: "lg" }), "mt-5")}>Quero atendimento<ArrowRight /></Link>
          </div>
        )}
      </section>

      <section className="border-t border-border bg-card">
        <div className="site-container flex flex-col gap-6 py-12 md:flex-row md:items-center md:justify-between">
          <div><h2 className="text-2xl font-bold">Quer entender o Minha Casa Minha Vida?</h2><p className="mt-2 text-muted-foreground">Veja faixas de renda, documentos e as etapas do financiamento.</p></div>
          <Link to="/minha-casa-minha-vida" className="inline-flex items-center gap-2 font-bold text-gold-dark hover:underline">Conhecer o programa<ArrowRight className="size-4" /></Link>
        </div>
      </section>
    </>
  );
}

import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowRight, FilterX } from "lucide-react";
import { listEmpreendimentos, type Empreendimento } from "@/lib/imoveis.functions";
import { ImovelCard } from "@/components/site/ImovelCard";
import { DORMS, SectionHeading, STATUS_OBRA } from "@/components/site/Content";
import { SITE } from "@/config/site";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";

type Dorm = (typeof DORMS)[number];
type Status = (typeof STATUS_OBRA)[number];
type ImoveisSearch = { dorms?: Dorm; status?: Status };

export const Route = createFileRoute("/imoveis/")({
  validateSearch: (input): ImoveisSearch => {
    const result: ImoveisSearch = {};
    if (DORMS.includes(input["dorms"] as Dorm)) result.dorms = input["dorms"] as Dorm;
    if (STATUS_OBRA.includes(input["status"] as Status)) result.status = input["status"] as Status;
    return result;
  },
  loader: () => listEmpreendimentos(),
  head: ({ loaderData }) => {
    const origin = loaderData?.origin ?? "";
    const title = `Apartamentos novos em São Paulo | ${SITE.name}`;
    const description = "Compare apartamentos novos por dormitórios e estágio da obra. Receba orientação Alpha7 sobre Minha Casa Minha Vida.";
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

function matchDorms(empreendimento: Empreendimento, dorm: string) {
  const min = empreendimento.dorms_min ?? 0;
  const max = empreendimento.dorms_max ?? min;
  if (dorm === "3+") return max >= 3;
  const value = Number(dorm);
  return value >= min && value <= max;
}

function ImoveisPage() {
  const { items } = Route.useLoaderData();
  const search = Route.useSearch();
  const navigate = useNavigate();
  const filtered = items.filter((empreendimento) =>
    (!search.dorms || matchDorms(empreendimento, search.dorms)) &&
    (!search.status || empreendimento.status_obra === search.status));
  const hasFilters = Boolean(search.dorms || search.status);

  function update(key: keyof ImoveisSearch, value: string) {
    navigate({
      to: "/imoveis",
      search: (previous: ImoveisSearch) => ({ ...previous, [key]: previous[key] === value ? undefined : value }),
    });
  }

  return (
    <>
      <section className="border-b border-border bg-card">
        <div className="site-container py-14 md:py-20">
          <p className="text-[0.7rem] font-bold uppercase tracking-[0.2em] text-gold-dark">Catálogo Alpha7</p>
          <div className="gold-rule mt-4" />
          <h1 className="mt-5 max-w-3xl text-4xl font-bold leading-tight md:text-5xl">Apartamentos novos em São Paulo</h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-muted-foreground">Compare dormitórios e estágio da obra. Quando encontrar uma opção interessante, peça atendimento para conhecer as condições.</p>
        </div>
      </section>

      <section className="site-container py-14 md:py-20">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7"><SectionHeading eyebrow="Refine sua busca" title="O que combina com o seu plano?" /></div>
          <div className="lg:col-span-5 lg:justify-self-end">
            {hasFilters && <Link to="/imoveis" className="inline-flex items-center gap-1.5 text-sm font-semibold text-gold-dark hover:underline"><FilterX className="size-4" />Limpar filtros</Link>}
          </div>
        </div>
        <div className="mt-8 space-y-5 border-y border-border py-6">
          <FilterRow label="Dormitórios" options={DORMS} current={search.dorms} onSelect={(value) => update("dorms", value)} />
          <FilterRow label="Obra" options={STATUS_OBRA} current={search.status} onSelect={(value) => update("status", value)} />
        </div>

        <div className="mt-12 flex items-end justify-between gap-4">
          <div><p className="text-sm font-semibold text-gold-dark">{filtered.length} {filtered.length === 1 ? "empreendimento" : "empreendimentos"}</p><h2 className="mt-1 text-2xl font-bold">Opções para comparar</h2></div>
        </div>
        <div className="mt-7 grid items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((empreendimento) => <ImovelCard key={empreendimento.id} e={empreendimento} />)}
        </div>
        {!filtered.length && (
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

function FilterRow({ label, options, current, onSelect }: { label: string; options: readonly string[]; current?: string | undefined; onSelect: (value: string) => void }) {
  return (
    <div className="flex flex-col gap-3 md:flex-row md:items-center">
      <span className="w-28 shrink-0 text-xs font-bold uppercase tracking-[0.12em] text-muted-foreground">{label}</span>
      <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 md:flex-wrap">
        {options.map((option) => (
          <button key={option} type="button" aria-pressed={current === option} onClick={() => onSelect(option)} className={cn("shrink-0 rounded-full border px-4 py-2 text-sm font-semibold transition-colors", current === option ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card hover:border-gold-dark")}>
            {option}{label === "Dormitórios" ? ` dorm${option === "1" ? "" : "s"}` : ""}
          </button>
        ))}
      </div>
    </div>
  );
}

import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowRight, FilterX } from "lucide-react";
import { listEmpreendimentos, type Empreendimento } from "@/lib/imoveis.functions";
import { ImovelCard } from "@/components/site/ImovelCard";
import { DORMS, RegionLinks, SectionHeading, STATUS_OBRA, ZONAS } from "@/components/site/Content";
import { WhatsAppLink } from "@/components/site/WhatsAppLink";
import { SITE } from "@/config/site";
import { cn } from "@/lib/utils";

type Zona = (typeof ZONAS)[number];
type Dorm = (typeof DORMS)[number];
type Status = (typeof STATUS_OBRA)[number];
type ImoveisSearch = { zona?: Zona; dorms?: Dorm; status?: Status };

export const Route = createFileRoute("/imoveis/")({
  validateSearch: (input): ImoveisSearch => {
    const result: ImoveisSearch = {};
    if (ZONAS.includes(input["zona"] as Zona)) result.zona = input["zona"] as Zona;
    if (DORMS.includes(input["dorms"] as Dorm)) result.dorms = input["dorms"] as Dorm;
    if (STATUS_OBRA.includes(input["status"] as Status)) result.status = input["status"] as Status;
    return result;
  },
  loader: () => listEmpreendimentos(),
  head: ({ loaderData }) => {
    const o = loaderData?.origin ?? "";
    const title = `Apartamentos novos em São Paulo | ${SITE.name}`;
    const description = "Compare apartamentos novos por região, dormitórios e estágio da obra. Atendimento Alpha7 sobre Minha Casa Minha Vida.";
    const img = `${o}/images/alpha7-share.jpg`;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:url", content: `${o}/imoveis` },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
        ...(o ? [{ property: "og:image", content: img }, { name: "twitter:image", content: img }] : []),
      ],
      links: [{ rel: "canonical", href: `${o}/imoveis` }],
    };
  },
  component: ImoveisPage,
});

function matchDorms(e: Empreendimento, d: string) {
  const min = e.dorms_min ?? 0;
  const max = e.dorms_max ?? min;
  if (d === "3+") return max >= 3;
  const n = Number(d);
  return n >= min && n <= max;
}

function ImoveisPage() {
  const { items } = Route.useLoaderData();
  const search = Route.useSearch();
  const navigate = useNavigate();
  const filtered = items.filter((e) =>
    (!search.zona || e.zona === search.zona) &&
    (!search.dorms || matchDorms(e, search.dorms)) &&
    (!search.status || e.status_obra === search.status));
  const hasFilters = Boolean(search.zona || search.dorms || search.status);

  function update(key: keyof ImoveisSearch, value: string) {
    navigate({
      to: "/imoveis",
      search: (prev: ImoveisSearch) => ({ ...prev, [key]: prev[key] === value ? undefined : value }),
    });
  }

  return (
    <>
      <section className="bg-graphite text-primary-foreground">
        <div className="mx-auto max-w-7xl px-4 py-14 md:py-18">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-gold-light">Catálogo Alpha7</p>
          <div className="gold-rule mt-4" />
          <h1 className="mt-5 max-w-3xl text-4xl font-extrabold md:text-5xl">Apartamentos novos em São Paulo</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-primary-foreground/70">Filtre por região, dormitórios e estágio da obra. Depois, fale com um consultor para conhecer as condições.</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 md:py-16">
        <SectionHeading eyebrow="Escolha por região" title="Onde você quer morar?" />
        <RegionLinks className="mt-6" />

        <div className="mt-10 rounded-xl border border-border bg-card p-5 md:p-6">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-lg font-bold">Refine sua busca</h2>
            {hasFilters && <Link to="/imoveis" className="inline-flex items-center gap-1.5 text-sm font-semibold text-gold-dark hover:underline"><FilterX className="size-4" />Limpar filtros</Link>}
          </div>
          <div className="mt-5 space-y-4">
            <FilterRow label="Região" options={ZONAS} current={search.zona} onSelect={(v) => update("zona", v)} />
            <FilterRow label="Dorms" options={DORMS} current={search.dorms} onSelect={(v) => update("dorms", v)} />
            <FilterRow label="Obra" options={STATUS_OBRA} current={search.status} onSelect={(v) => update("status", v)} />
          </div>
        </div>

        <div className="mt-10 flex items-end justify-between gap-4">
          <div><p className="text-sm font-semibold text-gold-dark">{filtered.length} {filtered.length === 1 ? "empreendimento" : "empreendimentos"}</p><h2 className="mt-1 text-2xl font-extrabold">Opções para comparar</h2></div>
        </div>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((e) => <ImovelCard key={e.id} e={e} />)}
        </div>
        {!filtered.length && (
          <div className="mt-8 rounded-xl border border-border bg-card p-8 text-center">
            <h3 className="text-xl font-bold">Nenhuma opção com esses filtros</h3>
            <p className="mt-2 text-muted-foreground">Temos outras alternativas para apresentar no atendimento.</p>
            <WhatsAppLink className="mt-5">Consultar outras opções</WhatsAppLink>
          </div>
        )}
      </section>

      <section className="border-t border-border bg-card">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-12 md:flex-row md:items-center md:justify-between">
          <div><h2 className="text-2xl font-extrabold">Quer entender o Minha Casa Minha Vida?</h2><p className="mt-2 text-muted-foreground">Veja faixas de renda, documentos e as etapas do financiamento.</p></div>
          <Link to="/minha-casa-minha-vida" className="inline-flex items-center gap-2 font-bold text-gold-dark hover:underline">Conhecer o programa<ArrowRight className="size-4" /></Link>
        </div>
      </section>
    </>
  );
}

function FilterRow({ label, options, current, onSelect }: { label: string; options: readonly string[]; current?: string | undefined; onSelect: (value: string) => void }) {
  return (
    <div className="flex flex-col gap-2 md:flex-row md:items-center">
      <span className="w-20 shrink-0 text-xs font-bold uppercase tracking-wide text-muted-foreground">{label}</span>
      <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 md:flex-wrap">
        {options.map((option) => (
          <button key={option} type="button" aria-pressed={current === option} onClick={() => onSelect(option)} className={cn("shrink-0 rounded-full border px-3.5 py-2 text-sm font-semibold transition-colors", current === option ? "border-primary bg-primary text-primary-foreground" : "border-border bg-background hover:border-primary")}>
            {option}{label === "Dorms" ? ` dorm${option === "1" ? "" : "s"}` : ""}
          </button>
        ))}
      </div>
    </div>
  );
}

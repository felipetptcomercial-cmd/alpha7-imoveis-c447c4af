import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { BadgeCheck, Handshake, Scale, ShieldCheck, Home, PiggyBank, Landmark } from "lucide-react";
import { listEmpreendimentos, type Empreendimento } from "@/lib/imoveis.functions";
import { ImovelCard } from "@/components/site/ImovelCard";
import { LeadForm } from "@/components/site/LeadForm";
import { WhatsAppLink } from "@/components/site/WhatsAppLink";
import { SITE } from "@/config/site";
import { cn } from "@/lib/utils";

const ZONAS = ["Zona Leste", "Zona Oeste", "Zona Sul", "Zona Norte", "Centro", "Grande SP"];
const DORMS = ["1", "2", "3+"];
const RENDAS = ["até R$ 3.200", "R$ 3.200 a 5.000", "R$ 5.000 a 9.600", "acima de R$ 9.600", "prefiro não informar"];
const STATUS = ["Lançamento", "Em obras", "Pronto para morar"];

export const Route = createFileRoute("/")({
  loader: () => listEmpreendimentos(),
  head: ({ loaderData }) => {
    const o = loaderData?.origin ?? "";
    const title = `${SITE.name} — Apartamentos novos em SP e Minha Casa Minha Vida`;
    const img = `${o}/images/demo-1.jpg`;
    return {
      meta: [
        { title },
        { name: "description", content: SITE.description },
        { property: "og:title", content: title },
        { property: "og:description", content: SITE.description },
        { property: "og:url", content: `${o}/` },
        { property: "og:type", content: "website" },
        ...(o ? [{ property: "og:image", content: img }, { name: "twitter:image", content: img }] : []),
      ],
      links: [{ rel: "canonical", href: `${o}/` }],
    };
  },
  component: Index,
});

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button type="button" onClick={onClick} aria-pressed={active}
      className={cn("shrink-0 rounded-full border px-3.5 py-2 text-sm font-medium transition-colors",
        active ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card hover:border-primary/50")}>
      {children}
    </button>
  );
}

function matchDorms(e: Empreendimento, d: string) {
  const min = e.dorms_min ?? 0, max = e.dorms_max ?? min;
  if (d === "3+") return max >= 3;
  const n = Number(d);
  return n >= min && n <= max;
}

function Index() {
  const { items } = Route.useLoaderData();
  const [qZona, setQZona] = useState<string | null>(null);
  const [qDorms, setQDorms] = useState<string | null>(null);
  const [qRenda, setQRenda] = useState<string | null>(null);

  const [fZona, setFZona] = useState<string | null>(null);
  const [fDorms, setFDorms] = useState<string | null>(null);
  const [fStatus, setFStatus] = useState<string | null>(null);
  const [fConst, setFConst] = useState<string | null>(null);
  const construtoras = useMemo(() => [...new Set(items.map((i) => i.construtora?.nome).filter(Boolean) as string[])], [items]);

  const filtered = items.filter((e) =>
    (!fZona || e.zona === fZona) && (!fDorms || matchDorms(e, fDorms)) && (!fStatus || e.status_obra === fStatus) && (!fConst || e.construtora?.nome === fConst));

  const extra = [qZona && `Região: ${qZona}.`, qDorms && `Dormitórios: ${qDorms}.`, qRenda && `Renda familiar: ${qRenda}.`].filter(Boolean).join(" ");
  const toggle = (set: (v: string | null) => void, cur: string | null, v: string) => set(cur === v ? null : v);

  return (
    <>
      <section className="bg-hero text-primary-foreground">
        <div className="mx-auto max-w-6xl px-4 pb-10 pt-10 md:pb-16 md:pt-16">
          <p className="text-sm font-semibold uppercase tracking-widest text-accent">Minha Casa Minha Vida · São Paulo</p>
          <h1 className="mt-3 max-w-2xl text-4xl font-extrabold leading-[1.05] md:text-6xl">Descubra o apartamento que cabe no seu momento</h1>
          <p className="mt-4 max-w-xl text-primary-foreground/80">Apartamentos novos das melhores construtoras, com as mesmas condições e atendimento sem custo.</p>

          <div className="mt-8 space-y-5 rounded-3xl bg-card p-5 text-card-foreground shadow-card md:p-6">
            <Step n={1} label="Região">{ZONAS.map((z) => <Chip key={z} active={qZona === z} onClick={() => toggle(setQZona, qZona, z)}>{z}</Chip>)}</Step>
            <Step n={2} label="Dormitórios">{DORMS.map((d) => <Chip key={d} active={qDorms === d} onClick={() => toggle(setQDorms, qDorms, d)}>{d} dorm{d === "1" ? "" : "s"}</Chip>)}</Step>
            <Step n={3} label="Renda familiar (opcional)">{RENDAS.map((r) => <Chip key={r} active={qRenda === r} onClick={() => toggle(setQRenda, qRenda, r)}>{r}</Chip>)}</Step>
            <WhatsAppLink extra={extra || undefined} className="w-full md:w-auto">Falar com um consultor no WhatsApp</WhatsAppLink>
            <p className="text-xs text-muted-foreground">Sua faixa de renda vai só na mensagem do WhatsApp — não guardamos essa informação.</p>
          </div>
        </div>
      </section>

      <section id="imoveis" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-12">
        <h2 className="text-3xl font-extrabold">Empreendimentos</h2>
        <div className="mt-5 space-y-3">
          <FilterRow label="Zona" opts={ZONAS} cur={fZona} set={setFZona} />
          <FilterRow label="Dorms" opts={DORMS} cur={fDorms} set={setFDorms} />
          <FilterRow label="Obra" opts={STATUS} cur={fStatus} set={setFStatus} />
          <FilterRow label="Construtora" opts={construtoras} cur={fConst} set={setFConst} />
        </div>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((e) => <ImovelCard key={e.id} e={e} />)}
        </div>
        {!filtered.length && <p className="mt-8 rounded-xl bg-muted p-6 text-center text-muted-foreground">Nenhum empreendimento com esses filtros. Fale com a gente — temos mais opções.</p>}
      </section>

      <section className="bg-secondary">
        <div className="mx-auto max-w-6xl px-4 py-14">
          <h2 className="text-3xl font-extrabold">Por que comprar com a Alpha7</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Why icon={<Handshake />} t="Mesmas condições da construtora" d="Você compra pelo mesmo valor e condições oferecidos pela incorporadora." />
            <Why icon={<BadgeCheck />} t="Atendimento sem custo" d="Nosso atendimento não tem custo para o comprador." />
            <Why icon={<Scale />} t="Comparamos várias construtoras" d="Mostramos opções de diferentes construtoras para você escolher melhor." />
            <Why icon={<ShieldCheck />} t={SITE.creci} d="Imobiliária registrada no Conselho Regional de Corretores de Imóveis." />
          </div>
        </div>
      </section>

      <section id="mcmv" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-14">
        <p className="text-sm font-bold uppercase tracking-widest text-accent-foreground/70">Programa habitacional</p>
        <h2 className="text-3xl font-extrabold">Minha Casa Minha Vida: como funciona</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          <Why icon={<PiggyBank />} t="Subsídio" d="Conforme a faixa de renda, o programa pode reduzir parte do valor do imóvel." />
          <Why icon={<Landmark />} t="Use seu FGTS" d="O saldo do FGTS pode ser usado na entrada ou para amortizar o financiamento." />
          <Why icon={<Home />} t="Entrada facilitada" d="Condições de entrada parcelada durante a obra, de acordo com a construtora." />
        </div>
        <p className="mt-4 text-sm text-muted-foreground">Sujeito a análise de crédito e enquadramento no programa.</p>
      </section>

      <section className="bg-hero text-primary-foreground">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-14 md:grid-cols-2">
          <div>
            <h2 className="text-3xl font-extrabold md:text-4xl">Não achou o que procura?</h2>
            <p className="mt-3 text-lg text-primary-foreground/80">Temos mais opções em todas as regiões de SP. Deixe seu contato e um consultor te apresenta.</p>
          </div>
          <div className="text-card-foreground"><LeadForm /></div>
        </div>
      </section>

      <section id="sobre" className="mx-auto grid max-w-6xl scroll-mt-20 gap-10 px-4 py-14 md:grid-cols-2">
        <div>
          <h2 className="text-3xl font-extrabold">Sobre a Alpha7</h2>
          <p className="mt-3 text-muted-foreground">A Alpha7 Imóveis é uma imobiliária de São Paulo ({SITE.creci}) especializada na revenda de apartamentos novos de construtoras, com foco em Minha Casa Minha Vida. Ajudamos você a comparar opções, entender o programa e conduzir todo o processo até as chaves.</p>
        </div>
        <div id="contato">
          <h2 className="text-3xl font-extrabold">Contato</h2>
          <p className="mt-3 text-muted-foreground">Atendimento pelo WhatsApp e Instagram.</p>
          <div className="mt-4 flex flex-wrap gap-3">
            <WhatsAppLink size="lg">WhatsApp</WhatsAppLink>
            <a href={SITE.instagram} target="_blank" rel="noopener" className="inline-flex h-10 items-center rounded-md border border-input px-5 text-sm font-semibold hover:bg-muted">Instagram</a>
          </div>
        </div>
      </section>
    </>
  );
}

function Step({ n, label, children }: { n: number; label: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="mb-2 flex items-center gap-2 text-sm font-semibold"><span className="flex size-6 items-center justify-center rounded-full bg-accent text-xs font-bold text-accent-foreground">{n}</span>{label}</p>
      <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 md:flex-wrap">{children}</div>
    </div>
  );
}

function FilterRow({ label, opts, cur, set }: { label: string; opts: string[]; cur: string | null; set: (v: string | null) => void }) {
  return (
    <div className="flex items-center gap-2 overflow-x-auto pb-1">
      <span className="w-24 shrink-0 text-xs font-bold uppercase tracking-wide text-muted-foreground">{label}</span>
      <Chip active={!cur} onClick={() => set(null)}>Todos</Chip>
      {opts.map((o) => <Chip key={o} active={cur === o} onClick={() => set(cur === o ? null : o)}>{o}</Chip>)}
    </div>
  );
}

function Why({ icon, t, d }: { icon: React.ReactNode; t: string; d: string }) {
  return (
    <div className="rounded-2xl border border-border bg-card p-5">
      <div className="flex size-10 items-center justify-center rounded-xl bg-accent text-accent-foreground [&_svg]:size-5">{icon}</div>
      <h3 className="mt-3 font-bold">{t}</h3>
      <p className="mt-1 text-sm text-muted-foreground">{d}</p>
    </div>
  );
}

import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, BadgeCheck, FileCheck2, Handshake, KeyRound, Scale, ShieldCheck } from "lucide-react";
import { listEmpreendimentos } from "@/lib/imoveis.functions";
import { ImovelCard } from "@/components/site/ImovelCard";
import { LeadForm } from "@/components/site/LeadForm";
import { WhatsAppLink } from "@/components/site/WhatsAppLink";
import { McmvCards, McmvDisclaimer, McmvLink, RegionLinks, SectionHeading, ZONAS } from "@/components/site/Content";
import { SITE } from "@/config/site";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";

const DORMS = ["1", "2", "3+"];
const RENDAS = ["até R$ 3.200", "R$ 3.200 a 5.000", "R$ 5.000 a 9.600", "acima de R$ 9.600", "prefiro não informar"];

export const Route = createFileRoute("/")({
  loader: () => listEmpreendimentos(),
  head: ({ loaderData }) => {
    const o = loaderData?.origin ?? "";
    const title = `${SITE.name} | Apartamentos novos em SP e Minha Casa Minha Vida`;
    const img = `${o}/images/alpha7-share.jpg`;
    return {
      meta: [
        { title },
        { name: "description", content: SITE.description },
        { property: "og:title", content: title },
        { property: "og:description", content: SITE.description },
        { property: "og:url", content: `${o}/` },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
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
      className={cn("shrink-0 rounded-full border px-3.5 py-2 text-sm font-semibold transition-colors",
        active ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card hover:border-primary")}>
      {children}
    </button>
  );
}

function Index() {
  const { items } = Route.useLoaderData();
  const [qZona, setQZona] = useState<string | null>(null);
  const [qDorms, setQDorms] = useState<string | null>(null);
  const [qRenda, setQRenda] = useState<string | null>(null);
  const extra = [qZona && `Região: ${qZona}.`, qDorms && `Dormitórios: ${qDorms}.`, qRenda && `Renda familiar: ${qRenda}.`].filter(Boolean).join(" ");
  const toggle = (set: (v: string | null) => void, cur: string | null, v: string) => set(cur === v ? null : v);

  return (
    <>
      <section className="bg-hero text-primary-foreground">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-12 md:py-20 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-light">Minha Casa Minha Vida · São Paulo</p>
            <div className="gold-rule mt-5" />
            <h1 className="mt-6 max-w-2xl text-4xl font-extrabold leading-[1.04] md:text-6xl">Seu apartamento novo começa com uma escolha bem orientada.</h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-primary-foreground/75">Compare opções de construtoras em São Paulo e entenda o Minha Casa Minha Vida com atendimento sem custo.</p>
            <div className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-sm text-primary-foreground/80">
              <span className="inline-flex items-center gap-2"><BadgeCheck className="size-4 text-gold-light" />Mesmas condições da construtora</span>
              <span className="inline-flex items-center gap-2"><ShieldCheck className="size-4 text-gold-light" />{SITE.creci}</span>
            </div>
          </div>

          <div className="space-y-5 rounded-2xl border border-primary-foreground/10 bg-card p-5 text-card-foreground shadow-card md:p-7">
            <div><p className="text-xs font-bold uppercase tracking-widest text-gold-dark">Atendimento personalizado</p><h2 className="mt-1 text-2xl font-bold">Conte o que você procura</h2></div>
            <Step n={1} label="Região">{ZONAS.map((z) => <Chip key={z} active={qZona === z} onClick={() => toggle(setQZona, qZona, z)}>{z}</Chip>)}</Step>
            <Step n={2} label="Dormitórios">{DORMS.map((d) => <Chip key={d} active={qDorms === d} onClick={() => toggle(setQDorms, qDorms, d)}>{d} dorm{d === "1" ? "" : "s"}</Chip>)}</Step>
            <Step n={3} label="Renda familiar, opcional">{RENDAS.map((r) => <Chip key={r} active={qRenda === r} onClick={() => toggle(setQRenda, qRenda, r)}>{r}</Chip>)}</Step>
            <WhatsAppLink extra={extra || undefined} className="w-full">Falar com um consultor no WhatsApp</WhatsAppLink>
            <p className="text-xs leading-relaxed text-muted-foreground">Sua faixa de renda vai somente na mensagem do WhatsApp. Não guardamos essa informação.</p>
          </div>
        </div>
      </section>

      <section id="mcmv" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-16 md:py-20">
        <SectionHeading eyebrow="Minha Casa Minha Vida" title="Orientação para entender suas possibilidades" description="Você recebe explicações claras sobre faixas, documentos e financiamento para decidir com segurança. O enquadramento depende das regras vigentes e da análise de crédito." />
        <div className="mt-9"><McmvCards /></div>
        <div className="mt-7 flex flex-col items-start gap-5 md:flex-row md:items-center md:justify-between"><McmvLink /><div className="max-w-2xl"><McmvDisclaimer /></div></div>
      </section>

      <section id="imoveis" className="border-y border-border bg-card">
        <div className="mx-auto max-w-7xl scroll-mt-24 px-4 py-16 md:py-20">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading eyebrow="Apartamentos novos" title="Empreendimentos em São Paulo" description="Veja uma seleção de opções e consulte as condições diretamente com um consultor." />
            <Link to="/imoveis" className={cn(buttonVariants({ variant: "outline", size: "lg" }), "shrink-0")}>Ver todos os imóveis<ArrowRight /></Link>
          </div>
          <RegionLinks className="mt-8" />
          <div className="mt-9 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {items.slice(0, 6).map((e) => <ImovelCard key={e.id} e={e} />)}
          </div>
          {!items.length && <p className="mt-8 rounded-xl bg-muted p-6 text-muted-foreground">Nenhum empreendimento disponível neste momento. Fale com a gente para conhecer outras opções.</p>}
        </div>
      </section>

      <section className="bg-graphite text-primary-foreground">
        <div className="mx-auto max-w-7xl px-4 py-16 md:py-20">
          <SectionHeading dark eyebrow="Por que a Alpha7" title="Mais clareza para comparar e decidir" description="Você fala com uma imobiliária independente que apresenta alternativas e acompanha o processo de compra." />
          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Why icon={<Handshake />} t="Mesmas condições" d="Você compra pelas condições oferecidas pela incorporadora, sem custo pelo nosso atendimento." />
            <Why icon={<Scale />} t="Opções para comparar" d="Mostramos alternativas de diferentes construtoras para você avaliar com calma." />
            <Why icon={<FileCheck2 />} t="Documentos organizados" d="Orientamos a preparação para simulação, reserva, contrato e financiamento." />
            <Why icon={<ShieldCheck />} t={SITE.creci} d="Imobiliária registrada no Conselho Regional de Corretores de Imóveis." />
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-16 md:py-20 lg:grid-cols-2">
        <div>
          <SectionHeading eyebrow="Da simulação às chaves" title="Você sabe qual é o próximo passo" description="O processo fica mais simples quando cada etapa é explicada antes da decisão." />
          <Link to="/como-comprar" className="mt-7 inline-flex items-center gap-2 font-bold text-gold-dark hover:underline">Conhecer o passo a passo<ArrowRight className="size-4" /></Link>
        </div>
        <ol className="space-y-3">
          {["Simulação e análise de crédito", "Documentos e reserva do imóvel", "Contrato, financiamento e chaves"].map((text, i) => <li key={text} className="flex items-center gap-4 rounded-xl border border-border bg-card p-5"><span className="font-display text-3xl font-extrabold text-primary">0{i + 1}</span><span className="font-semibold">{text}</span>{i === 2 && <KeyRound className="ml-auto size-5 text-gold-dark" />}</li>)}
        </ol>
      </section>

      <section className="bg-secondary">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 md:py-20 lg:grid-cols-2">
          <SectionHeading eyebrow="Atendimento Alpha7" title="Não encontrou a opção certa?" description="Temos alternativas em todas as regiões de São Paulo. Deixe seu contato e conte o que você procura." />
          <LeadForm title="Receba opções no seu WhatsApp" subtitle="Um consultor entra em contato para entender seu momento." />
        </div>
      </section>

      <section id="sobre" className="mx-auto grid max-w-7xl gap-10 px-4 py-16 md:py-20 lg:grid-cols-[1fr_auto] lg:items-end">
        <SectionHeading eyebrow="Sobre a Alpha7" title="Imobiliária parceira independente em São Paulo" description={`A Alpha7 Imóveis, ${SITE.creci}, é especializada na revenda de apartamentos novos de construtoras, com foco em Minha Casa Minha Vida. Este não é o site oficial das construtoras.`} />
        <Link to="/sobre" className={cn(buttonVariants({ variant: "outline", size: "lg" }), "w-fit")}>Conhecer a Alpha7<ArrowRight /></Link>
      </section>
    </>
  );
}

function Step({ n, label, children }: { n: number; label: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="mb-2 flex items-center gap-2 text-sm font-semibold"><span className="flex size-6 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">{n}</span>{label}</p>
      <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 md:flex-wrap">{children}</div>
    </div>
  );
}

function Why({ icon, t, d }: { icon: React.ReactNode; t: string; d: string }) {
  return (
    <div className="rounded-xl border border-primary-foreground/15 bg-primary-foreground/5 p-6">
      <div className="text-gold-light [&_svg]:size-6">{icon}</div>
      <h3 className="mt-5 text-lg font-bold">{t}</h3>
      <p className="mt-2 text-sm leading-relaxed text-primary-foreground/65">{d}</p>
    </div>
  );
}

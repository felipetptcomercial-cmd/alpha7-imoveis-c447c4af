import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, BadgeCheck, FileCheck2, FilterX, Handshake, KeyRound, MessageSquareText, Scale, ShieldCheck } from "lucide-react";
import { loadPublicCatalog } from "@/lib/public-loaders";
import { ImovelCard } from "@/components/site/ImovelCard";
import { EmpreendimentoFilters } from "@/components/site/EmpreendimentoFilters";
import { filterEmpreendimentos, type CatalogFilters } from "@/lib/catalog-filters";
import { ContactSection } from "@/components/site/ContactSection";
import { CatalogLoadNotice } from "@/components/site/CatalogLoadNotice";
import { McmvCards, McmvDisclaimer, McmvLink, SectionHeading, SeloMcmv } from "@/components/site/Content";
import { SITE } from "@/config/site";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";

export const Route = createFileRoute("/")({
  loader: () => loadPublicCatalog(),
  head: ({ loaderData }) => {
    const origin = loaderData?.origin ?? "";
    const title = `${SITE.name} | Imóveis novos e usados e Minha Casa Minha Vida`;
    const image = `${origin}/images/alpha7-share.jpg`;
    return {
      meta: [
        { title },
        { name: "description", content: SITE.description },
        { property: "og:title", content: title },
        { property: "og:description", content: SITE.description },
        { property: "og:url", content: `${origin}/` },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
        ...(origin ? [{ property: "og:image", content: image }, { name: "twitter:image", content: image }] : []),
      ],
      links: [{ rel: "canonical", href: `${origin}/` }],
    };
  },
  component: Index,
});

function Index() {
  const { items, loadError } = Route.useLoaderData();
  const [filters, setFilters] = useState<CatalogFilters>({});
  const filtered = filterEmpreendimentos(items, filters);
  const hasFilters = Boolean(filters.zona || filters.dorms || filters.status);

  return (
    <>
      <section className="bg-hero text-background">
        <div className="site-container grid min-w-0 grid-cols-1 items-center gap-12 py-14 md:py-20 lg:grid-cols-12 lg:gap-14">
          <div className="min-w-0 lg:col-span-6">
            <p className="text-[0.7rem] font-bold uppercase tracking-[0.22em] text-gold-light">Minha Casa Minha Vida | São Paulo</p>
            <div className="gold-rule mt-5" />
            <h1 className="mt-6 max-w-2xl text-[2.65rem] font-bold leading-[1.04] md:text-6xl">Seu imóvel começa com uma escolha bem orientada.</h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-background/70">{"Seu sonho tem um endereço. \nSua conquista tem um nome: Alpha7 Imóveis."}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href="#contato" className={cn(buttonVariants({ size: "xl" }), "border border-gold/50")}>Quero atendimento<ArrowRight /></a>
              <Link to="/imoveis" className={cn(buttonVariants({ variant: "accent", size: "xl" }))}>Ver empreendimentos</Link>
            </div>
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm text-background/70">
              <span className="inline-flex items-center gap-2"><BadgeCheck className="size-4 text-gold-light" />Mesmas condições da construtora</span>
              <span className="inline-flex items-center gap-2"><ShieldCheck className="size-4 text-gold-light" />{SITE.creci}</span>
            </div>
          </div>
          <div className="relative min-w-0 lg:col-span-6">
            <div className="overflow-hidden rounded-xl border border-background/15 bg-primary-deep shadow-2xl">
              <img src="/images/demo-4.jpg" alt="Arquitetura residencial contemporânea, imagem ilustrativa" width={1200} height={640} fetchPriority="high" className="aspect-[4/3] w-full object-cover" />
            </div>
            <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between gap-4 rounded-md border border-background/20 bg-graphite/90 px-5 py-4 backdrop-blur-sm">
              <div><p className="text-[0.65rem] font-bold uppercase tracking-[0.18em] text-gold-light">Curadoria Alpha7</p><p className="mt-1 text-sm font-semibold">Opções para o seu momento</p></div>
              <KeyRound className="size-5 shrink-0 text-gold-light" />
            </div>
          </div>
        </div>
      </section>

      <section id="mcmv" className="site-container scroll-mt-24 py-16 md:py-24">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="flex min-w-0 flex-col items-start gap-6 sm:flex-row sm:items-start lg:col-span-7">
            <SeloMcmv heightClass="h-16 md:h-[5.25rem]" className="sm:mt-1" />
            <div className="min-w-0"><SectionHeading eyebrow="Minha Casa Minha Vida" title="Orientação para transformar possibilidades em conquista" description="Entenda faixas, documentos, FGTS e financiamento antes de escolher. O enquadramento depende das regras vigentes e da análise de crédito." /></div>
          </div>
          <div className="lg:col-span-5 lg:justify-self-end"><McmvLink /></div>
        </div>
        <div className="mt-10"><McmvCards /></div>
        <div className="mt-6 max-w-4xl"><McmvDisclaimer /></div>
      </section>

      <section id="imoveis" className="border-y border-border bg-card">
        <div className="site-container scroll-mt-24 py-16 md:py-24">
          <div className="flex flex-col gap-7 md:flex-row md:items-end md:justify-between">
            <SectionHeading eyebrow="Apartamentos novos" title="Empreendimentos para comparar" description="Conheça plantas, bairros e estágios de obra. Depois, conte para um consultor o que mais combina com você." />
            <Link to="/imoveis" className={cn(buttonVariants({ variant: "outline", size: "lg" }), "shrink-0")}>Ver todos os imóveis<ArrowRight /></Link>
          </div>
          {loadError && <div className="mt-8"><CatalogLoadNotice /></div>}
          <div className="mt-10">
            <EmpreendimentoFilters filters={filters} onChange={setFilters} />
            <div className="mt-4 flex min-h-6 items-center justify-between gap-4">
              <p aria-live="polite" className="text-sm font-semibold text-gold-dark">{filtered.length} {filtered.length === 1 ? "empreendimento" : "empreendimentos"}</p>
              {hasFilters && <button type="button" onClick={() => setFilters({})} className="inline-flex items-center gap-1.5 text-sm font-semibold text-gold-dark hover:underline"><FilterX className="size-4" />Limpar filtros</button>}
            </div>
          </div>
          <div className="mt-7 grid items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.slice(0, 6).map((empreendimento) => <ImovelCard key={empreendimento.id} e={empreendimento} />)}
          </div>
          {!loadError && !filtered.length && <div className="mt-10 border border-border bg-background p-7"><p className="font-semibold">{items.length ? "Nenhuma opção com esses filtros." : "Nenhum empreendimento disponível neste momento."}</p><p className="mt-2 text-muted-foreground">Deixe seu contato para receber orientação sobre outras opções.</p></div>}
        </div>
      </section>

      <section className="site-container grid gap-12 py-16 md:py-24 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <SectionHeading eyebrow="Como funciona o atendimento" title="Você sabe qual é o próximo passo?" description="Da primeira conversa às chaves, cada etapa é explicada antes da decisão." />
          <Link to="/como-comprar" className="mt-7 inline-flex items-center gap-2 font-bold text-gold-dark hover:underline">Conhecer o processo completo<ArrowRight className="size-4" /></Link>
        </div>
        <ol className="space-y-0 lg:col-span-7">
          {[
            { icon: MessageSquareText, title: "Conversa inicial", text: "Você conta seu objetivo, suas preferências e o momento da compra." },
            { icon: Scale, title: "Comparação orientada", text: "Apresentamos opções e explicamos sobre o processo da compra com orientações de documentação necessária e condições." },
            { icon: KeyRound, title: "Acompanhamento até as chaves", text: "Você recebe orientação desde o início da compra até o recebimento das chaves." },
          ].map(({ icon: Icon, title, text }, index) => (
            <li key={title} className="grid grid-cols-[2.5rem_1fr] gap-5 border-t border-border py-6 first:border-t-0 first:pt-0 md:grid-cols-[3rem_2rem_1fr]">
              <span className="font-display text-xl font-bold text-gold-dark">0{index + 1}</span>
              <Icon className="mt-0.5 size-5 text-gold-dark max-md:hidden" />
              <div><h3 className="text-lg font-bold">{title}</h3><p className="mt-1 text-sm leading-6 text-muted-foreground">{text}</p></div>
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-graphite text-background">
        <div className="site-container py-16 md:py-24">
          <SectionHeading dark eyebrow="Por que a Alpha7" title={"Liberdade para escolher.\nSegurança para conquistar."} description="Você fala com uma imobiliária independente que apresenta alternativas e acompanha todo o processo de sua compra." />
          <div className="mt-10 grid gap-px overflow-hidden rounded-xl border border-background/15 bg-background/15 sm:grid-cols-2 lg:grid-cols-4">
            <Why icon={<Handshake />} title={"Transparência em cada negociação "} text="As mesmas condições oferecidas pelas incorporadoras, com orientação profissional e acompanhamento personalizado durante sua compra." />
            <Why icon={<Scale />} title="Opções para comparar" text="Alternativas de diferentes construtoras para avaliar melhor a sua escolha em localização, planta, estágio da obra, preço e condição." />
            <Why icon={<FileCheck2 />} title="Acessória documental completa" text="Orientação documental, suporte nas propostas e acompanhamento do financiamento até a conclusão da compra." />
            <Why icon={<ShieldCheck />} title={SITE.creci} text="Imobiliária registrada no Conselho Regional de Corretores de Imóveis." />
          </div>
        </div>
      </section>

      <ContactSection empreendimentos={items} />
    </>
  );
}

function Why({ icon, title, text }: { icon: React.ReactNode; title: string; text: string }) {
  return (
    <article className="bg-graphite p-6 md:p-7">
      <div className="text-gold-light [&_svg]:size-5">{icon}</div>
      <h3 className="mt-7 text-lg font-bold">{title}</h3>
      <p className="mt-3 text-sm leading-6 text-background/60">{text}</p>
    </article>
  );
}

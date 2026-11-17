import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BadgeCheck, Building2, Handshake, MapPin, ShieldCheck } from "lucide-react";
import { getOrigin } from "@/lib/imoveis.functions";
import { IndependentNotice, SectionHeading } from "@/components/site/Content";
import { OfficeMap, OfficeMapsLink } from "@/components/site/MapEmbed";
import { SITE } from "@/config/site";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/sobre")({
  loader: () => getOrigin(),
  head: ({ loaderData: origin = "" }) => {
    const title = `Sobre a ${SITE.name} | ${SITE.creci}`;
    const description = "Conheça a Alpha7 Imóveis, imobiliária independente especializada em apartamentos novos e Minha Casa Minha Vida em São Paulo.";
    const image = `${origin}/images/alpha7-share.jpg`;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:url", content: `${origin}/sobre` },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
        ...(origin ? [{ property: "og:image", content: image }, { name: "twitter:image", content: image }] : []),
      ],
      links: [{ rel: "canonical", href: `${origin}/sobre` }],
    };
  },
  component: SobrePage,
});

function SobrePage() {
  return (
    <>
      <section className="bg-graphite text-background">
        <div className="site-container py-14 md:py-20">
          <p className="text-[0.7rem] font-bold uppercase tracking-[0.2em] text-gold-light">{SITE.creci}</p>
          <div className="gold-rule mt-4" />
          <h1 className="mt-6 max-w-3xl text-4xl font-bold leading-tight md:text-6xl">Uma imobiliária para orientar suas escolhas</h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-background/70">A Alpha7 Imóveis apresenta apartamentos novos de diferentes construtoras e acompanha você na compra, com foco no Minha Casa Minha Vida.</p>
        </div>
      </section>

      <section className="site-container grid gap-12 py-16 md:py-24 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-6">
          <SectionHeading eyebrow="Quem somos" title="Atendimento próximo, comparação independente" />
          <div className="mt-6 space-y-4 leading-7 text-muted-foreground">
            <p>Somos uma imobiliária de São Paulo especializada na revenda de apartamentos novos. Nosso trabalho é entender o seu momento, apresentar alternativas e explicar cada etapa da compra.</p>
            <p>Você pode comparar opções de diferentes construtoras sem pagar pelo nosso atendimento. As condições comerciais são as mesmas oferecidas pelas incorporadoras.</p>
            <p>Nossa atuação com Minha Casa Minha Vida inclui orientação sobre faixas de renda, documentos, FGTS e financiamento, sem promessa de aprovação.</p>
          </div>
        </div>
        <div className="grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 lg:col-span-6">
          <Value icon={<ShieldCheck />} title={SITE.creci} text="Registro no Conselho Regional de Corretores de Imóveis." />
          <Value icon={<Handshake />} title="Atendimento sem custo" text="Você não paga pela orientação da Alpha7 na compra." />
          <Value icon={<Building2 />} title="Várias construtoras" text="Alternativas para comparar localização, planta e estágio da obra." />
          <Value icon={<BadgeCheck />} title="Processo acompanhado" text="Orientação da simulação à entrega das chaves." />
        </div>
      </section>

      <section className="border-y border-border bg-card">
        <div className="site-container grid gap-10 py-16 md:py-20 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <SectionHeading eyebrow="Onde atendemos" title="Presencial no escritório ou online, como preferir" description="Nosso atendimento parte de um endereço fixo em São Paulo. Você pode agendar uma conversa no escritório ou falar com um consultor sem sair de casa." />
            <p className="mt-6 flex items-start gap-2 font-semibold"><MapPin className="mt-1 size-5 shrink-0 text-gold-dark" />{SITE.endereco}</p>
            <OfficeMapsLink className="mt-3" />
          </div>
          <div className="rounded-xl bg-secondary p-7 lg:col-span-5">
            <h2 className="text-2xl font-bold">Comece pelo seu objetivo</h2>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">Preencha o formulário com seus dados e preferências. Um consultor vai retornar para combinar o melhor formato de atendimento.</p>
            <Link to="/contato" className={cn(buttonVariants({ size: "lg" }), "mt-6")}>Falar com um consultor<ArrowRight /></Link>
          </div>
        </div>
      </section>

      <section className="site-container py-16 md:py-20">
        <div className="rounded-xl border border-border bg-card p-6 md:p-10">
          <div className="grid gap-10 md:grid-cols-2 md:items-start md:gap-12">
            <div>
              <p className="text-[0.7rem] font-bold uppercase tracking-[0.18em] text-gold-dark">Dados da empresa</p>
              <h2 className="mt-3 text-3xl font-bold">{SITE.name}</h2>
              <dl className="mt-6 space-y-4 text-sm">
                <div><dt className="font-bold">Registro</dt><dd className="mt-1 text-muted-foreground">{SITE.creci}</dd></div>
                <div><dt className="font-bold">CNPJ</dt><dd className="mt-1 text-muted-foreground">{SITE.cnpj}</dd></div>
                <div><dt className="font-bold">Endereço</dt><dd className="mt-1 text-muted-foreground">{SITE.endereco}</dd></div>
              </dl>
            </div>
            <div>
              <p className="text-[0.7rem] font-bold uppercase tracking-[0.18em] text-gold-dark">Onde estamos</p>
              <OfficeMap className="mt-4" aspect="aspect-[16/10]" />
              <OfficeMapsLink className="mt-3" />
            </div>
          </div>
          <div className="mt-10 border-t border-border pt-6"><IndependentNotice /></div>
        </div>
      </section>
    </>
  );
}

function Value({ icon, title, text }: { icon: React.ReactNode; title: string; text: string }) {
  return <article className="bg-card p-6"><div className="text-gold-dark [&_svg]:size-5">{icon}</div><h2 className="mt-6 text-lg font-bold">{title}</h2><p className="mt-2 text-sm leading-6 text-muted-foreground">{text}</p></article>;
}

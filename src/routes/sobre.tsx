import { createFileRoute } from "@tanstack/react-router";
import { BadgeCheck, Building2, Handshake, MapPin, ShieldCheck } from "lucide-react";
import { getOrigin } from "@/lib/imoveis.functions";
import { IndependentNotice, RegionLinks, SectionHeading } from "@/components/site/Content";
import { WhatsAppLink } from "@/components/site/WhatsAppLink";
import { SITE } from "@/config/site";

export const Route = createFileRoute("/sobre")({
  loader: () => getOrigin(),
  head: ({ loaderData: o = "" }) => {
    const title = `Sobre a ${SITE.name} | ${SITE.creci}`;
    const description = "Conheça a Alpha7 Imóveis, imobiliária independente especializada em apartamentos novos e Minha Casa Minha Vida em São Paulo.";
    const img = `${o}/images/alpha7-share.jpg`;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:url", content: `${o}/sobre` },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
        ...(o ? [{ property: "og:image", content: img }, { name: "twitter:image", content: img }] : []),
      ],
      links: [{ rel: "canonical", href: `${o}/sobre` }],
    };
  },
  component: SobrePage,
});

function SobrePage() {
  return (
    <>
      <section className="bg-hero text-primary-foreground">
        <div className="mx-auto max-w-7xl px-4 py-14 md:py-20">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-gold-light">{SITE.creci}</p>
          <div className="gold-rule mt-4" />
          <h1 className="mt-6 max-w-3xl text-4xl font-extrabold md:text-6xl">Uma imobiliária para orientar suas escolhas</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-primary-foreground/75">A Alpha7 Imóveis apresenta apartamentos novos de diferentes construtoras e acompanha você na compra, com foco no Minha Casa Minha Vida.</p>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-4 py-16 md:py-20 lg:grid-cols-2">
        <div>
          <SectionHeading eyebrow="Quem somos" title="Atendimento próximo, comparação independente" />
          <div className="mt-6 space-y-4 leading-relaxed text-muted-foreground">
            <p>Somos uma imobiliária de São Paulo especializada na revenda de apartamentos novos. Nosso trabalho é entender o seu momento, apresentar alternativas e explicar cada etapa da compra.</p>
            <p>Você pode comparar opções de diferentes construtoras sem pagar pelo nosso atendimento. As condições comerciais são as mesmas oferecidas pelas incorporadoras.</p>
            <p>Nossa atuação com Minha Casa Minha Vida inclui orientação sobre faixas de renda, documentos, FGTS e financiamento, sem promessa de aprovação.</p>
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <Value icon={<ShieldCheck />} title={SITE.creci} text="Registro no Conselho Regional de Corretores de Imóveis." />
          <Value icon={<Handshake />} title="Atendimento sem custo" text="Você não paga pela orientação da Alpha7 na compra." />
          <Value icon={<Building2 />} title="Várias construtoras" text="Alternativas para comparar localização, planta e estágio da obra." />
          <Value icon={<BadgeCheck />} title="Processo acompanhado" text="Orientação da simulação à entrega das chaves." />
        </div>
      </section>

      <section className="border-y border-border bg-card">
        <div className="mx-auto max-w-7xl px-4 py-16 md:py-20">
          <SectionHeading eyebrow="Onde atuamos" title="Todas as regiões de São Paulo" description="Escolha uma região para ver os empreendimentos cadastrados. Se não encontrar o que procura, consulte outras opções pelo WhatsApp." />
          <RegionLinks className="mt-8" />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 md:py-20">
        <div className="grid gap-10 rounded-2xl bg-secondary p-6 md:grid-cols-2 md:p-10">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-gold-dark">Dados da empresa</p>
            <h2 className="mt-3 text-3xl font-extrabold">{SITE.name}</h2>
            <dl className="mt-6 space-y-4 text-sm">
              <div><dt className="font-bold">Registro</dt><dd className="mt-1 text-muted-foreground">{SITE.creci}</dd></div>
              <div><dt className="font-bold">CNPJ</dt><dd className="mt-1 text-muted-foreground">{SITE.cnpj}</dd></div>
              <div><dt className="font-bold">Endereço</dt><dd className="mt-1 flex gap-2 text-muted-foreground"><MapPin className="mt-0.5 size-4 shrink-0" />{SITE.endereco}</dd></div>
              <div><dt className="font-bold">Instagram</dt><dd className="mt-1"><a href={SITE.instagram} target="_blank" rel="noopener" className="font-semibold text-gold-dark hover:underline">@alpha7.imoveis</a></dd></div>
            </dl>
          </div>
          <div className="flex flex-col justify-between gap-8 rounded-xl bg-card p-6">
            <IndependentNotice />
            <div><h3 className="text-xl font-bold">Fale com a Alpha7</h3><p className="mt-2 text-sm text-muted-foreground">Atendimento pelo WhatsApp para você tirar dúvidas e conhecer opções.</p><WhatsAppLink className="mt-5">Conversar agora</WhatsAppLink></div>
          </div>
        </div>
      </section>
    </>
  );
}

function Value({ icon, title, text }: { icon: React.ReactNode; title: string; text: string }) {
  return <article className="rounded-xl border border-border bg-card p-5"><div className="text-gold-dark [&_svg]:size-6">{icon}</div><h2 className="mt-4 text-lg font-bold">{title}</h2><p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p></article>;
}

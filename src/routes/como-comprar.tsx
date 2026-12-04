import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BookmarkCheck, Calculator, FileSignature, Files, KeyRound } from "lucide-react";
import { loadPublicOrigin } from "@/lib/public-loaders";
import { SectionHeading } from "@/components/site/Content";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { SITE } from "@/config/site";

export const Route = createFileRoute("/como-comprar")({
  loader: () => loadPublicOrigin(),
  head: ({ loaderData: o = "" }) => {
    const title = `Como comprar um imóvel novo ou usado | ${SITE.name}`;
    const description = "Conheça as etapas da compra: simulação, documentos, reserva, contrato, financiamento e entrega das chaves com orientação Alpha7.";
    const img = `${o}/images/alpha7-share.jpg`;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:url", content: `${o}/como-comprar` },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
        ...(o ? [{ property: "og:image", content: img }, { name: "twitter:image", content: img }] : []),
      ],
      links: [{ rel: "canonical", href: `${o}/como-comprar` }],
    };
  },
  component: ComoComprarPage,
});

const etapas = [
  {
    icon: Calculator,
    title: "Simulação",
    text: "Você informa renda, composição familiar e objetivo de compra. A simulação ajuda a identificar possibilidades, mas não representa aprovação de crédito.",
    detail: "Nesta etapa, explicamos o enquadramento no Minha Casa Minha Vida e apresentamos empreendimentos compatíveis com o que você procura.",
  },
  {
    icon: Files,
    title: "Documentos",
    text: "Você reúne identidade, CPF, comprovantes de renda e residência, além dos documentos específicos do seu caso.",
    detail: "Conferimos a organização antes do envio à instituição financeira. A lista final pode variar conforme a análise.",
  },
  {
    icon: BookmarkCheck,
    title: "Reserva",
    text: "Depois de escolher o imóvel, a reserva formaliza sua intenção de compra conforme as condições apresentadas pela incorporadora.",
    detail: "Você recebe as informações sobre prazos e documentos da reserva antes de assumir qualquer compromisso.",
  },
  {
    icon: FileSignature,
    title: "Contrato",
    text: "Com o crédito analisado e o enquadramento confirmado, você avança para a assinatura dos contratos de compra e financiamento.",
    detail: "Orientamos você sobre as etapas de assinatura e registro. Leia todas as condições e tire suas dúvidas antes de assinar.",
  },
  {
    icon: KeyRound,
    title: "Chaves",
    text: "Após a conclusão da obra, as vistorias e os procedimentos da incorporadora e do financiamento, a entrega das chaves é agendada.",
    detail: "Acompanhamos você até a entrega, respeitando o cronograma e as condições formais de cada empreendimento.",
  },
];

function ComoComprarPage() {
  return (
    <>
      <section className="bg-graphite text-background">
        <div className="site-container py-14 md:py-20">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-gold-light">Compra acompanhada</p>
          <div className="gold-rule mt-4" />
          <h1 className="mt-6 max-w-3xl text-4xl font-extrabold md:text-6xl">Da primeira simulação à entrega das chaves</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-background/70">Cinco etapas explicadas com clareza para você saber o que acontece, o que precisa preparar e quando pedir orientação.</p>
        </div>
      </section>

      <section className="site-container py-16 md:py-20">
        <SectionHeading eyebrow="Passo a passo" title="Um processo claro, sem atalhos" description="Os prazos e documentos variam por empreendimento e por perfil de comprador. O financiamento está sujeito a análise de crédito e enquadramento." />
        <ol className="mt-12 space-y-0">
          {etapas.map(({ icon: Icon, title, text, detail }, index) => (
            <li key={title} className="relative grid gap-5 border-l border-primary/50 pb-12 pl-8 last:pb-0 md:grid-cols-[90px_1fr_1fr] md:gap-8 md:pl-12">
              <span className="absolute -left-5 top-0 flex size-10 items-center justify-center rounded-full bg-primary font-display text-sm font-extrabold text-primary-foreground">0{index + 1}</span>
              <div className="flex items-center gap-3 text-gold-dark md:flex-col md:items-start"><Icon className="size-7" /><h2 className="text-2xl font-extrabold text-foreground">{title}</h2></div>
              <p className="leading-relaxed text-muted-foreground">{text}</p>
              <p className="rounded-xl bg-card p-5 text-sm leading-relaxed text-muted-foreground shadow-card">{detail}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-secondary">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-14 md:grid-cols-2 md:items-center">
          <div><h2 className="text-3xl font-extrabold">Ainda conhecendo o programa?</h2><p className="mt-3 leading-relaxed text-muted-foreground">Entenda as faixas de renda, o subsídio e o uso do FGTS antes de escolher.</p></div>
          <Link to="/minha-casa-minha-vida" className="inline-flex w-fit items-center gap-2 font-bold text-gold-dark hover:underline">Ver o guia do Minha Casa Minha Vida<ArrowRight className="size-4" /></Link>
        </div>
      </section>

      <section className="site-container py-16 md:py-20">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold">Comece por uma conversa</h2>
          <p className="mt-3 text-muted-foreground">Conte seu objetivo e receba orientação sobre a primeira etapa.</p>
          <Link to="/contato" className={cn(buttonVariants({ size: "xl" }), "mt-7")}>Iniciar atendimento</Link>
        </div>
      </section>
    </>
  );
}

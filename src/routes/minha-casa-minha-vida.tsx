import { createFileRoute, Link } from "@tanstack/react-router";
import { BadgeDollarSign, Check, FileText, Landmark, PiggyBank, WalletCards } from "lucide-react";
import { loadPublicOrigin } from "@/lib/public-loaders";
import { FaixasResumo, McmvDisclaimer, SectionHeading, SeloMcmv } from "@/components/site/Content";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { SITE } from "@/config/site";

export const Route = createFileRoute("/minha-casa-minha-vida")({
  loader: () => loadPublicOrigin(),
  head: ({ loaderData: o = "" }) => {
    const title = `Minha Casa Minha Vida em São Paulo | ${SITE.name}`;
    const description = "Entenda faixas de renda, documentos, subsídio, FGTS e financiamento Caixa. Orientação Alpha7, sujeita a análise de crédito e enquadramento.";
    const img = `${o}/images/alpha7-share.jpg`;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:url", content: `${o}/minha-casa-minha-vida` },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
        ...(o ? [{ property: "og:image", content: img }, { name: "twitter:image", content: img }] : []),
      ],
      links: [{ rel: "canonical", href: `${o}/minha-casa-minha-vida` }],
    };
  },
  component: McmvPage,
});

const documentos = [
  "Documento de identidade com foto e CPF",
  "Comprovante de estado civil e, quando aplicável, documentos do cônjuge",
  "Comprovantes de renda e extratos que ajudem a demonstrar sua capacidade de pagamento",
  "Comprovante de residência atualizado",
  "Extrato do FGTS, quando você pretende usar o saldo",
];

function McmvPage() {
  return (
    <>
      <section className="bg-hero text-background">
        <div className="site-container py-14 md:py-20">
          <SeloMcmv onDark heightClass="h-24 md:h-[7rem]" />
          <p className="mt-7 text-xs font-bold uppercase tracking-[0.2em] text-gold-light">Programa habitacional</p>
          <div className="gold-rule mt-4" />
          <h1 className="mt-6 max-w-4xl text-4xl font-extrabold leading-tight md:text-6xl">Minha Casa Minha Vida explicado para a sua realidade</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-background/75">Entenda as faixas de renda, os documentos e as possibilidades de uso do FGTS. A Alpha7 orienta você sem prometer aprovação.</p>
          <Link to="/contato" className={cn(buttonVariants({ size: "xl" }), "mt-8")}>Conversar sobre meu enquadramento</Link>
        </div>
      </section>

      <section className="site-container py-16 md:py-20">
        <div className="flex min-w-0 flex-col items-start gap-5 sm:flex-row sm:items-start">
          <SeloMcmv heightClass="h-16 md:h-20" className="sm:mt-1" />
          <div className="min-w-0"><SectionHeading eyebrow="Faixas de referência" title="O enquadramento começa pela renda familiar" description="A composição da renda e as regras da operação influenciam o enquadramento. Estes valores são referências gerais do programa, não exigências de um empreendimento específico." /></div>
        </div>
        <div className="mt-9"><FaixasResumo /></div>
        <div className="mt-6"><McmvDisclaimer /></div>
      </section>

      <section className="bg-graphite text-background">
        <div className="site-container py-16 md:py-20">
          <SectionHeading dark eyebrow="Quem pode participar" title="Alguns critérios são avaliados em conjunto" description="A análise considera a sua situação cadastral, a renda familiar e as regras oficiais vigentes." />
          <div className="mt-9 grid gap-4 md:grid-cols-3">
            <InfoDark icon={<BadgeDollarSign />} title="Renda comprovada" text="A renda familiar precisa ser demonstrada pelos documentos aceitos na operação. Informais também podem apresentar comprovação, conforme avaliação." />
            <InfoDark icon={<FileText />} title="Situação cadastral" text="Nome, CPF, estado civil e eventuais restrições são verificados durante a análise. Cada caso tem particularidades." />
            <InfoDark icon={<Landmark />} title="Enquadramento do imóvel" text="O imóvel e a operação precisam atender às regras do programa e da instituição financeira. A Alpha7 ajuda você a comparar as alternativas." />
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-4 py-16 md:py-20 lg:grid-cols-2">
        <div>
          <SectionHeading eyebrow="Documentos" title="O que separar para a análise" description="A lista pode variar conforme sua situação e a instituição financeira. Estes são os documentos mais comuns para começar." />
          <ul className="mt-7 space-y-4">
            {documentos.map((item) => <li key={item} className="flex gap-3 text-sm leading-relaxed"><span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground"><Check className="size-3" /></span>{item}</li>)}
          </ul>
        </div>
        <div className="rounded-2xl bg-card p-6 shadow-card md:p-8">
          <h2 className="text-2xl font-extrabold">Recursos que podem participar da compra</h2>
          <div className="mt-6 space-y-6">
            <Resource icon={<PiggyBank />} title="Subsídio" text="Conforme a faixa de renda e as regras vigentes, o programa pode reduzir parte do valor do imóvel. O benefício não é garantido antes da análise." />
            <Resource icon={<WalletCards />} title="FGTS" text="O saldo pode ser usado na entrada ou para amortizar o financiamento, se você cumprir os requisitos de tempo de trabalho e as demais condições." />
            <Resource icon={<Landmark />} title="Entrada facilitada" text="Algumas construtoras permitem parcelar a entrada durante a obra. O formato varia por empreendimento e não representa promessa de crédito." />
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-card">
        <div className="site-container py-16 md:py-20">
          <SectionHeading eyebrow="Financiamento Caixa" title="Da simulação à contratação" description="A Caixa ou outra instituição participante avalia o crédito e as condições da operação. A Alpha7 acompanha a organização do processo junto com você." />
          <ol className="mt-9 grid gap-4 md:grid-cols-4">
            {["Simulação com seus dados", "Envio e conferência dos documentos", "Análise de crédito e enquadramento", "Assinatura do contrato e registro"].map((step, i) => <li key={step} className="border-t-2 border-primary pt-4"><span className="font-display text-3xl font-extrabold text-primary">0{i + 1}</span><p className="mt-3 font-semibold">{step}</p></li>)}
          </ol>
          <p className="mt-7 text-sm font-semibold text-gold-dark">Toda operação está sujeita a análise de crédito e enquadramento no programa.</p>
        </div>
      </section>

      <section className="site-container py-16 md:py-20">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold">Quer avaliar o seu caso?</h2>
          <p className="mt-3 text-muted-foreground">Envie seus dados e receba orientação sobre os próximos passos, sem custo de atendimento.</p>
          <Link to="/contato" className={cn(buttonVariants({ size: "xl" }), "mt-7")}>Falar com um consultor</Link>
        </div>
      </section>
    </>
  );
}

function InfoDark({ icon, title, text }: { icon: React.ReactNode; title: string; text: string }) {
  return <article className="rounded-xl border border-background/15 bg-background/5 p-6"><div className="text-gold-light [&_svg]:size-6">{icon}</div><h3 className="mt-5 text-xl font-bold">{title}</h3><p className="mt-3 text-sm leading-relaxed text-background/65">{text}</p></article>;
}

function Resource({ icon, title, text }: { icon: React.ReactNode; title: string; text: string }) {
  return <div className="flex gap-4"><div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-secondary text-gold-dark [&_svg]:size-5">{icon}</div><div><h3 className="font-bold">{title}</h3><p className="mt-1 text-sm leading-relaxed text-muted-foreground">{text}</p></div></div>;
}

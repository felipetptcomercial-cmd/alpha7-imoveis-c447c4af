import { Link } from "@tanstack/react-router";
import { ArrowRight, BadgeDollarSign, Building, Landmark, MapPin, PiggyBank, WalletCards } from "lucide-react";
import { MCMV_AVISO, MCMV_FAIXAS } from "@/config/mcmv";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";

export const ZONAS = ["Zona Leste", "Zona Oeste", "Zona Sul", "Zona Norte", "Centro", "Grande SP"] as const;
export const DORMS = ["1", "2", "3+"] as const;
export const STATUS_OBRA = ["Lançamento", "Em obras", "Pronto para morar"] as const;

export function SectionHeading({ eyebrow, title, description, dark = false }: { eyebrow?: string; title: string; description?: string; dark?: boolean }) {
  return (
    <div className="max-w-2xl">
      {eyebrow && <p className={cn("text-xs font-bold uppercase tracking-[0.18em]", dark ? "text-gold-light" : "text-gold-dark")}>{eyebrow}</p>}
      <div className="gold-rule mt-4" />
      <h2 className={cn("mt-5 text-3xl font-extrabold leading-tight md:text-4xl", dark && "text-primary-foreground")}>{title}</h2>
      {description && <p className={cn("mt-4 text-base leading-relaxed text-muted-foreground", dark && "text-primary-foreground/70")}>{description}</p>}
    </div>
  );
}

export function RegionLinks({ className }: { className?: string }) {
  return (
    <nav aria-label="Filtrar imóveis por região" className={cn("flex flex-wrap gap-2", className)}>
      {ZONAS.map((zona) => (
        <Link key={zona} to="/imoveis" search={{ zona }} className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3.5 py-2 text-sm font-semibold transition-colors hover:border-primary hover:text-gold-dark">
          <MapPin className="size-3.5 text-gold-dark" />{zona}
        </Link>
      ))}
    </nav>
  );
}

const features = [
  {
    icon: BadgeDollarSign,
    title: "Faixas de renda",
    text: `O programa atende diferentes rendas familiares, da faixa de até R$ 3.200 à faixa de até R$ 13.000. A Alpha7 ajuda você a entender o enquadramento.`,
  },
  {
    icon: PiggyBank,
    title: "Subsídio e entrada",
    text: "Conforme a faixa e as regras vigentes, o programa pode reduzir parte do valor do imóvel. A entrada pode ser parcelada durante a obra, conforme a construtora.",
  },
  {
    icon: WalletCards,
    title: "Uso do FGTS",
    text: "O saldo do FGTS pode ser usado na entrada ou na amortização, desde que você atenda às condições exigidas para a operação.",
  },
  {
    icon: Landmark,
    title: "Financiamento Caixa",
    text: "A contratação passa pela análise da instituição financeira. Orientamos você na organização dos documentos e em cada etapa, sem prometer aprovação.",
  },
];

export function McmvCards() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {features.map(({ icon: Icon, title, text }) => (
        <article key={title} className="rounded-xl border border-border bg-card p-6 shadow-card">
          <div className="flex size-11 items-center justify-center rounded-lg bg-secondary text-gold-dark"><Icon className="size-5" /></div>
          <h3 className="mt-5 text-xl font-bold">{title}</h3>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{text}</p>
        </article>
      ))}
    </div>
  );
}

export function McmvLink({ className }: { className?: string }) {
  return <Link to="/minha-casa-minha-vida" className={cn(buttonVariants({ variant: "default", size: "lg" }), className)}>Entender o programa<ArrowRight /></Link>;
}

export function FaixasResumo() {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {MCMV_FAIXAS.map((faixa, index) => (
        <article key={faixa.nome} className="rounded-xl border border-border bg-card p-5">
          <div className="flex items-center gap-3">
            <span className="font-display text-3xl font-extrabold text-primary">0{index + 1}</span>
            <div><h3 className="font-bold">{faixa.nome}</h3><p className="text-sm font-semibold text-gold-dark">{faixa.renda}</p></div>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{faixa.texto}</p>
        </article>
      ))}
    </div>
  );
}

export function McmvDisclaimer() {
  return <p className="rounded-lg border border-primary/40 bg-secondary p-4 text-sm leading-relaxed text-secondary-foreground"><strong>Atenção:</strong> {MCMV_AVISO}</p>;
}

export function IndependentNotice({ dark = false }: { dark?: boolean }) {
  return (
    <p className={cn("flex gap-3 text-sm leading-relaxed", dark ? "text-primary-foreground/65" : "text-muted-foreground")}>
      <Building className="mt-0.5 size-5 shrink-0 text-gold-dark" />
      A Alpha7 Imóveis é uma imobiliária parceira independente. Este não é o site oficial das construtoras. Imagens meramente ilustrativas. Informações sujeitas a alteração e disponibilidade.
    </p>
  );
}

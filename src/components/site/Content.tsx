import { Link } from "@tanstack/react-router";
import { ArrowRight, BadgeDollarSign, Building, Landmark, PiggyBank, WalletCards } from "lucide-react";
import seloMcmv from "@/assets/selo-mcmv.png.asset.json";
import { MCMV_AVISO, MCMV_FAIXAS } from "@/config/mcmv";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";

/**
 * Selo informativo do programa federal Minha Casa Minha Vida.
 * O texto do selo é escuro: em superfície escura ele entra dentro de um cartão
 * branco para continuar legível. Proporção original preservada (866x758).
 */
export function SeloMcmv({
  className,
  heightClass = "h-16 md:h-20",
  onDark = false,
}: {
  className?: string;
  heightClass?: string;
  onDark?: boolean;
}) {
  const selo = (
    <img
      src={seloMcmv.url}
      alt="Programa Minha Casa Minha Vida"
      width={866}
      height={758}
      loading="lazy"
      decoding="async"
      className={cn("w-auto", heightClass, className)}
    />
  );
  if (!onDark) return selo;
  return <div className="inline-flex rounded-xl bg-card p-3 shadow-card">{selo}</div>;
}

export function SectionHeading({ eyebrow, title, description, dark = false, center = false }: { eyebrow?: string; title: string; description?: string; dark?: boolean; center?: boolean }) {
  return (
    <div className={cn("max-w-2xl", center && "mx-auto text-center")}>
      {eyebrow && <p className={cn("text-[0.7rem] font-bold uppercase tracking-[0.2em]", dark ? "text-gold-light" : "text-gold-dark")}>{eyebrow}</p>}
      <div className={cn("gold-rule mt-4", center && "mx-auto")} />
      <h2 className={cn("mt-5 whitespace-pre-line text-3xl font-bold leading-[1.12] md:text-[2.5rem]", dark && "text-background")}>{title}</h2>
      {description && <p className={cn("mt-4 text-base leading-7 text-muted-foreground md:text-lg", dark && "text-background/70")}>{description}</p>}
    </div>
  );
}

const features = [
  {
    icon: BadgeDollarSign,
    title: "Faixas de renda",
    text: "O programa atende diferentes rendas familiares. A Alpha7 ajuda você a entender as regras e o enquadramento do seu perfil.",
  },
  {
    icon: PiggyBank,
    title: "Subsídio e entrada",
    text: "Conforme a faixa e as regras vigentes, o programa pode reduzir parte do valor do imóvel. A entrada pode ser parcelada durante a obra.",
  },
  {
    icon: WalletCards,
    title: "Uso do FGTS",
    text: "O saldo do FGTS pode ser usado na entrada ou na amortização, desde que você atenda às condições exigidas para a operação.",
  },
  {
    icon: Landmark,
    title: "Financiamento Caixa",
    text: "A contratação passa pela análise da instituição financeira. Orientamos você nos documentos e nas etapas, sem prometer aprovação.",
  },
];

export function McmvCards() {
  return (
    <div className="grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
      {features.map(({ icon: Icon, title, text }, index) => (
        <article key={title} className="bg-card p-6 md:p-7">
          <div className="flex items-center justify-between">
            <Icon className="size-5 text-gold-dark" />
            <span className="font-display text-sm font-bold text-gold-dark">0{index + 1}</span>
          </div>
          <h3 className="mt-8 text-xl font-bold">{title}</h3>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">{text}</p>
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
    <div className="grid gap-4 sm:grid-cols-2">
      {MCMV_FAIXAS.map((faixa, index) => (
        <article key={faixa.nome} className="border-t border-gold/60 bg-card p-6">
          <div className="flex items-center gap-4">
            <span className="font-display text-3xl font-bold text-gold-dark">0{index + 1}</span>
            <div><h3 className="font-bold">{faixa.nome}</h3><p className="text-sm font-semibold text-gold-dark">{faixa.renda}</p></div>
          </div>
          <p className="mt-4 text-sm leading-6 text-muted-foreground">{faixa.texto}</p>
        </article>
      ))}
    </div>
  );
}

export function McmvDisclaimer() {
  return <p className="border-l-2 border-gold bg-card p-4 text-sm leading-6 text-muted-foreground"><strong className="text-foreground">Atenção:</strong> {MCMV_AVISO}</p>;
}

export function IndependentNotice({ dark = false }: { dark?: boolean }) {
  return (
    <p className={cn("flex gap-3 text-xs leading-6", dark ? "text-background/60" : "text-muted-foreground")}>
      <Building className={cn("mt-0.5 size-4 shrink-0", dark ? "text-gold-light" : "text-gold-dark")} />
      A Alpha7 Imóveis é uma imobiliária parceira independente. Este não é o site oficial das construtoras. Imagens meramente ilustrativas. Informações sujeitas a alteração e disponibilidade.
    </p>
  );
}

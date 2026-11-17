import { Link } from "@tanstack/react-router";
import { ArrowRight, BedDouble, Building2, MapPin, Ruler } from "lucide-react";
import type { Empreendimento } from "@/lib/imoveis.functions";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function dormsLabel(e: Pick<Empreendimento, "dorms_min" | "dorms_max">) {
  const min = e.dorms_min;
  const max = e.dorms_max;
  if (!min && !max) return "";
  if (min === max || !max) return `${min} dorm${min === 1 ? "" : "s"}`;
  return `${min} a ${max} dorms`;
}

export function areaLabel(e: Pick<Empreendimento, "tipologias">) {
  const areas = (e.tipologias ?? []).map((tipologia) => tipologia.area_m2).filter(Boolean);
  if (!areas.length) return "";
  const min = Math.min(...areas);
  const max = Math.max(...areas);
  return min === max ? `${min} m²` : `${min} a ${max} m²`;
}

export function StatusBadge({ status }: { status: string }) {
  return <span className="rounded-full border border-border bg-background/95 px-3 py-1 text-[0.7rem] font-bold text-foreground shadow-sm">{status}</span>;
}

export function ImovelCard({ e }: { e: Empreendimento }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      <Link to="/imoveis/$slug" params={{ slug: e.slug }} className="block overflow-hidden">
        <div className="relative aspect-[4/3] overflow-hidden bg-muted">
          {e.capa_url && <img src={e.capa_url} alt={`${e.nome}, imagem ilustrativa`} loading="lazy" width={1200} height={900} className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />}
          <div className="absolute left-4 top-4"><StatusBadge status={e.status_obra} /></div>
        </div>
      </Link>
      <div className="flex flex-1 flex-col p-5 md:p-6">
        <p className="flex items-center gap-1.5 text-[0.7rem] font-bold uppercase tracking-[0.12em] text-muted-foreground"><MapPin className="size-3.5 text-gold-dark" />{e.bairro} | {e.cidade}</p>
        <h3 className="mt-3 text-[1.35rem] font-bold leading-tight"><Link to="/imoveis/$slug" params={{ slug: e.slug }} className="hover:text-gold-dark">{e.nome}</Link></h3>
        <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground">
          {dormsLabel(e) && <span className="inline-flex items-center gap-1.5"><BedDouble className="size-4 text-gold-dark" />{dormsLabel(e)}</span>}
          {areaLabel(e) && <span className="inline-flex items-center gap-1.5"><Ruler className="size-4 text-gold-dark" />{areaLabel(e)}</span>}
        </div>
        {e.construtora && <p className="mt-4 inline-flex items-center gap-1.5 text-xs text-muted-foreground"><Building2 className="size-3.5" />Construtora: <strong className="font-semibold text-foreground">{e.construtora.nome}</strong></p>}
        <div className="mt-auto pt-6">
          <Link to="/imoveis/$slug" params={{ slug: e.slug }} hash="atendimento" className={cn(buttonVariants({ variant: "default", size: "lg" }), "w-full")}>Quero atendimento</Link>
          <Link to="/imoveis/$slug" params={{ slug: e.slug }} className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-gold-dark hover:underline">Ver detalhes<ArrowRight className="size-4" /></Link>
        </div>
      </div>
    </article>
  );
}

import { Link } from "@tanstack/react-router";
import { BedDouble, Building2, MapPin, Ruler } from "lucide-react";
import type { Empreendimento } from "@/lib/imoveis.functions";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function dormsLabel(e: Pick<Empreendimento, "dorms_min" | "dorms_max">) {
  const a = e.dorms_min, b = e.dorms_max;
  if (!a && !b) return "";
  if (a === b || !b) return `${a} dorm${a === 1 ? "" : "s"}`;
  return `${a} a ${b} dorms`;
}

export function areaLabel(e: Pick<Empreendimento, "tipologias">) {
  const areas = (e.tipologias ?? []).map((t) => t.area_m2).filter(Boolean);
  if (!areas.length) return "";
  const min = Math.min(...areas), max = Math.max(...areas);
  return min === max ? `${min} m²` : `${min} a ${max} m²`;
}

export function StatusBadge({ status }: { status: string }) {
  return <span className="rounded-full border border-primary/30 bg-background/95 px-3 py-1 text-xs font-bold text-gold-dark shadow-sm">{status}</span>;
}

export function ImovelCard({ e }: { e: Empreendimento }) {
  return (
    <article className="group overflow-hidden rounded-xl border border-border bg-card shadow-card transition-transform duration-300 hover:-translate-y-1">
      <Link to="/imoveis/$slug" params={{ slug: e.slug }} className="block">
        <div className="relative aspect-[4/3] overflow-hidden bg-muted">
          {e.capa_url && <img src={e.capa_url} alt={`${e.nome}, imagem ilustrativa`} loading="lazy" width={1200} height={900} className="size-full object-cover transition-transform duration-500 group-hover:scale-105" />}
          <div className="absolute left-3 top-3"><StatusBadge status={e.status_obra} /></div>
        </div>
      </Link>
      <div className="p-5">
        <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-muted-foreground"><MapPin className="size-3.5 text-gold-dark" />{e.bairro} · {e.zona}</p>
        <h3 className="mt-3 text-xl font-bold leading-snug"><Link to="/imoveis/$slug" params={{ slug: e.slug }} className="hover:text-gold-dark">{e.nome}</Link></h3>
        <div className="mt-4 flex flex-wrap gap-2 text-xs font-medium text-muted-foreground">
          {dormsLabel(e) && <span className="inline-flex items-center gap-1.5 rounded-full bg-muted px-2.5 py-1.5"><BedDouble className="size-3.5" />{dormsLabel(e)}</span>}
          {areaLabel(e) && <span className="inline-flex items-center gap-1.5 rounded-full bg-muted px-2.5 py-1.5"><Ruler className="size-3.5" />{areaLabel(e)}</span>}
          {e.construtora && <span className="inline-flex items-center gap-1.5 rounded-full bg-muted px-2.5 py-1.5"><Building2 className="size-3.5" />{e.construtora.nome}</span>}
        </div>
        <Link to="/imoveis/$slug" params={{ slug: e.slug }} className={cn(buttonVariants({ variant: "default" }), "mt-5 h-11 w-full")}>Consultar condições</Link>
      </div>
    </article>
  );
}

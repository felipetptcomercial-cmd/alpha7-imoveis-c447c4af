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
  return <span className="rounded-full bg-accent px-2.5 py-1 text-xs font-bold text-accent-foreground">{status}</span>;
}

export function ImovelCard({ e }: { e: Empreendimento }) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-border bg-card shadow-card">
      <Link to="/imoveis/$slug" params={{ slug: e.slug }} className="block">
        <div className="relative aspect-[16/10] overflow-hidden bg-muted">
          {e.capa_url && <img src={e.capa_url} alt={e.nome} loading="lazy" width={1200} height={630} className="size-full object-cover transition-transform duration-500 group-hover:scale-105" />}
          <div className="absolute left-3 top-3"><StatusBadge status={e.status_obra} /></div>
        </div>
      </Link>
      <div className="space-y-3 p-4">
        <p className="flex items-center gap-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground"><MapPin className="size-3.5" />{e.bairro} · {e.zona}</p>
        <h3 className="text-lg font-bold leading-snug"><Link to="/imoveis/$slug" params={{ slug: e.slug }}>{e.nome}</Link></h3>
        <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground">
          {dormsLabel(e) && <span className="inline-flex items-center gap-1"><BedDouble className="size-4" />{dormsLabel(e)}</span>}
          {areaLabel(e) && <span className="inline-flex items-center gap-1"><Ruler className="size-4" />{areaLabel(e)}</span>}
          {e.construtora && <span className="inline-flex items-center gap-1"><Building2 className="size-4" />{e.construtora.nome}</span>}
        </div>
        <Link to="/imoveis/$slug" params={{ slug: e.slug }} className={cn(buttonVariants({ variant: "default" }), "h-11 w-full rounded-xl")}>Consultar condições</Link>
      </div>
    </article>
  );
}

import { DORMS, STATUS_OBRA, TIPOS, ZONAS, type CatalogFilters } from "@/lib/catalog-filters";
import { cn } from "@/lib/utils";

type FilterKey = keyof CatalogFilters;

export function EmpreendimentoFilters({ filters, onChange }: { filters: CatalogFilters; onChange: (filters: CatalogFilters) => void }) {
  function update<K extends FilterKey>(key: K, value: NonNullable<CatalogFilters[K]>) {
    onChange({ ...filters, [key]: filters[key] === value ? undefined : value });
  }

  return (
    <div className="space-y-5 border-y border-border py-6">
      <FilterRow label="Tipo" options={TIPOS} current={filters.tipo} onSelect={(value) => update("tipo", value)} />
      <FilterRow label="Região" options={ZONAS} current={filters.zona} onSelect={(value) => update("zona", value)} />
      <FilterRow label="Dormitórios" options={DORMS} current={filters.dorms} onSelect={(value) => update("dorms", value)} />
      <FilterRow label="Obra" options={STATUS_OBRA} current={filters.status} onSelect={(value) => update("status", value)} />
    </div>
  );
}

function FilterRow<T extends string>({ label, options, current, onSelect }: { label: string; options: readonly T[]; current: T | undefined; onSelect: (value: T) => void }) {
  return (
    <div className="flex flex-col gap-3 md:flex-row md:items-center">
      <span className="w-28 shrink-0 text-xs font-bold uppercase tracking-[0.12em] text-muted-foreground">{label}</span>
      <div role="group" aria-label={`Filtrar por ${label.toLowerCase()}`} className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 md:flex-wrap">
        {options.map((option) => (
          <button key={option} type="button" aria-pressed={current === option} onClick={() => onSelect(option)} className={cn("shrink-0 rounded-full border px-4 py-2 text-sm font-semibold transition-colors", current === option ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card hover:border-gold-dark")}>
            {option}{label === "Dormitórios" ? ` dorm${option === "1" ? "" : "s"}` : ""}
          </button>
        ))}
      </div>
    </div>
  );
}

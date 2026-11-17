import { useState } from "react";
import { useRouter } from "@tanstack/react-router";
import { RotateCcw } from "lucide-react";

export function CatalogLoadNotice() {
  const router = useRouter();
  const [busy, setBusy] = useState(false);

  async function retry() {
    setBusy(true);
    try {
      await router.invalidate();
    } finally {
      setBusy(false);
    }
  }

  return (
    <div role="alert" className="flex flex-col gap-4 rounded-xl border border-gold/40 bg-secondary p-5 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <p className="font-semibold">Não foi possível atualizar a lista de empreendimentos.</p>
        <p className="mt-1 text-sm leading-6 text-muted-foreground">O restante da página continua disponível. Tente novamente ou prossiga para o atendimento.</p>
      </div>
      <button type="button" onClick={retry} disabled={busy} className="inline-flex shrink-0 items-center justify-center gap-2 rounded-md border border-gold-dark px-4 py-2 text-sm font-semibold text-gold-dark hover:bg-card disabled:opacity-60">
        <RotateCcw className="size-4" />{busy ? "Tentando..." : "Tentar novamente"}
      </button>
    </div>
  );
}

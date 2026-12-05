import { createFileRoute } from "@tanstack/react-router";
import { listEmpreendimentos } from "@/lib/imoveis.functions";
import { buildLlmsTxt } from "@/lib/llms-txt";

export const Route = createFileRoute("/llms.txt")({
  server: {
    handlers: {
      GET: async () => {
        const { items } = await listEmpreendimentos();
        return new Response(buildLlmsTxt(items ?? []), {
          headers: {
            "Content-Type": "text/plain; charset=utf-8",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});

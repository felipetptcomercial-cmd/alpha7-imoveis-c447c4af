import { createFileRoute } from "@tanstack/react-router";
import { listSlugs } from "@/lib/imoveis.functions";

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const origin = new URL(request.url).origin;
        const data = await listSlugs();
        const urls = [
          "/",
          "/imoveis",
          "/minha-casa-minha-vida",
          "/como-comprar",
          "/sobre",
          "/privacidade",
          ...(data ?? []).map((d) => `/imoveis/${d.slug}`),
        ];
        const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.map((u) => `<url><loc>${origin}${u}</loc></url>`).join("")}</urlset>`;
        return new Response(xml, { headers: { "Content-Type": "application/xml" } });
      },
    },
  },
});

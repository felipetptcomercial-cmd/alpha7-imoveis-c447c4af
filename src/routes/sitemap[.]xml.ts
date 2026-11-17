import { createFileRoute } from "@tanstack/react-router";
import { listSlugs } from "@/lib/imoveis.functions";

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const origin = "https://alpha7-imoveis.lovable.app";
        const data = await listSlugs();
        const urls = [
          "/",
          "/imoveis",
          "/minha-casa-minha-vida",
          "/como-comprar",
          "/sobre",
          "/contato",
          "/privacidade",
          ...(data ?? []).map((item) => `/imoveis/${item.slug}`),
        ];
        const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.map((url) => `<url><loc>${origin}${url}</loc></url>`).join("")}</urlset>`;
        return new Response(xml, { headers: { "Content-Type": "application/xml" } });
      },
    },
  },
});

import { createFileRoute } from "@tanstack/react-router";
import { listSlugs } from "@/lib/imoveis.functions";
import { SITE } from "@/config/site";

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const origin = SITE.url;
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

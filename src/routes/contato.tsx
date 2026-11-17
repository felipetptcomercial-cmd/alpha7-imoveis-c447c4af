import { createFileRoute } from "@tanstack/react-router";
import { ContactSection } from "@/components/site/ContactSection";
import { CatalogLoadNotice } from "@/components/site/CatalogLoadNotice";
import { loadPublicCatalog } from "@/lib/public-loaders";
import { SITE } from "@/config/site";

export const Route = createFileRoute("/contato")({
  loader: () => loadPublicCatalog(),
  head: ({ loaderData }) => {
    const origin = loaderData?.origin ?? "";
    const title = `Contato e atendimento | ${SITE.name}`;
    const description = "Fale com um consultor Alpha7 pelo formulário. Atendimento presencial e online a partir do escritório na Rua Antônio Moura Andrade, 46, São Paulo.";
    const image = `${origin}/images/alpha7-share.jpg`;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:url", content: `${origin}/contato` },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
        ...(origin ? [{ property: "og:image", content: image }, { name: "twitter:image", content: image }] : []),
      ],
      links: [{ rel: "canonical", href: `${origin}/contato` }],
    };
  },
  component: ContatoPage,
});

function ContatoPage() {
  const { items, loadError } = Route.useLoaderData();
  return (
    <>
      <section className="bg-graphite text-background">
        <div className="site-container py-14 md:py-20">
          <p className="text-[0.7rem] font-bold uppercase tracking-[0.2em] text-gold-light">Atendimento Alpha7</p>
          <div className="gold-rule mt-4" />
          <h1 className="mt-5 max-w-3xl text-4xl font-bold leading-tight md:text-5xl">Uma conversa para entender o que você procura</h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-background/70">Envie seus dados e suas preferências. Um consultor vai retornar com orientação sobre opções, programa e próximos passos.</p>
        </div>
      </section>
      {loadError && <div className="site-container pt-8"><CatalogLoadNotice /></div>}
      <ContactSection empreendimentos={items} />
    </>
  );
}

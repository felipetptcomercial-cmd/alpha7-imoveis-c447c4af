// Dados estruturados (schema.org em JSON-LD) para Google e buscadores de IA.
// Entram no <head> pelo campo "script:ld+json" do head() das rotas.
import { SITE } from "@/config/site";
import { areaRangeLabel } from "@/lib/area";
import type { Empreendimento } from "@/lib/imoveis.functions";

export const AGENT_ID = `${SITE.url}/#imobiliaria`;
export const WEBSITE_ID = `${SITE.url}/#site`;

const abs = (url?: string | null) =>
  !url ? undefined : /^https?:\/\//.test(url) ? url : `${SITE.url}${url}`;

/** Imobiliária (aparece em todas as páginas). */
export function realEstateAgentLd() {
  const e = SITE.enderecoPartes;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "RealEstateAgent",
        "@id": AGENT_ID,
        name: SITE.name,
        url: `${SITE.url}/`,
        logo: abs(SITE.logoUrl),
        image: `${SITE.url}/images/alpha7-share.jpg`,
        description: SITE.description,
        telephone: SITE.telefone,
        taxID: SITE.cnpj,
        identifier: {
          "@type": "PropertyValue",
          propertyID: "CRECI",
          value: SITE.creci.replace(/^CRECI\s*/, ""),
        },
        address: {
          "@type": "PostalAddress",
          streetAddress: `${e.rua}, ${e.bairro}`,
          addressLocality: e.cidade,
          addressRegion: e.estado,
          postalCode: e.cep,
          addressCountry: e.pais,
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: SITE.geo.latitude,
          longitude: SITE.geo.longitude,
        },
        hasMap: `https://www.google.com/maps/search/?api=1&query=${SITE.geo.latitude},${SITE.geo.longitude}`,
        areaServed: { "@type": "City", name: "São Paulo" },
        knowsAbout: [
          "Minha Casa Minha Vida",
          "Apartamentos novos",
          "Imóveis usados",
          "Financiamento imobiliário",
        ],
        sameAs: [SITE.instagram],
      },
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: `${SITE.url}/`,
        name: SITE.name,
        inLanguage: "pt-BR",
        publisher: { "@id": AGENT_ID },
      },
    ],
  };
}

/** Ficha do empreendimento + caminho de navegação. */
export function empreendimentoLd(item: Empreendimento, description: string) {
  const url = `${SITE.url}/imoveis/${item.slug}`;
  const images = [item.capa_url, ...(item.galeria ?? [])].map(abs).filter((v): v is string => !!v);
  const area = areaRangeLabel(item.tipologias);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ApartmentComplex",
        "@id": `${url}#empreendimento`,
        name: item.nome,
        url,
        description,
        ...(images.length ? { image: images.slice(0, 6) } : {}),
        address: {
          "@type": "PostalAddress",
          ...(item.endereco ? { streetAddress: item.endereco } : {}),
          addressLocality: item.cidade,
          addressRegion: "SP",
          addressCountry: "BR",
        },
        containedInPlace: { "@type": "Place", name: `${item.bairro}, ${item.cidade}` },
        ...(item.lazer?.length
          ? {
              amenityFeature: item.lazer.map((name) => ({
                "@type": "LocationFeatureSpecification",
                name,
                value: true,
              })),
            }
          : {}),
        additionalProperty: [
          { "@type": "PropertyValue", name: "Status da obra", value: item.status_obra },
          ...(item.construtora
            ? [{ "@type": "PropertyValue", name: "Construtora", value: item.construtora.nome }]
            : []),
          ...(item.programa
            ? [{ "@type": "PropertyValue", name: "Programa", value: item.programa }]
            : []),
          ...(area ? [{ "@type": "PropertyValue", name: "Metragem", value: area }] : []),
          ...(item.previsao_entrega
            ? [
                {
                  "@type": "PropertyValue",
                  name: "Previsão de entrega",
                  value: item.previsao_entrega,
                },
              ]
            : []),
        ],
        provider: { "@id": AGENT_ID },
      },
      breadcrumbLd([
        { name: "Início", url: `${SITE.url}/` },
        { name: "Imóveis", url: `${SITE.url}/imoveis` },
        { name: item.nome, url },
      ]),
    ],
  };
}

export function breadcrumbLd(items: { name: string; url: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: it.url,
    })),
  };
}

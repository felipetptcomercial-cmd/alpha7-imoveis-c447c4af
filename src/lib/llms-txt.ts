// Conteúdo do /llms.txt: resumo da imobiliária em Markdown para buscadores de IA.
// Formato proposto em https://llmstxt.org (adoção ainda não confirmada por todos os buscadores).
import { SITE } from "@/config/site";
import { areaRangeLabel } from "@/lib/area";
import type { Empreendimento } from "@/lib/imoveis.functions";

export function buildLlmsTxt(
  items: Pick<
    Empreendimento,
    | "slug"
    | "nome"
    | "bairro"
    | "cidade"
    | "status_obra"
    | "programa"
    | "tipologias"
    | "construtora"
  >[],
) {
  const linha = (item: (typeof items)[number]) => {
    const area = areaRangeLabel(item.tipologias);
    const extras = [
      item.status_obra,
      item.programa,
      area,
      item.construtora ? `construtora ${item.construtora.nome}` : "",
    ]
      .filter(Boolean)
      .join(", ");
    return `- [${item.nome} (${item.bairro}, ${item.cidade})](${SITE.url}/imoveis/${item.slug}): ${extras}`;
  };
  return [
    `# ${SITE.name}`,
    "",
    `> Imobiliária independente em Itaquera, Zona Leste de São Paulo (${SITE.creci}). Vende apartamentos novos e imóveis usados em São Paulo, com as mesmas condições da construtora, e orienta compradores sobre o programa Minha Casa Minha Vida, FGTS e financiamento. Atendimento sem custo para o comprador.`,
    "",
    `- Endereço: ${SITE.endereco}`,
    `- Telefone: ${SITE.telefone}`,
    `- CNPJ: ${SITE.cnpj}`,
    `- Instagram: ${SITE.instagram}`,
    "- A Alpha7 é parceira das construtoras e não é o site oficial delas. Preços, condições e disponibilidade dependem de análise de crédito e mudam sem aviso; confirme com um consultor.",
    "",
    "## Páginas principais",
    "",
    `- [Imóveis à venda](${SITE.url}/imoveis): catálogo com filtros por região, dormitórios, tipo e estágio da obra`,
    `- [Minha Casa Minha Vida](${SITE.url}/minha-casa-minha-vida): faixas de renda, documentos, subsídio, FGTS e financiamento Caixa`,
    `- [Como comprar](${SITE.url}/como-comprar): passo a passo da simulação até as chaves`,
    `- [Sobre a Alpha7](${SITE.url}/sobre): quem somos e como trabalhamos`,
    `- [Contato](${SITE.url}/contato): formulário, telefone e endereço do escritório`,
    "",
    "## Empreendimentos",
    "",
    ...(items.length ? items.map(linha) : ["- Consulte o catálogo em " + `${SITE.url}/imoveis`]),
    "",
    "## Opcional",
    "",
    `- [Política de privacidade](${SITE.url}/privacidade)`,
    "",
  ].join("\n");
}

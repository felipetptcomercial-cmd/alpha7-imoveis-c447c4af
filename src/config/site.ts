// Configuração central da marca e dos dados públicos da empresa.
export const SITE = {
  name: "Alpha7 Imóveis",
  /** Domínio oficial (usado no sitemap e no robots.txt). */
  url: "https://alpha7imoveissp.com.br",
  creci: "CRECI 046346-J",
  instagram: "https://www.instagram.com/alpha7.imoveis",
  telefone: "+55 11 5197-9944",
  telefoneHref: "tel:+551151979944",
  cnpj: "55.087.757/0001-56",
  /** Endereço completo, igual ao do Perfil da Empresa no Google. */
  endereco: "Rua Antônio Moura Andrade, 46, Vila Brasil, Itaquera, São Paulo/SP, CEP 08210-660",
  /** Versão curta para a faixa do topo. */
  enderecoCurto: "Rua Antônio Moura Andrade, 46, Itaquera, São Paulo/SP",
  /** Partes do endereço usadas nos dados estruturados (schema.org). */
  enderecoPartes: {
    rua: "Rua Antônio Moura Andrade, 46",
    bairro: "Vila Brasil, Itaquera",
    cidade: "São Paulo",
    estado: "SP",
    cep: "08210-660",
    pais: "BR",
  },
  geo: { latitude: -23.528571, longitude: -46.446007 },
  /** Logo em WebP (~50 KB). O PNG antigo tinha ~590 KB. */
  logoUrl: "/images/logo-alpha7-dourada.webp",
  description:
    "Imóveis novos e usados em São Paulo com as mesmas condições da construtora. Orientação sobre Minha Casa Minha Vida e atendimento sem custo por formulário.",
} as const;

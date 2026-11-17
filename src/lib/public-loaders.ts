import { getEmpreendimento, getOrigin, listEmpreendimentos } from "@/lib/imoveis.functions";

export async function loadPublicCatalog() {
  try {
    return { ...(await listEmpreendimentos()), loadError: false };
  } catch (error) {
    console.warn("Catálogo temporariamente indisponível", error);
    return { items: [], origin: "", loadError: true };
  }
}

export async function loadPublicOrigin() {
  try {
    return await getOrigin();
  } catch (error) {
    console.warn("Origem pública temporariamente indisponível", error);
    return "";
  }
}

export async function loadPublicEmpreendimento(slug: string) {
  try {
    return { ...(await getEmpreendimento({ data: { slug } })), loadError: false };
  } catch (error) {
    console.warn("Empreendimento temporariamente indisponível", error);
    return { item: null, similares: [], opcoes: [], origin: "", loadError: true };
  }
}

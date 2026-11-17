import { beforeEach, describe, expect, it, vi } from "vitest";
import { getEmpreendimento, getOrigin, listEmpreendimentos } from "./imoveis.functions";
import { loadPublicCatalog, loadPublicEmpreendimento, loadPublicOrigin } from "./public-loaders";

vi.mock("./imoveis.functions", () => ({
  getEmpreendimento: vi.fn(),
  getOrigin: vi.fn(),
  listEmpreendimentos: vi.fn(),
}));

beforeEach(() => {
  vi.resetAllMocks();
  vi.spyOn(console, "warn").mockImplementation(() => undefined);
});

describe("Carregamentos públicos resilientes", () => {
  it("mantém a página do catálogo utilizável quando a rede falha", async () => {
    vi.mocked(listEmpreendimentos).mockRejectedValue(new TypeError("Failed to fetch"));
    await expect(loadPublicCatalog()).resolves.toEqual({ items: [], origin: "", loadError: true });
  });

  it("mantém as páginas institucionais quando a origem dos metadados não carrega", async () => {
    vi.mocked(getOrigin).mockRejectedValue(new TypeError("Failed to fetch"));
    await expect(loadPublicOrigin()).resolves.toBe("");
  });

  it("distingue falha de rede de um empreendimento inexistente", async () => {
    vi.mocked(getEmpreendimento).mockRejectedValue(new TypeError("Failed to fetch"));
    const result = await loadPublicEmpreendimento("residencial-exemplo");
    expect(result.loadError).toBe(true);
    expect(result.item).toBeNull();
  });
});

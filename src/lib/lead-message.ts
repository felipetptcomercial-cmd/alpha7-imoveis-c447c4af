export type LeadPreferences = {
  mensagem?: string | undefined;
  regiao?: string | undefined;
  dormitorios?: string | undefined;
  renda?: string | undefined;
};

/** Preferências entram somente na observação, sem novos campos no banco. */
export function buildLeadMessage(preferences: LeadPreferences): string {
  return [
    preferences.mensagem?.trim(),
    preferences.regiao?.trim() ? `Região ou bairro de interesse: ${preferences.regiao.trim()}` : "",
    preferences.dormitorios ? `Dormitórios desejados: ${preferences.dormitorios}` : "",
    preferences.renda ? `Faixa de renda familiar informada: ${preferences.renda}` : "",
  ].filter(Boolean).join("\n").slice(0, 2000);
}

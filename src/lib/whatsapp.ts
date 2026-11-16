import { SITE } from "@/config/site";

const ALPHA = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
export function genRefCode(): string {
  let s = "";
  const arr = new Uint32Array(4);
  crypto.getRandomValues(arr);
  for (const n of arr) s += ALPHA[n % ALPHA.length];
  return `A7-${s}`;
}

export function waLink(message: string, number: string = SITE.WHATSAPP_NUMBER) {
  return `https://wa.me/${number.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`;
}

export function waMessage(opts: { empreendimento?: string | undefined; ref?: string | undefined; extra?: string | undefined }) {
  const parts = ["Olá, Alpha7! Vim pelo site."];
  if (opts.empreendimento) parts.push(`Tenho interesse no ${opts.empreendimento}.`);
  else parts.push("Quero conhecer opções de apartamento.");
  if (opts.extra) parts.push(opts.extra);
  if (opts.ref) parts.push(`(Ref: ${opts.ref})`);
  return parts.join(" ");
}

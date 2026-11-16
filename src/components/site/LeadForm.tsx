import { useRef, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { Link } from "@tanstack/react-router";
import { CheckCircle2 } from "lucide-react";
import { submitLead } from "@/lib/leads.functions";
import { maskPhoneBR, normalizePhoneBR } from "@/lib/phone";
import { getAttribution, getSessionRef, trackWhatsappClick } from "@/lib/tracking";
import { waLink, waMessage } from "@/lib/whatsapp";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { WhatsAppIcon } from "./WhatsAppLink";
import { cn } from "@/lib/utils";

type Props = { empreendimento?: { id: string; nome: string }; title?: string; subtitle?: string };

export function LeadForm({ empreendimento, title = "Receber plantas e condições no WhatsApp", subtitle = "Prefere que a gente te chame? Deixe seu contato." }: Props) {
  const send = useServerFn(submitLead);
  const startedAt = useRef(Date.now());
  const [nome, setNome] = useState("");
  const [tel, setTel] = useState("");
  const [email, setEmail] = useState("");
  const [optin, setOptin] = useState(false);
  const [hp, setHp] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [done, setDone] = useState<{ ref: string; saved: boolean } | null>(null);

  async function onSubmit(ev: React.FormEvent) {
    ev.preventDefault();
    if (busy) return;
    setErr(null);
    if (nome.trim().length < 2) return setErr("Informe seu nome.");
    if (!normalizePhoneBR(tel)) return setErr("WhatsApp inválido. Use DDD + número (10 ou 11 dígitos).");
    setBusy(true);
    const fallbackRef = getSessionRef();
    try {
      const r = await send({ data: { nome, telefone: tel, email: email || undefined, empreendimento_id: empreendimento?.id ?? null, optin_marketing: optin, website: hp, started_at: startedAt.current, ...getAttribution() } });
      if (r.ok) setDone({ ref: r.codigo_ref, saved: true });
      else if ("codigo_ref" in r && r.codigo_ref) setDone({ ref: r.codigo_ref, saved: false });
      else { setErr(r.error); setBusy(false); }
    } catch {
      setDone({ ref: fallbackRef, saved: false });
    }
  }

  if (done) {
    const href = waLink(waMessage({ empreendimento: empreendimento?.nome, ref: done.ref, extra: `Meu nome é ${nome.trim()}.` }));
    return (
      <div className="rounded-2xl border border-border bg-card p-6 text-center shadow-card">
        <CheckCircle2 className="mx-auto size-10 text-success" />
        <h3 className="mt-3 text-xl font-bold">{done.saved ? "Recebemos seu contato!" : "Quase lá!"}</h3>
        <p className="mt-1 text-sm text-muted-foreground">
          {done.saved ? "Um consultor vai falar com você em breve." : "Não conseguimos registrar agora, mas você pode falar direto com a gente."} Código: <strong>{done.ref}</strong>
        </p>
        <a href={href} target="_blank" rel="noopener" onClick={() => trackWhatsappClick(empreendimento?.id)} className={cn(buttonVariants({ variant: "whatsapp", size: "xl" }), "mt-5 w-full")}>
          <WhatsAppIcon />Continuar no WhatsApp
        </a>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4 rounded-2xl border border-border bg-card p-5 shadow-card md:p-6" noValidate>
      <div>
        <h3 className="text-xl font-bold">{title}</h3>
        <p className="text-sm text-muted-foreground">{subtitle}</p>
      </div>
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label>Website<input tabIndex={-1} autoComplete="off" value={hp} onChange={(e) => setHp(e.target.value)} /></label>
      </div>
      <div className="space-y-1.5"><Label htmlFor="lf-nome">Nome</Label><Input id="lf-nome" className="h-11" autoComplete="name" value={nome} onChange={(e) => setNome(e.target.value)} required /></div>
      <div className="space-y-1.5"><Label htmlFor="lf-tel">WhatsApp</Label><Input id="lf-tel" className="h-11" inputMode="tel" autoComplete="tel-national" placeholder="(11) 90000-0000" value={tel} onChange={(e) => setTel(maskPhoneBR(e.target.value))} required /></div>
      <div className="space-y-1.5"><Label htmlFor="lf-email">E-mail <span className="text-muted-foreground">(opcional)</span></Label><Input id="lf-email" type="email" className="h-11" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} /></div>
      <label className="flex items-start gap-2 text-sm"><input type="checkbox" className="mt-1 size-4 accent-primary" checked={optin} onChange={(e) => setOptin(e.target.checked)} />Quero receber ofertas da Alpha7</label>
      {err && <p role="alert" className="text-sm font-medium text-destructive">{err}</p>}
      <Button type="submit" size="xl" className="w-full" disabled={busy}>{busy ? "Enviando..." : "Prefiro que me liguem"}</Button>
      <p className="text-xs text-muted-foreground">Ao enviar, você concorda com a <Link to="/privacidade" className="underline">Política de Privacidade</Link>.</p>
    </form>
  );
}

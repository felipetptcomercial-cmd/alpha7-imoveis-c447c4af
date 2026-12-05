import { useId, useRef, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { Link } from "@tanstack/react-router";
import { CheckCircle2 } from "lucide-react";
import { submitLead } from "@/lib/leads.functions";
import { buildLeadMessage } from "@/lib/lead-message";
import { maskPhoneBR, normalizePhoneBR } from "@/lib/phone";
import { getAttribution } from "@/lib/tracking";
import { trackLead } from "@/lib/analytics";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type Option = { id: string; nome: string };
type Props = {
  empreendimento?: Option;
  empreendimentos?: Option[];
  title?: string;
  subtitle?: string;
};

const RENDAS = ["até R$ 3.200", "R$ 3.200 a 5.000", "R$ 5.000 a 9.600", "R$ 9.600 a 13.000", "prefiro não informar"];

export function LeadForm({ empreendimento, empreendimentos = [], title = "Quero atendimento", subtitle = "Conte o que você procura. Um consultor vai retornar para entender seu momento e apresentar opções." }: Props) {
  const send = useServerFn(submitLead);
  const uid = useId();
  const startedAt = useRef(Date.now());
  const [nome, setNome] = useState("");
  const [telefone, setTelefone] = useState("");
  const [email, setEmail] = useState("");
  const [empreendimentoId, setEmpreendimentoId] = useState(empreendimento?.id ?? "");
  const [regiao, setRegiao] = useState("");
  const [dormitorios, setDormitorios] = useState("");
  const [renda, setRenda] = useState("");
  const [mensagem, setMensagem] = useState("");
  const [optin, setOptin] = useState(false);
  const [honeypot, setHoneypot] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState<string | null>(null);

  const options = empreendimento && !empreendimentos.some((item) => item.id === empreendimento.id)
    ? [empreendimento, ...empreendimentos]
    : empreendimentos;

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (busy) return;
    setError(null);
    if (nome.trim().length < 2) return setError("Informe seu nome.");
    if (!normalizePhoneBR(telefone)) return setError("Telefone inválido. Use DDD + número com 10 ou 11 dígitos.");
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return setError("Confira o e-mail informado.");
    setBusy(true);
    try {
      const observacao = buildLeadMessage({ mensagem, regiao, dormitorios, renda });
      const result = await send({
        data: {
          nome,
          telefone,
          email: email || undefined,
          empreendimento_id: empreendimentoId || null,
          mensagem: observacao || undefined,
          optin_marketing: optin,
          website: honeypot,
          started_at: startedAt.current,
          ...getAttribution(),
        },
      });
      if (result.ok) {
        trackLead({ codigo: result.codigo_ref, empreendimento: options.find((item) => item.id === empreendimentoId)?.nome });
        setDone(result.codigo_ref);
      }
      else {
        setError(result.error);
        setBusy(false);
      }
    } catch {
      setError("Não foi possível enviar agora. Confira sua conexão e tente novamente.");
      setBusy(false);
    }
  }

  if (done) {
    return (
      <div className="rounded-xl border border-border bg-card p-7 text-left shadow-card md:p-8" role="status">
        <CheckCircle2 className="size-9 text-success" />
        <h3 className="mt-5 text-2xl font-bold">Recebemos seu contato.</h3>
        <p className="mt-3 leading-7 text-muted-foreground">Um consultor vai te retornar para entender o que você procura e orientar os próximos passos.</p>
        <p className="mt-6 border-t border-border pt-5 text-sm text-muted-foreground">Código de referência<br /><strong className="mt-1 block font-display text-xl tracking-wide text-foreground">{done}</strong></p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5 rounded-xl border border-border bg-card p-5 shadow-card md:p-7" noValidate>
      <div>
        <p className="text-[0.7rem] font-bold uppercase tracking-[0.18em] text-gold-dark">Atendimento sem custo</p>
        <h3 className="mt-2 text-2xl font-bold">{title}</h3>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">{subtitle}</p>
      </div>
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label>Website<input tabIndex={-1} autoComplete="off" value={honeypot} onChange={(event) => setHoneypot(event.target.value)} /></label>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field id={`${uid}-nome`} label="Nome*" className="sm:col-span-2">
          <Input id={`${uid}-nome`} className="h-11" autoComplete="name" maxLength={120} value={nome} onChange={(event) => setNome(event.target.value)} required />
        </Field>
        <Field id={`${uid}-telefone`} label="Telefone*">
          <Input id={`${uid}-telefone`} className="h-11" inputMode="tel" autoComplete="tel-national" placeholder="DDD + número" maxLength={16} value={telefone} onChange={(event) => setTelefone(maskPhoneBR(event.target.value))} required />
        </Field>
        <Field id={`${uid}-email`} label="E-mail, opcional">
          <Input id={`${uid}-email`} type="email" className="h-11" autoComplete="email" maxLength={200} value={email} onChange={(event) => setEmail(event.target.value)} />
        </Field>
        <Field id={`${uid}-empreendimento`} label="Empreendimento de interesse, opcional" className="sm:col-span-2">
          <select id={`${uid}-empreendimento`} className="form-control" value={empreendimentoId} onChange={(event) => setEmpreendimentoId(event.target.value)}>
            <option value="">Ainda não escolhi</option>
            {options.map((item) => <option key={item.id} value={item.id}>{item.nome}</option>)}
          </select>
        </Field>
      </div>

      <fieldset className="border-t border-border pt-5">
        <legend className="pr-3 text-sm font-semibold">Preferências, opcionais</legend>
        <div className="mt-3 grid gap-4 sm:grid-cols-2">
          <Field id={`${uid}-regiao`} label="Bairro ou região" className="sm:col-span-2">
            <Input id={`${uid}-regiao`} className="h-11" maxLength={120} placeholder="Ex.: Penha ou próximo ao trabalho" value={regiao} onChange={(event) => setRegiao(event.target.value)} />
          </Field>
          <Field id={`${uid}-dormitorios`} label="Dormitórios">
            <select id={`${uid}-dormitorios`} className="form-control" value={dormitorios} onChange={(event) => setDormitorios(event.target.value)}>
              <option value="">Sem preferência</option>
              <option value="1 dormitório">1 dormitório</option>
              <option value="2 dormitórios">2 dormitórios</option>
              <option value="3 ou mais dormitórios">3 ou mais dormitórios</option>
            </select>
          </Field>
          <Field id={`${uid}-renda`} label="Faixa de renda familiar">
            <select id={`${uid}-renda`} className="form-control" value={renda} onChange={(event) => setRenda(event.target.value)}>
              <option value="">Prefiro não informar</option>
              {RENDAS.filter((item) => item !== "prefiro não informar").map((item) => <option key={item} value={item}>{item}</option>)}
            </select>
          </Field>
        </div>
        <p className="mt-3 text-xs leading-5 text-muted-foreground">Essas escolhas são incluídas apenas na observação enviada ao consultor.</p>
      </fieldset>

      <Field id={`${uid}-mensagem`} label="Mensagem ou observação, opcional">
        <textarea id={`${uid}-mensagem`} className="form-control min-h-24 resize-y" maxLength={1200} placeholder="Conte seu objetivo ou tire uma dúvida." value={mensagem} onChange={(event) => setMensagem(event.target.value)} />
      </Field>
      <label className="flex items-start gap-2 text-sm leading-6"><input type="checkbox" className="mt-1 size-4 shrink-0 accent-primary" checked={optin} onChange={(event) => setOptin(event.target.checked)} />Quero receber ofertas da Alpha7</label>
      {error && <p role="alert" className="text-sm font-medium text-destructive">{error}</p>}
      <Button type="submit" size="xl" className="w-full" disabled={busy}>{busy ? "Enviando..." : "Quero atendimento"}</Button>
      <p className="text-xs leading-5 text-muted-foreground">Ao enviar, você concorda com a <Link to="/privacidade" className="font-semibold text-gold-dark underline">Política de Privacidade</Link>.</p>
    </form>
  );
}

function Field({ id, label, className = "", children }: { id: string; label: string; className?: string; children: React.ReactNode }) {
  return <div className={`space-y-1.5 ${className}`}><Label htmlFor={id}>{label}</Label>{children}</div>;
}

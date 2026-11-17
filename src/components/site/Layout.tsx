import { Link, useRouterState } from "@tanstack/react-router";
import { Instagram, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { SITE } from "@/config/site";
import { WhatsAppIcon, WhatsAppLink } from "./WhatsAppLink";
import { getSessionRef, trackWhatsappClick } from "@/lib/tracking";
import { waLink, waMessage } from "@/lib/whatsapp";
import { IndependentNotice, ZONAS } from "./Content";

const MENU = [
  { to: "/imoveis", label: "Imóveis" },
  { to: "/minha-casa-minha-vida", label: "Minha Casa Minha Vida" },
  { to: "/como-comprar", label: "Como comprar" },
  { to: "/sobre", label: "Sobre" },
] as const;

export function Logo({ footer = false }: { footer?: boolean }) {
  const image = <img src={SITE.logoUrl} alt={`${SITE.name}, ${SITE.creci}`} className="h-10 w-auto max-w-none" width={120} height={48} />;
  if (footer) return <div className="inline-flex rounded-lg bg-background px-3 py-1.5">{image}</div>;
  return image;
}

function ContactStrip() {
  const message = waMessage({});
  return (
    <div className="bg-graphite text-primary-foreground">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-5 gap-y-1 px-4 py-2 text-[11px] font-medium md:justify-between md:text-xs">
        <div className="flex items-center gap-4">
          <a href={waLink(message)} target="_blank" rel="noopener" onClick={() => trackWhatsappClick()} className="inline-flex items-center gap-1.5 hover:text-gold-light" aria-label={`WhatsApp ${SITE.whatsappDisplay}`}>
            <WhatsAppIcon className="size-3.5" />{SITE.whatsappDisplay}
          </a>
          <a href={SITE.instagram} target="_blank" rel="noopener" className="inline-flex items-center gap-1.5 hover:text-gold-light"><Instagram className="size-3.5" />@alpha7.imoveis</a>
        </div>
        <div className="flex items-center gap-4">
          <Link to="/minha-casa-minha-vida" className="text-gold-light hover:underline">Minha Casa Minha Vida</Link>
          <span className="text-primary-foreground/70">{SITE.creci}</span>
        </div>
      </div>
    </div>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  useEffect(() => setOpen(false), [pathname]);

  return (
    <>
      <ContactStrip />
      <header className="sticky top-0 z-40 border-b border-border/80 bg-background/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2.5">
          <Link to="/" className="flex shrink-0 flex-col items-start leading-tight" aria-label="Alpha7 Imóveis, página inicial">
            <Logo />
            <span className="mt-0.5 text-[10px] font-semibold tracking-wide text-muted-foreground">{SITE.creci}</span>
          </Link>
          <nav aria-label="Menu principal" className="hidden items-center gap-6 lg:flex">
            {MENU.map((item) => <Link key={item.to} to={item.to} className="text-sm font-semibold text-foreground/80 transition-colors hover:text-gold-dark" activeProps={{ className: "text-gold-dark" }}>{item.label}</Link>)}
          </nav>
          <div className="flex items-center gap-2">
            <WhatsAppLink size="sm" className="hidden h-10 px-4 sm:inline-flex">Falar agora</WhatsAppLink>
            <button type="button" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-controls="menu-movel" aria-label={open ? "Fechar menu" : "Abrir menu"} className="flex size-10 items-center justify-center rounded-lg border border-border bg-card lg:hidden">
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>
        {open && (
          <nav id="menu-movel" aria-label="Menu móvel" className="border-t border-border bg-card px-4 py-4 lg:hidden">
            <div className="mx-auto flex max-w-7xl flex-col gap-1">
              {MENU.map((item) => <Link key={item.to} to={item.to} className="rounded-lg px-3 py-3 text-sm font-semibold hover:bg-secondary">{item.label}</Link>)}
              <WhatsAppLink size="lg" className="mt-3 w-full">Falar agora</WhatsAppLink>
            </div>
          </nav>
        )}
      </header>
    </>
  );
}

export function Footer() {
  return (
    <footer className="bg-graphite pb-28 pt-14 text-primary-foreground md:pb-8">
      <div className="mx-auto max-w-7xl px-4">
        <div className="grid gap-10 border-b border-primary-foreground/15 pb-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Logo footer />
            <p className="mt-3 text-sm font-semibold text-gold-light">{SITE.creci}</p>
            <p className="mt-4 text-sm leading-relaxed text-primary-foreground/70">{SITE.endereco}<br />CNPJ: {SITE.cnpj}</p>
            <a href={SITE.instagram} target="_blank" rel="noopener" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold hover:text-gold-light"><Instagram className="size-4" />@alpha7.imoveis</a>
          </div>
          <div>
            <p className="text-sm font-bold text-gold-light">Navegue</p>
            <ul className="mt-4 space-y-2.5 text-sm text-primary-foreground/75">
              {MENU.map((item) => <li key={item.to}><Link to={item.to} className="hover:text-gold-light">{item.label}</Link></li>)}
              <li><Link to="/privacidade" className="hover:text-gold-light">Política de Privacidade</Link></li>
            </ul>
          </div>
          <div>
            <p className="text-sm font-bold text-gold-light">Regiões de atendimento</p>
            <ul className="mt-4 grid grid-cols-2 gap-2.5 text-sm text-primary-foreground/75">
              {ZONAS.map((zona) => <li key={zona}><Link to="/imoveis" search={{ zona }} className="hover:text-gold-light">{zona}</Link></li>)}
            </ul>
          </div>
          <div>
            <p className="text-sm font-bold text-gold-light">Atendimento sem custo</p>
            <p className="mt-4 text-sm leading-relaxed text-primary-foreground/70">Compare apartamentos novos e receba orientação sobre o Minha Casa Minha Vida.</p>
            <WhatsAppLink size="lg" className="mt-5 w-full">Falar com um consultor</WhatsAppLink>
          </div>
        </div>
        <div className="py-7"><IndependentNotice dark /></div>
        <p className="border-t border-primary-foreground/15 pt-6 text-xs text-primary-foreground/50">© {new Date().getFullYear()} {SITE.name} | {SITE.creci} | CNPJ: {SITE.cnpj}</p>
      </div>
    </footer>
  );
}

export function FloatingWhatsApp() {
  const [ref, setRef] = useState("");
  useEffect(() => setRef(getSessionRef()), []);
  const path = useRouterState({ select: (s) => s.location.pathname });
  const raised = path.startsWith("/imoveis/");
  return (
    <a href={waLink(waMessage({ ref }))} target="_blank" rel="noopener" aria-label="Falar no WhatsApp"
      onClick={() => trackWhatsappClick()}
      className={`fixed right-4 z-50 flex size-14 items-center justify-center rounded-full bg-whatsapp text-whatsapp-foreground shadow-card transition-transform hover:scale-105 md:bottom-5 ${raised ? "bottom-24" : "bottom-5"}`}>
      <WhatsAppIcon className="size-7" />
    </a>
  );
}

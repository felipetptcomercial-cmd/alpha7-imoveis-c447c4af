import { Link, useRouterState } from "@tanstack/react-router";
import { Instagram } from "lucide-react";
import { SITE } from "@/config/site";
import { WhatsAppIcon, WhatsAppLink } from "./WhatsAppLink";
import { getSessionRef, trackWhatsappClick } from "@/lib/tracking";
import { waLink, waMessage } from "@/lib/whatsapp";
import { useEffect, useState } from "react";

export function Logo({ light }: { light?: boolean }) {
  if (SITE.logoUrl) return <img src={SITE.logoUrl} alt={SITE.name} className="h-9 w-auto" />;
  return (
    <span className={`font-display text-xl font-extrabold tracking-tight ${light ? "text-primary-foreground" : "text-primary"}`}>
      ALPHA<span className="text-accent">7</span> <span className="font-medium">imóveis</span>
    </span>
  );
}

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
        <Link to="/" className="flex flex-col leading-tight">
          <Logo />
          <span className="text-[11px] font-medium text-muted-foreground">{SITE.creci}</span>
        </Link>
        <nav className="hidden items-center gap-6 text-sm font-medium md:flex">
          <a href="/#imoveis" className="hover:text-primary">Imóveis</a>
          <a href="/#mcmv" className="hover:text-primary">Minha Casa Minha Vida</a>
          <a href="/#sobre" className="hover:text-primary">Sobre</a>
        </nav>
        <WhatsAppLink size="sm" className="h-9 px-3">Falar agora</WhatsAppLink>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="bg-primary-deep pb-28 pt-12 text-primary-foreground/80 md:pb-12">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 md:grid-cols-3">
        <div>
          <Logo light />
          <p className="mt-1 text-sm font-semibold text-accent">{SITE.creci}</p>
          <p className="mt-3 text-sm">Razão social: {SITE.razaoSocial}<br />CNPJ: {SITE.cnpj}<br />Endereço: {SITE.endereco}</p>
        </div>
        <div className="text-sm">
          <p className="font-semibold text-primary-foreground">Links</p>
          <ul className="mt-2 space-y-1">
            <li><a href="/#imoveis" className="hover:text-accent">Empreendimentos</a></li>
            <li><Link to="/privacidade" className="hover:text-accent">Política de Privacidade</Link></li>
            <li><a href={SITE.instagram} target="_blank" rel="noopener" className="inline-flex items-center gap-1 hover:text-accent"><Instagram className="size-4" /> @alpha7.imoveis</a></li>
          </ul>
        </div>
        <p className="text-xs leading-relaxed">
          A Alpha7 Imóveis é uma imobiliária parceira independente. Este não é o site oficial das construtoras. Imagens meramente ilustrativas. Informações sujeitas a alteração e disponibilidade.
        </p>
      </div>
      <p className="mx-auto mt-8 max-w-6xl px-4 text-xs text-primary-foreground/50">© {new Date().getFullYear()} {SITE.name} — {SITE.creci}</p>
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

import { Link, useRouterState } from "@tanstack/react-router";
import { ArrowUpRight, Instagram, MapPin, Menu, Phone, X } from "lucide-react";
import { useEffect, useState } from "react";
import { SITE } from "@/config/site";
import { IndependentNotice } from "./Content";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const MENU = [
  { to: "/imoveis", label: "Imóveis" },
  { to: "/minha-casa-minha-vida", label: "Minha Casa Minha Vida" },
  { to: "/como-comprar", label: "Como comprar" },
  { to: "/sobre", label: "Sobre" },
] as const;

export function Logo({ footer = false }: { footer?: boolean }) {
  return <img src={SITE.logoUrl} alt={`${SITE.name}, ${SITE.creci}`} className={cn("w-auto max-w-none", footer ? "h-14" : "h-11 md:h-12")} width={291} height={100} />;
}

function ContactStrip() {
  return (
    <div className="bg-graphite text-background">
      <div className="site-container flex min-h-9 flex-wrap items-center justify-between gap-x-5 gap-y-1 py-1.5 text-[0.7rem] font-medium">
        <div className="flex items-center gap-2 text-background/75">
          <MapPin className="size-3.5 text-gold-light" />
          <span>Atendimento presencial e online</span>
          <span className="hidden lg:inline">| {SITE.enderecoCurto}</span>
        </div>
        <div className="flex items-center gap-4">
          <Link to="/minha-casa-minha-vida" className="hidden text-gold-light hover:underline sm:inline">Minha Casa Minha Vida</Link>
          <a href={SITE.instagram} target="_blank" rel="noopener" className="inline-flex items-center gap-1.5 hover:text-gold-light" aria-label="Instagram da Alpha7 Imóveis"><Instagram className="size-3.5" />@alpha7.imoveis</a>
          <span className="hidden text-background/60 md:inline">{SITE.creci}</span>
        </div>
      </div>
    </div>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  useEffect(() => setOpen(false), [pathname]);

  return (
    <>
      <ContactStrip />
      <header className="sticky top-0 z-40 border-b border-border/80 bg-background/95 backdrop-blur-md">
        <div className="site-container flex min-h-[4.75rem] items-center justify-between gap-5 py-2.5">
          <Link to="/" className="flex shrink-0 flex-col items-start leading-tight" aria-label="Alpha7 Imóveis, página inicial">
            <Logo />
            <span className="mt-0.5 text-[0.625rem] font-semibold tracking-[0.12em] text-muted-foreground">{SITE.creci}</span>
          </Link>
          <nav aria-label="Menu principal" className="hidden items-center gap-6 lg:flex">
            {MENU.map((item) => <Link key={item.to} to={item.to} className="text-sm font-semibold text-foreground/75 transition-colors hover:text-gold-dark" activeProps={{ className: "text-gold-dark" }}>{item.label}</Link>)}
          </nav>
          <div className="flex items-center gap-2">
            <Link to="/contato" className={cn(buttonVariants({ size: "default" }), "hidden px-5 sm:inline-flex")}>Quero atendimento<ArrowUpRight /></Link>
            <button type="button" onClick={() => setOpen((value) => !value)} aria-expanded={open} aria-controls="menu-movel" aria-label={open ? "Fechar menu" : "Abrir menu"} className="flex size-10 items-center justify-center rounded-md border border-border bg-card lg:hidden">
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>
        {open && (
          <nav id="menu-movel" aria-label="Menu móvel" className="border-t border-border bg-card px-5 py-4 lg:hidden">
            <div className="mx-auto flex max-w-[75rem] flex-col gap-1">
              {MENU.map((item) => <Link key={item.to} to={item.to} className="rounded-md px-3 py-3 text-sm font-semibold hover:bg-secondary">{item.label}</Link>)}
              <Link to="/contato" className={cn(buttonVariants({ size: "lg" }), "mt-3 w-full")}>Quero atendimento</Link>
            </div>
          </nav>
        )}
      </header>
    </>
  );
}

export function Footer() {
  return (
    <footer className="bg-graphite pb-10 pt-16 text-background md:pb-8">
      <div className="site-container">
        <div className="grid gap-12 border-b border-background/15 pb-12 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link to="/" aria-label="Alpha7 Imóveis, página inicial"><Logo footer /></Link>
            <p className="mt-2 text-sm font-semibold text-gold-light">{SITE.creci}</p>
            <p className="mt-5 max-w-sm text-sm leading-7 text-background/65">Apartamentos novos e orientação sobre Minha Casa Minha Vida, com atendimento independente e sem custo para o comprador.</p>
          </div>
          <div className="lg:col-span-2">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-gold-light">Navegue</p>
            <ul className="mt-5 space-y-3 text-sm text-background/70">
              {MENU.map((item) => <li key={item.to}><Link to={item.to} className="hover:text-gold-light">{item.label}</Link></li>)}
              <li><Link to="/contato" className="hover:text-gold-light">Contato</Link></li>
              <li><Link to="/privacidade" className="hover:text-gold-light">Privacidade</Link></li>
            </ul>
          </div>
          <div className="lg:col-span-3">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-gold-light">Escritório</p>
            <p className="mt-5 text-sm leading-7 text-background/70">Atendimento presencial e online<br />{SITE.endereco}</p>
            <a href={SITE.telefoneHref} className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-background/80 hover:text-gold-light"><Phone className="size-4 text-gold-light" />{SITE.telefone}</a>
            <p className="mt-4 text-sm text-background/60">CNPJ: {SITE.cnpj}</p>
            <a href={SITE.instagram} target="_blank" rel="noopener" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold hover:text-gold-light"><Instagram className="size-4" />@alpha7.imoveis</a>
          </div>
          <div className="lg:col-span-3">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-gold-light">Atendimento sem custo</p>
            <p className="mt-5 text-sm leading-7 text-background/65">Conte o que você procura e receba orientação para comparar apartamentos novos.</p>
            <Link to="/contato" className={cn(buttonVariants({ variant: "accent", size: "lg" }), "mt-6 w-full")}>Falar com um consultor<ArrowUpRight /></Link>
          </div>
        </div>
        <div className="py-7"><IndependentNotice dark /></div>
        <p className="border-t border-background/15 pt-6 text-xs leading-6 text-background/45">© {new Date().getFullYear()} {SITE.name} | {SITE.creci} | CNPJ: {SITE.cnpj}</p>
      </div>
    </footer>
  );
}

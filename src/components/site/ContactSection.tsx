import { ExternalLink, Instagram, MapPin } from "lucide-react";
import { SITE } from "@/config/site";
import type { EmpreendimentoOption } from "@/lib/imoveis.functions";
import { LeadForm } from "./LeadForm";
import { SectionHeading } from "./Content";

export function ContactSection({ empreendimentos }: { empreendimentos: EmpreendimentoOption[] }) {
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(SITE.endereco)}`;
  const embedUrl = `https://www.google.com/maps?q=${encodeURIComponent(SITE.endereco)}&output=embed`;

  return (
    <section id="contato" className="scroll-mt-24 border-t border-border bg-card">
      <div className="site-container grid gap-12 py-16 md:py-24 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <SectionHeading eyebrow="Contato" title="Vamos conversar sobre o seu próximo apartamento" description="Preencha o formulário e um consultor vai retornar. Você também pode conhecer nosso escritório ou ser atendido online." />
          <div className="mt-8 space-y-5 border-l border-gold/60 pl-5 text-sm">
            <div>
              <p className="font-bold">Atendimento presencial e online</p>
              <p className="mt-1 flex items-start gap-2 leading-6 text-muted-foreground"><MapPin className="mt-1 size-4 shrink-0 text-gold-dark" />{SITE.endereco}</p>
              <a href={mapsUrl} target="_blank" rel="noopener" className="mt-2 inline-flex items-center gap-1.5 font-semibold text-gold-dark hover:underline">Abrir endereço no mapa<ExternalLink className="size-3.5" /></a>
            </div>
            <div>
              <p className="font-bold">Instagram</p>
              <a href={SITE.instagram} target="_blank" rel="noopener" className="mt-1 inline-flex items-center gap-2 text-muted-foreground hover:text-gold-dark"><Instagram className="size-4 text-gold-dark" />@alpha7.imoveis</a>
            </div>
          </div>
          <div className="mt-8 overflow-hidden rounded-xl border border-border bg-muted">
            <iframe title="Mapa do escritório da Alpha7 Imóveis" src={embedUrl} className="aspect-[4/3] w-full border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </div>
        </div>
        <div className="lg:col-span-7">
          <LeadForm empreendimentos={empreendimentos} />
        </div>
      </div>
    </section>
  );
}

import { Instagram, MapPin, Phone } from "lucide-react";
import { SITE } from "@/config/site";
import type { EmpreendimentoOption } from "@/lib/imoveis.functions";
import { LeadForm } from "./LeadForm";
import { SectionHeading } from "./Content";
import { OfficeMap, OfficeMapsLink } from "./MapEmbed";

export function ContactSection({ empreendimentos }: { empreendimentos: EmpreendimentoOption[] }) {
  return (
    <section id="contato" className="scroll-mt-24 border-t border-border bg-card">
      <div className="site-container grid gap-12 py-16 md:py-24 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <SectionHeading eyebrow="Contato" title="Vamos conversar sobre o seu próximo apartamento" description="Preencha o formulário e um consultor vai retornar. Você também pode conhecer nosso escritório ou ser atendido online." />
          <div className="mt-8 space-y-5 border-l border-gold/60 pl-5 text-sm">
            <div>
              <p className="font-bold">Atendimento presencial e online</p>
              <p className="mt-1 flex items-start gap-2 leading-6 text-muted-foreground"><MapPin className="mt-1 size-4 shrink-0 text-gold-dark" />{SITE.endereco}</p>
              <OfficeMapsLink className="mt-2 text-[0.8rem] font-semibold" />
            </div>
            <div>
              <p className="font-bold">Telefone comercial</p>
              <a href={SITE.telefoneHref} className="mt-1 inline-flex items-center gap-2 text-muted-foreground hover:text-gold-dark"><Phone className="size-4 text-gold-dark" />{SITE.telefone}</a>
            </div>
            <div>
              <p className="font-bold">Instagram</p>
              <a href={SITE.instagram} target="_blank" rel="noopener" className="mt-1 inline-flex items-center gap-2 text-muted-foreground hover:text-gold-dark"><Instagram className="size-4 text-gold-dark" />@alpha7.imoveis</a>
            </div>
          </div>
          <OfficeMap className="mt-8" />
        </div>
        <div className="lg:col-span-7">
          <LeadForm empreendimentos={empreendimentos} />
        </div>
      </div>
    </section>
  );
}

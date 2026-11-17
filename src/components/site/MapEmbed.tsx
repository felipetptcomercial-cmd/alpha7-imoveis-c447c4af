import { ExternalLink } from "lucide-react";
import { SITE } from "@/config/site";
import { cn } from "@/lib/utils";

export const officeMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(SITE.endereco)}`;
const officeEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(SITE.endereco)}&output=embed`;

export function OfficeMap({ className, aspect = "aspect-[4/3]" }: { className?: string; aspect?: string }) {
  return (
    <div className={cn("overflow-hidden rounded-xl border border-border bg-muted", className)}>
      <iframe
        title={`Mapa do endereço da ${SITE.name}`}
        src={officeEmbedUrl}
        className={cn("w-full border-0", aspect)}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>
  );
}

export function OfficeMapsLink({ className }: { className?: string }) {
  return (
    <a
      href={officeMapsUrl}
      target="_blank"
      rel="noopener"
      className={cn("inline-flex items-center gap-2 text-sm font-semibold text-gold-dark hover:underline", className)}
    >
      Abrir endereço no Google Maps
      <ExternalLink className="size-4" />
    </a>
  );
}

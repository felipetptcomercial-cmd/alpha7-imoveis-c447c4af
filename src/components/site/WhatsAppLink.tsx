import { useEffect, useState, type ReactNode } from "react";
import { getSessionRef, trackWhatsappClick } from "@/lib/tracking";
import { waLink, waMessage } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";

type Props = {
  empreendimento?: { id: string; nome: string } | undefined;
  extra?: string | undefined;
  refCode?: string | undefined;
  className?: string | undefined;
  variant?: "whatsapp" | "accent" | "outline" | "default";
  size?: "default" | "lg" | "xl" | "sm";
  children: ReactNode;
};

/** Link real para wa.me: abre em um toque e registra o clique em segundo plano. */
export function WhatsAppLink({ empreendimento, extra, refCode, className, variant = "whatsapp", size = "xl", children }: Props) {
  const [ref, setRef] = useState(refCode ?? "");
  useEffect(() => { if (!refCode) setRef(getSessionRef()); }, [refCode]);
  const href = waLink(waMessage({ empreendimento: empreendimento?.nome, ref: refCode ?? ref, extra }));
  return (
    <a href={href} target="_blank" rel="noopener" onClick={() => trackWhatsappClick(empreendimento?.id)}
      className={cn(buttonVariants({ variant, size }), className)}>
      <WhatsAppIcon />{children}
    </a>
  );
}

export function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={cn("size-5 fill-current", className)}>
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.06 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.48.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35M12.05 21.5h-.01a9.4 9.4 0 0 1-4.8-1.32l-.34-.2-3.57.94.95-3.48-.22-.36a9.4 9.4 0 0 1-1.44-5.02c0-5.2 4.23-9.43 9.44-9.43 2.52 0 4.89.98 6.67 2.77a9.37 9.37 0 0 1 2.76 6.67c0 5.2-4.24 9.43-9.44 9.43m8.03-17.47A11.3 11.3 0 0 0 12.05.7C5.79.7.7 5.79.7 12.04c0 2 .52 3.95 1.52 5.67L.6 23.6l6.02-1.58a11.3 11.3 0 0 0 5.42 1.38h.01c6.25 0 11.34-5.09 11.34-11.34 0-3.03-1.18-5.88-3.32-8.02" />
    </svg>
  );
}

import { useEffect, useRef } from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

type PhotoLightboxProps = {
  photos: string[];
  index: number;
  open: boolean;
  title: string;
  onOpenChange: (open: boolean) => void;
  onIndexChange: (index: number) => void;
};

/** Visualização em tela cheia da galeria: foto inteira (sem corte), setas, Esc/X para fechar e deslizar no celular. */
export function PhotoLightbox({
  photos,
  index,
  open,
  title,
  onOpenChange,
  onIndexChange,
}: PhotoLightboxProps) {
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const total = photos.length;
  const hasMany = total > 1;

  const go = (delta: number) => {
    if (!hasMany) return;
    onIndexChange((index + delta + total) % total);
  };

  useEffect(() => {
    if (!open || !hasMany) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") onIndexChange((index + 1) % total);
      if (event.key === "ArrowLeft") onIndexChange((index - 1 + total) % total);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, hasMany, index, total, onIndexChange]);

  const onTouchStart = (event: React.TouchEvent) => {
    const touch = event.touches[0];
    if (!touch) return;
    touchStart.current = { x: touch.clientX, y: touch.clientY };
  };

  const onTouchEnd = (event: React.TouchEvent) => {
    const start = touchStart.current;
    touchStart.current = null;
    if (!start) return;
    const touch = event.changedTouches[0];
    if (!touch) return;
    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) go(dx < 0 ? 1 : -1);
    else if (dy > 90 && Math.abs(dy) > Math.abs(dx)) onOpenChange(false);
  };

  const photo = photos[index];

  return (
    <DialogPrimitive.Root open={open} onOpenChange={onOpenChange}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-[60] bg-black/95 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />
        <DialogPrimitive.Content
          className="fixed inset-0 z-[60] flex flex-col text-white outline-none"
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          <DialogPrimitive.Title className="sr-only">
            {title} | galeria de imagens
          </DialogPrimitive.Title>
          <DialogPrimitive.Description className="sr-only">
            Use as setas para navegar entre as imagens. Pressione Esc para fechar.
          </DialogPrimitive.Description>

          <div className="flex items-center justify-between gap-4 px-4 py-3 md:px-6">
            <p className="truncate text-sm font-semibold">
              {title}
              {hasMany && (
                <span className="ml-3 font-normal text-white/70">
                  {index + 1} / {total}
                </span>
              )}
            </p>
            <DialogPrimitive.Close
              aria-label="Fechar tela cheia"
              className="rounded-full bg-white/10 p-2 transition hover:bg-white/25 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <X className="size-6" />
            </DialogPrimitive.Close>
          </div>

          <div
            className="relative flex min-h-0 flex-1 items-center justify-center px-2 pb-2 md:px-20"
            onClick={(event) => {
              if (event.target === event.currentTarget) onOpenChange(false);
            }}
          >
            {photo && (
              <img
                key={photo}
                src={photo}
                alt={`${title} | imagem ${index + 1} de ${total} (ilustrativa)`}
                className="max-h-full max-w-full select-none object-contain"
                draggable={false}
              />
            )}
            {hasMany && (
              <>
                <button
                  type="button"
                  onClick={() => go(-1)}
                  aria-label="Imagem anterior"
                  className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-black/50 p-2 transition hover:bg-white/25 focus:outline-none focus-visible:ring-2 focus-visible:ring-white md:left-4 md:p-3"
                >
                  <ChevronLeft className="size-7" />
                </button>
                <button
                  type="button"
                  onClick={() => go(1)}
                  aria-label="Próxima imagem"
                  className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-black/50 p-2 transition hover:bg-white/25 focus:outline-none focus-visible:ring-2 focus-visible:ring-white md:right-4 md:p-3"
                >
                  <ChevronRight className="size-7" />
                </button>
              </>
            )}
          </div>

          {hasMany && (
            <div className="flex justify-center gap-2 overflow-x-auto px-4 pb-4">
              {photos.map((thumb, thumbIndex) => (
                <button
                  key={thumb}
                  type="button"
                  onClick={() => onIndexChange(thumbIndex)}
                  aria-label={`Ver imagem ${thumbIndex + 1}`}
                  className={`shrink-0 overflow-hidden rounded border-2 ${thumbIndex === index ? "border-gold" : "border-transparent opacity-60 hover:opacity-100"}`}
                >
                  <img src={thumb} alt="" loading="lazy" className="h-12 w-20 object-cover" />
                </button>
              ))}
            </div>
          )}
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}

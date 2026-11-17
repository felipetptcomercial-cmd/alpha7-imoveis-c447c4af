ALTER TABLE public.lead_entregas ALTER COLUMN lead_id DROP NOT NULL;

ALTER TABLE public.lead_entregas
  ADD COLUMN evento_id uuid REFERENCES public.eventos(id);

ALTER TABLE public.lead_entregas
  ADD CONSTRAINT lead_entregas_origem_chk CHECK (
    (lead_id IS NOT NULL AND evento_id IS NULL)
    OR (lead_id IS NULL AND evento_id IS NOT NULL)
  );

CREATE INDEX lead_entregas_evento_id_idx ON public.lead_entregas (evento_id);
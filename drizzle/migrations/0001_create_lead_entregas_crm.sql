CREATE TABLE public.lead_entregas (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  lead_id uuid NOT NULL REFERENCES public.leads(id),
  destino text NOT NULL,
  payload jsonb NOT NULL,
  status text NOT NULL DEFAULT 'pendente' CHECK (status IN ('pendente', 'enviado', 'erro')),
  tentativas integer NOT NULL DEFAULT 0,
  ultimo_erro text,
  enviado_em timestamp with time zone,
  created_at timestamp with time zone NOT NULL DEFAULT now()
);

GRANT ALL ON public.lead_entregas TO service_role;

ALTER TABLE public.lead_entregas ENABLE ROW LEVEL SECURITY;

CREATE INDEX lead_entregas_fila_idx ON public.lead_entregas (status, created_at);
CREATE INDEX lead_entregas_lead_id_idx ON public.lead_entregas (lead_id);

ALTER TABLE public.leads ADD COLUMN crm_id text;
ALTER TABLE public.leads ADD COLUMN crm_sincronizado_em timestamp with time zone;
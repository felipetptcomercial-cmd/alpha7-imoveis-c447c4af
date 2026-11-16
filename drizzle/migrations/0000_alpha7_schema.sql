CREATE TYPE public.zona_sp AS ENUM ('Zona Leste','Zona Oeste','Zona Sul','Zona Norte','Centro','Grande SP');
CREATE TYPE public.status_obra AS ENUM ('Lançamento','Em obras','Pronto para morar');
CREATE TYPE public.programa_hab AS ENUM ('MCMV','HIS','Outro');
CREATE TYPE public.lead_status AS ENUM ('novo','contatado','em_atendimento','descartado');

CREATE TABLE public.construtoras (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  nome text NOT NULL,
  slug text NOT NULL UNIQUE,
  autorizacao_status text NOT NULL DEFAULT 'pendente',
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT (id, nome, slug) ON public.construtoras TO anon, authenticated;
GRANT ALL ON public.construtoras TO service_role;
ALTER TABLE public.construtoras ENABLE ROW LEVEL SECURITY;
CREATE POLICY "public read construtoras" ON public.construtoras FOR SELECT TO anon, authenticated USING (true);

CREATE TABLE public.empreendimentos (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text NOT NULL UNIQUE,
  construtora_id uuid NOT NULL REFERENCES public.construtoras(id),
  nome text NOT NULL,
  zona public.zona_sp NOT NULL,
  bairro text NOT NULL,
  cidade text NOT NULL DEFAULT 'São Paulo',
  endereco text,
  tipologias jsonb NOT NULL DEFAULT '[]'::jsonb,
  dorms_min int,
  dorms_max int,
  vagas text,
  status_obra public.status_obra NOT NULL,
  previsao_entrega date,
  programa public.programa_hab NOT NULL DEFAULT 'MCMV',
  lazer text[] NOT NULL DEFAULT '{}',
  texto_legal text,
  registro_incorporacao text,
  capa_url text,
  og_image_url text,
  galeria text[] NOT NULL DEFAULT '{}',
  fonte_mes text,
  ativo boolean NOT NULL DEFAULT true,
  indisponivel boolean NOT NULL DEFAULT false,
  is_demo boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.empreendimentos TO anon, authenticated;
GRANT ALL ON public.empreendimentos TO service_role;
ALTER TABLE public.empreendimentos ENABLE ROW LEVEL SECURITY;
CREATE POLICY "public read active" ON public.empreendimentos FOR SELECT TO anon, authenticated USING (ativo = true OR indisponivel = true);

CREATE OR REPLACE FUNCTION public.protect_empreendimento()
RETURNS trigger LANGUAGE plpgsql SET search_path = public AS $$
BEGIN
  NEW.id := OLD.id;
  NEW.slug := OLD.slug;
  NEW.updated_at := now();
  RETURN NEW;
END $$;
CREATE TRIGGER trg_protect_empreendimento BEFORE UPDATE ON public.empreendimentos FOR EACH ROW EXECUTE FUNCTION public.protect_empreendimento();

CREATE TABLE public.leads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  nome text NOT NULL,
  telefone text NOT NULL,
  email text,
  empreendimento_id uuid REFERENCES public.empreendimentos(id) ON DELETE SET NULL,
  codigo_ref text NOT NULL,
  mensagem text,
  utm_source text, utm_medium text, utm_campaign text,
  fbclid text, gclid text, landing_path text, referrer text,
  aceite_privacidade boolean NOT NULL DEFAULT true,
  optin_marketing boolean NOT NULL DEFAULT false,
  status public.lead_status NOT NULL DEFAULT 'novo',
  responsavel text,
  contatado_em timestamptz,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX leads_dedupe ON public.leads (telefone, empreendimento_id, created_at);
GRANT ALL ON public.leads TO service_role;
ALTER TABLE public.leads ENABLE ROW LEVEL SECURITY;

CREATE TABLE public.eventos (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  tipo text NOT NULL,
  empreendimento_id uuid REFERENCES public.empreendimentos(id) ON DELETE SET NULL,
  utm_source text, utm_medium text, utm_campaign text, landing_path text,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT ALL ON public.eventos TO service_role;
ALTER TABLE public.eventos ENABLE ROW LEVEL SECURITY;

INSERT INTO public.construtoras (nome, slug) VALUES ('Graal','graal'),('Plano&Plano','plano-e-plano'),('MRV','mrv');

INSERT INTO public.empreendimentos (slug, construtora_id, nome, zona, bairro, endereco, tipologias, dorms_min, dorms_max, vagas, status_obra, previsao_entrega, programa, lazer, texto_legal, registro_incorporacao, capa_url, galeria, fonte_mes, is_demo) VALUES
('residencial-exemplo-penha',(SELECT id FROM construtoras WHERE slug='graal'),'Residencial Exemplo Penha','Zona Leste','Penha','Rua Exemplo, 100 - Penha, São Paulo - SP','[{"dorms":1,"area_m2":28,"descricao":"Studio"},{"dorms":2,"area_m2":38,"descricao":"2 dorms com varanda"}]',1,2,'Sem vaga ou opcional','Lançamento','2028-12-01','MCMV','{Piscina,Churrasqueira,Playground,"Salão de festas"}','Empreendimento de demonstração. Imagens meramente ilustrativas.','R.I. de demonstração','/images/demo-1.jpg','{/images/demo-1.jpg,/images/demo-2.jpg}','11/2026',true),
('residencial-exemplo-lapa',(SELECT id FROM construtoras WHERE slug='plano-e-plano'),'Residencial Exemplo Lapa','Zona Oeste','Lapa','Rua Exemplo, 200 - Lapa, São Paulo - SP','[{"dorms":2,"area_m2":40,"descricao":"2 dorms"}]',2,2,'1 vaga (consulte)','Em obras','2027-06-01','MCMV','{Coworking,Bicicletário,Academia}','Empreendimento de demonstração. Imagens meramente ilustrativas.','R.I. de demonstração','/images/demo-2.jpg','{/images/demo-2.jpg,/images/demo-3.jpg}','11/2026',true),
('residencial-exemplo-santo-amaro',(SELECT id FROM construtoras WHERE slug='mrv'),'Residencial Exemplo Santo Amaro','Zona Sul','Santo Amaro','Av. Exemplo, 300 - Santo Amaro, São Paulo - SP','[{"dorms":2,"area_m2":42,"descricao":"2 dorms"},{"dorms":3,"area_m2":55,"descricao":"3 dorms com suíte"}]',2,3,'1 vaga','Pronto para morar',NULL,'MCMV','{Piscina,"Quadra poliesportiva",Pet place}','Empreendimento de demonstração. Imagens meramente ilustrativas.','R.I. de demonstração','/images/demo-3.jpg','{/images/demo-3.jpg,/images/demo-4.jpg}','11/2026',true),
('residencial-exemplo-santana',(SELECT id FROM construtoras WHERE slug='graal'),'Residencial Exemplo Santana','Zona Norte','Santana','Rua Exemplo, 400 - Santana, São Paulo - SP','[{"dorms":2,"area_m2":39,"descricao":"2 dorms"}]',2,2,'Opcional','Em obras','2027-11-01','HIS','{Churrasqueira,Brinquedoteca}','Empreendimento de demonstração. Imagens meramente ilustrativas.','R.I. de demonstração','/images/demo-4.jpg','{/images/demo-4.jpg,/images/demo-5.jpg}','11/2026',true),
('residencial-exemplo-bela-vista',(SELECT id FROM construtoras WHERE slug='plano-e-plano'),'Residencial Exemplo Bela Vista','Centro','Bela Vista','Rua Exemplo, 500 - Bela Vista, São Paulo - SP','[{"dorms":1,"area_m2":26,"descricao":"Studio"},{"dorms":1,"area_m2":32,"descricao":"1 dorm"}]',1,1,'Sem vaga','Lançamento','2029-03-01','HIS','{Rooftop,Lavanderia,Coworking}','Empreendimento de demonstração. Imagens meramente ilustrativas.','R.I. de demonstração','/images/demo-5.jpg','{/images/demo-5.jpg,/images/demo-6.jpg}','11/2026',true),
('residencial-exemplo-guarulhos',(SELECT id FROM construtoras WHERE slug='mrv'),'Residencial Exemplo Guarulhos','Grande SP','Centro de Guarulhos','Rua Exemplo, 600 - Guarulhos - SP','[{"dorms":2,"area_m2":41,"descricao":"2 dorms"}]',2,2,'1 vaga','Pronto para morar',NULL,'MCMV','{Piscina,Playground,"Espaço gourmet"}','Empreendimento de demonstração. Imagens meramente ilustrativas.','R.I. de demonstração','/images/demo-6.jpg','{/images/demo-6.jpg,/images/demo-1.jpg}','11/2026',true);
UPDATE public.empreendimentos SET cidade='Guarulhos' WHERE slug='residencial-exemplo-guarulhos';
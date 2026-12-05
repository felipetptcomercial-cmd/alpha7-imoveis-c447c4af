CREATE TYPE public.tipo_imovel AS ENUM ('Apartamento','Casa','Sobrado');

ALTER TABLE public.empreendimentos
  ADD COLUMN tipo public.tipo_imovel NOT NULL DEFAULT 'Apartamento';
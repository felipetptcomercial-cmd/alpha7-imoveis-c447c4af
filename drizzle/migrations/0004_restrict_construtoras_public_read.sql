CREATE INDEX IF NOT EXISTS empreendimentos_construtora_id_idx
  ON public.empreendimentos (construtora_id);

ALTER POLICY "public read construtoras"
  ON public.construtoras
  USING (
    EXISTS (
      SELECT 1
      FROM public.empreendimentos e
      WHERE e.construtora_id = construtoras.id
        AND (e.ativo = true OR e.indisponivel = true)
    )
  );
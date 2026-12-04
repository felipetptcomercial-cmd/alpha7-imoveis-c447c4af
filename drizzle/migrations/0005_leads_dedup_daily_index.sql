CREATE UNIQUE INDEX IF NOT EXISTS leads_dedup_daily_idx
  ON public.leads (
    telefone,
    COALESCE(empreendimento_id, '00000000-0000-0000-0000-000000000000'::uuid),
    ((created_at AT TIME ZONE 'UTC')::date)
  );
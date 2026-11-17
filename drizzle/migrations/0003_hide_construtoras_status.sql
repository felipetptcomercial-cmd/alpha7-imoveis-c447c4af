REVOKE SELECT ON public.construtoras FROM anon, authenticated;
GRANT SELECT (id, nome, slug, created_at) ON public.construtoras TO anon, authenticated;
GRANT ALL ON public.construtoras TO service_role;
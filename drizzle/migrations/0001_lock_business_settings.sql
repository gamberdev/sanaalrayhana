DROP POLICY IF EXISTS "Public can read business settings" ON public.business_settings;
REVOKE ALL ON public.business_settings FROM anon, authenticated;
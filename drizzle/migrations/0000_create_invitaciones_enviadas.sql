CREATE TABLE public.invitaciones_enviadas (
  invitado_id integer PRIMARY KEY,
  enviada boolean NOT NULL DEFAULT true,
  updated_at timestamptz DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.invitaciones_enviadas TO anon, authenticated;
GRANT ALL ON public.invitaciones_enviadas TO service_role;
ALTER TABLE public.invitaciones_enviadas ENABLE ROW LEVEL SECURITY;
CREATE POLICY "publico select" ON public.invitaciones_enviadas FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "publico insert" ON public.invitaciones_enviadas FOR INSERT TO anon, authenticated WITH CHECK (true);
CREATE POLICY "publico update" ON public.invitaciones_enviadas FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);
CREATE POLICY "publico delete" ON public.invitaciones_enviadas FOR DELETE TO anon, authenticated USING (true);
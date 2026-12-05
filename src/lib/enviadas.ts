import { supabase } from "@/integrations/supabase/client";

export type Marcas = Record<number, boolean>;
const CLAVE = "sheilyn-xv-enviadas-v1";

/** Solo caché: la fuente de verdad es Lovable Cloud. */
export function leerLocal(): Marcas {
  if (typeof window === "undefined") return {};
  try {
    return JSON.parse(localStorage.getItem(CLAVE) || "{}") as Marcas;
  } catch {
    return {};
  }
}

export function escribirLocal(m: Marcas) {
  try {
    localStorage.setItem(CLAVE, JSON.stringify(m));
  } catch {
    /* sin almacenamiento */
  }
}

export function conTimeout<T>(p: Promise<T>, ms = 1500): Promise<T> {
  return Promise.race([
    p,
    new Promise<T>((_, rej) => setTimeout(() => rej(new Error("timeout")), ms)),
  ]);
}

export async function leerRemoto(): Promise<Marcas> {
  const { data, error } = await supabase
    .from("invitaciones_enviadas")
    .select("invitado_id, enviada");
  if (error) throw error;
  const m: Marcas = {};
  for (const r of data ?? []) m[r.invitado_id] = r.enviada;
  return m;
}

export async function guardarRemoto(id: number, v: boolean) {
  const { error } = await supabase
    .from("invitaciones_enviadas")
    .upsert({ invitado_id: id, enviada: v, updated_at: new Date().toISOString() });
  if (error) throw error;
}

export async function subirVarias(m: Marcas) {
  const filas = Object.entries(m).map(([id, v]) => ({
    invitado_id: Number(id),
    enviada: v,
    updated_at: new Date().toISOString(),
  }));
  if (!filas.length) return;
  const { error } = await supabase.from("invitaciones_enviadas").upsert(filas);
  if (error) throw error;
}

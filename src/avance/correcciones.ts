import datos from "../../contenido/correcciones.json";
import { dia, type Evento } from "./eventos";

/* Lo que se corrigió en una ficha que ya se había leído. Las correcciones están en contenido/correcciones.json; leerlas se anota como un ajuste. */
export type Correccion = { id: string; fecha: string; parte: string; fichas: string[]; antes: string; ahora: string; motivo: string };
export type Pendiente = Correccion & { leida: number };
export const CLAVE = "correccion:";
export const claveDe = (c: { id: string }, ficha: string) => `${CLAVE}${c.id}:${ficha}`;
/** El día de una fecha escrita, "2026-12-24", en la misma cuenta que dia(). */
export const diaDe = (fecha: string) => Date.parse(`${fecha}T00:00:00Z`) / 86_400_000;

/** Por ficha, las correcciones que llegaron después de leerla y que no se marcaron como leídas. `hasta` deja fuera la visita que empieza ahora. */
export function corregidas(eventos: Evento[], hasta = Infinity, lista: Correccion[] = datos) {
  const visitas = new Map<string, { primera: number; ultima: number }>(), marca = new Map<string, string>(), r = new Map<string, Pendiente[]>();
  for (const e of eventos) {
    if (e.tipo === "ajuste" && e.clave.startsWith(CLAVE)) marca.set(e.clave, e.valor);
    if (e.tipo !== "abrio" || e.t >= hasta) continue;
    const v = visitas.get(e.ficha);
    visitas.set(e.ficha, { primera: Math.min(v?.primera ?? Infinity, e.t), ultima: Math.max(v?.ultima ?? 0, e.t) });
  }
  for (const c of lista) for (const f of c.fichas) {
    const v = visitas.get(f);
    if (v && dia(v.primera) <= diaDe(c.fecha) && !marca.get(claveDe(c, f))) r.set(f, [...(r.get(f) ?? []), { ...c, leida: v.ultima }]);
  }
  return r;
}

import { dia, type Evento } from "./eventos";

/* Lo que Estudiar necesita saber del avance: en qué paso quedó una ficha, cómo van sus problemas y qué errores se repiten. */

const ajuste = (clave: string, eventos: Evento[]) => { const e = eventos.findLast((x) => x.tipo === "ajuste" && x.clave === clave); return e?.tipo === "ajuste" && e.valor ? e : null; };

export const claveDelPaso = (ficha: string) => `paso:${ficha}`;
/** "4/9/demostracion": el paso desde 0, cuántos hay y su nombre. El nombre manda si la ficha gana o pierde pasos. */
export const escribePaso = (i: number, total: number, nombre: string) => `${i}/${total}/${nombre}`;
export function pasoGuardado(ficha: string, eventos: Evento[]) {
  const e = ajuste(claveDelPaso(ficha), eventos), m = e && /^(\d+)\/(\d+)\/([a-z]+)$/.exec(e.valor);
  return m ? { i: Number(m[1]), total: Number(m[2]), nombre: m[3], t: e.t } : null;
}

export const claveDeApuesta = (ficha: string) => `apuesta:${ficha}`;
/** La opción elegida en la apuesta de la ficha, o −1. La 0 es la correcta. */
export const apuestaGuardada = (ficha: string, eventos: Evento[]) => { const e = ajuste(claveDeApuesta(ficha), eventos); return e && /^\d$/.test(e.valor) ? Number(e.valor) : -1; };

/** Vale la última respuesta. En un ejercicio con números que cambian, la de cualquier semilla. */
export function comoVa(clave: string, eventos: Evento[]): "bien" | "ayuda" | "mal" | "falta" {
  const e = eventos.findLast((x) => x.tipo === "respuesta" && (x.ejercicio === clave || x.ejercicio.startsWith(`${clave}@`)));
  return e?.tipo !== "respuesta" ? "falta" : !e.bien ? "mal" : e.ayuda ? "ayuda" : "bien";
}

export const claveDeError = (clave: string) => `error-visto:${clave}`;
export type Repetido = { /** La familia, o el problema y su número si el error es propio de él. */ clave: string; familia?: string; veces: number; ejercicios: string[] };
/** Errores reconocidos dos veces o más, si uno ocurrió en esta ficha. Al quitar uno de la lista, la cuenta empieza otra vez. */
export function repetidos(ficha: string, eventos: Evento[], familiaDe: (ejercicio: string, error: string) => string | undefined): Repetido[] {
  const m = new Map<string, Repetido & { aqui: boolean }>();
  for (const e of eventos) {
    if (e.tipo === "ajuste" && e.clave.startsWith("error-visto:")) m.delete(e.clave.slice(12));
    if (e.tipo !== "respuesta" || e.bien || !e.error) continue;
    const ejercicio = e.ejercicio.split("@")[0], familia = familiaDe(ejercicio, e.error), clave = familia ?? `${ejercicio}:${e.error}`, x = m.get(clave) ?? { clave, familia, veces: 0, ejercicios: [], aqui: false };
    m.set(clave, { ...x, veces: x.veces + 1, ejercicios: [...new Set([...x.ejercicios, ejercicio])], aqui: x.aqui || e.ficha === ficha });
  }
  return [...m.values()].filter((x) => x.veces > 1 && x.aqui).map(({ aqui: _, ...x }) => x).sort((a, b) => b.veces - a.veces);
}

type Conexion = { id: string; necesita: string[]; mejor: string[]; escrita: boolean };
/** Qué ficha previa conviene repasar cuando dos problemas de una ficha quedan incorrectos, uno de ellos hoy, y en cuál de ellos se ofrece.
 *  Primero una previa con errores sin resolver; si no hay, la más cercana en el temario que no tenga respuestas. Si todas van bien, ninguna. */
export function previaDe(ficha: string, temario: Conexion[], eventos: Evento[], hoy: number): { id: string; errores: boolean; en: string } | null {
  const ultimas = (f: string) => { const m = new Map<string, Evento & { tipo: "respuesta" }>(); for (const e of eventos) if (e.tipo === "respuesta" && e.ficha === f) { const k = e.ejercicio.split("@")[0]; m.delete(k); m.set(k, e); } return m; };
  const mal = [...ultimas(ficha)].filter(([, e]) => !e.bien), [en, ultimo] = mal.at(-1) ?? [], f = temario.find((x) => x.id === ficha);
  if (!f || mal.length < 2 || !en || dia(ultimo!.t) !== hoy) return null;
  const previas = temario.filter((x) => x.escrita && (f.necesita.includes(x.id) || f.mejor.includes(x.id))).reverse().map((x) => ({ id: x.id, r: [...ultimas(x.id).values()] }));
  const conError = previas.find((x) => x.r.some((e) => !e.bien)), nueva = previas.find((x) => !x.r.length && ajuste(`conocida:${x.id}`, eventos) === null), x = conError ?? nueva;
  return x ? { id: x.id, errores: x === conError, en } : null;
}

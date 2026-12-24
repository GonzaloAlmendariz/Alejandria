import { dia, ESCALERA, type Avance, type Evento, type Seguridad } from "./eventos";
import type { Ficha, Problema, Seccion } from "../tipos";

export type Pregunta = { e: string; semilla: number } | { p: Problema; k: number };

/** Qué preguntar en el repaso de una ficha. Si lo último falló, vuelve ese problema, con otros números si los tiene. Si no, da la vuelta a todos. */
export function preguntaDe(ficha: string, variantes: string[], problemas: Problema[], eventos: Evento[]): Pregunta | null {
  const r = eventos.flatMap((e) => (e.tipo === "respuesta" && e.ficha === ficha ? [e] : [])), veces = r.length, u = r.at(-1);
  if (u && (!u.bien || u.ayuda)) {
    const k = problemas.findIndex((_, i) => u.ejercicio === `${ficha}-p${i + 1}`), e = variantes.find((x) => u.ejercicio.startsWith(`${x}@`));
    if (k >= 0) return { p: problemas[k], k };
    if (e) return { e, semilla: veces + 2 };
  }
  const t: Pregunta[] = [...variantes.map((e) => ({ e, semilla: veces + 2 })), ...problemas.map((p, k) => ({ p, k }))];
  return t.length ? t[veces % t.length] : null;
}

/** Lo que hay que mostrar junto a un problema que sale fuera de su ficha y se apoya en algo dicho antes. */
export function contextoDe(f: Ficha, p: Problema): ({ titulo: string; p: Problema } | { titulo: string; s: Seccion })[] {
  const ps = f.secciones.find((s) => s.tipo === "problemas")?.problemas ?? [];
  return (p.contexto ?? []).map((x) => {
    if (/^p\d+$/.test(x)) return { titulo: "Enunciado anterior", p: ps[Number(x.slice(1)) - 1] };
    const s = f.secciones.find((y) => y.tipo === x)!;
    return { titulo: s.tipo === "ejemplo" ? "Ejemplo de la ficha" : `${s.titulo} de la ficha`, s };
  });
}

const dias = (n: number) => (n === 1 ? "un día" : `${n} días`);
/** Por qué la ficha vuelve en esa fecha. `antes` y `ahora` son su avance sin y con la respuesta. */
export function motivoDe(antes: Avance, ahora: Avance, r: { bien: boolean; ayuda: boolean; seguridad?: Seguridad }, hoy: number): string {
  const plazo = ESCALERA[ahora.escalon], de = ESCALERA[antes.escalon];
  if (!r.bien || r.ayuda) return `${r.bien ? "La ayuda abierta hoy cuenta como un error. " : ""}Con un acierto, el plazo siguiente será de ${dias(plazo)}.`;
  if (antes.ultimo === null) return "Es la primera respuesta de esta ficha.";
  if (antes.debe === ahora.debe) return "La respuesta llegó antes de tiempo y la fecha no cambia.";
  if (antes.estado === "por afirmar") return `Error corregido. El plazo vuelve a ser de ${dias(plazo)}.`;
  if (r.seguridad === "tanteo") return `Un acierto al tanteo no alarga el plazo, que sigue en ${dias(plazo)}.`;
  return `Acertaste ${dias(hoy - antes.debe! + de)} después del último repaso. El plazo era de ${dias(de)}.`;
}

/** La fecha de un día contado como en `dia`. */
export const fecha = (d: number) => new Date(d * 86_400_000 + 17 * 3_600_000).toLocaleDateString("es-PE", { day: "numeric", month: "long", timeZone: "America/Lima" });

/** Fichas que la persona sacó del repaso. */
export function quitadas(eventos: Evento[]) {
  const m = new Map<string, string>();
  for (const e of eventos) if (e.tipo === "ajuste" && e.clave.startsWith("repaso:")) m.set(e.clave.slice(7), e.valor);
  return [...m].filter(([, v]) => v === "fuera").map(([k]) => k);
}

/** En cuántos días distintos se abrió una ficha. */
export const diasAbierta = (ficha: string, eventos: Evento[]) => new Set(eventos.flatMap((e) => (e.tipo === "abrio" && e.ficha === ficha ? [dia(e.t)] : []))).size;

/** Las fichas que una guía enlaza, sin repetir y en su orden. */
export const fichasDe = (g: { html: string; pasos: { html: string }[] }) => [...new Set([...[g.html, ...g.pasos.map((p) => p.html)].join(" ").matchAll(/data-termino="([a-z0-9-]+)/g)].map((m) => m[1]))];

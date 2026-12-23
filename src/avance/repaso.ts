import type { Problema } from "../tipos";

export type Pregunta = { e: string; semilla: number } | { p: Problema; k: number };

/** Qué preguntar en el repaso de una ficha. Da la vuelta a todos sus problemas, también a los de demostrar. */
export function preguntaDe(variantes: string[], problemas: Problema[], veces: number): Pregunta | null {
  const t: Pregunta[] = [...variantes.map((e) => ({ e, semilla: veces + 2 })), ...problemas.map((p, k) => ({ p, k }))];
  return t.length ? t[veces % t.length] : null;
}

import type { Ficha, Problema, Seccion } from "../tipos";

export type Pregunta = { e: string; semilla: number } | { p: Problema; k: number };

/** Qué preguntar en el repaso de una ficha. Da la vuelta a todos sus problemas, también a los de demostrar. */
export function preguntaDe(variantes: string[], problemas: Problema[], veces: number): Pregunta | null {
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

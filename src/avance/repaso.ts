import type { Evento } from "./eventos";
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

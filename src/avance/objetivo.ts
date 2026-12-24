import type { Evento } from "./eventos";

/* El objetivo de estudio: qué capítulos reúne y qué fichas de otros capítulos le hacen falta. Se guarda como un ajuste y no cambia ninguna respuesta. */

type Nodo = { id: string; cap: number; necesita: string[] };
export type Objetivo = { clave: string; titulo: string; caps: number[] };
/** Sin capítulos quiere decir todos. */
export const OBJETIVOS: Objetivo[] = [
  { clave: "todo", titulo: "Temario completo", caps: [] },
  { clave: "impacto", titulo: "Evaluación de impacto", caps: [1, 2, 3, 11, 13, 14] },
  { clave: "encuestas", titulo: "Diseño y ponderación", caps: [1, 2, 5, 6, 8, 9, 10] },
  { clave: "maestria", titulo: "Maestría en estadística", caps: [1, 2, 4, 11, 15, 16] },
];

/** Vale la última elección. Una clave que esta versión no conoce cuenta como el temario completo. */
export function objetivoElegido(eventos: Evento[]) {
  const e = eventos.findLast((x) => x.tipo === "ajuste" && x.clave === "objetivo");
  return (e?.tipo === "ajuste" && OBJETIVOS.find((o) => o.clave === e.valor)) || OBJETIVOS[0];
}

/** Las fichas de otros capítulos que el objetivo necesita, en el orden del temario. */
export function deFuera<T extends Nodo>(o: Objetivo, fichas: T[]) {
  const porId = new Map(fichas.map((f) => [f.id, f])), v = new Set<string>(), entra = (id: string) => { if (v.has(id)) return; v.add(id); porId.get(id)?.necesita.forEach(entra); };
  fichas.filter((f) => o.caps.includes(f.cap)).forEach((f) => entra(f.id));
  return fichas.filter((f) => v.has(f.id) && !o.caps.includes(f.cap));
}

/** Todas las fichas del objetivo, con las de otros capítulos, o nada si es el temario completo. */
export function delObjetivo(eventos: Evento[], fichas: Nodo[]): ReadonlySet<string> | undefined {
  const o = objetivoElegido(eventos);
  return o.caps.length ? new Set([...fichas.filter((f) => o.caps.includes(f.cap)), ...deFuera(o, fichas)].map((f) => f.id)) : undefined;
}

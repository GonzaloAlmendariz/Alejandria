import { CAPITULOS, dinamicas, fichas, guias, historias, porId, sentidos } from "../catalogo";
import { creaBuscador, creaBuscaGuia, creaSentidos, llano, type Respuesta } from "./buscar";

/** Un renglón de los resultados. `lado` va a la derecha: el capítulo o la clase. `dice` puede traer HTML de la propia ficha. */
export type Fila = { ruta: string; titulo: string; en?: string; lado: string; dice?: string; motivo?: string };
export type Grupo = { clave: "sentidos" | "guia" | "fichas" | "otras"; rotulo?: string; filas: Fila[] };
export type Vista = { grupos: Grupo[]; filas: Fila[]; /** Ni el nombre de una ficha ni su comienzo: si se cierra sin abrir nada, se anota. */ anotable: boolean };

const escapa = (s: string) => s.replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
type Otra = Fila & { claves: string };
const OTRAS: Otra[] = [
  ...guias.map((g) => ({ ruta: `/guia/${g.id}`, titulo: g.titulo, lado: "Guía de trabajo", claves: [g.titulo, ...g.preguntas].join(" ") })),
  ...historias.map((h) => ({ ruta: `/historia/${h.id}`, titulo: h.titulo, lado: `Historia, ${h.cuando}`, dice: escapa(h.linea), claves: `${h.titulo} ${h.linea} ${h.lugar} ${h.html.replace(/<[^>]+>/g, " ")}` })),
  ...dinamicas.map((d) => ({ ruta: `/laboratorio/${d.id}`, titulo: d.titulo, lado: "Laboratorio", dice: escapa(d.linea), claves: `laboratorio dinámica juego ${d.titulo} ${d.linea} ${d.fichas.map((x) => porId.get(x)!.titulo).join(" ")}` })),
].map((x) => ({ ...x, claves: llano(x.claves) }));

/** Guías, historias y dinámicas que tienen casi todas las palabras. */
function otras(q: string): Fila[] {
  const p = llano(q).split(/\s+/).filter((x) => x.length > 3);
  return p.length ? OTRAS.map((x) => ({ x, n: p.filter((y) => x.claves.includes(y)).length })).filter((x) => x.n >= Math.max(1, Math.ceil(p.length * 0.6))).sort((a, b) => b.n - a.n).slice(0, 3).map(({ x }) => x) : [];
}
const buscaGuia = creaBuscaGuia(guias), significados = creaSentidos(sentidos);

const deFicha = (id: string, motivo?: string): Fila => {
  const f = porId.get(id)!;
  return { ruta: `/ficha/${id}`, titulo: f.titulo, en: f.en, lado: `Capítulo ${f.cap}`, dice: f.escrita ? f.respuesta : `Por escribir. Es del capítulo ${escapa(CAPITULOS[f.cap - 1].titulo)}.`, motivo };
};

/** Lo que se ve para una búsqueda. Los significados se piden solo después de una pausa, para que la lista no salte al escribir. */
export function vista(q: string, busca: (q: string) => Respuesta, conSentidos: boolean): Vista {
  if (!q.trim()) return { grupos: [], filas: [], anotable: false };
  const r = busca(q), s = conSentidos ? significados(q) : [], g = buscaGuia(q);
  const guia: Fila | null = g && !r.comienza ? { ruta: `/guia/${g.id}`, titulo: guias.find((x) => x.id === g.id)!.titulo, lado: `${guias.find((x) => x.id === g.id)!.pasos.length} pasos`, motivo: `Responde: ${g.pregunta}` } : null;
  const suyas = r.hallazgos.filter((h) => !s.some((x) => x.ficha === h.id)).slice(0, r.firme ? 7 : 3).map((h) => deFicha(h.id, h.motivo));
  const todos: Grupo[] = [
    { clave: "sentidos", rotulo: `Significados de "${q.trim()}"`, filas: s.map((x) => ({ ...deFicha(x.ficha), en: undefined, dice: undefined, motivo: x.dice })) },
    { clave: "guia", rotulo: "Guía de trabajo", filas: guia ? [guia] : [] },
    { clave: "fichas", rotulo: s.length ? "Otros resultados" : !r.firme ? "Ninguna ficha coincide con toda la búsqueda. Resultados cercanos" : guia ? "Fichas" : undefined, filas: suyas },
    { clave: "otras", rotulo: "Guías, historias y Laboratorio", filas: otras(q).filter((x) => x.ruta !== guia?.ruta) },
  ];
  const grupos = todos.filter((x) => x.filas.length);
  return { grupos, filas: grupos.flatMap((x) => x.filas), anotable: !r.comienza };
}

let deFabrica: ReturnType<typeof creaBuscador> | undefined;
/** Si una búsqueda anotada de verdad no encuentra nada. Antes se anotaban también algunas con resultado. */
export const sinResultado = (q: string) => vista(q, (deFabrica ??= creaBuscador(fichas)), false).filas.length === 0;

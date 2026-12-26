import { CAPITULOS, capituloDe, porId } from "../catalogo";
import { Html } from "./piezas";

export type Fila = { ruta: string; que: string; titulo: string; dice?: string };

/** El final de toda ficha y de todo capítulo: a dónde seguir. La primera fila es la que continúa y lleva el botón. */
export const Continuacion = ({ id, filas }: { id: string; filas: Fila[] }) => <section className="banda continuacion" id={id}><div className="ancho"><h2>Continuación</h2>
  <ul className="lista">{filas.map((x, i) => <li key={x.ruta}><a className="item" href={`#${x.ruta}`}><b><span className="menor">{x.que}</span>{x.titulo}</b><Html html={x.dice ?? ""} como="span" clase="r" /><span className="menor">{i === 0 && <span className="sigue-aqui">Abrir</span>}</span></a></li>)}</ul></div></section>;

export const lugarEnCapitulo = (f: { id: string; cap: number }) => { const l = capituloDe(f.cap).fichas, i = l.findIndex((x) => x.id === f.id); return { va: i + 1, de: l.length, antes: l[i - 1], sigue: l[i + 1] }; };

export const filaDeCapitulo = (n: number, que: string): Fila => { const c = capituloDe(n); return { ruta: `/capitulo/${n}`, que: `${que}: ${n}`, titulo: c.titulo, dice: c.pagina.pregunta }; };
export const filaDeFicha = (id: string, que: string): Fila => { const f = porId.get(id)!, { va, de } = lugarEnCapitulo(f); return { ruta: `/ficha/${id}`, que: `${que}: ${va} de ${de}`, titulo: f.titulo, dice: f.escrita ? f.respuesta : "Por escribir." }; };

/** Al final de una ficha: el orden del capítulo, sin mirar el avance. Lo que conviene según las respuestas lo dice `SeccionSiguiente`. */
export function ContinuacionDeFicha({ f }: { f: { id: string; cap: number } }) {
  const { antes, sigue } = lugarEnCapitulo(f), otro = CAPITULOS[CAPITULOS.findIndex((c) => c.n === f.cap) + 1];
  return <Continuacion id="s-continuacion" filas={[...(sigue ? [filaDeFicha(sigue.id, "Ficha siguiente")] : otro ? [filaDeCapitulo(otro.n, "Capítulo siguiente")] : []), ...(antes ? [filaDeFicha(antes.id, "Ficha anterior")] : []), filaDeCapitulo(f.cap, "Capítulo de esta ficha")]} />;
}

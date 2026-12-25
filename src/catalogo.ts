import { capitulos, cargas, dinamicas, diseno, edicionLohr, fichas, guias, historias, lohr, sentidos } from "virtual:catalogo";
import type { ClaveParte, Ficha } from "./tipos";

export { capitulos, cargas, dinamicas, diseno, edicionLohr, fichas, guias, historias, lohr, sentidos };
/** Las fichas que ya se cargaron, para pintarlas sin espera. */
export const abiertas = new Map<string, Ficha>();
export const traeFicha = async (id: string) => { const f = (await cargas[id]?.())?.default ?? null; if (f) abiertas.set(id, f); return f; };
export const porId = new Map(fichas.map((f) => [f.id, f]));
/** El título y la parte de cada capítulo están en su archivo. La numeración puede tener huecos: se busca con `capituloDe`, no por su lugar en la lista. */
export const CAPITULOS = capitulos.map((c) => ({ n: c.n, titulo: c.titulo, fichas: fichas.filter((f) => f.cap === c.n), pagina: c })).sort((a, b) => a.n - b.n);
const porNumero = new Map(CAPITULOS.map((c) => [c.n, c]));
export const capituloDe = (n: number) => porNumero.get(n)!;
const DE_PARTE = (clave: ClaveParte, titulo: string) => ({ clave, titulo, caps: CAPITULOS.filter((c) => c.pagina.parte === clave).map((c) => c.n) });
export const PARTES = [DE_PARTE("estadistica", "Estadística"), DE_PARTE("muestreo", "Encuestas"), DE_PARTE("impacto", "Evaluación de impacto"), DE_PARTE("matematica", "Matemática")];
export const parteDe = (cap: number) => PARTES.find((p) => p.caps.includes(cap))!;
export const lista = (c: (typeof CAPITULOS)[number]) => c.fichas.length > 0 && c.fichas.every((f) => f.escrita && !f.borrador);
/** Los capítulos de los que un capítulo usa fichas, y los que usan las suyas. */
export const usaDe = (n: number) => [...new Set(fichas.filter((f) => f.cap === n).flatMap((f) => f.necesita.map((x) => porId.get(x)!.cap)))].filter((c) => c !== n).sort((a, b) => a - b);
export const usadoPor = (n: number) => [...new Set(fichas.filter((f) => f.necesita.some((x) => porId.get(x)!.cap === n)).map((f) => f.cap))].filter((c) => c !== n).sort((a, b) => a - b);
/** Las fichas que una demostración menciona y que no están entre sus previas, directas ni lejanas. */
export function soloDemostracion(id: string) {
  const v = new Set<string>(), entra = (x: string) => { for (const y of porId.get(x)!.necesita) if (!v.has(y)) { v.add(y); entra(y); } };
  entra(id);
  return porId.get(id)!.cita.filter((x) => !v.has(x));
}
/** "los capítulos 2, 5 y 6". */
export const enLista = (l: number[]) => (l.length > 1 ? `los capítulos ${l.slice(0, -1).join(", ")} y ${l.at(-1)}` : `el capítulo ${l[0]}`);
/** Los símbolos pesan casi tanto como el resto del catálogo y solo los usa el Índice: llegan cuando se piden. */
export const cargaSimbolos = () => import("virtual:simbolos");
/** Las guías que mencionan una ficha, con el primer paso que la usa. */
export const guiasDe = (id: string) => guias.flatMap((g) => { const usa = (h: string) => h.includes(`data-termino="${id}"`), n = g.pasos.findIndex((p) => usa(p.html)) + 1; return n || usa(g.html) ? [{ id: g.id, titulo: g.titulo, paso: n }] : []; });

import { capitulos, cargas, dinamicas, diseno, edicionLohr, fichas, guias, historias, lohr, sentidos } from "virtual:catalogo";
import type { Ficha } from "./tipos";

export { capitulos, cargas, dinamicas, diseno, edicionLohr, fichas, guias, historias, lohr, sentidos };
/** Las fichas que ya se cargaron, para pintarlas sin espera. */
export const abiertas = new Map<string, Ficha>();
export const traeFicha = async (id: string) => { const f = (await cargas[id]?.())?.default ?? null; if (f) abiertas.set(id, f); return f; };
export const porId = new Map(fichas.map((f) => [f.id, f]));
export const CAPITULOS = ["La media de la muestra", "Probabilidad condicional y grupos", "Contrafactual y experimentos", "Pruebas, tamaño y poder", "Pesos y estratos", "Conglomerados y etapas", "Error en muestras complejas", "Falta de respuesta y calibración", "Error de medición", "Muestras sin sorteo", "Regresión: describir y controlar", "Regresión con encuestas", "Diferencias en diferencias y panel", "Evaluación sin sorteo", "Vectores y matrices", "Proyección y sistemas", "Derivadas, óptimos y aproximaciones", "Integrales y densidades", "Valores propios e índices", "Inferencia formal"]
  .map((titulo, i) => ({ n: i + 1, titulo, estante: i + 1 > 17, fichas: fichas.filter((f) => f.cap === i + 1), pagina: capitulos.find((c) => c.n === i + 1) }));
export type Parte = "estadistica" | "muestreo" | "impacto" | "matematica";
export const PARTES: { clave: Parte; titulo: string; caps: number[] }[] = [
  { clave: "estadistica", titulo: "Estadística", caps: [1, 2, 4, 11, 12, 20] },
  { clave: "muestreo", titulo: "Encuestas", caps: [5, 6, 7, 8, 9, 10] },
  { clave: "impacto", titulo: "Evaluación de impacto", caps: [3, 13, 14] },
  { clave: "matematica", titulo: "Matemática", caps: [15, 16, 17, 18, 19] },
];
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

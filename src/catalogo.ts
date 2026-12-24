import { capitulos, cargas, dinamicas, diseno, edicionLohr, fichas, guias, historias, lohr, sentidos } from "virtual:catalogo";
import type { Ficha } from "./tipos";

export { capitulos, cargas, dinamicas, diseno, edicionLohr, fichas, guias, historias, lohr, sentidos };
/** Las fichas que ya se cargaron, para pintarlas sin espera. */
export const abiertas = new Map<string, Ficha>();
export const traeFicha = async (id: string) => { const f = (await cargas[id]?.())?.default ?? null; if (f) abiertas.set(id, f); return f; };
export const porId = new Map(fichas.map((f) => [f.id, f]));
export const CAPITULOS = ["La media de la muestra", "Dentro de un grupo", "Contrafactual y experimentos", "Pruebas, tamaño y poder", "Pesos y estratos", "Conglomerados y etapas", "El error en una muestra compleja", "Quién falta", "La pregunta también falla", "Muestras sin sorteo", "Regresión: describir y controlar", "Regresión con encuestas", "Diferencias en diferencias y panel", "Cuando nadie sorteó el programa", "Vectores y matrices", "Proyección y sistemas", "Derivadas, óptimos y aproximaciones", "Integrales y densidades", "Valores propios e índices", "Inferencia formal"]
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

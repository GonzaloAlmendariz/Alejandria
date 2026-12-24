import { cuantil, fijo } from "../comun/numeros";
import { CUENTAS, inicio, numeros } from "./Calculadora";
import type { Guia } from "../tipos";

/* El texto para copiar de una guía lleva los números de sus calculadoras. En el archivo van entre llaves: {entrevistas}. */

export type Valores = Record<string, Record<string, string>>;
const Z = cuantil(0.975);
const n = (x: number) => String(Number(x.toPrecision(6))).replace("-", "−");
/** El margen se redondea a un decimal, salvo que se pierda. */
const margen = (e: number) => (e >= 0.05 ? n(Number(fijo(e, 1))) : fijo(e, 2));

type Datos = Record<string, string>;
const DATOS: Record<string, (v: Valores) => Datos> = {
  "escribir-ficha": (v) => {
    const { n: k, b, r } = numeros("deff", v.deff), d = 1 + (b - 1) * r;
    return { entrevistas: n(k), margen: margen(100 * Z * Math.sqrt((0.25 * d) / k)), deff: n(Number(fijo(d, 2))) };
  },
};

export const alAbrir = (g: Guia): Valores => Object.fromEntries(g.pasos.flatMap(({ calculadora: c }) => (c ? [[c.cual, inicio(c.cual, c.datos)]] : [])));
const sirve = (cual: string, x: Record<string, string>) => {
  const { campos, hace, opcionales } = CUENTAS[cual], v = numeros(cual, x);
  return campos.every(([k]) => (x[k].trim() ? Number.isFinite(v[k]) : opcionales?.includes(k))) && typeof hace(v, {}) !== "string";
};

/** El texto con los números de ahora, o null si a una calculadora le falta un dato. */
export function textoDe(id: string, plantilla: string, v: Valores) {
  if (!DATOS[id]) return plantilla;
  if (!Object.entries(v).every(([cual, x]) => sirve(cual, x))) return null;
  const d = DATOS[id](v);
  return plantilla.replace(/\{(\w+)\}/g, (_, k: string) => { if (!(k in d)) throw new Error(`${id}: el texto pide {${k}} y nadie lo calcula`); return d[k]; });
}

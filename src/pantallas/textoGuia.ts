import { cuantil, fijo } from "../comun/numeros";
import { CUENTAS, inicio, numeros } from "./Calculadora";
import type { Guia } from "../tipos";

/* El texto para copiar de una guía lleva los números de sus calculadoras. En el archivo van entre llaves: {entrevistas}. */

export type Valores = Record<string, Record<string, string>>;
const Z = cuantil(0.975), RESPUESTA = 0.65;
const n = (x: number) => String(Number(x.toPrecision(6))).replace("-", "−");
/** El margen se redondea a un decimal, salvo que se pierda. */
const margen = (e: number) => (e >= 0.05 ? n(Number(fijo(e, 1))) : fijo(e, 2));

/** El tamaño con el efecto de diseño. Si la población no es enorme, se corrige después. */
function entrevistas(v: Valores) {
  const { e, p, N, c } = numeros("cuanta-gente", v["cuanta-gente"]), { b, r } = numeros("deff", v.deff), z = cuantil(0.5 + c / 200);
  const m = Math.ceil((z * z * p * (100 - p)) / (e * e) - 1e-9) * (1 + (b - 1) * r);
  return Math.ceil((N > 0 ? m / (1 + (m - 1) / N) : m) - 1e-9);
}

type Datos = Record<string, string>;
const DATOS: Record<string, (v: Valores, propio: boolean) => Datos> = {
  "cuanta-gente": (v, propio) => {
    const { e, p, N, c } = numeros("cuanta-gente", v["cuanta-gente"]), { n: k, b, r } = numeros("deff", v.deff), d = 1 + (b - 1) * r, hay = N > 0;
    // Si se escribió otro número de entrevistas, el margen sale de él.
    const queda = propio ? cuantil(0.5 + c / 200) * Math.sqrt((d * p * (100 - p) * (hay ? (N - k) / (N - 1) : 1)) / k) : e;
    return { entrevistas: n(k), poblacion: hay ? ` en una población de ${n(N)}` : "", margen: propio ? margen(queda) : n(e), porcentaje: n(p), confianza: n(c), deff: n(Number(fijo(d, 2))), grupo: n(b), icc: n(r), viviendas: String(Math.ceil(k / RESPUESTA - 1e-9)) };
  },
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

/** En "Tamaño de la muestra", la segunda calculadora sigue a la primera hasta que se escribe en ella otro número de entrevistas. */
export function enlaza(id: string, v: Valores, propio: boolean): Valores {
  if (id !== "cuanta-gente" || propio || !sirve("cuanta-gente", v["cuanta-gente"])) return v;
  const deff = { ...v.deff, n: "1000000" }; // solo para revisar los otros dos campos
  return sirve("deff", deff) ? { ...v, deff: { ...v.deff, n: String(entrevistas(v)) } } : v;
}

/** El texto con los números de ahora, o null si a una calculadora le falta un dato. */
export function textoDe(id: string, plantilla: string, v: Valores, propio: boolean) {
  if (!DATOS[id]) return plantilla;
  if (!Object.entries(v).every(([cual, x]) => sirve(cual, x))) return null;
  if (id === "cuanta-gente") { const { N } = numeros("cuanta-gente", v["cuanta-gente"]), { n: k } = numeros("deff", v.deff); if (N > 0 && k > N) return null; }
  const d = DATOS[id](v, propio);
  return plantilla.replace(/\{(\w+)\}/g, (_, k: string) => { if (!(k in d)) throw new Error(`${id}: el texto pide {${k}} y nadie lo calcula`); return d[k]; });
}

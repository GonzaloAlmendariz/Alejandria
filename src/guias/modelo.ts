import { comoSeLee } from "../comun/cuentas";
import { cuantil, fijo, lee, Phi } from "../comun/numeros";

/* Una guía con datos propios: los campos se reparten entre los pasos con ":::campos" y todos alimentan un solo resultado. */

export type Datos = Record<string, string>;
export type Opcion = { v: string; r: string; /** Al lado, en chico. */ d?: string; /** Al elegirla escribe en otros campos, y se ve elegida mientras ellos sigan así. */ pone?: Datos };
export type Campo = {
  r: string; de: string; opciones?: Opcion[]; ve?: (x: Datos) => boolean;
  /** Un campo de texto puede quedar vacío: en el texto sale entre corchetes. Uno opcional vacío es NaN. */
  texto?: true; opcional?: true; nota?: string;
  /** Una tabla con una fila por elemento. Se guarda como texto: una línea por fila y "|" entre columnas. */
  tabla?: { columnas: string[]; salidas: string[]; fila: string; /** Qué teclado abre el teléfono en las columnas de números: "text" si puede haber negativos. */ teclado?: "decimal" | "text" };
};
export type Intervalo = { valor: number; de: number; a: number; /** Hasta dónde llega el dibujo, y la línea con la que se compara. */ min: number; max: number; marca?: number; dice?: string };
export type Resultado = { cifras: { r: string; v: string }[]; intervalo?: Intervalo; /** Lo que va entre [corchetes] falta y se ve marcado. */ texto?: string; avisos?: string[];
  /** Un resultado con nombre, que se explica por partes y lleva a sus fichas. */
  titulo?: string; partes?: { r: string; t: string }[]; fichas?: string[];
  /** Las salidas de cada fila de la tabla. */ filas?: string[][] };
export type Modelo = { campos: Record<string, Campo>; hace: (n: Record<string, number>, x: Datos) => Resultado | string };

export const Z = cuantil(0.975);
export const n = (x: number) => String(Number(x.toPrecision(6))).replace("-", "−");
/** Un margen lleva un decimal, salvo que se pierda. */
export const puntos = (e: number) => (Math.abs(e) >= 0.05 || e === 0 ? n(Number(e.toFixed(1))) : fijo(e, 2));
export const uno = (x: number) => fijo(Math.abs(x) < 0.05 ? 0 : x, 1).replace("-", "−");
/** Con los decimales que se piden, sin "−0.0". */
export const fijoDe = (x: number, d: number) => fijo(Math.abs(x) < 0.5 / 10 ** d ? 0 : x, d).replace("-", "−");
export const valorP = (z: number) => { const p = 2 * (1 - Phi(Math.abs(z))); return p < 0.001 ? "Menor que 0.001" : fijo(p, 3); };
export const filasDe = (x: string) => x.split("\n").map((f) => f.split("|"));
export const miles = (x: number) => (x >= 10000 ? String(x).replace(/\B(?=(\d{3})+$)/g, "\u00a0") : String(x));
export const falta = (x: string, que: string) => x.trim() || `[${que}]`;

export const alAbrir = (m: Modelo): Datos => Object.fromEntries(Object.entries(m.campos).filter(([, c]) => !c.opciones?.some((o) => o.pone)).map(([k, c]) => [k, c.de]));
const numerico = (c: Campo) => !c.opciones && !c.texto && !c.tabla;
export const lectura = (c: Campo, x: string) => lee(x, comoSeLee(c.r));
export const elegida = (o: Opcion, x: Datos, valor: string) => (o.pone ? Object.entries(o.pone).every(([k, v]) => x[k]?.trim() === v) : valor === o.v);

/** El resultado con los datos de ahora, o la frase que dice qué falta corregir. */
export function calcula(m: Modelo, x: Datos): Resultado | string {
  const a = Object.entries(m.campos).filter(([, c]) => numerico(c) && (c.ve?.(x) ?? true)), v = Object.fromEntries(a.map(([k, c]) => [k, x[k].trim() ? lectura(c, x[k]) : NaN]));
  for (const [k, c] of a) {
    if (!x[k].trim()) { if (!c.opcional) return `Falta: ${c.r}.`; }
    else if (!Number.isFinite(v[k])) return `"${x[k]}" no es un número.`;
  }
  return m.hace(v, x);
}

/** Los datos con los que se hizo el cálculo, para guardarlos junto al resultado. */
export function registro(titulo: string, m: Modelo, x: Datos, fecha: string) {
  const r = calcula(m, x);
  if (typeof r === "string") return null;
  const datos = Object.entries(m.campos).filter(([k, c]) => (c.ve?.(x) ?? true) && !c.opciones?.some((o) => o.pone) && x[k].trim()).map(([k, c]) => `${c.r}: ${c.opciones ? c.opciones.find((o) => o.v === x[k])!.r : c.tabla ? filasDe(x[k]).map((f) => f.join(", ")).join(". ") : c.texto ? x[k].trim() : n(lectura(c, x[k]))}`);
  return `${titulo}, ${fecha}\n\nDatos\n${datos.join("\n")}\n\nResultado\n${[...(r.titulo ? [r.titulo] : []), ...r.cifras.map((c) => `${c.r}: ${c.v}`), ...(r.partes ?? []).map((p) => `${p.r}: ${p.t}`)].join("\n")}`;
}

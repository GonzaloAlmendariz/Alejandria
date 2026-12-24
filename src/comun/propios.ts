import { useSyncExternalStore } from "react";
import { CUENTAS, inicio, numeros } from "./cuentas";

/* Los números escritos en las calculadoras durante esta visita. No se guardan. Sirven para el código de R de la misma
   ficha y para ofrecerlos en otra calculadora. */
type Datos = Record<string, string>;
let escritos: Record<string, Datos> = {};
const oyen = new Set<() => void>();
export function escribe(cual: string, x: Datos) { escritos = { ...escritos, [cual]: x }; oyen.forEach((f) => f()); }
const oye = (f: () => void) => { oyen.add(f); return () => { oyen.delete(f); }; };
export const useEscritos = () => useSyncExternalStore(oye, () => escritos);

/** Los números de una calculadora que se cambió y tiene todos sus datos, o null. */
export function numerosDe(cual: string, x: Datos | undefined) {
  if (!x) return null;
  const c = CUENTAS[cual], de = inicio(cual), v = numeros(cual, x);
  if (c.campos.every(([k]) => x[k] === de[k]) || c.campos.some(([k]) => (x[k].trim() ? Number.isNaN(v[k]) : !c.opcionales?.includes(k)))) return null;
  return typeof c.hace(v, {}) === "string" ? null : v;
}

/** De qué calculadora sale cada dato que otra puede usar. */
const SALE: Record<string, { de: string; que: string; valor: (v: Record<string, number>) => string }> = {
  entrevistas: { de: "cuanta-gente", que: "entrevistas", valor: (v) => (CUENTAS["cuanta-gente"].hace(v, {}) as { valor: string }).valor },
  efecto: { de: "deff", que: "como efecto de diseño", valor: ({ b, r }) => String(Number((1 + (b - 1) * r).toFixed(2))) },
};
const ENTRA: Record<string, { campo: string; dato: string }> = { deff: { campo: "n", dato: "entrevistas" }, tamano: { campo: "f", dato: "efecto" }, poder: { campo: "f", dato: "efecto" }, emd: { campo: "f", dato: "efecto" } };

/** Un número que ya se obtuvo en otra calculadora y sirve en esta, si todavía tiene el del ejemplo. */
export function propioPara(cual: string, x: Datos, todos: Record<string, Datos>) {
  const e = ENTRA[cual], s = e && SALE[e.dato], v = s && numerosDe(s.de, todos[s.de]);
  if (!v || x[e.campo] !== inicio(cual)[e.campo]) return null;
  const valor = s.valor(v);
  return valor === x[e.campo] ? null : { campo: e.campo, valor, de: s.de, que: s.que };
}

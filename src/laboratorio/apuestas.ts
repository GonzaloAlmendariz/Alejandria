import type { Datos, Evento } from "../avance/eventos";

export type Apuesta = Extract<Evento, { tipo: "dinamica" }>;
export const SEGURIDAD = [["tanteo", "Al tanteo"], ["creo", "Con cierta seguridad"], ["seguro", "Con mucha seguridad"]] as const satisfies readonly [Extract<Datos, { tipo: "dinamica" }>["seguridad"], string][];
export const apuestas = (eventos: Evento[]) => eventos.filter((e): e is Apuesta => e.tipo === "dinamica").sort((a, b) => a.t - b.t);
/** Cerca es quedar a menos de una cuarta parte del valor, con el mismo signo. */
export const cerca = (apuesta: number, real: number) => (real === 0 ? apuesta === 0 : apuesta / real >= 0.8 && apuesta / real <= 1.25);
export const claveGemelo = (id: string) => `laboratorio-${id}`;
/** Cuántas veces quedaste cerca según lo seguro que estabas. */
export const calibra = (l: Apuesta[]) => SEGURIDAD.map(([k, dice]) => { const s = l.filter((e) => e.seguridad === k); return { k, dice, n: s.length, bien: s.filter((e) => e.cerca).length }; });
/** Una frase que compara la apuesta con lo que salió. */
export function compara(a: number, r: number) {
  if (cerca(a, r)) return "Quedaste cerca.";
  if (a * r < 0) return "Salió con el signo contrario.";
  const k = Math.abs(a / r);
  return k > 1 ? (k >= 1.75 ? `Es ${Math.round(k) === 2 && k < 2.25 ? "el doble" : `${Number(k.toFixed(1))} veces lo que era`}.` : "Está algo por encima del resultado.") : k <= 0.6 ? (k < 0.1 ? "El resultado es mucho mayor." : k > 0.45 ? "Era cerca del doble." : `Era ${Number((1 / k).toFixed(1))} veces tu apuesta.`) : "Está algo por debajo del resultado.";
}

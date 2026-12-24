import type { Datos, Evento } from "../avance/eventos";
import type { Dinamica } from "../tipos";

export type Apuesta = Extract<Evento, { tipo: "dinamica" }>;
export const SEGURIDAD = [["tanteo", "Al tanteo"], ["creo", "Con cierta seguridad"], ["seguro", "Con mucha seguridad"]] as const satisfies readonly [Extract<Datos, { tipo: "dinamica" }>["seguridad"], string][];
export const apuestas = (eventos: Evento[]) => eventos.filter((e): e is Apuesta => e.tipo === "dinamica").sort((a, b) => a.t - b.t);
/** La última apuesta de una dinámica, si se salió antes de ver el resultado. */
export function sinResultado(id: string, eventos: Evento[]) {
  const u = eventos.filter((e): e is Extract<Evento, { tipo: "apuesta" }> => e.tipo === "apuesta" && e.dinamica === id).reduce<Extract<Evento, { tipo: "apuesta" }> | null>((a, b) => (a && a.t > b.t ? a : b), null);
  return u && !eventos.some((e) => e.tipo === "dinamica" && e.dinamica === id && e.semilla === u.semilla) ? u : null;
}
/** Donde nadie conoce el valor real la apuesta no se califica: con qué se compara y qué se dice. */
export const SIN_CALIFICAR: Record<string, { con: string; dice: (a: number) => string }> = {
  multa: { con: "Tercer estudio", dice: (a) => frenteAlTercero(a) },
  "sin-programa": { con: "Doble resta", dice: () => "Ninguno de los dos puntos se puede observar." },
};
export const seCalifica = (id: string) => !(id in SIN_CALIFICAR);
/** Dónde queda la apuesta frente al intervalo del tercer estudio. */
export const frenteAlTercero = (a: number) => (a >= 0.1 && a <= 2.1 ? "La apuesta está dentro del intervalo del tercer estudio, que va de 0.1 a 2.1." : `La apuesta está por ${a < 0.1 ? "debajo" : "encima"} del intervalo del tercer estudio, que va de 0.1 a 2.1.`);
/** Cerca es quedar a menos de una cuarta parte del valor, con el mismo signo. En los porcentajes altos eso sería demasiado: ahí es a 5 puntos o menos. */
export const cerca = (apuesta: number, real: number, deCien = false) => deCien ? Math.abs(apuesta - real) <= 5 : (real === 0 ? apuesta === 0 : apuesta / real >= 0.8 && apuesta / real <= 1.25);
export const claveGemelo = (id: string) => `laboratorio-${id}`;
/** La primera apuesta de cada pregunta. Al repetirla con los mismos datos la respuesta ya se conoce, así que no suma. */
export const primeras = (l: Apuesta[]) => {
  const v = new Set<string>();
  return l.filter((e) => { const k = ["sube-baja", "inventa", "ojo"].includes(e.dinamica) ? e.dinamica : `${e.dinamica} ${e.decision}`; return !v.has(k) && v.add(k); }); // en esas, la decisión es lo que se respondió
};
/** Las que se marcaron con mucha seguridad y quedaron lejos, hasta que otra queda cerca: con otros datos, si la dinámica los tiene. Primero la más reciente. */
export const porRevisar = (l: Apuesta[], conOtros: (id: string) => boolean) => {
  const p = primeras(l).filter((e) => seCalifica(e.dinamica));
  return p.filter((u) => u.seguridad === "seguro" && !u.cerca && !(conOtros(u.dinamica) ? p : l).some((e) => e.dinamica === u.dinamica && e.t > u.t && e.cerca)).filter((u, i, t) => t.findLastIndex((x) => x.dinamica === u.dinamica) === i).reverse().slice(0, 3);
};
/** Por dinámica, la primera apuesta y la última hecha con otros datos. Cada una, como cuántas veces el resultado: nada si el signo es el contrario. */
export const historial = (l: Apuesta[]) => {
  const p = primeras(l).filter((e) => seCalifica(e.dinamica)), veces = (e?: Apuesta) => (e && e.real !== 0 && e.apuesta / e.real > 0 ? e.apuesta / e.real : null);
  return [...new Set(p.map((e) => e.dinamica))].map((id) => { const suyas = p.filter((e) => e.dinamica === id), a = suyas[0], z = suyas.length > 1 ? suyas.at(-1) : undefined; return { id, a, z, va: veces(a), vz: veces(z) }; });
};
/** Cuántas veces quedaste cerca según lo seguro que estabas. */
export const calibra = (l: Apuesta[]) => SEGURIDAD.map(([k, dice]) => { const s = primeras(l).filter((e) => e.seguridad === k && seCalifica(e.dinamica)); return { k, dice, n: s.length, bien: s.filter((e) => e.cerca).length }; });
/** De dónde sale una apuesta reconocible. Un número exacto se explica aunque haya quedado cerca. */
export const explica = (rangos: Dinamica["apuesta"]["rangos"], apuesta: number, decision: string, bien: boolean) =>
  rangos.find((x) => apuesta >= x.de && apuesta <= x.a && (!bien || x.de === x.a) && (!x.solo || x.solo.some((s) => (s ? decision.startsWith(s) : !decision))))?.dice;
/** Una frase que compara la apuesta con lo que salió. */
export function compara(a: number, r: number, deCien = false) {
  if (cerca(a, r, deCien)) return "Quedaste cerca.";
  if (a * r < 0) return "Salió con el signo contrario.";
  if (r < 0) return a === 0 ? "El resultado está por debajo de cero." : `El signo es correcto. El resultado está más ${a < r ? "cerca" : "lejos"} de cero que la apuesta.`;
  const k = Math.abs(a / r);
  return k > 1 ? (k >= 1.75 ? `Es ${Math.round(k) === 2 && k < 2.25 ? "el doble" : `${Number(k.toFixed(1))} veces lo que era`}.` : "Está algo por encima del resultado.") : k <= 0.6 ? (k < 0.1 ? "El resultado es mucho mayor." : k > 0.45 ? "Era cerca del doble." : `Era ${Number((1 / k).toFixed(1))} veces tu apuesta.`) : "Está algo por debajo del resultado.";
}

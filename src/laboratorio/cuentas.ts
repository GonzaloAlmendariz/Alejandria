import { azar, media, normal, S2, sortea, type Azar } from "../comun/numeros";
import { DISTRITOS, distrito, MANZANAS, manzana, PARADAS, TODOS } from "../figuras/ciudad3d";

/** Cuentas del laboratorio, sin pantalla, para poder probarlas. */
export type Barrio = keyof typeof PARADAS;
export const NOMBRES: [Barrio, string][] = [["parecidos", "Muy parecidos"], ["mezclados", "Algo parecidos"], ["revueltos", "Casi sin parecido"]];
export const promedio = (Y: number[], l: number[]) => media(l.map((k) => Y[k]));
const DE = [0, 1, 2, 3].map((d) => MANZANAS.map((_, m) => m).filter((m) => distrito(MANZANAS[m][0]) === d));

/** Error estándar exacto de elegir m manzanas y k hogares en cada una; con distritos, m/4 manzanas en cada uno. */
export function errorDosEtapas(Y: number[], m: number, k: number, porDistrito: boolean) {
  const medias = MANZANAS.map((l) => promedio(Y, l)), dentro = MANZANAS.map((l) => S2(l.map((i) => Y[i])));
  const v = (ms: number[], a: number) => ((1 - a / ms.length) * S2(ms.map((i) => medias[i]))) / a + ((1 - k / 25) * media(ms.map((i) => dentro[i]))) / (a * k);
  return Math.sqrt(porDistrito ? DE.reduce((s, ms) => s + v(ms, m / 4) / 16, 0) : v(MANZANAS.map((_, i) => i), m));
}
export const dosEtapas = (m: number, k: number, porDistrito: boolean, r: Azar) =>
  (porDistrito ? DE.flatMap((ms) => sortea(ms, m / 4, r)) : sortea(MANZANAS.map((_, i) => i), m, r)).flatMap((i) => sortea(MANZANAS[i], k, r));

export const COSTO = { total: 2400, llegar: 60, encuesta: 15 };
export const cuesta = (m: number, k: number) => m * (COSTO.llegar + k * COSTO.encuesta);
/** Los diseños que caben más cerca de uno que no: con menos hogares por manzana y con menos manzanas. */
export function cercanos(m: number, k: number, porDistrito: boolean): [number, number][] {
  const k2 = Math.floor((COSTO.total / m - COSTO.llegar) / COSTO.encuesta), m2 = Math.floor(COSTO.total / cuesta(1, k) / (porDistrito ? 4 : 1)) * (porDistrito ? 4 : 1);
  return [...(k2 >= 1 ? [[m, k2] as [number, number]] : []), ...(m2 >= (porDistrito ? 4 : 2) ? [[m2, k] as [number, number]] : [])];
}
/** El mejor diseño que cabe en el presupuesto. */
export function mejor(Y: number[], porDistrito: boolean) {
  let r = { m: 0, k: 0, e: Infinity };
  for (let m = porDistrito ? 4 : 2; m <= 36; m += porDistrito ? 4 : 1) for (let k = 1; k <= 25; k++) if (cuesta(m, k) <= COSTO.total) { const e = errorDosEtapas(Y, m, k, porDistrito); if (e < r.e) r = { m, k, e }; }
  return r;
}

/** Cuatro manzanas enteras: el intervalo que las trata como cien hogares sueltos y el que usa las cuatro medias. */
export function audita(Y: number[], r: Azar) {
  const ms = sortea(MANZANAS, 4, r), y = ms.flat().map((k) => Y[k]), m = media(y), f = 8 / 9;
  return { m, malo: 1.96 * Math.sqrt((f * S2(y)) / 100), bueno: 3.182 * Math.sqrt((f * S2(ms.map((l) => promedio(Y, l)))) / 4) };
}

export const REPARTOS = [["pobres", "Los 450 que menos gastan"], ["distritos", "Dos distritos enteros"], ["anotan", "Quienes se inscriben"], ["hogar", "Por sorteo entre hogares"], ["manzana", "Por sorteo entre manzanas"]] as const;
export type Reparto = (typeof REPARTOS)[number][0];
export function reparte(como: Reparto, Y: number[], r: Azar): number[] {
  if (como === "pobres") return [...TODOS].sort((a, b) => Y[a] - Y[b]).slice(0, 450);
  if (como === "distritos") return DISTRITOS.map((l) => ({ l, m: promedio(Y, l) })).sort((a, b) => a.m - b.m).slice(0, 2).flatMap((x) => x.l);
  // Se anota más quien gasta más, con bastante azar de por medio.
  if (como === "anotan") { const v = Float64Array.from(TODOS, (k) => Y[k] + 12 * normal(r)), corte = v.slice().sort()[450]; return TODOS.filter((k) => v[k] >= corte); }
  return como === "hogar" ? sortea(TODOS, 450, r) : sortea(MANZANAS, 18, r).flat();
}
export function brecha(Y: number[], entran: number[]) {
  let dentro = 0, todo = 0;
  for (const k of entran) dentro += Y[k];
  for (const y of Y) todo += y;
  return dentro / entran.length - (todo - dentro) / (Y.length - entran.length);
}

/** Un estudio con dos grupos iguales y desviación 20. */
export function estudio(efecto: number, n: number, r: Azar) {
  const g = (m: number) => Array.from({ length: n / 2 }, () => m + 20 * normal(r)), a = g(efecto), b = g(0), d = media(a) - media(b), e = Math.sqrt((S2(a) + S2(b)) / (n / 2));
  return { d, e, sale: Math.abs(d) > 1.96 * e };
}

export const VISITAS = [["una", "400 puertas, una visita"], ["pesos", "400 puertas y pesos por distrito"], ["vecino", "200 puertas; si no abren, el vecino"], ["tres", "200 puertas, hasta tres visitas"], ["tresp", "Tres visitas y pesos por distrito"]] as const;
export type Visita = (typeof VISITAS)[number][0];
export const abre = (g: number) => Math.max(0.15, Math.min(0.9, 1.05 - 0.025 * g));
export function visita(como: Visita, Y: number[], r: Azar) {
  const quien: number[] = [];
  let toques = 0;
  for (const k of sortea(TODOS, como === "una" || como === "pesos" ? 400 : 200, r)) {
    if (como === "vecino") for (let j = k, t = 0; t < 60; t++) { toques++; if (r() < abre(Y[j])) { quien.push(j); break; } j = MANZANAS[manzana(k)][Math.floor(r() * 25)]; }
    else for (let t = 0; t < (como === "tres" || como === "tresp" ? 3 : 1); t++) { toques++; if (r() < abre(Y[k])) { quien.push(k); break; } }
  }
  const pesa = como === "pesos" || como === "tresp";
  return { quien, toques, m: pesa ? media([0, 1, 2, 3].map((d) => quien.filter((k) => distrito(k) === d)).filter((l) => l.length).map((l) => promedio(Y, l))) : promedio(Y, quien) };
}

export const PUEBLOS = [{ n: "Olmos", c: [2, 2, 8, 8] }, { n: "Alisos", c: [3, 4, 6, 7] }, { n: "Sauces", c: [2, 3, 7, 8] }, { n: "Cedros", c: [1, 5, 5, 9] }];
export const errorDeDos = (c: number[]) => Math.sqrt(((1 - 2 / 4) * S2(c)) / 2);
export type Medida = { de: "extremos" | "promedio"; signo: "abs" | "cuad"; junta: "media" | "mayor" };
export function mide(c: number[], { de, signo, junta }: Medida) {
  const f = (x: number) => (signo === "abs" ? Math.abs(x) : x * x);
  if (de === "extremos") return f(Math.max(...c) - Math.min(...c));
  const d = c.map((x) => f(x - media(c)));
  return junta === "media" ? media(d) : Math.max(...d);
}
/** ¿La cuenta pone a los pueblos en el mismo orden que el error real, sin empates? */
export const ordenaBien = (m: Medida) => { const l = PUEBLOS.map((p) => [errorDeDos(p.c), mide(p.c, m)]).sort((a, b) => a[0] - b[0]); return l.every((x, i) => i === 0 || x[1] > l[i - 1][1] + 1e-9); };

export const repite = <T,>(n: number, semilla: number, f: (r: Azar) => T) => { const r = azar(semilla); return Array.from({ length: n }, () => f(r)); };

/** Desviaciones del gasto en los cuatro distritos de la prueba piloto. */
export const PILOTOS = { iguales: [7, 8, 9, 10], distintos: [3, 4, 6, 15] };
/** Error de repartir n encuestas en cuatro distritos de 225 hogares con desviaciones S. */
export const errorCuatro = (n: number[], S: number[]) => Math.sqrt(S.reduce((a, x, i) => a + x * x * (1 / n[i] - 1 / 225), 0) / 16);
/** Reparte cien encuestas según las desviaciones de una prueba piloto de k hogares por distrito, que cuenta entre las cien. */
export function segunPiloto(S: number[], k: number, r: Azar) {
  const e = S.map((x) => Math.sqrt(S2(Array.from({ length: k }, () => x * normal(r))))), n = [k, k, k, k];
  for (let q = 100 - 4 * k; q > 0; q--) { const z = e.map((x, i) => (x * x) / (n[i] * (n[i] + 1))); n[z.indexOf(Math.max(...z))]++; }
  return { n, x: errorCuatro(n, S) };
}

/** Aprobación real de las diez regiones, de cada cien. La quinta es la primera de verdad. */
export const REGIONES = [45, 41, 47, 43, 48, 40, 46, 44, 42, 45];
/** Error de una región con n entrevistas y un efecto de diseño de 1.5 por las manzanas. */
export const errorRegion = (p: number, n: number) => 100 * Math.sqrt(((p / 100) * (1 - p / 100) * 1.5) / n);
export const encuestaRegiones = (n: number, r: Azar) => REGIONES.map((p) => p + errorRegion(p, n) * normal(r));

/** Ancho del tramo central con 95 de cada 100 en una montaña dibujada por columnas de igual ancho. */
export function tramoDibujado(altura: number[], paso: number) {
  const total = altura.reduce((a, b) => a + b, 0);
  if (!total) return 0;
  const corte = (p: number) => { let van = 0; for (let i = 0; i < altura.length; i++) { if (altura[i] && van + altura[i] >= p * total) return (i + (p * total - van) / altura[i]) * paso; van += altura[i]; } return altura.length * paso; };
  return corte(0.975) - corte(0.025);
}

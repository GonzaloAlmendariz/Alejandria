export const suma = (a: number[]) => a.reduce((s, x) => s + x, 0);
export const media = (a: number[]) => suma(a) / a.length;
/** Varianza dividiendo entre n − 1. */
export const S2 = (a: number[], quita = 1) => { const m = media(a); return suma(a.map((x) => (x - m) ** 2)) / (a.length - quita); };
export const Sxy = (a: number[], b: number[]) => { const ma = media(a), mb = media(b); return suma(a.map((x, i) => (x - ma) * (b[i] - mb))) / (a.length - 1); };

/** Número para leer: punto decimal y signo menos tipográfico. */
export const num = (x: number, d = 2) => {
  const r = Number(x.toFixed(d));
  return r === 0 ? "0" : String(r).replace("-", "−");
};
export const fijo = (x: number, d = 2) => x.toFixed(d).replace(/^-(?=0\.?0*$)/, "").replace("-", "−");

/** Lo que puede significar un número con comas, puntos o espacios. Va primero lo más probable.
 *  Solo hay duda con un separador y tres cifras detrás: "1,200" suele ser mil doscientos y "1.200", uno con dos décimas. */
function cifras(s: string): number[] {
  if (/^(\d+\.?\d*|\.\d+)$/.test(s)) return /^[1-9]\d{0,2}\.\d{3}$/.test(s) ? [Number(s), Number(s.replace(".", ""))] : [Number(s)];
  if (/^[1-9]\d{0,2},\d{3}$/.test(s)) return [Number(s.replace(",", "")), Number(s.replace(",", "."))];
  if (/^\d*,\d+$/.test(s)) return [Number(s.replace(",", "."))];
  if (/^\d{1,3}(?:[ ,'’]\d{3})+(?:\.\d+)?$/.test(s)) return [Number(s.replace(/[ ,'’]/g, ""))]; // 1,200,000.5 y 25'000,000
  if (/^\d{1,3}(?:[ .'’]\d{3})+(?:,\d+)?$/.test(s)) return [Number(s.replace(/[ .'’]/g, "").replace(",", "."))]; // 1.200.000,5
  return [];
}

/** Todas las lecturas posibles de lo que escribe una persona: 0.5, 0,5, 1/2, 1 1/2, −3/50, 40 %, 1,200. Vacío si no es un número.
 *  Con `enPorcentaje`, lo pedido ya está en porcentaje y "40 %" es 40. */
export function lecturas(t: string, enPorcentaje = false): number[] {
  const s = t.trim().replace(/[−–]/g, "-").replace(/\s+/g, " ").replace(/ ?([/%+-]) ?/g, "$1"), m = s.match(/^([+-]?)(?:(\d+) (?=\d{1,2}\/))?([^/%+-]+)(?:\/([^/%+-]+))?(%?)$/);
  if (!m) return [];
  const [, signo, entero, arriba, abajo, cien] = m, k = (signo === "-" ? -1 : 1) / (cien && !enPorcentaje ? 100 : 1);
  return cifras(arriba).flatMap((a) => (abajo ? cifras(abajo) : [1]).map((b) => k * (Number(entero ?? 0) + a / b))).filter(Number.isFinite);
}
/** La lectura más probable. Al contar personas o casos, "1.200" es mil doscientos.
 *  Con `proporcion`, un campo que pide porcentaje entiende 0.5 como 50; para medio por ciento se escribe "0.5 %". */
type Como = { enPorcentaje?: boolean; conteo?: boolean; proporcion?: boolean };
export const lee = (t: string, { enPorcentaje = false, conteo = false, proporcion = false }: Como = {}) => {
  const l = lecturas(t, enPorcentaje), v = (conteo ? l.find(Number.isInteger) : undefined) ?? l[0] ?? NaN;
  return proporcion && v > 0 && v < 1 && !t.includes("%") ? Number((100 * v).toPrecision(12)) : v;
};
/** Varios números en un solo campo. Los separan espacios, punto y coma, o comas si no hay otra cosa. */
export const leeLista = (t: string, como?: Como) => { const s = t.trim().replace(/\s+%/g, "%"); return s.split(/[;\s]/.test(s) ? /\s*;\s*|,?\s+/ : ",").map((x) => x.replace(/,$/, "")).filter(Boolean).map((x) => lee(x, como)); };

/** Azar con semilla: el mismo número da siempre el mismo sorteo. */
export const azar = (semilla: number) => () => {
  semilla |= 0; semilla = (semilla + 0x6d2b79f5) | 0;
  let t = Math.imul(semilla ^ (semilla >>> 15), 1 | semilla);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
export type Azar = () => number;
export const normal = (r: Azar) => Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(2 * Math.PI * r());
/** n elementos sin repetir. */
export const sortea = <T,>(lista: readonly T[], n: number, r: Azar) => {
  const l = [...lista];
  for (let i = 0; i < n; i++) { const j = i + Math.floor(r() * (l.length - i)); [l[i], l[j]] = [l[j], l[i]]; }
  return l.slice(0, n);
};
/** Las posiciones de 0 a n − 1 en un orden al azar, distinto cada vez. */
export const mezcla = (n: number) => sortea(Array.from({ length: n }, (_, i) => i), n, Math.random);
export const combina = <T,>(l: readonly T[], n: number): T[][] => n === 0 ? [[]] : l.flatMap((x, i) => combina(l.slice(i + 1), n - 1).map((c) => [x, ...c]));

/** Acumulada de la normal estándar, con error menor a 1e-7 (serie y fracción continua). */
export function Phi(z: number): number {
  if (z < 0) return 1 - Phi(-z);
  if (z > 8) return 1;
  if (z < 3) { let t = z, s = z; for (let k = 1; k < 80; k++) { t *= (z * z) / (2 * k + 1); s += t; } return 0.5 + s * Math.exp(-z * z / 2) / Math.sqrt(2 * Math.PI); }
  let f = z; for (let k = 40; k > 0; k--) f = z + k / f;
  return 1 - Math.exp(-z * z / 2) / Math.sqrt(2 * Math.PI) / f;
}
export const cuantil = (p: number) => { let a = -9, b = 9; for (let i = 0; i < 70; i++) { const m = (a + b) / 2; if (Phi(m) < p) a = m; else b = m; } return (a + b) / 2; };

/** Probabilidad de que una t con v grados de libertad caiga más lejos que q, a los dos lados. Integra con el cambio t = √v · tan(θ). */
export const tFuera = (q: number, v: number) => {
  const f = (a: number) => Math.cos(a) ** (v - 1), area = (a: number, b: number) => { const n = 400, h = (b - a) / n; let s = f(a) + f(b); for (let i = 1; i < n; i++) s += (i % 2 ? 4 : 2) * f(a + i * h); return (s * h) / 3; };
  const a = Math.atan(q / Math.sqrt(v));
  return 1 - area(0, a) / area(0, Math.PI / 2);
};
export const tCuantil = (p: number, v: number) => { let a = 0, b = 700; for (let i = 0; i < 60; i++) { const m = (a + b) / 2; if (tFuera(m, v) > 2 * (1 - p)) a = m; else b = m; } return (a + b) / 2; };
/** Logaritmo de la función gamma, con la aproximación de Lanczos. El factorial de n es gamma de n + 1. */
export const lnGamma = (x: number): number => { const g = [76.18009172947146, -86.50532032941677, 24.01409824083091, -1.231739572450155, 0.1208650973866179e-2, -0.5395239384953e-5], t = x + 5.5; return (x + 0.5) * Math.log(t) - t + Math.log((2.5066282746310005 * (1.000000000190015 + g.reduce((s, c, i) => s + c / (x + 1 + i), 0))) / x); };

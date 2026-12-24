import { lecturas } from "../comun/numeros";

/* Lee lo que se escribe en el campo de un problema y lo compara con la respuesta y con los errores previstos. */

/** Cuenta corta: + − × / ^ √ y paréntesis. NaN si algo no se entiende. */
export function calcula(s: string): number {
  let i = 0;
  const suma = (): number => { let v = producto(); while (s[i] === "+" || s[i] === "-") v = s[i++] === "+" ? v + producto() : v - producto(); return v; };
  const producto = (): number => { let v = signo(); for (;;) { if (s[i] === "*") { i++; v *= signo(); } else if (s[i] === "/") { i++; v /= signo(); } else if (s[i] === "√" || s[i] === "(") v *= potencia(); else return v; } };
  const signo = (): number => { if (s[i] === "-") { i++; return -signo(); } if (s[i] === "+") { i++; return signo(); } return potencia(); };
  const potencia = (): number => { const b = uno(); if (s[i] !== "^") return b; i++; return b ** signo(); };
  const uno = (): number => {
    if (s[i] === "√") { i++; return Math.sqrt(uno()); }
    if (s[i] === "(") { i++; const v = suma(); return s[i++] === ")" ? v : NaN; }
    const m = /^(\d+\.?\d*|\.\d+)/.exec(s.slice(i));
    if (!m) return NaN;
    i += m[0].length;
    return Number(m[0]);
  };
  const v = suma();
  return i === s.length ? v : NaN;
}

const UNIDAD = /(\d|\)|%|[½¼¾]) ?(%|por ciento|sol(?:es)?|puntos?|hogares|viviendas|casas|personas|alumnos|niños|encuestas|entrevistas|casos|horas|minutos|años|grados|veces)\.?$/i;
const FRACCIONES: Record<string, string> = { "½": "1/2", "¼": "1/4", "¾": "3/4" };
const cual = (u: string) => (/^(%|por ciento)$/i.test(u) ? "%" : /^sol/i.test(u) ? "soles" : /^punto/i.test(u) ? "puntos" : u.toLowerCase());

export type Leido = { /** Todas las lecturas posibles, sin convertir el porcentaje. */ valores: number[]; unidad?: string; /** Se escribió una cuenta, y no un número. */ cuenta: boolean };
/** Acepta "12 soles", "√(14/3)", "2½" o "3 × 4". Un número simple se lee con las reglas de toda la app. */
export function leeRespuesta(texto: string): Leido {
  let t = texto.trim().replace(/[−–\u2014]/g, "-").replace(/\s+/g, " ").replace(/^(≈|~|=|S\/\.?) ?/i, "");
  const u = UNIDAD.exec(t), unidad = u ? cual(u[2]) : undefined;
  if (u) t = t.slice(0, u.index + u[1].length);
  t = t.replace(/(\d) ?([½¼¾])/g, (_, a, f) => `${a} ${FRACCIONES[f]}`).replace(/[½¼¾]/g, (f) => FRACCIONES[f]);
  const simple = lecturas(t);
  if (simple.length) return { valores: simple, unidad, cuenta: false };
  let c = t.toLowerCase().replace(/[×\u00b7]/g, "*").replace(/(\d) ?x ?(?=[\d(√])/g, "$1*").replace(/÷/g, "/").replace(/sqrt|ra[ií]z(?: de)?/g, "√").replace(/²/g, "^2").replace(/³/g, "^3");
  if (!/[-+*/^√(]/.test(c)) return { valores: [], unidad, cuenta: false };
  c = c.replace(/(\d+) (\d{1,2}\/\d+)/g, "($1+$2)");
  // Cada número de la cuenta se lee igual que uno suelto. Si alguno tiene dos lecturas, se prueba la cuenta entera con cada una.
  const formas = [0, 1].map((k) => c.replace(/\d[\d.,]*(?: \d{3}(?!\d))*|[.,]\d+/g, (n) => { const l = lecturas(n); return l.length ? String(l[k] ?? l[0]) : "?"; }).replace(/ /g, ""));
  return { valores: [...new Set(formas.map(calcula).filter(Number.isFinite))], unidad, cuenta: true };
}

export type Clave = { valor: number; tol: number; unidad?: string; /** La respuesta es una proporción o una probabilidad. */ proporcion?: boolean; /** El enunciado habla de porcentajes y no dice la unidad: "70 %" puede ser 0.7 o 70. */ dudoso?: boolean };
export type Error<T> = T & { valor: number };
export type Juicio<T> = {
  /** Solo "bien" y "mal" cuentan como intento. Lo demás se corrige sin registrar nada. */
  que: "bien" | "mal" | "vacio" | "precision" | "porcentaje" | "proporcion" | "unidad"; valor?: number; error?: Error<T>; signo?: boolean;
};

/** Con cuántos decimales basta para que la respuesta entre en la tolerancia. */
export const decimalesDe = ({ valor, tol }: Clave) => { let d = 0; while (d < 6 && Math.abs(Number(valor.toFixed(d)) - valor) > tol + 1e-9) d++; return d; };

export function juzga<T>(texto: string, clave: Clave, errores: Error<T>[] = []): Juicio<T> {
  const { valores, unidad, cuenta } = leeRespuesta(texto), pide = clave.unidad, { valor: r, tol } = clave;
  if (!valores.length) return { que: "vacio" };
  if (pide && unidad && unidad !== pide && !(pide === "%" && unidad === "puntos")) return { que: "unidad" };
  // "70 %" es 0.7, salvo que lo pedido ya esté en porcentaje.
  const van = valores.flatMap((v) => (unidad !== "%" || pide === "%" ? [v] : clave.dudoso ? [v / 100, v] : [v / 100])), cerca = (v: number) => Math.abs(v - r) <= tol + 1e-9, si = van.find(cerca);
  if (si !== undefined) return { que: "bien", valor: si };
  for (const v of van) { const error = errores.find((e) => Math.abs(v - e.valor) <= Math.max(0.0006, Math.abs(e.valor) * 0.004)); if (error) return { que: "mal", valor: v, error }; }
  const v = van[0];
  if (pide === "%" && unidad !== "%" && cerca(v * 100)) return { que: "porcentaje", valor: v };
  if (clave.proporcion && !unidad && r > 0 && r < 1 && cerca(v / 100)) return { que: "proporcion", valor: v };
  // Un redondeo de más: al redondear la respuesta sale justo este número.
  const cifras = /[.,](\d+)\D*$/.exec(texto)?.[1].length ?? 0;
  if (!cuenta && !texto.includes("/") && v !== 0 && cifras < decimalesDe(clave) && Math.abs(v - r) <= 0.5 * 10 ** -cifras + 1e-9 && Math.abs(v - r) <= 0.05 * Math.abs(r)) return { que: "precision", valor: v };
  return { que: "mal", valor: v, signo: r !== 0 && cerca(-v) };
}

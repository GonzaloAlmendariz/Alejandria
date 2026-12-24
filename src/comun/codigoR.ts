import { cuantil, fijo } from "./numeros";

/* El primer bloque de código de siete fichas, con los números de su calculadora. Cada texto se corrió en R. */
const q = (c: number) => `qnorm(${Number((0.5 + c / 200).toFixed(6))})`, p = (x: number) => String(Number((x / 100).toPrecision(10)));
const Z = cuantil(0.975), Z80 = cuantil(0.8);
type N = Record<string, number>;

export const CODIGO: Record<string, (x: N) => string> = {
  intervalo: ({ m, e, c }) => { const z = cuantil(0.5 + c / 200); return `m <- ${m}; ee <- ${e}\nm + c(-1, 1) * ${q(c)} * ee   # ${fijo(m - z * e).replace("−", "-")} ${fijo(m + z * e).replace("−", "-")}`; },
  "cuanta-gente": ({ e, p: x, N, c }) => {
    const n0 = (cuantil(0.5 + c / 200) ** 2 * x * (100 - x)) / e ** 2;
    return N > 0
      ? `e <- ${p(e)}; p <- ${p(x)}; N <- ${N}\nn0 <- ${q(c)}^2 * p * (1 - p) / e^2\nceiling(n0 / (1 + (n0 - 1) / N))   # ${Math.ceil(n0 / (1 + (n0 - 1) / N) - 1e-9)}`
      : `e <- ${p(e)}; p <- ${p(x)}\nceiling(${q(c)}^2 * p * (1 - p) / e^2)   # ${Math.ceil(n0 - 1e-9)}`;
  },
  deff: ({ n, b, r }) => `deff_plan <- function(b, icc) 1 + (b - 1) * icc\ndeff_plan(b = ${b}, icc = ${r})   # ${fijo(1 + (b - 1) * r)}\n${n} / deff_plan(b = ${b}, icc = ${r})   # ${fijo(n / (1 + (b - 1) * r), 0)}, muestra simple equivalente`,
  estratos: ({ w, a, n, b, m }) => `W <- c(${p(w)}, ${p(100 - w)}); S2 <- c(${a}^2, ${b}^2); n <- c(${n}, ${m})\nsqrt(sum(W^2 * S2 / n))    # ${fijo(Math.sqrt(((w / 100) * a) ** 2 / n + ((1 - w / 100) * b) ** 2 / m))}`,
  poder: ({ d, s, n, f }) => `# El efecto de diseño aumenta la desviación por su raíz.\npower.t.test(n = ${n}, delta = ${Math.abs(d)}, sd = ${s} * sqrt(${f}))$power\npower.t.test(delta = ${Math.abs(d)}, sd = ${s} * sqrt(${f}), power = 0.8)$n`,
  tamano: ({ a, b, w, f, r }) => {
    const n = Math.ceil((f * (Z + cuantil(w / 100)) ** 2 * (a * (100 - a) + b * (100 - b))) / (a - b) ** 2 - 1e-9);
    return `p1 <- ${p(a)}; p2 <- ${p(b)}; deff <- ${f}\nn <- ceiling(deff * (qnorm(0.975) + qnorm(${p(w)}))^2 *\n               (p1 * (1 - p1) + p2 * (1 - p2)) / (p1 - p2)^2)\nn                      # ${n} por grupo\nceiling(2 * n / ${p(r)})   # ${Math.ceil((200 * n) / r - 1e-9)} casas por sortear`;
  },
  emd: ({ s, n, p: x, f, c }) => {
    const e = (Z + Z80) * s * Math.sqrt(f / ((x / 100) * (1 - x / 100) * n));
    return `S <- ${s}; n <- ${n}; P <- ${p(x)}; deff <- ${f}\nemd <- (qnorm(0.975) + qnorm(0.8)) * S * sqrt(deff / (P * (1 - P) * n))\nemd   # ${fijo(e)}${n < 500 ? ", algo menos que con la distribución t" : ""}${c < 100 ? `\nemd / ${p(c)}   # ${fijo((100 * e) / c)}, entre quienes participan` : ""}`;
  },
};

/** El código de la ficha, con sus primeras líneas cambiadas por las de los números propios. Lo demás usa la base y queda igual. */
export const conNumeros = (codigo: string, cual: string, v: N) => {
  const i = codigo.indexOf("\n\n");
  return CODIGO[cual](v) + (i < 0 ? "" : codigo.slice(i));
};

/* ---- Los nombres de la base ---- */
export type Nombres = { base: string; peso: string; conglomerado: string; estrato: string };
export const ROTULOS: Record<keyof Nombres, string> = { base: "Base", peso: "Peso", conglomerado: "Conglomerado", estrato: "Estrato" };

/** Los nombres que usa el código en su diseño de encuesta, o null si no declara uno con una base que haya que tener. */
export function nombresDe(codigo: string): Partial<Nombres> | null {
  const d = codigo.match(/svydesign\(([\s\S]*?)\)(?=\n|$|;)/)?.[1];
  if (!d || /^base\s*<-/m.test(codigo) || !/data = base\b/.test(d)) return null;
  const de = (k: string) => d.match(new RegExp(`${k} = ~([\\p{L}_.][\\p{L}\\d_.]*)`, "u"))?.[1];
  const n = { base: "base", peso: de("weights"), conglomerado: de("ids"), estrato: de("strata") };
  return n.peso || n.conglomerado || n.estrato ? (Object.fromEntries(Object.entries(n).filter(([, v]) => v)) as Partial<Nombres>) : null;
}
const RESERVADAS = new Set("if else repeat while function for next break TRUE FALSE NULL Inf NaN NA".split(" "));
/** Un nombre con espacios u otros signos va entre acentos graves, como lo pide R. */
export const enR = (x: string) => { const t = x.trim().replace(/`/g, ""); return /^(\p{L}|\.(?!\d))[\p{L}\d_.]*$/u.test(t) && !RESERVADAS.has(t) ? t : `\`${t}\``; };

/** Cambia los nombres fuera de los comentarios. Devuelve trozos, para marcar lo que cambió. */
export function conNombres(codigo: string, de: Partial<Nombres>, a: Partial<Nombres>): { t: string; que?: "nombre" | "nota" }[] {
  const cambio = new Map(Object.entries(de).flatMap(([k, v]) => { const x = a[k as keyof Nombres]?.trim(); return x && x !== v ? [[v, enR(x)] as const] : []; }));
  return codigo.split(/(#.*$)/m).flatMap((parte, i): { t: string; que?: "nombre" | "nota" }[] => {
    if (i % 2) return [{ t: parte, que: "nota" }];
    // Un argumento con el mismo nombre, como en "peso = 1", no es una columna.
    return parte.split(/([\p{L}_.][\p{L}\d_.]*)/u).map((t, j, l) => (j % 2 && cambio.has(t) && !/^\s*=(?!=)/.test(l[j + 1]) ? { t: cambio.get(t)!, que: "nombre" as const } : { t }));
  }).filter((x) => x.t);
}

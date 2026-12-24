import { CUENTAS, inicio, numeros } from "./cuentas";
import { fijo } from "./numeros";

/* Una frase con los números del ejemplo, que se pueden mover. La cuenta es la de la calculadora de la misma ficha. */
type N = Record<string, number>;
export type Frase = {
  /** {k} es un campo que se mueve, {=} el resultado de la calculadora y {=x} otro resultado, de `otros`. */
  texto: string;
  /** Desde, hasta y paso de cada campo. El ejemplo tiene que caer dentro. */
  limites: Record<string, [number, number, number]>;
  otros?: (v: N) => Record<string, string>;
  /** Una parte de un total, de 0 a 1. */
  barra: (v: N) => number;
  dice: string;
};
const f = (x: number) => fijo(x, 0), valor = (cual: string, v: N) => { const r = CUENTAS[cual].hace(v, {}); return typeof r === "string" ? NaN : parseFloat(r.valor.replace("−", "-")); };
export const FRASES: Record<string, Frase> = {
  deff: { texto: "Con {n} entrevistas, {b} por punto y una correlación de {r} entre vecinos, el efecto de diseño es {=}. Informan lo mismo que {=e} de una muestra simple.", limites: { n: [100, 3000, 50], b: [1, 40, 1], r: [0, 0.5, 0.01] }, otros: ({ n, b, r }) => ({ e: f(n / (1 + (b - 1) * r)) }), barra: ({ b, r }) => 1 / (1 + (b - 1) * r), dice: "Azul: la parte de las entrevistas que vale como muestra simple" },
  "cuanta-gente": { texto: "Para un margen de {e} puntos con una proporción de {p} % hacen falta {=} respuestas. Con la mitad de ese margen serían {=m}.", limites: { e: [1, 10, 0.5], p: [5, 95, 1] }, otros: ({ e, ...v }) => ({ m: f(valor("cuanta-gente", { ...v, e: e / 2 })) }), barra: (v) => valor("cuanta-gente", v) / valor("cuanta-gente", { ...v, e: v.e / 2 }), dice: "Azul: la primera muestra, como parte de la segunda" },
  fpc: { texto: "Con {n} entrevistas en una población de {N}, la varianza se multiplica por {=}. El error estándar baja {=b} %.", limites: { n: [10, 1000, 10], N: [1000, 20000, 100] }, otros: ({ n, N }) => ({ b: fijo(100 * (1 - Math.sqrt(1 - n / N)), 1) }), barra: ({ n, N }) => n / N, dice: "Azul: la parte de la población que se entrevistó" },
  peso: { texto: "Si se eligen {n} de {N} personas, cada una representa a {=}.", limites: { n: [1, 40, 1], N: [40, 400, 10] }, barra: ({ n, N }) => n / N, dice: "Azul: las personas elegidas" },
  poder: { texto: "Con {n} casos por grupo y una desviación de {s}, una diferencia de {d} se detecta el {=} de las veces.", limites: { n: [10, 400, 10], s: [2, 20, 0.5], d: [0.5, 10, 0.5] }, barra: (v) => valor("poder", v) / 100, dice: "Azul: las veces que la diferencia sale significativa" },
  tamano: { texto: "Para distinguir {a} % de {b} % con un poder de {w} %, hacen falta {=} entrevistas por grupo.", limites: { a: [10, 42, 1], b: [43, 90, 1], w: [50, 95, 5] }, barra: ({ a, b }) => (b - a) / 100, dice: "Azul: la diferencia por detectar" },
  emd: { texto: "Con {n} personas, y {p} % de ellas en el programa, el menor efecto que se detecta es {=}.", limites: { n: [100, 5000, 50], p: [10, 90, 5] }, barra: ({ p }) => p / 100, dice: "Azul: las personas con programa" },
  fiabilidad: { texto: "Con {k} preguntas que se correlacionan {r}, la fiabilidad del promedio es {=}.", limites: { k: [1, 20, 1], r: [0.05, 0.9, 0.05] }, barra: (v) => valor("fiabilidad", v), dice: "Azul: la parte de la variación que no es error de medición" },
  "mal-elegidos": { texto: "Si participar y opinar tienen una relación de {r}, {n} respuestas sin selección aleatoria valen como {=} elegidas al azar.", limites: { r: [0.001, 0.05, 0.001], n: [1000, 100000, 1000] }, barra: (v) => Math.min(1, valor("mal-elegidos", v) / v.n), dice: "Azul: la parte de las respuestas que vale como muestra al azar" },
  "optimo-manzana": { texto: "Si llegar a una manzana cuesta {a}, cada entrevista {b} y la correlación entre vecinos es {r}, conviene hacer {=} entrevistas por manzana.", limites: { a: [10, 300, 10], b: [5, 50, 5], r: [0.01, 0.5, 0.01] }, barra: ({ a, b, r }) => a / (a + b * valor("optimo-manzana", { a, b, r, m: 1 })), dice: "Azul: la parte del gasto que se va en llegar a la manzana" },
};

export const ejemplo = (cual: string) => numeros(cual, inicio(cual));
export const mueve = ([a, b, p]: [number, number, number], x: number) => Number(Math.min(b, Math.max(a, a + Math.round((x - a) / p) * p)).toFixed(3));
/** La frase por partes: texto, números que se mueven y resultados. */
export function partes(cual: string, v: N) {
  const F = FRASES[cual], r = CUENTAS[cual].hace(v, {}), otros = F.otros?.(v) ?? {};
  return F.texto.split(/(\{[^}]+\})/).filter(Boolean).map((t) => t[0] !== "{" ? { t } : t[1] === "=" ? { t: t === "{=}" ? (typeof r === "string" ? "" : r.valor) : otros[t.slice(2, -1)], es: "resultado" as const } : { t: String(v[t.slice(1, -1)]), es: "mueve" as const, k: t.slice(1, -1) });
}

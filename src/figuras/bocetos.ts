import { media, num, suma } from "../comun/numeros";
import { apunta, C, circ, filete, lin, rec, txt } from "./kit";

/** Bocetos: dibujos quietos que enseñan de dónde sale una fórmula. Reciben el ancho y los datos. */
const lienzo = (w: number, h: number, rotulo: string, d: string) => `<svg class="lienzo" viewBox="0 0 ${w} ${h}" role="img" aria-label="${rotulo}">${d}</svg>`;

/** Cada distancia al promedio es el lado de un cuadrado. La varianza reparte el área. */
const cuadrados = (w: number, y: number[]) => {
  const m = media(y), lo = Math.min(...y), hi = Math.max(...y), corta = w < 560, M = corta ? 22 : 40, u = Math.min(72, (w - 2 * M) / (hi - lo)), x0 = corta ? M : (w - u * (hi - lo)) / 2, X = (v: number) => x0 + (v - lo) * u;
  const tope = Math.max(...y.map((v) => Math.abs(v - m))) * u, base = tope + 78, total = suma(y.map((v) => (v - m) ** 2));
  let d = "";
  // Los cuadrados grandes van detrás; cada uno se apoya en su casa y llega hasta el promedio.
  for (const v of [...y].sort((a, b) => Math.abs(b - m) - Math.abs(a - m))) { const l = Math.abs(v - m) * u; d += rec(Math.min(X(v), X(m)), base - l, l, l, "var(--marcador)", 'stroke="currentColor" stroke-width="2"'); }
  d += lin([X(lo) - 16, base], [X(hi) + 16, base], "currentColor") + lin([X(m), 40], [X(m), base + 12], "currentColor", 2, 'stroke-dasharray="4 5"');
  for (const v of y) { const q = (v - m) ** 2, l = Math.abs(v - m) * u; d += circ(X(v), base, 8, C.poblacion, filete) + txt(X(v), base + 30, num(v), { a: "middle", t: 18, color: "currentColor", lectura: true }) + txt(v < m ? X(v) + (l > 90 ? 14 : 8) : X(v) - (l > 90 ? 14 : 8), base - l + 24, num(q), { a: v < m ? "start" : "end", t: 18, w: 600, color: "currentColor", lectura: true }); }
  d += apunta([X(m) + 26, 16], [X(m) + 3, 44], ["el promedio, 5"], { a: "start" });
  d += apunta([corta ? 6 : Math.max(2, X(lo) - 90), 24], [X(lo) + 24, base - tope + 3], corta ? ["distancia 3,", "área 9"] : ["esta casa está a 3 soles:", "su cuadrado mide 3 por 3"], { a: "start", curva: 0.14 });
  const t = base + 84;
  d += apunta([X(m), t], [X(m), base + 40], [`áreas: ${y.map((v) => num((v - m) ** 2)).join(" + ")} = ${num(total)}`, `repartidas entre ${y.length} − 1: ${total}/${y.length - 1}`], { debajo: true, a: "middle" });
  return lienzo(w, t + 58, "Cuatro casas en una recta. La distancia de cada una al promedio es el lado de un cuadrado, y la varianza reparte el área de todos.", d);
};

export const bocetos: Record<string, (w: number, datos: number[]) => string> = { cuadrados };

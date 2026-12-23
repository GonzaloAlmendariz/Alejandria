import { media, num, suma } from "../comun/numeros";
import { apunta, C, circ, filete, flecha, lin, pol, rec, txt, type P2 } from "./kit";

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

/** La flecha (a, b) es el lado largo de un triángulo recto. */
const pitagoras = (w: number, [a, b]: number[]) => {
  const corta = w < 460, u = Math.min(58, (w - (corta ? 130 : 210)) / a), x0 = Math.max(24, (w - a * u) / 2 - 30), y0 = 34 + b * u, A: P2 = [x0, y0], B: P2 = [x0 + a * u, y0], T: P2 = [x0 + a * u, y0 - b * u];
  const d = pol([A, B, T], "var(--marcador)") + lin(A, B, "currentColor") + lin(B, T, "currentColor") + rec(B[0] - 14, B[1] - 14, 14, 14, "none", 'stroke="currentColor" stroke-width="1.6"') + flecha(A, T, "currentColor", 5)
    + txt((A[0] + B[0]) / 2, y0 + 24, num(a), { a: "middle", t: 18, color: "currentColor", lectura: true }) + txt(B[0] + 12, y0 - (b * u) / 2 + 6, num(b), { t: 18, color: "currentColor", lectura: true })
    + apunta([x0, 18], [x0 + a * u * 0.45, y0 - b * u * 0.45 - 9], [`mide ${num(Math.hypot(a, b))}`], { a: "start" })
    + apunta([(A[0] + B[0]) / 2, y0 + 82], [(A[0] + B[0]) / 2 + 2, y0 + 32], ["la primera persona"], { debajo: true, curva: 0.1 }) + apunta([Math.min(w - 4, B[0] + 130), y0 - 4], [B[0] + 26, y0 - (b * u) / 2 + 4], ["la segunda"], { a: "end", debajo: true });
  return lienzo(w, y0 + 94, `Un triángulo recto con lados ${num(a)} y ${num(b)}. La flecha es el lado largo y mide ${num(Math.hypot(a, b))}.`, d);
};

/** De dónde sale ad − bc: el paralelogramo dentro de su rectángulo y las seis piezas que sobran. */
const rectangulo = (w: number, [a, b, c, d]: number[]) => {
  const corta = w < 460, u = Math.min(120, (w - 40) / (a + b)), x0 = (w - (a + b) * u) / 2, y0 = 50 + (c + d) * u, P = (x: number, y: number): P2 => [x0 + x * u, y0 - y * u], borde = 'stroke="currentColor" stroke-width="1.8"';
  const pieza = (x: number, y: number, s: string) => txt(P(x, y)[0], P(x, y)[1] + 6, s, { a: "middle", t: 16, color: "currentColor", lectura: true });
  const dib = pol([P(0, 0), P(a, c), P(a + b, c + d), P(b, d)], "var(--marcador)") + pol([P(0, 0), P(a + b, 0), P(a + b, c + d), P(0, c + d)], "none", borde) + pol([P(0, 0), P(a, c), P(a + b, c + d), P(b, d)], "none", 'stroke="currentColor" stroke-width="2.6"')
    + lin(P(a, 0), P(a, c), "currentColor", 1.8) + lin(P(a, c), P(a + b, c), "currentColor", 1.8) + lin(P(0, d), P(b, d), "currentColor", 1.8) + lin(P(b, d), P(b, c + d), "currentColor", 1.8)
    + pieza(a * 0.68, c * 0.3, "ac/2") + pieza(b + a * 0.32, d + c * 0.7, "ac/2") + pieza(a + b / 2, c / 2, "bc") + pieza(b / 2, d + c / 2, "bc") + pieza(b * 0.32, d * 0.72, "bd/2") + pieza(a + b * 0.68, c + d * 0.28, "bd/2")
    + apunta([x0, 18], P(b * 0.5, c + d), corta ? ["sobra"] : ["lo de afuera sobra"], { a: "start" }) + apunta([P(a * 0.45, 0)[0], y0 + 46], P(a * 0.36, c + d * 0.2), ["lo que queda es ad − bc"], { debajo: true, curva: 0.12 });
  return lienzo(w, y0 + 58, "Un paralelogramo dentro de un rectángulo. Alrededor sobran dos pares de triángulos y dos rectángulos iguales.", dib);
};

/** Una flecha, su sombra a plomo sobre otra y lo que le falta para tocarla. */
const sombra = (w: number, [x, y, g]: number[]) => {
  const corta = w < 460, u = Math.min(64, (w - (corta ? 90 : 220)) / x), t = (g * Math.PI) / 180, x0 = (w - x * u) / 2 - (corta ? 20 : 30), y0 = 40 + y * Math.sin(t) * u, O: P2 = [x0, y0], X: P2 = [x0 + x * u, y0], Y: P2 = [x0 + y * Math.cos(t) * u, y0 - y * Math.sin(t) * u], S: P2 = [Y[0], y0];
  const d = pol([O, S, Y], "var(--marcador)") + lin(Y, S, "currentColor", 2, 'stroke-dasharray="5 5"') + rec(S[0] - 13, S[1] - 13, 13, 13, "none", 'stroke="currentColor" stroke-width="1.6"') + flecha(O, X, "currentColor", 5) + flecha(O, Y, "currentColor", 5) + lin([O[0], y0 + 10], [S[0], y0 + 10], "currentColor", 5)
    + txt(X[0] + 10, X[1] + 6, "x", { t: 20, w: 600, color: "currentColor", lectura: true }) + txt(Y[0] - 14, Y[1] - 4, "y", { a: "middle", t: 20, w: 600, color: "currentColor", lectura: true })
    + apunta([(O[0] + S[0]) / 2, y0 + 62], [(O[0] + S[0]) / 2 + 2, y0 + 18], [corta ? "cuánto avanza" : "la sombra: cuánto avanza"], { debajo: true, curva: 0.1 }) + apunta([w - 4, 20], [S[0] + 6, (Y[1] + y0) / 2], corta ? ["cuánto sube"] : ["lo que falta: cuánto sube"], { a: "end" });
  return lienzo(w, y0 + 74, "Dos flechas que salen del mismo punto. Desde la punta de y se baja a plomo sobre x: eso marca cuánto avanza y cuánto sube.", d);
};

export const bocetos: Record<string, (w: number, datos: number[]) => string> = { cuadrados, pitagoras, rectangulo, sombra };

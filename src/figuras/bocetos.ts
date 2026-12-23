import { media, num, suma } from "../comun/numeros";
import { apunta, C, circ, filete, flecha, lin, rec, txt, type P2 } from "./kit";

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

/** Cada residuo es el lado de un cuadrado. La recta de mínimos cuadrados es la que deja menos área. Los x son 1, 2, 3… */
const residuos = (w: number, y: number[]) => {
  const x = y.map((_, i) => i + 1), mx = media(x), my = media(y), b = suma(x.map((v, i) => (v - mx) * y[i])) / suma(x.map((v) => (v - mx) ** 2)), a = my - b * mx, corta = w < 560;
  const u = 40, paso = Math.min(150, (w - 100) / y.length), x0 = (w - paso * (y.length - 1)) / 2 - (corta ? 14 : 20), base = 66 + Math.max(...y) * u, X = (v: number) => x0 + (v - 1) * paso, Y = (v: number) => base - v * u, r = y.map((v, i) => v - a - b * x[i]);
  let d = y.map((v, i) => { const l = Math.abs(r[i]) * u; return rec(X(x[i]), Math.min(Y(v), Y(v - r[i])), l, l, "var(--marcador)", 'stroke="currentColor" stroke-width="2"') + txt(X(x[i]) + l / 2 + (l < 60 ? 8 : 0), l < 60 ? Y(v) - 9 : (Y(v) + Y(v - r[i])) / 2 + 6, num(r[i] ** 2), { a: "middle", t: 18, w: 600, color: "currentColor", lectura: true }); }).join("");
  d += lin([X(0.55), base], [X(y.length + 0.6), base], "currentColor") + lin([X(0.55), Y(a + 0.55 * b)], [X(y.length + 0.4), Y(a + (y.length + 0.4) * b)], "currentColor", 3);
  d += y.map((v, i) => circ(X(x[i]), Y(v), 8, C.poblacion, filete) + txt(X(x[i]), base + 26, x[i], { a: "middle", t: 18, color: "currentColor", lectura: true })).join("");
  const k = r.indexOf(Math.min(...r)), n = y.length - 1;
  d += apunta([X(x[k]) + (corta ? 20 : 60), base - 44], [X(x[k]) + 11, Y(y[k]) + 5], corta ? [`gasta ${num(y[k])}; la`, `recta dice ${num(y[k] - r[k])}`] : [`gasta ${num(y[k])} y la recta dice ${num(y[k] - r[k])}:`, `el lado mide ${num(-r[k])}`], { a: "start", debajo: true, curva: -0.14 });
  d += apunta([corta ? 4 : X(1) - 60, 40], [X(1) - 3, Y(y[0]) - 12], corta ? ["un hogar"] : ["cada punto es un hogar"], { a: "start" });
  d += txt(X(n / 2 + 1), base + 54, "personas que trabajan", { a: "middle", t: 15, color: "currentColor" });
  return lienzo(w, base + 64, "Tres hogares y su recta. La distancia de cada punto a la recta es el lado de un cuadrado.", d);
};

/** Quién mueve a quién: 1, causa común; 2, en el camino; 3, consecuencia común. */
const caminos = (w: number, cuales: number[]) => {
  const casos = [
    { t: "Causa común", v: ["estudios", "gasto", "distrito"], f: [[2, 0], [2, 1], [0, 1]], n: ["mueve a los dos:", "se controla"] },
    { t: "En el camino", v: ["estudios", "salario", "ocupación"], f: [[0, 2], [2, 1], [0, 1]], n: ["es parte del efecto:", "no se controla"] },
    { t: "Consecuencia común", v: ["interés", "confianza", "contestar"], f: [[0, 2], [1, 2]], n: ["los dos la mueven:", "no se controla"] },
  ];
  const col = w >= 190 * cuales.length ? cuales.length : 1, a = Math.min(330, w / col), aw = a < 260 ? 84 : 100, t = a < 260 ? 15 : 16, alto = 262, m = (w - a * col) / 2;
  const d = cuales.map((q, i) => {
    const c = casos[q - 1], ox = m + (i % col) * a, oy = Math.floor(i / col) * alto, cx = ox + a / 2, s = Math.min(107, a / 2 - aw / 2 - 5), P: P2[] = [[cx - s, oy + 218], [cx + s, oy + 218], [cx, oy + 122]], ah = 34;
    // La flecha sale y llega al borde de cada rótulo.
    const une = ([de, a2]: number[]) => { const p = P[de], r = P[a2], dx = r[0] - p[0], dy = r[1] - p[1], k = Math.min((aw / 2 + 5) / Math.abs(dx || 1e-9), (ah / 2 + 5) / Math.abs(dy || 1e-9)); return flecha([p[0] + dx * k, p[1] + dy * k], [r[0] - dx * k, r[1] - dy * k], "currentColor", 2.6); };
    return txt(cx, oy + 22, c.t, { a: "middle", t: a < 260 ? 18 : 19, w: 600, color: "currentColor", lectura: true }) + c.f.map(une).join("") + P.map((p, k) => rec(p[0] - aw / 2, p[1] - ah / 2, aw, ah, k === 2 ? "var(--marcador)" : C.poblacion, 'stroke="currentColor" stroke-width="2"') + txt(p[0], p[1] + 5, c.v[k], { a: "middle", t, color: k === 2 ? "currentColor" : C.tinta })).join("") + apunta([cx, oy + 52], [cx + 34, oy + 102], c.n, { a: "middle", curva: -0.3 });
  }).join("");
  return lienzo(w, Math.ceil(cuales.length / col) * alto, `${cuales.map((q) => { const c = casos[q - 1]; return `${c.t}: ${c.f.map(([x, y]) => `${c.v[x]} mueve a ${c.v[y]}`).join(", ")}`; }).join(". ")}.`, d);
};

export const bocetos: Record<string, (w: number, datos: number[]) => string> = { cuadrados, residuos, caminos };

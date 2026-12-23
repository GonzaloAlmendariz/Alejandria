import { num } from "../comun/numeros";
import { C, lin, quebrada, txt, type P2 } from "./kit";

/** Un plano con ejes: pasa de valores a píxeles y dibuja curvas recortadas a su marco. */
export function plano(W: number, H: number, o: { x: readonly [number, number]; y: readonly [number, number]; izq?: number; der?: number; arr?: number; aba?: number; xs?: number[]; ys?: number[]; fx?: (v: number) => string; fy?: (v: number) => string; rx?: string; ry?: string }) {
  const izq = o.izq ?? 44, der = o.der ?? 8, arr = o.arr ?? 22, aba = o.aba ?? 44, [x0, x1] = o.x, [y0, y1] = o.y;
  const X = (v: number) => izq + ((v - x0) / (x1 - x0)) * (W - izq - der), Y = (v: number) => H - aba - ((v - y0) / (y1 - y0)) * (H - aba - arr), fx = o.fx ?? num, fy = o.fy ?? num;
  const marco = lin([izq, H - aba], [W - der, H - aba], C.tinta, 1.6) + lin([izq, arr], [izq, H - aba], C.tinta, 1.6) + (o.xs ?? []).map((v) => lin([X(v), H - aba], [X(v), H - aba + 5], C.tinta, 1.6) + txt(X(v), H - aba + 20, fx(v), { a: "middle", t: 14 })).join("") + (o.ys ?? []).map((v) => lin([izq - 5, Y(v)], [izq, Y(v)], C.tinta, 1.6) + txt(izq - 8, Y(v) + 5, fy(v), { a: "end", t: 14 })).join("") + (o.rx ? txt(W - der, H - 4, o.rx, { a: "end", t: 14 }) : "") + (o.ry ? txt(izq - 5, arr - 8, o.ry, { t: 14 }) : "");
  /** Tramos de la curva que caben en el marco. */
  const curva = (f: (x: number) => number, color: string, w = 4, extra = "", de = x0, a = x1) => { const T: P2[][] = [[]], n = 160; for (let i = 0; i <= n; i++) { const x = de + ((a - de) * i) / n, y = f(x); if (isFinite(y) && y >= y0 && y <= y1) T[T.length - 1].push([X(x), Y(y)]); else if (T[T.length - 1].length) T.push([]); } return T.filter((t) => t.length > 1).map((t) => quebrada(t, color, w, extra)).join(""); };
  return { X, Y, marco, curva, x: (p: number) => x0 + ((p - izq) / (W - izq - der)) * (x1 - x0), y: (p: number) => y0 + ((H - aba - p) / (H - aba - arr)) * (y1 - y0), dentro: (x: number, y: number) => x >= x0 && x <= x1 && y >= y0 && y <= y1 };
}

/** Curva de nivel f = v dentro de un plano, por cuadrados. */
export function nivel(f: (x: number, y: number) => number, v: number, x: readonly [number, number], y: readonly [number, number], P: (x: number, y: number) => P2, color: string = C.tinta, w = 2, n = 44) {
  const dx = (x[1] - x[0]) / n, dy = (y[1] - y[0]) / n, G = [...Array(n + 1)].map((_, i) => [...Array(n + 1)].map((_, j) => f(x[0] + i * dx, y[0] + j * dy) - v));
  let d = "";
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    const e = [[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]], c: P2[] = [];
    for (let k = 0; k < 4; k++) { const [a, b] = e[k], [p, q] = e[(k + 1) % 4], g = G[a][b], h = G[p][q]; if (isFinite(g) && isFinite(h) && g < 0 !== h < 0) { const t = g / (g - h); c.push(P(x[0] + (a + (p - a) * t) * dx, y[0] + (b + (q - b) * t) * dy)); } }
    for (let k = 0; k + 1 < c.length; k += 2) d += `M${c[k][0].toFixed(1)},${c[k][1].toFixed(1)}L${c[k + 1][0].toFixed(1)},${c[k + 1][1].toFixed(1)}`;
  }
  return `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/>`;
}

let nl = 0;
/** Lupa redonda: vuelve a dibujar f alrededor de un punto con k aumentos. */
export function lupa(cx: number, cy: number, r: number, f: (x: number) => number, x: number, dx: number, dy: number, pend?: number) {
  const id = `lupa-${++nl}`, X = (v: number) => cx + ((v - x) / dx) * r, Y = (v: number) => cy - ((v - f(x)) / dy) * r, p: P2[] = [...Array(41)].map((_, i) => { const v = x - dx + (i / 20) * dx; return [X(v), Y(f(v))]; });
  return `<clipPath id="${id}"><circle cx="${cx}" cy="${cy}" r="${r}"/></clipPath><circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff"/><g clip-path="url(#${id})">${pend === undefined ? "" : lin([X(x - dx), Y(f(x) - pend * dx)], [X(x + dx), Y(f(x) + pend * dx)], C.estimacion, 3)}${quebrada(p, C.tinta, 5)}</g><circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${C.tinta}" stroke-width="3"/><circle cx="${cx}" cy="${cy}" r="6" fill="${C.tinta}"/>`;
}

import { azar, fijo, num } from "../comun/numeros";
import { C, casos, circ, dice, el, lin, mando, quebrada, rec, svg, txt, type Figura, type P2 } from "./kit";
import { conNotas } from "./notas";

const BORDE = 'stroke="#fff" stroke-width="1.5"', CORTADA = 'stroke-dasharray="6 6"', serie = (n: number) => [...Array(n)].map((_, i) => i);
const signo = (x: number, d = 0) => `${x > 0 ? "+" : ""}${num(x, d)}`;

/** Los soles y las partes de dos rubros, antes y después. */
export const parteCantidad: Figura = (c) => {
  const s = svg(c.raiz, "Presupuesto de dos años en soles y en porcentaje"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz), a = mando(g, { rotulo: "Crecimiento de parques", min: -50, max: 100, paso: 10, valor: 20, formato: (v) => `${v} %`, alMover: () => pinta() }), b = mando(g, { rotulo: "Crecimiento de lo demás", min: -50, max: 100, paso: 10, valor: 80, formato: (v) => `${v} %`, alMover: () => pinta() });
  casos([a, b], [["El ejemplo", [20, 80]], ["Baja y pesa más", [-10, -40]], ["Crecen igual", [50, 50]]]);
  const pinta = () => {
    const p = 5 * (100 + a.valor()), o = 5 * (100 + b.valor()), t = p + o, parte = (100 * p) / t, W = s.ancho(), H = 248, x = (v: number) => (v / 2000) * W;
    const barra = (y: number, r: string, q: number, u: number) => txt(0, y - 6, r, { t: 14 }) + rec(0, y, x(q), 26, C.estimacion) + rec(x(q), y, x(u), 26, C.claro);
    const cien = (y: number, r: string, q: number) => txt(0, y - 6, r, { t: 14 }) + rec(0, y, (q / 100) * W, 26, C.estimacion) + rec((q / 100) * W, y, W - (q / 100) * W, 26, C.claro);
    const N = conNotas(W, H, barra(20, "2024: 1000 mil soles, 500 en parques", 500, 500) + barra(70, `2025: ${num(t)} mil soles, ${num(p)} en parques`, p, o) + cien(130, "2024: parques es 50 %", 50) + cien(180, `2025: parques es ${num(parte, 1)} %`, parte) + txt(0, 238, "azul: parques; celeste: lo demás", { t: 14 }), {});
    s.pon(W, N.H, N.s);
    const dp = Math.round((parte - 50) * 10) / 10;
    nota.textContent = `Parques cambia ${signo(p - 500)} mil soles y ${signo(dp, 1)} puntos de parte.${(p - 500) * dp < 0 ? " Los dos números van en sentido contrario." : ""}`;
  };
  c.dibuja(pinta);
};

/** Rubros sin relación, vistos en soles y en porcentaje. */
export const sumaFija: Figura = (c) => {
  const s = svg(c.raiz, "Dos rubros en soles y en porcentaje del total"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz), k = mando(g, { rotulo: "Número de rubros", min: 2, max: 10, paso: 1, valor: 3, alMover: () => pinta() });
  casos([k], [["Dos", [2]], ["El ejemplo", [3]], ["Diez", [10]]]);
  const n = 160, r = azar(2101), z = serie(n).map(() => serie(10).map(() => Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(2 * Math.PI * r())));
  // se quita la relación que dejó el azar entre los diez rubros, para que en soles sea cero
  for (let j = 0; j < 10; j++) {
    const m = z.reduce((a, f) => a + f[j], 0) / n; z.forEach((f) => { f[j] -= m; });
    for (let i = 0; i < j; i++) { const p = z.reduce((a, f) => a + f[j] * f[i], 0) / n; z.forEach((f) => { f[j] -= p * f[i]; }); }
    const d = Math.sqrt(z.reduce((a, f) => a + f[j] ** 2, 0) / n); z.forEach((f) => { f[j] /= d; });
  }
  const pinta = () => {
    const K = k.valor(), soles = z.map((f) => f.slice(0, K).map((v) => 100 + 25 * v)), W = s.ancho(), hueco = 14, l = Math.min(230, (W - hueco) / 2), x1 = W / 2 + hueco / 2, x0 = W / 2 - hueco / 2 - l, H = l + 76, lado = (v: number) => Math.max(5, Math.min(l - 5, v * l));
    const partes = soles.map((f) => { const t = f.reduce((a, v) => a + v, 0); return [f[0] / t, f[1] / t]; });
    const N = conNotas(W, H, rec(x0, 24, l, l, C.poblacion) + rec(x1, 24, l, l, C.poblacion) + soles.map((f) => circ(x0 + lado(f[0] / 200), 24 + l - lado(f[1] / 200), 3, C.muestra)).join("") + partes.map((f) => circ(x1 + lado((f[0] * K) / 2), 24 + l - lado((f[1] * K) / 2), 3, C.estimacion)).join("") + txt(x0, 16, "en soles", { t: 15, w: 600 }) + txt(x1, 16, "en porcentaje", { t: 15, w: 600 }) + txt(W / 2, l + 46, "cada punto es un hogar", { a: "middle", t: 14 }) + txt(W / 2, l + 68, "a lo ancho, un rubro; a lo alto, otro", { a: "middle", t: 14 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = `En soles no hay relación. En porcentaje, con ${K} rubros, la correlación esperada es ${fijo(-1 / (K - 1), 2)}.`;
  };
  c.dibuja(pinta);
};

/** Al quitar un rubro cambian los puntos y no la razón. */
export const razonPartes: Figura = (c) => {
  const s = svg(c.raiz, "Comida, vivienda y transporte en porcentaje"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz), t = mando(g, { rotulo: "Gasto en transporte", min: 0, max: 800, paso: 50, valor: 200, formato: (v) => `S/ ${v}`, alMover: () => pinta() });
  casos([t], [["No se preguntó", [0]], ["El ejemplo", [200]], ["Mucho transporte", [800]]]);
  const pinta = () => {
    const T = t.valor(), p = [500, 300, T].map((v) => (100 * v) / (800 + T)), W = s.ancho(), H = 226, F = [["Comida, S/ 500", C.estimacion], ["Vivienda, S/ 300", C.muestra], [`Transporte, S/ ${T}`, C.claro]] as const;
    const N = conNotas(W, H, F.map(([r, k], i) => { const y = 8 + i * 60; return txt(0, y + 12, r, { t: 15 }) + txt(W, y + 12, `${num(p[i], 1)} %`, { a: "end", t: 15, w: 600 }) + rec(0, y + 20, W, 24, C.poblacion) + rec(0, y + 20, (p[i] / 100) * W, 24, k); }).join("") + ([[0, "start"], [50, "middle"], [100, "end"]] as const).map(([v, al]) => txt((v / 100) * W, 202, v, { a: al, t: 14 })).join("") + txt(W / 2, 221, "% del gasto", { a: "middle", t: 14 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = `Comida le lleva ${fijo(p[0] - p[1], 1)} puntos a vivienda. Siempre es 1.67 veces la vivienda.`;
  };
  c.dibuja(pinta);
};

/** Tres partes según el ingreso, siempre sumando 100. */
export const repartoResultado: Figura = (c) => {
  const s = svg(c.raiz, "Reparto del gasto según el ingreso"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz), f = { min: -1, max: 1, paso: 0.1, formato: (v: number) => num(v, 1) }, a = mando(g, { rotulo: "Coeficiente de comida", ...f, valor: -0.5, alMover: () => pinta() }), b = mando(g, { rotulo: "Coeficiente de vivienda", ...f, valor: -0.1, alMover: () => pinta() });
  casos([a, b], [["El ejemplo", [-0.5, -0.1]], ["Todo igual", [0, 0]], ["Solo baja comida", [-0.5, 0]]]);
  const pinta = () => {
    const A = a.valor(), B = b.valor(), en = (x: number) => { const e = [50 * Math.exp(A * x), 30 * Math.exp(B * x), 20], t = e[0] + e[1] + e[2]; return e.map((v) => (100 * v) / t); };
    const W = s.ancho(), H = 262, x0 = 34, X = (x: number) => x0 + (x / 3) * (W - x0), Y = (v: number) => 192 - (v / 100) * 184, xs = serie(61).map((i) => i / 20), P = xs.map(en);
    const zona = (bajo: (p: number[]) => number, alto: (p: number[]) => number, k: string) => `<path d="M${P.map((p, i) => `${X(xs[i])} ${Y(alto(p))}`).join("L")}L${P.map((p, i) => `${X(xs[i])} ${Y(bajo(p))}`).reverse().join("L")}Z" fill="${k}"/>`;
    const N = conNotas(W, H, zona(() => 0, (p) => p[0], C.estimacion) + zona((p) => p[0], (p) => p[0] + p[1], C.claro) + zona((p) => p[0] + p[1], () => 100, C.poblacion) + quebrada(P.map((p, i) => [X(xs[i]), Y(p[0])] as P2), C.muestra, 2) + quebrada(P.map((p, i) => [X(xs[i]), Y(p[0] + p[1])] as P2), C.muestra, 2) + [0, 50, 100].map((v) => txt(x0 - 6, Math.max(18, Y(v) + (v ? 5 : 0)), v, { a: "end", t: 14 })).join("") + ([[0, "bajo", "start"], [1, "medio", "middle"], [2, "alto", "middle"], [3, "muy alto", "end"]] as const).map(([v, r, al]) => txt(X(v), 212, r, { a: al, t: 14 })).join("") + txt(0, 234, "ingreso; a la izquierda, % del gasto", { t: 14 }) + txt(0, 256, "azul: comida; celeste: vivienda; blanco: otros", { t: 14 }), {});
    s.pon(W, N.H, N.s);
    const q = en(1), cambio = q[1] - 30;
    nota.textContent = `De ingreso bajo a medio, comida pasa de 50 a ${num(q[0], 0)} % y vivienda, de 30 a ${num(q[1], 0)} %.${B < 0 && cambio > 0 ? " Vivienda sube con un coeficiente negativo." : ""}`;
  };
  c.dibuja(pinta);
};

/** Mover minutos no cuesta igual en los dos sentidos. */
export const moverTiempo: Figura = (c) => {
  const s = svg(c.raiz, "Cambio del puntaje al mover minutos"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz), e = mando(g, { rotulo: "Ejercicio al inicio, en minutos", min: 20, max: 120, paso: 10, valor: 20, alMover: () => pinta() }), m = mando(g, { rotulo: "Minutos que se mueven", min: 5, max: 15, paso: 5, valor: 10, alMover: () => pinta() });
  casos([e, m], [["El ejemplo", [20, 10]], ["Una hora al inicio", [60, 10]], ["Dos horas", [120, 10]]]);
  const f = (x: number) => 4 * Math.log(x / (620 - x));
  const pinta = () => {
    const E = e.valor(), M = m.valor(), mas = f(E + M) - f(E), menos = f(E - M) - f(E), W = s.ancho(), H = 262, x0 = 8, X = (x: number) => x0 + (x / 140) * (W - x0 - 8), Y = (y: number) => 24 + ((-4.8 - y) / 16.5) * 162;
    const p = (x: number) => [X(x), Y(f(x))] as P2, P = [p(E - M), p(E), p(E + M)];
    const N = conNotas(W, H, rec(0, 8, W, 184, C.poblacion) + lin([X(0), P[1][1]], [X(140), P[1][1]], C.muestra, 1, CORTADA) + quebrada(serie(137).map((i) => p(4 + i)), C.claro, 4) + lin([P[0][0], P[1][1]], P[0], C.real, 4) + lin([P[2][0], P[1][1]], P[2], C.estimacion, 4) + circ(P[0][0], P[0][1], 6, C.real, BORDE) + circ(P[2][0], P[2][1], 6, C.estimacion, BORDE) + circ(P[1][0], P[1][1], 6, C.muestra, BORDE) + [0, 40, 80, 120].map((v) => txt(X(v), 212, v, { a: v ? "middle" : "start", t: 14 })).join("") + txt(0, 234, "minutos de ejercicio; más alto, más puntaje", { t: 14 }) + txt(0, 256, `azul: agregar ${M}; rojo: quitar ${M}`, { t: 14 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = `Desde ${E} minutos, agregar ${M} suma ${fijo(mas, 1)} y quitar ${M} resta ${fijo(-menos, 1)}.`;
  };
  c.dibuja(pinta);
};

/** Un punto dentro del triángulo de tres partes. */
export const trianguloPartes: Figura = (c) => {
  const s = svg(c.raiz, "Triángulo de tres partidos con un distrito"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz), a = mando(g, { rotulo: "Votos por A", min: 0, max: 100, paso: 5, valor: 60, formato: (v) => `${v} %`, alMover: () => pinta() }), b = mando(g, { rotulo: "Del resto, votos por B", min: 0, max: 100, paso: 5, valor: 50, formato: (v) => `${v} %`, alMover: () => pinta() });
  casos([a, b], [["El ejemplo", [60, 50]], ["Sin votos por A", [0, 50]], ["Todo para A", [100, 50]]]);
  const pinta = () => {
    const pa = a.valor() / 100, pb = ((1 - pa) * b.valor()) / 100, pc = 1 - pa - pb, W = s.ancho(), l = Math.min(300, W - 50), h = (l * Math.sqrt(3)) / 2, y0 = 28, H = y0 + h + 30, x0 = W / 2 - l / 2, en = (q: number, r: number): P2 => [x0 + (q + r / 2) * l, y0 + h - r * h];
    const A = en(0, 0), B = en(1, 0), D = en(0, 1), P = en(pb, pc), pie: P2 = en(0.5 * 0 + pb + pa / 2, pc + pa / 2);
    const N = conNotas(W, H, `<path d="M${A[0]} ${A[1]}L${B[0]} ${B[1]}L${D[0]} ${D[1]}Z" fill="${C.poblacion}" stroke="${C.muestra}" stroke-width="2"/>` + [0.25, 0.5, 0.75].map((v) => lin(en(1 - v, 0), en(0, 1 - v), C.claro, 1.5)).join("") + lin(P, pie, C.estimacion, 4) + circ(P[0], P[1], 8, C.muestra, BORDE) + txt(A[0] - 6, A[1] + 22, "A", { a: "middle", t: 17, w: 600 }) + txt(B[0] + 6, B[1] + 22, "B", { a: "middle", t: 17, w: 600 }) + txt(D[0], y0 - 10, "C", { a: "middle", t: 17, w: 600 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = `A ${num(100 * pa, 0)} %, B ${num(100 * pb, 1)} % y C ${num(100 * pc, 1)} %. La línea azul mide la parte de A: del punto al lado de enfrente.`;
  };
  c.dibuja(pinta);
};

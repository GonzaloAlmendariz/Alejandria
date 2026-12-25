import { azar, fijo, media, normal, num, S2, suma, Sxy, tCuantil } from "../comun/numeros";
import { C, casos, circ, dice, el, elige, filete, lin, mando, pol, rec, svg, txt, type Figura, type P2 } from "./kit";
import { conNotas } from "./notas";
import { plano } from "./plano";

const CORTADA = 'stroke-dasharray="7 6"', BORDE = 'stroke="#fff" stroke-width="1.5"';
const pct = (p: number, d = 0) => `${num(100 * p, d)}\u00a0%`;
const punto = (p: P2, r = 5) => circ(p[0], p[1], r, C.muestra, BORDE);
/** Mínimos cuadrados por eliminación. Las columnas de X ya incluyen los unos. */
function ajusta(X: number[][], y: number[]) {
  const k = X[0].length, A = [...Array(k)].map((_, a) => [...[...Array(k)].map((_, b) => suma(X.map((f) => f[a] * f[b]))), suma(X.map((f, i) => f[a] * y[i]))]);
  for (let c = 0; c < k; c++) {
    let p = c;
    for (let r = c; r < k; r++) if (Math.abs(A[r][c]) > Math.abs(A[p][c])) p = r;
    [A[c], A[p]] = [A[p], A[c]];
    const d = A[c][c];
    A[c] = A[c].map((v) => v / d);
    for (let r = 0; r < k; r++) if (r !== c) { const m = A[r][c]; A[r] = A[r].map((v, i) => v - m * A[c][i]); }
  }
  return A.map((f) => f[k]);
}
const recta = (x: number[], y: number[]) => { const b = Sxy(x, y) / S2(x); return { a: media(y) - b * media(x), b }; };
const crudo = (semilla: number, n: number) => { const r = azar(semilla), v = [...Array(n)].map(() => normal(r)), m = media(v), d = Math.sqrt(S2(v)); return v.map((z) => (z - m) / d); };

/** Una nube, su recta y cómo se reparte la variación. */
export const rCuadrado: Figura = (c) => {
  const n = 40, r = azar(2), x = [...Array(n)].map((_, i) => 1 + (9 * i) / (n - 1) + 0.3 * (r() - 0.5)), z = crudo(5, n), k = Sxy(x, z) / S2(x), e = z.map((v, i) => v - k * (x[i] - media(x)));
  const s = svg(c.raiz, "Nube de puntos con su recta, y la parte de la variación que la recta reproduce"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const mb = mando(g, { rotulo: "Pendiente", letra: "b", min: 0, max: 5, paso: 0.5, valor: 2, formato: (v) => num(v, 1), alMover: () => pinta() }), md = mando(g, { rotulo: "Variación alrededor de la recta", min: 1, max: 20, paso: 1, valor: 12, alMover: () => pinta() });
  casos([mb, md], [["Mucha variación", [2, 18]], ["Poca", [2, 3]], ["Sin relación", [0, 12]]]);
  const pinta = () => {
    const b = mb.valor(), y = x.map((v, i) => 50 + b * (v - media(x)) + md.valor() * e[i]), scr = suma(e.map((v) => (md.valor() * v) ** 2)), sct = scr + b * b * suma(x.map((v) => (v - media(x)) ** 2)), R = 1 - scr / sct, W = s.ancho(), H = 300, P = plano(W, 232, { x: [0, 11], y: [0, 100], ys: [0, 50, 100], xs: [2, 4, 6, 8, 10], izq: 40, der: 6, arr: 6, aba: 28 });
    const N = conNotas(W, H, P.marco + lin([P.X(0), P.Y(50)], [P.X(11), P.Y(50)], C.tinta, 2, CORTADA) + y.map((v, i) => punto([P.X(x[i]), P.Y(Math.min(100, Math.max(0, v)))])).join("") + P.curva((v) => 50 + b * (v - media(x)), C.estimacion, 5) + rec(0, 256, W, 40, C.poblacion, filete) + rec(0, 256, W * R, 40, C.estimacion, filete) + txt(R > 0.45 ? 10 : W - 10, 282, R > 0.45 ? `la recta: ${pct(R)}` : `sin reproducir: ${pct(1 - R)}`, { w: 600, color: R > 0.45 ? "#fff" : C.tinta, a: R > 0.45 ? "start" : "end" }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = `R² = ${num(R)}. ${b === 0 ? "La recta es el promedio: no reproduce nada." : `La pendiente es ${num(b, 1)}, varíen mucho o poco las personas. ${R < 0.35 ? "Un R² bajo no la borra." : R < 0.7 ? "La predicción de cada una todavía falla bastante." : "Con poca variación alrededor, además se predice bien a cada una."}`}`;
  };
  c.dibuja(pinta);
};

/** Cuatro maneras en que se ven los residuos. */
export const diagnostico: Figura = (c) => {
  const n = 70, u = [...Array(n)].map((_, i) => i / (n - 1)), z = crudo(9, n), gr = [...Array(7)].map((_, i) => [1.2, -1.1, 0.3, -1.4, 1.5, 0.9, -1.3][i]);
  const forma: Record<string, [(t: number, i: number) => number, string]> = { bien: [(_, i) => 0.9 * z[i], "Sin forma: el modelo captó lo que había."], curva: [(t, i) => 2.2 - 12 * (t - 0.5) ** 2 - 1.2 + 0.5 * z[i], "Una curva: la recta no es la forma correcta. Hay que cambiar el modelo."], embudo: [(t, i) => (0.15 + 1.6 * t) * z[i], "Un embudo: la variación crece. Los coeficientes sirven y el error estándar usual no."], grupos: [(t, i) => gr[Math.min(6, Math.floor(t * 7))] + 0.35 * z[i], "Bloques: cada barrio tiene residuos parecidos. Hay que calcular el error por conglomerado."] };
  let que = "bien";
  const s = svg(c.raiz, "Residuos contra el valor predicho"), nota = dice(c.raiz);
  elige(c.raiz, [["bien", "Sin forma"], ["curva", "Curva"], ["embudo", "Embudo"], ["grupos", "Bloques"]] as const, que, (v) => { que = v; pinta(); });
  const pinta = () => {
    const W = s.ancho(), H = 260, P = plano(W, H, { x: [-0.02, 1.02], y: [-4, 4], izq: 4, der: 4, arr: 26, aba: 28, rx: "valor predicho" }), f = forma[que][0];
    const N = conNotas(W, H, lin([P.X(-0.02), P.Y(0)], [P.X(1.02), P.Y(0)], C.tinta, 2.4) + u.map((t, i) => punto([P.X(t), P.Y(Math.max(-3.9, Math.min(3.9, f(t, i))))])).join("") + txt(6, 18, "residuo, arriba y abajo del cero", { t: 14 }) + P.marco, {});
    s.pon(W, N.H, N.s);
    nota.textContent = forma[que][1];
  };
  c.dibuja(pinta);
};

/** Un punto que se mueve y la recta con él y sin él. */
export const influencia: Figura = (c) => {
  const x = [1, 1.6, 2.1, 2.7, 3, 3.4, 3.9, 4.4, 5], y = [2.4, 2.2, 3.4, 3.1, 4.2, 3.6, 4.6, 5.1, 5];
  const s = svg(c.raiz, "Recta con un caso y sin él"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const mx = mando(g, { rotulo: "X del caso", min: 0.5, max: 10, paso: 0.5, valor: 9, formato: (v) => num(v, 1), alMover: () => pinta() }), my = mando(g, { rotulo: "Y del caso", min: 0, max: 10, paso: 0.5, valor: 2, formato: (v) => num(v, 1), alMover: () => pinta() });
  casos([mx, my], [["Lejos y fuera de línea", [9, 2]], ["Lejos y en línea", [9, 8]], ["Al centro y muy alto", [3, 10]]]);
  const pinta = () => {
    const X = [...x, mx.valor()], Y = [...y, my.valor()], con = recta(X, Y), sin = recta(x, y), h = 0.1 + (mx.valor() - media(X)) ** 2 / (S2(X) * 9), W = s.ancho(), H = 280, P = plano(W, H, { x: [0, 10.4], y: [0, 10.4], xs: [2, 4, 6, 8, 10], ys: [2, 4, 6, 8, 10], izq: 30, der: 6, arr: 6, aba: 28 }), q: P2 = [P.X(mx.valor()), P.Y(my.valor())];
    const N = conNotas(W, H, P.marco + P.curva((v) => sin.a + sin.b * v, C.tinta, 3, CORTADA) + P.curva((v) => con.a + con.b * v, C.estimacion, 5) + x.map((v, i) => punto([P.X(v), P.Y(y[i])], 6)).join("") + circ(q[0], q[1], 14, "none", `stroke="${C.tinta}" stroke-width="3"`) + punto(q, 8), { arriba: [{ q: [P.X(7), P.Y(sin.a + sin.b * 7)], x: P.X(4), t: "sin el caso" }] });
    s.pon(W, N.H, N.s);
    const d = Math.abs(con.b - sin.b);
    nota.textContent = `Palanca ${num(h)}. La pendiente es ${num(con.b)} con el caso y ${num(sin.b)} sin él. ${d > 0.25 ? "Un solo caso decide el resultado." : h > 0.4 ? "Tiene mucha palanca y sigue a los demás: la recta casi no cambia." : "La recta casi no gira."}`;
  };
  c.dibuja(pinta);
};

/** Lo que saldría en 250 muestras: cada coeficiente y los dos juntos. */
export const colinealidad: Figura = (c) => {
  const R = azar(77), z = [...Array(250)].map(() => [normal(R), normal(R)]);
  const s = svg(c.raiz, "Los dos coeficientes estimados en 250 muestras"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const mr = mando(g, { rotulo: "Correlación entre las variables", letra: "r", min: 0, max: 0.95, paso: 0.05, valor: 0.9, formato: (v) => num(v), alMover: () => pinta() }), mn = mando(g, { rotulo: "Casos", letra: "n", min: 50, max: 500, paso: 50, valor: 50, alMover: () => pinta() });
  casos([mr, mn], [["Sin relación", [0, 50]], ["Muy parecidas", [0.9, 50]], ["Más casos", [0.9, 250]]]);
  const pinta = () => {
    const r = mr.valor(), v = 4 / (mn.valor() - 1), S = Math.sqrt(v / (1 + r)), D = Math.sqrt(v / (1 - r)), W = s.ancho(), H = Math.min(W, 340), P = plano(W, H, { x: [-2, 4], y: [-2, 4], xs: [-1, 0, 1, 2, 3], ys: [-1, 0, 1, 2, 3], izq: 34, der: 6, arr: 24, aba: 44, rx: "coeficiente de la primera" });
    // La suma y la diferencia de los dos coeficientes son independientes.
    const pts = z.map(([a, b]): P2 => [1 + (S * a + D * b) / Math.SQRT2, 1 + (S * a - D * b) / Math.SQRT2]);
    const N = conNotas(W, H, P.marco + txt(0, 14, "coeficiente de la segunda", { t: 14 }) + pts.filter(([a, b]) => P.dentro(a, b)).map(([a, b]) => circ(P.X(a), P.Y(b), 3.5, C.estimacion)).join("") + lin([P.X(1) - 13, P.Y(1)], [P.X(1) + 13, P.Y(1)], "#fff", 10) + lin([P.X(1), P.Y(1) - 13], [P.X(1), P.Y(1) + 13], "#fff", 10) + lin([P.X(1) - 11, P.Y(1)], [P.X(1) + 11, P.Y(1)], C.real, 5) + lin([P.X(1), P.Y(1) - 11], [P.X(1), P.Y(1) + 11], C.real, 5), {});
    s.pon(W, N.H, N.s);
    nota.textContent = `Los dos valores reales son 1, en rojo. VIF ${num(1 / (1 - r * r))}: cada coeficiente tiene un error de ${num(Math.sqrt(v / (1 - r * r)))}. ${r > 0.6 ? "Si uno sale alto, el otro sale bajo. La suma de ambos casi no cambia." : "La nube es redonda: cada uno se estima por su cuenta."}`;
  };
  c.dibuja(pinta);
};

/** Los mismos tres promedios con otra referencia. */
export const categoricas: Figura = (c) => {
  const nom = ["Costa", "Sierra", "Selva"], m = [62, 55, 50]; let ref = 0;
  const s = svg(c.raiz, "Promedio de tres regiones y su diferencia con la referencia"), nota = dice(c.raiz);
  elige(c.raiz, nom.map((t, i) => [i, t] as const), ref, (v) => { ref = Number(v); pinta(); }, "Región de referencia");
  const pinta = () => {
    const W = s.ancho(), H = 250, w = W / 3, Y = (v: number) => 210 - ((v - 40) / 28) * 190, y0 = Y(m[ref]);
    const N = conNotas(W, H, lin([0, y0], [W, y0], C.tinta, 2.4, CORTADA) + m.map((v, i) => { const x = (i + 0.5) * w; return (i === ref ? "" : lin([x, y0], [x, Y(v)], C.estimacion, 9)) + circ(x, Y(v), 11, C.muestra, BORDE) + txt(x + 18, Y(v) + (i === ref ? -10 : v > m[ref] ? -2 : 16), i === ref ? num(v) : `${v > m[ref] ? "+" : "−"}${Math.abs(v - m[ref])}`, { t: 22, w: 600, lectura: true, halo: "var(--escena)" }) + txt(x, 238, nom[i], { a: "middle", w: i === ref ? 600 : 500 }); }).join(""), {});
    s.pon(W, N.H, N.s);
    const o = [0, 1, 2].filter((i) => i !== ref);
    nota.textContent = `Referencia: ${nom[ref]}. La tabla dice ${m[ref]}, y luego ${o.map((i) => `${nom[i]} ${m[i] > m[ref] ? "+" : "−"}${Math.abs(m[i] - m[ref])}`).join(" y ")}. Los tres promedios no se movieron.`;
  };
  c.dibuja(pinta);
};

/** Cuatro formas de seguir la misma nube. */
export const curvas: Figura = (c) => {
  const n = 90, r = azar(41), z = crudo(17, n), real = (e: number) => 2100 - 1500 * Math.exp(-(e - 18) / 9) - (e > 55 ? 2.2 * (e - 55) ** 2 : 0), x = [...Array(n)].map(() => 18 + 60 * r()), y = x.map((e, i) => real(e) + 260 * z[i]);
  const nudo = [21, 36, 54, 75], mas = (v: number) => Math.max(0, v) ** 3, d = (e: number, j: number) => (mas(e - nudo[j]) - mas(e - nudo[3])) / (nudo[3] - nudo[j]) / 1000;
  const base: Record<string, [(e: number) => number[], string]> = { recta: [(e) => [1, e / 50], "La recta dice que casi no hay relación."], parabola: [(e) => [1, e / 50, (e / 50) ** 2], "La parábola sigue la subida y la bajada. En los extremos exagera."], spline: [(e) => [1, e / 50, d(e, 0) - d(e, 2), d(e, 1) - d(e, 2)], "Los tramos suaves siguen la forma sin haberla adivinado antes."], dos: [(e) => [1, e > 45 ? 1 : 0], "Dos grupos: un salto que no existe, y nada dentro de cada uno."] };
  let que = "recta";
  const s = svg(c.raiz, "Ingreso según la edad, con cuatro formas de resumirlo"), nota = dice(c.raiz);
  elige(c.raiz, [["recta", "Recta"], ["parabola", "Parábola"], ["spline", "Tramos suaves"], ["dos", "Dos grupos"]] as const, que, (v) => { que = v; pinta(); });
  const pinta = () => {
    const [f, t] = base[que], b = ajusta(x.map(f), y), pred = (e: number) => suma(f(e).map((v, i) => v * b[i])), W = s.ancho(), H = 290, P = plano(W, H, { x: [16, 80], y: [0, 3000], xs: [20, 40, 60, 80], ys: [0, 1000, 2000, 3000], izq: 50, der: 12, arr: 8, aba: 46, rx: "edad" });
    const linea = que === "dos" ? lin([P.X(18), P.Y(b[0])], [P.X(45), P.Y(b[0])], C.estimacion, 5) + lin([P.X(45), P.Y(b[0] + b[1])], [P.X(78), P.Y(b[0] + b[1])], C.estimacion, 5) : P.curva(pred, C.estimacion, 5, "", 18, 78);
    const N = conNotas(W, H, P.marco + x.map((v, i) => punto([P.X(v), P.Y(y[i])], 4.5)).join("") + P.curva(real, "#fff", 8, "", 18, 78) + P.curva(real, C.real, 4, "", 18, 78) + linea, {});
    s.pon(W, N.H, N.s);
    const err = Math.sqrt(media([...Array(61)].map((_, i) => (pred(18 + i) - real(18 + i)) ** 2)));
    nota.textContent = `${t} Se aparta de la curva real, en rojo, unos ${num(err, 0)} soles.`;
  };
  c.dibuja(pinta);
};

/** La banda del promedio y la de una persona. */
export const prediccion: Figura = (c) => {
  const r = azar(8), z = [...Array(400)].map(() => [normal(r), normal(r)]);
  const s = svg(c.raiz, "Recta con el intervalo del promedio y el de una persona"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const mn = mando(g, { rotulo: "Casos", letra: "n", min: 10, max: 400, paso: 10, valor: 20, alMover: () => pinta() }), mx = mando(g, { rotulo: "Horas de estudio", letra: "x_0", min: 2, max: 18, paso: 1, valor: 12, alMover: () => pinta() });
  casos([mn, mx], [["Pocos casos", [20, 12]], ["Muchos casos", [400, 12]], ["Lejos del centro", [20, 18]]]);
  const pinta = () => {
    const n = mn.valor(), x0 = mx.valor(), m = (x: number) => 40 + 2 * x, t = tCuantil(0.975, n - 2), a = (x: number) => 1 / n + (x - 10) ** 2 / (4 * n), conf = (x: number) => t * 8 * Math.sqrt(a(x)), uno = (x: number) => t * 8 * Math.sqrt(1 + a(x));
    const W = s.ancho(), H = 300, P = plano(W, H, { x: [0, 20], y: [10, 110], xs: [0, 5, 10, 15, 20], ys: [20, 40, 60, 80, 100], izq: 36, der: 8, arr: 6, aba: 46, rx: "horas" }), banda = (f: (x: number) => number, color: string) => { const e = [...Array(41)].map((_, i) => i / 2), lim = (v: number) => P.Y(Math.min(110, Math.max(10, v))); return pol([...e.map((x): P2 => [P.X(x), lim(m(x) + f(x))]), ...e.reverse().map((x): P2 => [P.X(x), lim(m(x) - f(x))])], color); };
    const X = P.X(x0), V = (f: (x: number) => number, w: number, color: string) => lin([X, P.Y(Math.min(110, m(x0) + f(x0)))], [X, P.Y(Math.max(10, m(x0) - f(x0)))], color, w);
    const N = conNotas(W, H, banda(uno, C.poblacion) + banda(conf, C.claro) + P.marco + z.slice(0, n).map(([u, e]) => [10 + 2 * u, m(10 + 2 * u) + 8 * e] as P2).filter(([x, y]) => P.dentro(x, y)).map(([x, y]) => circ(P.X(x), P.Y(y), n > 150 ? 2.6 : 4.5, C.muestra, n > 150 ? "" : BORDE)).join("") + P.curva(m, C.estimacion, 4) + V(uno, 2.5, C.tinta) + V(conf, 9, C.estimacion), {});
    s.pon(W, N.H, N.s);
    nota.textContent = `Con ${x0} horas, el promedio está entre ${num(m(x0) - conf(x0), 0)} y ${num(m(x0) + conf(x0), 0)}. Una persona, entre ${num(m(x0) - uno(x0), 0)} y ${num(m(x0) + uno(x0), 0)}. ${n > 200 ? "Con más casos se angosta la banda azul. La blanca, no." : "La banda blanca es para una persona y la azul, para el promedio."}`;
  };
  c.dibuja(pinta);
};

/** Un modelo que se complica: error en los datos usados y en los nuevos. */
export const sobreajuste: Figura = (c) => {
  const r = azar(23), real = (x: number) => 50 + 22 * Math.sin(2.2 * x), n = 14, x = [...Array(n)].map((_, i) => -1 + (2 * i) / (n - 1)), y = x.map((v) => real(v) + 9 * normal(r)), nx = [...Array(200)].map(() => -1 + 2 * r()), ny = nx.map((v) => real(v) + 9 * normal(r));
  const base = (v: number, p: number) => { const L = [1, v]; for (let k = 2; k < p; k++) L.push(((2 * k - 1) * v * L[k - 1] - (k - 1) * L[k - 2]) / k); return L.slice(0, p); };
  const s = svg(c.raiz, "Curva ajustada, con el error en los datos usados y en datos nuevos"), nota = dice(c.raiz), m = mando(c.raiz, { rotulo: "Coeficientes del modelo", letra: "p", min: 1, max: 12, paso: 1, valor: 10, alMover: () => pinta() });
  casos([m], [["Demasiado simple", [1]], ["Suficiente", [4]], ["Demasiado complejo", [11]]]);
  const pinta = () => {
    const p = m.valor(), b = ajusta(x.map((v) => base(v, p)), y), f = (v: number) => suma(base(v, p).map((u, i) => u * b[i])), rmse = (a: number[], o: number[]) => Math.sqrt(media(a.map((v, i) => (o[i] - f(v)) ** 2))), e1 = rmse(x, y), e2 = rmse(nx, ny), W = s.ancho(), H = 322, P = plano(W, 224, { x: [-1.05, 1.05], y: [0, 100], ys: [0, 50, 100], izq: 40, der: 6, arr: 6, aba: 8 }), w = W - 66, L = (e: number) => (Math.min(e, 30) / 30) * w;
    const barra = (yy: number, t: string, e: number, color: string) => txt(0, yy, t, { w: 600 }) + rec(0, yy + 7, L(e), 18, color) + txt(L(e) + 8, yy + 21, e > 30 ? "más de 30" : num(e, 1), { w: 600 });
    const N = conNotas(W, H, P.marco + P.curva(real, "#fff", 7, "", -1, 1) + P.curva(real, C.real, 3, "", -1, 1) + P.curva(f, C.estimacion, 5, "", -1, 1) + x.map((v, i) => punto([P.X(v), P.Y(y[i])], 6)).join("") + barra(250, "Error en los datos usados", e1, C.muestra) + barra(294, "Error en 200 datos nuevos", e2, C.estimacion), {});
    s.pon(W, N.H, N.s);
    nota.textContent = p <= 2 ? "Se equivoca parecido en los dos: el modelo no alcanza a seguir la curva real, en rojo." : e2 > 1.45 * e1 ? `La curva persigue a cada punto. Parece que se equivoca ${num(e1, 1)} y en datos nuevos son ${e2 > 30 ? "más de 30" : num(e2, 1)}.` : "La curva sigue lo que se repite y deja pasar el azar de cada punto.";
  };
  c.dibuja(pinta);
};

/** Quién se aparta en cada vuelta y cuánto se equivoca el modelo ahí. */
export const validacionCruzada: Figura = (c) => {
  const n = 60, r = azar(5), x = [...Array(n)].map(() => 10 * r()), y = x.map((v) => 30 + 4 * v + 10 * normal(r));
  const s = svg(c.raiz, "Grupos apartados en cada vuelta y su error"), nota = dice(c.raiz), m = mando(c.raiz, { rotulo: "Grupos", letra: "k", min: 2, max: 10, paso: 1, valor: 5, alMover: () => pinta() });
  casos([m], [["2", [2]], ["5", [5]], ["10", [10]]]);
  const pinta = () => {
    const k = m.valor(), de = (i: number) => i % k, W = s.ancho(), alto = 26, H = 30 + k * alto + 4, der = 76, izq = 66, w = (W - der - izq) / k; let tot = 0;
    const filas = [...Array(k)].map((_, v) => { const T = x.map((_, i) => i).filter((i) => de(i) !== v), q = recta(T.map((i) => x[i]), T.map((i) => y[i])), fuera = x.map((_, i) => i).filter((i) => de(i) === v), e = suma(fuera.map((i) => (y[i] - q.a - q.b * x[i]) ** 2)); tot += e; const yy = 26 + v * alto; return txt(0, yy + 16, `vuelta ${v + 1}`, { t: 14 }) + [...Array(k)].map((_, j) => rec(izq + j * w + 1, yy, w - 2, alto - 5, j === v ? C.estimacion : C.muestra)).join("") + txt(W, yy + 16, fijo(Math.sqrt(e / fuera.length), 1), { a: "end", w: 600 }); }).join("");
    const todo = recta(x, y), ap = Math.sqrt(media(x.map((v, i) => (y[i] - todo.a - todo.b * v) ** 2)));
    const N = conNotas(W, H, txt(izq, 14, "grupos de casos", { t: 14 }) + txt(W, 14, "error", { a: "end", t: 14 }) + filas, {});
    s.pon(W, N.H, N.s);
    nota.textContent = `En cada vuelta se predice el grupo azul con los ${n - Math.floor(n / k)} casos o menos que quedan en negro. Error de validación: ${fijo(Math.sqrt(tot / n), 1)}. Con los mismos datos que formaron el modelo, parecía ${fijo(ap, 1)}.`.replace(" casos o menos", n % k ? " casos o menos" : " casos");
  };
  c.dibuja(pinta);
};

/** Lo que gana cada coeficiente contra lo que cobra cada criterio. */
export const criterios: Figura = (c) => {
  const s = svg(c.raiz, "AIC y BIC de siete modelos, desde el mejor"), nota = dice(c.raiz), ns = [50, 100, 200, 500, 1000, 2000, 5000], m = mando(c.raiz, { rotulo: "Casos", letra: "n", min: 0, max: 6, paso: 1, valor: 3, formato: (v) => num(ns[v]), alMover: () => pinta() });
  const g = [0.05, 0.02, 0.01, 0.0035, 0.0012, 0];
  casos([m], [["50", [0]], ["500", [3]], ["5000", [6]]]);
  const pinta = () => {
    const n = ns[m.valor()], dev = [0, ...g.map((v) => n * v + 1)].map((_, i, a) => -suma(a.slice(0, i + 1))), cr = (k: number) => { const v = dev.map((d, i) => d + k * i), mn = Math.min(...v); return v.map((u) => u - mn); }, A = cr(2), B = cr(Math.log(n)), ia = A.indexOf(0), ib = B.indexOf(0), tope = 34, W = s.ancho(), H = 262, P = plano(W, H, { x: [0.6, 7.4], y: [-3, tope], xs: [1, 2, 3, 4, 5, 6, 7], ys: [0, 10, 20, 30], izq: 34, der: 6, arr: 26, aba: 46, rx: "variables en el modelo" });
    const linea = (v: number[], color: string) => v.map((u, i) => (i && u <= tope && v[i - 1] <= tope ? lin([P.X(i), P.Y(v[i - 1])], [P.X(i + 1), P.Y(u)], color, 4) : "")).join("") + v.map((u, i) => (u > tope ? "" : circ(P.X(i + 1), P.Y(u), i === v.indexOf(0) ? 11 : 6, color, BORDE))).join("");
    const N = conNotas(W, H, P.marco + txt(0, 14, "distancia al mejor", { t: 14 }) + linea(A, C.estimacion) + linea(B, C.tinta), {});
    s.pon(W, N.H, N.s);
    nota.textContent = `Con ${num(n)} casos, el AIC (azul) elige ${ia + 1} ${ia ? "variables" : "variable"} y el BIC (negro), ${ib + 1}. Cada variable cuesta 2 en el AIC y ${num(Math.log(n), 1)} en el BIC. ${ia > ib ? "El BIC prefiere el modelo más corto." : "Aquí coinciden."}`;
  };
  c.dibuja(pinta);
};

/** Cinco coeficientes que se achican. */
export const contraccion: Figura = (c) => {
  const nom = ["Educación", "Edad", "Personas", "Distancia", "Mes"], b = [2, 0.8, 0.3, -0.2, 0.05], S = 100; let que = "ridge";
  const s = svg(c.raiz, "Coeficientes usuales y achicados"), nota = dice(c.raiz);
  elige(c.raiz, [["ridge", "Ridge"], ["lasso", "Lasso"]] as const, que, (v) => { que = v; pinta(); });
  const m = mando(c.raiz, { rotulo: "Penalización", letra: "λ", min: 0, max: 400, paso: 10, valor: 100, alMover: () => pinta() });
  const pinta = () => {
    const l = m.valor(), a = b.map((v) => (que === "ridge" ? (v * S) / (S + l) : Math.sign(v) * Math.max(0, Math.abs(v) - l / (2 * S)))), W = s.ancho(), alto = 42, H = 5 * alto + 8, x0 = 100, X = (v: number) => x0 + ((v + 0.3) / 2.35) * (W - x0 - 52), fuera = a.filter((v) => v === 0).length;
    const N = conNotas(W, H, lin([X(0), 0], [X(0), H], C.tinta, 2) + b.map((v, i) => { const y = 8 + i * alto; return txt(0, y + 18, nom[i], { w: 600 }) + rec(X(Math.min(0, v)), y, X(Math.abs(v)) - X(0), 26, C.poblacion, filete) + rec(X(Math.min(0, a[i])), y, X(Math.abs(a[i])) - X(0), 26, C.estimacion) + txt(X(Math.max(0, v)) + 8, y + 19, num(a[i]), { w: 600 }); }).join(""), {});
    s.pon(W, N.H, N.s);
    nota.textContent = l === 0 ? "Sin castigo son los coeficientes usuales." : que === "ridge" ? `Ridge multiplica todos por ${num(S / (S + l))}. Ninguno llega a cero.` : `Lasso le resta ${num(l / (2 * S))} a cada uno. ${fuera ? `${fuera === 5 ? "Los cinco" : fuera === 1 ? "Uno" : fuera} ${fuera === 1 ? "sale" : "salen"} del modelo.` : "Todavía quedan los cinco."}`;
  };
  c.dibuja(pinta);
};

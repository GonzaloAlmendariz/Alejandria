import { fijo, num } from "../comun/numeros";
import { C, casos, circ, cuenta, dato, dice, el, filete, lin, mando, rec, svg, txt, type Figura } from "./kit";
import { conNotas } from "./notas";

const TINTA = `stroke="${C.tinta}" stroke-width="1.5"`;
type Lienzo = ReturnType<typeof svg>;
const pon = (s: Lienzo, W: number, H: number, d: string, o: Parameters<typeof conNotas>[3] = {}) => { const N = conNotas(W, H, d, o); s.pon(N.W, N.H, N.s); };
const rotulo = (W: number, y: number, t: string, z: string) => txt(0, y - 8, t, { w: 600 }) + txt(W, y - 8, z, { a: "end", w: 600 });
/** Barra de 0 a `max` con su rótulo y su cifra arriba. */
const barra = (W: number, y: number, v: number, max: number, t: string, z: string, color: string) => rotulo(W, y, t, z) + rec(0, y, W, 22, C.poblacion, filete) + rec(0, y, W * Math.min(1, Math.max(0, v / max)), 22, color);
const leyenda = (X: number, y: number, z: string, t: string) => rec(X, y - 11, 14, 14, z, TINTA) + txt(X + 20, y, t, { t: 14 });

/** Números entre 0 y 1, siempre los mismos para una semilla. */
const azar = (n: number, semilla: number) => { let x = semilla; return Array.from({ length: n }, () => (x = (x * 16807) % 2147483647) / 2147483647); };

const media = (v: number[]) => v.reduce((a, b) => a + b, 0) / v.length;

/** Cuatro mercados en dos grupos: se sortea uno en cada uno según sus puestos. */
export const gruposAzar: Figura = (c) => {
  let rep = 1, sor = 4;
  const x = [10, 20, 30, 40], y = [30, 40, 90, 140], P = [[[0, 1], [2, 3]], [[0, 2], [1, 3]], [[0, 3], [1, 2]]];
  const s = svg(c.raiz, "Dos grupos de mercados, el que sale en cada uno y el total estimado"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Reparto en grupos", min: 1, max: 3, paso: 1, valor: rep, alMover: (v) => { rep = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Sorteo", min: 1, max: 4, paso: 1, valor: sor, alMover: (v) => { sor = v; pinta(); } });
  casos([m1, m2], [["El ejemplo", [1, 4]], ["Salen los chicos", [1, 1]], ["Otro reparto", [3, 2]]]);
  const pinta = () => {
    const W = s.ancho(), G = P[rep - 1], sale = [G[0][sor > 2 ? 1 : 0], G[1][sor % 2 ? 0 : 1]], q = W / 100, t = G.map((h) => h.reduce((a, i) => a + x[i], 0)), ap = G.map((_, k) => (y[sale[k]] * t[k]) / x[sale[k]]), T = ap[0] + ap[1], X = (v: number) => (v / 400) * W;
    let d = "";
    G.forEach((h, k) => {
      let u = 0; const yy = 24 + k * 78;
      d += txt(0, yy - 8, `Grupo ${k + 1}: ${t[k]} puestos`, { w: 600 }) + h.map((i) => { const si = i === sale[k], r = rec(u, yy, x[i] * q, 38, si ? C.estimacion : C.poblacion, filete) + txt(u + (x[i] * q) / 2, yy + 25, x[i], { a: "middle", w: 600, color: si ? C.poblacion : C.tinta }); u += x[i] * q; return r; }).join("");
    });
    pon(s, W, 268, d + txt(0, 184, "Total estimado", { w: 600 }) + txt(W, 184, num(Math.round(T)), { a: "end", w: 600 }) + rec(0, 192, W, 24, C.poblacion, filete) + rec(0, 192, X(ap[0]), 24, C.estimacion) + rec(X(ap[0]), 192, X(ap[1]), 24, C.claro) + lin([X(300), 186], [X(300), 222], C.real, 4) + txt(X(300), 238, "real, 300", { a: "middle", t: 13, w: 600, color: C.real }) + leyenda(0, 260, C.estimacion, "el que sale") + leyenda(W / 2, 260, C.claro, "segundo grupo"));
    cuenta(c.raiz, `= ${y[sale[0]]} × ${t[0]} / ${x[sale[0]]} + ${y[sale[1]]} × ${t[1]} / ${x[sale[1]]} = <b>${fijo(T, 0)}</b>`);
    const lados = G.map((h, a) => h.map((i) => (y[i] * t[a]) / x[i]));
    nota.textContent = `Con este reparto el total puede salir entre ${Math.round(Math.min(...lados[0]) + Math.min(...lados[1]))} y ${Math.round(Math.max(...lados[0]) + Math.max(...lados[1]))}. En promedio da 300.`;
  };
  c.dibuja(pinta);
};

/** Error de una muestra simple, estratificada antes y ajustada después. */
export const posestratos: Figura = (c) => {
  let n = 30, D = 50;
  const s = svg(c.raiz, "Error estándar con muestra simple, con grupos después y con grupos antes"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Entrevistas", letra: "n", min: 10, max: 200, paso: 10, valor: n, alMover: (v) => { n = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Distancia entre grupos", min: 0, max: 80, paso: 5, valor: D, alMover: (v) => { D = v; pinta(); } });
  casos([m1, m2], [["Treinta entrevistas", [30, 50]], ["Diez entrevistas", [10, 50]], ["Grupos iguales", [30, 0]]]);
  const pinta = () => {
    const W = s.ancho(), a = 400 / n, v = a + 400 / (n * n), sim = (400 + 0.24 * D * D) / n, max = 15, e = (z: number) => fijo(Math.sqrt(z), 2);
    pon(s, W, 196, barra(W, 24, Math.sqrt(sim), max, "Sin usar los grupos", e(sim), C.claro) + barra(W, 84, Math.sqrt(v), max, "Grupos después del campo", e(v), C.estimacion) + barra(W, 144, Math.sqrt(a), max, "Grupos antes del campo", e(a), C.muestra) + txt(0, 190, "Error estándar, en soles", { t: 13 }));
    cuenta(c.raiz, `= 400 / ${dato(m1, n)} + 400 / (${dato(m1, n)} × ${dato(m1, n)}) = <b>${fijo(v, 2)}</b>`);
    nota.textContent = D === 0 ? "Si los grupos son iguales, ajustar no gana nada y agrega un poco de error." : v > sim ? "Los grupos se parecen tanto que ajustar empeora un poco." : `Ajustar después da ${fijo(100 * (Math.sqrt(v / a) - 1), 1)} % más de error que estratificar antes.`;
  };
  c.dibuja(pinta);
};

/** Casas en el orden de la avenida: distancia a la vecina y al promedio. */
export const vecinosSistematico: Figura = (c) => {
  let sube = 2, r = 3;
  const ruido = [0.3, -0.6, 0.5, -0.4, 0.7, -0.5, 0.4, -0.4], s = svg(c.raiz, "Ocho casas en orden, unidas a su vecina"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Subida de casa a casa", min: 0, max: 4, paso: 0.5, valor: sube, formato: (v) => fijo(v, 1), alMover: (v) => { sube = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Diferencias propias", min: 0, max: 8, paso: 1, valor: r, alMover: (v) => { r = v; pinta(); } });
  casos([m1, m2], [["Avenida que sube", [2, 3]], ["Sin orden", [0, 6]], ["Sube mucho", [4, 2]]]);
  const pinta = () => {
    const W = s.ancho(), H = 150, y0 = 28, Y = ruido.map((e, i) => Math.round((8 + sube * i + e * r) * 10) / 10), top = 44, q = W / 8, X = (i: number) => q * (i + 0.5), Z = (v: number) => y0 + H - (Math.max(0, v) / top) * H, d = Y.slice(1).map((v, i) => Math.round((v - Y[i]) * 10) / 10), va = d.reduce((a, b) => a + b * b, 0) / 14, m = media(Y), vs = Y.reduce((a, b) => a + (b - m) ** 2, 0) / 7, max = 110;
    pon(s, W, y0 + H + 146, txt(0, 14, "Alquiler, en el orden de la avenida", { w: 600 }) + rec(0, y0, W, H, C.poblacion, filete) + d.map((_, i) => lin([X(i), Z(Y[i])], [X(i + 1), Z(Y[i])], C.claro, 3) + lin([X(i + 1), Z(Y[i])], [X(i + 1), Z(Y[i + 1])], C.estimacion, 5)).join("") + lin([0, Z(m)], [W, Z(m)], C.tinta, 2, 'stroke-dasharray="5 4"') + Y.map((v, i) => circ(X(i), Z(v), 6, C.muestra)).join("") + txt(0, y0 + H + 18, "Azul: cuánto cambia frente a la casa anterior.", { t: 13 }) + barra(W, y0 + H + 58, va, max, "Varianza entre vecinas", fijo(va, 1), C.estimacion) + barra(W, y0 + H + 112, vs, max, "Varianza de la fórmula simple", fijo(vs, 1), C.claro));
    const t = Math.round(d.reduce((a, b) => a + b * b, 0) * 100) / 100;
    cuenta(c.raiz, `= ${fijo(t, 2)} / (2 × 7) = <b>${fijo(va, 1)}</b>`);
    nota.textContent = vs > 1.5 * va ? `La fórmula simple da ${fijo(vs / Math.max(va, 0.01), 1)} veces la varianza entre vecinas: cuenta la subida de la avenida.` : "Sin una subida clara, las dos cuentas miden casi lo mismo.";
  };
  c.dibuja(pinta);
};

/** Seis muestras de dos hogares: la misma altura, distinto ancho. */
export const primeraTamano: Figura = (c) => {
  let gr = 6;
  const y = [5, 6, 7, 6], s = svg(c.raiz, "Soles por persona en las seis muestras, con los dos sorteos"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Personas en el hogar grande", min: 1, max: 12, paso: 1, valor: gr, alMover: (v) => { gr = v; pinta(); } });
  casos([m1], [["El ejemplo", [6]], ["Muy grande", [12]], ["Casi iguales", [2]]]);
  const pinta = () => {
    const W = s.ancho(), x = [1, 2, 3, gr], X = x.reduce((a, b) => a + b, 0), B = 24 / X, H = 96, top = 4;
    const M = [[0, 1], [0, 2], [0, 3], [1, 2], [1, 3], [2, 3]].map(([i, j]) => ({ n: x[i] + x[j], b: (y[i] + y[j]) / (x[i] + x[j]) })), Z = (y0: number, v: number) => y0 + H - (Math.min(v, top) / top) * H, simple = media(M.map((m) => m.b));
    const panel = (y0: number, t: string, p: number[], e: number) => { let u = 0; return txt(0, y0 - 8, t, { w: 600 }) + txt(W, y0 - 8, `promedio ${fijo(e, 2)}`, { a: "end", w: 600 }) + rec(0, y0, W, H, C.poblacion, filete) + M.map((m, i) => { const a = p[i] * W, r = rec(u, Z(y0, m.b), a, y0 + H - Z(y0, m.b), C.claro, TINTA); u += a; return r; }).join("") + lin([0, Z(y0, B)], [W, Z(y0, B)], C.real, 3) + (Math.abs(e - B) > 0.01 ? lin([0, Z(y0, e)], [W, Z(y0, e)], C.estimacion, 3, 'stroke-dasharray="7 4"') : ""); };
    pon(s, W, 306, panel(26, "Muestra simple", M.map(() => 1 / 6), simple) + panel(158, "Primera por tamaño", M.map((m) => m.n / (3 * X)), B) + txt(0, 276, "Ancho: probabilidad de cada muestra.", { t: 13 }) + lin([0, 294], [22, 294], C.real, 4) + txt(28, 299, "valor real", { t: 14 }) + lin([W / 2, 294], [W / 2 + 22, 294], C.estimacion, 3, 'stroke-dasharray="7 4"') + txt(W / 2 + 28, 299, "promedio", { t: 14 }));
    cuenta(c.raiz, `= (11 + 12 + 11 + 13 + 12 + 13) / (3 × ${X}) = <b>${fijo(B, 2)}</b>`);
    nota.textContent = `La muestra simple da ${fijo(simple - B, 2)} soles de más, en promedio. Con la primera por tamaño, el promedio es el valor real.`;
  };
  c.dibuja(pinta);
};

/** Cuarenta localidades, cuatro elegidas y la zona que cubre cada una. */
export const muestraMapa: Figura = (c) => {
  let vez = 4, modo = 0;
  const z = azar(90, 4242).slice(9), pts = Array.from({ length: 40 }, (_, i) => [((i % 8) + 0.5 + (z[i] - 0.5) * 0.7) / 8, (Math.floor(i / 8) + 0.5 + (z[i + 40] - 0.5) * 0.7) / 5]);
  const d2 = (a: number, b: number) => (1.6 * (pts[a][0] - pts[b][0])) ** 2 + (pts[a][1] - pts[b][1]) ** 2;
  const elige = (v: number, m: number) => {
    const r = azar(200, 6151 * v + 77).slice(9); let k = 0;
    if (!m) { const o = pts.map((_, i) => i), S: number[] = []; while (S.length < 4) S.push(o.splice(Math.floor(r[k++] * o.length), 1)[0]); return S; }
    const p = pts.map(() => 1);
    for (;;) {
      const q = p.map((_, i) => i).filter((i) => p[i] > 0 && p[i] < 10);
      if (q.length < 2) break;
      const i = q[Math.floor(r[k++] * q.length)], j = q.filter((o) => o !== i).reduce((a, b) => (d2(i, b) < d2(i, a) ? b : a)), t = p[i] + p[j], u = r[k++];
      if (t <= 10) { const w = u < p[i] / t; p[i] = w ? t : 0; p[j] = w ? 0 : t; } else { const w = u < (10 - p[j]) / (20 - t); p[i] = w ? 10 : t - 10; p[j] = w ? t - 10 : 10; }
    }
    return p.flatMap((v, i) => (v >= 10 ? [i] : []));
  };
  const zonas = (S: number[]) => { const n = S.map(() => 0), de = pts.map((_, i) => { let b = 0; S.forEach((_, k) => { if (d2(i, S[k]) < d2(i, S[b])) b = k; }); n[b]++; return b; }); return { n, de, B: media(n.map((v) => (v / 10 - 1) ** 2)) }; };
  const s = svg(c.raiz, "Cuarenta localidades unidas a la más cercana de la muestra"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Muestra", min: 1, max: 20, paso: 1, valor: vez, alMover: (v) => { vez = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Sorteo", min: 0, max: 1, paso: 1, valor: modo, formato: (v) => (v ? "repartido" : "simple"), alMover: (v) => { modo = v; pinta(); } });
  casos([m1, m2], [["Simple", [4, 0]], ["Repartido", [4, 1]], ["Otra simple", [11, 0]]]);
  const prom = (m: number) => media(Array.from({ length: 20 }, (_, i) => zonas(elige(i + 1, m)).B)), a0 = prom(0), a1 = prom(1);
  const pinta = () => {
    const W = s.ancho(), H = Math.min(230, W * 0.62), S = elige(vez, modo), { n, de, B } = zonas(S), pt = (i: number): [number, number] => [8 + pts[i][0] * (W - 16), 30 + pts[i][1] * (H - 4)];
    pon(s, W, H + 82, txt(0, 14, "Cada localidad, unida a la elegida más cercana", { w: 600 }) + rec(0, 26, W, H + 4, C.poblacion, filete) + pts.map((_, i) => lin(pt(i), pt(S[de[i]]), C.claro, 2)).join("") + pts.map((_, i) => circ(...pt(i), 4.5, C.poblacion, TINTA)).join("") + S.map((i, k) => circ(...pt(i), 12, C.estimacion) + txt(pt(i)[0], pt(i)[1] + 5, n[k], { a: "middle", t: 13, w: 600, color: C.poblacion })).join("") + txt(0, H + 52, "El número es cuántas cubre. Lo justo es 10.", { t: 14 }) + txt(0, H + 76, `En 20 muestras: simple ${fijo(a0, 2)}, repartida ${fijo(a1, 2)}`, { t: 14, w: 600 }));
    const f = n.map((v) => { const e = fijo(Math.abs(v / 10 - 1), 1); return `${e} × ${e}`; });
    cuenta(c.raiz, `= (${f.join(" + ")}) / 4 = <b>${fijo(B, 2)}</b>`);
    nota.textContent = B < 0.06 ? "Las cuatro cubren zonas de tamaño parecido." : `La que más cubre tiene ${Math.max(...n)} de las 40, y la que menos, ${Math.min(...n)}.`;
  };
  c.dibuja(pinta);
};

/** Cuatro tablas de tres regiones por tres tamaños, con su probabilidad. */
export const seleccionControlada: Figura = (c) => {
  let k = 1, cas = 1;
  const A = [[5, 3, 2], [3, 4, 3], [2, 3, 5]], T = [[0, 1, 2], [1, 0, 2], [0, 2, 1], [2, 1, 0]], P = [0.2, 0.3, 0.3, 0.2], R = ["Costa", "Sierra", "Selva"], Q = ["Grande", "Mediana", "Chica"];
  const s = svg(c.raiz, "Tabla de regiones por tamaños con las tres casillas elegidas"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Tabla sorteada", min: 1, max: 4, paso: 1, valor: k, alMover: (v) => { k = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Casilla que se comprueba", min: 1, max: 9, paso: 1, valor: cas, alMover: (v) => { cas = v; pinta(); } });
  casos([m1, m2], [["Tabla 1", [1, 1]], ["Tabla 2", [2, 1]], ["Selva y chica", [2, 9]]]);
  const pinta = () => {
    const W = s.ancho(), x0 = 62, q = (W - x0) / 3, h = 46, y0 = 30, f = Math.floor((cas - 1) / 3), col = (cas - 1) % 3, si = T.map((t) => t[f] === col);
    pon(s, W, y0 + 3 * h + 98, Q.map((t, j) => txt(x0 + q * (j + 0.5), 20, t, { a: "middle", w: 600 })).join("") + R.map((t, i) => txt(0, y0 + h * i + 28, t, { w: 600 }) + Q.map((_, j) => { const e = T[k - 1][i] === j; return rec(x0 + q * j, y0 + h * i, q, h, e ? C.estimacion : C.poblacion, filete) + txt(x0 + q * (j + 0.5), y0 + h * i + 28, fijo(A[i][j] / 10, 1), { a: "middle", color: e ? C.poblacion : C.tinta, w: e ? 600 : 500 }); }).join("")).join("") + rec(x0 + q * col + 5, y0 + h * f + 5, q - 10, h - 10, "none", `stroke="${T[k - 1][f] === col ? C.poblacion : C.tinta}" stroke-width="2" stroke-dasharray="5 4"`) + txt(0, y0 + 3 * h + 26, `Tablas que tienen ${R[f].toLowerCase()} y ${Q[col].toLowerCase()}`, { w: 600 }) + P.map((p, i) => { const a = P.slice(0, i).reduce((u, v) => u + v, 0); return rec(a * W, y0 + 3 * h + 36, p * W, 30, si[i] ? C.estimacion : C.poblacion, filete) + txt((a + p / 2) * W, y0 + 3 * h + 57, i + 1, { a: "middle", w: 600, color: si[i] ? C.poblacion : C.tinta }); }).join("") + txt(0, y0 + 3 * h + 88, "Ancho: probabilidad de cada tabla.", { t: 13 }));
    const u = P.filter((_, i) => si[i]);
    cuenta(c.raiz, `= ${u.length === 1 ? `${u[0]} + 0` : u.join(" + ")} = <b>${fijo(A[f][col] / 10, 1)}</b>`);
    nota.textContent = `Tabla ${k}: ${R.map((r, i) => `${r.toLowerCase()} ${Q[T[k - 1][i]].toLowerCase()}`).join(", ")}. Cada región y cada tamaño sale una vez.`;
  };
  c.dibuja(pinta);
};

/** Entrevistas que hacen falta para 800 efectivas. */
export const partesDiseno: Figura = (c) => {
  let p = 1.25, b = 13, r = 0.05;
  const s = svg(c.raiz, "Entrevistas que se piden y manzanas que se visitan"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Efecto de los pesos", min: 1, max: 2, paso: 0.05, valor: p, formato: (v) => fijo(v, 2), alMover: (v) => { p = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Entrevistas por manzana", letra: "b", min: 1, max: 30, paso: 1, valor: b, alMover: (v) => { b = v; pinta(); } });
  const m3 = mando(g, { rotulo: "Parecido entre vecinos", min: 0, max: 0.2, paso: 0.01, valor: r, formato: (v) => fijo(v, 2), alMover: (v) => { r = v; pinta(); } });
  casos([m1, m2, m3], [["El ejemplo", [1.25, 13, 0.05]], ["Cinco por manzana", [1.25, 5, 0.05]], ["Servicios del barrio", [1.25, 13, 0.2]]]);
  const pinta = () => {
    const W = s.ancho(), con = 1 + (b - 1) * r, D = p * con, N = Math.round(800 * D), K = Math.round(N / b), X = (v: number) => (Math.min(v, 5000) / 5000) * W, a1 = 800 * p;
    pon(s, W, 178, txt(0, 14, "Entrevistas para 800 efectivas", { w: 600 }) + txt(W, 14, num(N), { a: "end", w: 600 }) + rec(0, 24, W, 40, C.poblacion, filete) + rec(0, 24, X(800), 40, C.muestra) + rec(X(800), 24, X(a1) - X(800), 40, C.claro) + rec(X(a1), 24, X(N) - X(a1), 40, C.estimacion) + leyenda(0, 88, C.muestra, "800 simples") + leyenda(W / 2, 88, C.claro, "por los pesos") + leyenda(0, 112, C.estimacion, "por las manzanas") + barra(W, 150, K, 1600, "Manzanas que se visitan", num(K), C.estimacion));
    cuenta(c.raiz, `= ${fijo(p, 2)} × (1 + (${dato(m2, b)} − 1) × ${fijo(r, 2)}) = <b>${fijo(D, 2)}</b>`);
    nota.textContent = N > 5000 ? `Harían falta ${num(N)} entrevistas, y la barra no alcanza. Conviene bajar las de cada manzana.` : b === 1 ? "Con una por manzana no hay vecinos. Hay que ir a muchas manzanas." : `${num(N)} entrevistas en ${num(K)} manzanas.`;
  };
  c.dibuja(pinta);
};

/** Siete hospitales: a los que les toca una vez o más, entran seguro. */
export const unidadesSeguras: Figura = (c) => {
  let G = 500, n = 3;
  const s = svg(c.raiz, "Probabilidad de cada hospital después de separar a los que entran seguro"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Camas del más grande", letra: "x_i", min: 60, max: 900, paso: 20, valor: G, alMover: (v) => { G = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Hospitales que se eligen", letra: "n", min: 1, max: 5, paso: 1, valor: n, alMover: (v) => { n = v; pinta(); } });
  casos([m1, m2], [["El ejemplo", [500, 3]], ["Ninguno enorme", [140, 3]], ["Se eligen cinco", [500, 5]]]);
  const pinta = () => {
    const x = [G, 120, 100, 90, 80, 60, 50], X0 = x.reduce((a, b) => a + b, 0), seg = x.map(() => false); let p: number[] = [];
    for (;;) { const k = seg.filter(Boolean).length, r = x.reduce((a, v, i) => a + (seg[i] ? 0 : v), 0); p = x.map((v, i) => (seg[i] ? 1 : ((n - k) * v) / r)); const otra = p.map((v, i) => !seg[i] && v >= 1 - 1e-9); if (!otra.some(Boolean)) break; otra.forEach((o, i) => { if (o) seg[i] = true; }); }
    const W = s.ancho(), q = W / 7, H = 150, y0 = 34, Y = (v: number) => y0 + H * (1 - v), toca = (n * G) / X0, k = seg.filter(Boolean).length;
    pon(s, W, y0 + H + 72, txt(0, 14, "Probabilidad de salir", { w: 600 }) + rec(0, y0, W, H, C.poblacion, filete) + p.map((v, i) => rec(i * q + 5, Y(v), q - 10, H * v, seg[i] ? C.muestra : C.estimacion) + txt(i * q + q / 2, v > 0.85 ? Y(v) + 18 : Y(v) - 6, fijo(v, 2), { a: "middle", t: 13, w: 600, color: v > 0.85 ? C.poblacion : C.tinta }) + txt(i * q + q / 2, y0 + H + 18, x[i], { a: "middle", t: 13 })).join("") + txt(0, y0 + H + 38, "Camas de cada uno", { t: 13 }) + leyenda(0, y0 + H + 64, C.muestra, "entra seguro") + leyenda(W / 2, y0 + H + 64, C.estimacion, "se sortea"));
    cuenta(c.raiz, `= ${dato(m2, n)} × ${dato(m1, G)} / ${X0} = <b>${fijo(toca, 2)}</b>`);
    nota.textContent = k === 0 ? "A nadie le toca una vez entera. Se sortean todos." : `${k === 1 ? "Uno entra" : `${k} entran`} seguro. Los demás se reparten ${n - k === 1 ? "el lugar que queda" : `los ${n - k} que quedan`}.`;
  };
  c.dibuja(pinta);
};

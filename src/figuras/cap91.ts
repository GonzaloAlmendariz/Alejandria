import { azar, num, Phi, suma } from "../comun/numeros";
import { C, casos, circ, dice, elige, el, filete, lin, mando, pol, quebrada, rec, svg, txt, type Figura, type P2 } from "./kit";
import { conNotas } from "./notas";

const BORDE = 'stroke="#fff" stroke-width="1.5"', NEGRO = "#15171b", CORTADA = 'stroke-dasharray="6 6"';
const menos = (v: number, d = 2) => num(Math.abs(v) < 0.5 * 10 ** -d ? 0 : v, d).replace("-", "−");
/** Puntos de una campana, siempre los mismos. */
const campana = (semilla: number, n: number): P2[] => { const r = azar(semilla); return [...Array(n)].map(() => { const a = Math.sqrt(-2 * Math.log(1 - r())), b = 2 * Math.PI * r(); return [a * Math.cos(b), a * Math.sin(b)]; }); };
/** Lleva un punto redondo a una nube con correlación r. */
const inclina = ([a, b]: P2, r: number): P2 => { const s = a * Math.sqrt((1 + r) / 2), t = b * Math.sqrt((1 - r) / 2); return [s + t, s - t]; };
const elipse = (radio: number, r: number): P2[] => [...Array(73)].map((_, i) => inclina([radio * Math.cos((i * Math.PI) / 36), radio * Math.sin((i * Math.PI) / 36)], r));

/** Cada variable aporta de 0 a 1 y se promedian. */
export const mezclaDistancia: Figura = (c) => {
  const D = { ab: [0.5, 0.2, 0, 1], ac: [1, 1, 1, 0], bc: [0.5, 0.8, 1, 1] }, V = ["Edad", "Ingreso", "Zona", "Trabaja"], Q = { ab: "Ana y Beto", ac: "Ana y Carla", bc: "Beto y Carla" };
  let que: keyof typeof D = "ab";
  const s = svg(c.raiz, "Diferencia entre dos personas en cuatro variables"), nota = dice(c.raiz);
  elige(c.raiz, [["ab", Q.ab], ["ac", Q.ac], ["bc", Q.bc]] as const, que, (v) => { que = v; pinta(); }, "Pareja");
  const m = mando(c.raiz, { rotulo: "Peso del ingreso", min: 0, max: 5, paso: 1, valor: 1, alMover: () => pinta() });
  const pinta = () => {
    const p = [1, m.valor(), 1, 1], d = D[que], t = suma(p), g = suma(d.map((v, i) => v * p[i])) / t, W = s.ancho(), H = 250, x0 = 74, l = W - x0 - 46;
    const barra = (y: number, r: string, v: number, h: number, col: string, dec = 2) => txt(0, y + h / 2 + 5, r, { t: 15, w: 600 }) + rec(x0, y, l, h, C.poblacion, filete) + rec(x0 + 1, y + 1, (l - 2) * v, h - 2, col) + txt(W, y + h / 2 + 5, num(v, dec), { a: "end", t: 15, w: 600 });
    const N = conNotas(W, H, V.map((r, i) => barra(6 + i * 42, r, d[i], 28, C.muestra)).join("") + barra(188, "Gower", g, 40, C.estimacion, 3) + txt(x0, 247, "0, iguales", { t: 14 }) + txt(x0 + l, 247, "1, opuestos", { a: "end", t: 14 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = `${Q[que]} están a ${num(g, 3)}.${p[1] === 1 ? " Las cuatro variables pesan igual." : p[1] === 0 ? " El ingreso no cuenta." : ` El ingreso pesa ${p[1]} veces lo que otra.`}`;
  };
  c.dibuja(pinta);
};

/** El árbol de cuatro distritos y una línea que lo corta. */
export const arbolGrupos: Figura = (c) => {
  const U = [0.5, 25 / 6, 100 / 3], ESC = [0.1, 0.3, 1, 2, 3, 5, 8, 12, 20, 30, 36];
  const s = svg(c.raiz, "Árbol que une distritos con 1, 2, 4 y 9 obras"), nota = dice(c.raiz), m = mando(c.raiz, { rotulo: "Altura del corte, en costo", min: 0, max: 10, paso: 1, valor: 7, formato: (v) => num(ESC[v], 1), alMover: () => pinta() });
  casos([m], [["Cuatro grupos", [0]], ["Tres", [3]], ["Dos", [7]], ["Uno", [10]]]);
  const pinta = () => {
    const k = ESC[m.valor()], W = s.ancho(), H = 252, X = (i: number) => 30 + (W - 60) * (i / 3), Y = (v: number) => 206 - Math.sqrt(v / 38) * 184, x01 = (X(0) + X(1)) / 2, x2 = (x01 + X(2)) / 2, x3 = (x2 + X(3)) / 2;
    const une = (a: number, ya: number, b: number, yb: number, v: number) => { const col = v <= k ? C.estimacion : NEGRO, w = v <= k ? 5 : 3; return lin([a, ya], [a, Y(v)], col, w) + lin([b, yb], [b, Y(v)], col, w) + lin([a - w / 2, Y(v)], [b + w / 2, Y(v)], col, w); };
    const n = 4 - U.filter((v) => v <= k).length, y0 = Y(0), G = [[1, 2, 4, 9], [1, 2, 4], [1, 2]];
    const N = conNotas(W, H, une(x2, Y(U[1]), X(3), y0, U[2]) + une(x01, Y(U[0]), X(2), y0, U[1]) + une(X(0), y0, X(1), y0, U[0]) + U.map((v, i) => txt([x01 - 8, x2 - 8, x3][i], Y(v) - 8, num(v, 1), { a: i < 2 ? "end" : "middle", t: 15, w: 600 })).join("") + lin([0, Y(k)], [W, Y(k)], C.real, 3, CORTADA) + [1, 2, 4, 9].map((v, i) => circ(X(i), y0, 16, C.muestra, BORDE) + txt(X(i), y0 + 6, v, { a: "middle", t: 16, w: 700, color: "#fff" })).join("") + txt(0, 247, "obras por distrito", { t: 14 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = n === 4 ? "Antes de unir, cada distrito es su propio grupo." : n === 1 ? "Con el corte arriba de todo queda un solo grupo." : `Quedan ${n === 3 ? "tres" : "dos"} grupos. Los distritos con ${G[n - 1].join(n === 3 ? " y " : ", ").replace(/, (\d)$/, " y $1")} obras van juntos.`;
  };
  c.dibuja(pinta);
};

const TRES = campana(5, 90).map(([a, b], i): P2 => [[0.24, 0.74, 0.5][i % 3] + a * 0.062, [0.28, 0.32, 0.77][i % 3] + b * 0.062]), REGADOS = (() => { const r = azar(21); return [...Array(90)].map((): P2 => [r(), r()]); })();
const dist = (a: P2, b: P2) => Math.hypot(a[0] - b[0], a[1] - b[1]);
/** K medias con varios comienzos, y la silueta promedio. */
const agrupa = (P: P2[], k: number) => {
  const r = azar(3); let mejor: number[] = [], w = Infinity;
  for (let vez = 0; vez < 12; vez++) {
    let M = [...Array(k)].map(() => P[Math.floor(r() * P.length)]), g: number[] = [];
    for (let t = 0; t < 25; t++) { g = P.map((p) => { let j = 0; M.forEach((q, i) => { if (dist(p, q) < dist(p, M[j])) j = i; }); return j; }); M = M.map((q, j) => { const S = P.filter((_, i) => g[i] === j); return S.length ? [suma(S.map((a) => a[0])) / S.length, suma(S.map((a) => a[1])) / S.length] : q; }); }
    const v = suma(P.map((p, i) => dist(p, M[g[i]]) ** 2)); if (v < w) { w = v; mejor = g; }
  }
  const S = P.map((p, i) => { const d = [...Array(k)].map((_, j) => { const o = P.filter((_, q) => q !== i && mejor[q] === j); return o.length ? suma(o.map((q) => dist(p, q))) / o.length : Infinity; }), a = d[mejor[i]], b = Math.min(...d.filter((_, j) => j !== mejor[i])); return a === Infinity ? 0 : (b - a) / Math.max(a, b); });
  return { g: mejor, s: suma(S) / P.length };
};

/** El programa entrega los grupos que se le piden, existan o no. */
export const cuantosGrupos: Figura = (c) => {
  let que: "tres" | "azar" = "tres"; const listo: Record<string, ReturnType<typeof agrupa>> = {};
  const s = svg(c.raiz, "Noventa personas separadas en grupos por k medias"), nota = dice(c.raiz);
  elige(c.raiz, [["tres", "Tres grupos reales"], ["azar", "Puntos al azar"]] as const, que, (v) => { que = v; pinta(); }, "Datos");
  const m = mando(c.raiz, { rotulo: "Grupos pedidos", min: 2, max: 6, paso: 1, valor: 3, alMover: () => pinta() });
  const COL = [C.muestra, C.estimacion, C.poblacion];
  const pinta = () => {
    const k = m.valor(), P = que === "tres" ? TRES : REGADOS, r = (listo[que + k] ??= agrupa(P, k)), W = s.ancho(), H = 290, X = (v: number) => 14 + v * (W - 28), Y = (v: number) => 212 - v * 196;
    const marca = (x: number, y: number, j: number) => (j < 3 ? circ(x, y, 7, COL[j], j === 2 ? filete : BORDE) : rec(x - 6, y - 6, 12, 12, COL[j - 3], j === 5 ? filete : BORDE));
    const l = W - 60;
    const N = conNotas(W, H, rec(1, 1, W - 2, 224, C.poblacion, filete) + P.map((p, i) => marca(X(p[0]), Y(p[1]), r.g[i])).join("") + txt(0, 250, "Silueta promedio", { t: 15, w: 600 }) + rec(1, 260, l, 24, C.poblacion, filete) + rec(2, 261, (l - 2) * r.s, 22, C.estimacion) + txt(W, 278, num(r.s, 2), { a: "end", t: 16, w: 700 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = que === "azar" ? `Aquí no hay ningún grupo, y el programa entregó ${k}.` : k === 3 ? "Con tres grupos cada uno queda junto, y la silueta es la más alta." : k < 3 ? "Se pidieron dos y dos grupos distintos quedaron unidos." : `Se pidieron ${k}: hubo que partir grupos que estaban enteros.`;
  };
  c.dibuja(pinta);
};

/** Dos grupos que comparten gente. */
export const gruposEstables: Figura = (c) => {
  const s = svg(c.raiz, "Personas de un segmento en dos repeticiones"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const mc = mando(g, { rotulo: "Personas en los dos", min: 0, max: 100, paso: 1, valor: 84, alMover: () => pinta() }), mb = mando(g, { rotulo: "Tamaño en la repetición", min: 100, max: 160, paso: 5, valor: 110, alMover: () => pinta() });
  casos([mc, mb], [["Sólido", [96, 100]], ["Borroso", [84, 110]], ["Se deshace", [55, 100]]]);
  const pinta = () => {
    const k = mc.valor(), b = mb.valor(), u = 100 + b - k, J = k / u, W = s.ancho(), H = 226, e = (W - 4) / 260, X = (v: number) => 2 + v * e;
    const N = conNotas(W, H, txt(0, 16, "Primera vez: 100", { t: 15, w: 600 }) + rec(X(0), 24, 100 * e, 44, C.muestra) + txt(W, 154, `Repetición: ${b}`, { a: "end", t: 15, w: 600 }) + rec(X(100 - k), 92, b * e, 44, C.poblacion, filete) + (k ? rec(X(100 - k), 24, k * e, 44, C.estimacion) + rec(X(100 - k), 92, k * e, 44, C.estimacion) + lin([X(100 - k), 68], [X(100 - k), 92], C.estimacion, 3) + lin([X(100), 68], [X(100), 92], C.estimacion, 3) : "") + rec(1, 176, W - 62, 28, C.poblacion, filete) + rec(2, 177, (W - 64) * J, 26, C.estimacion) + txt(W, 196, num(J, 2), { a: "end", t: 17, w: 700 }) + txt(0, 222, "índice de Jaccard, de 0 a 1", { t: 14 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = `${k} en común entre ${u} en total. ${J > 0.85 ? "El segmento reaparece casi entero." : J >= 0.6 ? "Existe algo, con bordes borrosos." : "No conviene informarlo como un segmento."}`;
  };
  c.dibuja(pinta);
};

/** Lo que aparta a cada segmento del total. */
export const describirGrupos: Figura = (c) => {
  const S = { d: { n: "Digitales", t: 40, v: [70, 10, 55] }, m: { n: "Mixtos", t: 35, v: [40, 30, 52] }, v: { n: "De ventanilla", t: 25, v: [20, 64, 57] } }, T = [47, 30.5, 54.5], Q = ["Banca por teléfono", "Zona rural", "Confía en el banco"];
  let que: keyof typeof S = "v";
  const s = svg(c.raiz, "Tres preguntas en un segmento y en el total"), nota = dice(c.raiz);
  elige(c.raiz, [["d", "Digitales"], ["m", "Mixtos"], ["v", "De ventanilla"]] as const, que, (v) => { que = v; pinta(); }, "Segmento");
  const m = mando(c.raiz, { rotulo: "Puntos para llamarlo un rasgo", min: 5, max: 40, paso: 5, valor: 20, alMover: () => pinta() });
  const pinta = () => {
    const d = S[que], W = s.ancho(), H = 236, l = W - 54, X = (p: number) => 2 + ((l - 2) * p) / 100, si = d.v.map((v, i) => Math.abs(v - T[i]) >= m.valor());
    const N = conNotas(W, H, Q.map((q, i) => { const y = 16 + i * 68; return txt(0, y, q, { t: 15, w: 600 }) + rec(1, y + 9, l, 30, C.poblacion, filete) + rec(2, y + 10, X(d.v[i]) - 2, 28, si[i] ? C.estimacion : C.muestra) + lin([X(T[i]), y + 3], [X(T[i]), y + 45], "#fff", 8) + lin([X(T[i]), y + 3], [X(T[i]), y + 45], C.real, 4) + txt(W, y + 30, `${d.v[i]} %`, { a: "end", t: 15, w: 600 }); }).join("") + lin([2, 218], [2, 234], C.real, 4) + txt(10, 231, "total", { t: 14 }) + rec(64, 219, 13, 13, C.estimacion) + txt(82, 231, "rasgo marcado", { t: 14 }), {}), n = si.filter(Boolean).length;
    s.pon(W, N.H, N.s);
    nota.textContent = n ? `${d.n}, ${d.t} % de la gente. Lo que los distingue: ${Q.filter((_, i) => si[i]).join(" y ").toLowerCase()}.` : `${d.n}, ${d.t} % de la gente. Ninguna de estas preguntas los distingue.`;
  };
  c.dibuja(pinta);
};

const NUBE = campana(8, 90);
/** Una persona, la nube y la distancia que respeta su forma. */
export const mahalanobis: Figura = (c) => {
  const s = svg(c.raiz, "Nube de personas y una persona marcada"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const mx = mando(g, { rotulo: "Primera variable", min: -3, max: 3, paso: 0.25, valor: 1.5, formato: (v) => menos(v), alMover: () => pinta() }), my = mando(g, { rotulo: "Segunda variable", min: -3, max: 3, paso: 0.25, valor: -1.5, formato: (v) => menos(v), alMover: () => pinta() }), mr = mando(g, { rotulo: "Correlación", letra: "ρ", min: 0, max: 0.9, paso: 0.1, valor: 0.8, formato: (v) => num(v, 1), alMover: () => pinta() });
  casos([mx, my, mr], [["Rosa", [2, 2, 0.8]], ["Saúl", [1.5, -1.5, 0.8]], ["Sin relación", [1.5, -1.5, 0]]]);
  const pinta = () => {
    const x = mx.valor(), y = my.valor(), r = mr.valor(), D = (x * x - 2 * r * x * y + y * y) / (1 - r * r), W = s.ancho(), H = 330, e = Math.min(W / 7.6, 43), X = (v: number) => W / 2 + v * e, Y = (v: number) => 158 - v * e, P = (p: P2): P2 => [X(p[0]), Y(p[1])], borde = elipse(Math.sqrt(9.21), r).map(P), fuera = D > 9.21;
    const N = conNotas(W, H, pol(borde, C.poblacion, filete) + lin([X(-3.4), Y(0)], [X(3.4), Y(0)], C.tinta, 0.7) + lin([X(0), Y(-3.4)], [X(0), Y(3.4)], C.tinta, 0.7) + NUBE.map((p) => { const q = P(inclina(p, r)); return circ(q[0], q[1], 4.5, C.muestra, BORDE); }).join("") + lin([X(0), Y(0)], [X(x), Y(y)], C.estimacion, 4) + circ(X(x), Y(y), 11, C.estimacion, 'stroke="#fff" stroke-width="3"') + txt(0, 322, "Dentro del borde: 99 de cada 100", { t: 14 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = `Distancia común, ${num(x * x + y * y, 1)}. Mahalanobis, ${num(D, 1)}. ${fuera ? "Queda fuera: es una combinación rara." : "Queda dentro de lo que se espera."}`;
  };
  c.dibuja(pinta);
};

/** El mapa se gira y se da vuelta sin cambiar ninguna distancia. */
export const mapaDistancias: Figura = (c) => {
  const T: [string, number, number][] = [["A", -1, -4 / 3], ["B", 2, -4 / 3], ["C", -1, 8 / 3]]; let cara: "no" | "si" = "no";
  const s = svg(c.raiz, "Tres pueblos y las distancias entre ellos"), nota = dice(c.raiz);
  elige(c.raiz, [["no", "De frente"], ["si", "En espejo"]] as const, cara, (v) => { cara = v; pinta(); }, "Mapa");
  const m = mando(c.raiz, { rotulo: "Giro", min: 0, max: 360, paso: 10, valor: 0, formato: (v) => `${v} grados`, alMover: () => pinta() });
  const pinta = () => {
    const a = (m.valor() * Math.PI) / 180, W = s.ancho(), H = 292, e = 40, P = T.map(([, x, y]): P2 => { const u = cara === "si" ? -x : x; return [W / 2 + e * (u * Math.cos(a) - y * Math.sin(a)), 146 - e * (u * Math.sin(a) + y * Math.cos(a))]; });
    const lado = (i: number, j: number, t: string) => { const o = P[3 - i - j], mx = (P[i][0] + P[j][0]) / 2, my = (P[i][1] + P[j][1]) / 2, dx = P[j][1] - P[i][1], dy = P[i][0] - P[j][0], n = Math.hypot(dx, dy), z = (mx - o[0]) * dx + (my - o[1]) * dy > 0 ? 22 : -22; return lin(P[i], P[j], C.estimacion, 4) + txt(mx + (dx / n) * z, my + (dy / n) * z + 6, t, { a: "middle", t: 17, w: 700 }); };
    const N = conNotas(W, H, lado(0, 1, "3") + lado(0, 2, "4") + lado(1, 2, "5") + P.map((p, i) => circ(p[0], p[1], 16, C.muestra, BORDE) + txt(p[0], p[1] + 6, T[i][0], { a: "middle", t: 16, w: 700, color: "#fff" })).join(""), {});
    s.pon(W, N.H, N.s);
    nota.textContent = m.valor() % 360 === 0 && cara === "no" ? "Las distancias son 3, 4 y 5 kilómetros. Gira el mapa." : `${cara === "si" ? "En espejo" : "Girado"}, las distancias siguen siendo 3, 4 y 5. No hay una posición correcta.`;
  };
  c.dibuja(pinta);
};

/** Los porcentajes de los ejes, antes y después de corregir. */
export const correspondenciasMultiples: Figura = (c) => {
  const L = [0.4, 0.3, 0.22]; let que: "crudo" | "corr" = "crudo";
  const s = svg(c.raiz, "Porcentaje de los tres primeros ejes"), nota = dice(c.raiz);
  elige(c.raiz, [["crudo", "Como sale"], ["corr", "Corregido"]] as const, que, (v) => { que = v; pinta(); }, "Porcentaje");
  const m = mando(c.raiz, { rotulo: "Preguntas, con tres opciones cada una", letra: "K", min: 4, max: 10, paso: 1, valor: 5, alMover: () => pinta() });
  const pinta = () => {
    const K = m.valor(), b = L.map((v) => (v > 1 / K + 1e-9 ? ((K / (K - 1)) * (v - 1 / K)) ** 2 : 0)), p = que === "crudo" ? L.map((v) => (100 * v) / 2) : b.map((v) => (100 * v) / suma(b)), W = s.ancho(), H = 200, x0 = 54, l = W - x0 - 50;
    const N = conNotas(W, H, p.map((v, i) => { const y = 6 + i * 56; return txt(0, y + 27, `Eje ${i + 1}`, { t: 15, w: 600 }) + rec(x0, y, l, 42, C.poblacion, filete) + rec(x0 + 1, y + 1, ((l - 2) * v) / 100, 40, que === "crudo" ? C.muestra : C.estimacion) + txt(W, y + 27, `${num(v, 0)} %`, { a: "end", t: 16, w: 600 }); }).join("") + txt(x0, 194, "0 %", { t: 14 }) + txt(x0 + l, 194, "100 %", { a: "end", t: 14 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = que === "crudo" ? "Parece poco: el total incluye dimensiones que crea la forma de la tabla." : `Con ${K} preguntas, solo cuenta lo que pasa de ${num(1 / K, 2)}. El primer eje es el ${num(p[0], 0)} %.`;
  };
  c.dibuja(pinta);
};

/** Un esquema dibujado a mano de lo que se pierde en un mapa de vecinos. */
export const mapaEnganoso: Figura = (c) => {
  let que: "datos" | "mapa" = "datos"; const P = campana(14, 75);
  const D = { datos: [[0.16, 0.7, 0.03], [0.34, 0.32, 0.1], [0.88, 0.62, 0.035]], mapa: [[0.22, 0.28, 0.066], [0.5, 0.74, 0.066], [0.78, 0.28, 0.066]] };
  const s = svg(c.raiz, "Tres grupos en los datos y en un mapa de vecinos, esquema"), nota = dice(c.raiz);
  elige(c.raiz, [["datos", "En los datos"], ["mapa", "En el mapa"]] as const, que, (v) => { que = v; pinta(); }, "Vista");
  const pinta = () => {
    const W = s.ancho(), H = 278, G = D[que], e = Math.min(W, 460), X = (v: number) => W / 2 + (v - 0.5) * (W - 20), Y = (v: number) => 20 + v * 204;
    const N = conNotas(W, H, rec(1, 1, W - 2, 244, C.poblacion, filete) + P.map(([a, b], i) => { const g = G[i % 3], x = X(g[0]) + a * g[2] * e, y = Y(g[1]) + b * g[2] * e * 0.8; return circ(Math.max(8, Math.min(W - 8, x)), Math.max(8, Math.min(238, y)), 5.5, i % 3 === 0 ? C.muestra : i % 3 === 1 ? C.estimacion : C.poblacion, i % 3 === 2 ? filete : BORDE); }).join("") + txt(0, 268, "Esquema hecho a mano, no sale de un programa", { t: 14 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = que === "datos" ? "El grupo negro está cerca del azul y lejos del blanco. El azul es el más disperso." : "Cada persona conserva a sus vecinos. Los tamaños y las distancias entre grupos se perdieron.";
  };
  c.dibuja(pinta);
};

const UNO = campana(31, 45), OTRO = campana(32, 45);
/** La recta que mejor separa a dos grupos. */
export const discriminante: Figura = (c) => {
  const s = svg(c.raiz, "Hogares con y sin deuda, y la recta que los separa"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const mr = mando(g, { rotulo: "Correlación", letra: "ρ", min: 0, max: 0.9, paso: 0.1, valor: 0.6, formato: (v) => num(v, 1), alMover: () => pinta() }), md = mando(g, { rotulo: "Diferencia en gasto", min: 0.5, max: 3, paso: 0.25, valor: 1, formato: (v) => num(v, 2), alMover: () => pinta() }), me = mando(g, { rotulo: "Diferencia en tamaño", min: 0, max: 2, paso: 0.25, valor: 0, formato: (v) => num(v, 2), alMover: () => pinta() });
  casos([mr, md, me], [["El ejemplo", [0.6, 1, 0]], ["Sin relación", [0, 1, 0]], ["Muy relacionadas", [0.9, 1, 0]]]);
  const pinta = () => {
    const r = mr.valor(), a = md.valor(), b = me.valor(), u = (a - r * b) / (1 - r * r), v = (b - r * a) / (1 - r * r), D = Math.sqrt(u * a + v * b), W = s.ancho(), H = 318, e = Math.min(W / 8.6, 40), X = (x: number) => W / 2 + (x - a / 2) * e, Y = (y: number) => 146 - (y - b / 2) * e;
    // El cruce de la recta con el recuadro, desde el punto medio entre los dos promedios.
    const n = Math.hypot(u, v), t: P2 = [-v / n, u / n], q = Math.min(Math.abs(t[0]) > 1e-9 ? (W / 2 - 4) / e / Math.abs(t[0]) : 1e9, Math.abs(t[1]) > 1e-9 ? 140 / e / Math.abs(t[1]) : 1e9), L = [-q, q].map((k): P2 => [X(a / 2 + k * t[0]), Y(b / 2 + k * t[1])]);
    const nube = (P: P2[], dx: number, dy: number, col: string, x: string) => P.map((p) => { const [i, j] = inclina(p, r); return circ(X(i + dx), Y(j + dy), 5.5, col, x); }).join("");
    const N = conNotas(W, H, rec(1, 1, W - 2, 290, C.poblacion, filete) + nube(UNO, 0, 0, C.poblacion, filete) + nube(OTRO, a, b, C.muestra, BORDE) + lin(L[0], L[1], "#fff", 9) + lin(L[0], L[1], C.estimacion, 5) + circ(8, 307, 6, C.poblacion, filete) + txt(20, 312, "sin deuda", { t: 14 }) + circ(106, 307, 6, C.muestra) + txt(118, 312, "con deuda", { t: 14 }) + txt(W, 312, "gasto, hacia la derecha", { a: "end", t: 14 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = `La recta se equivoca en ${num(100 * Phi(-D / 2), 1)} % de los hogares. Con el gasto solo, en ${num(100 * Phi(-a / 2), 1)} %.`;
  };
  c.dibuja(pinta);
};

/** Los factores de la encuesta contra los de datos al azar. Cortes de 3000 bases por tamaño (R, semilla 3). */
export const cuantosFactores: Figura = (c) => {
  const E = [2.6, 1.1, 0.8, 0.6, 0.5, 0.4], NS = [50, 100, 200, 500, 1000], A = [[1.71, 1.38, 1.16, 1, 0.86, 0.7], [1.49, 1.27, 1.12, 1, 0.9, 0.79], [1.34, 1.19, 1.09, 1, 0.93, 0.85], [1.21, 1.12, 1.06, 1, 0.96, 0.9], [1.15, 1.08, 1.04, 1, 0.97, 0.93]];
  const s = svg(c.raiz, "Seis valores propios de una encuesta y de datos al azar"), nota = dice(c.raiz), m = mando(c.raiz, { rotulo: "Personas en la encuesta", min: 0, max: 4, paso: 1, valor: 2, formato: (v) => String(NS[v]), alMover: () => pinta() });
  const pinta = () => {
    const a = A[m.valor()], W = s.ancho(), H = 268, X = (i: number) => 34 + (W - 48) * ((i + 0.3) / 5.6), Y = (v: number) => 206 - (v / 2.8) * 190, f = E.findIndex((v, i) => v <= a[i]);
    const N = conNotas(W, H, rec(30, 10, W - 30, 200, C.poblacion) + [0, 1, 2].map((v) => txt(22, Y(v) + 5, v, { a: "end", t: 14 }) + (v ? lin([30, Y(v)], [W, Y(v)], C.tinta, v === 1 ? 1.6 : 0.6) : "")).join("") + quebrada(a.map((v, i): P2 => [X(i), Y(v)]), C.estimacion, 4) + quebrada(E.map((v, i): P2 => [X(i), Y(v)]), NEGRO, 3) + E.map((v, i) => circ(X(i), Y(v), 8, i < f ? C.muestra : C.poblacion, i < f ? BORDE : filete)).join("") + E.map((_, i) => txt(X(i), 230, i + 1, { a: "middle", t: 14 })).join("") + circ(8, 256, 7, C.muestra) + txt(20, 261, "encuesta", { t: 14 }) + lin([98, 256], [120, 256], C.estimacion, 4) + txt(126, 261, "al azar, corte de 95 %", { t: 14 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = `Con ${NS[m.valor()]} personas ${f === 1 ? "pasa un factor" : "pasan dos factores"}. La regla de los mayores que 1 siempre deja dos.`;
  };
  c.dibuja(pinta);
};

/** Los puntos quietos y los ejes que giran. */
export const girarFactores: Figura = (c) => {
  const k = Math.SQRT1_2, T: [string, number, number][] = [["Alcalde", 0.8, 0.1], ["Policía", 0.7, 0], ["Vecinos", 0.1, 0.8], ["Barrio", 0, 0.7]], P = T.map(([, a, b]): P2 => [k * (a - b), k * (a + b)]);
  const s = svg(c.raiz, "Cuatro preguntas y dos ejes que giran"), nota = dice(c.raiz), m = mando(c.raiz, { rotulo: "Giro de los ejes", letra: "θ", min: 0, max: 90, paso: 5, valor: 0, formato: (v) => `${v} grados`, alMover: () => pinta() });
  casos([m], [["Sin girar", [0]], ["Estructura simple", [45]], ["Un cuarto de vuelta", [90]]]);
  const pinta = () => {
    const a = (m.valor() * Math.PI) / 180, co = Math.cos(a), se = Math.sin(a), W = s.ancho(), H = 398, R = 100, cx = W / 2, cy = 142, e = 128, L = P.map(([x, y]) => [co * x + se * y, -se * x + co * y]), eje = (dx: number, dy: number, col: string) => lin([cx - dx * R, cy + dy * R], [cx + dx * R, cy - dy * R], col, 4), xs = [W * 0.3, W * 0.62, W];
    const N = conNotas(W, H, eje(co, se, C.estimacion) + eje(-se, co, NEGRO) + P.map((p, i) => circ(cx + p[0] * e, cy - p[1] * e, 9, C.escena, filete) + txt(cx + p[0] * e + (p[0] > 0 ? 15 : -15), cy - p[1] * e + (i % 2 ? 14 : -4), T[i][0], { a: p[0] > 0 ? "start" : "end", t: 14, w: 600, halo: "var(--escena)" })).join("") + txt(xs[1], 262, "Factor 1", { a: "end", t: 14, w: 700, color: C.estimacion }) + txt(xs[2], 262, "Factor 2", { a: "end", t: 14, w: 700 }) + L.map(([x, y], i) => { const yy = 290 + i * 28; return lin([0, yy - 19], [W, yy - 19], C.tinta, 0.7) + txt(0, yy, T[i][0], { t: 15 }) + txt(xs[1], yy, menos(x), { a: "end", t: 15, w: Math.abs(x) > 0.4 ? 700 : 400 }) + txt(xs[2], yy, menos(y), { a: "end", t: 15, w: Math.abs(y) > 0.4 ? 700 : 400 }); }).join(""), {}), limpio = Math.abs(m.valor() - 45) < 8;
    s.pon(W, N.H, N.s);
    nota.textContent = limpio ? "Cada pregunta carga en un solo factor: Estado en uno, vecinos en el otro." : "Los puntos no se mueven. Con estos ejes, las preguntas cargan en los dos factores.";
  };
  c.dibuja(pinta);
};

const OPINION = campana(17, 120);
/** Al cortar dos opiniones en sí y no, la correlación baja. */
export const policorica: Figura = (c) => {
  const s = svg(c.raiz, "Opiniones de dos preguntas, cortadas en sí y no"), nota = dice(c.raiz), m = mando(c.raiz, { rotulo: "Correlación entre las opiniones", letra: "ρ", min: 0, max: 0.95, paso: 0.05, valor: 0.5, formato: (v) => num(v, 2), alMover: () => pinta() });
  const pinta = () => {
    const r = m.valor(), p = 0.25 + Math.asin(r) / (2 * Math.PI), f = 4 * p - 1, W = s.ancho(), H = 366, L = Math.min(W, 250), x0 = (W - L) / 2, X = (v: number) => x0 + L / 2 + Math.max(-3.1, Math.min(3.1, v)) * (L / 6.5), Y = (v: number) => 126 - Math.max(-3.1, Math.min(3.1, v)) * (246 / 6.5), l = W - 58;
    const casilla = (x: number, y: number, v: number, a: "start" | "end") => rec(a === "start" ? x : x - 50, y - 18, 50, 25, C.escena) + txt(a === "start" ? x + 25 : x - 25, y, `${num(100 * v, 0)} %`, { a: "middle", t: 16, w: 700, color: "#15171b" });
    const barra = (y: number, t: string, v: number, col: string) => txt(0, y, t, { t: 15, w: 600 }) + rec(1, y + 8, l, 22, C.poblacion, filete) + rec(2, y + 9, (l - 2) * v, 20, col) + txt(W, y + 25, num(v, 2), { a: "end", t: 16, w: 700 });
    const N = conNotas(W, H, rec(x0 + 1, 3, L - 2, 246, C.poblacion, filete) + OPINION.map((q) => { const [i, j] = inclina(q, r); return circ(X(i), Y(j), 4, C.muestra, BORDE); }).join("") + lin([x0, 126], [x0 + L, 126], NEGRO, 3) + lin([x0 + L / 2, 3], [x0 + L / 2, 249], NEGRO, 3) + casilla(x0 + L - 3, 23, p, "end") + casilla(x0 + 3, 23, 0.5 - p, "start") + casilla(x0 + L - 3, 240, 0.5 - p, "end") + casilla(x0 + 3, 240, p, "start") + barra(276, "Entre las opiniones", r, C.real) + barra(332, "Entre las respuestas de sí o no", f, C.muestra), {});
    s.pon(W, N.H, N.s);
    nota.textContent = r < 0.01 ? "Sin relación, cada casilla tiene la cuarta parte." : `Dicen sí a las dos ${num(100 * p, 0)} de cada 100. La correlación que se ve es ${num(f, 2)}, menor que ${num(r, 2)}.`;
  };
  c.dibuja(pinta);
};

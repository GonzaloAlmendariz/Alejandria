import { azar, fijo, media, num } from "../comun/numeros";
import { C, casos, circ, dice, el, lin, mando, quebrada, rec, svg, txt, type Figura, type P2 } from "./kit";
import { conNotas } from "./notas";

const BORDE = 'stroke="#fff" stroke-width="1.5"', CORTADA = 'stroke-dasharray="6 6"', serie = (n: number) => [...Array(n)].map((_, i) => i);
const ordena = (x: number[]) => [...x].sort((a, b) => a - b), mediana = (x: number[]) => { const o = ordena(x), n = o.length; return (o[Math.floor((n - 1) / 2)] + o[Math.floor(n / 2)]) / 2; };

/** Diez gastos, y algunos que se digitaron mal. */
export const quiebreEstimador: Figura = (c) => {
  const s = svg(c.raiz, "Media, media recortada y mediana con datos malos"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz), m = mando(g, { rotulo: "Datos mal digitados", min: 0, max: 5, paso: 1, valor: 1, alMover: () => pinta() }), v = mando(g, { rotulo: "Valor que se anotó", min: 80, max: 405, paso: 5, valor: 405, alMover: () => pinta() });
  casos([m, v], [["Sin errores", [0, 405]], ["Un error", [1, 405]], ["Tres errores", [3, 405]], ["La mitad", [5, 405]]]);
  const buenos = [40, 40.5, 45, 50, 52, 55, 58, 60, 65, 70], orden = [1, 9, 8, 7, 6, 5, 4, 3, 2, 0], medidas: [string, (x: number[]) => number][] = [["Media", media], ["Recortada, 20 %", (x) => media(ordena(x).slice(2, 8))], ["Mediana", mediana]];
  const pinta = () => {
    const M = m.valor(), V = v.valor(), y = buenos.map((t, i) => (orden.indexOf(i) < M ? V : t)), W = s.ancho(), H = 300, X = (t: number) => 12 + (t / 420) * (W - 24), junto = new Map<number, number>();
    const puntos = y.map((t) => { const k = Math.round(X(t) / 9), a = junto.get(k) ?? 0; junto.set(k, a + 1); return circ(X(t), 74 - a * 13, 6, C.muestra, BORDE); }).join("");
    const N = conNotas(W, H, rec(0, 8, W, 74, C.poblacion) + puntos + medidas.map(([r, f], i) => { const Y = 124 + i * 48; return txt(0, Y - 15, r, { t: 14, w: 600 }) + lin([X(0), Y], [X(420), Y], C.muestra, 1) + circ(X(f(buenos)), Y, 8, "#fff", `stroke="${C.muestra}" stroke-width="2"`) + circ(X(f(y)), Y, 6, C.estimacion, BORDE); }).join("") + [0, 100, 200, 300, 400].map((t) => txt(X(t), 250, t, { a: "middle", t: 14 })).join("") + txt(0, 272, "negro: los diez datos, en soles", { t: 14 }) + txt(0, 294, "aro: sin errores; azul: con ellos", { t: 14 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = M === 0 ? "Sin errores, las tres medidas casi coinciden." : `Con ${M === 1 ? "un dato malo" : `${M} datos malos`}, la media pasa de ${fijo(media(buenos), 1)} a ${fijo(media(y), 1)}, la recortada llega a ${fijo(medidas[1][1](y), 1)} y la mediana, a ${fijo(mediana(y), 1)}.`;
  };
  c.dibuja(pinta);
};

/** Cuántos datos caen por debajo de la mediana, y cuándo falla el intervalo. */
export const intervaloMediana: Figura = (c) => {
  const s = svg(c.raiz, "Cantidad de datos por debajo de la mediana"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz), n = mando(g, { rotulo: "Datos en la muestra", min: 5, max: 40, paso: 1, valor: 10, alMover: () => pinta() }), q = mando(g, { rotulo: "Lugar del límite de abajo", min: 1, max: 15, paso: 1, valor: 2, alMover: () => pinta() });
  casos([n, q], [["El ejemplo", [10, 2]], ["Más angosto", [10, 3]], ["Seis datos", [6, 1]], ["Cuarenta datos", [40, 14]]]);
  const pinta = () => {
    const M = n.valor(), tope = Math.floor((M + 1) / 2), J = Math.min(q.valor(), tope), p = serie(M + 1).map(() => 0);
    p[0] = 0.5 ** M; for (let k = 1; k <= M; k++) p[k] = (p[k - 1] * (M - k + 1)) / k;
    const falla = p.reduce((t, x, k) => t + (k < J || k > M - J ? x : 0), 0), alto = Math.max(...p), W = s.ancho(), H = 258, an = W / (M + 1), sep = an > 14 ? 3 : 1;
    const N = conNotas(W, H, rec(0, 8, W, 180, C.poblacion) + p.map((x, k) => rec(k * an + sep / 2, 188 - (x / alto) * 165, an - sep, (x / alto) * 165, k < J || k > M - J ? C.muestra : C.estimacion)).join("") + serie(M + 1).filter((k) => k % (M > 20 ? 5 : M > 10 ? 2 : 1) === 0).map((k) => txt(an < 18 && k === M ? W : an < 18 && k === 0 ? 0 : (k + 0.5) * an, 207, k, { a: an < 18 && k === M ? "end" : an < 18 && k === 0 ? "start" : "middle", t: 14 })).join("") + txt(0, 230, "datos que caen por debajo de la mediana", { t: 14 }) + txt(0, 252, "azul: el intervalo acierta; negro: falla", { t: 14 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = `Del dato ${J} al ${M + 1 - J}, el intervalo acierta ${num(100 * (1 - falla), 1)}\u00a0% de las veces.${q.valor() > tope ? ` Con ${M} datos no se puede pasar del lugar ${tope}.` : 1 - falla < 0.95 ? " No llega a 95." : ""}`;
  };
  c.dibuja(pinta);
};

/** Las mismas edades con otra ventana. */
export const densidadSuave: Figura = (c) => {
  const s = svg(c.raiz, "Curva de densidad de doscientas edades"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz), h = mando(g, { rotulo: "Medio ancho de la ventana", letra: "h", min: 1, max: 25, paso: 1, valor: 5, formato: (t) => `${t} ${t === 1 ? "año" : "años"}`, alMover: () => pinta() }), x = mando(g, { rotulo: "Edad donde se mira", letra: "x", min: 0, max: 60, paso: 1, valor: 20, alMover: () => pinta() });
  casos([h, x], [["Angosta", [1, 20]], ["Intermedia", [5, 20]], ["Ancha", [20, 20]]]);
  const a = azar(2071), normal = () => Math.sqrt(-2 * Math.log(1 - a())) * Math.cos(2 * Math.PI * a()), E = [...serie(90).map(() => Math.max(0.2, 7 + 3 * normal())), ...serie(110).map(() => 36 + 7 * normal())], cerca = (t: number, k: number) => E.filter((e) => Math.abs(e - t) < k).length;
  const pinta = () => {
    const K = h.valor(), T = x.valor(), W = s.ancho(), H = 262, X = (t: number) => (t / 60) * W, Y = (f: number) => 170 - Math.min(f / 0.075, 1) * 150, t = serie(241).map((i) => i / 4), y = t.map((e) => cerca(e, K) / (2 * K * 200)), i0 = Math.max(0, T - K), i1 = Math.min(60, T + K);
    const N = conNotas(W, H, rec(0, 8, W, 182, C.poblacion) + rec(X(i0), 8, X(i1) - X(i0), 182, C.claro) + quebrada(t.map((e, i) => [X(e), Y(y[i])] as P2), C.estimacion, 3) + E.filter((e) => e <= 60).map((e) => lin([X(e), 176], [X(e), 189], C.muestra, 1.5)).join("") + lin([X(T), Y(cerca(T, K) / (400 * K))], [X(T), 170], C.muestra, 2, CORTADA) + circ(X(T), Y(cerca(T, K) / (400 * K)), 6, C.estimacion, BORDE) + [0, 10, 20, 30, 40, 50, 60].map((e) => txt(X(e), 209, e, { a: e === 0 ? "start" : e === 60 ? "end" : "middle", t: 14 })).join("") + txt(0, 233, "edad; cada raya negra es un paciente", { t: 14 }) + txt(0, 255, "celeste: la ventana; azul: la curva", { t: 14 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = `Entre ${Math.max(0, T - K)} y ${T + K} años hay ${cerca(T, K)} de 200 pacientes. La altura en ${T} es ${fijo(cerca(T, K) / (400 * K), 4)}.${T === 20 && K >= 15 ? " La ventana alcanza a los dos grupos y dibuja gente donde casi no hay." : ""}`;
  };
  c.dibuja(pinta);
};

/** El peso de un dato según su distancia. */
export const pesoHuber: Figura = (c) => {
  const s = svg(c.raiz, "Peso de cada dato según su distancia"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz), v = mando(g, { rotulo: "Último dato", min: 70, max: 405, paso: 5, valor: 405, alMover: () => pinta() }), l = mando(g, { rotulo: "Distancia aceptada", letra: "c", min: 0.5, max: 5, paso: 0.005, valor: 1.345, formato: (t) => num(t, 3), alMover: () => pinta() });
  casos([v, l], [["El ejemplo", [405, 1.345]], ["Límite chico", [405, 0.5]], ["Sin error", [75, 1.345]]]);
  const base = [40, 45, 50, 52, 55, 58, 60, 65, 70];
  const pinta = () => {
    const V = v.valor(), y = [...base, V], md = mediana(y), k = l.valor() * 1.4826 * mediana(y.map((t) => Math.abs(t - md))), peso = (t: number, u: number) => Math.min(1, k / Math.max(1e-9, Math.abs(t - u)));
    let u = md; for (let i = 0; i < 300; i++) { const p = y.map((t) => peso(t, u)); u = y.reduce((a, t, j) => a + t * p[j], 0) / p.reduce((a, b) => a + b, 0); }
    const W = s.ancho(), H = 262, x0 = 40, X = (t: number) => x0 + 10 + (t / 420) * (W - x0 - 22), Y = (p: number) => 186 - p * 160;
    const N = conNotas(W, H, rec(x0, 8, W - x0, 178, C.poblacion) + quebrada(serie(211).map((i) => [X(2 * i), Y(peso(2 * i, u))] as P2), C.estimacion, 3) + y.map((t) => lin([X(t), Y(0)], [X(t), Y(peso(t, u))], C.muestra, 1) + circ(X(t), Y(peso(t, u)), 5, C.muestra, BORDE)).join("") + [0, 0.5, 1].map((p) => txt(x0 - 6, Y(p) + 5, num(p, 1), { a: "end", t: 14 })).join("") + [0, 100, 200, 300, 400].map((t) => txt(X(t), 207, t, { a: "middle", t: 14 })).join("") + txt(0, 232, "gasto en soles; a la izquierda, el peso", { t: 14 }) + txt(0, 254, "negro: hogares; azul: peso según distancia", { t: 14 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = `El último dato pesa ${num(peso(V, u), 2)}. El centro queda en ${fijo(u, 1)} y la media común, en ${fijo(media(y), 1)}.`;
  };
  c.dibuja(pinta);
};

/** Una recta que vota entre parejas y otra que se deja llevar. */
export const rectaMedianas: Figura = (c) => {
  const s = svg(c.raiz, "Dos rectas para siete semanas"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz), v = mando(g, { rotulo: "Visitas en la semana 7", min: 0, max: 60, paso: 1, valor: 60, alMover: () => pinta() });
  casos([v], [["Registro duplicado", [60]], ["Sin error", [24]], ["Registro perdido", [0]]]);
  const xs = [1, 2, 3, 4, 5, 6, 7];
  const pinta = () => {
    const y = [12, 14, 15, 18, 19, 22, v.valor()], p = xs.flatMap((a, i) => xs.slice(i + 1).map((b, j) => (y[i + 1 + j] - y[i]) / (b - a))), b = mediana(p), a = mediana(y.map((t, i) => t - b * xs[i])), my = media(y), bm = xs.reduce((t, x, i) => t + (x - 4) * (y[i] - my), 0) / 28, am = my - 4 * bm;
    const W = s.ancho(), H = 262, x0 = 34, X = (t: number) => x0 + ((t - 0.5) / 7) * (W - x0), Y = (t: number) => 186 - (t / 64) * 172, recta = (A: number, B: number, col: string, gr: number, ex = "") => lin([X(1), Y(A + B)], [X(7), Y(A + 7 * B)], col, gr, ex);
    const N = conNotas(W, H, rec(x0, 8, W - x0, 178, C.poblacion) + recta(am, bm, C.muestra, 2, CORTADA) + recta(a, b, C.estimacion, 4) + xs.map((x, i) => circ(X(x), Y(y[i]), 7, C.muestra, BORDE)).join("") + [0, 20, 40, 60].map((t) => txt(x0 - 6, Y(t) + 5, t, { a: "end", t: 14 })).join("") + xs.map((x) => txt(X(x), 207, x, { a: "middle", t: 14 })).join("") + txt(0, 232, "semana; a la izquierda, las visitas", { t: 14 }) + txt(0, 254, "azul: Theil-Sen; cortada: la recta común", { t: 14 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = `Theil-Sen dice ${fijo(b, 2)} visitas más por semana. La recta común dice ${fijo(bm, 2)}.`;
  };
  c.dibuja(pinta);
};

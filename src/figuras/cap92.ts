import { azar, num, Phi, suma } from "../comun/numeros";
import { C, casos, circ, dice, elige, el, filete, lin, mando, pol, quebrada, rec, svg, txt, type Figura, type P2 } from "./kit";
import { conNotas } from "./notas";

const BORDE = 'stroke="#fff" stroke-width="1.5"', NEGRO = "#15171b", CORTADA = 'stroke-dasharray="6 6"', FINO = 'stroke="#15171b" stroke-width="1.5"';
const serie = (n: number) => [...Array(n)].map((_, i) => i);
const fact = (k: number): number => (k < 2 ? 1 : k * fact(k - 1));

/** Lo que queda lejos con tres formas, y el máximo que promete Chebyshev. */
export const chebyshev: Figura = (c) => {
  let que: "campana" | "inclinada" | "peor" = "campana";
  const s = svg(c.raiz, "Parte de la gente que queda lejos del promedio"), nota = dice(c.raiz);
  elige(c.raiz, [["campana", "Campana"], ["inclinada", "Inclinada"], ["peor", "La peor forma"]] as const, que, (v) => { que = v; pinta(); }, "Forma");
  const m = mando(c.raiz, { rotulo: "Desviaciones", letra: "k", min: 1, max: 3, paso: 0.25, valor: 2, formato: (v) => num(v, 2), alMover: () => pinta() });
  const pinta = () => {
    const k = m.valor(), W = s.ancho(), H = 262, X = (z: number) => W / 2 + (z / 4) * (W / 2 - 6), Y = (d: number) => 158 - d * 140, D = (z: number) => (que === "campana" ? Math.exp((-z * z) / 2) : z < -1 ? 0 : Math.exp(-(z + 1))), t = 1 / (2 * k * k);
    const lejos = que === "campana" ? 2 * Phi(-k) : que === "inclinada" ? Math.exp(-(1 + k)) : 2 * t;
    const area = (a: number, b: number, col: string) => pol([[X(a), Y(0)], ...serie(41).map((i): P2 => { const z = a + ((b - a) * i) / 40; return [X(z), Y(D(z))]; }), [X(b), Y(0)]], col, FINO);
    const forma = que === "peor" ? rec(X(0) - 15, Y(1 - 2 * t), 30, 140 * (1 - 2 * t), C.poblacion, filete) + [-k, k].map((z) => rec(X(z) - 15, Y(t), 30, 140 * t, C.estimacion)).join("") : area(que === "campana" ? -k : -1, k, C.poblacion) + area(k, 4, C.estimacion) + (que === "campana" ? area(-4, -k, C.estimacion) : "");
    const l = W - 66, barra = (y: number, r: string, v: number, col: string) => txt(0, y + 16, r, { t: 14, w: 600 }) + rec(74, y, l - 74, 22, C.poblacion, filete) + rec(75, y + 1, (l - 76) * v, 20, col) + txt(W, y + 17, `${num(100 * v, 1)} %`, { a: "end", t: 15, w: 600 });
    const N = conNotas(W, H, forma + lin([0, Y(0)], [W, Y(0)]) + txt(X(0), 178, "promedio", { a: "middle", t: 14 }) + barra(196, "Lejos", lejos, C.estimacion) + barra(230, "Máximo", 1 / (k * k), C.real), {});
    s.pon(W, N.H, N.s);
    nota.textContent = que === "peor" ? "Esta forma llega justo al máximo: por eso no se puede prometer menos." : `Queda lejos el ${num(100 * lejos, 1)} %. La garantía solo decía que no pasa de ${num(100 / (k * k), 1)} %.`;
  };
  c.dibuja(pinta);
};

/** Una moneda que empieza con diez caras seguidas. */
export const grandesNumeros: Figura = (c) => {
  const NS = [10, 20, 50, 100, 200, 500, 1000, 2000, 5000, 10000]; let que: "pct" | "cant" = "pct";
  const s = svg(c.raiz, "Caras de una moneda que empezó con una racha"), nota = dice(c.raiz), r = azar(6), A = [0]; for (let i = 1; i <= 10000; i++) A.push(A[i - 1] + (i <= 10 || r() < 0.5 ? 1 : 0));
  elige(c.raiz, [["pct", "Porcentaje"], ["cant", "Caras de más"]] as const, que, (v) => { que = v; pinta(); }, "Qué se mira");
  const m = mando(c.raiz, { rotulo: "Lanzamientos", letra: "n", min: 0, max: 9, paso: 1, valor: 6, formato: (v) => num(NS[v], 0), alMover: () => pinta() });
  const pinta = () => {
    const n = NS[m.valor()], W = s.ancho(), H = 248, x0 = 46, X = (i: number) => x0 + 4 + ((W - x0 - 12) * Math.log(i / 10)) / Math.log(1000), pct = (i: number) => (100 * A[i]) / i, mas = (i: number) => A[i] - i / 2, Y = que === "pct" ? (v: number) => 200 - ((v - 30) / 70) * 184 : (v: number) => 108 - (v / 100) * 90;
    const I = serie(121).map((i) => Math.round(10 * 1000 ** (i / 120))).filter((i) => i <= n), v = que === "pct" ? pct : mas, marcas = que === "pct" ? [50, 75, 100] : [-100, 0, 100];
    const N = conNotas(W, H, rec(x0, 8, W - x0, 198, C.poblacion) + marcas.map((k) => txt(x0 - 6, Y(k) + 5, que === "pct" ? `${k} %` : String(k).replace("-", "−"), { a: "end", t: 14 }) + (k === (que === "pct" ? 50 : 0) ? "" : lin([x0, Y(k)], [W, Y(k)], C.tinta, 0.6))).join("") + lin([x0, Y(que === "pct" ? 50 : 0)], [W, Y(que === "pct" ? 50 : 0)], C.real, 3) + quebrada(I.map((i): P2 => [X(i), Y(v(i))]), NEGRO, 3) + circ(X(n), Y(v(n)), 8, C.estimacion, BORDE) + [10, 100, 1000, 10000].map((i) => txt(X(i), 226, num(i, 0), { a: i === 10 ? "start" : i === 10000 ? "end" : "middle", t: 14 })).join("") + txt(W, 245, "lanzamientos", { a: "end", t: 14 }), {}), d = mas(n);
    s.pon(W, N.H, N.s);
    nota.textContent = que === "pct" ? `Va ${num(pct(n), 1)} % de caras. La racha del comienzo pesa cada vez menos.` : `Hay ${num(Math.abs(d), 0)} caras de ${d >= 0 ? "más" : "menos"}. La cantidad no vuelve a cero por su cuenta.`;
  };
  c.dibuja(pinta);
};

/** Promediar los cálculos o calcular con el promedio. */
export const jensen: Figura = (c) => {
  let que: "taza" | "recta" | "gorra" = "taza"; const F = { taza: (x: number) => 120 / x, recta: (x: number) => 45 - 3 * x, gorra: (x: number) => 14 * Math.sqrt(x) };
  const s = svg(c.raiz, "Una curva, dos casos y su promedio"), nota = dice(c.raiz);
  elige(c.raiz, [["taza", "Taza"], ["recta", "Recta"], ["gorra", "Gorra"]] as const, que, (v) => { que = v; pinta(); }, "Forma de la función");
  const m = mando(c.raiz, { rotulo: "Distancia de cada caso al promedio", min: 0, max: 6, paso: 0.5, valor: 4, formato: (v) => num(v, 1), alMover: () => pinta() });
  const pinta = () => {
    const d = m.valor(), f = F[que], a = 8 - d, b = 8 + d, p = (f(a) + f(b)) / 2, W = s.ancho(), H = 276, X = (x: number) => 4 + (x / 16) * (W - 8), Y = (y: number) => 214 - (y / 62) * 200;
    const N = conNotas(W, H, rec(1, 8, W - 2, 207, C.poblacion, filete) + quebrada(serie(71).map((i): P2 => { const x = 1.95 + (i * 14) / 70; return [X(x), Y(Math.min(62, f(x)))]; }), NEGRO, 4) + lin([X(a), Y(f(a))], [X(b), Y(f(b))], C.estimacion, 3) + lin([X(8), Y(p)], [X(8), Y(0)], C.tinta, 1.5, CORTADA) + [a, b].map((x) => circ(X(x), Y(f(x)), 8, C.muestra, BORDE)).join("") + circ(X(8), Y(f(8)), 9, C.poblacion, 'stroke="#15171b" stroke-width="3"') + circ(X(8), Y(p), 9, C.estimacion, BORDE) + txt(X(8), 234, "promedio", { a: "middle", t: 14 }) + circ(9, 258, 7, C.estimacion) + txt(22, 263, "promediar los cálculos", { t: 14 }) + circ(191, 258, 6, C.poblacion, 'stroke="#15171b" stroke-width="3"') + txt(203, 263, "usar el promedio", { t: 14 }), {}), e = p - f(8);
    s.pon(W, N.H, N.s);
    nota.textContent = Math.abs(e) < 0.05 ? (d === 0 ? "Si los casos son iguales, no hay diferencia." : "Con una recta las dos cuentas coinciden.") : `Promediar los cálculos da ${num(p, 1)}. Usar el promedio da ${num(f(8), 1)}, y sale ${e > 0 ? "corto" : "alto"}.`;
  };
  c.dibuja(pinta);
};

/** Del puesto al valor. */
export const desdeUniforme: Figura = (c) => {
  const s = svg(c.raiz, "De un número al azar a una espera"), nota = dice(c.raiz), m = mando(c.raiz, { rotulo: "Sale el número", letra: "u", min: 0.02, max: 0.98, paso: 0.02, valor: 0.5, formato: (v) => num(v, 2), alMover: () => pinta() });
  casos([m], [["0.10", [0.1]], ["0.50", [0.5]], ["0.90", [0.9]]]);
  const pinta = () => {
    const u = m.valor(), q = (v: number) => -5 * Math.log(1 - v), x = q(u), W = s.ancho(), H = 274, X = (t: number) => 34 + (t / 20) * (W - 40), Y = (p: number) => 196 - p * 180;
    const N = conNotas(W, H, rec(34, 10, W - 34, 188, C.poblacion) + [0, 0.5, 1].map((p) => txt(28, Y(p) + 5, num(p, 1), { a: "end", t: 14 })).join("") + quebrada(serie(81).map((i): P2 => [X(i / 4), Y(1 - Math.exp(-i / 20))]), NEGRO, 4) + lin([34, Y(u)], [X(x), Y(u)], C.estimacion, 4) + lin([X(x), Y(u)], [X(x), 214], C.estimacion, 4) + circ(X(x), Y(u), 8, C.estimacion, BORDE) + lin([34, 222], [W, 222], C.tinta, 1.5) + serie(24).map((i) => circ(X(Math.min(20, q((i + 0.5) / 24))), 222, 5, C.muestra, BORDE)).join("") + [0, 10, 20].map((t) => txt(X(t), 247, t, { a: t === 20 ? "end" : "middle", t: 14 })).join("") + txt(W, 268, "minutos de espera", { a: "end", t: 14 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = `El ${num(100 * u, 0)} % espera menos de ${num(x, 1)} minutos. Abajo, 24 números parejos: salen juntos donde la curva es empinada.`;
  };
  c.dibuja(pinta);
};

/** El primero y el último de varios equipos. */
export const minimoMaximo: Figura = (c) => {
  const s = svg(c.raiz, "Días en que termina cada equipo"), nota = dice(c.raiz), r = azar(9), D = serie(20).map(() => 10 + 10 * r()), m = mando(c.raiz, { rotulo: "Equipos", letra: "n", min: 1, max: 20, paso: 1, valor: 5, alMover: () => pinta() });
  const pinta = () => {
    const n = m.valor(), a = 10 + 10 / (n + 1), b = 10 + (10 * n) / (n + 1), W = s.ancho(), H = 252, X = (d: number) => 10 + ((d - 10) / 10) * (W - 20), q = 100 * 0.5 ** n;
    const N = conNotas(W, H, rec(1, 34, W - 2, 146, C.poblacion, filete) + lin([X(15), 34], [X(15), 180], C.tinta, 1.5, CORTADA) + D.slice(0, n).map((d, i) => circ(X(d), 48 + ((i * 53) % 118), 7, C.muestra, BORDE)).join("") + [a, b].map((v) => lin([X(v), 26], [X(v), 188], C.estimacion, 4)).join("") + (n === 1 ? txt(X(15), 18, "15", { a: "middle", t: 15, w: 700 }) : txt(X(a), 18, num(a, 1), { a: a < 12 ? "start" : "middle", t: 15, w: 700 }) + txt(X(b), 18, num(b, 1), { a: b > 18 ? "end" : "middle", t: 15, w: 700 })) + txt(X(10), 204, "día 10", { t: 14 }) + txt(X(15), 204, "15", { a: "middle", t: 14 }) + txt(X(20), 204, "día 20", { a: "end", t: 14 }) + lin([2, 238], [22, 238], C.estimacion, 4) + txt(28, 243, "primero y último que se esperan", { t: 14 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = n === 1 ? "Con un equipo se espera el día 15." : `Se espera el último el día ${num(b, 1)}. Que todos terminen antes del 15: ${q < 0.1 ? "menos de 0.1" : num(q, 1)} %.`;
  };
  c.dibuja(pinta);
};

/** En qué puerta aparece la primera entrevista. */
export const intentos: Figura = (c) => {
  const s = svg(c.raiz, "Probabilidad de que la primera entrevista salga en cada puerta"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const mp = mando(g, { rotulo: "Aceptan, de cada 100", min: 5, max: 60, paso: 5, valor: 20, alMover: () => pinta() }), mn = mando(g, { rotulo: "Puertas asignadas", letra: "n", min: 1, max: 20, paso: 1, valor: 5, alMover: () => pinta() });
  casos([mp, mn], [["5 puertas", [20, 5]], ["14 puertas", [20, 14]], ["Más rechazo", [10, 14]]]);
  const pinta = () => {
    const p = mp.valor() / 100, n = mn.valor(), W = s.ancho(), H = 232, w = W / 20, P = serie(20).map((i) => p * (1 - p) ** i), k = 160 / P[0], falla = (1 - p) ** n;
    const N = conNotas(W, H, P.map((v, i) => rec(i * w + 1, 182 - v * k, w - 2, v * k, i < n ? C.estimacion : C.poblacion, i < n ? "" : FINO)).join("") + lin([0, 182], [W, 182]) + [1, 5, 10, 15, 20].map((i) => txt((i - 0.5) * w, 202, i, { a: i === 20 ? "end" : i === 1 ? "start" : "middle", t: 14 })).join("") + txt(0, 226, "puerta donde aceptan por primera vez", { t: 14 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = `Con ${n} ${n === 1 ? "puerta" : "puertas"} se consigue en ${num(100 * (1 - falla), 0)} de cada 100 manzanas. En promedio hacen falta ${num(1 / p, 1)}.`;
  };
  c.dibuja(pinta);
};

/** Cuánto cuesta cada figura nueva del álbum. */
export const coleccion: Figura = (c) => {
  const s = svg(c.raiz, "Intentos que cuesta cada tipo nuevo"), nota = dice(c.raiz), m = mando(c.raiz, { rotulo: "Tipos distintos", min: 2, max: 14, paso: 1, valor: 6, alMover: () => pinta() });
  casos([m], [["4 turnos", [4]], ["6 figuras", [6]], ["12 provincias", [12]]]);
  const pinta = () => {
    const n = m.valor(), E = serie(n).map((i) => n / (n - i)), T = suma(E), W = s.ancho(), H = 232, w = W / n, k = 156 / n;
    const N = conNotas(W, H, E.map((v, i) => rec(i * w + 2, 184 - v * k, w - 4, v * k, i === n - 1 ? C.estimacion : C.muestra) + (n < 9 || i === n - 1 || i === 0 ? txt((i + 0.5) * w, 184 - v * k - 7, num(v, 1), { a: "middle", t: 14, w: 600 }) : "")).join("") + lin([0, 184], [W, 184]) + (n > 9 ? [1, 5, n] : serie(n).map((i) => i + 1)).map((i) => txt((i - 0.5) * w, 203, i, { a: "middle", t: 14 })).join("") + txt(0, 227, "tipo nuevo, en orden de llegada", { t: 14 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = `Reunir los ${n} toma ${num(T, 1)} intentos en promedio. Solo el último cuesta ${n}.`;
  };
  c.dibuja(pinta);
};

/** Las dos partes de la variación de un total. */
export const sumaAzar: Figura = (c) => {
  const s = svg(c.raiz, "Partes de la variación del gasto diario"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const mv = mando(g, { rotulo: "Desviación de los pacientes por día", min: 0, max: 10, paso: 0.5, valor: 4.5, formato: (v) => num(v, 1), alMover: () => pinta() }), ms = mando(g, { rotulo: "Desviación del costo, en soles", min: 0, max: 80, paso: 5, valor: 30, alMover: () => pinta() });
  casos([mv, ms], [["La posta", [4.5, 30]], ["Con citas", [1, 30]], ["Tarifa única", [4.5, 0]]]);
  const pinta = () => {
    const v = (mv.valor() * 50) ** 2, m = 20 * ms.valor() ** 2, d = Math.sqrt(v + m), W = s.ancho(), H = 244, X = (z: number) => 2 + (z / 2400) * (W - 4), t = v + m || 1, l = W - 4;
    const N = conNotas(W, H, txt(0, 16, "Gasto de un día, en soles", { t: 15, w: 600 }) + rec(1, 28, W - 2, 44, C.poblacion, filete) + rec(X(Math.max(0, 1000 - 2 * d)), 34, X(Math.min(2400, 1000 + 2 * d)) - X(Math.max(0, 1000 - 2 * d)), 32, C.estimacion) + lin([X(1000), 24], [X(1000), 76], "#fff", 7) + lin([X(1000), 24], [X(1000), 76], NEGRO, 3) + txt(0, 92, "0", { t: 14 }) + txt(X(1000), 92, "1000", { a: "middle", t: 14 }) + txt(W, 92, "2400", { a: "end", t: 14 }) + txt(0, 134, "De dónde viene la variación", { t: 15, w: 600 }) + rec(1, 144, W - 2, 40, C.poblacion, filete) + rec(2, 145, (l * v) / t, 38, C.muestra) + rec(2 + (l * v) / t, 145, (l * m) / t, 38, C.claro) + rec(0, 200, 13, 13, C.muestra) + txt(19, 212, "cuántos pacientes llegan", { t: 14 }) + rec(0, 224, 13, 13, C.claro) + txt(19, 236, "cuánto cuesta cada uno", { t: 14 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = d < 1 ? "Si nada varía, el gasto es siempre 1000 soles." : `La desviación es ${num(d, 0)} soles. ${num((100 * v) / t, 0)} % de la varianza viene de cuántos llegan.`;
  };
  c.dibuja(pinta);
};

/** La espera cuando hay varias personas antes. */
export const gammaEsperas: Figura = (c) => {
  const s = svg(c.raiz, "Curva del tiempo de espera"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const mk = mando(g, { rotulo: "Personas delante", letra: "k", min: 1, max: 16, paso: 1, valor: 4, alMover: () => pinta() }), mt = mando(g, { rotulo: "Tiempo del cartel", min: 5, max: 120, paso: 5, valor: 30, formato: (v) => `${v} min`, alMover: () => pinta() });
  casos([mk, mt], [["Una", [1, 15]], ["Cuatro", [4, 30]], ["Dieciséis", [16, 100]]]);
  const pinta = () => {
    const k = mk.valor(), t = mt.valor(), W = s.ancho(), H = 236, tope = 5 * k + 20 * Math.sqrt(k), dens = (x: number) => (x === 0 ? (k === 1 ? 0.2 : 0) : Math.exp(-x / 5 + (k - 1) * Math.log(x / 5)) / fact(k - 1) / 5), mx = Math.max(...serie(201).map((i) => dens((i * tope) / 200))), X = (x: number) => 2 + (x / tope) * (W - 4), Y = (d: number) => 184 - (d / mx) * 166, pasa = suma(serie(k).map((j) => (Math.exp(-t / 5) * (t / 5) ** j) / fact(j)));
    const area = (a: number, b: number, col: string) => (b > a ? pol([[X(a), 184], ...serie(81).map((i): P2 => { const x = a + ((b - a) * i) / 80; return [X(x), Y(dens(x))]; }), [X(b), 184]], col, FINO) : "");
    const N = conNotas(W, H, area(0, Math.min(t, tope), C.poblacion) + area(t, tope, C.estimacion) + lin([0, 184], [W, 184]) + lin([X(5 * k), 178], [X(5 * k), 190], NEGRO, 4) + txt(X(0), 206, "0", { t: 14 }) + txt(X(5 * k), 206, `${5 * k}`, { a: "middle", t: 15, w: 700 }) + txt(W, 206, `${num(tope, 0)} min`, { a: "end", t: 14 }) + rec(0, 220, 13, 13, C.estimacion) + txt(19, 232, "espera más que el cartel", { t: 14 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = `Se esperan ${5 * k} minutos en promedio, con desviación de ${num(5 * Math.sqrt(k), 0)}. El ${num(100 * pasa, 0)} % espera más de ${t}.`;
  };
  c.dibuja(pinta);
};

/** Un equipo nuevo y uno usado, según la forma del riesgo. */
export const weibull: Figura = (c) => {
  const s = svg(c.raiz, "Equipos que siguen funcionando, nuevos y usados"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const mg = mando(g, { rotulo: "Forma del riesgo", letra: "γ", min: 0.5, max: 4, paso: 0.25, valor: 2, formato: (v) => num(v, 2), alMover: () => pinta() }), me = mando(g, { rotulo: "Edad del usado, en años", min: 1, max: 15, paso: 1, valor: 10, alMover: () => pinta() });
  casos([mg, me], [["Con defectos", [0.5, 10]], ["Sin desgaste", [1, 10]], ["Con desgaste", [2, 10]]]);
  const pinta = () => {
    const f = mg.valor(), e = me.valor(), S = (t: number) => Math.exp(-((t / 10) ** f)), U = (t: number) => S(e + t) / S(e), W = s.ancho(), H = 262, X = (t: number) => 48 + (t / 10) * (W - 54), Y = (p: number) => 196 - p * 180;
    const N = conNotas(W, H, rec(48, 12, W - 48, 186, C.poblacion) + [0, 0.5, 1].map((p) => txt(42, Y(p) + 5, `${100 * p} %`, { a: "end", t: 14 })).join("") + lin([X(5), 12], [X(5), 198], C.tinta, 1.2, CORTADA) + quebrada(serie(61).map((i): P2 => [X(i / 6), Y(S(i / 6))]), NEGRO, 4) + quebrada(serie(61).map((i): P2 => [X(i / 6), Y(U(i / 6))]), C.estimacion, 4, f === 1 ? 'stroke-dasharray="10 8"' : "") + circ(X(5), Y(S(5)), 7, C.muestra, BORDE) + circ(X(5), Y(U(5)), 7, C.estimacion, BORDE) + [0, 5, 10].map((t) => txt(X(t), 218, t, { a: t === 10 ? "end" : "middle", t: 14 })).join("") + txt(W, 236, "años desde hoy", { a: "end", t: 14 }) + lin([0, 251], [20, 251], NEGRO, 4) + txt(26, 256, "nuevo", { t: 14 }) + lin([82, 251], [102, 251], C.estimacion, 4) + txt(108, 256, "usado", { t: 14 }), {}), a = 100 * S(5), b = 100 * U(5);
    s.pon(W, N.H, N.s);
    nota.textContent = `Duran otros 5 años ${num(a, 0)} de cada 100 nuevos y ${num(b, 0)} de cada 100 usados. ${f > 1 ? "Conviene cambiarlo a tiempo." : f < 1 ? "El usado es mejor: ya pasó la prueba." : "Da igual cambiarlo o no."}`;
  };
  c.dibuja(pinta);
};

/** Cómo se reparten los porcentajes de los distritos. */
export const betaPorcentajes: Figura = (c) => {
  const S = [0.5, 1, 2, 5, 10, 20, 40, 80], s = svg(c.raiz, "Distritos según su porcentaje de cobertura"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const mm = mando(g, { rotulo: "Promedio de los distritos", min: 10, max: 90, paso: 5, valor: 30, formato: (v) => `${v} %`, alMover: () => pinta() }), mk = mando(g, { rotulo: "Parecido entre distritos", letra: "a + b", min: 0, max: 7, paso: 1, valor: 5, formato: (v) => num(S[v], 1), alMover: () => pinta() });
  casos([mm, mk], [["El ejemplo", [30, 5]], ["Casi iguales", [30, 7]], ["Todo o nada", [40, 1]]]);
  const pinta = () => {
    const m = mm.valor() / 100, k = S[mk.valor()], a = m * k, b = (1 - m) * k, W = s.ancho(), H = 226;
    // Cada barra, por puntos medios en una escala que junta los puntos cerca de 0 y de 1.
    const B = serie(20).map(() => 0); for (let i = 0; i < 4000; i++) { const z = ((i + 0.5) / 4000) * 40 - 20, x = 1 / (1 + Math.exp(-z)); B[Math.min(19, Math.floor(x * 20))] += Math.exp(a * Math.log(x) + b * Math.log1p(-x)); }
    const T = suma(B), mx = Math.max(...B), w = W / 20, d = 100 * Math.sqrt((m * (1 - m)) / (k + 1));
    const N = conNotas(W, H, B.map((v, i) => rec(i * w + 1, 176 - (v / mx) * 158, w - 2, (v / mx) * 158, C.poblacion, FINO)).join("") + lin([0, 176], [W, 176]) + lin([m * W, 10], [m * W, 182], "#fff", 7) + lin([m * W, 10], [m * W, 182], C.real, 4) + [0, 50, 100].map((p) => txt((p / 100) * W, 199, `${p} %`, { a: p === 0 ? "start" : p === 100 ? "end" : "middle", t: 14 })).join("") + txt(0, 221, "cobertura del distrito, y su promedio en rojo", { t: 14 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = `La desviación entre distritos es de ${num(d, 1)} puntos. ${(B[0] + B[19]) / T > 0.25 ? "Casi todos están en un extremo: el promedio no describe a ninguno." : k >= 40 ? "Se parecen mucho entre sí." : "El promedio esconde distritos muy distintos."}`;
  };
  c.dibuja(pinta);
};

/** Cuánto del total llevan los de arriba. */
export const colaLarga: Figura = (c) => {
  const s = svg(c.raiz, "Parte de la gente y parte del total"), nota = dice(c.raiz), m = mando(c.raiz, { rotulo: "Alfa, menor es más concentrado", letra: "α", min: 1.1, max: 4, paso: 0.02, valor: 1.5, formato: (v) => num(v, 2), alMover: () => pinta() });
  casos([m], [["80 y 20", [1.16]], ["Alfa de 1.5", [1.5]], ["Alfa de 3", [3]]]);
  const pinta = () => {
    const e = 1 - 1 / m.valor(), a = 0.01 ** e, b = 0.2 ** e, W = s.ancho(), H = 236, l = W - 4;
    const barra = (y: number, t: string, p: number, q: number) => txt(0, y, t, { t: 15, w: 600 }) + rec(1, y + 10, W - 2, 46, C.poblacion, filete) + rec(2, y + 11, l * q, 44, C.claro) + rec(2, y + 11, Math.max(3, l * p), 44, C.estimacion);
    const N = conNotas(W, H, barra(16, "La gente", 0.01, 0.2) + barra(102, "El total que llevan", a, b) + txt(W, 186, `${num(100 * (1 - b), 0)} % el resto`, { a: "end", t: 14 }) + rec(0, 200, 13, 13, C.estimacion) + txt(19, 212, `el 1 % de arriba: ${num(100 * a, 0)} %`, { t: 14 }) + rec(0, 221, 13, 13, C.claro) + txt(19, 233, `con el siguiente 19 %: ${num(100 * b, 0)} %`, { t: 14 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = `El 20 % de arriba lleva ${num(100 * b, 0)} % del total. ${m.valor() <= 2 ? "Aquí la varianza es infinita: el error estándar no es confiable." : "Aquí la varianza existe."}`;
  };
  c.dibuja(pinta);
};

/** El primer dígito de tres clases de números. */
export const benford: Figura = (c) => {
  const E = serie(9).map((i) => 100 * Math.log10(1 + 1 / (i + 1))), D = { real: [31, 17, 13, 9, 8, 7, 5, 6, 4], falso: [14, 13, 12, 11, 13, 10, 11, 9, 7], edad: [1, 16, 24, 21, 16, 12, 7, 3, 0] };
  let que: keyof typeof D = "falso";
  const s = svg(c.raiz, "Porcentaje de números que empieza con cada dígito"), nota = dice(c.raiz);
  elige(c.raiz, [["real", "Montos reales"], ["falso", "Montos inventados"], ["edad", "Edades"]] as const, que, (v) => { que = v; pinta(); }, "Números");
  const pinta = () => {
    const d = D[que], W = s.ancho(), H = 248, w = W / 9, Y = (v: number) => 186 - (v / 33) * 172;
    const N = conNotas(W, H, d.map((v, i) => rec(i * w + 3, Y(v), w - 6, 186 - Y(v), C.muestra) + lin([i * w + 1, Y(E[i])], [(i + 1) * w - 1, Y(E[i])], "#fff", 8) + lin([i * w + 1, Y(E[i])], [(i + 1) * w - 1, Y(E[i])], C.real, 4) + txt((i + 0.5) * w, 206, i + 1, { a: "middle", t: 15, w: 600 })).join("") + lin([0, 186], [W, 186]) + rec(0, 228, 13, 13, C.muestra) + txt(19, 240, "lo que salió", { t: 14 }) + lin([116, 235], [136, 235], C.real, 4) + txt(142, 240, "esperado", { t: 14 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = que === "real" ? "Los montos que recorren varias escalas siguen de cerca lo esperado." : que === "falso" ? "Quien inventa reparte parejo: faltan los que empiezan con 1." : "Las edades no cumplen nunca, y no hay ningún fraude.";
  };
  c.dibuja(pinta);
};

const PAR = (() => { const r = azar(23); return serie(110).map((): P2 => { const a = Math.sqrt(-2 * Math.log(1 - r())), b = 2 * Math.PI * r(); return [a * Math.cos(b), a * Math.sin(b)]; }); })();
/** Una nube y la campana que queda al fijar una de las dos. */
export const normalDos: Figura = (c) => {
  const s = svg(c.raiz, "Nota de entrada y nota final"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const mx = mando(g, { rotulo: "Nota de entrada", min: 30, max: 70, paso: 2, valor: 70, alMover: () => pinta() }), mr = mando(g, { rotulo: "Correlación", letra: "ρ", min: 0, max: 0.95, paso: 0.05, valor: 0.6, formato: (v) => num(v, 2), alMover: () => pinta() });
  casos([mx, mr], [["El ejemplo", [70, 0.6]], ["Sin relación", [70, 0]], ["Muy relacionadas", [70, 0.95]]]);
  const pinta = () => {
    const x = mx.valor(), r = mr.valor(), k = Math.sqrt(1 - r * r), m = 60 + r * 8 * ((x - 50) / 10), d = 8 * k, W = s.ancho(), H = 284, X = (v: number) => 34 + ((v - 22) / 72) * (W - 36), Y = (v: number) => 226 - ((v - 34) / 52) * 214;
    const N = conNotas(W, H, rec(34, 8, W - 35, 222, C.poblacion) + [40, 60, 80].map((v) => txt(28, Y(v) + 5, v, { a: "end", t: 14 })).join("") + PAR.map(([a, b]) => circ(X(50 + 10 * a), Math.max(12, Math.min(226, Y(60 + 8 * (r * a + k * b)))), 4.5, C.muestra, BORDE)).join("") + lin([X(24), Y(60 - r * 8 * 2.6)], [X(76), Y(60 + r * 8 * 2.6)], C.estimacion, 2.5, CORTADA) + lin([X(x), 8], [X(x), 230], NEGRO, 1.5) + pol([[X(x), Y(m - 2.4 * d)], ...serie(41).map((i): P2 => { const z = -2.4 + (4.8 * i) / 40; return [X(x) + W * 0.17 * Math.exp((-z * z) / 2), Y(m + z * d)]; }), [X(x), Y(m + 2.4 * d)]], C.estimacion, 'fill-opacity="0.85"') + circ(X(x), Y(m), 8, C.estimacion, 'stroke="#fff" stroke-width="3"') + [30, 50, 70].map((v) => txt(X(v), 250, v, { a: "middle", t: 14 })).join("") + txt(W, 276, "nota de entrada", { a: "end", t: 14 }) + txt(0, 276, "arriba, nota final", { t: 14 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = r < 0.01 ? "Sin correlación, la entrada no cambia nada: 60, con desviación de 8." : `Entró con ${x}: se espera ${num(m, 1)}, con desviación de ${num(d, 1)}. Sin saberlo sería 60, con 8.`;
  };
  c.dibuja(pinta);
};

/** La pobreza año por año hasta que se detiene. */
export const estadoEstable: Figura = (c) => {
  const s = svg(c.raiz, "Porcentaje de pobreza durante veinte años"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const ma = mando(g, { rotulo: "Caen cada año, de 100 no pobres", letra: "a", min: 1, max: 30, paso: 1, valor: 10, alMover: () => pinta() }), mb = mando(g, { rotulo: "Salen cada año, de 100 pobres", letra: "b", min: 1, max: 60, paso: 1, valor: 30, alMover: () => pinta() }), mp = mando(g, { rotulo: "Pobreza de hoy", min: 0, max: 100, paso: 5, valor: 60, formato: (v) => `${v} %`, alMover: () => pinta() });
  casos([ma, mb, mp], [["Como está", [10, 30, 60]], ["Salen más", [10, 40, 60]], ["Caen menos", [5, 30, 60]]]);
  const pinta = () => {
    const a = ma.valor() / 100, b = mb.valor() / 100, p0 = mp.valor() / 100, q = a / (a + b), P = serie(21).map((t) => q + (1 - a - b) ** t * (p0 - q)), W = s.ancho(), H = 246, X = (t: number) => 58 + (t / 20) * (W - 68), Y = (p: number) => 202 - p * 186;
    const N = conNotas(W, H, rec(48, 10, W - 48, 196, C.poblacion) + [0, 0.5, 1].map((p) => txt(42, Y(p) + 5, `${100 * p} %`, { a: "end", t: 14 })).join("") + lin([48, Y(q)], [W, Y(q)], C.estimacion, 3, CORTADA) + quebrada(P.map((p, t): P2 => [X(t), Y(p)]), NEGRO, 3) + P.map((p, t) => circ(X(t), Y(p), t ? 4.5 : 8, C.muestra, BORDE)).join("") + [0, 10, 20].map((t) => txt(X(t), 226, t, { a: t === 20 ? "end" : "middle", t: 14 })).join("") + txt(W, 244, "años", { a: "end", t: 14 }) + lin([0, 238], [22, 238], C.estimacion, 3, CORTADA) + txt(28, 243, "nivel estable", { t: 14 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = `Va hacia ${num(100 * q, 1)} %. Ahí caen y salen ${num(100 * q * b, 1)} de cada 100 habitantes por año. Empezar en otro punto no lo cambia.`;
  };
  c.dibuja(pinta);
};

/** Diez órdenes con el mismo total. */
export const suficiente: Figura = (c) => {
  const s = svg(c.raiz, "Los diez órdenes con dos síes en cinco entrevistas"), nota = dice(c.raiz), m = mando(c.raiz, { rotulo: "Proporción real", letra: "p", min: 0.05, max: 0.95, paso: 0.05, valor: 0.3, formato: (v) => num(v, 2), alMover: () => pinta() });
  const O: number[][] = []; for (let i = 0; i < 5; i++) for (let j = i + 1; j < 5; j++) O.push([i, j]);
  const pinta = () => {
    const p = m.valor(), u = p * p * (1 - p) ** 3, W = s.ancho(), H = 262, w = W / 2, e = Math.min(18, (w - 60) / 5);
    const N = conNotas(W, H, O.map((o, i) => { const x = (i % 2) * w, y = 18 + Math.floor(i / 2) * 37; return serie(5).map((k) => circ(x + 9 + k * (e + 1.5), y, e / 2, o.includes(k) ? C.estimacion : C.poblacion, FINO)).join("") + txt(x + 14 + 5 * (e + 1.5), y + 5, "10 %", { t: 14, w: 600 }); }).join("") + circ(8, 208, 7, C.estimacion) + txt(20, 213, "sí", { t: 14 }) + circ(56, 208, 6, C.poblacion, FINO) + txt(68, 213, "no", { t: 14 }) + txt(0, 236, `Un orden: ${num(100 * u, 2)} %`, { t: 15, w: 600 }) + txt(0, 258, `Dos síes, en cualquier orden: ${num(1000 * u, 1)} %`, { t: 15, w: 600 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = "Cambia la proporción real: cada orden sigue siendo uno de diez. Saber cuál salió no ayuda a estimarla.";
  };
  c.dibuja(pinta);
};

/** Un error que baja con la encuesta y otro que se queda. */
export const reemplazarEstimacion: Figura = (c) => {
  const NS = [500, 1000, 2000, 5000, 10000, 50000], s = svg(c.raiz, "Error del promedio, del número de hogares y del total"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const mn = mando(g, { rotulo: "Entrevistas de gasto", min: 0, max: 5, paso: 1, valor: 1, formato: (v) => num(NS[v], 0), alMover: () => pinta() }), mh = mando(g, { rotulo: "Error del número de hogares", min: 0, max: 8, paso: 0.5, valor: 4, formato: (v) => `${num(v, 1)} %`, alMover: () => pinta() });
  casos([mn, mh], [["El ejemplo", [1, 4]], ["Encuesta enorme", [5, 4]], ["Hogares de un censo", [1, 0]]]);
  const pinta = () => {
    const n = NS[mn.valor()], a = 3 * Math.sqrt(1000 / n), b = mh.valor(), t = Math.hypot(a, b), W = s.ancho(), H = 214, l = W - 58;
    const barra = (y: number, r: string, v: number, col: string) => txt(0, y, r, { t: 15, w: 600 }) + rec(1, y + 8, l, 30, C.poblacion, filete) + rec(2, y + 9, ((l - 2) * v) / 10, 28, col) + txt(W, y + 29, `${num(v, 1)} %`, { a: "end", t: 16, w: 600 });
    const N = conNotas(W, H, barra(16, "Gasto promedio por hogar", a, C.muestra) + barra(88, "Número de hogares", b, C.muestra) + barra(160, "Total: gasto por hogares", t, C.estimacion), {});
    s.pon(W, N.H, N.s);
    nota.textContent = b === 0 ? "Si el número de hogares es exacto, el total tiene el error del promedio." : a < b / 2 ? `La encuesta es enorme y el total no baja de ${num(b, 1)} %.` : `Los dos errores se juntan: ${num(t, 1)} %, más que cada uno y menos que su suma.`;
  };
  c.dibuja(pinta);
};

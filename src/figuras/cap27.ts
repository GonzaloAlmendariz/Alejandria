import { azar, fijo, media, normal, num, Phi, S2, suma, Sxy, tCuantil } from "../comun/numeros";
import { C, casos, circ, dice, el, filete, lin, mando, pol, rec, svg, txt, type Figura, type P2 } from "./kit";
import { conNotas } from "./notas";
import { plano } from "./plano";

const CORTADA = 'stroke-dasharray="7 6"', BORDE = 'stroke="#fff" stroke-width="1.5"';
const pct = (p: number, d = 1) => `${num(100 * p, d)}\u00a0%`;
const campana = (x: number, m: number, s: number) => Math.exp(-(((x - m) / s) ** 2) / 2) / (s * Math.sqrt(2 * Math.PI));
/** Un intervalo con su estimación. */
const barra = (a: number, b: number, m: number, y: number, color: string = C.estimacion) => lin([a, y], [b, y], color, 5) + lin([a, y - 9], [a, y + 9], color, 4) + lin([b, y - 9], [b, y + 9], color, 4) + circ(m, y, 8, color, BORDE);

/** Dos grupos con la misma media: cada cuánto se equivoca cada prueba. */
export const dosMedias: Figura = (c) => {
  const s = svg(c.raiz, "Error real y error clásico de una diferencia, con los falsos positivos de cada prueba"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const n1 = mando(g, { rotulo: "Casos, grupo 1", letra: "n_1", min: 10, max: 200, paso: 5, valor: 25, alMover: () => pinta() }), n2 = mando(g, { rotulo: "Casos, grupo 2", letra: "n_2", min: 10, max: 200, paso: 5, valor: 100, alMover: () => pinta() }), s1 = mando(g, { rotulo: "Desviación, grupo 1", letra: "s_1", min: 5, max: 30, paso: 1, valor: 20, alMover: () => pinta() }), s2 = mando(g, { rotulo: "Desviación, grupo 2", letra: "s_2", min: 5, max: 30, paso: 1, valor: 5, alMover: () => pinta() });
  casos([n1, n2, s1, s2], [["Chico y muy variable", [25, 100, 20, 5]], ["Mismo tamaño", [60, 60, 20, 5]], ["Misma variación", [25, 100, 12, 12]]]);
  const pinta = () => {
    const a = n1.valor(), b = n2.valor(), u = s1.valor() ** 2, v = s2.valor() ** 2, real = Math.sqrt(u / a + v / b), cl = Math.sqrt((((a - 1) * u + (b - 1) * v) / (a + b - 2)) * (1 / a + 1 / b)), falso = 2 * Phi((-1.96 * cl) / real), W = s.ancho(), H = 238, w = W - 62, mx = Math.max(real, cl), L = (x: number) => (x / mx) * w, F = (p: number) => Math.min(1, p / 0.5) * w;
    const fila = (y: number, t: string, x: number, lee: string, color: string) => txt(0, y, t, { w: 600 }) + rec(0, y + 8, x, 24, color) + txt(x + 8, y + 26, lee, { w: 600 });
    const N = conNotas(W, H, fila(16, "Error real de la diferencia", L(real), num(real), C.tinta) + fila(70, "Error de la prueba clásica", L(cl), num(cl), C.estimacion) + fila(130, "Falsos positivos con Welch", F(0.05), "5 %", C.tinta) + fila(184, "Falsos positivos con la clásica", F(falso), pct(falso), C.estimacion), {});
    s.pon(W, N.H, N.s);
    nota.textContent = falso > 0.065 ? `Las medias reales son iguales. La clásica ve una diferencia en ${pct(falso, 0)} de los estudios, porque mezcla la variación del grupo chico con la del grande.` : falso < 0.038 ? "La clásica casi no ve diferencias falsas, y también se le escapan las reales: su error es demasiado grande." : "Aquí las dos pruebas se comportan casi igual.";
  };
  c.dibuja(pinta);
};

/** Las mismas ocho personas, con más o menos parecido entre sus dos mediciones. */
export const pareadas: Figura = (c) => {
  const r = azar(6), n = 8, pon = (v: number[]) => { const m = media(v), d = Math.sqrt(S2(v)); return v.map((x) => (x - m) / d); }, x = pon([...Array(n)].map(() => normal(r))), b = [...Array(n)].map(() => normal(r)), k = Sxy(x, b), e = pon(b.map((v, i) => v - k * x[i]));
  const s = svg(c.raiz, "Ocho personas antes y después, y el intervalo del cambio calculado de dos maneras"), nota = dice(c.raiz);
  const m = mando(c.raiz, { rotulo: "Correlación entre antes y después", letra: "ρ", min: 0, max: 0.95, paso: 0.05, valor: 0.9, formato: (v) => num(v), alMover: () => pinta() });
  casos([m], [["Nada parecidas", [0]], ["Algo", [0.5]], ["Muy parecidas", [0.9]]]);
  const pinta = () => {
    const rho = m.valor(), antes = x.map((v) => 57 + 9 * v), desp = x.map((v, i) => 61 + 9 * (rho * v + Math.sqrt(1 - rho * rho) * e[i])), W = s.ancho(), dos = W > 560, w = dos ? W * 0.5 : W, H = 230, Y = (v: number) => 14 + ((84 - v) / 50) * (H - 44), A = 40, B = w - 60;
    const izq = antes.map((v, i) => lin([A, Y(v)], [B, Y(desp[i])], C.tinta, 2) + circ(A, Y(v), 6, C.muestra, BORDE) + circ(B, Y(desp[i]), 6, C.muestra, BORDE)).join("") + txt(A, H - 6, "antes", { a: "middle" }) + txt(B, H - 6, "después", { a: "middle" });
    const ee1 = Math.sqrt((2 * 81 * (1 - rho)) / n), ee2 = Math.sqrt((2 * 81) / n), m1 = tCuantil(0.975, n - 1) * ee1, m2 = tCuantil(0.975, 2 * n - 2) * ee2, x0 = dos ? w + 24 : 10, ww = W - x0 - 10, X = (v: number) => x0 + ((v + 8) / 24) * ww, oy = dos ? 0 : H;
    const der = [56, 126].map((y) => lin([X(0), oy + y - 15], [X(0), oy + y + 15], C.tinta, 2)).join("") + txt(x0, oy + 34, "Como personas pareadas", { w: 600 }) + barra(X(4 - m1), X(4 + m1), X(4), oy + 56) + txt(x0, oy + 104, "Como dos grupos distintos", { w: 600 }) + barra(X(4 - m2), X(4 + m2), X(4), oy + 126, C.tinta) + [-5, 0, 5, 10, 15].map((v) => txt(X(v), oy + 180, num(v), { a: "middle", t: 14 })).join("");
    const N = conNotas(W, dos ? H : H + 190, izq + der, {});
    s.pon(W, N.H, N.s);
    nota.textContent = `El cambio promedio es 4 puntos. Pareado, el margen es ${num(m1, 1)}; como dos grupos, ${num(m2, 1)}. ${rho < 0.1 ? "Sin parecido entre las dos mediciones no se gana nada." : `Las líneas ${rho > 0.7 ? "van casi paralelas: cada persona se parece a sí misma." : "se cruzan bastante: el parecido es parcial."}`}`;
  };
  c.dibuja(pinta);
};

/** Los mismos dos porcentajes, dichos de tres maneras. */
export const dosProporciones: Figura = (c) => {
  const s = svg(c.raiz, "Dos porcentajes con su diferencia, su razón y su razón de momios"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Con programa", letra: "p_1", min: 1, max: 99, paso: 1, valor: 90, formato: (v) => `${v} %`, alMover: () => pinta() }), m2 = mando(g, { rotulo: "Sin programa", letra: "p_2", min: 1, max: 99, paso: 1, valor: 60, formato: (v) => `${v} %`, alMover: () => pinta() });
  casos([m1, m2], [["Raro: 3 y 2 %", [3, 2]], ["Medio: 30 y 20 %", [30, 20]], ["Común: 90 y 60 %", [90, 60]]]);
  const pinta = () => {
    const p = m1.valor() / 100, q = m2.valor() / 100, rr = p / q, or = (p / (1 - p)) / (q / (1 - q)), W = s.ancho(), H = 262, w = W - 112;
    const fila = (y: number, t: string, v: number) => txt(0, y + 26, t, { w: 600 }) + rec(106, y, v * w, 40, C.muestra, filete) + rec(106 + v * w, y, (1 - v) * w, 40, C.poblacion, filete) + txt(v > 0.14 ? 116 : 114 + v * w, y + 26, `${num(100 * v, 0)} %`, { w: 600, color: v > 0.14 ? "#fff" : C.tinta });
    const dato3 = (x: number, t: string, v: string) => txt(x * W, 172, t, { t: 14 }) + txt(x * W, 206, v, { t: W > 480 ? 30 : 24, w: 600, lectura: true });
    const N = conNotas(W, H, fila(6, "Con programa", p) + fila(62, "Sin programa", q) + lin([0, 140], [W, 140], C.tinta, 2) + dato3(0, "Puntos", num(100 * (p - q), 0)) + dato3(0.24, "Riesgo relativo", num(rr)) + dato3(0.6, "Razón de momios", num(or)) + txt(0, 242, `Momios: ${num(p / (1 - p))} y ${num(q / (1 - q))} síes por cada no`, { t: 14 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = p === q ? "Sin diferencia: 0 puntos, y las dos razones valen 1." : Math.abs(Math.log(or / rr)) < 0.06 ? "Con porcentajes bajos, las dos razones son casi iguales. La diferencia muestra que se habla de pocas personas." : `La razón de momios (${num(or)}) queda más lejos de 1 que el riesgo relativo (${num(rr)}). Leerla como "${num(or)} veces más probable" sería un error.`;
  };
  c.dibuja(pinta);
};

/** El intervalo usual y el de Wilson, con el rango posible marcado. */
export const wilson: Figura = (c) => {
  const s = svg(c.raiz, "Intervalo usual y de Wilson para la misma muestra"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const mn = mando(g, { rotulo: "Casos", letra: "n", min: 10, max: 400, paso: 10, valor: 20, alMover: () => pinta() }), mp = mando(g, { rotulo: "Porcentaje de síes", letra: "hat(p)", min: 0, max: 100, paso: 5, valor: 10, formato: (v) => `${v} %`, alMover: () => pinta() });
  casos([mn, mp], [["2 de 20", [20, 10]], ["Ninguno de 20", [20, 0]], ["200 de 400", [400, 50]]]);
  const pinta = () => {
    const n = mn.valor(), k = Math.round((mp.valor() / 100) * n), p = k / n, z = 1.96, ee = z * Math.sqrt((p * (1 - p)) / n), D = 1 + (z * z) / n, cen = (p + (z * z) / (2 * n)) / D, mar = (z * Math.sqrt((p * (1 - p)) / n + (z * z) / (4 * n * n))) / D, W = s.ancho(), H = 210, X = (v: number) => 14 + ((v + 0.12) / 1.24) * (W - 28);
    const N = conNotas(W, H, rec(X(0), 0, X(1) - X(0), 172, C.poblacion, 'opacity=".5"') + txt(X(0.5), 26, "Usual", { w: 600, a: "middle" }) + barra(X(p - ee), X(p + ee), X(p), 54, C.tinta) + txt(X(0.5), 104, "Wilson", { w: 600, a: "middle" }) + barra(X(Math.max(0, cen - mar)), X(Math.min(1, cen + mar)), X(p), 132) + lin([0, 172], [W, 172]) + [0, 0.25, 0.5, 0.75, 1].map((v) => txt(X(v), 194, `${100 * v} %`, { a: "middle", t: 14 })).join(""), { arriba: [p - ee < -0.001 && { q: [X(p - ee), 42], x: X(0.2), t: "menos de 0 %: imposible" }, p + ee > 1.001 && { q: [X(p + ee), 42], x: X(0.78), t: "más de 100 %: imposible" }] });
    s.pon(W, N.H, N.s);
    const lee = (v: number) => pct(Math.min(1, Math.max(0, v)));
    nota.textContent = `Dijeron que sí ${k} de ${n}. Usual: ${fijo(100 * (p - ee), 1)} a ${fijo(100 * (p + ee), 1)} %. Wilson: ${lee(cen - mar)} a ${lee(cen + mar)}.${ee === 0 ? " El usual da un margen de cero, como si la muestra lo supiera todo." : ""}`;
  };
  c.dibuja(pinta);
};

/** Tres grupos que se separan o se mezclan. */
export const anova: Figura = (c) => {
  const s = svg(c.raiz, "Puntajes de tres grupos, con sus promedios y el general"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz), r = azar(31), n = 8, cr = [...Array(3)].map(() => { const v = [...Array(n)].map(() => normal(r)), m = media(v), d = Math.sqrt(S2(v)); return v.map((x) => (x - m) / d); });
  const ms = mando(g, { rotulo: "Separación entre promedios", min: 0, max: 12, paso: 1, valor: 6, alMover: () => pinta() }), md = mando(g, { rotulo: "Desviación dentro del grupo", min: 2, max: 14, paso: 1, valor: 5, alMover: () => pinta() });
  casos([ms, md], [["Iguales", [0, 5]], ["Separados", [6, 5]], ["Separados y mezclados", [6, 14]]]);
  const pinta = () => {
    const sep = ms.valor(), d = md.valor(), mu = [50 - sep / 2, 50 + sep, 50 - sep / 2], W = s.ancho(), H = 256, X = (v: number) => 40 + ((v - 10) / 80) * (W - 54), G = media(mu), F = (n * S2(mu)) / (d * d);
    const N = conNotas(W, H, lin([X(G), 0], [X(G), 222], C.tinta, 2, CORTADA) + mu.map((m, i) => { const y = 36 + i * 72; return txt(0, y + 6, "ABC"[i], { t: 19, w: 600 }) + lin([X(10), y + 14], [X(90), y + 14], C.tinta, 1, 'opacity=".4"') + cr[i].map((z) => circ(X(Math.min(90, Math.max(10, m + d * z))), y, 6, C.muestra, BORDE)).join("") + lin([X(m), y - 20], [X(m), y + 20], C.estimacion, 5); }).join("") + [20, 40, 60, 80].map((v) => txt(X(v), H - 8, v, { a: "middle", t: 14 })).join(""), { arriba: [{ q: [X(mu[1]) + 4, 92], x: Math.min(W - 60, X(mu[1]) + 90), t: "promedio del grupo" }, { q: [X(G), 0], x: X(G) - 80, t: "promedio general" }] });
    s.pon(W, N.H, N.s);
    nota.textContent = `Entre grupos: ${num(n * S2(mu), 1)}. Dentro: ${num(d * d)}. F = ${num(F)}, y por azar pasa de 3.47 el 5 % de las veces. ${F > 3.47 ? "Los promedios se separan más de lo que explica el azar." : sep ? "La separación es real aquí, y con tanta variación dentro no se distingue del azar." : "Los tres promedios son iguales."}`;
  };
  c.dibuja(pinta);
};

/** Dos grupos corridos: cuántas veces gana una persona del primero. */
export const tamanoEfecto: Figura = (c) => {
  const s = svg(c.raiz, "Dos curvas separadas por el tamaño del efecto"), nota = dice(c.raiz), m = mando(c.raiz, { rotulo: "Tamaño del efecto", letra: "d", min: 0, max: 2, paso: 0.05, valor: 0.4, formato: (v) => num(v), alMover: () => pinta() });
  casos([m], [["0.2", [0.2]], ["0.5", [0.5]], ["0.8", [0.8]]]);
  const pinta = () => {
    const d = m.valor(), W = s.ancho(), H = 250, P = plano(W, H, { x: [-3.4, 5.4], y: [0, 0.42], xs: [-2, 0, 2, 4], izq: 4, der: 4, arr: 8, aba: 46, rx: "desviaciones estándar" }), sobre = Phi(d), area: P2[] = [];
    for (let x = 0; x <= 5.4; x += 0.05) area.push([P.X(x), P.Y(campana(x, d, 1))]);
    const N = conNotas(W, H, pol([[P.X(0), P.Y(0)], ...area, [P.X(5.4), P.Y(0)]], C.claro) + P.curva((x) => campana(x, 0, 1), C.tinta, 4) + P.curva((x) => campana(x, d, 1), C.estimacion, 4) + P.marco + lin([P.X(0), P.Y(0.4)], [P.X(0), P.Y(0)], C.tinta, 2, CORTADA) + lin([P.X(d), P.Y(0.4)], [P.X(d), P.Y(0)], C.estimacion, 2, CORTADA), { arriba: [{ q: [P.X(-0.7), P.Y(campana(-0.7, 0, 1))], x: P.X(-2.1), t: "sin programa" }, { q: [P.X(d + 0.8), P.Y(campana(0.8, 0, 1))], x: Math.min(W - 60, P.X(d + 2.4)), t: "con programa" }] });
    s.pon(W, N.H, N.s);
    nota.textContent = `Una persona con programa supera a una sin él en ${num(100 * Phi(d / Math.SQRT2), 0)} de cada 100 pares. El ${pct(sobre, 0)} de quienes tienen programa está sobre la media de los demás, y la mayoría de las dos curvas ${d < 1.2 ? "sigue encimada" : "ya se separa"}.`;
  };
  c.dibuja(pinta);
};

/** Todos los repartos de los mismos síes entre dos grupos de diez. */
export const fisher: Figura = (c) => {
  const s = svg(c.raiz, "Probabilidad de cada reparto de los síes entre los dos grupos"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz), lf = [0]; for (let i = 1; i <= 40; i++) lf[i] = lf[i - 1] + Math.log(i);
  const lc = (n: number, k: number) => (k < 0 || k > n ? -Infinity : lf[n] - lf[k] - lf[n - k]);
  const ma = mando(g, { rotulo: "Síes con visita, de 10", min: 0, max: 10, paso: 1, valor: 8, alMover: () => pinta() }), mb = mando(g, { rotulo: "Síes sin visita, de 10", min: 0, max: 10, paso: 1, valor: 3, alMover: () => pinta() });
  casos([ma, mb], [["8 y 3", [8, 3]], ["9 y 2", [9, 2]], ["6 y 5", [6, 5]]]);
  const pinta = () => {
    const a = ma.valor(), m = a + mb.valor(), p = [...Array(11)].map((_, x) => Math.exp(lc(10, x) + lc(10, m - x) - lc(20, m))), W = s.ancho(), H = 250, pie = H - 48, w = W / 11, mx = Math.max(...p), Y = (v: number) => pie - (v / mx) * (pie - 12), raras = p.map((v) => v > 0 && v <= p[a] * (1 + 1e-7)), dosL = p.reduce((t, v, i) => t + (raras[i] ? v : 0), 0);
    const N = conNotas(W, H, p.map((v, x) => rec(x * w + w * 0.12, Y(v), w * 0.76, pie - Y(v), raras[x] ? C.estimacion : C.poblacion, `stroke="${C.tinta}" stroke-width="1.2"`) + txt((x + 0.5) * w, pie + 20, x, { a: "middle", t: 14, w: x === a ? 600 : 500 })).join("") + lin([0, pie], [W, pie]) + txt(W / 2, H - 6, `síes con visita, si hay ${m} en total`, { a: "middle", t: 14 }), { arriba: [{ q: [(a + 0.5) * w, Y(p[a])], t: "lo observado" }] });
    s.pon(W, N.H, N.s);
    nota.textContent = m === 0 || m === 20 ? "Todos respondieron lo mismo: hay un solo reparto posible." : `Las barras azules son los repartos tan raros como el observado, o más. Juntas suman ${dosL > 0.9995 ? "1" : fijo(dosL, 3)}: es el valor p.`;
  };
  c.dibuja(pinta);
};

/** Cada persona de un grupo contra cada una del otro. */
export const mannWhitney: Figura = (c) => {
  const A = [3, 5, 9, 12, 16, 21], B = [1, 2, 4, 7, 10, 14], s = svg(c.raiz, "Cuadro de pares entre dos oficinas"), nota = dice(c.raiz), m = mando(c.raiz, { rotulo: "Días que se agregan a la oficina 1", min: -12, max: 12, paso: 1, valor: 0, alMover: () => pinta() });
  casos([m], [["Más rápida", [-8]], ["Como están", [0]], ["Más lenta", [8]]]);
  const pinta = () => {
    const a = A.map((x) => Math.max(0, x + m.valor())), W = s.ancho(), lado = Math.min(56, (W - 60) / 6, 48), x0 = 54, y0 = 8, H = y0 + lado * 6 + 34; let u = 0;
    const cel = a.map((x, i) => B.map((y, j) => { const v = x > y ? 1 : x === y ? 0.5 : 0; u += v; return rec(x0 + i * lado, y0 + (5 - j) * lado, lado - 3, lado - 3, v === 1 ? C.estimacion : v ? C.claro : C.poblacion); }).join("")).join("");
    const N = conNotas(W, H, cel + a.map((x, i) => txt(x0 + (i + 0.5) * lado, y0 + 6 * lado + 18, x, { a: "middle", w: 600 })).join("") + B.map((y, j) => txt(x0 - 10, y0 + (5.5 - j) * lado + 5, y, { a: "end", w: 600 })).join("") + (W > 480 ? txt(x0 + 6 * lado + 16, y0 + 22, "Azul: demora más la oficina 1") + txt(x0 + 6 * lado + 16, y0 + 48, "Blanco: demora más la 2") + txt(x0 + 6 * lado + 16, y0 + 92, `${num(u, 1)} de 36`, { t: 30, w: 600, lectura: true }) : ""), { ry: "días, oficina 2", abajo: [] });
    s.pon(W, N.H, N.s);
    nota.textContent = `En ${num(u, 1)} de los 36 pares demora más la oficina 1${W > 480 ? "" : " (en azul)"}: el ${pct(u / 36, 0)}. Con dos oficinas iguales sería la mitad. Abajo están los días de la oficina 1.`;
  };
  c.dibuja(pinta);
};

/** Los 924 repartos de doce parcelas en dos grupos de seis. */
export const permutacion: Figura = (c) => {
  const base = [5, 7, 10, 8, 6, 9, 7, 11, 6, 8, 10, 9], s = svg(c.raiz, "Diferencias que salen de los 924 repartos posibles"), nota = dice(c.raiz), m = mando(c.raiz, { rotulo: "Quintales que agrega la semilla", min: 0, max: 6, paso: 0.5, valor: 2, formato: (v) => num(v, 1), alMover: () => pinta() });
  casos([m], [["Nada", [0]], ["Dos quintales", [2]], ["Cinco", [5]]]);
  const grupos: number[] = []; for (let k = 0; k < 4096; k++) { let q = 0; for (let i = 0; i < 12; i++) q += (k >> i) & 1; if (q === 6) grupos.push(k); }
  const suyo = 0b010110010101; // Las seis parcelas que llevaron la semilla.
  const pinta = () => {
    const y = base.map((v, i) => v + ((suyo >> i) & 1 ? m.valor() : 0)), T = suma(y), dif = (k: number) => { let a = 0; for (let i = 0; i < 12; i++) if ((k >> i) & 1) a += y[i]; return a / 6 - (T - a) / 6; }, D = grupos.map(dif), obs = dif(suyo), q = D.filter((d) => d >= obs - 1e-9).length, W = s.ancho(), H = 236, pie = H - 46, k = 33, X = (v: number) => ((v + 6.6) / 13.2) * W, caja = Array<number>(k).fill(0), az = Array<number>(k).fill(0);
    D.forEach((d) => { const i = Math.min(k - 1, Math.max(0, Math.floor(((d + 6.6) / 13.2) * k))); caja[i]++; if (d >= obs - 1e-9) az[i]++; });
    const mx = Math.max(...caja), h = (v: number) => (v / mx) * (pie - 14), w = W / k;
    const N = conNotas(W, H, caja.map((v, i) => rec(i * w + 1, pie - h(v), w - 2, h(v), C.poblacion) + rec(i * w + 1, pie - h(az[i]), w - 2, h(az[i]), C.estimacion)).join("") + lin([0, pie], [W, pie]) + lin([X(obs), 4], [X(obs), pie], C.tinta, 3) + [-4, -2, 0, 2, 4].map((v) => txt(X(v), pie + 19, num(v), { a: "middle", t: 14 })).join("") + txt(W / 2, H - 4, "diferencia entre los dos grupos", { a: "middle", t: 14 }), { arriba: [{ q: [X(obs), 4], x: Math.min(W - 60, X(obs) + 70), t: `la observada: ${num(obs, 1)}` }] });
    s.pon(W, N.H, N.s);
    nota.textContent = `De los 924 repartos de las etiquetas, ${q} ${q === 1 ? "da" : "dan"} una diferencia como la observada o mayor: p = ${fijo(q / 924, 3)} hacia un lado.`;
  };
  c.dibuja(pinta);
};

/** El intervalo contra el margen: cuatro conclusiones. */
export const equivalencia: Figura = (c) => {
  const s = svg(c.raiz, "Intervalo al 90 % de la diferencia y margen de equivalencia"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const md = mando(g, { rotulo: "Diferencia observada", min: -5, max: 5, paso: 0.1, valor: 0.8, formato: (v) => num(v, 1), alMover: () => pinta() }), me = mando(g, { rotulo: "Error estándar", min: 0.2, max: 3, paso: 0.1, valor: 0.9, formato: (v) => num(v, 1), alMover: () => pinta() }), mm = mando(g, { rotulo: "Margen que no importaría", letra: "Δ", min: 0.5, max: 5, paso: 0.5, valor: 3, formato: (v) => num(v, 1), alMover: () => pinta() });
  casos([md, me, mm], [["Equivalentes", [0.8, 0.9, 3]], ["No se sabe", [0.8, 2, 3]], ["Distinta y chica", [1.5, 0.5, 3]], ["Distinta", [4, 0.7, 3]]]);
  const pinta = () => {
    const d = md.valor(), ee = me.valor(), D = mm.valor(), a = d - 1.645 * ee, b = d + 1.645 * ee, dentro = a > -D && b < D, cero = d - 1.96 * ee <= 0 && d + 1.96 * ee >= 0, W = s.ancho(), H = 150, X = (v: number) => 12 + ((v + 10) / 20) * (W - 24);
    const N = conNotas(W, H, rec(X(-D), 0, X(D) - X(-D), 112, C.poblacion) + lin([X(0), 0], [X(0), 112], C.tinta, 2, CORTADA) + [-D, D].map((v) => lin([X(v), 0], [X(v), 112], C.tinta, 3)).join("") + barra(X(a), X(b), X(d), 58) + lin([0, 112], [W, 112]) + [-8, -4, 0, 4, 8].map((v) => txt(X(v), 134, num(v), { a: "middle", t: 14 })).join(""), { arriba: [{ q: [X(-D), 0], x: X(-D) - 50, t: "margen" }, { q: [X(D), 0], x: X(D) + 50, t: "margen" }] });
    s.pon(W, N.H, N.s);
    nota.textContent = `Intervalo al 90 %: de ${num(a, 1)} a ${num(b, 1)}. ${dentro ? (cero ? "Cabe entero en el margen: se pueden dar por equivalentes." : "Hay una diferencia, y es menor que la que importaría.") : cero ? "Sale del margen y no se descarta el cero: no se sabe. No es lo mismo que equivalentes." : "Hay una diferencia y puede ser de las que importan."}`;
  };
  c.dibuja(pinta);
};

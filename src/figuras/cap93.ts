import { azar, num, Phi, suma } from "../comun/numeros";
import { C, casos, circ, dice, elige, el, filete, lin, mando, pol, quebrada, rec, svg, txt, type Figura, type P2 } from "./kit";
import { conNotas } from "./notas";

const BORDE = 'stroke="#fff" stroke-width="1.5"', NEGRO = "#15171b", CORTADA = 'stroke-dasharray="6 6"', FINO = 'stroke="#15171b" stroke-width="1.5"';
const serie = (n: number) => [...Array(n)].map((_, i) => i);

/** Los diez del ejemplo: mes y si salió. */
const CON = [[4, 1], [8, 1], [9, 0], [12, 0], [12, 0]], SIN = [[2, 1], [3, 1], [5, 1], [6, 1], [12, 0]];
const siguen = (g: number[][], t: number) => g.filter(([x]) => x >= t).length;
/** Escalones de la curva hasta el mes t. */
const escalones = (g: number[][], t: number) => {
  const P: P2[] = [[0, 1]]; let s = 1;
  for (const m of [...new Set(g.filter(([x, d]) => d && x <= t).map(([x]) => x))].sort((a, b) => a - b)) { P.push([m, s]); s *= 1 - g.filter(([x, d]) => d && x === m).length / siguen(g, m); P.push([m, s]); }
  P.push([t, s]); return P;
};

/** Salidas esperadas y ocurridas, mes por mes. */
export const compararCurvas: Figura = (c) => {
  const s = svg(c.raiz, "Dos curvas de permanencia y las salidas esperadas"), nota = dice(c.raiz), m = mando(c.raiz, { rotulo: "Hasta el mes", min: 1, max: 12, paso: 1, valor: 12, alMover: () => pinta() });
  const pinta = () => {
    const t = m.valor(), W = s.ancho(), H = 290, X = (x: number) => 56 + (x / 12) * (W - 64), Y = (p: number) => 148 - p * 134, M = [2, 3, 4, 5, 6, 8].filter((x) => x <= t);
    const esp = suma(M.map((x) => siguen(CON, x) / (siguen(CON, x) + siguen(SIN, x)))), oc = CON.filter(([x, d]) => d && x <= t).length, k = (W - 150) / 4;
    const curva = (g: number[][], col: string) => quebrada(escalones(g, t).map(([a, b]): P2 => [X(a), Y(b)]), col, 4);
    const barra = (y: number, r: string, v: number, col: string) => txt(0, y + 16, r, { t: 14 }) + rec(92, y, k * 4, 22, C.poblacion, filete) + (v ? rec(93, y + 1, k * v - 1, 20, col) : "") + txt(W, y + 17, num(v, 2), { a: "end", t: 15, w: 600 });
    const N = conNotas(W, H, rec(50, 8, W - 50, 144, C.poblacion) + [0, 0.5, 1].map((p) => txt(44, Y(p) + 5, `${100 * p} %`, { a: "end", t: 14 })).join("") + curva(SIN, C.estimacion) + curva(CON, NEGRO) + [0, 6, 12].map((x) => txt(X(x), 172, x ? `mes ${x}` : "0", { a: x === 12 ? "end" : "middle", t: 14 })).join("") + lin([0, 190], [20, 190], NEGRO, 4) + txt(26, 195, "con tutor", { t: 14 }) + lin([112, 190], [132, 190], C.estimacion, 4) + txt(138, 195, "sin tutor", { t: 14 }) + txt(0, 224, "Salidas con tutor", { t: 15, w: 600 }) + barra(234, "esperadas", esp, C.claro) + barra(262, "ocurridas", oc, C.muestra), {});
    s.pon(W, N.H, N.s);
    nota.textContent = M.length ? `Si el tutor diera igual, se esperarían ${num(esp, 2)} salidas en su grupo. Hubo ${oc}.` : "Todavía no salió nadie.";
  };
  c.dibuja(pinta);
};

/** El área debajo de cada curva hasta el plazo. */
export const tiempoRestringido: Figura = (c) => {
  const s = svg(c.raiz, "Área debajo de cada curva hasta el plazo"), nota = dice(c.raiz), m = mando(c.raiz, { rotulo: "Plazo, en meses", min: 1, max: 12, paso: 1, valor: 12, alMover: () => pinta() });
  const area = (g: number[][], t: number) => { const E = escalones(g, t); return suma(E.slice(1).map(([x, y], i) => (x - E[i][0]) * y)); };
  const pinta = () => {
    const t = m.valor(), W = s.ancho(), H = 268, X = (x: number) => 2 + (x / 12) * (W - 4);
    const panel = (y: number, r: string, g: number[][], col: string) => { const Y = (p: number) => y + 100 - p * 74, a = area(g, t); return txt(0, y + 14, r, { t: 15, w: 600 }) + txt(W, y + 14, `${num(a, 1)} ${a === 1 ? "mes" : "meses"}`, { a: "end", t: 15, w: 700 }) + rec(1, y + 25, W - 2, 76, C.poblacion, filete) + pol([[X(0), Y(0)], ...escalones(g, t).map(([a2, b]): P2 => [X(a2), Y(b)]), [X(t), Y(0)]], col); };
    const N = conNotas(W, H, panel(0, "Con tutor", CON, C.muestra) + panel(120, "Sin tutor", SIN, C.estimacion) + [20, 140].map((y) => lin([X(t), y], [X(t), y + 86], C.real, 3)).join("") + [0, 6, 12].map((x) => txt(X(x), 246, x ? `mes ${x}` : "0", { a: x === 12 ? "end" : x ? "middle" : "start", t: 14 })).join("") + txt(0, 266, "en rojo, el plazo", { t: 14 }), {}), d = area(CON, t) - area(SIN, t);
    s.pon(W, N.H, N.s);
    nota.textContent = d < 0.05 ? "Hasta aquí nadie salió: los dos grupos van iguales." : `En ${t} meses, con tutor se quedan ${num(d, 1)} más en promedio. Con otro plazo cambia.`;
  };
  c.dibuja(pinta);
};

/** Cien alumnos, año por año. */
export const duracionPeriodos: Figura = (c) => {
  const s = svg(c.raiz, "Alumnos que siguen cada año de la secundaria"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const ma = mando(g, { rotulo: "Año difícil", min: 1, max: 5, paso: 1, valor: 3, alMover: () => pinta() }), mr = mando(g, { rotulo: "Riesgo de ese año", min: 0, max: 40, paso: 5, valor: 15, formato: (v) => `${v} %`, alMover: () => pinta() });
  casos([ma, mr], [["El ejemplo", [3, 15]], ["Todos iguales", [3, 10]], ["Año crítico", [1, 30]]]);
  const pinta = () => {
    const a = ma.valor(), r = mr.valor() / 100, W = s.ancho(), H = 262, w = W / 5, k = 1.7, P = [100]; for (let i = 1; i <= 5; i++) P.push(P[i - 1] * (1 - (i === a ? r : 0.1)));
    const N = conNotas(W, H, serie(5).map((i) => rec(i * w + 3, 196 - P[i] * k, w - 6, (P[i] - P[i + 1]) * k, C.estimacion) + rec(i * w + 3, 196 - P[i + 1] * k, w - 6, P[i + 1] * k, C.poblacion, FINO) + txt((i + 0.5) * w, 190, num(P[i + 1], 0), { a: "middle", t: 15, w: 700 }) + txt((i + 0.5) * w, 215, i + 1, { a: "middle", t: 14 })).join("") + lin([0, 196], [W, 196]) + txt(W, 236, "año", { a: "end", t: 14 }) + rec(0, 244, 13, 13, C.estimacion) + txt(19, 256, "se van ese año", { t: 14 }) + rec(136, 244, 13, 13, C.poblacion, FINO) + txt(155, 256, "siguen, de 100", { t: 14 }), {}), se = P[a - 1] - P[a];
    s.pon(W, N.H, N.s);
    nota.textContent = `Terminan ${num(P[5], 0)} de cada 100. En el año ${a} se van ${num(se, 0)}, que son el ${mr.valor()} % de los ${num(P[a - 1], 0)} que lo empezaron.`;
  };
  c.dibuja(pinta);
};

/** Episodios de cinco niños y su promedio acumulado. */
export const hechoRepetido: Figura = (c) => {
  const D: [string, number[], number][] = [["Ana", [2, 5, 9], 12], ["Beto", [], 12], ["Caro", [4], 6], ["Dani", [5, 8], 10], ["Eva", [3], 12]];
  const s = svg(c.raiz, "Episodios de cada niño y promedio acumulado"), nota = dice(c.raiz), m = mando(c.raiz, { rotulo: "Hasta el mes", min: 0, max: 12, paso: 1, valor: 12, alMover: () => pinta() });
  const ev = D.flatMap((d) => d[1]).sort((a, b) => a - b), en = (t: number) => D.filter((d) => d[2] >= t).length;
  const pinta = () => {
    const t = m.valor(), W = s.ancho(), H = 294, X = (x: number) => 48 + (x / 12) * (W - 58), Y = (v: number) => 262 - v * 60, P: P2[] = [[0, 0]]; let v = 0;
    for (const e of ev.filter((e2) => e2 <= t)) { P.push([e, v]); v += 1 / en(e); P.push([e, v]); }
    P.push([t, v]);
    const N = conNotas(W, H, rec(42, 4, W - 42, 134, C.poblacion) + D.map(([n, E, f], i) => { const y = 20 + i * 26; return txt(0, y + 5, n, { t: 14 }) + lin([X(0), y], [X(Math.min(f, 12)), y], C.tinta, 2) + (f < 12 ? lin([X(f), y - 7], [X(f), y + 7], C.tinta, 3) : "") + E.map((e) => circ(X(e), y, 7, e <= t ? C.muestra : C.poblacion, e <= t ? BORDE : FINO)).join(""); }).join("") + rec(42, 158, W - 42, 106, C.poblacion) + [0, 1].map((k) => txt(36, Y(k) + 5, k, { a: "end", t: 14 })).join("") + lin([42, Y(1)], [W, Y(1)], C.tinta, 0.7) + quebrada(P.map(([a, b]): P2 => [X(a), Y(b)]), C.estimacion, 4) + lin([X(t), 4], [X(t), 138], C.real, 2.5) + lin([X(t), 158], [X(t), 264], C.real, 2.5) + [0, 6, 12].map((x) => txt(X(x), 286, x ? `mes ${x}` : "0", { a: x === 12 ? "end" : "middle", t: 14 })).join(""), {});
    s.pon(W, N.H, N.s);
    nota.textContent = `Hasta el mes ${t} van ${num(v, 2)} episodios por niño. ${t > 6 ? `Quedan ${en(t)} en observación: entre ellos se divide.` : "Los cinco siguen en observación."}`;
  };
  c.dibuja(pinta);
};

/** Cien personas y las que el padrón no ve. */
export const entradaTardia: Figura = (c) => {
  const s = svg(c.raiz, "Cien personas que ingresaron al programa"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const ma = mando(g, { rotulo: "Se van antes del registro", min: 0, max: 80, paso: 5, valor: 40, formato: (v) => `${v} de 100`, alMover: () => pinta() }), mb = mando(g, { rotulo: "Se van después, de los que quedan", min: 0, max: 100, paso: 5, valor: 50, formato: (v) => `${v} %`, alMover: () => pinta() });
  casos([ma, mb], [["El ejemplo", [40, 50]], ["Registro desde el inicio", [0, 70]]]);
  const pinta = () => {
    const a = ma.valor(), q = 100 - a, r = Math.round((q * (100 - mb.valor())) / 100), W = s.ancho(), H = 226, w = W / 20, d = Math.min(w - 3, 24);
    const N = conNotas(W, H, serie(100).map((i) => circ((i % 20) * w + w / 2, 16 + Math.floor(i / 20) * 28, d / 2, i < r ? C.muestra : i < q ? C.estimacion : C.poblacion, i < q ? "" : FINO)).join("") + circ(8, 158, 7, C.muestra) + txt(22, 163, `siguen al año: ${r}`, { t: 14 }) + circ(8, 184, 7, C.estimacion) + txt(22, 189, `se fueron, y el registro lo vio: ${q - r}`, { t: 14 }) + circ(8, 210, 6.5, C.poblacion, FINO) + txt(22, 215, `se fueron antes del registro: ${a}`, { t: 14 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = a ? `El registro dice que sigue el ${num((100 * r) / q, 0)} %. De todos los que ingresaron, sigue el ${r} %.` : `El registro vio a todos: sigue el ${r} %.`;
  };
  c.dibuja(pinta);
};

/** Cuatro horas en la puerta de una posta. */
export const llegadas: Figura = (c) => {
  let que: "todos" | "graves" | "citas" = "todos"; const r = azar(12), E = serie(120).map(() => [-Math.log(1 - r()), r()]);
  const s = svg(c.raiz, "Llegadas durante cuatro horas"), nota = dice(c.raiz);
  elige(c.raiz, [["todos", "Todos"], ["graves", "Solo graves"], ["citas", "Con citas"]] as const, que, (v) => { que = v; pinta(); }, "Pacientes");
  const m = mando(c.raiz, { rotulo: "Llegan por hora", letra: "λ", min: 2, max: 15, paso: 1, valor: 6, alMover: () => pinta() });
  const pinta = () => {
    const l = m.valor(), T: [number, boolean][] = []; let t = que === "citas" ? 0.5 / l : 0;
    for (const [e, u] of E) { if (que !== "citas") t += e / l; if (t >= 4) break; T.push([t, que !== "citas" && u < 0.25]); if (que === "citas") t += 1 / l; }
    const V = que === "graves" ? T.filter((x) => x[1]) : T, G = V.slice(1).map((x, i) => (x[0] - V[i][0]) * 60), W = s.ancho(), H = 226, X = (h: number) => 60 + (h % 1) * (W - 70), Y = (h: number) => 24 + Math.floor(h) * 42;
    const N = conNotas(W, H, serie(4).map((h) => rec(52, 6 + h * 42, W - 52, 36, C.poblacion) + txt(0, 29 + h * 42, `hora ${h + 1}`, { t: 14 })).join("") + V.map(([h, gr]) => circ(X(h), Y(h), 7, gr ? C.estimacion : C.muestra, BORDE)).join("") + [0, 30, 60].map((k) => txt(k === 60 ? W : k ? X(0.5) : 54, 192, k ? `${k} min` : "0", { a: k === 60 ? "end" : k ? "middle" : "start", t: 14 })).join("") + (que === "citas" ? "" : circ(8, 214, 7, C.estimacion) + txt(21, 219, "grave", { t: 14 })) + (que === "todos" ? circ(84, 214, 7, C.muestra) + txt(97, 219, "leve", { t: 14 }) : ""), {});
    s.pon(W, N.H, N.s);
    nota.textContent = que === "citas" ? `Con citas llega uno cada ${num(60 / l, 0)} minutos. Eso exige organizarlos.` : G.length < 2 ? "Con tan pocos casos hay horas enteras sin ninguno." : `Entre dos llegadas pasaron desde ${num(Math.min(...G), 1)} hasta ${num(Math.max(...G), 0)} minutos, sin que nadie las organizara.`;
  };
  c.dibuja(pinta);
};

/** Quiénes ingresan y a quiénes se encuentra. */
export const inspeccion: Figura = (c) => {
  const s = svg(c.raiz, "Estadías que ingresan y estadías que se encuentran en una visita"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const ml = mando(g, { rotulo: "Noches de una estadía larga", min: 2, max: 30, paso: 1, valor: 14, alMover: () => pinta() }), mp = mando(g, { rotulo: "Estadías largas, de cada 100", min: 5, max: 95, paso: 5, valor: 50, alMover: () => pinta() });
  casos([ml, mp], [["El albergue", [14, 50]], ["Pocas muy largas", [30, 10]], ["Todas iguales", [2, 50]]]);
  const pinta = () => {
    const l = ml.valor(), p = mp.valor() / 100, mu = 2 * (1 - p) + l * p, q = (l * p) / mu, v = 2 * (1 - q) + l * q, W = s.ancho(), H = 216;
    const barra = (y: number, r: string, x: number, m: number) => txt(0, y + 14, r, { t: 15, w: 600 }) + txt(W, y + 14, `${num(m, 1)} noches`, { a: "end", t: 15, w: 700 }) + rec(1, y + 24, W - 2, 48, C.poblacion, filete) + rec(2, y + 25, (W - 4) * x, 46, C.muestra) + (x < 0.15 ? "" : txt(2 + ((W - 4) * x) / 2, y + 54, `${num(100 * x, x > 0.99 ? 1 : 0)} %`, { a: "middle", t: 15, w: 700, color: "#fff" }));
    const N = conNotas(W, H, barra(0, "Ingresan", p, mu) + barra(92, "Se encuentran hoy", q, v) + rec(0, 186, 13, 13, C.muestra) + txt(19, 198, "larga", { t: 14 }) + rec(74, 186, 13, 13, C.poblacion, FINO) + txt(93, 198, "de 2 noches", { t: 14 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = l === 2 ? "Si todas duran lo mismo, la visita encuentra lo mismo que ingresa." : `Una estadía de ${l} noches se puede encontrar ${num(l / 2, 1)} veces más que una de 2. El promedio sube de ${num(mu, 1)} a ${num(v, 1)}.`;
  };
  c.dibuja(pinta);
};

/** Riesgo que se junta mientras dura una obra. */
export const periodoRetorno: Figura = (c) => {
  const TS = [10, 20, 50, 100, 200, 500], s = svg(c.raiz, "Probabilidad de ver al menos una crecida"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const mt = mando(g, { rotulo: "Crecida de", min: 0, max: 5, paso: 1, valor: 3, formato: (v) => `${TS[v]} años`, alMover: () => pinta() }), mn = mando(g, { rotulo: "Años de uso", letra: "n", min: 1, max: 100, paso: 1, valor: 30, alMover: () => pinta() });
  casos([mt, mn], [["La posta", [3, 30]], ["Un siglo", [3, 100]], ["El puente", [2, 25]]]);
  const pinta = () => {
    const T = TS[mt.valor()], n = mn.valor(), R = (x: number) => 1 - (1 - 1 / T) ** x, W = s.ancho(), H = 244, X = (x: number) => 56 + (x / 100) * (W - 68), Y = (p: number) => 196 - p * 178;
    const N = conNotas(W, H, rec(48, 10, W - 48, 190, C.poblacion) + [0, 0.5, 1].map((p) => txt(42, Y(p) + 5, `${100 * p} %`, { a: "end", t: 14 })).join("") + lin([48, Y(0.5)], [W, Y(0.5)], C.tinta, 0.7) + pol([[X(0), Y(0)], ...serie(41).map((i): P2 => [X((i * n) / 40), Y(R((i * n) / 40))]), [X(n), Y(0)]], C.claro) + quebrada(serie(101).map((x): P2 => [X(x), Y(R(x))]), NEGRO, 3) + circ(X(n), Y(R(n)), 9, C.estimacion, BORDE) + [0, 50, 100].map((x) => txt(X(x), 220, x, { a: x === 100 ? "end" : "middle", t: 14 })).join("") + txt(W, 240, "años", { a: "end", t: 14 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = `En ${n} ${n === 1 ? "año" : "años"} hay ${num(100 * R(n), R(n) < 0.1 ? 1 : 0)} % de ver al menos una. Cada año, por separado, ${num(100 / T, 1)} %.`;
  };
  c.dibuja(pinta);
};

/** La campana y la forma de los máximos. */
export const maximosAnuales: Figura = (c) => {
  const TS = [2, 5, 10, 25, 50, 100, 200], s = svg(c.raiz, "Lluvia más fuerte de cada año, con dos formas"), nota = dice(c.raiz), m = mando(c.raiz, { rotulo: "Se pasa una vez cada", letra: "T", min: 0, max: 6, paso: 1, valor: 4, formato: (v) => `${TS[v]} años`, alMover: () => pinta() });
  const b = (20 * Math.sqrt(6)) / Math.PI, u = 80 - 0.5772157 * b, gum = (x: number) => { const z = (x - u) / b; return Math.exp(-z - Math.exp(-z)) / b; }, cam = (x: number) => Math.exp(-(((x - 80) / 20) ** 2) / 2) / (20 * Math.sqrt(2 * Math.PI));
  const pinta = () => {
    const T = TS[m.valor()], xg = u - b * Math.log(-Math.log(1 - 1 / T)), W = s.ancho(), H = 262, X = (x: number) => 4 + ((x - 20) / 150) * (W - 8), Y = (d: number) => 172 - d * 6400; let a = 0, z = 6; for (let i = 0; i < 50; i++) { const k = (a + z) / 2; if (Phi(k) < 1 - 1 / T) a = k; else z = k; }
    const xc = 80 + 20 * a, P = (f: (x: number) => number, i0: number, i1: number) => serie(61).map((i): P2 => { const x = i0 + ((i1 - i0) * i) / 60; return [X(x), Y(f(x))]; });
    const N = conNotas(W, H, rec(1, 8, W - 2, 164, C.poblacion, filete) + pol([[X(xg), Y(0)], ...P(gum, xg, 170), [X(170), Y(0)]], C.claro) + quebrada(P(cam, 20, 170), C.tinta, 2.5, CORTADA) + quebrada(P(gum, 20, 170), NEGRO, 4) + lin([X(xg), 60], [X(xg), 180], C.estimacion, 4) + lin([X(xc), 60], [X(xc), 180], C.tinta, 2.5, CORTADA) + [20, 70, 120, 170].map((x) => txt(X(x), 198, x, { a: x === 20 ? "start" : x === 170 ? "end" : "middle", t: 14 })).join("") + txt(W, 217, "milímetros", { a: "end", t: 14 }) + lin([0, 232], [22, 232], NEGRO, 4) + txt(28, 237, "Gumbel, y su nivel en azul", { t: 14 }) + lin([0, 253], [22, 253], C.tinta, 2.5, CORTADA) + txt(28, 258, "campana, y su nivel", { t: 14 }), {}), d = xg - xc;
    s.pon(W, N.H, N.s);
    nota.textContent = `Una vez cada ${T} años se pasan los ${num(xg, 0)} milímetros. La campana diría ${num(xc, 0)}${d > 3 ? ": se queda corta" : ""}.`;
  };
  c.dibuja(pinta);
};

/** Un corte que se mueve por la serie. */
export const quiebreSerie: Figura = (c) => {
  let que: "nada" | "cambio" = "nada"; const r = azar(175), Z = serie(40).map(() => Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(2 * Math.PI * r()));
  const s = svg(c.raiz, "Serie mensual y valor de cada corte posible"), nota = dice(c.raiz);
  elige(c.raiz, [["nada", "No cambió nada"], ["cambio", "Bajó en el mes 20"]] as const, que, (v) => { que = v; pinta(); }, "Serie");
  const m = mando(c.raiz, { rotulo: "Corte después del mes", min: 6, max: 34, paso: 1, valor: 20, alMover: () => pinta() });
  const pinta = () => {
    const D = Z.map((z, i) => 100 + 8 * z - (que === "cambio" && i >= 20 ? 10 : 0)), k = m.valor(), prom = (a: number[]) => suma(a) / a.length;
    const T = (q: number) => { const a = D.slice(0, q), b = D.slice(q), x = prom(a), y = prom(b), v = (suma(a.map((d) => (d - x) ** 2)) + suma(b.map((d) => (d - y) ** 2))) / 38; return Math.abs(x - y) / Math.sqrt(v * (1 / q + 1 / (40 - q))); };
    const V = serie(29).map((i): P2 => [i + 6, T(i + 6)]), mejor = V.reduce((a, b) => (b[1] > a[1] ? b : a)), t = T(k), W = s.ancho(), H = 312, X = (i: number) => 48 + ((i - 0.5) / 40) * (W - 54), Y = (v: number) => 74 - (v - 96) * 1.75, U = (v: number) => 262 - v * 17, x0 = prom(D.slice(0, k)), x1 = prom(D.slice(k));
    const N = conNotas(W, H, rec(42, 4, W - 42, 134, C.poblacion) + [80, 100, 120].map((v) => txt(36, Y(v) + 5, v, { a: "end", t: 14 })).join("") + D.map((d, i) => circ(X(i + 1), Y(d), 4, C.muestra)).join("") + lin([X(1), Y(x0)], [X(k + 0.5), Y(x0)], C.estimacion, 4) + lin([X(k + 0.5), Y(x1)], [X(40), Y(x1)], C.estimacion, 4) + lin([X(k + 0.5), 4], [X(k + 0.5), 138], C.tinta, 1.5, CORTADA) + txt(0, 162, "Valor de cada corte", { t: 15, w: 600 }) + rec(42, 172, W - 42, 92, C.poblacion) + [2, 3].map((v) => txt(36, U(v) + (v === 3 ? 1 : 8), v, { a: "end", t: 14 }) + lin([42, U(v)], [W, U(v)], C.real, v === 3 ? 3 : 1.5, v === 3 ? "" : CORTADA)).join("") + quebrada(V.map(([i, v]): P2 => [X(i + 0.5), U(v)]), NEGRO, 3) + circ(X(k + 0.5), U(t), 7, C.estimacion, BORDE) + [1, 20, 40].map((i) => txt(X(i), 284, i, { a: i === 40 ? "end" : i === 1 ? "start" : "middle", t: 14 })).join("") + txt(W, 304, "mes", { a: "end", t: 14 }) + txt(0, 304, "en rojo, los límites 2 y 3", { t: 14 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = `Este corte vale ${num(t, 1)}. El mayor está en el mes ${mejor[0]} y vale ${num(mejor[1], 1)}: ${mejor[1] > 3 ? "pasa el límite aunque se haya buscado." : mejor[1] > 2 ? "pasa de 2, y aquí no cambió nada." : "no alcanza."}`;
  };
  c.dibuja(pinta);
};

/** Visitas que deja una campaña, mes a mes. */
export const efectoRepartido: Figura = (c) => {
  let que: "uno" | "siempre" = "uno"; const B = [40, 60, 30, 0, 0, 0];
  const s = svg(c.raiz, "Visitas de más en cada mes"), nota = dice(c.raiz);
  elige(c.raiz, [["uno", "Campaña de un mes"], ["siempre", "Campaña permanente"]] as const, que, (v) => { que = v; pinta(); }, "Campaña");
  const m = mando(c.raiz, { rotulo: "Se mide hasta el mes", min: 1, max: 6, paso: 1, valor: 1, alMover: () => pinta() });
  const pinta = () => {
    const D = que === "uno" ? B : B.map((_, i) => suma(B.slice(0, i + 1))), t = m.valor(), W = s.ancho(), H = 224, w = W / 6, k = 1.2, va = suma(D.slice(0, t));
    const N = conNotas(W, H, D.map((v, i) => rec(i * w + 4, 176 - v * k, w - 8, v * k, i < t ? C.estimacion : C.poblacion, i < t ? "" : FINO) + txt((i + 0.5) * w, 170 - v * k, v, { a: "middle", t: 15, w: 600 }) + txt((i + 0.5) * w, 196, i + 1, { a: "middle", t: 14 })).join("") + lin([0, 176], [W, 176]) + txt(0, 219, "mes, con las visitas que agrega", { t: 14 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = que === "uno" ? (t < 3 ? `Se ven ${va} visitas de las 130 que deja: el ${num(va / 1.3, 0)} %.` : "Se ven las 130 visitas completas.") : t < 3 ? `Este mes suma ${D[t - 1]}. Todavía le falta para llegar a 130 por mes.` : "Desde el tercer mes suma 130 por mes y ahí se queda.";
  };
  c.dibuja(pinta);
};

/** Tres pronósticos, su promedio y lo que ocurrió. */
export const combinarPronosticos: Figura = (c) => {
  const s = svg(c.raiz, "Tres pronósticos, su promedio y lo que ocurrió"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const M = [90, 100, 125].map((v, i) => mando(g, { rotulo: `Método ${"ABC"[i]}`, min: 80, max: 140, paso: 1, valor: v, alMover: () => pinta() }));
  casos(M, [["El ejemplo", [90, 100, 125]], ["Todos cortos", [88, 92, 95]], ["Uno muy malo", [108, 111, 140]]]);
  const pinta = () => {
    const f = M.map((m) => m.valor()), p = suma(f) / 3, E = f.map((v) => Math.abs(v - 110)), W = s.ancho(), H = 226, X = (v: number) => 24 + ((v - 80) / 60) * (W - 32);
    const fila = (y: number, r: string, v: number, col: string) => txt(0, y + 5, r, { t: 15, w: 600 }) + (Math.abs(v - 110) > 0.2 ? lin([X(v), y], [X(110), y], col, 5) : "") + circ(X(v), y, 9, col, BORDE);
    const N = conNotas(W, H, rec(18, 4, W - 18, 172, C.poblacion) + lin([X(110), 4], [X(110), 182], C.real, 4) + f.map((v, i) => fila(26 + i * 38, "ABC"[i], v, C.muestra)).join("") + fila(148, "", p, C.estimacion) + [80, 140].map((v) => txt(X(v), 198, v, { a: v === 140 ? "end" : "middle", t: 14 })).join("") + txt(X(110), 198, "110", { a: "middle", t: 15, w: 700 }) + circ(9, 216, 7, C.estimacion) + txt(22, 221, "promedio", { t: 14 }) + lin([104, 216], [124, 216], C.real, 4) + txt(130, 221, "lo que ocurrió", { t: 14 }), {}), e = Math.abs(p - 110), t = suma(E) / 3;
    s.pon(W, N.H, N.s);
    nota.textContent = `El promedio falla por ${num(e, 1)}. Un método cualquiera, por ${num(t, 1)}. ${t - e < 0.05 ? "Fallan hacia el mismo lado: nada se compensa." : "Se compensan los que fallan hacia lados distintos."}`;
  };
  c.dibuja(pinta);
};

/** Quién cede para que todo sume. */
export const pronosticosSuman: Figura = (c) => {
  const s = svg(c.raiz, "Ajuste de tres distritos y un total"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz), D = [40, 35, 30];
  const mt = mando(g, { rotulo: "Varianza del total", min: 0, max: 100, paso: 5, valor: 25, alMover: () => pinta() }), mc = mando(g, { rotulo: "Varianza del distrito C", min: 1, max: 60, paso: 1, valor: 12, alMover: () => pinta() });
  casos([mt, mc], [["El ejemplo", [25, 12]], ["Total seguro", [0, 12]], ["C muy incierto", [25, 60]]]);
  const pinta = () => {
    const v = [4, 9, mc.valor()], vt = mt.valor(), S = suma(v) + vt, A = D.map((d, i) => d + (15 * v[i]) / S), T = 120 - (15 * vt) / S, W = s.ancho(), H = 230, l = W - 108;
    const fila = (y: number, r: string, a: number, b: number, tope: number) => txt(0, y + 21, r, { t: 15, w: 600 }) + rec(50, y, l, 30, C.poblacion, filete) + rec(51, y + 1, ((l - 2) * a) / tope, 28, C.claro) + rec(51, y + 7, ((l - 2) * b) / tope, 16, C.estimacion) + txt(W, y + 21, num(b, 1), { a: "end", t: 15, w: 700 });
    const N = conNotas(W, H, D.map((d, i) => fila(4 + i * 42, "ABC"[i], d, A[i], 60)).join("") + lin([0, 134], [W, 134], C.tinta, 1.5) + fila(146, "Total", 120, T, 130) + rec(0, 206, 13, 13, C.claro) + txt(19, 218, "por separado", { t: 14 }) + rec(124, 206, 13, 13, C.estimacion) + txt(143, 218, "acordado", { t: 14 }), {}), mx = Math.max(vt, ...v);
    s.pon(W, N.H, N.s);
    nota.textContent = `Los tres suman ${num(suma(A), 1)}, igual que el total. ${mx === vt ? "El que más cede es el total" : `El que más cede es ${"ABC"[v.indexOf(mx)]}`}, porque es el más incierto.`;
  };
  c.dibuja(pinta);
};

/** Un año de pedidos y lo que se guarda. */
export const demandaIntermitente: Figura = (c) => {
  const D = [0, 0, 4, 0, 0, 0, 6, 0, 5, 0, 0, 0], s = svg(c.raiz, "Pedidos de cada mes y frascos guardados"), nota = dice(c.raiz), m = mando(c.raiz, { rotulo: "Frascos que se guardan", min: 0, max: 8, paso: 1, valor: 2, alMover: () => pinta() });
  casos([m], [["El ritmo mensual", [2]], ["Un pedido promedio", [5]], ["El mayor pedido", [6]]]);
  const pinta = () => {
    const g = m.valor(), W = s.ancho(), H = 240, w = (W - 26) / 12, Y = (v: number) => 176 - v * 19, ok = D.filter((d) => d && d <= g).length;
    const N = conNotas(W, H, rec(24, 10, W - 24, 166, C.poblacion) + [0, 4, 8].map((v) => txt(17, Y(v) + 5, v, { a: "end", t: 14 })).join("") + D.map((d, i) => (d ? rec(26 + i * w + 2, Y(Math.min(d, g)), w - 4, Math.min(d, g) * 19, C.muestra) + (d > g ? rec(26 + i * w + 2, Y(d), w - 4, (d - g) * 19, C.real) : "") : "")).join("") + lin([24, Y(g)], [W, Y(g)], C.estimacion, 3) + lin([24, 176], [W, 176]) + [1, 6, 12].map((i) => txt(26 + (i - 0.5) * w, 196, i, { a: "middle", t: 14 })).join("") + txt(W, 214, "mes", { a: "end", t: 14 }) + rec(0, 222, 13, 13, C.muestra) + txt(19, 234, "se entrega", { t: 14 }) + rec(108, 222, 13, 13, C.real) + txt(127, 234, "falta", { t: 14 }) + lin([178, 229], [198, 229], C.estimacion, 3) + txt(204, 234, "se guarda", { t: 14 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = ok === 3 ? `Con ${g} se cubren los tres pedidos del año.` : ok ? `Con ${g} se ${ok === 1 ? "cubre uno" : "cubren dos"} de los tres pedidos.` : `Con ${g} no se cubre completo ningún pedido.`;
  };
  c.dibuja(pinta);
};

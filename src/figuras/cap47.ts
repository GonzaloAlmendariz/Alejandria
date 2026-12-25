import { azar, fijo, normal, num } from "../comun/numeros";
import { C, casos, circ, cuenta, dato, dice, el, elige, filete, flecha, lin, mando, quebrada, rec, recuerda, svg, txt, type Figura, type P2 } from "./kit";

const pc = (v: number) => `${Math.round(v * 100)} %`;
const dos = (v: number) => Math.round(v * 100) / 100;
const signo = (v: number, d = 0) => (v < 0 ? "−" : "") + num(Math.abs(v), d);

/** Los cuatro grupos: si las dos líneas no son paralelas, un cambio influye en el otro. */
export const disenoFactorial: Figura = (c) => {
  let a = 6, x = 6;
  const s = svg(c.raiz, "Asistencia en los cuatro grupos, con y sin mensaje, con y sin pasaje"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const ma = mando(g, { rotulo: "Efecto del mensaje solo", letra: "β_1", min: 0, max: 14, paso: 1, valor: a, alMover: (v) => { a = v; pinta(); } });
  const mx = mando(g, { rotulo: "Lo extra si van los dos", letra: "β_12", min: -14, max: 14, paso: 2, valor: x, formato: (v) => signo(v), alMover: (v) => { x = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), H = 230, x1 = 90, x2 = W - 122, Y = (v: number) => H - 30 - ((v - 34) / 44) * (H - 46), sin: P2[] = [[x1, Y(40)], [x2, Y(48)]], con: P2[] = [[x1, Y(40 + a)], [x2, Y(48 + a + x)]], junto = Math.abs(sin[1][1] - con[1][1]) < 20;
    const punto = (p: P2, col: string, v: number, der: boolean, n = "") => circ(p[0], p[1], 7, col, filete) + txt(p[0] + (der ? 14 : -14), p[1] + 6, `${v} %${n}`, { a: der ? "start" : "end", w: 600 });
    s.pon(W, H, txt(x1, H - 4, "sin pasaje", { a: "middle" }) + txt(x2, H - 4, "con pasaje", { a: "middle" }) + lin([x1, 8], [x1, H - 24], C.tinta, 1.4, 'stroke-dasharray="3 6"') + lin([x2, 8], [x2, H - 24], C.tinta, 1.4, 'stroke-dasharray="3 6"') + quebrada(sin, "#fff", 5) + quebrada(con, C.estimacion, 5) + (a < 3 ? "" : punto(sin[0], C.poblacion, 40, false)) + punto(con[0], C.estimacion, 40 + a, false) + (junto && a + x !== 0 ? circ(sin[1][0], sin[1][1], 7, C.poblacion, filete) : punto(sin[1], C.poblacion, 48, true)) + punto(con[1], C.estimacion, 48 + a + x, true));
    cuenta(c.raiz, `= ${dato(ma, a)} + ${x < 0 ? `(${dato(mx, signo(x))})` : dato(mx, x)} / 2 = <b>${signo(a + x / 2, 0)}</b>`);
    nota.textContent = `En azul, con mensaje; en blanco, sin él. El mensaje suma ${signo(a)} sin pasaje y ${signo(a + x)} con pasaje. ${x === 0 ? "Las líneas son paralelas: no se influyen." : x > 0 ? "Juntos rinden más que la suma." : "Uno reemplaza en parte al otro."}`;
  };
  casos([ma, mx], [["Se refuerzan", [6, 6]], ["No se influyen", [6, 0]], ["Se reemplazan", [8, -8]]]);
  c.dibuja(pinta);
};

/** La gente que hace falta con dos grupos separados y si cada persona prueba las dos versiones. */
export const disenoCruzado: Figura = (c) => {
  let n = 400, r = 0.6;
  const s = svg(c.raiz, "Personas necesarias con dos grupos separados y con diseño cruzado"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const mn = mando(g, { rotulo: "Gente con dos grupos", letra: "n_p", min: 100, max: 600, paso: 20, valor: n, alMover: (v) => { n = v; pinta(); } });
  const mr = mando(g, { rotulo: "Parecido entre sus dos datos", letra: "ρ", min: 0, max: 0.9, paso: 0.05, valor: r, formato: (v) => fijo(v), alMover: (v) => { r = dos(v); pinta(); } });
  const pinta = () => {
    const W = s.ancho(), q = (n * (1 - r)) / 2, p = Math.min(22, (W - 6) / 15), nube = (k: number, y: number, media: boolean) => [...Array(Math.max(1, Math.ceil(k / 10 - 1e-9)))].map((_, i) => { const x = 4 + ((i % 15) + 0.5) * p, z = y + (Math.floor(i / 15) + 0.5) * p; return circ(x, z, p * 0.38, media || i % 2 ? C.muestra : C.poblacion, filete) + (media ? `<path d="M${x} ${z - p * 0.38} A${p * 0.38} ${p * 0.38} 0 0 1 ${x} ${z + p * 0.38} Z" fill="#fff"/>` : ""); }).join(""), y2 = 24 + 4 * p + 34;
    s.pon(W, y2 + 10 + 2 * p + 4, txt(2, 16, `Dos grupos separados: ${n}`, { w: 600 }) + nube(n, 24, false) + txt(2, y2, `Cada persona prueba las dos: ${num(Math.ceil(q - 1e-9), 0)}`, { w: 600 }) + nube(q, y2 + 8, true));
    cuenta(c.raiz, `= ${dato(mn, n)} × (1 − ${dato(mr, fijo(r))}) / 2 = <b>${num(dos(q), 1)}</b>`);
    nota.textContent = `Cada círculo son 10 personas. Con los dos colores, prueban las dos versiones. Hace falta el ${num(Math.round((50 * (1 - r)) * 10) / 10, 1)} % de la gente.`;
  };
  casos([mn, mr], [["Nada parecidos", [400, 0]], ["El ejemplo", [400, 0.6]], ["Muy parecidos", [400, 0.9]]]);
  c.dibuja(pinta);
};

/** Sesenta pruebas sin ninguna diferencia real, revisadas varias veces. */
export const mirarAntes: Figura = (c) => {
  let K = 10, a = 0.05;
  const s = svg(c.raiz, "Recorrido de sesenta pruebas sin diferencia real y sus límites"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz), guarda = recuerda<number[][]>();
  const mk = mando(g, { rotulo: "Revisiones", letra: "K", min: 1, max: 20, paso: 1, valor: K, alMover: (v) => { K = v; pinta(); } });
  const ma = mando(g, { rotulo: "Riesgo en cada revisión", letra: "α_k", min: 0.005, max: 0.05, paso: 0.005, valor: a, formato: (v) => `${num(Math.round(v * 1000) / 10, 1)} %`, alMover: (v) => { a = Math.round(v * 1000) / 1000; pinta(); } });
  const Z: Record<string, number> = { "0.005": 2.807, "0.01": 2.576, "0.015": 2.432, "0.02": 2.326, "0.025": 2.241, "0.03": 2.17, "0.035": 2.108, "0.04": 2.054, "0.045": 2.005, "0.05": 1.96 };
  const pinta = () => {
    const todas = guarda(String(K), () => { const r = azar(47); return [...Array(6000)].map(() => { let x = 0; return [...Array(K)].map((_, k) => { x += normal(r); return x / Math.sqrt(k + 1); }); }); });
    const lim = Z[String(a)], cruza = (z: number[]) => z.findIndex((v) => Math.abs(v) > lim), falsas = todas.filter((z) => cruza(z) >= 0).length / todas.length;
    const W = s.ancho(), H = 220, X = (k: number) => 40 + (K === 1 ? 0.5 : k / (K - 1)) * (W - 60), Y = (v: number) => H / 2 - 8 - (Math.max(-3.8, Math.min(3.8, v)) / 3.8) * (H / 2 - 18), sesenta = todas.slice(0, 60), malas = sesenta.filter((z) => cruza(z) >= 0);
    const traza = (z: number[], hasta: number, col: string, w: number) => (K === 1 ? "" : quebrada(z.slice(0, hasta + 1).map((v, k): P2 => [X(k), Y(v)]), col, w)) + circ(X(hasta), Y(z[hasta]), col === C.tinta ? 5.5 : 2.6, col);
    s.pon(W, H, sesenta.filter((z) => cruza(z) < 0).map((z) => traza(z, K - 1, "#fff", 1.3)).join("") + malas.map((z) => traza(z, cruza(z), C.tinta, 2.2)).join("") + [lim, -lim].map((v) => lin([34, Y(v)], [W - 8, Y(v)], C.estimacion, 3.5) + txt(30, Y(v) + 5, signo(v, 2), { a: "end", t: 14 })).join("") + txt(W / 2 + 10, H - 2, "revisiones, de la primera a la última", { a: "middle", t: 14 }));
    cuenta(c.raiz, `= ${dato(mk, K)} × ${dato(ma, num(a, 3))} = <b>${num(Math.round(K * a * 1000) / 1000, 3)}</b>`);
    nota.textContent = `No hay ninguna diferencia real. En negro, ${malas.length} de 60 pruebas que pasaron el límite y se detuvieron. En 6000 simulaciones, dan falsa alarma ${pc(falsas)}. El tope es ${num(Math.round(K * a * 1000) / 10, 1)} %.`;
  };
  casos([mk, ma], [["Una sola vez", [1, 0.05]], ["Diez veces", [10, 0.05]], ["Diez, con riesgo repartido", [10, 0.005]]]);
  c.dibuja(pinta);
};

/** Reparto de la siguiente ronda con dos reglas. */
export const asignacionAdaptativa: Figura = (c) => {
  let p = 0.6, q = 0.75;
  const s = svg(c.raiz, "Reparto de 600 personas entre tres versiones con dos reglas"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const mp = mando(g, { rotulo: "Probabilidad de que gane A", letra: "p_d", min: 0.05, max: 0.95, paso: 0.05, valor: p, formato: pc, alMover: (v) => { p = dos(v); pinta(); } });
  const mq = mando(g, { rotulo: "De lo que queda, para B", min: 0.05, max: 0.95, paso: 0.05, valor: q, formato: pc, alMover: (v) => { q = v; pinta(); } });
  const pinta = () => {
    const pb = Math.round((1 - p) * q * 1000) / 1000, P = [p, pb, Math.round((1 - p - pb) * 1000) / 1000], d = P.map((v) => v * (1 - v)), t = d[0] + d[1] + d[2], W = s.ancho(), k = (W - 88) / 600;
    s.pon(W, 3 * 66 + 6, P.map((v, i) => { const th = 600 * v, ex = (600 * d[i]) / t; return txt(2, i * 66 + 16, `Versión ${"ABC"[i]}: gana con probabilidad de ${num(Math.round(v * 1000) / 10, 1)} %`, { w: 600 }) + rec(4, i * 66 + 24, ex * k, 18, C.estimacion, filete) + txt(ex * k + 12, i * 66 + 39, num(Math.round(ex), 0), { w: 600 }) + rec(4, i * 66 + 44, th * k, 10, C.poblacion, filete) + txt(th * k + 12, i * 66 + 55, num(Math.round(th), 0), { t: 13 }); }).join(""));
    cuenta(c.raiz, `= ${dato(mp, fijo(p))} × (1 − ${fijo(p)}) / ${num(Math.round(t * 10000) / 10000, 4)} = <b>${fijo(d[0] / t)}</b>`);
    nota.textContent = `Reparto de las próximas 600 personas. En azul, la regla para elegir bien; en blanco, la de Thompson. ${p > 0.75 ? "Con A casi segura, la de Thompson deja de aprender sobre las otras." : "La regla azul da más gente a la rival más cercana."}`;
  };
  casos([mp, mq], [["El ejemplo", [0.6, 0.75]], ["Casi decidido", [0.9, 0.75]], ["Todo parejo", [0.35, 0.5]]]);
  c.dibuja(pinta);
};

/** Cuarenta días en bloques sorteados, con los días que no se cuentan. */
export const porTurnos: Figura = (c) => {
  let b = 2, h = 1;
  const s = svg(c.raiz, "Calendario de cuarenta días en bloques con dos formas de atender"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const mb = mando(g, { rotulo: "Días por bloque", min: 1, max: 5, paso: 1, valor: b, alMover: (v) => { b = v; pinta(); } });
  const mh = mando(g, { rotulo: "Días que dura el arrastre", min: 0, max: 3, paso: 1, valor: h, alMover: (v) => { h = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), p = Math.min(44, (W - 8) / 10), B = Math.floor(40 / b), r = azar(9), orden = [...Array(B)].map((_, i) => i).map((i) => [r(), i]).sort((x, y) => x[0] - y[0]).map((x) => x[1]), A = new Set(orden.slice(0, Math.floor(B / 2))), x0 = (W - 10 * p) / 2, util = Math.max(0, b - h) * B;
    s.pon(W, 4 * p + 4, [...Array(B * b)].map((_, d) => { const k = Math.floor(d / b), no = d % b < h, x = x0 + (d % 10) * p, y = 2 + Math.floor(d / 10) * p, nueva = A.has(k); return rec(x + 1.5, y + 1.5, p - 3, p - 3, nueva ? C.muestra : C.poblacion, filete) + (no ? lin([x + 7, y + p - 7], [x + p - 7, y + 7], nueva ? "#fff" : C.tinta, 2.4) : ""); }).join(""));
    nota.textContent = `${B} bloques: en negro, fila única; en blanco, la de siempre. ${h ? `Los días tachados no se cuentan: quedan ${util} de ${B * b}.` : "Se cuentan todos los días."} ${util === 0 ? "El bloque es más corto que el arrastre y no queda ningún día limpio." : b > 3 ? "Con pocos bloques, el error es grande." : "La muestra son los bloques, no las personas."}`;
  };
  casos([mb, mh], [["El ejemplo", [2, 1]], ["Sin arrastre", [1, 0]], ["Bloque muy corto", [1, 1]], ["Una semana", [5, 1]]]);
  c.dibuja(pinta);
};

/** El efecto por grupo donde se buscó y donde se comprobó. */
export const aQuienSirve: Figura = (c) => {
  let m = 0;
  elige(c.raiz, [[0, "Donde aprendió"], [1, "En la otra mitad"]], m, (v) => { m = v; pinta(); }, "Mitad de los datos");
  const s = svg(c.raiz, "Efecto de la tutoría en cuatro grupos ordenados por el efecto predicho"), nota = dice(c.raiz), V = [[19, 9, 3, -7], [12, 6, 4, 2]];
  const pinta = () => {
    const W = s.ancho(), H = 236, x0 = 6, z = (W - x0) / 4, Y = (v: number) => 176 - v * 7.6, T = ["más alto", "segundo", "tercero", "más bajo"];
    s.pon(W, H, lin([0, Y(6)], [W, Y(6)], C.tinta, 1.8, 'stroke-dasharray="5 6"') + V[m].map((v, i) => rec(x0 + i * z + z * 0.16, Math.min(Y(v), Y(0)), z * 0.68, Math.abs(v) * 7.6, m ? C.estimacion : C.poblacion, filete) + txt(x0 + (i + 0.5) * z, v < 0 ? Y(v) + 18 : Y(v) - 8, signo(v), { a: "middle", w: 700, t: 17, halo: C.escena }) + (v < 0 ? txt(x0 + (i + 0.5) * z, Y(0) - 8, T[i], { a: "middle", t: 14 }) : txt(x0 + (i + 0.5) * z, Y(0) + 20, T[i], { a: "middle", t: 14 }))).join("") + lin([0, Y(0)], [W, Y(0)], C.tinta, 2.4));
    nota.textContent = m ? "Con alumnos que el modelo no había visto, los grupos se separan mucho menos. Estos son los números que se informan. La línea cortada es el efecto promedio, 6." : "Puntos que sube la tutoría en cada cuarto, según el efecto predicho. Aquí el modelo se mide con los alumnos que ya vio, y exagera.";
  };
  c.dibuja(pinta);
};

/** Lo previsto por el resultado temprano y lo que llega por otro camino. */
export const resultadoSustituto: Figura = (c) => {
  let g_ = 5, b = 0.4, o = 1;
  const s = svg(c.raiz, "Camino del programa al resultado final por la asistencia y por otro camino"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const mg = mando(g, { rotulo: "Días que sube la asistencia", letra: "γ", min: 0, max: 10, paso: 1, valor: g_, alMover: (v) => { g_ = v; pinta(); } });
  const mb = mando(g, { rotulo: "Lo que vale cada día", letra: "β", min: 0, max: 1, paso: 0.1, valor: b, formato: (v) => num(v, 1), alMover: (v) => { b = Math.round(v * 10) / 10; pinta(); } });
  const mo = mando(g, { rotulo: "Por otro camino", min: -3, max: 3, paso: 0.5, valor: o, formato: (v) => signo(v, 1), alMover: (v) => { o = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), w = Math.min(124, (W - 70) / 3), x2 = (W - w) / 2, x3 = W - w - 4, pre = Math.round(g_ * b * 10) / 10, real_ = Math.round((pre + o) * 10) / 10, caja = (x: number, y: number, t: string, col: string, tinta: string) => rec(x, y, w, 46, col, filete) + txt(x + w / 2, y + 29, t, { a: "middle", w: 600, color: tinta, t: w < 100 ? 13 : 15 });
    s.pon(W, 206, flecha([w + 6, 113], [x2 - 3, 53], C.tinta, 4) + flecha([x2 + w + 3, 53], [x3 - 2, 113], C.tinta, 4) + (o ? flecha([w + 6, 143], [x3 - 2, 143], C.estimacion, 4) + txt(W / 2, 168, `otro camino: ${signo(o, 1)}`, { a: "middle", halo: C.escena }) : "") + caja(4, 106, "Programa", C.poblacion, C.tinta) + caja(x2, 6, "Asistencia", C.poblacion, C.tinta) + caja(x3, 106, "Terminar", C.muestra, "#fff") + txt(w / 2 + 4, 62, `${signo(g_)} días`, { a: "middle", w: 700 }) + txt(x3 + w / 2, 62, `× ${num(b, 1)}`, { a: "middle", w: 700 }) + txt(W / 2, 200, `previsto ${signo(pre, 1)}, verdadero ${signo(real_, 1)}`, { a: "middle", w: 700, t: 17 }));
    cuenta(c.raiz, `= ${dato(mg, g_)} × ${dato(mb, num(b, 1))} = <b>${num(pre, 1)}</b>`);
    nota.textContent = o === 0 ? "Todo el efecto pasa por la asistencia, y lo previsto coincide con lo que ocurrirá." : o > 0 ? "Hay un camino que la asistencia no ve. La previsión se queda corta." : real_ < 0 && pre > 0 ? "La asistencia mejora y el resultado final empeora." : "El programa también perjudica por otro camino. La previsión promete de más.";
  };
  casos([mg, mb, mo], [["Todo pasa por ahí", [5, 0.4, 0]], ["El ejemplo", [5, 0.4, 1]], ["Engaña", [5, 0.4, -3]]]);
  c.dibuja(pinta);
};

/** Cuántas familias quedan en cada paso, y qué cambia al mejorar uno. */
export const barrerasConducta: Figura = (c) => {
  const N = ["Reciben la carta", "La entienden", "Quieren ir", "Sacan la cita", "Asisten"], B = [0.9, 0.8, 650 / 720, 0.6, 0.8];
  let k = -1;
  elige(c.raiz, [[-1, "Como está"], [0, "Más cartas"], [1, "Carta clara"], [3, "Cita asignada"], [4, "Recordatorio"]], k, (v) => { k = v; pinta(); }, "Cambio que se prueba");
  const s = svg(c.raiz, "Familias que quedan en cada paso, de mil citadas"), nota = dice(c.raiz);
  const recorre = (j: number) => { let v = 1000; return B.map((p, i) => (v *= i === j ? (i === 3 ? 0.9 : 0.95) : p)); };
  const pinta = () => {
    const W = s.ancho(), hoy = recorre(-1), v = recorre(k), z = (W - 60) / 1000, fin = Math.round(v[4]);
    s.pon(W, 5 * 48, v.map((x, i) => txt(2, i * 48 + 15, N[i], { w: i === k ? 700 : 500 }) + rec(4, i * 48 + 21, x * z, 18, i === k ? C.estimacion : i === 4 ? C.muestra : C.poblacion, filete) + (k >= 0 && x - hoy[i] > 1 ? lin([4 + hoy[i] * z, i * 48 + 18], [4 + hoy[i] * z, i * 48 + 42], "#fff", 5) + lin([4 + hoy[i] * z, i * 48 + 18], [4 + hoy[i] * z, i * 48 + 42], C.tinta, 2.4) : "") + txt(x * z + 12, i * 48 + 36, num(Math.round(x), 0), { w: 600 })).join(""));
    nota.textContent = k < 0 ? "De 1000 familias citadas asisten 312. La mayor pérdida está al sacar la cita: solo lo logran 6 de cada 10." : `Asisten ${fin}, ${fin - 312} más que antes. La raya marca cómo estaba cada paso. ${k === 3 ? "Es el cambio que más rinde, porque ahí se perdía más gente." : "El paso de la cita sigue frenando a los demás."}`;
  };
  c.dibuja(pinta);
};

import { fijo } from "../comun/numeros";
import { C, casos, circ, cuenta, dice, el, filete, lin, mando, rec, svg, txt, type Figura } from "./kit";
import { conNotas } from "./notas";

const TINTA = `stroke="${C.tinta}" stroke-width="1.5"`;
type Lienzo = ReturnType<typeof svg>;
const pon = (s: Lienzo, W: number, H: number, d: string, o: Parameters<typeof conNotas>[3] = {}) => { const N = conNotas(W, H, d, o); s.pon(N.W, N.H, N.s); };
const rotulo = (W: number, y: number, t: string, z: string) => txt(0, y - 8, t, { w: 600 }) + txt(W, y - 8, z, { a: "end", w: 600 });
/** Barra de 0 a `max` con su rótulo y su cifra arriba. */
const barra = (W: number, y: number, v: number, max: number, t: string, z: string, color: string) => rotulo(W, y, t, z) + rec(0, y, W, 22, C.poblacion, filete) + rec(0, y, W * Math.min(1, Math.max(0, v / max)), 22, color);
const leyenda = (X: number, y: number, z: string, t: string) => rec(X, y - 11, 14, 14, z, TINTA) + txt(X + 20, y, t, { t: 14 });

/** Reparto al azar con semilla fija: el mismo dibujo para los mismos números. */
const reparte = (celdas: number, hechos: number) => {
  const q = Array.from({ length: celdas }, () => 0);
  let x = 20;
  for (let i = 0; i < hechos; i++) { x = (x * 48271) % 2147483647; q[x % celdas]++; }
  return q;
};

/** Cien cuadras con robos caídos al azar. */
export const concentracionAzar: Figura = (c) => {
  let r = 50, o = 25;
  const s = svg(c.raiz, "Cien cuadras con robos repartidos al azar y las que se vieron en los datos"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Robos en 100 cuadras", min: 5, max: 300, paso: 5, valor: r, alMover: (v) => { r = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Cuadras con robos en los datos", min: 1, max: 100, paso: 1, valor: o, alMover: (v) => { o = v; pinta(); } });
  casos([m1, m2], [["50 robos", [50, 25]], ["Cinco homicidios", [5, 5]], ["200 robos", [200, 50]]]);
  const pinta = () => {
    const W = s.ancho(), q = reparte(100, r), w = W / 20, h = 100 * (1 - 0.99 ** r), z = (v: number) => (v === 0 ? C.poblacion : v === 1 ? C.claro : C.estimacion);
    pon(s, W, 278, txt(0, 14, "Un reparto al azar", { w: 600 }) + q.map((v, i) => rec((i % 20) * w + 1, 24 + Math.floor(i / 20) * 24, w - 2, 21, z(v), filete)).join("") + leyenda(0, 166, C.poblacion, "ninguno") + leyenda(W / 3, 166, C.claro, "uno") + leyenda((2 * W) / 3, 166, C.estimacion, "dos o más") + barra(W, 206, h, 100, "Al azar, en promedio", `${fijo(h, 1)} cuadras`, C.estimacion) + barra(W, 254, o, 100, "En los datos", `${o} cuadras`, C.muestra));
    cuenta(c.raiz, `= 100 × (1 - 0.99<sup>${r}</sup>) = <b>${fijo(h, 1)}</b>`);
    nota.textContent = h - o > 3 ? `Los datos están más concentrados que el azar por ${fijo(h - o, 0)} puntos.` : h - o < -3 ? "Los datos están más repartidos de lo que daría el azar." : "Es lo mismo que daría el azar: no hay concentración que explicar.";
  };
  c.dibuja(pinta);
};

/** Mil respuestas sobre caminar de noche, con y sin quienes no salen. */
export const temorNoche: Figura = (c) => {
  let a = 350, n = 200;
  const s = svg(c.raiz, "Mil personas: seguras, inseguras y las que nunca salen solas de noche"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Se sienten seguras", min: 0, max: 600, paso: 10, valor: a, alMover: (v) => { a = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Nunca salen solas de noche", min: 0, max: 400, paso: 10, valor: n, alMover: (v) => { n = v; pinta(); } });
  casos([m1, m2], [["El ejemplo", [350, 200]], ["Todos salen", [350, 0]], ["Muchos se encierran", [350, 400]]]);
  const pinta = () => {
    const W = s.ancho(), i = 1000 - a - n, X = (v: number) => (v / 1000) * W, p = a / 10, q = (100 * a) / (1000 - n);
    pon(s, W, 220, txt(0, 14, "1000 personas", { w: 600 }) + rec(0, 26, X(a), 36, C.estimacion, TINTA) + rec(X(a), 26, X(i), 36, C.muestra, TINTA) + rec(X(a + i), 26, X(n), 36, C.poblacion, TINTA) + leyenda(0, 88, C.estimacion, "seguras") + leyenda(W * 0.32, 88, C.muestra, "inseguras") + leyenda(W * 0.68, 88, C.poblacion, "no salen") + barra(W, 132, p, 100, "Entre todas", `${fijo(p, 1)} %`, C.estimacion) + barra(W, 188, q, 100, "Sin las que no salen", `${fijo(q, 1)} %`, C.claro));
    cuenta(c.raiz, `= ${a} / 1000 = <b>${fijo(a / 1000, 2)}</b>`);
    nota.textContent = n === 0 ? "Si todos salen, las dos cuentas dan lo mismo." : `Al sacar a las ${n} que no salen, el barrio parece ${fijo(q - p, 1)} puntos más seguro.`;
  };
  c.dibuja(pinta);
};

/** La misma respuesta llevada a un año según el periodo. */
export const periodoFrecuencia: Figura = (c) => {
  let w = 1.8, m = 5.5;
  const s = svg(c.raiz, "Veces al año según se pregunte por semana o por mes"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Veces en la última semana", min: 0, max: 5, paso: 0.1, valor: w, formato: (v) => fijo(v, 1), alMover: (v) => { w = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Veces en el último mes", min: 0, max: 20, paso: 0.5, valor: m, formato: (v) => fijo(v, 1), alMover: (v) => { m = v; pinta(); } });
  casos([m1, m2], [["Comidas fuera de casa", [1.8, 5.5]], ["Miedo, Estados Unidos", [3.2, 5]], ["Coinciden", [1.5, 6.5]]]);
  const pinta = () => {
    const W = s.ancho(), a = w * 52, b = m * 12, k = b ? a / b : 0;
    pon(s, W, 146, barra(W, 26, a, 260, "Por semana, llevado al año", `${fijo(a, 0)} veces`, C.estimacion) + barra(W, 84, b, 260, "Por mes, llevado al año", `${fijo(b, 0)} veces`, C.claro) + txt(0, 138, b ? `La semana da ${fijo(k, 1)} veces lo que da el mes.` : "", { w: 600, t: 14 }));
    cuenta(c.raiz, `= ${fijo(w, 1)} × 52 = <b>${fijo(a, 1)}</b>`);
    nota.textContent = Math.abs(a - b) < 6 ? "Con estas respuestas daría igual cuál se use. No suele pasar." : a > b ? "La semana recoge también lo chico, y algo de la semana anterior." : "El mes da más: puede que esa semana fuera floja.";
  };
  c.dibuja(pinta);
};

const SERIES = [12, 20, 50, 100, 365];
/** Hechos por mil personas según el tope. */
export const delitosSerie: Figura = (c) => {
  let t = 10, x = 365;
  const s = svg(c.raiz, "Lo que aporta cada persona con una serie, según el tope"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Tope por persona", min: 0, max: 400, paso: 5, valor: t, alMover: (v) => { t = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Lo que dijo la última", min: 10, max: 400, paso: 5, valor: x, alMover: (v) => { x = v; pinta(); } });
  casos([m1, m2], [["Tope de diez", [10, 365]], ["Series fuera", [0, 365]], ["Sin tope", [400, 365]]]);
  const pinta = () => {
    const W = s.ancho(), V = [...SERIES.slice(0, 4), x].map((v) => Math.min(v, t)), S = V.reduce((p, q) => p + q, 0), T = 160 + S, X = (v: number) => (v / 760) * W;
    let u = X(160);
    const B = V.map((v, i) => { const r = v ? rec(u, 26, X(v), 40, i === 4 ? C.muestra : C.claro, TINTA) : ""; u += X(v); return r; }).join("");
    pon(s, W, 184, rotulo(W, 26, "Hechos en 1000 personas", `${T}`) + rec(0, 26, W, 40, C.poblacion, filete) + rec(0, 26, X(160), 40, C.estimacion, TINTA) + B + leyenda(0, 94, C.estimacion, "hechos sueltos: 160") + leyenda(0, 118, C.claro, "cuatro personas con series") + leyenda(0, 142, C.muestra, "la última persona") + txt(0, 176, "Víctimas: 135, con cualquier regla", { w: 600, t: 14 }));
    cuenta(c.raiz, `= 160 + ${V.join(" + ")} = <b>${T}</b>`);
    nota.textContent = t === 0 ? "Sin las series, cinco víctimas desaparecen de la cuenta de hechos." : V[4] / T > 0.3 ? `Una sola persona aporta el ${fijo((100 * V[4]) / T, 0)} % de los hechos.` : "Con el tope, las series cuentan y ninguna persona decide la cifra.";
  };
  c.dibuja(pinta);
};

/** Víctimas y hechos, según cuántas veces les pasó. */
export const revictimizacion: Figura = (c) => {
  let a = 15, b = 5, d = 4;
  const s = svg(c.raiz, "Víctimas y hechos repartidos entre quienes sufrieron uno, dos o más"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Sufrieron uno", min: 0, max: 40, paso: 1, valor: a, alMover: (v) => { a = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Sufrieron dos", min: 0, max: 20, paso: 1, valor: b, alMover: (v) => { b = v; pinta(); } });
  const m3 = mando(g, { rotulo: "Sufrieron tres o más", min: 1, max: 15, paso: 1, valor: d, alMover: (v) => { d = v; pinta(); } });
  casos([m1, m2, m3], [["El ejemplo", [15, 5, 4]], ["Casi nadie repite", [22, 1, 1]], ["Les toca a los mismos", [4, 5, 15]]]);
  const pinta = () => {
    const W = s.ancho(), v = a + b + d, H = a + 2 * b + 3.5 * d, R = 2 * b + 3.5 * d, fila = (y: number, t: string, q: number[]) => { const T = q.reduce((m, n) => m + n, 0); let x = 0; return rotulo(W, y, t, fijo(T, T % 1 ? 1 : 0)) + q.map((n, i) => { const w = (n / T) * W, r = rec(x, y, w, 32, [C.claro, C.estimacion, C.muestra][i], TINTA); x += w; return r; }).join(""); };
    pon(s, W, 190, fila(26, "Víctimas de cada 100 personas", [a, b, d]) + fila(94, "Hechos (tres o más: 3.5 cada una)", [a, 2 * b, 3.5 * d]) + leyenda(0, 154, C.claro, "uno") + leyenda(W / 3, 154, C.estimacion, "dos") + leyenda((2 * W) / 3, 154, C.muestra, "tres o más") + txt(0, 184, `Repiten ${fijo((100 * (b + d)) / v, 1)} % de las víctimas`, { w: 600, t: 14 }));
    cuenta(c.raiz, `= (${b} + ${d}) / (${a} + ${b} + ${d}) = <b>${fijo((b + d) / v, 3)}</b>`);
    nota.textContent = `Las que repiten son ${b + d} de cada 100 personas y sufren el ${fijo((100 * R) / H, 0)} % de los hechos.`;
  };
  c.dibuja(pinta);
};

/** Los conflictos según a quién se acudió, y el acceso. */
export const accesoJusticia: Figura = (c) => {
  let a = 110, v = 40;
  const s = svg(c.raiz, "250 personas con un conflicto: acudieron, no hizo falta o no pudieron"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Acudieron a alguien", min: 10, max: 150, paso: 5, valor: a, alMover: (z) => { a = z; pinta(); } });
  const m2 = mando(g, { rotulo: "No hizo falta", min: 0, max: 100, paso: 5, valor: v, alMover: (z) => { v = z; pinta(); } });
  casos([m1, m2], [["El ejemplo", [110, 40]], ["Casi todo se arregla solo", [110, 100]], ["Muchos no pudieron", [50, 20]]]);
  const pinta = () => {
    const W = s.ancho(), n = 250 - a - v, X = (z: number) => (z / 250) * W, J = a / (250 - v);
    pon(s, W, 190, txt(0, 14, "250 personas con un conflicto", { w: 600 }) + rec(0, 26, X(a), 40, C.estimacion, TINTA) + rec(X(a), 26, X(n), 40, C.muestra, TINTA) + rec(X(a + n), 26, X(v), 40, C.poblacion, TINTA) + lin([0, 74], [0, 86], C.tinta, 3) + lin([X(a + n), 74], [X(a + n), 86], C.tinta, 3) + lin([0, 80], [X(a + n), 80], C.tinta, 2) + txt(X(a + n) / 2, 104, `necesitaban a alguien: ${a + n}`, { a: "middle", w: 600, t: 14 }) + leyenda(0, 136, C.estimacion, `acudieron: ${a}`) + leyenda(W / 2, 136, C.muestra, `no pudieron: ${n}`) + leyenda(0, 162, C.poblacion, `no hizo falta: ${v}`) + txt(W, 186, `Acceso: ${fijo(100 * J, 1)} %`, { a: "end", w: 600 }));
    cuenta(c.raiz, `= ${a} / (250 - ${v}) = <b>${fijo(J, 3)}</b>`);
    nota.textContent = n === 0 ? "Todos los que lo necesitaban llegaron a alguien." : `${n} personas necesitaban ayuda y no pudieron buscarla: esa es la falta de acceso.`;
  };
  c.dibuja(pinta);
};

const CORTES = [["Alguna vez en el año", [140, 92, 56]], ["Dos o tres veces al mes", [72, 38, 20]], ["Cada semana", [40, 18, 9]]] as const;
/** Doscientos alumnos según el corte elegido. */
export const acosoEscolar: Figura = (c) => {
  let f = 1, k = 1;
  const s = svg(c.raiz, "Doscientos alumnos: los que pasan el corte elegido"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Cada cuánto", min: 0, max: 2, paso: 1, valor: f, formato: (v) => CORTES[v][0], alMover: (v) => { f = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Cuántas conductas, como mínimo", min: 1, max: 3, paso: 1, valor: k, alMover: (v) => { k = v; pinta(); } });
  casos([m1, m2], [["Una, al mes", [1, 1]], ["El más amplio", [0, 1]], ["El más estricto", [2, 3]]]);
  const pinta = () => {
    const W = s.ancho(), n = CORTES[f][1][k - 1], p = n / 2, w = W / 25;
    pon(s, W, 268, txt(0, 14, `Pasan el corte ${n} de 200 alumnos`, { w: 600 }) + Array.from({ length: 200 }, (_, i) => rec((i % 25) * w + 1, 26 + Math.floor(i / 25) * 17, w - 2, 14, i < n ? C.estimacion : C.poblacion)).join("") + barra(W, 192, p, 100, "Con este corte", `${fijo(p, 1)} %`, C.estimacion) + barra(W, 244, 9, 100, "Con la palabra bullying", "9 %", C.muestra));
    cuenta(c.raiz, `= ${n} / 200 = <b>${fijo(n / 200, 3)}</b>`);
    nota.textContent = `Son los mismos alumnos. Según el corte se puede decir desde 4.5 hasta 70 %.`;
  };
  c.dibuja(pinta);
};

/** Trato injusto y la parte que se atribuye al origen, frente a la versión de un paso. */
export const discriminacionPercibida: Figura = (c) => {
  let t = 77, a = 27;
  const s = svg(c.raiz, "Trato injusto, y la parte que se atribuye al origen"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz), p = (v: number) => `${v} %`;
  const m1 = mando(g, { rotulo: "Cuenta algún trato injusto", min: 5, max: 100, paso: 1, valor: t, formato: p, alMover: (v) => { t = v; pinta(); } });
  const m2 = mando(g, { rotulo: "De ellos, por su origen", min: 0, max: 100, paso: 1, valor: a, formato: p, alMover: (v) => { a = v; pinta(); } });
  casos([m1, m2], [["California", [77, 27]], ["Casi todos por su origen", [77, 85]], ["Pocos tratos injustos", [25, 85]]]);
  const pinta = () => {
    const W = s.ancho(), d = (t * a) / 100, X = (v: number) => (v / 100) * W;
    pon(s, W, 200, rotulo(W, 26, "En dos pasos", `${fijo(d, 1)} %`) + rec(0, 26, W, 40, C.poblacion, filete) + rec(0, 26, X(t), 40, C.claro, TINTA) + rec(0, 26, X(d), 40, C.estimacion, TINTA) + leyenda(0, 92, C.estimacion, "por su origen") + leyenda(W / 2, 92, C.claro, "por otra razón") + barra(W, 142, 48.8, 100, "En un paso, California", "48.8 %", C.muestra) + txt(0, 190, "Con el motivo dentro de la pregunta.", { t: 13 }));
    cuenta(c.raiz, `= ${t} / 100 × ${a} = <b>${fijo(d, 1)}</b>`);
    nota.textContent = Math.abs(d - 20.8) < 0.5 ? "Preguntando el motivo después sale menos de la mitad que nombrándolo antes." : `De cada 100 personas, ${fijo(d, 0)} cuentan un trato injusto y lo atribuyen a su origen.`;
  };
  c.dibuja(pinta);
};

/** Alguna vez según los años: personas nuevas cada año o siempre las mismas. */
export const algunaVez: Figura = (c) => {
  let p = 4, m = 25;
  const s = svg(c.raiz, "Porcentaje a quien le pasó alguna vez, según los años"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Le pasa cada año", min: 1, max: 15, paso: 1, valor: p, formato: (v) => `${v} %`, alMover: (v) => { p = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Años", min: 1, max: 40, paso: 1, valor: m, alMover: (v) => { m = v; pinta(); } });
  casos([m1, m2], [["El ejemplo", [4, 25]], ["Robos en diez años", [5, 10]], ["Un solo año", [4, 1]]]);
  const pinta = () => {
    const W = s.ancho(), x0 = 40, H = 180, y0 = 28, b = y0 + H, L = (k: number) => 100 * (1 - (1 - p / 100) ** k), X = (k: number) => x0 + ((W - x0 - 10) * k) / 40, Y = (v: number) => b - (v / 100) * H, v = L(m);
    pon(s, W, 292, txt(0, 14, "Le pasó alguna vez, en %", { w: 600 }) + rec(x0, y0, W - x0, H, C.poblacion, filete) + [0, 50, 100].map((k) => txt(x0 - 6, Y(k) + (k === 100 ? 12 : k ? 5 : 0), k, { a: "end", t: 13 })).join("") + [0, 10, 20, 30, 40].map((k) => txt(X(k), b + 18, k, { a: "middle", t: 13 })).join("") + `<path d="M${Array.from({ length: 41 }, (_, k) => `${X(k)} ${Y(L(k))}`).join(" L")}" fill="none" stroke="${C.estimacion}" stroke-width="4"/>` + lin([X(0), Y(p)], [X(40), Y(p)], C.tinta, 3) + circ(X(m), Y(v), 9, C.estimacion, 'stroke="#fff" stroke-width="2"') + txt(X(m) + (m > 28 ? -14 : 14), Y(v) + (m > 28 ? -14 : 20), `${fijo(v, 1)} %`, { a: m > 28 ? "end" : "start", w: 600 }) + leyenda(0, b + 48, C.estimacion, "cada año, personas al azar") + leyenda(0, b + 72, C.tinta, "cada año, las mismas"));
    cuenta(c.raiz, `= 100 × (1 - ${fijo(1 - p / 100, 2)}<sup>${m}</sup>) = <b>${fijo(v, 1)}</b>`);
    nota.textContent = m === 1 ? "En un año las dos cuentas son la misma." : `En ${m} años, son ${p} % si les pasa siempre a las mismas y ${fijo(v, 0)} % si cada año es al azar.`;
  };
  c.dibuja(pinta);
};

import { fijo, num, Phi } from "../comun/numeros";
import { C, casos, circ, cuenta, dato, dice, el, elige, filete, lin, mando, pol, quebrada, rec, svg, txt, type Figura, type P2 } from "./kit";

const pc = (v: number) => `${Math.round(v * 100)} %`;
const uno = (v: number) => Math.round(v * 10) / 10;
const dos = (v: number) => Math.round(v * 100) / 100;
/** Con espacio cada tres cifras desde cinco. */
const miles = (v: number) => { const t = String(Math.round(v)); return t.length > 4 ? t.replace(/\B(?=(\d{3})+$)/g, " ") : t; };
const signo = (v: number, d = 0) => (v < 0 ? "−" : "") + num(Math.abs(v), d);
/** Barras con su nombre encima y su número al lado, todas en la misma escala. */
const barras = (W: number, D: [string, number, string, string][], tope: number, alto = 24) => D.map(([t, v, col, n], i) => txt(2, i * (alto + 32) + 17, t, { w: 600 }) + rec(4, i * (alto + 32) + 25, (Math.max(0, v) / tope) * (W - 104), alto, col, filete) + txt((Math.max(0, v) / tope) * (W - 104) + 13, i * (alto + 32) + 25 + alto / 2 + 6, n, { w: 700 })).join("");
/** La campana de centro m y desviación d, como puntos entre a y b. */
const campana = (m: number, d: number, a: number, b: number, X: (v: number) => number, Y: (v: number) => number) => [...Array(81)].map((_, i): P2 => { const v = a + ((b - a) * i) / 80; return [X(v), Y(Math.exp(-(((v - m) / d) ** 2) / 2))]; });

/** El efecto por alumno y los años que se compran con el mismo dinero. */
export const funcionaAprendizaje: Figura = (c) => {
  let e = 0.2, k = 10;
  const s = svg(c.raiz, "Lo que gana cada alumno y los años de escuela por cada 100 dólares"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const me = mando(g, { rotulo: "Efecto por alumno", min: 0, max: 0.5, paso: 0.01, valor: e, formato: (v) => fijo(v), alMover: (v) => { e = dos(v); pinta(); } });
  const mk = mando(g, { rotulo: "Costo por alumno, en dólares", min: 2, max: 200, paso: 1, valor: k, alMover: (v) => { k = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), a = e / 0.8, r = (a / k) * 100;
    s.pon(W, 112, barras(W, [["Años que gana cada alumno", a, C.muestra, fijo(a)], ["Años por cada 100 dólares", Math.min(r, 3), C.estimacion, `${fijo(r)}${r > 3 ? " →" : ""}`]], 3));
    cuenta(c.raiz, `= (${dato(me, fijo(e))} / 0.8) / ${dato(mk, k)} × 100 = <b>${fijo(r)}</b>`);
    nota.textContent = e === 0 ? "Sin efecto no hay años que contar, por barato que sea." : `Cada alumno avanza lo de ${fijo(a)} años de escuela. Con 100 dólares se atiende a ${num(uno(100 / k), 1)} alumnos, y entre todos suman ${fijo(r)} años. ${r > 1.5 && a < 0.1 ? "Rinde mucho por dólar porque cuesta poco, no porque cada alumno gane mucho." : ""}`;
  };
  casos([me, mk], [["El primero", [0.2, 10]], ["El segundo", [0.4, 150]], ["Muy barato", [0.03, 2]]]);
  c.dibuja(pinta);
};

/** Conteo de estudios por tema: de los que hallaron un cambio, cuántos lo hallaron a favor. */
export const funcionaTransferencias: Figura = (c) => {
  const D: Record<number, [string, number, number][]> = { 0: [["Gasto total", 25, 26], ["Gasto en alimentos", 22, 24], ["Ir a la escuela", 12, 13], ["Animales", 12, 12]], 1: [["Matemática y puntajes", 0, 5], ["Bajo peso", 1, 8]] };
  let k = 0;
  elige(c.raiz, [[0, "Lo que mejora"], [1, "Lo que casi no se mueve"]], k, (v) => { k = v; pinta(); }, "Resultados");
  const s = svg(c.raiz, "Estudios de transferencias, uno por círculo, según el resultado"), nota = dice(c.raiz);
  const pinta = () => {
    const W = s.ancho(), q = Math.min(24, (W - 12) / 13);
    let y = 0;
    const dib = D[k].map(([t, si, n]) => { const f = Math.ceil(n / 13), o = txt(2, y + 17, `${t}: ${si} de ${n}`, { w: 600 }) + [...Array(n)].map((_, i) => circ(6 + ((i % 13) + 0.5) * q, y + 26 + (Math.floor(i / 13) + 0.5) * q, q * 0.38, i < si ? C.muestra : C.poblacion, filete)).join(""); y += 36 + f * q; return o; }).join("");
    s.pon(W, y, dib);
    nota.textContent = k ? "Cada círculo es un estudio, y en negro van los que hallaron una mejora. Depende de lo que pase en la clase o en el centro de salud, no solo del dinero." : "Cada círculo es un estudio que halló un cambio, y en negro van los que hallaron una mejora. Los que no pudieron ver nada no están aquí.";
  };
  c.dibuja(pinta);
};

/** Tres números que se multiplican: a cuántos llega, cuántas visitas y qué aporta cada una. */
export const funcionaInfancia: Figura = (c) => {
  let p = 0.9, v = 30, e = 0.01;
  const s = svg(c.raiz, "Visitas recibidas por cada niño y efecto en el promedio de todos"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const mp = mando(g, { rotulo: "Niños que reciben visitas", letra: "p", min: 0.05, max: 1, paso: 0.05, valor: p, formato: pc, alMover: (x) => { p = dos(x); pinta(); } });
  const mv = mando(g, { rotulo: "Visitas a cada uno", letra: "v", min: 1, max: 40, paso: 1, valor: v, alMover: (x) => { v = x; pinta(); } });
  const me = mando(g, { rotulo: "Lo que aporta una visita", letra: "e", min: 0.002, max: 0.02, paso: 0.002, valor: e, formato: (x) => fijo(x, 3), alMover: (x) => { e = Math.round(x * 1000) / 1000; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), n = 20, z = (W - 4) / n, H = 150, k = Math.round(p * n), t = p * v * e, y = H * (1 - (p * v) / 40);
    s.pon(W, H + 30, [...Array(n)].map((_, i) => rec(2 + i * z + 2, 2, z - 4, H, C.poblacion, filete) + (i < k ? rec(2 + i * z + 2, 2 + H * (1 - v / 40), z - 4, (H * v) / 40, C.muestra) : "")).join("") + lin([0, 2 + y], [W, 2 + y], "#fff", 8) + lin([0, 2 + y], [W, 2 + y], C.estimacion, 4) + txt(2, H + 24, `En azul, el promedio de todos: ${num(uno(p * v), 1)} visitas`, { w: 600 }));
    cuenta(c.raiz, `= ${dato(mp, fijo(p))} × ${dato(mv, v)} × ${dato(me, fijo(e, 3))} = <b>${fijo(t, 3)}</b>`);
    nota.textContent = `Veinte niños, y cada barra se llena con las visitas que recibió, de 40 previstas. ${p * v < 8 ? "Llega tan poco que una buena visita casi no se nota en el promedio." : p < 0.5 ? "A quienes llega les sirve, y son pocos." : v < 12 ? "Llega a muchos, con muy pocas visitas." : "Llega a muchos y con frecuencia."}`;
  };
  casos([mp, mv, me], [["Como se planeó", [0.9, 30, 0.01]], ["Pocas visitas", [0.9, 8, 0.01]], ["Llega a pocos", [0.1, 16, 0.01]]]);
  c.dibuja(pinta);
};

/** Cien participantes: los que trabajarían igual, los que trabajan por el programa y los demás. */
export const funcionaEmpleo: Figura = (c) => {
  let k = 3000, e = 0.02;
  const s = svg(c.raiz, "Cien participantes de un curso, según si trabajan y por qué"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const mk = mando(g, { rotulo: "Costo por participante, en soles", letra: "C", min: 500, max: 8000, paso: 100, valor: k, formato: (v) => num(v, 0), alMover: (v) => { k = v; pinta(); } });
  const me = mando(g, { rotulo: "Aumento del empleo", letra: "E", min: 0.01, max: 0.3, paso: 0.01, valor: e, formato: (v) => `${Math.round(v * 100)} puntos`, alMover: (v) => { e = dos(v); pinta(); } });
  const pinta = () => {
    const W = s.ancho(), q = Math.min(27, (W - 8) / 20), x0 = (W - 20 * q) / 2, n = Math.round(e * 100), r = k / e, chico = W < 420;
    s.pon(W, 5 * q + (chico ? 62 : 36), [...Array(100)].map((_, i) => circ(x0 + (Math.floor(i / 5) + 0.5) * q, (i % 5 + 0.5) * q, q * 0.38, i < 57 ? C.claro : i < 57 + n ? C.muestra : C.poblacion, filete)).join("") + [[C.claro, "trabajaría igual"], [C.muestra, "gracias al curso"], [C.poblacion, "no trabaja"]].map(([col, t], i) => { const dx = chico ? (i % 2) * (W / 2) : i * (W / 3), dy = 5 * q + 22 + (chico ? Math.floor(i / 2) * 26 : 0); return circ(12 + dx, dy, 7, col, filete) + txt(26 + dx, dy + 5, t, { t: 14 }); }).join(""));
    cuenta(c.raiz, `= ${dato(mk, miles(k))} / ${dato(me, fijo(e))} = <b>${miles(r)}</b>`);
    nota.textContent = `Trabajan ${57 + n} de cada 100, y ${n} lo ${n === 1 ? "debe" : "deben"} al curso. Se pagaron 100 cursos, ${miles(k * 100)} soles, por ${n === 1 ? "ese empleo" : `esos ${n} empleos`}.`;
  };
  casos([mk, me], [["El ejemplo", [3000, 0.02]], ["Barato", [500, 0.02]], ["Lo que se espera", [3000, 0.3]]]);
  c.dibuja(pinta);
};

/** El efecto en quien toma el crédito se reparte entre todos los del barrio. */
export const funcionaCredito: Figura = (c) => {
  let a = 0.25, b = 0.15, d = 8;
  const s = svg(c.raiz, "Proporción que toma crédito donde se ofrece y donde no"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const ma = mando(g, { rotulo: "Toma crédito donde se ofrece", letra: "π_1", min: 0.2, max: 1, paso: 0.05, valor: a, formato: pc, alMover: (v) => { a = dos(v); pinta(); } });
  const mb = mando(g, { rotulo: "Donde no se ofrece", letra: "π_0", min: 0, max: 0.15, paso: 0.05, valor: b, formato: pc, alMover: (v) => { b = dos(v); pinta(); } });
  const md = mando(g, { rotulo: "Diferencia entre los barrios, en soles", min: 0, max: 40, paso: 1, valor: d, alMover: (v) => { d = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), q = Math.min(24, (W - 8) / 20), p = a - b, fila = (y: number, v: number, t: string, col: string) => txt(2, y + 17, t, { w: 600 }) + [...Array(20)].map((_, i) => circ(4 + (i + 0.5) * q, y + 26 + q / 2, q * 0.38, i < Math.round(b * 20) ? C.claro : i < Math.round(v * 20) ? col : C.poblacion, filete)).join("");
    s.pon(W, 2 * (q + 38), fila(0, a, `Con oferta: ${pc(a)}`, C.muestra) + fila(q + 38, b, `Sin oferta: ${pc(b)}`, C.claro));
    cuenta(c.raiz, `= ${dato(md, d)} / (${dato(ma, fijo(a))} − ${dato(mb, fijo(b))}) = <b>${num(Math.round(d / p), 0)}</b>`);
    nota.textContent = `En negro, quienes tomaron crédito por la oferta: ${Math.round(p * 100)} de cada 100. ${d === 0 ? "Si no hay diferencia entre los barrios, tampoco hay efecto que repartir." : `La diferencia de ${d} soles sale solo de ellos.`} Para verla hace falta ${p === 1 ? "la muestra de siempre" : `una muestra ${num(Math.round(1 / p ** 2), 0)} veces mayor que si todos aceptaran`}.`;
  };
  casos([ma, mb, md], [["El ejemplo", [0.25, 0.15, 8]], ["Muchos aceptan", [0.75, 0.05, 28]], ["Todos aceptan", [1, 0, 40]]]);
  c.dibuja(pinta);
};

/** Mil niños: cobrar baja los que aceptan y sube el costo de cada uno. */
export const funcionaPrevencion: Figura = (c) => {
  let f = 3000, n = 750, a = 0;
  const s = svg(c.raiz, "Niños que toman la pastilla y costo de cada uno"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const mf = mando(g, { rotulo: "Gasto fijo, en soles", letra: "F", min: 0, max: 6000, paso: 200, valor: f, formato: (v) => num(v, 0), alMover: (v) => { f = v; pinta(); } });
  const mn = mando(g, { rotulo: "Niños que aceptan, de 1000", letra: "n", min: 100, max: 1000, paso: 10, valor: n, alMover: (v) => { n = v; pinta(); } });
  const ma = mando(g, { rotulo: "Lo que paga cada uno", letra: "a", min: 0, max: 1, paso: 0.1, valor: a, formato: (v) => num(uno(v), 1), alMover: (v) => { a = uno(v); pinta(); } });
  const pinta = () => {
    const W = s.ancho(), r = f / n + 1 - a;
    s.pon(W, 112, barras(W, [["Aceptan, de 1000 niños", n / 1000, C.muestra, String(n)], ["Pone el programa por cada uno", Math.min(1, r / 32), C.estimacion, `S/ ${num(dos(r), 2)}${r > 32 ? " →" : ""}`]], 1));
    cuenta(c.raiz, `= ${dato(mf, num(f, 0))} / ${dato(mn, n)} + (1 − ${dato(ma, num(a, 1))}) = <b>${num(dos(r), 2)}</b>`);
    nota.textContent = `La pastilla cuesta 1 sol. ${f === 0 ? "Sin gasto fijo da igual cuántos vengan: cada uno cuesta lo mismo." : `El gasto fijo le toca a ${num(dos(f / n), 2)} soles por niño. ${a > 0 ? `Cobrando se recaudan ${num(Math.round(n * a), 0)} soles.` : "Nadie paga."}`}`;
  };
  casos([mf, mn, ma], [["Gratis", [3000, 750, 0]], ["Cobrando un sol", [3000, 180, 1]], ["Sin gasto fijo", [0, 180, 1]]]);
  c.dibuja(pinta);
};

/** Cien mujeres con programa y cien sin él. */
export const funcionaViolencia: Figura = (c) => {
  let a = 0.12, b = 0.16;
  const s = svg(c.raiz, "De cada cien mujeres, cuántas sufrieron violencia, con programa y sin él"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const ma = mando(g, { rotulo: "Con programa", letra: "p_1", min: 0.01, max: 0.4, paso: 0.01, valor: a, formato: pc, alMover: (v) => { a = dos(v); pinta(); } });
  const mb = mando(g, { rotulo: "Sin programa", letra: "p_0", min: 0.02, max: 0.4, paso: 0.01, valor: b, formato: pc, alMover: (v) => { b = dos(v); pinta(); } });
  const pinta = () => {
    const W = s.ancho(), chico = W < 420, w = chico ? W : (W - 28) / 2, q = Math.min(20, w / 20), panel = (x: number, y: number, v: number, t: string) => txt(x + 2, y + 17, t, { w: 600 }) + [...Array(100)].map((_, i) => circ(x + (Math.floor(i / 5) + 0.5) * q, y + 26 + (i % 5 + 0.5) * q, q * 0.38, i < Math.round(v * 100) ? C.muestra : C.poblacion, 'stroke="#15171b" stroke-width="1.6"')).join(""), alto = 5 * q + 30;
    s.pon(W, chico ? 2 * alto + 14 : alto, panel(0, 0, a, `Con programa: ${pc(a)}`) + panel(chico ? 0 : w + 28, chico ? alto + 14 : 0, b, `Sin programa: ${pc(b)}`));
    const r = Math.round((1 - a / b) * 1000) / 10, pts = Math.round((b - a) * 100);
    cuenta(c.raiz, `= 1 − ${dato(ma, fijo(a))} / ${dato(mb, fijo(b))} = <b>${signo(1 - a / b, 2)}</b>`);
    nota.textContent = pts === 0 ? "Las dos proporciones son iguales: no hay reducción." : pts > 0 ? `Son ${pts} ${pts === 1 ? "mujer" : "mujeres"} menos de cada 100, y una reducción de ${num(r, 1)} %. ${b < 0.06 ? "Con proporciones tan bajas, un porcentaje grande son pocas mujeres." : "Es el mismo dato dicho de dos maneras."}` : `Con programa son ${-pts} más de cada 100. Hay que averiguar por qué antes de seguir.`;
  };
  casos([ma, mb], [["El ejemplo", [0.12, 0.16]], ["Pocos casos", [0.01, 0.02]], ["Empeoró", [0.2, 0.16]]]);
  c.dibuja(pinta);
};

/** Ventas, costos y ganancia de una chacra, antes y después. */
export const funcionaCampo: Figura = (c) => {
  let r = 0.13, d = 500;
  const V = 10000, K = 6000, s = svg(c.raiz, "Ventas repartidas en costos y ganancia, antes y después"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const mr = mando(g, { rotulo: "Sube el rendimiento", letra: "r", min: 0, max: 0.4, paso: 0.01, valor: r, formato: pc, alMover: (v) => { r = dos(v); pinta(); } });
  const md = mando(g, { rotulo: "Gasta de más, en soles", letra: "d", min: 0, max: 3000, paso: 100, valor: d, formato: (v) => num(v, 0), alMover: (v) => { d = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), z = (W - 8) / 14000, v2 = V * (1 + r), k2 = K + d, g2 = v2 - k2, barra = (y: number, t: string, k: number, gan: number, col: string) => txt(2, y + 17, t, { w: 600 }) + rec(4, y + 26, k * z, 44, C.poblacion, filete) + rec(4 + k * z, y + 26, Math.max(0, gan) * z, 44, col, filete) + txt(14, y + 54, `costos ${miles(k)}`, { t: 14 }) + txt(4 + k * z + 10, y + 54, miles(gan), { color: gan * z > 60 ? "#fff" : C.tinta, w: 700 });
    s.pon(W, 160, barra(0, "Antes: vende 10 000 y gana 4000", K, V - K, C.muestra) + barra(84, `Después: vende ${miles(v2)}`, k2, g2, C.estimacion));
    const u = (r * V - d) / (V - K);
    cuenta(c.raiz, `= (${dato(mr, fijo(r))} × 10 000 − ${dato(md, num(d, 0))}) / 4000 = <b>${signo(u, 2)}</b>`);
    nota.textContent = `El rendimiento sube ${pc(r)} y la ganancia ${Math.abs(u) < 0.005 ? "queda igual" : u > 0 ? `sube ${pc(u)}` : `baja ${pc(-u)}`}. ${u < -0.004 ? "Cosecha más y gana menos, por lo que gastó para lograrlo." : u > r + 0.004 ? "Sube más que la cosecha, porque la mayor parte de los costos no cambió." : u > r - 0.005 ? "" : "Lo que gastó de más se llevó buena parte."}`;
  };
  casos([mr, md], [["El ejemplo", [0.13, 500]], ["Sin gasto extra", [0.13, 0]], ["Cosecha más, gana menos", [0.13, 2000]]]);
  c.dibuja(pinta);
};

/** Dos estudios con su margen y la diferencia entre ellos. */
export const funcionaInformar: Figura = (c) => {
  let a = 8, b = 1, ea = 3, eb = 2;
  const s = svg(c.raiz, "Efecto de dos estudios y de su diferencia, con sus márgenes"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const M = (rotulo: string, letra: string, min: number, max: number, paso: number, valor: number, pon: (v: number) => void) => mando(g, { rotulo, letra, min, max, paso, valor, formato: (v) => signo(v, 1), alMover: (v) => { pon(uno(v)); pinta(); } });
  const ma = M("Primer estudio", "hat(θ)_1", -5, 15, 0.5, a, (v) => { a = v; }), mb = M("Su repetición", "hat(θ)_2", -5, 15, 0.5, b, (v) => { b = v; });
  const mea = M("Error del primero", "EE_1", 0.5, 5, 0.5, ea, (v) => { ea = v; }), meb = M("Error de la repetición", "EE_2", 0.5, 5, 0.5, eb, (v) => { eb = v; });
  const pinta = () => {
    const W = s.ancho(), d = a - b, e = Math.hypot(ea, eb), z = d / e, lo = -16, hi = 26, X = (v: number) => 8 + ((Math.max(lo, Math.min(hi, v)) - lo) / (hi - lo)) * (W - 16);
    s.pon(W, 200, lin([X(0), 0], [X(0), 178], C.tinta, 1.6, 'stroke-dasharray="4 5"') + txt(X(0), 196, "0: ningún efecto", { a: "middle", t: 14 }) + ([["Primer estudio", a, ea, C.muestra], ["Repetición", b, eb, C.muestra], ["Diferencia", d, e, C.estimacion]] as [string, number, number, string][]).map(([t, v, x, col], i) => txt(4, i * 58 + 20, t, { w: 600 }) + lin([X(v - 1.96 * x), i * 58 + 40], [X(v + 1.96 * x), i * 58 + 40], col, 6) + circ(X(v), i * 58 + 40, 9, col, filete)).join(""));
    cuenta(c.raiz, `= (${dato(ma, signo(a, 1))} − ${b < 0 ? `(${dato(mb, signo(b, 1))})` : dato(mb, num(b, 1))}) / √(${dato(mea, num(ea, 1))}<sup>2</sup> + ${dato(meb, num(eb, 1))}<sup>2</sup>) = <b>${signo(dos(z), 2)}</b>`);
    const sa = Math.abs(a / ea) > 1.96, sb = Math.abs(b / eb) > 1.96;
    nota.textContent = `${sa && !sb ? "El primero se distingue de cero y la repetición no." : sa && sb ? "Los dos se distinguen de cero." : !sa && sb ? "Solo la repetición se distingue de cero." : "Ninguno se distingue de cero."} ${Math.abs(z) > 1.96 ? "La diferencia entre ellos es más de lo que haría el azar." : "La diferencia entre ellos podría ser azar."}`;
  };
  casos([ma, mb, mea, meb], [["El ejemplo", [8, 1, 3, 2]], ["Muy precisos", [8, 1, 1, 1]], ["Casi iguales", [5, 4, 2.3, 2.6]]]);
  c.dibuja(pinta);
};

/** Lo que puede dar el estudio, con la parte que pasa el corte. */
export const efectoEsperable: Figura = (c) => {
  let m = 2, t = 2, e = 1.25;
  const s = svg(c.raiz, "Campana de los resultados que puede dar el estudio, con el corte para llamarlo claro"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const mm = mando(g, { rotulo: "Promedio de los parecidos", letra: "μ", min: -1, max: 6, paso: 0.5, valor: m, formato: (v) => signo(v, 1), alMover: (v) => { m = v; pinta(); } });
  const mt = mando(g, { rotulo: "Cuánto varían", letra: "τ", min: 0, max: 4, paso: 0.25, valor: t, formato: (v) => num(v, 2), alMover: (v) => { t = v; pinta(); } });
  const me = mando(g, { rotulo: "Error estándar del estudio", letra: "EE", min: 0.25, max: 3, paso: 0.25, valor: e, formato: (v) => num(v, 2), alMover: (v) => { e = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), H = 196, d = Math.hypot(t, e), corte = 1.96 * e, lo = -8, hi = 14, X = (v: number) => 4 + ((v - lo) / (hi - lo)) * (W - 8), Y = (h: number) => H - 26 - h * (H - 68), p = Phi((m - corte) / d), borde: P2[] = [[X(corte), Y(0)], ...campana(m, d, corte, hi, X, Y), [X(hi), Y(0)]];
    s.pon(W, H, pol(borde, C.estimacion) + quebrada(campana(m, d, lo, hi, X, Y), C.tinta, 3) + lin([4, Y(0)], [W - 4, Y(0)], C.tinta, 1.8) + lin([X(corte), 30], [X(corte), Y(0)], C.tinta, 3, 'stroke-dasharray="6 5"') + txt(X(corte) + 8, 40, `corte: ${num(dos(corte), 2)}`, { w: 600 }) + [-5, 0, 5, 10].map((v) => txt(X(v), H - 6, signo(v), { a: "middle", t: 14 })).join("") + txt(4, 18, "Resultados que puede dar el estudio", { w: 600 }));
    cuenta(c.raiz, `= Φ((${dato(mm, signo(m, 1))} − 1.96 × ${dato(me, num(e, 2))}) / √(${dato(mt, num(t, 2))}<sup>2</sup> + ${num(e, 2)}<sup>2</sup>)) = <b>${fijo(p)}</b>`);
    nota.textContent = `En azul, los resultados claros a favor: ${pc(p)}. ${t === 0 ? "Aquí se da por seguro el efecto, y la cuenta es la del poder." : `Con una muestra enorme llegaría a ${pc(Phi(m / t))}, que es la probabilidad de que el programa sirva.`}`;
  };
  casos([mm, mt, me], [["El ejemplo", [2, 2, 1.25]], ["Muestra enorme", [2, 2, 0.25]], ["Lo que espera el cliente", [3.5, 0, 1.25]]]);
  c.dibuja(pinta);
};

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
const miles = (v: number) => String(Math.round(v)).replace(/(\d)(?=(\d{3})+$)/g, (z) => (v < 9999.5 ? z : `${z} `));

/** Edades de 23 a 62 con una parte de la gente que redondea. */
export const edadRedonda: Figura = (c) => {
  let h = 12.5, d = 1;
  const s = svg(c.raiz, "Personas de cada edad, de 23 a 62 años, con las redondeadas aparte"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Redondean su edad", min: 0, max: 100, paso: 2.5, valor: h, formato: (v) => `${fijo(v, v % 1 ? 1 : 0)} %`, alMover: (v) => { h = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Personas menos por cada año de edad", min: 0, max: 4, paso: 1, valor: d, alMover: (v) => { d = v; pinta(); } });
  casos([m1, m2], [["El ejemplo", [12.5, 1]], ["Nadie redondea", [0, 3]], ["Muchos redondean", [50, 1]]]);
  const pinta = () => {
    const W = s.ancho(), w = W / 40, H = 170, b = 200, p = h / 100;
    const v = Array.from({ length: 40 }, (_, i) => 100 + d * (19.5 - i)), y = v.map((x, i) => x * (1 - p) + (i % 5 === 2 ? p * v.slice(i - 2, i + 3).reduce((m, n) => m + n, 0) : 0));
    const top = Math.max(...y, 180), I = 100 + 4 * h;
    pon(s, W, 282, txt(0, 14, "Personas de cada edad", { w: 600 }) + y.map((x, i) => rec(i * w + 0.5, b - (x / top) * H, w - 1, (x / top) * H, i % 5 === 2 ? C.estimacion : C.claro, filete)).join("") + lin([0, b], [W, b], C.tinta, 2) + [30, 40, 50, 60].map((k) => txt((k - 23 + 0.5) * w, b + 18, k, { a: "middle", t: 13 })).join("") + leyenda(0, b + 46, C.estimacion, "terminan en 0 o 5") + leyenda(W / 2, b + 46, C.claro, "las demás") + txt(0, b + 76, `Índice de Whipple: ${fijo(I, 0)}`, { w: 600 }));
    cuenta(c.raiz, `= 100 + 400 × ${fijo(p, 3)} = <b>${fijo(I, 0)}</b>`);
    nota.textContent = h === 0 ? "Sin redondeo el índice es 100, aunque la población baje con la edad." : `Edades ${I < 105 ? "muy exactas" : I < 110 ? "bastante exactas" : I < 125 ? "aproximadas" : I < 175 ? "toscas" : "muy toscas"}, según las categorías de Naciones Unidas.`;
  };
  c.dibuja(pinta);
};

/** Nacimientos por año, con una parte corrida al otro lado del límite. */
export const nacimientosCorridos: Figura = (c) => {
  let k = 55, B = 205;
  const s = svg(c.raiz, "Nacidos por año a los dos lados del límite del módulo"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Niños corridos", min: 0, max: 100, paso: 5, valor: k, alMover: (v) => { k = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Nacidos por año de verdad", min: 105, max: 305, paso: 10, valor: B, alMover: (v) => { B = v; pinta(); } });
  casos([m1, m2], [["El ejemplo", [55, 205]], ["Fechas correctas", [0, 205]], ["Casi la mitad", [100, 205]]]);
  const pinta = () => {
    const W = s.ancho(), w = W / 6, H = 150, b = 186, f = B + k, d = B - k, v = [B - 7, B, f, d, B - 5, B - 9], Y = (x: number) => (x / 410) * H;
    pon(s, W, 262, txt(0, 14, "Niños anotados por año de nacimiento", { w: 600 }) + v.map((x, i) => rec(i * w + 5, b - Y(x), w - 10, Y(x), i < 3 ? C.claro : C.estimacion, TINTA) + txt((i + 0.5) * w, b - Y(x) - 6, x, { a: "middle", t: 13, w: 600 }) + txt((i + 0.5) * w, b + 18, 2018 + i, { a: "middle", t: 13 })).join("") + lin([0, b], [W, b], C.tinta, 2) + lin([3 * w, 26], [3 * w, b + 8], C.tinta, 3) + leyenda(0, b + 44, C.claro, "sin módulo") + leyenda(W / 2, b + 44, C.estimacion, "con módulo") + txt(0, b + 72, `Se corrió el ${fijo((100 * (f - d)) / (f + d), 1)} %`, { w: 600 }));
    cuenta(c.raiz, `= (${f} - ${d}) / (${f} + ${d}) = <b>${fijo((f - d) / (f + d), 3)}</b>`);
    nota.textContent = k === 0 ? "Los dos años del borde se parecen a sus vecinos." : `Una torre a un lado del límite y un hueco al otro: faltan ${k} niños en 2021.`;
  };
  c.dibuja(pinta);
};

/** Mil mujeres en unión según lo que usan o necesitan. */
export const demandaPlanificacion: Figura = (c) => {
  let m = 480, u = 200, i = 70;
  const s = svg(c.raiz, "Mil mujeres: método moderno, tradicional, lo necesitan o no lo necesitan"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Método moderno", min: 10, max: 500, paso: 10, valor: m, alMover: (v) => { m = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Método tradicional", min: 0, max: 250, paso: 10, valor: u, alMover: (v) => { u = v; pinta(); } });
  const m3 = mando(g, { rotulo: "No usan y lo necesitan", min: 0, max: 250, paso: 10, valor: i, alMover: (v) => { i = v; pinta(); } });
  casos([m1, m2, m3], [["El ejemplo", [480, 200, 70]], ["Pocas usan, pocas necesitan", [300, 20, 30]], ["Mucha demanda sin atender", [200, 100, 250]]]);
  const pinta = () => {
    const W = s.ancho(), D = m + u + i, X = (v: number) => (v / 1000) * W, p = (100 * m) / D;
    pon(s, W, 232, txt(0, 14, "1000 mujeres en unión", { w: 600 }) + rec(0, 26, X(m), 38, C.estimacion, TINTA) + rec(X(m), 26, X(u), 38, C.claro, TINTA) + rec(X(m + u), 26, X(i), 38, C.muestra, TINTA) + rec(X(D), 26, X(1000 - D), 38, C.poblacion, TINTA) + leyenda(0, 90, C.estimacion, "moderno") + leyenda(W / 2, 90, C.claro, "tradicional") + leyenda(0, 116, C.muestra, "lo necesitan") + leyenda(W / 2, 116, C.poblacion, "no lo necesitan") + barra(W, 158, i / 10, 100, "Demanda sin atender", `${fijo(i / 10, 0)} %`, C.muestra) + barra(W, 208, p, 100, "Atendida con moderno", `${fijo(p, 1)} %`, C.estimacion));
    cuenta(c.raiz, `= ${m} / (${m} + ${u} + ${i}) = <b>${fijo(m / D, 3)}</b>`);
    nota.textContent = `Usa algún método el ${fijo((m + u) / 10, 0)} %. Las otras se reparten entre quienes lo necesitan y quienes no.`;
  };
  c.dibuja(pinta);
};

const EDADES = [3.0, 5.9, 11.7, 20.7, 28.7];
/** Porcentaje por edad y el promedio según cuántas mayores quedan. */
export const embarazoAdolescente: Figura = (c) => {
  let q = 100, z = 28.7;
  const s = svg(c.raiz, "Ya madres o embarazadas a cada edad, y el promedio del distrito"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Chicas de 18 y de 19, por cada 100 de 15", min: 10, max: 200, paso: 10, valor: q, alMover: (v) => { q = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Porcentaje a los 19", min: 20.7, max: 40.7, paso: 1, valor: z, formato: (v) => fijo(v, 1), alMover: (v) => { z = v; pinta(); } });
  casos([m1, m2], [["Cien de cada edad", [100, 28.7]], ["Las mayores se van", [50, 28.7]], ["Llegan a trabajar", [200, 28.7]]]);
  const pinta = () => {
    const W = s.ancho(), v = [...EDADES.slice(0, 4), z], n = [100, 100, 100, q, q], N = 300 + 2 * q, P = v.reduce((a, x, i) => a + x * n[i], 0) / N, H = 150, b = 186, Y = (x: number) => (x / 42) * H;
    let x0 = 0;
    const B = v.map((x, i) => { const w = (n[i] / N) * W, r = rec(x0, b - Y(x), w, Y(x), i > 2 ? C.estimacion : C.claro, TINTA) + (w > 34 ? txt(x0 + w / 2, b - Y(x) - 6, fijo(x, 1), { a: "middle", t: 13, w: 600 }) : "") + (w > 16 ? txt(x0 + w / 2, b + 18, 15 + i, { a: "middle", t: 13 }) : ""); x0 += w; return r; }).join("");
    pon(s, W, 252, txt(0, 14, "Ya madres o embarazadas a cada edad, en %", { w: 600 }) + B + lin([0, b], [W, b], C.tinta, 2) + txt(0, b + 46, "Ancho: cuántas chicas hay de esa edad", { t: 13 }) + txt(W, b + 64, `De 15 a 19 años: ${fijo(P, 1)} %`, { a: "end", w: 600 }));
    cuenta(c.raiz, `= (100 × ${fijo(3 + 5.9 + 11.7, 1)} + ${q} × ${fijo(20.7 + z, 1)}) / ${N} = <b>${fijo(P, 1)}</b>`);
    nota.textContent = z === 28.7 && q !== 100 ? `A cada edad es igual que antes, y el total pasó de 14.0 a ${fijo(P, 1)} %.` : `A los 19 años les pasó al ${fijo(z, 1)} %, y en el total aparece como ${fijo(P, 1)} %.`;
  };
  c.dibuja(pinta);
};

/** La razón por las hermanas, con el intervalo de unas pocas muertes. */
export const muerteMaterna: Figura = (c) => {
  let m = 6, n = 1500, f = 2.5;
  const s = svg(c.raiz, "Razón de muerte materna y su intervalo aproximado"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Muertes contadas", min: 4, max: 60, paso: 1, valor: m, alMover: (v) => { m = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Hermanas, ajustadas por edad", min: 500, max: 10000, paso: 500, valor: n, formato: miles, alMover: (v) => { n = v; pinta(); } });
  const m3 = mando(g, { rotulo: "Hijos por mujer", min: 1.5, max: 7, paso: 0.5, valor: f, formato: (v) => fijo(v, 1), alMover: (v) => { f = v; pinta(); } });
  casos([m1, m2, m3], [["El ejemplo", [6, 1500, 2.5]], ["Seis veces más hermanas", [36, 9000, 2.5]], ["Más hijos por mujer", [6, 1500, 5]]]);
  const pinta = () => {
    const W = s.ancho(), R = (k: number) => 1e5 * (1 - (1 - k / n) ** (1 / f)), a = R(m - 2 * Math.sqrt(m)), b = R(m + 2 * Math.sqrt(m)), r = R(m), top = [500, 1000, 2000, 5000, 10000, 20000].find((t) => t > b * 1.05) ?? 20000, X = (v: number) => 14 + (v / top) * (W - 40);
    pon(s, W, 150, txt(0, 14, "Muertes por cada 100 000 nacidos vivos", { w: 600 }) + txt(X(r) < 60 ? 0 : X(r) > W - 60 ? W : X(r), 46, `${fijo(r, 0)}`, { a: X(r) < 60 ? "start" : X(r) > W - 60 ? "end" : "middle", w: 600 }) + lin([X(a), 68], [X(b), 68], C.estimacion, 8) + circ(X(r), 68, 9, C.estimacion, 'stroke="#fff" stroke-width="2"') + lin([X(0), 98], [X(top), 98], C.tinta, 2) + [0, top / 2, top].map((t, i) => lin([X(t), 94], [X(t), 102], C.tinta, 2) + txt(X(t), 120, miles(t), { a: i === 2 ? "end" : i ? "middle" : "start", t: 13 })).join("") + txt(0, 146, `Intervalo: de ${fijo(a, 0)} a ${fijo(b, 0)}`, { w: 600, t: 14 }));
    const q = Number((1 - m / n).toFixed(5)), e = Number((1 / f).toFixed(4));
    cuenta(c.raiz, `= 100000 × (1 - ${q}<sup>${e}</sup>) = <b>${fijo(1e5 * (1 - q ** e), 0)}</b>`);
    nota.textContent = b / a > 4 ? `Con ${m} muertes, el extremo alto es ${fijo(b / a, 0)} veces el bajo: no sirve para comparar.` : `Con ${m} muertes ya se sabe algo, y siguen siendo de unos diez años atrás.`;
  };
  c.dibuja(pinta);
};

/** Cien partos: lo que pasó y lo que cuentan las madres. */
export const recuerdoParto: Figura = (c) => {
  let a = 90, e = 75;
  const s = svg(c.raiz, "Cien partos observados y lo que las madres cuentan"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz), p = (v: number) => `${v} %`;
  const m1 = mando(g, { rotulo: "Si pasó, dice que sí", min: 0, max: 100, paso: 5, valor: a, formato: p, alMover: (v) => { a = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Si no pasó, dice que sí", min: 0, max: 100, paso: 5, valor: e, formato: p, alMover: (v) => { e = v; pinta(); } });
  casos([m1, m2], [["Lavado de manos", [90, 75]], ["Una cesárea", [100, 0]], ["Total bien, personas mal", [60, 60]]]);
  const pinta = () => {
    const W = s.ancho(), x = 0.6 * a, y = 0.4 * e, d = x + y, X = (v: number) => (v / 100) * W, k = (a + 100 - e) / 2;
    pon(s, W, 214, txt(0, 14, "Pasó en 60 partos", { w: 600 }) + rec(0, 24, X(60), 32, C.poblacion, TINTA) + rec(0, 24, X(x), 32, C.estimacion, TINTA) + txt(0, 82, "No pasó en 40", { w: 600 }) + rec(0, 92, X(40), 32, C.poblacion, TINTA) + rec(0, 92, X(y), 32, C.claro, TINTA) + leyenda(0, 150, C.estimacion, "sí, y pasó") + leyenda(W / 2, 150, C.claro, "sí, y no pasó") + txt(0, 180, `Dicen que sí: ${fijo(d, 0)}. Se vio: 60`, { w: 600, t: 14 }) + txt(0, 206, `Promedio de aciertos: ${fijo(k, 1)} %`, { w: 600, t: 14 }));
    cuenta(c.raiz, `= (${fijo(x, 0)} + ${fijo(y, 0)}) / 60 = <b>${fijo(d / 60, 2)}</b>`);
    nota.textContent = k < 60 ? (Math.abs(d - 60) < 6 ? "El total coincide y las personas no: es casi una moneda al aire." : "Quien lo recibió y quien no contestan casi lo mismo. La pregunta no sirve.") : k > 85 ? "Lo recuerdan bien. Se puede preguntar." : "Distingue algo. Se usa con cuidado, y no para comparar grupos chicos.";
  };
  c.dibuja(pinta);
};

/** Pesos al nacer con un montón en 2500. */
export const bajoPesoNacer: Figura = (c) => {
  let b = 35, r = 24;
  const s = svg(c.raiz, "Quinientos bebés pesados: menos de 2500, justo 2500 y más"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Menos de 2500 gramos", min: 5, max: 80, paso: 1, valor: b, alMover: (v) => { b = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Justo 2500", min: 0, max: 80, paso: 4, valor: r, alMover: (v) => { r = v; pinta(); } });
  casos([m1, m2], [["El ejemplo", [35, 24]], ["Balanza digital", [41, 0]], ["Mucho redondeo", [25, 60]]]);
  const pinta = () => {
    const W = s.ancho(), w = W / 25, z = (i: number) => (i < b ? C.estimacion : i < b + r / 4 ? C.muestra : i < b + r ? C.claro : C.poblacion), p = (100 * b) / 500, q = (100 * (b + r / 4)) / 500;
    pon(s, W, 342, txt(0, 14, "500 bebés que se pesaron", { w: 600 }) + Array.from({ length: 500 }, (_, i) => rec((i % 25) * w + 0.5, 24 + Math.floor(i / 25) * 7, w - 1, 6, z(i))).join("") + leyenda(0, 188, C.estimacion, "menos de 2500") + leyenda(W / 2, 188, C.poblacion, "más de 2500") + leyenda(0, 214, C.muestra, "2500 justos que cuentan") + leyenda(0, 240, C.claro, "2500 justos que no") + barra(W, 274, p, 30, "Sin corregir", `${fijo(p, 1)} %`, C.claro) + barra(W, 326, q, 30, "Corregido", `${fijo(q, 1)} %`, C.estimacion));
    cuenta(c.raiz, `= (${b} + ${r} / 4) / 500 = <b>${fijo(q / 100, 3)}</b>`);
    nota.textContent = r === 0 ? "Sin montón en 2500 no hay nada que corregir." : `El redondeo esconde ${fijo(q - p, 1)} puntos.`;
  };
  c.dibuja(pinta);
};

const MINIMOS = [[24, 30, 7], [30, 36, 9], [36, 42, 11], [42, 48, 13], [48, 60, 15]];
/** El mínimo sube con los meses. */
export const desarrolloInfantil: Figura = (c) => {
  let e = 43, p = 12;
  const s = svg(c.raiz, "Mínimo de puntos esperado a cada edad y los de un niño"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Edad en meses", min: 24, max: 59, paso: 1, valor: e, alMover: (v) => { e = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Cosas que ya hace, de 20", min: 0, max: 20, paso: 1, valor: p, alMover: (v) => { p = v; pinta(); } });
  casos([m1, m2], [["43 meses y 12 puntos", [43, 12]], ["Dos meses menos", [41, 12]], ["Cuatro años", [50, 14]]]);
  const pinta = () => {
    const W = s.ancho(), x0 = 30, H = 180, y0 = 28, b = y0 + H, X = (v: number) => x0 + ((v - 24) / 36) * (W - x0), Y = (v: number) => b - (v / 20) * (H - 8), k = MINIMOS.find((q) => e >= q[0] && e < q[1])![2];
    pon(s, W, 270, txt(0, 14, "Cosas que ya hace", { w: 600 }) + rec(x0, y0, W - x0, H, C.poblacion, filete) + MINIMOS.map(([i, j, q]) => rec(X(i), Y(q), X(j) - X(i), b - Y(q), C.claro) + lin([X(i), Y(q)], [X(j), Y(q)], C.tinta, 3) + txt((X(i) + X(j)) / 2, b - 10, q, { a: "middle", w: 600 })).join("") + [0, 10, 20].map((v) => txt(x0 - 6, Y(v) + (v ? 5 : 0), v, { a: "end", t: 13 })).join("") + [24, 36, 48].map((v) => txt(X(v), b + 18, v, { a: "middle", t: 13 })).join("") + txt(W, b + 18, "meses", { a: "end", t: 13 }) + circ(X(e + 0.5), Y(p), 10, C.estimacion, 'stroke="#fff" stroke-width="2"') + leyenda(0, b + 50, C.claro, "por debajo del mínimo"));
    cuenta(c.raiz, `= ${p} - ${k} = <b>${p - k}</b>`);
    nota.textContent = p >= k ? `A los ${e} meses se esperan ${k}: llega.` : `A los ${e} meses se esperan ${k}: no llega. No es un diagnóstico.`;
  };
  c.dibuja(pinta);
};

/** Castigo físico y gritos, con los niños que reciben los dos. */
export const crianzaViolenta: Figura = (c) => {
  let f = 32, r = 48, a = 24;
  const s = svg(c.raiz, "Cien niños: castigo físico, gritos y los dos"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz), p = (v: number) => `${v} %`;
  const m1 = mando(g, { rotulo: "Castigo físico", min: 0, max: 60, paso: 1, valor: f, formato: p, alMover: (v) => { f = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Gritos o insultos", min: 0, max: 80, paso: 1, valor: r, formato: p, alMover: (v) => { r = v; pinta(); } });
  const m3 = mando(g, { rotulo: "Los dos", min: 0, max: 60, paso: 1, valor: a, formato: p, alMover: (v) => { a = v; pinta(); } });
  casos([m1, m2, m3], [["El ejemplo", [32, 48, 24]], ["Los mismos niños", [32, 48, 32]], ["Niños distintos", [32, 48, 0]]]);
  const pinta = () => {
    const W = s.ancho(), k = Math.max(f + r - 100, Math.min(a, f, r)), t = f + r - k, X = (v: number) => (v / 100) * W;
    pon(s, W, 204, txt(0, 14, "De cada 100 niños", { w: 600 }) + rec(0, 24, W, 30, C.poblacion, filete) + rec(0, 24, X(f), 30, C.muestra, TINTA) + rec(0, 60, W, 30, C.poblacion, filete) + rec(X(f - k), 60, X(r), 30, C.claro, TINTA) + rec(0, 102, W, 30, C.poblacion, filete) + rec(0, 102, X(t), 30, C.estimacion, TINTA) + leyenda(0, 158, C.muestra, "castigo físico") + leyenda(W / 2, 158, C.claro, "gritos o insultos") + leyenda(0, 184, C.estimacion, `alguno: ${t} %`));
    cuenta(c.raiz, `= ${f} + ${r} - ${k} = <b>${t}</b>`);
    nota.textContent = k === 0 ? "Si ningún niño recibe las dos cosas, los porcentajes se suman." : `${k} de cada 100 niños reciben las dos cosas y se cuentan una vez.`;
  };
  c.dibuja(pinta);
};

/** Casos que debería encontrar cada ventana, y los que se recuerdan. */
export const diarreaSemanas: Figura = (c) => {
  let n = 10, d = 0.5, o = 36;
  const s = svg(c.raiz, "Niños con diarrea según las semanas por las que se pregunta"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Casos nuevos por semana, de cada 100", min: 1, max: 15, paso: 1, valor: n, alMover: (v) => { n = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Semanas que dura", min: 0.1, max: 2, paso: 0.1, valor: d, formato: (v) => fijo(v, 1), alMover: (v) => { d = v; pinta(); } });
  const m3 = mando(g, { rotulo: "Se olvida en dos semanas", min: 0, max: 80, paso: 1, valor: o, formato: (v) => `${v} %`, alMover: (v) => { o = v; pinta(); } });
  casos([m1, m2, m3], [["El ejemplo", [10, 0.5, 36]], ["Nadie olvida", [10, 0.5, 0]], ["Casos largos", [6, 1.5, 20]]]);
  const pinta = () => {
    const W = s.ancho(), a = n * (1 + d), b = n * (2 + d), q = b * (1 - o / 100);
    pon(s, W, 190, barra(W, 26, a, 60, "Última semana, sin olvido", `${fijo(a, 1)} %`, C.claro) + barra(W, 82, b, 60, "Dos semanas, sin olvido", `${fijo(b, 1)} %`, C.claro) + barra(W, 138, q, 60, "Dos semanas, lo que se cuenta", `${fijo(q, 1)} %`, C.estimacion));
    cuenta(c.raiz, `= ${n} × (2 + ${fijo(d, 1)}) = <b>${fijo(b, 1)}</b>`);
    nota.textContent = q < a ? "Con tanto olvido, preguntar por más tiempo encuentra menos casos." : o === 0 ? "Sin olvido, la ventana larga siempre encuentra más." : `Se pierden ${fijo(b - q, 1)} casos de cada 100 niños, casi todos leves.`;
  };
  c.dibuja(pinta);
};

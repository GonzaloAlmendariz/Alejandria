import { fijo, num } from "../comun/numeros";
import { C, casos, circ, cuenta, dato, dice, el, filete, lin, mando, quebrada, rec, svg, txt, type Figura, type P2 } from "./kit";

const redondo = (v: number, k = 2) => Math.round(v * 10 ** k) / 10 ** k;
const miles = (v: number) => { const t = String(Math.round(Math.abs(v))); return (v < 0 ? "−" : "") + (t.length > 4 ? t.replace(/\B(?=(\d{3})+$)/g, " ") : t); };
const juntos = (v: number) => miles(v).replace(/ /g, "\u00a0");
/** Barras una debajo de otra, con su rótulo encima. */
const barras = (W: number, D: [string, number, string][], tope: number) => D.map(([n, v, col], i) => txt(4, i * 56 + 17, n, { w: 600 }) + rec(4, i * 56 + 25, (Math.max(0, Math.min(v, tope)) / tope) * (W - 8), 24, col, filete)).join("");

/** El gasto en un lugar, por quién lo paga. */
export const gastoLugar: Figura = (c) => {
  let L = 6, R = 9, N = 5, P = 4;
  const s = svg(c.raiz, "Gasto en un distrito según el nivel de gobierno que paga"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const mL = mando(G, { rotulo: "Municipio, en millones", min: 0, max: 20, paso: 1, valor: L, alMover: (v) => { L = v; pinta(); } });
  const mR = mando(G, { rotulo: "Región, en millones", min: 0, max: 20, paso: 1, valor: R, alMover: (v) => { R = v; pinta(); } });
  const mN = mando(G, { rotulo: "Gobierno nacional, en millones", min: 0, max: 20, paso: 1, valor: N, alMover: (v) => { N = v; pinta(); } });
  const mP = mando(G, { rotulo: "Habitantes, en miles", min: 1, max: 20, paso: 1, valor: P, alMover: (v) => { P = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), t = L + R + N, u = (W - 8) / 60 * (t <= 30 ? 2 : 1);
    s.pon(W, 116, txt(4, 17, `Los tres niveles: ${t} millones`, { w: 600 }) + rec(4, 25, L * u, 24, C.muestra, filete) + rec(4 + L * u, 25, R * u, 24, C.estimacion, filete) + rec(4 + (L + R) * u, 25, N * u, 24, C.poblacion, filete) + txt(4, 73, `Solo el municipio: ${L} millones`, { w: 600 }) + rec(4, 81, L * u, 24, C.muestra, filete));
    cuenta(c.raiz, `= (${dato(mL, L)} + ${dato(mR, R)} + ${dato(mN, N)}) × 1000 / ${dato(mP, P)} = <b>${miles((t * 1000) / P)}</b>`);
    nota.textContent = t === 0 ? "No hay gasto registrado en el lugar." : `Son ${juntos((t * 1000) / P)} soles por persona. Con solo el municipio saldrían ${juntos((L * 1000) / P)}.`;
  };
  casos([mL, mR, mN, mP], [["El distrito", [6, 9, 5, 4]], ["Municipio con canon", [18, 6, 4, 4]], ["Muy poblado", [12, 14, 10, 20]]]);
  c.dibuja(pinta);
};

/** Muertes registradas y las que habría según la cobertura. */
export const muertesRegistradas: Figura = (c) => {
  let R = 716, k = 0.72;
  const s = svg(c.raiz, "Muertes registradas y muertes que faltan en el registro"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const mR = mando(G, { rotulo: "Muertes registradas", letra: "R", min: 100, max: 1000, paso: 1, valor: R, alMover: (v) => { R = v; pinta(); } });
  const mk = mando(G, { rotulo: "Cobertura", letra: "c", min: 0.4, max: 1, paso: 0.01, valor: k, formato: (v) => fijo(v), alMover: (v) => { k = redondo(v); pinta(); } });
  const pinta = () => {
    const W = s.ancho(), t = R / k, tope = Math.max(1200, t), u = (W - 8) / tope;
    s.pon(W, 108, txt(4, 17, `Registradas: ${R}`, { w: 600 }) + rec(4, 28, R * u, 40, C.muestra, filete) + rec(4 + R * u, 28, (t - R) * u, 40, C.estimacion, filete) + txt(4, 96, `en azul, sin registrar: ${num(t - R, 0)}`, { t: 14 }));
    cuenta(c.raiz, `= ${dato(mR, R)} / ${dato(mk, fijo(k))} = <b>${num(t, 0)}</b>`);
    nota.textContent = k === 1 ? "Todas llegan al registro: la cifra se usa tal cual." : `De cada 100 muertes, ${num(100 * k, 0)} llegan al registro. Habría habido cerca de ${juntos(t)}.`;
  };
  casos([mR, mk], [["Como en 2016", [577, 0.58]], ["Como en 2019", [716, 0.72]], ["Registro completo", [1000, 1]]]);
  c.dibuja(pinta);
};

/** Los que están y los que faltan: el ancho es la parte, el alto el porcentaje. */
export const nacimientosRegistrados: Figura = (c) => {
  let k = 0.7, a = 6, b = 12;
  const s = svg(c.raiz, "Porcentaje de bajo peso entre los registrados, los que faltan y todos"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const mk = mando(G, { rotulo: "Parte registrada", letra: "c", min: 0.4, max: 1, paso: 0.05, valor: k, formato: (v) => fijo(v), alMover: (v) => { k = redondo(v); pinta(); } });
  const ma = mando(G, { rotulo: "Bajo peso, registrados", letra: "a", min: 0, max: 20, paso: 1, valor: a, formato: (v) => `${v} %`, alMover: (v) => { a = v; pinta(); } });
  const mb = mando(G, { rotulo: "Bajo peso, los que faltan", letra: "b", min: 0, max: 20, paso: 1, valor: b, formato: (v) => `${v} %`, alMover: (v) => { b = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), t = k * a + (1 - k) * b, Y = (v: number) => 176 - (v / 20) * 132, x = 4 + k * (W - 8);
    s.pon(W, 206, txt(4, 17, `Todos: ${num(t, 1)} %`, { w: 600 }) + rec(4, Y(a), x - 4, 176 - Y(a), C.muestra, filete) + (k < 1 ? rec(x, Y(b), W - 4 - x, 176 - Y(b), C.estimacion, filete) : "") + lin([4, Y(t)], [W - 4, Y(t)], C.real, 4) + lin([4, 176], [W - 4, 176]) + txt(4, 200, "registrados", { t: 14 }) + (k < 1 ? txt(W - 4, 200, "faltan", { t: 14, a: "end" }) : ""));
    cuenta(c.raiz, `= ${dato(mk, fijo(k))} × ${dato(ma, a)} + (1 − ${fijo(k)}) × ${dato(mb, b)} = <b>${num(t, 1)}</b>`);
    nota.textContent = k === 1 ? "Están todos: el registro da la cifra correcta." : a === b ? "Los que faltan son iguales a los registrados, y el registro acierta." : `El registro dice ${a} %. Con los que faltan, la línea roja queda en ${num(t, 1)} %.`;
  };
  casos([mk, ma, mb], [["El ejemplo", [0.7, 6, 12]], ["Casi todos", [0.95, 6, 12]], ["Iguales", [0.7, 6, 6]]]);
  c.dibuja(pinta);
};

/** Filas de la tabla unida: el mismo contrato repetido. */
export const comprasAbiertas: Figura = (c) => {
  let M = 50, f = 3;
  const s = svg(c.raiz, "Filas de una tabla unida, con un contrato repetido"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const mM = mando(G, { rotulo: "Primer contrato, en millones", letra: "M_i", min: 10, max: 90, paso: 5, valor: M, alMover: (v) => { M = v; pinta(); } });
  const mf = mando(G, { rotulo: "Filas que ocupa", letra: "f_i", min: 1, max: 6, paso: 1, valor: f, alMover: (v) => { f = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), u = (W - 8) / 90, F = [...Array(f)].map((_, i) => rec(4, 26 + i * 26, M * u, 20, i === 0 ? C.muestra : C.poblacion, filete)).join(""), y = 26 + f * 26 + 22;
    s.pon(W, y + 40, txt(4, 17, `Primer contrato, ${f} ${f === 1 ? "fila" : "filas"}`, { w: 600 }) + F + txt(4, y, "Segundo contrato, 1 fila", { w: 600 }) + rec(4, y + 9, 30 * u, 20, C.muestra, filete));
    cuenta(c.raiz, `= ${dato(mM, M)} × ${dato(mf, f)} + 30 × 1 = <b>${M * f + 30}</b>`);
    nota.textContent = f === 1 ? `Una fila por contrato: la suma, ${M + 30}, es correcta.` : `La columna suma ${M * f + 30} millones. En negro lo que se cuenta una vez: ${M + 30}.`;
  };
  casos([mM, mf], [["Tres productos", [50, 3]], ["Seis productos", [50, 6]], ["Una fila por contrato", [50, 1]]]);
  c.dibuja(pinta);
};

/** Obras chicas y grandes, contadas por número y por dinero. */
export const obrasParadas: Figura = (c) => {
  let n = 4, m = 80;
  const s = svg(c.raiz, "Parte de las obras y parte del dinero según la causa"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const mn = mando(G, { rotulo: "Obras de 5 millones, sin dinero", min: 1, max: 20, paso: 1, valor: n, alMover: (v) => { n = v; pinta(); } });
  const mm = mando(G, { rotulo: "Obra en pleito, en millones", min: 5, max: 200, paso: 5, valor: m, alMover: (v) => { m = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), L = W - 8, pn = 1 / (n + 1), pm = m / (m + 5 * n), dos = (y: number, p: number) => rec(4, y, L * p, 26, C.estimacion, filete) + rec(4 + L * p, y, L * (1 - p), 26, C.poblacion, filete);
    s.pon(W, 146, txt(4, 17, `Obras: ${num(100 * pn, 0)} % en pleito`, { w: 600 }) + dos(25, pn) + txt(4, 77, `Dinero: ${num(100 * pm, 0)} % en pleito`, { w: 600 }) + dos(85, pm) + txt(4, 136, "en azul, el pleito", { t: 14 }));
    cuenta(c.raiz, `= ${dato(mm, m)} / (${m} + 5 × ${dato(mn, n)}) = <b>${num(pm, 2)}</b>`);
    nota.textContent = `El pleito es ${num(100 * pn, 0)} % de las obras y ${num(100 * pm, 0)} % del dinero. ${pm > 0.5 && pn < 0.5 ? "Cada cifra daría un titular distinto." : "Aquí las dos cifras cuentan algo parecido."}`;
  };
  casos([mn, mm], [["El ejemplo", [4, 80]], ["Todas iguales", [4, 5]], ["Muchas chicas", [20, 80]]]);
  c.dibuja(pinta);
};

/** Puestos y personas. */
export const planillaPuestos: Figura = (c) => {
  let J = 105, k = 1.05;
  const s = svg(c.raiz, "Puestos en planilla y personas que los ocupan"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const mJ = mando(G, { rotulo: "Puestos, en miles", letra: "J", min: 20, max: 200, paso: 1, valor: J, alMover: (v) => { J = v; pinta(); } });
  const mk = mando(G, { rotulo: "Puestos por persona", letra: "k", min: 1, max: 1.5, paso: 0.05, valor: k, formato: (v) => fijo(v), alMover: (v) => { k = redondo(v); pinta(); } });
  const pinta = () => {
    const W = s.ancho(), t = J / k;
    s.pon(W, 116, barras(W, [[`Puestos: ${J} mil`, J, C.muestra], [`Personas: ${num(t, 1)} mil`, t, C.estimacion]], 200));
    cuenta(c.raiz, `= ${dato(mJ, J)} / ${dato(mk, fijo(k))} = <b>${num(t, 1)}</b>`);
    nota.textContent = k === 1 ? "Nadie tiene dos puestos: contar puestos es contar personas." : `Hay ${num(J - t, 1)} mil puestos que son el segundo o tercer trabajo de alguien.`;
  };
  casos([mJ, mk], [["La región", [105, 1.05]], ["Docentes por horas", [60, 1.5]], ["Un puesto cada uno", [105, 1]]]);
  c.dibuja(pinta);
};

/** Luz y economía: la recta de las ciudades o la del campo. */
export const lucesNoche: Figura = (c) => {
  let b = 0.94, x = 20;
  const s = svg(c.raiz, "Diferencia de economía según la diferencia de luz"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const mb = mando(G, { rotulo: "Economía por 1 % de luz", letra: "b", min: 0, max: 1.2, paso: 0.01, valor: b, formato: (v) => fijo(v), alMover: (v) => { b = redondo(v); pinta(); } });
  const mx = mando(G, { rotulo: "Luz de más", letra: "x", min: 0, max: 50, paso: 1, valor: x, formato: (v) => `${v} %`, alMover: (v) => { x = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), X = (v: number) => 10 + (v / 50) * (W - 24), Y = (v: number) => 176 - (v / 60) * 146;
    const recta = (k: number, col: string, w: number, extra = "") => quebrada([[X(0), Y(0)], [X(50), Y(50 * k)]] as P2[], col, w, extra);
    s.pon(W, 206, lin([10, 176], [W - 4, 176]) + lin([10, 176], [10, 24]) + recta(0.94, C.poblacion, 3, 'stroke-dasharray="7 6"') + recta(0.09, C.poblacion, 3, 'stroke-dasharray="7 6"') + recta(b, C.estimacion, 5) + circ(X(x), Y(b * x), 8, C.muestra) + txt(18, 32, "economía de más", { t: 14 }) + txt(W - 4, 200, "luz de más", { t: 14, a: "end" }));
    cuenta(c.raiz, `= ${dato(mb, fijo(b))} × ${dato(mx, x)} = <b>${num(b * x, 1)}</b>`);
    nota.textContent = `Con ${x}\u00a0% más de luz, la economía sería ${num(b * x, 1)}\u00a0% mayor. ${b < 0.2 ? "Es tan poco que en el campo la luz no sirve para comparar. La línea blanca es la ciudad." : "La línea blanca de abajo es el campo."}`;
  };
  casos([mb, mx], [["Ciudades", [0.94, 20]], ["Zonas rurales", [0.09, 20]], ["Más luz", [0.94, 50]]]);
  c.dibuja(pinta);
};

/** La lluvia del año sobre lo que suele llover ahí. */
export const lluviaLugar: Figura = (c) => {
  let x = 420, m = 600, d = 120;
  const s = svg(c.raiz, "Lluvia de este año frente a los años normales del lugar"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const mx = mando(G, { rotulo: "Lluvia de este año", letra: "x", min: 0, max: 1200, paso: 10, valor: x, alMover: (v) => { x = v; pinta(); } });
  const mm = mando(G, { rotulo: "Lluvia normal", letra: "m", min: 100, max: 1000, paso: 50, valor: m, alMover: (v) => { m = v; pinta(); } });
  const md = mando(G, { rotulo: "Lo que suele variar", letra: "d", min: 40, max: 300, paso: 10, valor: d, alMover: (v) => { d = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), X = (v: number) => 8 + (Math.min(1300, Math.max(0, v)) / 1300) * (W - 16), a = (x - m) / d;
    s.pon(W, 146, rec(X(m - 2 * d), 34, X(m + 2 * d) - X(m - 2 * d), 60, C.claro, filete) + rec(X(m - d), 34, X(m + d) - X(m - d), 60, C.poblacion, filete) + lin([X(m), 34], [X(m), 94], C.tinta, 2, 'stroke-dasharray="5 5"') + lin([4, 94], [W - 4, 94]) + circ(X(x), 64, 11, C.muestra, `stroke="${C.poblacion}" stroke-width="3"`) + txt(4, 18, "en blanco, un año normal", { t: 14 }) + txt(4, 118, "0", { t: 14 }) + txt(W - 4, 118, "1300 milímetros", { t: 14, a: "end" }));
    cuenta(c.raiz, `= (${dato(mx, x)} − ${dato(mm, m)}) / ${dato(md, d)} = <b>${num(a, 2)}</b>`);
    nota.textContent = Math.abs(a) <= 1 ? "Dentro de lo que ese lugar conoce." : `Un año ${Math.abs(a) > 2 ? "muy " : ""}${a < 0 ? "seco" : "lluvioso"} para ese lugar: ${num(Math.abs(a), 1)} desviaciones ${a < 0 ? "por debajo" : "por encima"} de lo normal.`;
  };
  casos([mx, mm, md], [["Año seco", [420, 600, 120]], ["Misma falta, otro lugar", [420, 600, 300]], ["Año muy lluvioso", [1100, 800, 150]]]);
  c.dibuja(pinta);
};

/** Votos del primero, del segundo, los demás y los que no son válidos. */
export const votosDistrito: Figura = (c) => {
  let a = 1050, b = 960, V = 3000;
  const s = svg(c.raiz, "Votos de los dos primeros y del resto"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const ma = mando(G, { rotulo: "Votos de quien ganó", letra: "a", min: 500, max: 2500, paso: 10, valor: a, alMover: (v) => { a = v; pinta(); } });
  const mb = mando(G, { rotulo: "Votos del segundo", letra: "b", min: 100, max: 2000, paso: 10, valor: b, alMover: (v) => { b = v; pinta(); } });
  const mV = mando(G, { rotulo: "Votos válidos", letra: "V", min: 2000, max: 4500, paso: 100, valor: V, alMover: (v) => { V = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), t = Math.max(V, a + b), g = (a - b) / t;
    s.pon(W, 172, barras(W, [[`Primero: ${num((100 * a) / t, 1)} %`, a, C.estimacion], [`Segundo: ${num((100 * b) / t, 1)} %`, b, C.muestra], [`Los demás: ${num((100 * (t - a - b)) / t, 1)} %`, t - a - b, C.poblacion]], t));
    cuenta(c.raiz, `= (${dato(ma, a)} − ${dato(mb, b)}) / ${dato(mV, t)} = <b>${num(g, 3)}</b>`);
    nota.textContent = g < 0 ? "Aquí el segundo tiene más votos: cambia los números." : g < 0.03 ? `Ganó por ${num(100 * g, 1)} puntos. Una elección así pudo salir al revés, y sirve para comparar.` : `Ganó por ${num(100 * g, 1)} puntos.`;
  };
  casos([ma, mb, mV], [["El distrito", [1050, 960, 3000]], ["Muy reñida", [1010, 1000, 3000]], ["Ventaja amplia", [2000, 700, 3000]]]);
  c.dibuja(pinta);
};

/** Dos partes de un distrito que antes era uno. */
export const distritosNuevos: Figura = (c) => {
  let p1 = 600, c1 = 30, c2 = 55;
  const s = svg(c.raiz, "Un distrito dividido en dos, con su porcentaje y el del territorio completo"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const mp = mando(G, { rotulo: "Niños en la parte antigua", min: 100, max: 900, paso: 50, valor: p1, alMover: (v) => { p1 = v; pinta(); } });
  const m1 = mando(G, { rotulo: "Anemia en la parte antigua", min: 0, max: 80, paso: 1, valor: c1, formato: (v) => `${v} %`, alMover: (v) => { c1 = v; pinta(); } });
  const m2 = mando(G, { rotulo: "Anemia en la parte nueva", min: 0, max: 80, paso: 1, valor: c2, formato: (v) => `${v} %`, alMover: (v) => { c2 = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), p2 = 1000 - p1, C1 = (p1 * c1) / 100, C2 = (p2 * c2) / 100, t = (C1 + C2) / 10, Y = (v: number) => 176 - (v / 80) * 130, x = 4 + (p1 / 1000) * (W - 8);
    s.pon(W, 206, txt(4, 17, `Territorio completo: ${num(t, 1)} %`, { w: 600 }) + rec(4, Y(c1), x - 4, 176 - Y(c1), C.muestra, filete) + rec(x, Y(c2), W - 4 - x, 176 - Y(c2), C.estimacion, filete) + lin([4, Y(t)], [W - 4, Y(t)], C.real, 4) + lin([4, 176], [W - 4, 176]) + txt(4, 200, "antiguo", { t: 14 }) + txt(W - 4, 200, "nuevo", { t: 14, a: "end" }));
    cuenta(c.raiz, `= (${num(C1, 1)} + ${num(C2, 1)}) / (${dato(mp, p1)} + ${p2}) = <b>${num(t / 100, 3)}</b>`);
    nota.textContent = c1 === c2 ? "Las dos partes son iguales, y dividirlas no cambia la cifra." : `El distrito antiguo pasa a mostrar ${c1} % solo porque se dividió. La línea roja, el territorio de siempre, está en ${num(t, 1)} %.`;
  };
  casos([mp, m1, m2], [["El ejemplo", [600, 30, 55]], ["Partes iguales", [600, 40, 40]], ["Se va una parte chica", [900, 38, 58]]]);
  c.dibuja(pinta);
};

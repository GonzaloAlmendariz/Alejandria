import { fijo, num } from "../comun/numeros";
import { C, casos, circ, cuenta, dato, dice, el, filete, lin, mando, quebrada, rec, svg, txt, type Figura } from "./kit";

const redondo = (v: number, k = 2) => Math.round(v * 10 ** k) / 10 ** k;
const miles = (v: number) => { const t = String(Math.round(Math.abs(v))); return (v < 0 ? "−" : "") + (t.length > 4 ? t.replace(/\B(?=(\d{3})+$)/g, " ") : t); };
const juntos = (v: number) => miles(v).replace(/ /g, "\u00a0");
/** Barras una debajo de otra, con su rótulo encima. */
const barras = (W: number, D: [string, number, string][], tope: number) => D.map(([n, v, col], i) => txt(4, i * 56 + 17, n, { w: 600 }) + rec(4, i * 56 + 25, (Math.max(0, Math.min(v, tope)) / tope) * (W - 8), 24, col, filete)).join("");
/** Cien círculos en cinco filas, pintados según su posición. */
const cien = (W: number, color: (i: number) => string) => { const u = Math.min(24, (W - 16) / 20), x0 = (W - 20 * u) / 2; return { alto: 5 * u, dibujo: [...Array(100)].map((_, i) => circ(x0 + (i % 20) * u + u / 2, Math.floor(i / 20) * u + u / 2 + 4, u * 0.36, color(i), filete)).join("") }; };

/** Los tres alcances de una consultora. */
export const huellaCarbono: Figura = (c) => {
  let l = 5000, e = 20000, k = 60000;
  const s = svg(c.raiz, "Toneladas de cada alcance"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const ml = mando(G, { rotulo: "Litros de sus camionetas", min: 0, max: 10000, paso: 500, valor: l, formato: juntos, alMover: (v) => { l = v; pinta(); } });
  const me = mando(G, { rotulo: "Kilovatios hora", min: 0, max: 60000, paso: 1000, valor: e, formato: juntos, alMover: (v) => { e = v; pinta(); } });
  const mk = mando(G, { rotulo: "Kilómetros en avión", min: 0, max: 200000, paso: 5000, valor: k, formato: juntos, alMover: (v) => { k = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), D = [l * 2.5, e * 0.2, k * 0.15].map((v) => v / 1000), t = D[0] + D[1] + D[2], mayor = D.indexOf(Math.max(...D));
    s.pon(W, 172, barras(W, [[`Alcance 1, camionetas: ${num(D[0], 1)}`, D[0], C.muestra], [`Alcance 2, electricidad: ${num(D[1], 1)}`, D[1], C.estimacion], [`Alcance 3, vuelos: ${num(D[2], 1)}`, D[2], C.poblacion]], 30));
    cuenta(c.raiz, `= (${dato(ml, miles(l))} × 2.5 + ${dato(me, miles(e))} × 0.2 + ${dato(mk, miles(k))} × 0.15) / 1000 = <b>${num(t, 2)}</b>`);
    nota.textContent = t === 0 ? "Sin uso no hay huella." : `Son ${num(t, 1)} toneladas. Lo que más pesa: ${["las camionetas", "la electricidad", "los vuelos"][mayor]}, con ${num((100 * D[mayor]) / t, 0)}\u00a0%.`;
  };
  casos([ml, me, mk], [["La consultora", [5000, 20000, 60000]], ["Focos nuevos", [5000, 14000, 60000]], ["Alquila las camionetas", [0, 20000, 60000]]]);
  c.dibuja(pinta);
};

/** El nivel de un acuífero durante diez años. */
export const huellaAgua: Figura = (c) => {
  let a = 300, d = 200;
  const s = svg(c.raiz, "Agua que queda en el acuífero durante diez años"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const ma = mando(G, { rotulo: "Se saca al año", letra: "A", min: 50, max: 400, paso: 10, valor: a, alMover: (v) => { a = v; pinta(); } });
  const md = mando(G, { rotulo: "Se repone al año", letra: "D", min: 50, max: 400, paso: 10, valor: d, alMover: (v) => { d = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), u = (W - 8) / 11, q = (t: number) => Math.max(0, Math.min(2000, 2000 - t * (a - d)));
    s.pon(W, 196, txt(4, 17, "Agua guardada, de un total de 2000", { w: 600 }) + [...Array(11)].map((_, t) => rec(4 + t * u + 2, 170 - (q(t) / 2000) * 140, u - 4, (q(t) / 2000) * 140, C.estimacion, filete)).join("") + lin([4, 170], [W - 4, 170]) + txt(4, 190, "hoy", { t: 14 }) + txt(W - 4, 190, "en 10 años", { t: 14, a: "end" }));
    cuenta(c.raiz, `= ${dato(ma, a)} / ${dato(md, d)} = <b>${num(a / d, 2)}</b>`);
    nota.textContent = a > d ? (2000 / (a - d) <= 10 ? `El acuífero se acaba en ${num(2000 / (a - d), 0)} años.` : `Cada año faltan ${a - d} millones. En 10 años quedan ${miles(q(10))} de 2000.`) : a === d ? "Sale lo mismo que entra: el nivel se mantiene." : "Entra más de lo que sale: el nivel no baja.";
  };
  casos([ma, md], [["El valle", [300, 200]], ["Año seco cada año", [300, 100]], ["Con acuerdo", [200, 200]]]);
  c.dibuja(pinta);
};

/** Costo neto por tonelada frente a un precio del carbono. */
export const costoReducir: Figura = (c) => {
  let k = 20000, b = 14000, q = 60;
  const s = svg(c.raiz, "Costo y ahorro de una medida, y su costo por tonelada"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const mk = mando(G, { rotulo: "Cuesta al año", letra: "C", min: 0, max: 50000, paso: 1000, valor: k, formato: juntos, alMover: (v) => { k = v; pinta(); } });
  const mb = mando(G, { rotulo: "Ahorra al año", letra: "B", min: 0, max: 50000, paso: 1000, valor: b, formato: juntos, alMover: (v) => { b = v; pinta(); } });
  const mq = mando(G, { rotulo: "Toneladas que evita", letra: "q", min: 5, max: 150, paso: 5, valor: q, alMover: (v) => { q = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), t = (k - b) / q;
    s.pon(W, 172, barras(W, [[`Cuesta: ${miles(k)}`, k, C.muestra], [`Ahorra: ${miles(b)}`, b, C.estimacion], [`Vale lo que evita, a 200 la tonelada: ${miles(200 * q)}`, 200 * q, C.poblacion]], 50000));
    cuenta(c.raiz, `= (${dato(mk, miles(k))} − ${dato(mb, miles(b))}) / ${dato(mq, q)} = <b>${num(t, 1)}</b>`);
    nota.textContent = t < 0 ? `Gana ${juntos(b - k)} soles y evita ${q} toneladas. Se hace, y no se ordena por este número.` : t <= 200 ? "Conviene: cuesta 200 o menos por tonelada." : "Cuesta más que los 200 soles que vale una tonelada.";
  };
  casos([mk, mb, mq], [["Motor nuevo", [20000, 14000, 60]], ["Focos", [3000, 8000, 10]], ["Paneles solares", [50000, 20000, 100]]]);
  c.dibuja(pinta);
};

/** Lo que se vendió y lo que se evitó. */
export const bonoCarbono: Figura = (c) => {
  let b = 250, o = 100, k = 0;
  const s = svg(c.raiz, "Hectáreas vendidas como evitadas y hectáreas evitadas"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const mb = mando(G, { rotulo: "Perdieron bosques parecidos", letra: "b", min: 0, max: 1000, paso: 10, valor: b, alMover: (v) => { b = v; pinta(); } });
  const mo = mando(G, { rotulo: "Perdió este bosque", letra: "o", min: 0, max: 900, paso: 10, valor: o, alMover: (v) => { o = v; pinta(); } });
  const mk = mando(G, { rotulo: "Se mudó al lado", letra: "k", min: 0, max: 300, paso: 10, valor: k, alMover: (v) => { k = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), t = b - o - k, v = 1000 - o;
    s.pon(W, 116, barras(W, [[`Vendidas: ${v}`, v, C.muestra], [`Evitadas: ${miles(Math.max(0, t))}`, Math.max(0, t), C.estimacion]], 1000));
    cuenta(c.raiz, `= ${dato(mb, b)} − ${dato(mo, o)} − ${dato(mk, k)} = <b>${num(t, 0)}</b>`);
    nota.textContent = t <= 0 ? "No evitó nada: sin el proyecto se habría perdido lo mismo o menos." : `El proyecto dijo que se perderían 1000. De cada 100 créditos vendidos, ${num((100 * t) / v, 0)} son reales.`;
  };
  casos([mb, mo, mk], [["El bosque", [250, 100, 0]], ["Con tala que se mudó", [250, 100, 80]], ["Dijo la verdad", [1000, 100, 0]]]);
  c.dibuja(pinta);
};

/** Ahorro prometido y medido, con los años para recuperar el gasto. */
export const ahorroEnergia: Figura = (c) => {
  let m = 120, g = 300;
  const s = svg(c.raiz, "Ahorro prometido y ahorro medido"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const mm = mando(G, { rotulo: "Ahorro medido", letra: "m", min: 0, max: 500, paso: 10, valor: m, alMover: (v) => { m = v; pinta(); } });
  const mg = mando(G, { rotulo: "Ahorro prometido", letra: "g", min: 50, max: 500, paso: 10, valor: g, alMover: (v) => { g = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho();
    s.pon(W, 116, barras(W, [[`Prometido: ${g}`, g, C.poblacion], [`Medido: ${m}`, m, C.estimacion]], 500));
    cuenta(c.raiz, `= ${dato(mm, m)} / ${dato(mg, g)} = <b>${num(m / g, 2)}</b>`);
    nota.textContent = m === 0 ? "No ahorró nada: el gasto no se recupera." : `Si la mejora costó 600 soles, se recupera en ${num(600 / m, 1)} años. Prometía ${num(600 / g, 1)}.`;
  };
  casos([mm, mg], [["El programa", [120, 300]], ["Cumple lo prometido", [300, 300]], ["Casi nada", [30, 300]]]);
  c.dibuja(pinta);
};

/** Muertes atribuibles según el aire, con el margen del riesgo. */
export const muertesAire: Figura = (c) => {
  let M = 10000, a = 25;
  const s = svg(c.raiz, "Parte de las muertes atribuible al aire según las partículas"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const parte = (r: number, x: number) => 1 - r ** (-(x - 5) / 10);
  const mM = mando(G, { rotulo: "Muertes de adultos al año", letra: "M", min: 1000, max: 40000, paso: 1000, valor: M, formato: juntos, alMover: (v) => { M = v; pinta(); } });
  const ma = mando(G, { rotulo: "Partículas, en microgramos", min: 5, max: 60, paso: 1, valor: a, alMover: (v) => { a = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), X = (x: number) => 40 + ((x - 5) / 55) * (W - 56), Y = (v: number) => 166 - (v / 0.42) * 140, xs = [...Array(56)].map((_, i) => 5 + i), t = M * parte(1.08, a);
    const banda = [...xs.map((x) => [X(x), Y(parte(1.09, x))]), ...xs.slice().reverse().map((x) => [X(x), Y(parte(1.06, x))])];
    s.pon(W, 208, [0, 0.2, 0.4].map((v) => lin([40, Y(v)], [W - 16, Y(v)], C.tinta, 1, `stroke-dasharray="2 5"`) + txt(34, Y(v) + 5, `${num(100 * v, 0)}\u00a0%`, { t: 14, a: "end" })).join("") + `<path d="M${banda.map((q) => q.map((v) => v.toFixed(1)).join(" ")).join("L")}Z" fill="${C.claro}"/>` + quebrada(xs.map((x) => [X(x), Y(parte(1.08, x))]), C.estimacion, 3) + circ(X(a), Y(parte(1.08, a)), 7, C.estimacion, filete) + txt(X(5), 188, "5", { t: 14, a: "middle" }) + txt(W - 16, 188, "60", { t: 14, a: "end" }) + txt((40 + W - 16) / 2, 204, "microgramos por metro cúbico", { t: 14, a: "middle" }));
    cuenta(c.raiz, `= ${dato(mM, miles(M))} × (1 − 1 / 1.08<sup>(${dato(ma, a)} − 5) / 10</sup>) = <b>${miles(t)}</b>`);
    nota.textContent = a === 5 ? "En el nivel recomendado no se cuenta ninguna muerte." : `Entre ${juntos(M * parte(1.06, a))} y ${juntos(M * parte(1.09, a))} muertes al año, según el margen del riesgo.`;
  };
  casos([mM, ma], [["La ciudad", [10000, 25]], ["Aire mejor", [10000, 15]], ["Aire muy cargado", [10000, 50]]]);
  c.dibuja(pinta);
};

/** Dos barrios: peligro, exposición y vulnerabilidad. */
export const riesgoLugar: Figura = (c) => {
  let p = 0.02, e = 50, v = 0.3;
  const s = svg(c.raiz, "Pérdida media por año de dos barrios"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz), f = (x: number) => fijo(x);
  const mp = mando(G, { rotulo: "Probabilidad al año", letra: "P", min: 0, max: 0.1, paso: 0.01, valor: p, formato: f, alMover: (x) => { p = redondo(x); pinta(); } });
  const me = mando(G, { rotulo: "Valor en el lugar, en millones", letra: "E", min: 0, max: 200, paso: 10, valor: e, alMover: (x) => { e = x; pinta(); } });
  const mv = mando(G, { rotulo: "Parte que se daña", letra: "V", min: 0, max: 1, paso: 0.05, valor: v, formato: f, alMover: (x) => { v = redondo(x); pinta(); } });
  const pinta = () => {
    const W = s.ancho(), t = p * e * v;
    s.pon(W, 116, barras(W, [[`Este barrio: ${num(t, 2)} millones`, t, C.estimacion], ["El del ejemplo, lejos del río: 0.8", 0.8, C.poblacion]], Math.max(1.5, t)));
    cuenta(c.raiz, `= ${dato(mp, fijo(p))} × ${dato(me, e)} × ${dato(mv, fijo(v))} = <b>${num(t, 3)}</b>`);
    nota.textContent = t === 0 ? (e === 0 ? "No hay nada en el camino: hay peligro y no hay riesgo." : "Una de las tres es cero: no hay riesgo.") : `Se pierden ${num(t, 2)} millones al año en promedio. ${t > 0.8 ? "Más que el barrio lejano." : "El barrio lejano, con menos peligro, pierde más."}`;
  };
  casos([mp, me, mv], [["Junto al río", [0.02, 50, 0.3]], ["Casas reforzadas", [0.02, 50, 0.1]], ["Quebrada vacía", [0.1, 0, 0.3]]]);
  c.dibuja(pinta);
};

/** Daño según la probabilidad: el área es la pérdida anual. */
export const perdidaAnual: Figura = (c) => {
  let a = 4, b = 20;
  const s = svg(c.raiz, "Daño de las crecidas según su probabilidad, con el área bajo la línea"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const ma = mando(G, { rotulo: "Daño de la de cada 20 años", min: 0, max: 20, paso: 1, valor: a, alMover: (v) => { a = v; pinta(); } });
  const mb = mando(G, { rotulo: "Daño de la de cada 100", min: 0, max: 40, paso: 1, valor: b, alMover: (v) => { b = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), X = (p: number) => 34 + (p / 0.1) * (W - 60), Y = (v: number) => 166 - (v / 40) * 140, t = 0.05 * (a / 2) + 0.04 * ((a + b) / 2) + 0.01 * b;
    const L: [number, number][] = [[X(0), Y(b)], [X(0.01), Y(b)], [X(0.05), Y(a)], [X(0.1), Y(0)]];
    s.pon(W, 208, `<path d="M${[...L, [X(0), Y(0)]].map((q) => q.map((v) => v.toFixed(1)).join(" ")).join("L")}Z" fill="${C.claro}"/>` + quebrada(L, C.estimacion, 3) + lin([X(0), Y(0)], [W - 16, Y(0)]) + lin([X(0), 20], [X(0), Y(0)]) + txt(X(0) - 6, Y(40) + 6, "40", { t: 14, a: "end" }) + txt(X(0) - 6, Y(0) + 5, "0", { t: 14, a: "end" }) + ([[0.01, b, "cada 100"], [0.05, a, "cada 20"], [0.1, 0, "cada 10"]] as [number, number, string][]).map(([p, v, n]) => circ(X(p), Y(v), 6, C.muestra, filete) + txt(p > 0.09 ? W - 4 : X(p), 188, n, { t: 14, a: p > 0.09 ? "end" : p < 0.02 ? "start" : "middle" })).join("") + txt(W / 2, 204, "años", { t: 14, a: "middle" }));
    cuenta(c.raiz, `= 0.05 × ${dato(ma, a)} / 2 + 0.04 × (${dato(ma, a)} + ${dato(mb, b)}) / 2 + 0.01 × ${dato(mb, b)} = <b>${num(t, 3)}</b>`);
    nota.textContent = `El área celeste es la pérdida de un año promedio: ${num(t, 2)} millones de soles.`;
  };
  casos([ma, mb], [["El pueblo", [4, 20]], ["Muro hasta la de cada 20", [0, 20]], ["Creció tras el muro", [0, 32]]]);
  c.dibuja(pinta);
};

/** Costo de actuar contra pérdida esperada. */
export const alertaCuando: Figura = (c) => {
  let p = 0.1, k = 20, l = 400;
  const s = svg(c.raiz, "Costo de evacuar y pérdida esperada si no se evacúa"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const mp = mando(G, { rotulo: "Probabilidad del pronóstico", min: 0, max: 0.5, paso: 0.01, valor: p, formato: (v) => fijo(v), alMover: (v) => { p = redondo(v); pinta(); } });
  const mk = mando(G, { rotulo: "Cuesta evacuar, en miles", letra: "C", min: 5, max: 100, paso: 5, valor: k, alMover: (v) => { k = v; pinta(); } });
  const ml = mando(G, { rotulo: "Se evita perder, en miles", letra: "L", min: 50, max: 1000, paso: 50, valor: l, alMover: (v) => { l = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), q = k / l, h = p * l;
    s.pon(W, 116, barras(W, [[`Evacuar cuesta: ${k}`, k, C.muestra], [`Quedarse cuesta en promedio: ${num(h, 0)}`, h, C.estimacion]], Math.max(100, k, h)));
    cuenta(c.raiz, `= ${dato(mk, k)} / ${dato(ml, l)} = <b>${num(q, 3)}</b>`);
    nota.textContent = p > q ? `Se evacúa: ${num(100 * p, 0)}\u00a0% pasa el corte de ${num(100 * q, 1)}\u00a0%. De cada 100 salidas así, ${num(100 * (1 - p), 0)} serán sin huaico.` : p === q ? "Justo en el corte: da igual." : `No se evacúa: ${num(100 * p, 0)}\u00a0% no llega al corte de ${num(100 * q, 1)}\u00a0%.`;
  };
  casos([mp, mk, ml], [["La quebrada", [0.1, 20, 400]], ["Pronóstico bajo", [0.03, 20, 400]], ["Salir es más barato", [0.03, 5, 400]]]);
  c.dibuja(pinta);
};

/** Cien campañas: malas cubiertas, malas sin cubrir y buenas. */
export const seguroIndice: Figura = (c) => {
  let b = 8, m = 20;
  const s = svg(c.raiz, "Cien campañas según si perdió y si cobró"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const mb = mando(G, { rotulo: "Perdió y no cobró", letra: "b", min: 0, max: 40, paso: 1, valor: b, alMover: (v) => { b = v; pinta(); } });
  const mm = mando(G, { rotulo: "Perdió, en total", letra: "m", min: 1, max: 40, paso: 1, valor: m, alMover: (v) => { m = v; pinta(); } });
  const pinta = () => {
    const x = Math.min(b, m), W = s.ancho(), D = cien(W, (i) => (i < x ? C.muestra : i < m ? C.estimacion : "none"));
    s.pon(W, D.alto + 40, D.dibujo + txt(4, D.alto + 30, "negro, perdió sin cobrar; azul, cobró", { t: 14 }));
    cuenta(c.raiz, `= ${dato(mb, x)} / ${dato(mm, m)} = <b>${num(x / m, 2)}</b>`);
    nota.textContent = x === 0 ? "Cobra todas las veces que pierde." : `De cada 100 veces que pierde, ${num((100 * x) / m, 0)} no cobra.`;
  };
  casos([mb, mm], [["El agricultor", [8, 20]], ["Mejor índice", [2, 20]], ["Índice que no sigue", [16, 20]]]);
  c.dibuja(pinta);
};

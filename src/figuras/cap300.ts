import { fijo, num } from "../comun/numeros";
import { C, casos, circ, cuenta, dato, dice, el, filete, lin, mando, pol, quebrada, rec, svg, txt, type Figura, type P2 } from "./kit";

const pc = (v: number) => `${Math.round(v * 100)} %`;
const dos = (v: number) => Math.round(v * 100) / 100;
const uno = (v: number) => Math.round(v * 10) / 10;
const miles = (v: number) => { const t = String(Math.round(Math.abs(v))); return (v < 0 ? "−" : "") + (t.length > 4 ? t.replace(/\B(?=(\d{3})+$)/g, " ") : t); };
/** Barras una debajo de otra, con su rótulo encima. Lo que pasa del tope llena la barra. */
const barras = (W: number, D: [string, number, string][], tope: number) => D.map(([n, v, col], i) => txt(4, i * 56 + 17, n, { w: 600 }) + rec(4, i * 56 + 25, (Math.max(0, Math.min(v, tope)) / tope) * (W - 8), 24, col, filete)).join("");

/** Dos futuros que parten de hoy. */
export const conSin: Figura = (c) => {
  let a = 16000, b = 10000;
  const s = svg(c.raiz, "Consultas de hoy y dentro de cinco años, con proyecto y sin él"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const ma = mando(G, { rotulo: "Con proyecto", letra: "c", min: 8000, max: 20000, paso: 500, valor: a, formato: miles, alMover: (v) => { a = v; pinta(); } });
  const mb = mando(G, { rotulo: "Sin proyecto", letra: "s", min: 5000, max: 20000, paso: 500, valor: b, formato: miles, alMover: (v) => { b = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), y = (v: number) => 184 - ((v - 4000) / 16000) * 160, x0 = 60, x1 = W - 90, d = a - b;
    s.pon(W, 214, pol([[x0, y(8000)], [x1, y(a)], [x1, y(b)]], C.claro) + lin([x0, y(8000)], [x1, y(8000)], C.tinta, 1.5, 'stroke-dasharray="6 5"') + lin([x0, y(8000)], [x1, y(b)], C.tinta, 4) + lin([x0, y(8000)], [x1, y(a)], C.estimacion, 4) + circ(x0, y(8000), 6, C.tinta) + circ(x1, y(a), 6, C.estimacion) + circ(x1, y(b), 6, C.tinta)
      + txt(x1 + 12, y(a) + 5 - (Math.abs(y(a) - y(b)) < 18 ? 9 : 0), "con", { w: 600, color: C.estimacion }) + txt(x1 + 12, y(b) + 5 + (Math.abs(y(a) - y(b)) < 18 ? 9 : 0), "sin", { w: 600 }) + txt(x0 - 10, y(8000) + 5, "8000", { a: "end", t: 14 }) + txt(x0, 208, "hoy", { a: "middle", t: 14 }) + txt(x1, 208, "en cinco años", { a: "middle", t: 14 }));
    cuenta(c.raiz, `= ${dato(ma, miles(a))} − ${dato(mb, miles(b))} = <b>${miles(d)}</b>`);
    nota.textContent = d < 0 ? "Con el proyecto habría menos que sin él." : d === 0 ? "Todo eso se lograría de todos modos. El proyecto no aporta nada." : b < 8000 ? `Sin proyecto se perderían consultas. El proyecto aporta ${miles(d)}, más de lo que se ve al comparar con hoy.` : `La línea cortada es seguir como hoy. ${b === 8000 ? "Aquí restar lo de hoy da lo mismo." : `Quien resta lo de hoy cuenta ${miles(a - 8000)}, y el aporte es ${miles(d)}.`}`;
  };
  casos([ma, mb], [["Posta", [16000, 10000]], ["Crecería igual", [16000, 16000]], ["Sin él, empeora", [9000, 6000]]]);
  c.dibuja(pinta);
};

/** Lo que se paga y lo que cuesta al país. */
export const precioSocial: Figura = (c) => {
  let p = 500, f = 0.42;
  const s = svg(c.raiz, "Costo pagado y costo social de la mano de obra"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const mp = mando(G, { rotulo: "Se paga, en miles de soles", letra: "p", min: 50, max: 800, paso: 10, valor: p, alMover: (v) => { p = v; pinta(); } });
  const mf = mando(G, { rotulo: "Factor", letra: "f", min: 0.4, max: 1.1, paso: 0.01, valor: f, formato: fijo, alMover: (v) => { f = dos(v); pinta(); } });
  const pinta = () => {
    const W = s.ancho(), r = uno(p * f);
    s.pon(W, 112, barras(W, [[`Se paga: ${p} mil`, p, C.muestra], [`Cuesta al país: ${num(r, 1)} mil`, r, C.estimacion]], 880));
    cuenta(c.raiz, `= ${dato(mp, p)} × ${dato(mf, fijo(f))} = <b>${num(r, 1)}</b>`);
    nota.textContent = f > 1 ? "Con factor mayor que 1, el recurso cuesta más de lo que se paga. Pasa con los dólares." : f === 1 ? "Se paga justo lo que cuesta." : `Por cada sol que se paga, el país renuncia a ${Math.round(f * 100)} céntimos. A las personas se les paga completo.`;
  };
  casos([mp, mf], [["Sierra, no calificada", [500, 0.42]], ["Lima, no calificada", [500, 0.8]], ["Equipo en dólares", [500, 1.08]]]);
  c.dibuja(pinta);
};

/** Demanda recta: rectángulo de quienes ya viajaban y triángulo de los nuevos. */
export const excedente: Figura = (c) => {
  let p = 8, q = 1400;
  const s = svg(c.raiz, "Ahorro de los viajes de antes y de los nuevos"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const mp = mando(G, { rotulo: "Costo después, en soles", letra: "p_1", min: 6, max: 9.5, paso: 0.5, valor: p, formato: (v) => num(v, 1), alMover: (v) => { p = uno(v); pinta(); } });
  const mq = mando(G, { rotulo: "Cruces después", letra: "q_1", min: 1000, max: 2000, paso: 50, valor: q, alMover: (v) => { q = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), X = (v: number) => 44 + (v / 2100) * (W - 52), Y = (v: number) => 190 - ((v - 5) / 6) * 180, d = uno(10 - p), t = Math.round((d * (1000 + q)) / 2), n = Math.round((d * (q - 1000)) / 2);
    s.pon(W, 218, rec(X(0), Y(10), X(1000) - X(0), Y(p) - Y(10), C.muestra, filete) + (q > 1000 ? pol([[X(1000), Y(10)], [X(1000), Y(p)], [X(q), Y(p)]], C.estimacion, filete) : "") + lin([X(0), 6], [X(0), 192], C.tinta, 1.5) + lin([X(0), 192], [W - 4, 192], C.tinta, 1.5) + txt(38, Y(10) + 5, 10, { a: "end", t: 14 }) + txt(38, Y(p) + 5, num(p, 1), { a: "end", t: 14 }) + txt(X(500), 210, "1000 de antes", { a: "middle", t: 14 }) + (q >= 1300 ? txt(X(500 + q / 2), 210, W < 380 ? "nuevos" : `${q - 1000} nuevos`, { a: "middle", t: 14 }) : ""));
    cuenta(c.raiz, `= (10 − ${dato(mp, num(p, 1))}) × (1000 + ${dato(mq, q)}) / 2 = <b>${miles(t)}</b>`);
    nota.textContent = `En negro, los de siempre ganan ${miles(d * 1000)} soles. ${q === 1000 ? "No hay cruces nuevos." : `En azul, los nuevos ganan ${miles(n)}, la mitad por cruce.`}${d > 2.5 ? " Con una rebaja tan grande la mitad ya no es buena aproximación." : ""}`;
  };
  casos([mp, mq], [["Puente", [8, 1400]], ["Nadie nuevo", [8, 1000]], ["Muchos nuevos", [8, 2000]]]);
  c.dibuja(pinta);
};

/** Cada columna, una parte de las horas; su alto, lo que vale. */
export const valorTiempo: Figura = (c) => {
  let v = 6.81, a = 0.4;
  const s = svg(c.raiz, "Horas por trabajo y por otro motivo, con su valor"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const mv = mando(G, { rotulo: "Hora de trabajo, en soles", letra: "v", min: 4, max: 10, paso: 0.01, valor: v, formato: fijo, alMover: (x) => { v = dos(x); pinta(); } });
  const ma = mando(G, { rotulo: "Viaja por trabajo", letra: "a", min: 0, max: 1, paso: 0.05, valor: a, formato: pc, alMover: (x) => { a = dos(x); pinta(); } });
  const pinta = () => {
    const W = s.ancho(), A = W - 8, h = (x: number) => x * 14.5, y0 = 158, r = v * (a + 0.3 * (1 - a)), x1 = 4 + a * A;
    s.pon(W, 184, rec(4, y0 - h(v), a * A, h(v), C.muestra, a ? filete : "") + rec(x1, y0 - h(0.3 * v), (1 - a) * A, h(0.3 * v), C.poblacion, a < 1 ? filete : "") + lin([4, y0 - h(r)], [W - 4, y0 - h(r)], C.estimacion, 4) + (a >= 0.25 ? txt(4 + (a * A) / 2, 178, "trabajo", { a: "middle", t: 14 }) : "") + (a <= 0.7 ? txt(x1 + ((1 - a) * A) / 2, 178, "otro motivo", { a: "middle", t: 14 }) : ""));
    cuenta(c.raiz, `= ${dato(mv, fijo(v))} × (${dato(ma, fijo(a))} + 0.3 × (1 − ${fijo(a)})) = <b>${fijo(r)}</b>`);
    nota.textContent = `La línea azul es el promedio: ${fijo(r)} soles por hora. ${a === 1 ? "Todas las horas son de trabajo." : a === 0 ? "Nadie viaja por trabajo, y la hora vale 30 %." : `Contar todo como trabajo daría ${fijo(v)}.`}`;
  };
  casos([mv, ma], [["Zona urbana", [6.81, 0.4]], ["Zona rural", [4.56, 0.4]], ["Todos por paseo", [6.81, 0]]]);
  c.dibuja(pinta);
};

/** Lo que pone toda la ciudad, repartido entre las muertes que se evitan. */
export const valorVida: Figura = (c) => {
  let d = 40, r = 2;
  const s = svg(c.raiz, "Dinero que pone la ciudad, repartido entre las muertes evitadas"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const md = mando(G, { rotulo: "Paga cada uno, en soles", letra: "d", min: 5, max: 100, paso: 5, valor: d, alMover: (v) => { d = v; pinta(); } });
  const mr = mando(G, { rotulo: "Muertes menos por cada 100 000", letra: "r", min: 1, max: 10, paso: 1, valor: r, alMover: (v) => { r = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), A = (W - 8) * (d / 100), z = A / r, V = (d * 100000) / r;
    s.pon(W, 92, txt(4, 17, W < 420 ? `Entre todos: ${num(d / 10, 1)} millones` : `Entre los 100 000 habitantes: ${num(d / 10, 1)} millones de soles`, { w: 600 }) + [...Array(r)].map((_, i) => rec(4 + i * z, 27, z, 36, i ? C.poblacion : C.estimacion, filete)).join("") + txt(4, 84, r === 1 ? "una sola muerte evitada" : `una parte por cada una de las ${r}`, { t: 14 }));
    cuenta(c.raiz, `= ${dato(md, d)} / (${dato(mr, r)} / 100 000) = <b>${miles(V)}</b>`);
    nota.textContent = `En azul, lo que corresponde a una muerte evitada: ${V >= 1e6 ? `${num(V / 1e6, 2)} ${V === 1e6 ? "millón" : "millones"}` : miles(V)} de soles. Nadie sabe de quién será esa vida.`.replace(/(\d{3}) de soles/, "$1 soles");
  };
  casos([md, mr], [["Cruces seguros", [40, 2]], ["Pagan más", [80, 2]], ["Baja más el riesgo", [40, 8]]]);
  c.dibuja(pinta);
};

/** Años perdidos por morir y años con mala salud, uno detrás de otro. */
export const avad: Figura = (c) => {
  let m = 10, w = 0.1;
  const s = svg(c.raiz, "Años de vida sana perdidos por muerte y por enfermedad"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const mm = mando(G, { rotulo: "Muertes al año", letra: "m", min: 0, max: 20, paso: 1, valor: m, alMover: (v) => { m = v; pinta(); } });
  const mw = mando(G, { rotulo: "Gravedad", letra: "w", min: 0, max: 0.6, paso: 0.01, valor: w, formato: fijo, alMover: (v) => { w = dos(v); pinta(); } });
  const pinta = () => {
    const W = s.ancho(), a = m * 40, b = Math.round(2000 * w), T = a + b;
    s.pon(W, 168, barras(W, [[`Por morir antes: ${a}`, a, C.muestra], [`Con mala salud: ${b}`, b, C.poblacion], [`En total: ${T}`, T, C.estimacion]], 2000));
    cuenta(c.raiz, `= ${dato(mm, m)} × 40 + 2000 × ${dato(mw, fijo(w))} = <b>${T}</b>`);
    nota.textContent = `A cada muerte le quedaban 40 años, y hay 2000 enfermos. ${T === 0 ? "No se pierde nada." : b === 0 ? "Sin gravedad, solo cuentan las muertes." : a === 0 ? "No mata a nadie, y aun así cuesta años de vida sana." : `Quien cuenta solo muertes no ve ${pc(b / T)} del daño.`}`;
  };
  casos([mm, mw], [["Ejemplo", [10, 0.1]], ["No mata", [0, 0.3]], ["Casi solo mata", [15, 0.01]]]);
  c.dibuja(pinta);
};

/** Visitas según lo que cuesta llegar: el triángulo es lo que ganan los visitantes. */
export const costoViaje: Figura = (c) => {
  let V = 1000, b = 20;
  const s = svg(c.raiz, "Visitas según lo que se encarece llegar"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const mv = mando(G, { rotulo: "Visitas de hoy", letra: "V", min: 200, max: 1200, paso: 50, valor: V, alMover: (v) => { V = v; pinta(); } });
  const mb = mando(G, { rotulo: "Se pierden por cada sol", letra: "b", min: 10, max: 50, paso: 1, valor: b, alMover: (v) => { b = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), X = (v: number) => 44 + (v / 120) * (W - 56), Y = (v: number) => 172 - (v / 1200) * 158, r = (V * V) / (2 * b), k = V / b;
    s.pon(W, 214, pol([[X(0), Y(0)], [X(0), Y(V)], [X(k), Y(0)]], C.estimacion, filete) + lin([X(0), 8], [X(0), Y(0)], C.tinta, 1.5) + lin([X(0), Y(0)], [W - 4, Y(0)], C.tinta, 1.5) + txt(38, Y(V) + 5, V, { a: "end", t: 14 }) + [0, 40, 80, 120].map((v) => txt(X(v) + (v === 120 ? 8 : 0), 190, v, { a: v === 120 ? "end" : "middle", t: 14 })).join("") + txt((X(0) + W) / 2, 210, "soles más por llegar", { a: "middle", t: 14 }));
    cuenta(c.raiz, `= ${dato(mv, V)}<sup>2</sup> / (2 × ${dato(mb, b)}) = <b>${miles(r)}</b>`);
    nota.textContent = `Si llegar costara ${num(k, 1)} soles más, nadie iría. El área azul es lo que ganan los visitantes: ${num(k / 2, 1)} soles por visita.`;
  };
  casos([mv, mb], [["Laguna", [1000, 20]], ["Hay otra cerca", [1000, 50]], ["No hay otra igual", [1000, 10]]]);
  c.dibuja(pinta);
};

/** El precio partido en lo que aporta cada cosa. */
export const precioAtributo: Figura = (c) => {
  let m = 80, b = 15;
  const s = svg(c.raiz, "Precio de un departamento, partido en sus partes"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const mm = mando(G, { rotulo: "Metros", letra: "m", min: 40, max: 140, paso: 5, valor: m, alMover: (v) => { m = v; pinta(); } });
  const mb = mando(G, { rotulo: "Suma el parque, en miles de soles", letra: "b_2", min: 0, max: 50, paso: 1, valor: b, alMover: (v) => { b = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), u = (W - 8) / 370, a = 40 * u, d = 2 * m * u, T = 40 + 2 * m + b;
    s.pon(W, 142, rec(4, 8, a, 40, C.poblacion, filete) + rec(4 + a, 8, d, 40, C.muestra, filete) + rec(4 + a + d, 8, b * u, 40, C.estimacion, b ? filete : "")
      + ([["Precio de partida: 40 mil", C.poblacion], [`${m} metros: ${2 * m} mil`, C.muestra], [`Parque cerca: ${b} mil`, C.estimacion]] as const).map(([t, col], i) => rec(4, 64 + i * 26, 16, 16, col, filete) + txt(28, 77 + i * 26, t, { t: 15 })).join(""));
    cuenta(c.raiz, `= 40 000 + 2000 × ${dato(mm, m)} + ${dato(mb, miles(b * 1000))} = <b>${miles(T * 1000)}</b>`);
    nota.textContent = b === 0 ? "El parque no suma nada: quien compra no lo valora, o no lo sabe." : `Entre dos departamentos iguales, el del parque cuesta ${b} mil soles más, ${num((100 * b) / (T - b), 1)} %.`;
  };
  casos([mm, mb], [["Ejemplo", [80, 15]], ["Sin parque", [80, 0]], ["Más grande", [120, 15]]]);
  c.dibuja(pinta);
};

/** El mismo ahorro de CO2 con el precio elegido y con el que hubo antes. */
export const precioCarbono: Figura = (c) => {
  let t = 1200, p = 30;
  const s = svg(c.raiz, "Valor de las toneladas evitadas, con dos precios"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const mt = mando(G, { rotulo: "Toneladas al año", letra: "t", min: 100, max: 2000, paso: 50, valor: t, alMover: (v) => { t = v; pinta(); } });
  const mp = mando(G, { rotulo: "Dólares por tonelada", letra: "p", min: 5, max: 60, paso: 1, valor: p, alMover: (v) => { p = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), r = t * p * 3.7, o = t * 30 * 3.7;
    s.pon(W, 112, barras(W, [[`Con 30 dólares, el oficial: ${miles(o)}`, o, C.muestra], [`Con ${p}: ${miles(r)}`, r, C.estimacion]], 444000));
    cuenta(c.raiz, `= ${dato(mt, t)} × ${dato(mp, p)} × 3.70 = <b>${miles(r)}</b>`);
    nota.textContent = p === 30 ? "Es el precio social que usa el Perú desde 2024, en soles al año." : p < 10 ? "Cerca del precio que se usaba hasta 2024, 7.17 dólares." : `Con ${p} dólares, el mismo ahorro vale ${num(p / 30, 1)} veces lo que da el precio oficial.`;
  };
  casos([mt, mp], [["Buses eléctricos", [1200, 30]], ["Precio antiguo", [1200, 7]], ["Precio alto", [1200, 60]]]);
  c.dibuja(pinta);
};

/** Peso según el ingreso, con el grupo elegido. */
export const pesosIngreso: Figura = (c) => {
  let y = 600, e = 1.3;
  const s = svg(c.raiz, "Peso de cada sol según el ingreso de quien lo recibe"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const my = mando(G, { rotulo: "Ingreso del grupo, en soles", letra: "Y", min: 400, max: 4000, paso: 50, valor: y, alMover: (v) => { y = v; pinta(); } });
  const me = mando(G, { rotulo: "Importancia de la diferencia", min: 0, max: 2, paso: 0.1, valor: e, formato: (v) => num(v, 1), alMover: (v) => { e = uno(v); pinta(); } });
  const pinta = () => {
    const W = s.ancho(), f = (v: number) => (1200 / v) ** e, X = (v: number) => 34 + ((v - 400) / 3600) * (W - 46), Y = (v: number) => 176 - (v / 9) * 164, w = f(y);
    const P: P2[] = [...Array(73)].map((_, i) => [X(400 + i * 50), Y(f(400 + i * 50))]);
    s.pon(W, 216, lin([X(400), Y(1)], [W - 12, Y(1)], C.tinta, 1.5, 'stroke-dasharray="6 5"') + lin([X(400), 8], [X(400), Y(0)], C.tinta, 1.5) + lin([X(400), Y(0)], [W - 12, Y(0)], C.tinta, 1.5) + quebrada(P, C.tinta, 3.5) + lin([X(y), Y(0)], [X(y), Y(w)], C.estimacion, 3) + circ(X(y), Y(w), 8, C.estimacion, filete) + [1, 3, 6, 9].map((v) => txt(26, Y(v) + 5, v, { a: "end", t: 14 })).join("") + txt(X(400), 194, 400, { t: 14 }) + txt(X(1200), 194, 1200, { a: "middle", t: 14 }) + txt(W - 12, 194, 4000, { a: "end", t: 14 }) + txt((X(400) + W) / 2, 212, "ingreso al mes", { a: "middle", t: 14 }));
    cuenta(c.raiz, `= (1200 / ${dato(my, y)})<sup>${dato(me, num(e, 1))}</sup> = <b>${fijo(w)}</b>`);
    nota.textContent = e === 0 ? "Con cero, un sol pesa igual para todos. Es lo que hace una suma sin pesos." : y === 1200 ? "Este grupo tiene el ingreso de referencia: pesa 1." : `Un sol para este grupo cuenta como ${fijo(w)} para uno con 1200 al mes.`;
  };
  casos([my, me], [["Gana la mitad", [600, 1.3]], ["Gana el triple", [3600, 1.3]], ["Sin pesos", [600, 0]]]);
  c.dibuja(pinta);
};

/** Costo contra resultado: la recta del umbral separa lo que conviene. */
export const umbralCosto: Figura = (c) => {
  let u = 40, E = 4;
  const s = svg(c.raiz, "Costo adicional contra unidades que agrega, con la recta del umbral"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const mu = mando(G, { rotulo: "Umbral, en soles por unidad", letra: "u", min: 5, max: 80, paso: 1, valor: u, alMover: (v) => { u = v; pinta(); } });
  const mE = mando(G, { rotulo: "Unidades que agrega", letra: "E", min: 0.5, max: 8, paso: 0.5, valor: E, formato: (v) => num(v, 1), alMover: (v) => { E = uno(v); pinta(); } });
  const pinta = () => {
    const W = s.ancho(), X = (v: number) => 44 + (v / 8) * (W - 56), Y = (v: number) => 176 - (v / 300) * 166, r = Math.round((u * E - 100) * 10) / 10, xm = Math.min(8, 300 / u), ym = Math.min(300, 8 * u);
    s.pon(W, 216, pol([[X(0), Y(0)], [X(xm), Y(ym)], ...(xm < 8 ? [[X(8), Y(300)] as P2] : []), [X(8), Y(0)]], C.claro) + lin([X(0), Y(0)], [X(xm), Y(ym)], C.tinta, 3) + lin([X(0), 8], [X(0), Y(0)], C.tinta, 1.5) + lin([X(0), Y(0)], [W - 8, Y(0)], C.tinta, 1.5) + circ(X(E), Y(100), 9, r > 0 ? C.estimacion : C.poblacion, filete) + txt(38, Y(100) + 5, 100, { a: "end", t: 14 }) + txt(38, Y(300) + 9, 300, { a: "end", t: 14 }) + [0, 4, 8].map((v) => txt(X(v), 194, v, { a: "middle", t: 14 })).join("") + txt((X(0) + W) / 2, 212, "unidades que agrega", { a: "middle", t: 14 }));
    cuenta(c.raiz, `= ${dato(mu, u)} × ${dato(mE, num(E, 1))} − 100 = <b>${num(r, 1)}</b>`);
    nota.textContent = `Cuesta 100 soles más, y cada unidad sale a ${num(100 / E, 1)}. ${r > 0 ? "Está en la zona pintada: conviene." : r === 0 ? "Está justo en el umbral." : "Está encima de la recta: no conviene con este umbral."}`;
  };
  casos([mu, mE], [["Programa B", [40, 4]], ["Umbral más bajo", [20, 4]], ["Agrega poco", [40, 2]]]);
  c.dibuja(pinta);
};

/** Una cuota igual por cada año que dura. */
export const costoAnual: Figura = (c) => {
  let k = 10, n = 5;
  const s = svg(c.raiz, "Costo por año de un equipo, en cuotas iguales"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const mk = mando(G, { rotulo: "Precio, en miles de soles", letra: "K", min: 5, max: 20, paso: 1, valor: k, alMover: (v) => { k = v; pinta(); } });
  const mn = mando(G, { rotulo: "Años que dura", min: 3, max: 15, paso: 1, valor: n, alMover: (v) => { n = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), z = (W - 8) / 15, a = (k * 1000 * 0.08) / (1 - 1.08 ** -n), q = (k * 1000) / n, h = (v: number) => (Math.min(v, 7800) / 7800) * 140;
    s.pon(W, 176, [...Array(n)].map((_, i) => rec(4 + i * z + z * 0.1, 150 - h(a), z * 0.8, h(a), C.estimacion, filete) + rec(4 + i * z + z * 0.1, 150 - h(q), z * 0.8, h(q), C.muestra, filete)).join("") + lin([4, 150], [W - 4, 150], C.tinta, 1.5) + [1, 5, 10, 15].map((v) => txt(4 + (v - 0.5) * z, 170, v, { a: "middle", t: 14 })).join(""));
    cuenta(c.raiz, `= ${dato(mk, miles(k * 1000))} × 0.08 / (1 − 1.08<sup>−${dato(mn, n)}</sup>) = <b>${miles(a)}</b>`);
    nota.textContent = `En negro, el precio repartido entre ${n} años. En azul, lo que se suma por pagarlo todo hoy. Queda en ${miles(a)} soles por año.`;
  };
  casos([mk, mn], [["Dura 5 años", [10, 5]], ["Dura 10 años", [15, 10]], ["Se rompe antes", [15, 4]]]);
  c.dibuja(pinta);
};

import { fijo, num, suma } from "../comun/numeros";
import { C, casos, circ, cuenta, dato, dice, el, filete, lin, mando, quebrada, rec, svg, txt, type Figura, type P2 } from "./kit";

const pc = (v: number) => `${Math.round(v * 100)} %`;
const dos = (v: number) => Math.round(v * 100) / 100;
const uno = (v: number) => Math.round(v * 10) / 10;
const miles = (v: number) => { const t = String(Math.round(Math.abs(v))); return (v < 0 ? "−" : "") + (t.length > 4 ? t.replace(/\B(?=(\d{3})+$)/g, " ") : t); };
/** Barras una debajo de otra, con su rótulo encima. Lo que pasa del tope llena la barra. */
const barras = (W: number, D: [string, number, string][], tope: number) => D.map(([n, v, col], i) => txt(4, i * 56 + 17, n, { w: 600 }) + rec(4, i * 56 + 25, (Math.max(0, Math.min(v, tope)) / tope) * (W - 8), 24, col, filete)).join("");

/** Demanda año por año y lo que se puede atender. */
export const brechaOferta: Figura = (c) => {
  let g = 0.03, o = 4800;
  const s = svg(c.raiz, "Demanda de cada año y oferta disponible"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const mg = mando(G, { rotulo: "Crece al año", letra: "g", min: 0, max: 0.06, paso: 0.005, valor: g, formato: (v) => `${num(v * 100, 1)} %`, alMover: (v) => { g = Math.round(v * 1000) / 1000; pinta(); } });
  const mo = mando(G, { rotulo: "Se puede atender", letra: "O", min: 3000, max: 8000, paso: 100, valor: o, alMover: (v) => { o = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), z = (W - 8) / 11, h = (v: number) => (v / 9000) * 150, D = [...Array(11)].map((_, i) => 5000 * (1 + g) ** i), r = D[10] - o;
    s.pon(W, 190, D.map((v, i) => rec(4 + i * z + z * 0.1, 164 - h(Math.min(v, o)), z * 0.8, h(Math.min(v, o)), C.muestra, filete) + (v > o ? rec(4 + i * z + z * 0.1, 164 - h(v), z * 0.8, h(v - o), C.poblacion, filete) : "")).join("") + lin([4, 164 - h(o)], [W - 4, 164 - h(o)], C.estimacion, 4) + lin([4, 164], [W - 4, 164], C.tinta, 1.5) + txt(4 + z / 2, 184, "hoy", { a: "middle", t: 14 }) + txt(W - 4, 184, "en 10 años", { a: "end", t: 14 }));
    cuenta(c.raiz, `= 5000 × (1 + ${dato(mg, num(g, 3))})<sup>10</sup> − ${dato(mo, o)} = <b>${miles(r)}</b>`);
    nota.textContent = `En negro, lo que se atiende. En blanco, lo que falta. ${r <= 0 ? "En diez años todavía alcanza: no hace falta ampliar." : `En diez años faltarán ${miles(r)} consultas al mes.`}`;
  };
  casos([mg, mo], [["Turnos ordenados", [0.03, 4800]], ["Como hoy", [0.03, 4000]], ["Crece el doble", [0.06, 4800]]]);
  c.dibuja(pinta);
};

/** Tres proyectos y un presupuesto: qué combinación gana más. */
export const presupuestoLimitado: Figura = (c) => {
  let v = 60, b = 100;
  const s = svg(c.raiz, "Proyectos elegidos dentro del presupuesto"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const mv = mando(G, { rotulo: "Gana el hospital, en millones", letra: "V", min: 40, max: 100, paso: 5, valor: v, alMover: (x) => { v = x; pinta(); } });
  const mb = mando(G, { rotulo: "Dinero disponible, en millones", min: 50, max: 200, paso: 10, valor: b, alMover: (x) => { b = x; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), P = [["Hospital", 100, v], ["Caminos", 50, 40], ["Agua", 50, 35]] as const, u = (W - 8) / 200;
    const M = [...Array(8)].map((_, k) => P.filter((_, i) => k & (1 << i))).filter((l) => suma(l.map((p) => p[1])) <= b).sort((x, y) => suma(y.map((p) => p[2])) - suma(x.map((p) => p[2])))[0];
    let x = 4;
    s.pon(W, 200, P.map(([n, i, g], k) => txt(4, k * 40 + 17, `${n}: cuesta ${i}, gana ${g}`, { w: M.includes(P[k]) ? 700 : 500 }) + rec(4, k * 40 + 23, g * u, 10, M.includes(P[k]) ? C.estimacion : C.poblacion, filete)).join("")
      + txt(4, 145, "Se gasta", { w: 600 }) + rec(4, 153, b * u, 30, C.poblacion, filete) + M.map(([, i]) => { const r = rec(x, 153, i * u, 30, C.estimacion, filete); x += i * u; return r; }).join(""));
    cuenta(c.raiz, `= ${dato(mv, v)} / 100 = <b>${fijo(v / 100)}</b>`);
    const l = M.map((p) => p[0].toLowerCase());
    nota.textContent = `Con ${b} millones conviene${l.length > 1 ? "n" : ""} ${l.length > 1 ? `${l.slice(0, -1).join(", ")} y ${l[l.length - 1]}` : l[0]}: ${suma(M.map((p) => p[2]))} de ganancia. ${b - suma(M.map((p) => p[1])) > 0 ? `Sobran ${b - suma(M.map((p) => p[1]))}, que no alcanzan para otro.` : ""}`;
  };
  casos([mv, mb], [["Ejemplo", [60, 100]], ["Hospital mejor", [90, 100]], ["Más dinero", [60, 200]]]);
  c.dibuja(pinta);
};

/** Rendimiento de cada año frente a la tasa. */
export const momentoInicio: Figura = (c) => {
  let b = 0.6, I = 10;
  const s = svg(c.raiz, "Rendimiento del primer año según cuándo se empieza, frente a la tasa"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const mb = mando(G, { rotulo: "Beneficio del primer año", letra: "b", min: 0.2, max: 1.4, paso: 0.05, valor: b, formato: (v) => num(v, 2), alMover: (v) => { b = dos(v); pinta(); } });
  const mI = mando(G, { rotulo: "Inversión, en millones", letra: "I", min: 5, max: 20, paso: 1, valor: I, alMover: (v) => { I = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), z = (W - 40) / 16, h = (v: number) => (Math.min(v, 0.2) / 0.2) * 150, R = [...Array(16)].map((_, i) => (b / I) * 1.05 ** i), k = R.findIndex((v) => v >= 0.08 - 1e-9);
    s.pon(W, 190, R.map((v, i) => rec(36 + i * z + z * 0.1, 164 - h(v), z * 0.8, h(v), i === k ? C.estimacion : v < 0.08 ? C.poblacion : C.muestra, filete)).join("") + lin([36, 164 - h(0.08)], [W - 4, 164 - h(0.08)], C.tinta, 2, 'stroke-dasharray="6 5"') + txt(30, 164 - h(0.08) + 5, "8 %", { a: "end", t: 14 }) + lin([36, 164], [W - 4, 164], C.tinta, 1.5) + [0, 5, 10, 15].map((v) => txt(36 + (v + 0.5) * z, 184, v ? v : "hoy", { a: "middle", t: 14 })).join(""));
    cuenta(c.raiz, `= ${dato(mb, num(b, 2))} / ${dato(mI, I)} = <b>${num(b / I, 3)}</b>`);
    nota.textContent = `Cada barra es lo que rinde el primer año si se empieza entonces, con 5 % más cada año. ${k === 0 ? "Hoy ya pasa de 8 %: conviene empezar." : k < 0 ? "En quince años todavía no llega a 8 %." : `Llega a 8 % en ${k === 1 ? "un año" : `${k} años`}: ahí conviene.`}`;
  };
  casos([mb, mI], [["Carretera", [0.6, 10]], ["Más barata", [0.6, 7]], ["Mucho tráfico", [1.2, 10]]]);
  c.dibuja(pinta);
};

/** Dos proyectos: el que rinde más por ciento y el que deja más soles. */
export const tirEngano: Figura = (c) => {
  let F = 120, I = 100;
  const s = svg(c.raiz, "Tasa interna y soles que deja cada proyecto"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const mF = mando(G, { rotulo: "Recibe el puesto, en miles", letra: "F", min: 100, max: 150, paso: 1, valor: F, alMover: (v) => { F = v; pinta(); } });
  const mI = mando(G, { rotulo: "Se invierte en el puesto, en miles", letra: "I", min: 80, max: 120, paso: 5, valor: I, alMover: (v) => { I = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), t = F / I - 1, v = (F / 1.08 - I) * 1000, a = (x: number) => Math.max(0, x);
    s.pon(W, 226, txt(4, 17, "Tasa interna", { w: 700 }) + rec(4, 25, (0.5 / 0.9) * (W - 100), 22, C.poblacion, filete) + txt(12 + (0.5 / 0.9) * (W - 100), 42, "quiosco 50 %", { t: 14 }) + rec(4, 53, (a(t) / 0.9) * (W - 100), 22, C.estimacion, filete) + txt(12 + (a(t) / 0.9) * (W - 100), 70, `puesto ${num(t * 100, 1)} %`, { t: 14 })
      + txt(4, 120, "Soles de hoy que deja, con 8 %", { w: 700 }) + rec(4, 128, (389 / 60000) * (W - 130), 22, C.poblacion, filete) + txt(14 + (389 / 60000) * (W - 130), 145, "quiosco 389", { t: 14 }) + rec(4, 156, (a(v) / 60000) * (W - 130), 22, C.estimacion, filete) + txt(12 + (a(v) / 60000) * (W - 130), 173, `puesto ${miles(v)}`, { t: 14 }));
    cuenta(c.raiz, `= ${dato(mF, F)} / ${dato(mI, I)} − 1 = <b>${num(t, 3)}</b>`);
    nota.textContent = v > 389 && t < 0.5 ? "El quiosco rinde más por ciento. El puesto deja muchos más soles." : v < 0 ? "El puesto rinde menos que 8 %: no conviene." : t >= 0.5 ? "Aquí el puesto gana en las dos cosas." : "Aquí el quiosco gana en las dos cosas.";
  };
  casos([mF, mI], [["Ejemplo", [120, 100]], ["Rinde poco", [105, 100]], ["Rinde mucho", [150, 90]]]);
  c.dibuja(pinta);
};

/** Lo planeado, lo gastado y lo hecho hasta el cuarto mes, con la proyección. */
export const valorGanado: Figura = (c) => {
  let a = 4, e = 3;
  const s = svg(c.raiz, "Presupuesto, gasto y trabajo hecho, con el costo final estimado"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const ma = mando(G, { rotulo: "Gastado, en millones", letra: "A", min: 2, max: 6, paso: 0.1, valor: a, formato: (v) => num(v, 1), alMover: (v) => { a = uno(v); pinta(); } });
  const me = mando(G, { rotulo: "Trabajo hecho, en millones", letra: "E", min: 2, max: 6, paso: 0.1, valor: e, formato: (v) => num(v, 1), alMover: (v) => { e = uno(v); pinta(); } });
  const pinta = () => {
    const W = s.ancho(), f = (10 * a) / e;
    s.pon(W, 224, barras(W, [["Debía estar hecho: 4", 4, C.poblacion], [`Gastado: ${num(a, 1)}`, a, C.muestra], [`Hecho: ${num(e, 1)}`, e, C.estimacion], [`Costará al final: ${num(f, 1)}`, f, C.muestra]], 30) + lin([4 + (10 / 30) * (W - 8), 186], [4 + (10 / 30) * (W - 8), 222], C.real, 4));
    cuenta(c.raiz, `= 10 × ${dato(ma, num(a, 1))} / ${dato(me, num(e, 1))} = <b>${num(f, 1)}</b>`);
    nota.textContent = `La marca roja es el presupuesto, 10. ${a > e + 1e-9 ? `Se gasta más de lo que se hace: se pasará ${num(f - 10, 1)} millones.` : a < e - 1e-9 ? `Se hace más de lo que se gasta: sobrarán ${num(10 - f, 1)}.` : "Se gasta lo que se hace: costará lo previsto."} ${e < 4 ? "Va atrasada." : ""}`;
  };
  casos([ma, me], [["Ejemplo", [4, 3]], ["Todo en orden", [4, 4]], ["Lenta y barata", [2.5, 3]]]);
  c.dibuja(pinta);
};

/** El costo sube menos que el tamaño. */
export const costoEscala: Figura = (c) => {
  let k = 3, C0 = 2;
  const s = svg(c.raiz, "Costo de la planta según su tamaño"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const mk = mando(G, { rotulo: "Veces más grande", min: 1, max: 6, paso: 0.5, valor: k, formato: (v) => num(v, 1), alMover: (v) => { k = uno(v); pinta(); } });
  const mC = mando(G, { rotulo: "Costo de la conocida, en millones", letra: "C", min: 1, max: 4, paso: 0.5, valor: C0, formato: (v) => num(v, 1), alMover: (v) => { C0 = uno(v); pinta(); } });
  const pinta = () => {
    const W = s.ancho(), X = (v: number) => 34 + (v / 6.2) * (W - 44), Y = (v: number) => 166 - (Math.min(v, 14) / 14) * 154, r = C0 * k ** 0.6, P: P2[] = [...Array(61)].map((_, i) => [X(i / 10), Y(C0 * (i / 10) ** 0.6)]), t = Math.min(6, 14 / C0);
    s.pon(W, 206, lin([X(0), Y(0)], [X(t), Y(C0 * t)], C.poblacion, 4) + quebrada(P, C.estimacion, 4) + lin([X(0), 8], [X(0), Y(0)], C.tinta, 1.5) + lin([X(0), Y(0)], [W - 6, Y(0)], C.tinta, 1.5) + circ(X(1), Y(C0), 6, C.muestra) + circ(X(k), Y(r), 8, C.estimacion, filete) + [0, 5, 10].map((v) => txt(28, Y(v) + 5, v, { a: "end", t: 14 })).join("") + [1, 2, 3, 4, 5, 6].map((v) => txt(X(v), 184, v, { a: "middle", t: 14 })).join("") + txt((X(0) + W) / 2, 202, "veces el tamaño", { a: "middle", t: 14 }));
    cuenta(c.raiz, `= ${dato(mC, num(C0, 1))} × ${dato(mk, num(k, 1))}<sup>0.6</sup> = <b>${fijo(r)}</b>`);
    nota.textContent = k === 1 ? "Es la planta conocida." : `En blanco, si el costo creciera igual que el tamaño. En azul, la regla: cada unidad cuesta ${num(100 * (1 - k ** -0.4), 0)} % menos.`;
  };
  casos([mk, mC], [["El triple", [3, 2]], ["El doble", [2, 2]], ["Seis veces", [6, 2]]]);
  c.dibuja(pinta);
};

/** Un camino con gente repartida y dos postas que se mueven. */
export const coberturaLugares: Figura = (c) => {
  let a = 14, b = 22;
  // Cuarenta kilómetros de camino, con tres centros poblados. Suman 1000 personas.
  const base = [...Array(40)].map((_, i) => 6 + 60 * Math.exp(-((i - 8) ** 2) / 12) + 46 * Math.exp(-((i - 20) ** 2) / 14) + 52 * Math.exp(-((i - 33) ** 2) / 10)), T = suma(base);
  const g = base.map((v) => Math.round((1000 * v) / T)); g[8] += 1000 - suma(g);
  const s = svg(c.raiz, "Personas a lo largo de un camino y las que quedan cerca de dos postas"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const ma = mando(G, { rotulo: "Primera posta, en km", min: 0, max: 39, paso: 1, valor: a, alMover: (v) => { a = v; pinta(); } });
  const mb = mando(G, { rotulo: "Segunda posta, en km", min: 0, max: 39, paso: 1, valor: b, alMover: (v) => { b = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), z = (W - 8) / 40, h = (v: number) => (v / 70) * 110, A = (i: number) => Math.abs(i - a) <= 6, B = (i: number) => Math.abs(i - b) <= 6;
    const x = suma(g.filter((_, i) => A(i))), n = suma(g.filter((_, i) => B(i) && !A(i))), r = suma(g.filter((_, i) => A(i) && B(i)));
    s.pon(W, 176, g.map((v, i) => rec(4 + i * z, 134 - h(v), z * 0.9, h(v), A(i) ? C.muestra : B(i) ? C.estimacion : C.poblacion, 'stroke="#15171b" stroke-width="1"')).join("") + lin([4, 134], [W - 4, 134], C.tinta, 2) + [[a, C.muestra], [b, C.estimacion]].map(([v, col]) => circ(4 + (Number(v) + 0.45) * z, 144, 7, String(col), filete)).join("") + txt(4, 172, "km 0", { t: 14 }) + txt(W - 4, 172, "km 39", { a: "end", t: 14 }));
    cuenta(c.raiz, `= (${dato(ma, x)} + ${dato(mb, n)}) / 1000 = <b>${fijo((x + n) / 1000)}</b>`);
    nota.textContent = `Cada posta llega a 6 km por lado. En negro, la primera; en azul, lo que agrega la segunda. ${r > 0 ? `A ${r} personas les quedan cerca las dos.` : "No comparten a nadie."}`;
  };
  casos([ma, mb], [["Juntas", [14, 22]], ["Separadas", [8, 33]], ["En el centro", [20, 8]]]);
  c.dibuja(pinta);
};

/** Dos columnas que se comparan: hacerlo el Estado o pagarle a una empresa. */
export const comparadorPublico: Figura = (c) => {
  let R = 18, P = 110;
  const s = svg(c.raiz, "Costo público con su riesgo, frente a los pagos a la empresa"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const mR = mando(G, { rotulo: "Sobrecostos, en millones", letra: "R", min: 0, max: 50, paso: 1, valor: R, alMover: (v) => { R = v; pinta(); } });
  const mP = mando(G, { rotulo: "Pagos a la empresa, en millones", letra: "P", min: 80, max: 150, paso: 1, valor: P, alMover: (v) => { P = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), u = (W - 8) / 155, d = 100 + R - P;
    s.pon(W, 112, txt(4, 17, `Obra pública: 100 y ${R} de riesgo`, { w: 600 }) + rec(4, 25, 100 * u, 24, C.muestra, filete) + rec(4 + 100 * u, 25, R * u, 24, C.poblacion, R ? filete : "") + txt(4, 73, `Concesión: ${P}`, { w: 600 }) + rec(4, 81, P * u, 24, C.estimacion, filete));
    cuenta(c.raiz, `= 100 + ${dato(mR, R)} − ${dato(mP, P)} = <b>${miles(d)}</b>`);
    nota.textContent = `${d > 0 ? `La concesión ahorra ${d}.` : d < 0 ? `La obra pública sale ${-d} más barata.` : "Cuestan lo mismo."} ${P > 100 ? `La empresa conviene solo si el riesgo pasa de ${P - 100}.` : "La empresa pide menos que el costo público, y ni hace falta contar el riesgo."}`;
  };
  casos([mR, mP], [["Ejemplo", [18, 110]], ["Riesgo menor", [6, 110]], ["Empresa cara", [18, 140]]]);
  c.dibuja(pinta);
};

/** Ingresos cobrados frente al gasto de cada año. */
export const coberturaCostos: Figura = (c) => {
  let q = 0.75, t = 8;
  const s = svg(c.raiz, "Ingresos cobrados y gastos de operar en un año"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const mq = mando(G, { rotulo: "Familias que pagan", min: 0.2, max: 1, paso: 0.05, valor: q, formato: pc, alMover: (v) => { q = dos(v); pinta(); } });
  const mt = mando(G, { rotulo: "Tarifa al mes, en soles", min: 2, max: 20, paso: 1, valor: t, alMover: (v) => { t = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), I = Math.round(500 * q * t * 12);
    s.pon(W, 112, barras(W, [[`Se cobra: ${miles(I)}`, I, C.estimacion], ["Cuesta operar: 60 000", 60000, C.poblacion]], 120000));
    cuenta(c.raiz, `= 500 × ${dato(mq, fijo(q))} × ${dato(mt, t)} × 12 / 60 000 = <b>${fijo(I / 60000)}</b>`);
    nota.textContent = I >= 60000 ? "El servicio se paga solo, si las familias siguen pagando esa tarifa." : `Faltan ${miles(60000 - I)} soles cada año. Alguien tiene que ponerlos.`;
  };
  casos([mq, mt], [["Ejemplo", [0.75, 8]], ["Pagan todas", [1, 8]], ["Sube la tarifa", [0.75, 14]]]);
  c.dibuja(pinta);
};

/** Cuánto queda de un sol según los años, con dos tasas. */
export const largoPlazo: Figura = (c) => {
  let r = 0.04, n = 50;
  const s = svg(c.raiz, "Valor de hoy de un millón, según los años que faltan"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const mr = mando(G, { rotulo: "Tasa", letra: "r", min: 0.01, max: 0.1, paso: 0.005, valor: r, formato: (v) => `${num(v * 100, 1)} %`, alMover: (v) => { r = Math.round(v * 1000) / 1000; pinta(); } });
  const mn = mando(G, { rotulo: "Años", min: 1, max: 100, paso: 1, valor: n, alMover: (v) => { n = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), X = (v: number) => 46 + (v / 100) * (W - 58), Y = (v: number) => 160 - v * 148, f = (t: number, q: number) => (1 + q) ** -t, L = (q: number): P2[] => [...Array(101)].map((_, i) => [X(i), Y(f(i, q))]);
    s.pon(W, 200, quebrada(L(0.08), C.muestra, 3) + quebrada(L(r), C.estimacion, 4) + lin([X(0), 8], [X(0), Y(0)], C.tinta, 1.5) + lin([X(0), Y(0)], [W - 8, Y(0)], C.tinta, 1.5) + lin([X(n), Y(f(n, r))], [X(n), Y(0)], C.tinta, 1.5, 'stroke-dasharray="6 5"') + circ(X(n), Y(f(n, r)), 8, C.estimacion, filete) + [[0, "0"], [0.5, "0.5"], [1, "1"]].map(([v, t]) => txt(40, Y(Number(v)) + 5, t, { a: "end", t: 14 })).join("") + [0, 25, 50, 75, 100].map((v) => txt(X(v), 178, v, { a: v === 100 ? "end" : "middle", t: 14 })).join("") + txt((X(0) + W) / 2, 196, "años que faltan", { a: "middle", t: 14 }));
    cuenta(c.raiz, `= 1 000 000 / (1 + ${dato(mr, num(r, 3))})<sup>${dato(mn, n)}</sup> = <b>${miles(1e6 * f(n, r))}</b>`);
    nota.textContent = `Un millón, visto desde hoy. En negro, con 8 %: ${miles(1e6 * f(n, 0.08))}. En azul, con ${num(r * 100, 1)} %: ${miles(1e6 * f(n, r))}.`;
  };
  casos([mr, mn], [["Bosque", [0.04, 50]], ["Obra común", [0.08, 10]], ["Un siglo", [0.02, 100]]]);
  c.dibuja(pinta);
};

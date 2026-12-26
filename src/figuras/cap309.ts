import { fijo, num } from "../comun/numeros";
import { C, casos, circ, cuenta, dato, dice, el, filete, lin, mando, rec, svg, txt, type Figura } from "./kit";

const redondo = (v: number, k = 2) => Math.round(v * 10 ** k) / 10 ** k;
const miles = (v: number) => { const t = String(Math.round(Math.abs(v))); return (v < 0 ? "−" : "") + (t.length > 4 ? t.replace(/\B(?=(\d{3})+$)/g, " ") : t); };
const juntos = (v: number) => miles(v).replace(/ /g, "\u00a0");
/** Barras una debajo de otra, con su rótulo encima. */
const barras = (W: number, D: [string, number, string][], tope: number) => D.map(([n, v, col], i) => txt(4, i * 56 + 17, n, { w: 600 }) + rec(4, i * 56 + 25, (Math.max(0, Math.min(v, tope)) / tope) * (W - 8), 24, col, filete)).join("");

/** Lo producido, partido en cobrado y no cobrado. */
export const aguaPerdida: Figura = (c) => {
  let Q = 10, F = 6.2;
  const s = svg(c.raiz, "Agua producida, dividida en facturada y no facturada"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const mF = mando(G, { rotulo: "Se factura, en millones de m³", letra: "F", min: 1, max: 12, paso: 0.1, valor: F, formato: (v) => num(v, 1), alMover: (v) => { F = redondo(v, 1); pinta(); } });
  const mQ = mando(G, { rotulo: "Se produce, en millones de m³", letra: "Q", min: 4, max: 12, paso: 0.5, valor: Q, formato: (v) => num(v, 1), alMover: (v) => { Q = redondo(v, 1); pinta(); } });
  const pinta = () => {
    const W = s.ancho(), k = Math.min(F, Q), u = (W - 8) / 12, p = 1 - k / Q;
    s.pon(W, 108, txt(4, 17, `Sin facturar: ${num(100 * p, 1)} %`, { w: 600 }) + rec(4, 28, k * u, 42, C.estimacion, filete) + rec(4 + k * u, 28, (Q - k) * u, 42, C.poblacion, filete) + txt(4, 96, "en azul, lo que se factura", { t: 14 }));
    cuenta(c.raiz, `= 1 − ${dato(mF, num(k, 1))} / ${dato(mQ, num(Q, 1))} = <b>${num(p, 3)}</b>`);
    nota.textContent = p === 0 ? "Todo lo producido se factura. En la práctica no ocurre." : `De cada 100 litros que salen de la planta, ${num(100 * p, 0)} no aparecen en ningún recibo. Unos se escapan y otros se usan.`;
  };
  casos([mF, mQ], [["Como el país", [6.2, 10]], ["Como Tumbes", [3, 10]], ["Una empresa ordenada", [8.5, 10]]]);
  c.dibuja(pinta);
};

/** Cien personas: sin red, con red sin cloro, con cloro. */
export const aguaSegura: Figura = (c) => {
  let a = 0.9, k = 0.4;
  const s = svg(c.raiz, "Cien personas según tengan red pública y cloro suficiente"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const ma = mando(G, { rotulo: "Usa red pública", letra: "a", min: 0.5, max: 1, paso: 0.01, valor: a, formato: (v) => `${num(100 * v, 0)} %`, alMover: (v) => { a = redondo(v); pinta(); } });
  const mk = mando(G, { rotulo: "De ellos, con cloro", letra: "c", min: 0, max: 1, paso: 0.01, valor: k, formato: (v) => `${num(100 * v, 0)} %`, alMover: (v) => { k = redondo(v); pinta(); } });
  const pinta = () => {
    const W = s.ancho(), u = Math.min(24, (W - 16) / 20), x0 = (W - 20 * u) / 2, red = Math.round(100 * a), bien = Math.round(100 * a * k);
    s.pon(W, 5 * u + 40, [...Array(100)].map((_, i) => circ(x0 + (i % 20) * u + u / 2, Math.floor(i / 20) * u + u / 2 + 4, u * 0.36, i < bien ? C.estimacion : i < red ? C.poblacion : "none", filete)).join("") + txt(4, 5 * u + 30, "azul, con cloro; blanco, red sin cloro", { t: 14 }));
    cuenta(c.raiz, `= ${dato(ma, fijo(a))} × ${dato(mk, fijo(k))} = <b>${num(a * k, 3)}</b>`);
    nota.textContent = `${red} de cada 100 tienen red y ${bien} reciben agua con cloro suficiente. ${k < a ? "Lo que más falta es el cloro." : "Lo que más falta es la red."}`;
  };
  casos([ma, mk], [["Todo el país", [0.9, 0.4]], ["El campo", [0.79, 0.05]], ["Si se clorara", [0.79, 0.8]]]);
  c.dibuja(pinta);
};

/** Cada corte es un rectángulo: horas por clientes. */
export const cortesServicio: Figura = (c) => {
  let h = 6, u = 1000;
  const s = svg(c.raiz, "Tres cortes: el alto son las horas y el ancho, los clientes"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const mh = mando(G, { rotulo: "Horas del segundo corte", letra: "h_i", min: 1, max: 24, paso: 1, valor: h, alMover: (v) => { h = v; pinta(); } });
  const mu = mando(G, { rotulo: "Clientes del segundo corte", letra: "u_i", min: 200, max: 5000, paso: 200, valor: u, alMover: (v) => { u = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), D: [number, number, string][] = [[2, 5000, C.poblacion], [h, u, C.estimacion], [1, 10000, C.muestra]], k = (W - 24) / 20000, e = 140 / Math.max(8, h), t = 2 * 5000 + h * u + 10000; let x = 4;
    s.pon(W, 200, lin([4, 170], [W - 4, 170]) + D.map(([a, b, col]) => { const r = rec(x, 170 - a * e, b * k, a * e, col, filete); x += b * k + 8; return r; }).join("") + txt(4, 194, "ancho: clientes", { t: 14 }) + txt(W - 4, 194, "alto: horas", { t: 14, a: "end" }));
    cuenta(c.raiz, `= (2 × 5000 + ${dato(mh, h)} × ${dato(mu, u)} + 1 × 10 000) / 20 000 = <b>${num(t / 20000, 2)}</b>`);
    nota.textContent = `El área de cada corte es lo que pesa. El azul aporta ${num((100 * h * u) / t, 0)} % del índice y dejó a ${juntos(u)} clientes ${h} ${h === 1 ? "hora" : "horas"} sin servicio.`;
  };
  casos([mh, mu], [["El ejemplo", [6, 1000]], ["Un pueblo, un día", [24, 200]], ["Largo y grande", [12, 5000]]]);
  c.dibuja(pinta);
};

/** Dos casas: promedio de casas contra total entre personas. */
export const basuraPersona: Figura = (c) => {
  let k = 14, p = 5;
  const s = svg(c.raiz, "Basura por persona en dos casas y en el total"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const mk = mando(G, { rotulo: "Kilos de la segunda casa", letra: "k_i", min: 3, max: 40, paso: 1, valor: k, alMover: (v) => { k = v; pinta(); } });
  const mp = mando(G, { rotulo: "Personas de la segunda casa", letra: "p_i", min: 1, max: 9, paso: 1, valor: p, alMover: (v) => { p = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), g = k / p / 7, t = (7 + k) / (1 + p) / 7, m = (1 + g) / 2;
    s.pon(W, 172, barras(W, [[`Primera casa, 1 persona: ${num(1, 1)}`, 1, C.muestra], [`Segunda casa, ${p} ${p === 1 ? "persona" : "personas"}: ${num(g, 2)}`, g, C.muestra], [`Total entre personas: ${num(t, 2)}`, t, C.estimacion]], Math.max(1.2, g)));
    cuenta(c.raiz, `= (7 + ${dato(mk, k)}) / ((1 + ${dato(mp, p)}) × 7) = <b>${num(t, 2)}</b>`);
    nota.textContent = Math.abs(m - t) < 0.01 ? "Aquí promediar casas y dividir totales dan casi lo mismo." : `Kilos por persona al día. El promedio de las dos casas daría ${num(m, 2)}. Dividiendo totales sale ${num(t, 2)}, porque la casa con más gente cuenta más.`;
  };
  casos([mk, mp], [["El ejemplo", [14, 5]], ["Casas iguales", [7, 1]], ["Familia grande", [20, 9]]]);
  c.dibuja(pinta);
};

/** El precio final, partido en productor y el resto. */
export const repartoPrecio: Figura = (c) => {
  let p = 12, q = 1.2, P = 60;
  const s = svg(c.raiz, "Precio final dividido entre el productor y el resto de la cadena"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const mp = mando(G, { rotulo: "Precio al productor", letra: "p", min: 2, max: 40, paso: 1, valor: p, alMover: (v) => { p = v; pinta(); } });
  const mq = mando(G, { rotulo: "Kilos para uno final", letra: "q", min: 1, max: 2, paso: 0.05, valor: q, formato: (v) => fijo(v), alMover: (v) => { q = redondo(v); pinta(); } });
  const mP = mando(G, { rotulo: "Precio final", letra: "P", min: 20, max: 100, paso: 5, valor: P, alMover: (v) => { P = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), t = (p * q) / P, v = Math.min(1, t);
    s.pon(W, 108, txt(4, 17, `Productor: ${num(100 * t, 0)} %`, { w: 600 }) + rec(4, 28, v * (W - 8), 42, C.estimacion, filete) + (v < 1 ? rec(4 + v * (W - 8), 28, (1 - v) * (W - 8), 42, C.poblacion, filete) : "") + txt(4, 96, "en blanco, los demás: costos y ganancias", { t: 14 }));
    cuenta(c.raiz, `= ${dato(mp, p)} × ${dato(mq, fijo(q))} / ${dato(mP, P)} = <b>${num(t, 2)}</b>`);
    nota.textContent = t >= 1 ? "El productor recibiría más que el precio final: algún dato está mal." : `De ${P} soles, ${num(p * q, 1)} llegan a quien cultiva. ${q > 1 ? `Sin contar la merma parecerían ${p}.` : "Aquí no hay merma."}`;
  };
  casos([mp, mq, mP], [["Bolsa de café", [12, 1.2, 60]], ["Dos soles más", [14, 1.2, 60]], ["Sin merma", [12, 1, 60]]]);
  c.dibuja(pinta);
};

/** Morosidad publicada y con lo castigado. */
export const moraCartera: Figura = (c) => {
  let A = 10, K = 250, k = 50;
  const s = svg(c.raiz, "Morosidad publicada y morosidad con los créditos castigados"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const mA = mando(G, { rotulo: "Atrasados, en millones", letra: "A", min: 0, max: 50, paso: 1, valor: A, alMover: (v) => { A = v; pinta(); } });
  const mk = mando(G, { rotulo: "Castigados en el año", letra: "C", min: 0, max: 60, paso: 1, valor: k, alMover: (v) => { k = v; pinta(); } });
  const mK = mando(G, { rotulo: "Toda la cartera", letra: "K", min: 100, max: 500, paso: 10, valor: K, alMover: (v) => { K = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), a = A / K, b = (A + k) / (K + k);
    s.pon(W, 116, barras(W, [[`Publicada: ${num(100 * a, 1)} %`, a, C.muestra], [`Con castigos: ${num(100 * b, 1)} %`, b, C.estimacion]], Math.max(0.3, b)));
    cuenta(c.raiz, `= (${dato(mA, A)} + ${dato(mk, k)}) / (${dato(mK, K)} + ${k}) = <b>${num(b, 3)}</b>`);
    nota.textContent = k === 0 ? "Sin castigos las dos cifras coinciden." : `La cifra publicada no ve ${k} millones que ya se dieron por perdidos.`;
  };
  casos([mA, mk, mK], [["El ejemplo", [10, 50, 250]], ["Sin castigos", [10, 0, 250]], ["La cartera crece", [10, 50, 500]]]);
  c.dibuja(pinta);
};

/** Del gasto de todos al gasto nuevo. */
export const impactoEvento: Figura = (c) => {
  let V = 40, f = 0.3, g = 300;
  const s = svg(c.raiz, "Gasto de todos, de los visitantes y de quienes vinieron por el evento"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const mV = mando(G, { rotulo: "Asistentes de fuera, en miles", letra: "V", min: 0, max: 100, paso: 5, valor: V, alMover: (v) => { V = v; pinta(); } });
  const mf = mando(G, { rotulo: "Vino por el evento", letra: "f", min: 0, max: 1, paso: 0.05, valor: f, formato: (v) => fijo(v), alMover: (v) => { f = redondo(v); pinta(); } });
  const mg = mando(G, { rotulo: "Gasto de cada uno, en soles", letra: "g", min: 50, max: 600, paso: 50, valor: g, alMover: (v) => { g = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), k = g / 1000, t = V * f * k;
    s.pon(W, 172, barras(W, [[`Todos, 100 mil: ${num(100 * k, 1)} millones`, 100, C.poblacion], [`Los de fuera: ${num(V * k, 1)} millones`, V, C.muestra], [`Vinieron por el evento: ${num(t, 1)}`, V * f, C.estimacion]], 100));
    cuenta(c.raiz, `= ${dato(mV, V)} × ${dato(mf, fijo(f))} × ${dato(mg, g)} / 1000 = <b>${num(t, 2)}</b>`);
    nota.textContent = t === 0 ? "Nadie vino por el evento: no llega dinero nuevo." : `El dinero nuevo es ${num(t, 1)} millones, ${num((100 * V * f) / 100, 0)} % de lo que se diría contando a todos.`;
  };
  casos([mV, mf, mg], [["La feria", [40, 0.3, 300]], ["Fiesta del barrio", [5, 0.3, 300]], ["Congreso internacional", [90, 0.9, 600]]]);
  c.dibuja(pinta);
};

/** Cien personas y los ingresos que suman. */
export const reincidenciaMedida: Figura = (c) => {
  let r = 10, v = 5;
  const s = svg(c.raiz, "Parte de las personas y parte de los ingresos de quienes vuelven"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const mr = mando(G, { rotulo: "Vuelven, de 100 personas", letra: "r", min: 0, max: 60, paso: 1, valor: r, alMover: (x) => { r = x; pinta(); } });
  const mv = mando(G, { rotulo: "Ingresos de cada una", min: 2, max: 10, paso: 1, valor: v, alMover: (x) => { v = x; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), L = W - 8, t = 100 - r + r * v, q = (r * v) / t, dos = (y: number, p: number) => rec(4, y, L * p, 26, C.estimacion, filete) + rec(4 + L * p, y, L * (1 - p), 26, C.poblacion, filete);
    s.pon(W, 146, txt(4, 17, `De las personas: ${r} %`, { w: 600 }) + dos(25, r / 100) + txt(4, 77, `De los ingresos: ${num(100 * q, 0)} %`, { w: 600 }) + dos(85, q) + txt(4, 136, "en azul, quienes vuelven", { t: 14 }));
    cuenta(c.raiz, `= ${dato(mr, r)} / 100 = <b>${fijo(r / 100)}</b>`);
    nota.textContent = r === 0 ? "Nadie vuelve, y las dos cifras son cero." : `Son ${t} ingresos de 100 personas. Contando ingresos, el problema parece ${num((100 * q) / r, 1)} veces mayor.`;
    void mv;
  };
  casos([mr, mv], [["El ejemplo", [10, 5]], ["Vuelven una vez", [30, 2]], ["Pocos, muchas veces", [5, 10]]]);
  c.dibuja(pinta);
};

/** Días de cama usados y libres, y la estancia. */
export const camasOcupadas: Figura = (c) => {
  let n = 400, e = 6, k = 100;
  const s = svg(c.raiz, "Días de cama usados en un mes frente a los disponibles"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const mn = mando(G, { rotulo: "Pacientes del mes", min: 100, max: 700, paso: 10, valor: n, alMover: (v) => { n = v; pinta(); } });
  const me = mando(G, { rotulo: "Días que se queda cada uno", min: 1, max: 12, paso: 0.5, valor: e, formato: (v) => num(v, 1), alMover: (v) => { e = v; pinta(); } });
  const mk = mando(G, { rotulo: "Camas", letra: "k", min: 40, max: 200, paso: 5, valor: k, alMover: (v) => { k = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), D = n * e, T = k * 30, p = D / T, L = W - 8, x = 4 + 0.8 * L;
    s.pon(W, 112, txt(4, 17, `Ocupación: ${num(100 * p, 0)} %`, { w: 600 }) + rec(4, 30, L, 42, C.poblacion, filete) + rec(4, 30, Math.min(1, p) * L, 42, C.estimacion, filete) + lin([x, 24], [x, 78], C.real, 4) + txt(x, 98, "80 %", { t: 14, a: "middle" }));
    cuenta(c.raiz, `= ${dato(mn, n)} × ${dato(me, num(e, 1))} / (${dato(mk, k)} × 30) = <b>${num(p, 2)}</b>`);
    nota.textContent = p > 1 ? `Faltan camas: harían falta ${num(D / 30, 0)} y hay ${k}.` : `Quedan ${num(k - D / 30, 0)} camas libres en un día típico. ${p > 0.95 ? "Con tan pocas, una noche mala deja gente esperando." : p < 0.8 ? "Está por debajo de lo que pide el Ministerio." : "Cumple lo que pide el Ministerio."}`;
  };
  casos([mn, me, mk], [["El hospital", [400, 6, 100]], ["Un día menos", [400, 5, 100]], ["Casi lleno", [490, 6, 100]]]);
  c.dibuja(pinta);
};

/** Probabilidad de cada número de muertes cuando se espera la razón del país. */
export const muertesMaternas: Figura = (c) => {
  let M = 8, B = 10;
  const s = svg(c.raiz, "Qué tan común es cada número de muertes si la región es como el país"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const mM = mando(G, { rotulo: "Muertes del año", letra: "M", min: 0, max: 30, paso: 1, valor: M, alMover: (v) => { M = v; pinta(); } });
  const mB = mando(G, { rotulo: "Nacidos vivos, en miles", letra: "B", min: 2, max: 40, paso: 1, valor: B, alMover: (v) => { B = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), m = B * 0.5, n = 31, P: number[] = [Math.exp(-m)]; for (let i = 1; i < n; i++) P.push((P[i - 1] * m) / i);
    const u = (W - 8) / n, tope = Math.max(...P), r = (M / B) * 100, mas = Math.max(0, 1 - P.slice(0, M).reduce((a, b) => a + b, 0));
    s.pon(W, 200, P.map((p, i) => rec(4 + i * u + 1, 166 - (p / tope) * 130, u - 2, (p / tope) * 130, i === M ? C.muestra : C.poblacion, filete)).join("") + lin([4, 166], [W - 4, 166]) + txt(4, 17, "más alto, más común", { t: 14 }) + txt(4, 190, "0", { t: 14 }) + txt(W - 4, 190, "30 muertes", { t: 14, a: "end" }));
    cuenta(c.raiz, `= ${dato(mM, M)} / (${dato(mB, B)} × 1000) × 100 000 = <b>${num(r, 0)}</b>`);
    nota.textContent = `En una región como el país se esperan ${num(m, 1)}. ${M > m ? `Ver ${M} o más ocurre ${100 * mas < 1 ? "menos de 1" : num(100 * mas, 0)} de cada 100 años.` : `Ver ${M} no dice que esté mejor que el país.`}`;
  };
  casos([mM, mB], [["Año malo", [8, 10]], ["Año bueno", [3, 10]], ["Región grande", [30, 40]]]);
  c.dibuja(pinta);
};

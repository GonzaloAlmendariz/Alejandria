import { fijo, num } from "../comun/numeros";
import { C, casos, circ, cuenta, dato, dice, el, filete, lin, mando, rec, svg, txt, type Figura } from "./kit";

const dos = (v: number) => Math.round(v * 100) / 100;
const miles = (v: number) => { const t = String(Math.round(Math.abs(v))); return (v < 0 ? "−" : "") + (t.length > 4 ? t.replace(/\B(?=(\d{3})+$)/g, " ") : t); };
const pct = (v: number, d = 0) => `${v < 0 ? "−" : ""}${num(Math.abs(100 * v), d)} %`;
/** Barras una debajo de otra, con su rótulo encima. Lo que pasa del tope llena la barra. */
const barras = (W: number, D: [string, number, string][], tope: number) => D.map(([n, v, col], i) => txt(4, i * 56 + 17, n, { w: 600 }) + rec(4, i * 56 + 25, (Math.max(0, Math.min(v, tope)) / tope) * (W - 8), 24, col, filete)).join("");
const CORTADA = 'stroke-dasharray="6 5"';

/** Un cuadro por proceso. */
export const unPostor: Figura = (c) => {
  let U = 32, N = 80;
  const s = svg(c.raiz, "Procesos adjudicados y procesos con un solo postor"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const mu = mando(G, { rotulo: "Con un solo postor", letra: "U", min: 0, max: 40, paso: 1, valor: U, alMover: (v) => { U = v; pinta(); } });
  const mn = mando(G, { rotulo: "Procesos adjudicados", letra: "N", min: 40, max: 120, paso: 10, valor: N, alMover: (v) => { N = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), q = 20, z = (W - 8) / q, h = Math.min(z, 26);
    s.pon(W, 6 * h + 8, [...Array(N)].map((_, i) => rec(4 + (i % q) * z + z * 0.14, 4 + Math.floor(i / q) * h + h * 0.14, z * 0.72, h * 0.72, i < U ? C.estimacion : C.poblacion, 'stroke="#15171b" stroke-width="1.5"')).join(""));
    cuenta(c.raiz, `= ${dato(mu, U)} / ${dato(mn, N)} = <b>${num(U / N, 2)}</b>`);
    nota.textContent = `Cada cuadro es un proceso. En azul, ${U === 1 ? "el que tuvo" : "los que tuvieron"} una sola oferta: ${num((100 * U) / N, 0)} %.`;
  };
  casos([mu, mn], [["Ejemplo", [32, 80]], ["Más competencia", [8, 80]], ["La mitad", [20, 40]]]);
  c.dibuja(pinta);
};

/** Los costos esperados de cada postor y el precio, que cae cerca del segundo. */
export const postoresPrecio: Figura = (c) => {
  let n = 3, a = 60, b = 100;
  const s = svg(c.raiz, "Costos de los postores y precio esperado"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const mn = mando(G, { rotulo: "Postores", letra: "n", min: 2, max: 12, paso: 1, valor: n, alMover: (v) => { n = v; pinta(); } });
  const ma = mando(G, { rotulo: "Menor costo posible", letra: "a", min: 20, max: 80, paso: 5, valor: a, alMover: (v) => { a = v; pinta(); } });
  const mb = mando(G, { rotulo: "Mayor costo posible", letra: "b", min: 85, max: 140, paso: 5, valor: b, alMover: (v) => { b = v; pinta(); } });
  const precio = (k: number) => a + (2 * (b - a)) / (k + 1);
  const pinta = () => {
    const W = s.ancho(), X = (v: number) => 14 + ((v - 20) / 120) * (W - 28), y = 62, p = precio(n);
    const ancla = X(p) > W - 130 ? "end" : X(p) < 130 ? "start" : "middle";
    s.pon(W, 122, lin([X(20), y], [X(140), y], C.tinta, 1.5) + rec(X(a), y - 7, X(b) - X(a), 14, C.poblacion, filete) + [...Array(n)].map((_, i) => circ(X(a + ((b - a) * (i + 1)) / (n + 1)), y, 7, i === 1 ? C.estimacion : C.muestra)).join("") + txt(X(p), 30, `se paga ${num(p, 1)}`, { a: ancla, w: 600 }) + lin([X(p), 36], [X(p), y - 9], C.estimacion, 3) + txt(X(a), 100, a, { a: "middle", t: 14 }) + txt(X(b), 100, b, { a: "middle", t: 14 }));
    cuenta(c.raiz, `= ${dato(ma, a)} + 2 × (${dato(mb, b)} − ${a}) / (${dato(mn, n)} + 1) = <b>${num(p, 2)}</b>`);
    nota.textContent = `Los puntos son los costos esperados. Gana el primero y cobra cerca del segundo, en azul. Con un postor más, el precio baja ${num(p - precio(n + 1), 1)}.`;
  };
  casos([mn, ma, mb], [["Ejemplo", [3, 60, 100]], ["Dos postores", [2, 60, 100]], ["Diez postores", [10, 60, 100]]]);
  c.dibuja(pinta);
};

/** Estimaciones del mismo costo: gana la más baja. */
export const ganadorOptimista: Figura = (c) => {
  let e = 30, n = 5;
  const s = svg(c.raiz, "Estimaciones de un mismo costo y la que gana"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const me = mando(G, { rotulo: "Mayor error, en miles", letra: "e", min: 5, max: 60, paso: 1, valor: e, alMover: (v) => { e = v; pinta(); } });
  const mn = mando(G, { rotulo: "Postores", letra: "n", min: 1, max: 15, paso: 1, valor: n, alMover: (v) => { n = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), X = (v: number) => 14 + ((v - 140) / 120) * (W - 28), y = 64, d = (e * (n - 1)) / (n + 1);
    s.pon(W, 124, lin([X(140), y], [X(260), y], C.tinta, 1.5) + rec(X(200 - e), y - 7, X(200 + e) - X(200 - e), 14, C.poblacion, filete) + lin([X(200), 34], [X(200), y + 16], C.real, 4) + txt(X(200), 26, "costo real, 200", { a: "middle", w: 600 }) + [...Array(n)].map((_, i) => circ(X(200 - e + (2 * e * (i + 1)) / (n + 1)), y, 7, i === 0 ? C.estimacion : C.muestra)).join("") + txt(X(200 - d), 104, `gana ${num(200 - d, 1)}`, { a: X(200 - d) < 60 ? "start" : "middle", w: 600 }));
    cuenta(c.raiz, `= ${dato(me, e)} × (${dato(mn, n)} − 1) / (${n} + 1) = <b>${num(d, 2)}</b>`);
    nota.textContent = n === 1 ? "Con una sola estimación no hay a quién ganarle, y en promedio acierta." : `Cada punto es una estimación. Gana la más baja, en azul, que se queda corta en ${num(d, 1)} mil soles.`;
  };
  casos([me, mn], [["Ejemplo", [30, 5]], ["Dos postores", [30, 2]], ["Muchos", [30, 15]]]);
  c.dibuja(pinta);
};

/** Compras por tramo, con el montón antes del límite. */
export const bajoUmbral: Figura = (c) => {
  let B = 110;
  const D = [60, 56, 52, 48, 44, 40, 36, 32, 28], s = svg(c.raiz, "Compras por tramo de monto, con el límite marcado"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const mb = mando(G, { rotulo: "Compras de 40 a 44 mil", letra: "B", min: 44, max: 130, paso: 1, valor: B, alMover: (v) => { B = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), z = (W - 8) / D.length, H = 190, u = 150 / 130, x = 4 + 5 * z, sobra = B - 44, faltan = Math.round((26 * sobra) / 66);
    const cuantas = (i: number) => (i === 4 ? B : i === 5 ? 40 - Math.min(faltan, 40) : D[i]);
    s.pon(W, 220, D.map((v, i) => rec(4 + i * z + 2, H - cuantas(i) * u, z - 4, cuantas(i) * u, i === 4 ? C.estimacion : C.poblacion, filete) + lin([4 + i * z, H - v * u], [4 + (i + 1) * z, H - v * u], C.muestra, 3, CORTADA)).join("") + lin([x, 6], [x, H + 6], C.real, 4) + txt(x + 8, 20, "límite: 44 mil", { w: 600 }) + txt(4, 212, "24 mil", { t: 14 }) + txt(W - 4, 212, "60 mil", { a: "end", t: 14 }));
    cuenta(c.raiz, `= (${dato(mb, B)} − 44) / 44 = <b>${num(sobra / 44, 2)}</b>`);
    nota.textContent = sobra === 0 ? "Sin ajuste, las compras bajan de a poco y nada pasa en el límite." : `La línea cortada marca lo esperado. Antes del límite ${sobra === 1 ? "sobra una compra" : `sobran ${sobra}`} y después ${faltan === 1 ? "falta una" : `faltan ${faltan}`}.`;
  };
  casos([mb], [["Ejemplo", [110]], ["Sin ajuste", [44]], ["Un poco", [60]]]);
  c.dibuja(pinta);
};

/** Compras del mismo objeto apiladas hasta pasar, o no, el límite. */
export const comprasPartidas: Figura = (c) => {
  let a = 30, b = 28, d = 25;
  const L = 44, s = svg(c.raiz, "Compras del mismo objeto, una por una y sumadas"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const ma = mando(G, { rotulo: "Marzo, en miles", min: 0, max: 60, paso: 1, valor: a, alMover: (v) => { a = v; pinta(); } });
  const mb = mando(G, { rotulo: "Mayo, en miles", min: 0, max: 60, paso: 1, valor: b, alMover: (v) => { b = v; pinta(); } });
  const md = mando(G, { rotulo: "Agosto, en miles", min: 0, max: 60, paso: 1, valor: d, alMover: (v) => { d = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), u = (W - 8) / 180, t = a + b + d, m = Math.max(a, b, d), P = [a, b, d], K = [C.poblacion, C.estimacion, C.muestra];
    s.pon(W, 158, txt(4, 17, "Cada compra", { w: 600 }) + P.map((v, i) => rec(4, 25 + i * 18, v * u, 14, K[i], filete)).join("") + txt(4, 104, `Juntas: ${t} mil`, { w: 600 }) + P.map((v, i) => rec(4 + P.slice(0, i).reduce((x, y) => x + y, 0) * u, 112, v * u, 26, K[i], filete)).join("") + lin([4 + L * u, 22], [4 + L * u, 78], C.real, 4) + lin([4 + L * u, 108], [4 + L * u, 142], C.real, 4) + txt(4 + L * u + 8, 60, "límite: 44 mil", { w: 600, halo: "var(--escena)" }));
    cuenta(c.raiz, `= ${dato(ma, a)} + ${dato(mb, b)} + ${dato(md, d)} = <b>${t}</b>`);
    nota.textContent = m > L ? "Una de las compras ya pasa el límite sola: a esa le tocaba un procedimiento." : t > L ? "Ninguna pasa el límite y juntas sí. Se revisa si la necesidad ya se conocía." : "Ni juntas pasan el límite.";
  };
  casos([ma, mb, md], [["Laptops", [30, 28, 25]], ["Refrigerios", [6, 6, 7]], ["Pintura", [60, 0, 0]]]);
  c.dibuja(pinta);
};

/** Cinco ofertas sobre una recta, juntas o separadas. */
export const ofertasParejas: Figura = (c) => {
  let d = 6.8, m = 100;
  const F = [-1.47, -0.29, 0, 0.59, 1.18], s = svg(c.raiz, "Cinco ofertas y su separación"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const ms = mando(G, { rotulo: "Desviación estándar", letra: "s", min: 0.4, max: 14, paso: 0.2, valor: d, formato: (v) => num(v, 1), alMover: (v) => { d = Math.round(v * 10) / 10; pinta(); } });
  const mm = mando(G, { rotulo: "Promedio", letra: "m", min: 90, max: 130, paso: 1, valor: m, alMover: (v) => { m = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), X = (v: number) => 14 + ((v - 68) / 80) * (W - 28), k = d / m, u = (W - 28) / 0.16;
    s.pon(W, 158, lin([X(68), 34], [X(148), 34], C.tinta, 1.5) + F.map((f) => circ(X(m + f * d), 34, 8, C.estimacion, filete)).join("") + [80, 100, 120, 140].map((v) => txt(X(v), 64, v, { a: "middle", t: 14 })).join("") + rec(14, 98, W - 28, 20, C.poblacion, filete) + rec(14, 98, Math.min(k, 0.16) * u, 20, C.estimacion, filete) + txt(14 + 0.037 * u, 90, "cartel", { a: "middle", t: 14 }) + lin([14 + 0.037 * u, 94], [14 + 0.037 * u, 122], C.muestra, 3) + txt(14 + 0.101 * u, 90, "competencia", { a: "middle", t: 14 }) + lin([14 + 0.101 * u, 94], [14 + 0.101 * u, 122], C.muestra, 3) + txt(14, 146, "dispersión, con los promedios de Suiza", { t: 14 }));
    cuenta(c.raiz, `= ${dato(ms, num(d, 1))} / ${dato(mm, m)} = <b>${num(k, 3)}</b>`);
    nota.textContent = `Las ofertas se separan ${pct(k, 1)} de su promedio. ${k < 0.037 ? "Es poco para una obra: se compara con otras parecidas." : k < 0.07 ? "Queda en medio, y sola no dice mucho." : "Es lo usual cuando cada una calcula por su cuenta."}`;
  };
  casos([ms, mm], [["Vereda norte", [6.8, 100]], ["Vereda sur", [1.2, 120]], ["Muy separadas", [12, 100]]]);
  c.dibuja(pinta);
};

/** El gasto de tres productos: cuánto es de más. */
export const gastoEvitable: Figura = (c) => {
  let q = 1000, p = 0.3, r = 0.24;
  const s = svg(c.raiz, "Gasto de más por producto"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const mq = mando(G, { rotulo: "Guantes, en miles", letra: "q", min: 100, max: 2000, paso: 100, valor: q, alMover: (v) => { q = v; pinta(); } });
  const mp = mando(G, { rotulo: "Precio pagado", letra: "p", min: 0.15, max: 0.45, paso: 0.01, valor: p, formato: (v) => fijo(v), alMover: (v) => { p = dos(v); pinta(); } });
  const mr = mando(G, { rotulo: "Precio de referencia", letra: "r", min: 0.15, max: 0.45, paso: 0.01, valor: r, formato: (v) => fijo(v), alMover: (v) => { r = dos(v); pinta(); } });
  const pinta = () => {
    const W = s.ancho(), g = q * (p - r), t = Math.max(100, g);
    s.pon(W, 172, barras(W, [[`Guantes: ${num(g, 0)} mil`, g, C.estimacion], ["Jeringas: 20 mil", 20, C.poblacion], ["Tensiómetros: 4 mil", 4, C.poblacion]], t));
    cuenta(c.raiz, `= ${dato(mq, miles(q * 1000))} × (${dato(mp, fijo(p))} − ${dato(mr, fijo(r))}) = <b>${miles(g * 1000)}</b>`);
    nota.textContent = Math.abs(g) < 0.5 ? "Se paga lo mismo que la referencia: no hay gasto de más." : g < 0 ? "Aquí el hospital paga menos que la referencia." : `Seis céntimos parecen poco. En ${miles(q * 1000).replace(/ /g, "\u00a0")} guantes, ${num(100 * (p - r), 0)} céntimos de más son ${num(g, 0)} mil soles.`.replace(/^Seis céntimos parecen poco\. En/, Math.round(100 * (p - r)) === 6 ? "Seis céntimos parecen poco. En" : "En");
  };
  casos([mq, mp, mr], [["Ejemplo", [1000, 0.3, 0.24]], ["Al precio de otros", [1000, 0.24, 0.24]], ["Pocas unidades", [100, 0.3, 0.24]]]);
  c.dibuja(pinta);
};

/** Un mismo pago frente a tres bases. */
export const ahorroCompra: Figura = (c) => {
  let R = 100, P = 80;
  const s = svg(c.raiz, "Precio pagado y tres montos para comparar"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const mr = mando(G, { rotulo: "Monto previsto", letra: "R", min: 70, max: 140, paso: 1, valor: R, alMover: (v) => { R = v; pinta(); } });
  const mp = mando(G, { rotulo: "Precio pagado", letra: "P", min: 60, max: 100, paso: 1, valor: P, alMover: (v) => { P = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), u = (W - 8) / 140;
    s.pon(W, 172, barras(W, [[`Previsto: ${R}. Ahorro: ${pct((R - P) / R, 1)}`, R, C.poblacion], [`Año pasado: 78. Ahorro: ${pct((78 - P) / 78, 1)}`, 78, C.poblacion], [`Vecinas: 75. Ahorro: ${pct((75 - P) / 75, 1)}`, 75, C.poblacion]], 140) + [0, 1, 2].map((i) => lin([4 + P * u, i * 56 + 22], [4 + P * u, i * 56 + 52], C.estimacion, 5)).join(""));
    cuenta(c.raiz, `= (${dato(mr, R)} − ${dato(mp, P)}) / ${R} = <b>${fijo((R - P) / R)}</b>`);
    nota.textContent = `La línea azul es lo pagado, ${P}. ${P < 75 ? "Es menos que las tres bases: el ahorro se sostiene." : R > P ? "Solo hay ahorro frente a las barras que la pasan. Mueve lo previsto y mira cómo cambia sin pagar un sol menos." : "Se pagó igual o más que lo previsto."}`;
  };
  casos([mr, mp], [["Ejemplo", [100, 80]], ["Base inflada", [130, 80]], ["Ahorro de verdad", [100, 70]]]);
  c.dibuja(pinta);
};

/** Lo firmado y lo que creció, para tres empresas. */
export const costoFinal: Figura = (c) => {
  let M = 900, F = 1080;
  const s = svg(c.raiz, "Oferta y costo final de tres empresas"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const mm = mando(G, { rotulo: "Firmado con A, en miles", letra: "M", min: 800, max: 1100, paso: 10, valor: M, alMover: (v) => { M = v; pinta(); } });
  const mf = mando(G, { rotulo: "Costo final de A, en miles", letra: "F", min: 800, max: 1300, paso: 10, valor: F, alMover: (v) => { F = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), u = (W - 8) / 1300, D: [string, number, number][] = [["A", M, F], ["B", 980, 1029], ["C", 1050, 1071]];
    s.pon(W, 172, D.map(([n, a, b], i) => txt(4, i * 56 + 17, `Empresa ${n}: de ${miles(a)} a ${miles(b)}`, { w: 600 }) + rec(4, i * 56 + 25, Math.min(a, b) * u, 24, C.poblacion, filete) + rec(4 + Math.min(a, b) * u, i * 56 + 25, Math.abs(b - a) * u, 24, b >= a ? C.estimacion : "none", b >= a ? filete : `${filete} ${CORTADA}`)).join(""));
    cuenta(c.raiz, `= (${dato(mf, miles(F))} − ${dato(mm, miles(M))}) / ${miles(M)} = <b>${fijo((F - M) / M)}</b>`);
    nota.textContent = `En azul, lo que creció después de firmar. ${F > 1029 && M < 980 ? "A era la más barata y ya no lo es." : F > 1029 ? "A cuesta más que B al terminar." : F === 1029 ? "A y B cuestan lo mismo al terminar." : "A termina siendo la más barata."}`;
  };
  casos([mm, mf], [["Ejemplo", [900, 1080]], ["Sin adicionales", [900, 900]], ["Con 10 %", [900, 990]]]);
  c.dibuja(pinta);
};

/** El presupuesto vigente y lo devengado, con el tiempo que pasó. */
export const avancePresupuesto: Figura = (c) => {
  let D = 24, M = 40, t = 9;
  const s = svg(c.raiz, "Avance del gasto y avance del año"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const md = mando(G, { rotulo: "Devengado, en millones", letra: "D", min: 0, max: 30, paso: 1, valor: D, alMover: (v) => { D = v; pinta(); } });
  const mm = mando(G, { rotulo: "PIM, en millones", letra: "M", min: 30, max: 60, paso: 1, valor: M, alMover: (v) => { M = v; pinta(); } });
  const mt = mando(G, { rotulo: "Meses del año que pasaron", min: 1, max: 12, paso: 1, valor: t, alMover: (v) => { t = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), k = D / M, a = t / 12;
    s.pon(W, 116, barras(W, [[`Gasto: ${pct(k)}`, 1, C.poblacion], [`Año: ${pct(a)}`, 1, C.poblacion]], 1) + rec(4, 25, k * (W - 8), 24, C.estimacion, filete) + rec(4, 81, a * (W - 8), 24, C.muestra, filete));
    cuenta(c.raiz, `= ${dato(md, D)} / ${dato(mm, M)} = <b>${num(k, 2)}</b>`);
    nota.textContent = Math.abs(k - a) < 0.03 ? "El gasto va al ritmo del año." : k < a ? (t === 12 ? `Terminó el año y no se gastó ${pct(1 - k)}.` : `Va atrasado. Para llegar a 100 % faltan ${num((M - D) / (12 - t), 1)} millones por mes, y hasta ahora fueron ${num(D / t, 1)}.`) : "El gasto va adelantado frente al año.";
  };
  casos([md, mm, mt], [["Ejemplo", [24, 40, 9]], ["Al día", [30, 40, 9]], ["Bajó el PIM", [24, 30, 9]]]);
  c.dibuja(pinta);
};

/** Doce meses de gasto, con diciembre aparte. */
export const gastoDiciembre: Figura = (c) => {
  let p = 33;
  const s = svg(c.raiz, "Parte del gasto del año en cada mes"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const ms = mando(G, { rotulo: "Gasto en diciembre", letra: "s", min: 4, max: 60, paso: 1, valor: p, formato: (v) => `${v} %`, alMover: (v) => { p = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), z = (W - 8) / 12, o = (100 - p) / 11, H = 176, u = 160 / 60, v = p / o;
    s.pon(W, 204, [...Array(12)].map((_, i) => { const h = (i === 11 ? p : o) * u; return rec(4 + i * z + 2, H - h, z - 4, h, i === 11 ? C.estimacion : C.poblacion, filete); }).join("") + txt(4, 198, "enero", { t: 14 }) + txt(W - 4, 198, "diciembre", { a: "end", t: 14 }));
    cuenta(c.raiz, `= ${dato(ms, num(p / 100, 2))} / ((1 − ${num(p / 100, 2)}) / 11) = <b>${num(v, 2)}</b>`);
    nota.textContent = `Diciembre lleva ${p} % del gasto y cada uno de los otros meses, ${num(o, 1)} %. ${Math.abs(v - 1) < 0.1 ? "El gasto es parejo." : `Vale ${num(v, 1)} meses comunes.`}`;
  };
  casos([ms], [["Ejemplo", [33]], ["Parejo", [8]], ["Todo al final", [55]]]);
  c.dibuja(pinta);
};

/** Lo que evita una auditoría frente a lo que cuesta. */
export const efectoAuditoria: Figura = (c) => {
  let g = 500, d = 0.08, A = 15;
  const s = svg(c.raiz, "Dinero que deja de perderse y costo de auditar"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const mg = mando(G, { rotulo: "Obra, en miles", letra: "G", min: 50, max: 1000, paso: 50, valor: g, alMover: (v) => { g = v; pinta(); } });
  const md = mando(G, { rotulo: "Deja de perderse", letra: "d", min: 0, max: 0.2, paso: 0.01, valor: d, formato: (v) => `${num(100 * v, 0)} %`, alMover: (v) => { d = dos(v); pinta(); } });
  const ma = mando(G, { rotulo: "Costo de auditar, en miles", letra: "A", min: 5, max: 40, paso: 1, valor: A, alMover: (v) => { A = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), e = g * d, k = e - A;
    s.pon(W, 116, barras(W, [[`Deja de perderse: ${num(e, 1)} mil`, e, C.estimacion], [`Auditar: ${A} mil`, A, C.muestra]], Math.max(80, e)));
    cuenta(c.raiz, `= ${dato(mg, miles(g))} × ${dato(md, num(d, 2))} − ${dato(ma, A)} = <b>${k < 0 ? "−" : ""}${num(Math.abs(k), 1)}</b>`);
    nota.textContent = `${Math.abs(k) < 0.05 ? "Se recupera justo lo que cuesta." : k > 0 ? `Se ganan ${num(k, 1)} mil soles.` : `Auditar cuesta ${num(-k, 1)} mil soles más de lo que evita.`} ${d > 0 ? `Se paga desde obras de ${num(A / d, 0)} mil.` : ""}`.trim();
  };
  casos([mg, md, ma], [["Ejemplo", [500, 0.08, 15]], ["Obra chica", [100, 0.08, 15]], ["Mitad del efecto", [500, 0.04, 15]]]);
  c.dibuja(pinta);
};

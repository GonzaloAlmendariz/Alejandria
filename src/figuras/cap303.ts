import { fijo, num } from "../comun/numeros";
import { C, casos, circ, cuenta, dato, dice, el, filete, lin, mando, quebrada, rec, svg, txt, type Figura, type P2 } from "./kit";

const dos = (v: number) => Math.round(v * 100) / 100;
const uno = (v: number) => Math.round(v * 10) / 10;
const miles = (v: number) => { const t = String(Math.round(Math.abs(v))); return (v < 0 ? "−" : "") + (t.length > 4 ? t.replace(/\B(?=(\d{3})+$)/g, " ") : t); };
/** Barras una debajo de otra, con su rótulo encima. Lo que pasa del tope llena la barra. */
const barras = (W: number, D: [string, number, string][], tope: number) => D.map(([n, v, col], i) => txt(4, i * 56 + 17, n, { w: 600 }) + rec(4, i * 56 + 25, (Math.max(0, Math.min(v, tope)) / tope) * (W - 8), 24, col, filete)).join("");
const ent = (v: number) => Math.round(v);

/** Precio partido en lo que cuesta la unidad y lo que queda. */
export const margenUnidad: Figura = (c) => {
  let p = 50, v = 35;
  const s = svg(c.raiz, "Precio dividido entre costo y margen"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const mp = mando(G, { rotulo: "Precio", letra: "p", min: 20, max: 100, paso: 5, valor: p, alMover: (x) => { p = x; pinta(); } });
  const mv = mando(G, { rotulo: "Costo de una unidad", letra: "v", min: 10, max: 80, paso: 5, valor: v, alMover: (x) => { v = x; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), u = (W - 8) / 100, g = p - v;
    s.pon(W, 150, txt(4, 18, "Precio", { w: 600 }) + rec(4, 26, p * u, 34, C.poblacion, filete) + txt(4, 90, g >= 0 ? "Costo en negro, margen en azul" : "Costo en negro, más largo que el precio", { w: 600 }) + rec(4, 98, v * u, 34, C.muestra, filete) + rec(4 + v * u, 98, Math.max(0, g) * u, 34, C.estimacion, g > 0 ? filete : ""));
    cuenta(c.raiz, `= (${dato(mp, p)} − ${dato(mv, v)}) / ${p} = <b>${num(g / p, 2)}</b>`);
    nota.textContent = g < 0 ? `En cada venta se pierden ${-g} soles.` : g === 0 ? "No queda nada para pagar los gastos fijos." : `Quedan ${g} soles, ${num((100 * g) / p, 0)} % del precio. Sobre el costo serían ${num((100 * g) / v, 0)} %.`;
  };
  casos([mp, mv], [["Camisa", [50, 35]], ["Más cara", [70, 35]], ["Oferta", [35, 35]]]);
  c.dibuja(pinta);
};

/** Un proyecto de 100 mil con la parte común que le toca y la que paga el donante. */
export const costosIndirectos: Figura = (c) => {
  let I = 150, D = 500;
  const s = svg(c.raiz, "Costo directo y gastos comunes de un proyecto de 100 mil soles"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const mi = mando(G, { rotulo: "Gastos comunes, en miles", letra: "I", min: 50, max: 400, paso: 10, valor: I, alMover: (x) => { I = x; pinta(); } });
  const md = mando(G, { rotulo: "Gasto directo, en miles", letra: "D", min: 400, max: 1000, paso: 50, valor: D, alMover: (x) => { D = x; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), u = (W - 8) / 200, t = I / D, falta = ent(100 * t) - 15;
    s.pon(W, 150, txt(4, 18, "Costo completo del proyecto", { w: 600 }) + rec(4, 26, 100 * u, 34, C.muestra, filete) + rec(4 + 100 * u, 26, 100 * t * u, 34, C.estimacion, filete) + txt(4, 90, "Lo que paga un donante con tope de 15 %", { w: 600 }) + rec(4, 98, 100 * u, 34, C.muestra, filete) + rec(4 + 100 * u, 98, 15 * u, 34, C.estimacion, filete));
    cuenta(c.raiz, `= ${dato(mi, I)} / ${dato(md, D)} = <b>${num(t, 2)}</b>`);
    nota.textContent = `En negro, los 100 mil de gasto directo. En azul, lo común: ${ent(100 * t)} mil. ${falta > 0 ? `El donante deja ${falta} mil sin cubrir.` : "El tope del donante alcanza."}`;
  };
  casos([mi, md], [["Ejemplo", [150, 500]], ["Laboratorio", [380, 600]], ["Oficina chica", [50, 500]]]);
  c.dibuja(pinta);
};

/** Lo que deja un cliente frente a lo que cuesta atenderlo. */
export const costoTiempo: Figura = (c) => {
  let g = 36, m = 40;
  const s = svg(c.raiz, "Margen de un cliente y costo de atender sus seis pedidos"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const mg = mando(G, { rotulo: "Costo del equipo, en miles al mes", letra: "G", min: 15, max: 60, paso: 3, valor: g, alMover: (x) => { g = x; pinta(); } });
  const mm = mando(G, { rotulo: "Minutos por pedido", letra: "m", min: 5, max: 60, paso: 5, valor: m, alMover: (x) => { m = x; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), k = (g * 1000 / 30000) * m;
    s.pon(W, 116, barras(W, [["Su compra deja 200 soles", 200, C.estimacion], [`Atender seis pedidos cuesta ${ent(6 * k)}`, 6 * k, C.muestra]], 720));
    cuenta(c.raiz, `= ${dato(mg, miles(g * 1000))} / 30 000 × ${dato(mm, m)} = <b>${fijo(k)}</b>`);
    nota.textContent = 6 * k > 200 ? `Con este cliente se pierden ${ent(6 * k - 200)} soles al mes.` : `Con este cliente quedan ${ent(200 - 6 * k)} soles al mes.`;
  };
  casos([mg, mm], [["Con cambios", [36, 40]], ["Simples", [36, 5]], ["Pedido por internet", [36, 15]]]);
  c.dibuja(pinta);
};

/** Puente entre las ventas de antes y las de ahora. */
export const precioVolumen: Figura = (c) => {
  let b = 900, l = 300, q = 11;
  const s = svg(c.raiz, "Ventas de antes, efecto del volumen, de la mezcla y del precio, y ventas de ahora"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const mb = mando(G, { rotulo: "Básicos vendidos ahora", min: 300, max: 1200, paso: 100, valor: b, alMover: (x) => { b = x; pinta(); } });
  const ml = mando(G, { rotulo: "De lujo vendidos ahora", min: 100, max: 800, paso: 100, valor: l, alMover: (x) => { l = x; pinta(); } });
  const mq = mando(G, { rotulo: "Precio del básico ahora", min: 8, max: 14, paso: 1, valor: q, alMover: (x) => { q = x; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), N = b + l, V = (N - 1000) * 20, M = b * 10 + l * 30 - N * 20, P = b * (q - 10), fin = 20000 + V + M + P, z = (W - 8) / 5, Y = (v: number) => 176 - (v / 42000) * 164;
    const A: [string, number, number, string][] = [["antes", 0, 20000, C.poblacion], ["volumen", 20000, 20000 + V, V < 0 ? C.muestra : C.estimacion], ["mezcla", 20000 + V, 20000 + V + M, M < 0 ? C.muestra : C.estimacion], ["precio", 20000 + V + M, fin, P < 0 ? C.muestra : C.estimacion], ["ahora", 0, fin, C.poblacion]];
    s.pon(W, 206, A.map(([n, d, h, col], i) => rec(4 + i * z + z * 0.12, Y(Math.max(d, h)), z * 0.76, Math.max(1, Math.abs(Y(d) - Y(h))), col, filete) + txt(4 + (i + 0.5) * z, 198, n, { a: "middle", t: 14 })).join("") + lin([4, Y(0)], [W - 4, Y(0)], C.tinta, 1.5));
    const y = (v: number) => (v < 0 ? ` − ${miles(-v)}` : ` + ${miles(v)}`);
    cuenta(c.raiz, `= ${V < 0 ? `0 − ${miles(-V)}` : miles(V)}${y(M)}${y(P)} = <b>${miles(V + M + P)}</b>`);
    const T: [string, number][] = [["la cantidad", V], ["la mezcla", M], ["el precio", P]], [n, v] = T.sort((x, w) => Math.abs(w[1]) - Math.abs(x[1]))[0];
    nota.textContent = V || M || P ? `En azul, lo que suma. En negro, lo que resta. Lo que más pesó fue ${n}: ${v > 0 ? "sumó" : "restó"} ${miles(Math.abs(v))} soles.` : "Nada cambió.";
  };
  casos([mb, ml, mq], [["Ejemplo", [900, 300, 11]], ["Solo precio", [500, 500, 12]], ["Solo cantidad", [700, 700, 10]]]);
  c.dibuja(pinta);
};

/** Ventas y ganancia, hoy y con otras ventas. */
export const palancaOperativa: Figura = (c) => {
  let F = 50, x = -10;
  const s = svg(c.raiz, "Cambio de las ventas y cambio de la ganancia"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const mf = mando(G, { rotulo: "Gastos fijos, en miles", letra: "F", min: 0, max: 55, paso: 5, valor: F, alMover: (v) => { F = v; pinta(); } });
  const mx = mando(G, { rotulo: "Cambio de las ventas", min: -30, max: 30, paso: 5, valor: x, formato: (v) => `${v < 0 ? "−" : v > 0 ? "+" : ""}${Math.abs(v)} %`, alMover: (v) => { x = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), g0 = 60 - F, g = 60 * (1 + x / 100) - F, k = (100 * (g - g0)) / g0, m = W / 2, u = (W / 2 - 8) / 100, b = (y: number, n: string, v: number, col: string) => txt(4, y + 17, n, { w: 600 }) + rec(v < 0 ? m - Math.min(100, -v) * u : m, y + 25, Math.min(100, Math.abs(v)) * u, 26, col, filete);
    const f = (v: number) => `${v < 0 ? "−" : v > 0 ? "+" : ""}${num(Math.abs(v), 0)} %`;
    s.pon(W, 130, b(0, `Ventas: ${f(x)}`, x, C.poblacion) + b(62, `Ganancia: ${f(k)}`, k, C.estimacion) + lin([m, 22], [m, 118], C.tinta, 2));
    cuenta(c.raiz, `= 60 / (60 − ${dato(mf, F)}) = <b>${num(60 / g0, 2)}</b>`);
    nota.textContent = `La ganancia pasa de ${num(g0, 0)} a ${num(g, 1)} mil soles. ${g < 0 ? "Hay pérdida." : F === 0 ? "Sin gastos fijos se mueven igual." : `Cada punto de ventas la mueve ${num(60 / g0, 1)} puntos.`}`;
  };
  casos([mf, mx], [["Con planilla", [50, -10]], ["Por encargo", [20, -10]], ["Buen año", [50, 10]]]);
  c.dibuja(pinta);
};

/** Ganancia acumulada y dinero en caja, mes a mes. */
export const gananciaCaja: Figura = (c) => {
  let k = 2, g = 80;
  const s = svg(c.raiz, "Ganancia acumulada y caja durante doce meses"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const mk = mando(G, { rotulo: "Meses que tardan en pagar", min: 0, max: 4, paso: 1, valor: k, alMover: (v) => { k = v; pinta(); } });
  const mg = mando(G, { rotulo: "Gastos al mes, en miles", min: 60, max: 95, paso: 5, valor: g, alMover: (v) => { g = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), X = (i: number) => 44 + (i / 12) * (W - 54), Y = (v: number) => 118 - v * 0.26, caja = (i: number) => 100 * Math.max(0, i - k) - g * i, I = [...Array(13)].map((_, i) => i), n = Math.max(1, k), peor = Math.min(0, ...I.map(caja)), vuelve = I.find((i) => i >= n && caja(i) >= 0);
    s.pon(W, 250, [400, 200, 0, -200, -400].map((v) => txt(38, Y(v) + 5, v < 0 ? `−${-v}` : v, { a: "end", t: 14 })).join("") + lin([X(0), Y(0)], [W - 6, Y(0)], C.tinta, 1.5) + quebrada(I.map((i): P2 => [X(i), Y((100 - g) * i)]), C.poblacion, 4) + quebrada(I.map((i): P2 => [X(i), Y(caja(i))]), C.estimacion, 4) + circ(X(n), Y(caja(n)), 7, C.estimacion, filete) + [2, 4, 6, 8, 10, 12].map((i) => txt(X(i), 244, i, { a: "middle", t: 14 })).join(""));
    cuenta(c.raiz, `= ${(100 - g) * n} + 0 − ${100 * k} = <b>${miles(caja(n))}</b>`);
    nota.textContent = `Miles de soles en doce meses. En blanco, la ganancia. En azul, la caja. ${k === 0 ? "Si pagan al momento, son lo mismo." : `Hacen falta ${miles(-peor)} mil para empezar. ${vuelve ? `La caja vuelve a cero en el mes ${vuelve}.` : "En un año la caja no vuelve a cero."}`}`;
  };
  casos([mk, mg], [["A dos meses", [2, 80]], ["Al contado", [0, 80]], ["A cuatro meses", [4, 80]]]);
  c.dibuja(pinta);
};

/** Los días del ciclo en una línea de tiempo. */
export const cicloCaja: Figura = (c) => {
  let I = 45, Q = 30, P = 35;
  const s = svg(c.raiz, "Días en el almacén, días hasta cobrar y días hasta pagar"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const mi = mando(G, { rotulo: "En el almacén", letra: "I", min: 0, max: 90, paso: 5, valor: I, alMover: (v) => { I = v; pinta(); } });
  const mq = mando(G, { rotulo: "Hasta cobrar", letra: "C", min: 0, max: 90, paso: 5, valor: Q, alMover: (v) => { Q = v; pinta(); } });
  const mp = mando(G, { rotulo: "Hasta pagar al proveedor", letra: "P", min: 0, max: 90, paso: 5, valor: P, alMover: (v) => { P = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), u = (W - 8) / 180, t = I + Q - P;
    s.pon(W, 180, txt(4, 17, "En el almacén y por cobrar", { w: 600 }) + rec(4, 25, I * u, 26, C.muestra, filete) + rec(4 + I * u, 25, Q * u, 26, C.poblacion, filete) + txt(4, 77, "Lo pone el proveedor", { w: 600 }) + rec(4, 85, P * u, 26, C.poblacion, filete) + txt(4, 137, "Lo pone la empresa", { w: 600 }) + rec(t >= 0 ? 4 + P * u : 4 + (I + Q) * u, 145, Math.abs(t) * u, 26, t >= 0 ? C.estimacion : C.poblacion, filete));
    cuenta(c.raiz, `= ${dato(mi, I)} + ${dato(mq, Q)} − ${dato(mp, P)} = <b>${miles(t)}</b>`);
    nota.textContent = t > 0 ? `Con 10 000 soles de gasto al día, hay ${miles(t * 10000).replace(/ /g, "\u00a0")} inmovilizados.` : t === 0 ? "El proveedor financia todo el ciclo." : `Se cobra ${-t} días antes de pagar. El proveedor pone el dinero.`;
  };
  casos([mi, mq, mp], [["Distribuidora", [45, 30, 35]], ["Supermercado", [30, 0, 60]], ["Cobra antes", [45, 20, 35]]]);
  c.dibuja(pinta);
};

/** El saldo que baja día a día si no entra nada. */
export const diasReserva: Figura = (c) => {
  let S = 45, E = 1.5;
  const s = svg(c.raiz, "Saldo de cada día si no entra dinero"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const ms = mando(G, { rotulo: "Saldo libre, en miles", letra: "R", min: 5, max: 90, paso: 5, valor: S, alMover: (v) => { S = v; pinta(); } });
  const me = mando(G, { rotulo: "Sale al día, en miles", letra: "E", min: 1, max: 5, paso: 0.5, valor: E, formato: (v) => num(v, 1), alMover: (v) => { E = uno(v); pinta(); } });
  const pinta = () => {
    const W = s.ancho(), X = (i: number) => 34 + (i / 90) * (W - 44), Y = (v: number) => 160 - (v / 90) * 148, d = S / E;
    s.pon(W, 200, [0, 45, 90].map((v) => txt(28, Y(v) + 5, v, { a: "end", t: 14 })).join("") + `<polygon points="${X(0)},${Y(0)} ${X(0)},${Y(S)} ${X(Math.min(90, d))},${Y(0)}" fill="${C.estimacion}" ${filete}/>` + lin([X(0), Y(0)], [W - 6, Y(0)], C.tinta, 1.5) + lin([X(27), 12], [X(27), Y(0)], C.tinta, 2, 'stroke-dasharray="6 5"') + [0, 30, 60, 90].map((v) => txt(X(v), 180, v, { a: v === 90 ? "end" : "middle", t: 14 })).join("") + txt((X(0) + W) / 2, 197, "días", { a: "middle", t: 14 }));
    cuenta(c.raiz, `= ${dato(ms, S)} / ${dato(me, num(E, 1))} = <b>${num(d, 1)}</b>`);
    nota.textContent = `El dinero alcanza para ${ent(d) === 1 ? "un día" : `${Math.floor(d + 1e-9)} días`}. La línea cortada marca 27, la mitad de los negocios pequeños de aquel estudio.`;
  };
  casos([ms, me], [["Organización", [45, 1.5]], ["Restaurante", [25, 1.5]], ["Con reserva", [90, 1.5]]]);
  c.dibuja(pinta);
};

/** Del dinero de los dueños a la ganancia, en cuatro barras. */
export const desarmarRentabilidad: Figura = (c) => {
  let m = 0.02, r = 4, d = 2.5;
  const s = svg(c.raiz, "Dinero de los dueños, lo que tiene la empresa, ventas y ganancia"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const mm = mando(G, { rotulo: "Margen", letra: "m", min: 0.01, max: 0.3, paso: 0.01, valor: m, formato: (v) => `${num(100 * v, 0)} %`, alMover: (v) => { m = dos(v); pinta(); } });
  const mr = mando(G, { rotulo: "Rotación", letra: "r", min: 0.5, max: 5, paso: 0.5, valor: r, formato: (v) => num(v, 1), alMover: (v) => { r = uno(v); pinta(); } });
  const md = mando(G, { rotulo: "Deuda", letra: "d", min: 1, max: 5, paso: 0.5, valor: d, formato: (v) => num(v, 1), alMover: (v) => { d = uno(v); pinta(); } });
  const pinta = () => {
    const W = s.ancho(), a = 100 * d, v = a * r, g = v * m;
    s.pon(W, 228, barras(W, [["Ponen los dueños: 100 soles", 100, C.poblacion], [`Tiene la empresa: ${miles(a)}`, a, C.poblacion], [`Vende al año: ${miles(v)}`, v, C.muestra], [`Gana: ${miles(g)}`, g, C.estimacion]], Math.max(a, v, g)));
    cuenta(c.raiz, `= ${dato(mm, num(m, 2))} × ${dato(mr, num(r, 1))} × ${dato(md, num(d, 1))} = <b>${num(m * r * d, 2)}</b>`);
    nota.textContent = `Por cada 100 soles de los dueños se ganan ${miles(g)} al año. ${d >= 4 ? "Casi todo lo que tiene la empresa es prestado." : d === 1 ? "No debe nada." : ""}`;
  };
  casos([mm, mr, md], [["Supermercado", [0.02, 4, 2.5]], ["Joyería", [0.2, 0.5, 2]], ["Muy endeudada", [0.04, 1, 5]]]);
  c.dibuja(pinta);
};

/** Dos bloques: lo propio y lo prestado. El área sobre la base es la tasa. */
export const costoCapital: Figura = (c) => {
  let w = 0.5, e = 10.8, d = 9;
  const s = svg(c.raiz, "Costo de la parte propia y de la parte prestada, y su promedio"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const mw = mando(G, { rotulo: "Parte de los dueños", letra: "w", min: 0, max: 1, paso: 0.1, valor: w, formato: (v) => `${num(100 * v, 0)} %`, alMover: (v) => { w = uno(v); pinta(); } });
  const me = mando(G, { rotulo: "Esperan los dueños", letra: "e", min: 6, max: 20, paso: 0.2, valor: e, formato: (v) => `${num(v, 1)} %`, alMover: (v) => { e = uno(v); pinta(); } });
  const md = mando(G, { rotulo: "Cobra el banco", letra: "d", min: 4, max: 20, paso: 0.5, valor: d, formato: (v) => `${num(v, 1)} %`, alMover: (v) => { d = uno(v); pinta(); } });
  const pinta = () => {
    const W = s.ancho(), k = d * (1 - 0.295), t = w * e + (1 - w) * k, a = 34, L = W - 44, Y = (v: number) => 164 - (v / 20) * 152, m = a + w * L;
    s.pon(W, 192, rec(a, Y(e), w * L, Y(0) - Y(e), C.muestra, w ? filete : "") + rec(m, Y(k), (1 - w) * L, Y(0) - Y(k), C.poblacion, w < 1 ? filete : "") + lin([a, Y(t)], [a + L, Y(t)], C.poblacion, 8) + lin([a, Y(t)], [a + L, Y(t)], C.estimacion, 4) + [0, 10, 20].map((v) => txt(28, Y(v) + 5, v, { a: "end", t: 14 })).join("") + (w >= 0.3 ? txt(a + (w * L) / 2, 184, "dueños", { a: "middle", t: 14 }) : "") + (w <= 0.7 ? txt(m + ((1 - w) * L) / 2, 184, "banco", { a: "middle", t: 14 }) : ""));
    cuenta(c.raiz, `= ${dato(mw, num(w, 1))} × ${dato(me, num(e, 1))} + (1 − ${num(w, 1)}) × ${dato(md, num(d, 1))} × (1 − 0.295) = <b>${num(t, 2)}</b>`);
    nota.textContent = `La línea azul es la tasa: ${num(t, 1)} %. El banco queda en ${num(k, 1)} % después del impuesto.`;
  };
  casos([mw, me, md], [["Ejemplo", [0.5, 10.8, 9]], ["Sin deuda", [1, 10.8, 9]], ["Más deuda, más riesgo", [0.2, 18, 13]]]);
  c.dibuja(pinta);
};

/** Costo en cada duplicación de lo producido. */
export const curvaExperiencia: Figura = (c) => {
  let b = 0.1, k = 3;
  const s = svg(c.raiz, "Costo de cada visita según el total de visitas hechas"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const mb = mando(G, { rotulo: "Baja por duplicación", letra: "b", min: 0, max: 0.4, paso: 0.05, valor: b, formato: (v) => `${num(100 * v, 0)} %`, alMover: (v) => { b = dos(v); pinta(); } });
  const mk = mando(G, { rotulo: "Duplicaciones", min: 0, max: 6, paso: 1, valor: k, alMover: (v) => { k = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), z = (W - 44) / 7, Y = (v: number) => 160 - v * 1.4, r = 100 * (1 - b) ** k;
    s.pon(W, 200, [0, 50, 100].map((v) => txt(34, Y(v) + 5, v, { a: "end", t: 14 })).join("") + [...Array(7)].map((_, i) => { const v = 100 * (1 - b) ** i; return rec(40 + i * z + z * 0.12, Y(v), z * 0.76, 160 - Y(v), i === k ? C.estimacion : C.poblacion, filete) + txt(40 + (i + 0.5) * z, 180, 2 ** i, { a: "middle", t: 14 }); }).join("") + txt(40 + 3.5 * z, 197, "miles de visitas hechas", { a: "middle", t: 14 }));
    cuenta(c.raiz, `= 100 × (1 − ${dato(mb, num(b, 2))})<sup>${dato(mk, k)}</sup> = <b>${fijo(r)}</b>`);
    nota.textContent = `Con ${miles(1000 * 2 ** k)} visitas hechas, cada una cuesta ${num(r, 0)} soles. ${k ? `La última baja fue de ${num(100 * (1 - b) ** (k - 1) - r, 0)} soles y costó ${miles(1000 * 2 ** (k - 1))} visitas.` : "Es el costo de hoy."}`;
  };
  casos([mb, mk], [["Encuesta", [0.1, 3]], ["Paneles solares", [0.2, 6]], ["Sin aprendizaje", [0, 3]]]);
  c.dibuja(pinta);
};

/** Existencias que bajan durante la espera, con uso normal y con uso alto. */
export const nivelReposicion: Figura = (c) => {
  let L = 9, z = 1.65, d = 8;
  const s = svg(c.raiz, "Dosis que quedan mientras llega el pedido"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const ml = mando(G, { rotulo: "Días que tarda el pedido", letra: "L", min: 1, max: 16, paso: 1, valor: L, alMover: (v) => { L = v; pinta(); } });
  const mz = mando(G, { rotulo: "Seguridad", letra: "z", min: 0, max: 2.35, paso: 0.05, valor: z, formato: (v) => num(v, 2), alMover: (v) => { z = dos(v); pinta(); } });
  const md = mando(G, { rotulo: "Desviación de un día", letra: "s", min: 0, max: 20, paso: 1, valor: d, alMover: (v) => { d = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), R = z * d * Math.sqrt(L), r = 20 * L + R, X = (i: number) => 40 + (i / 17) * (W - 50), Y = (v: number) => 164 - (v / 520) * 152, I = [...Array(41)].map((_, i) => (i / 40) * L);
    s.pon(W, 206, [0, 250, 500].map((v) => txt(34, Y(v) + 5, v, { a: "end", t: 14 })).join("") + rec(X(0), Y(R), X(L) - X(0), Y(0) - Y(R), C.poblacion, R > 1 ? filete : "") + lin([X(0), Y(0)], [W - 6, Y(0)], C.tinta, 1.5) + lin([X(L), 12], [X(L), Y(0)], C.tinta, 2, 'stroke-dasharray="6 5"') + quebrada(I.map((i): P2 => [X(i), Y(r - 20 * i)]), C.muestra, 4) + quebrada(I.map((i): P2 => [X(i), Y(Math.max(0, r - 20 * i - 1.65 * d * Math.sqrt(i)))]), C.estimacion, 4) + [0, 5, 10, 15].map((v) => txt(X(v), 184, v, { a: "middle", t: 14 })).join("") + txt((X(0) + W) / 2, 202, "días desde que se pide", { a: "middle", t: 14 }));
    cuenta(c.raiz, `= 20 × ${dato(ml, L)} + ${dato(mz, num(z, 2))} × ${dato(md, d)} × √(${L}) = <b>${num(r, 1)}</b>`);
    nota.textContent = `Se pide con ${ent(r)} dosis. En negro, con el uso de siempre. En azul, con un uso alto, de los que pasan una vez en veinte: ${d === 0 ? "es el mismo, porque no varía." : z < 1.64 ? "se acaban antes de que llegue el pedido." : "alcanza."}`;
  };
  casos([ml, mz, md], [["Ejemplo", [9, 1.65, 8]], ["Sin reserva", [9, 0, 8]], ["Proveedor lento", [16, 1.65, 8]]]);
  c.dibuja(pinta);
};

import { fijo, num, Phi } from "../comun/numeros";
import { C, casos, circ, cuenta, dato, dice, el, filete, lin, mando, pol, quebrada, rec, svg, txt, type Figura, type P2 } from "./kit";

const pc = (v: number) => `${Math.round(v * 100)} %`;
const dos = (v: number) => Math.round(v * 100) / 100;
const uno = (v: number) => Math.round(v * 10) / 10;
const miles = (v: number) => { const t = String(Math.round(Math.abs(v))); return (v < 0 ? "−" : "") + (t.length > 4 ? t.replace(/\B(?=(\d{3})+$)/g, " ") : t); };
/** Barras una debajo de otra, con su rótulo encima. Lo que pasa del tope llena la barra. */
const barras = (W: number, D: [string, number, string][], tope: number) => D.map(([n, v, col], i) => txt(4, i * 56 + 17, n, { w: 600 }) + rec(4, i * 56 + 25, (Math.max(0, Math.min(v, tope)) / tope) * (W - 8), 24, col, filete)).join("");

/** Lo que deja un cliente cada año: los que siguen, en dinero de hoy. */
export const valorCliente: Figura = (c) => {
  let m = 200, r = 0.8;
  const s = svg(c.raiz, "Lo que deja un cliente cada año, en dinero de hoy"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const mm = mando(G, { rotulo: "Ganancia al año, en soles", letra: "m", min: 50, max: 300, paso: 10, valor: m, alMover: (v) => { m = v; pinta(); } });
  const mr = mando(G, { rotulo: "Sigue otro año", letra: "r", min: 0, max: 0.95, paso: 0.05, valor: r, formato: pc, alMover: (v) => { r = dos(v); pinta(); } });
  const pinta = () => {
    const W = s.ancho(), z = (W - 8) / 15, V = (m * 1.08) / (1.08 - r), h = (v: number) => (v / 300) * 140;
    s.pon(W, 176, [...Array(15)].map((_, i) => rec(4 + i * z + z * 0.1, 150 - h(m * (r / 1.08) ** i), z * 0.8, h(m * (r / 1.08) ** i), i ? C.estimacion : C.muestra, m * (r / 1.08) ** i > 0.5 ? filete : "")).join("") + lin([4, 150], [W - 4, 150], C.tinta, 1.5) + [1, 5, 10, 15].map((v) => txt(4 + (v - 0.5) * z, 170, v, { a: "middle", t: 14 })).join(""));
    cuenta(c.raiz, `= ${dato(mm, m)} × 1.08 / (1.08 − ${dato(mr, fijo(r))}) = <b>${miles(V)}</b>`);
    nota.textContent = `En negro, el primer año. En azul, los siguientes, con cada vez menos clientes. ${r === 0 ? "Nadie vuelve: el cliente vale una sola compra." : `Suma ${num(V / m, 1)} veces la ganancia del primer año.`}`;
  };
  casos([mm, mr], [["Gimnasio", [200, 0.8]], ["Renueva el 90 %", [200, 0.9]], ["Compra una vez", [200, 0]]]);
  c.dibuja(pinta);
};

/** Cuántos llegan a cada paso. */
export const embudoVentas: Figura = (c) => {
  let a = 0.3, k = 0.5;
  const s = svg(c.raiz, "Personas que llegan a cada paso de la compra"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const ma = mando(G, { rotulo: "Elige un producto", letra: "a", min: 0.1, max: 0.9, paso: 0.01, valor: a, formato: pc, alMover: (v) => { a = dos(v); pinta(); } });
  const mk = mando(G, { rotulo: "Paga", letra: "c", min: 0.1, max: 1, paso: 0.01, valor: k, formato: pc, alMover: (v) => { k = dos(v); pinta(); } });
  const pinta = () => {
    const W = s.ancho(), x = Math.round(10000 * a), y = Math.round(10000 * a * 0.4), v = Math.round(10000 * a * 0.4 * k);
    s.pon(W, 224, barras(W, [["Entran: 10 000", 10000, C.poblacion], [`Eligen: ${miles(x)}`, x, C.claro], [`Van a pagar: ${miles(y)}`, y, C.muestra], [`Pagan: ${miles(v)}`, v, C.estimacion]], 10000));
    cuenta(c.raiz, `= 10 000 × ${dato(ma, fijo(a))} × 0.40 × ${dato(mk, fijo(k))} = <b>${miles(v)}</b>`);
    nota.textContent = k === 1 ? "Todos los que van a pagar pagan. Ya no hay nada que ganar en ese paso." : `De cada 100 que entran compran ${num(v / 100, 1)}. Se van ${miles(y - v)} cuando ya iban a pagar.`;
  };
  casos([ma, mk], [["Hoy", [0.3, 0.5]], ["Mejora el primer paso", [0.36, 0.5]], ["Mejora el pago", [0.3, 0.6]]]);
  c.dibuja(pinta);
};

/** Boletas con los dos productos, frente a las que daría la casualidad. */
export const canastaCompra: Figura = (c) => {
  let x = 0.15, b = 0.2;
  const s = svg(c.raiz, "Compras con los dos productos, observadas y esperadas"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const mx = mando(G, { rotulo: "Lleva los dos", min: 0, max: 0.2, paso: 0.01, valor: x, formato: pc, alMover: (v) => { x = dos(v); pinta(); } });
  const mb = mando(G, { rotulo: "Lleva mantequilla", min: 0.2, max: 0.6, paso: 0.01, valor: b, formato: pc, alMover: (v) => { b = dos(v); pinta(); } });
  const pinta = () => {
    const W = s.ancho(), e = 0.6 * b, l = x / e;
    s.pon(W, 112, barras(W, [[`Lleva los dos: ${pc(x)}`, x, C.muestra], [`Por casualidad: ${num(e * 100, 1)} %`, e, C.poblacion]], 0.36));
    cuenta(c.raiz, `= ${dato(mx, fijo(x))} / (0.60 × ${dato(mb, fijo(b))}) = <b>${fijo(l)}</b>`);
    nota.textContent = `El 60 % lleva pan. ${x === 0 ? "Nadie lleva los dos: uno reemplaza al otro." : Math.abs(l - 1) < 0.03 ? "Salen juntos lo mismo que por casualidad. No hay relación." : l > 1 ? `Salen juntos ${pc(l - 1)} más que por casualidad.` : `Salen juntos ${pc(1 - l)} menos que por casualidad, aunque ${pc(x / b)} de quienes llevan mantequilla lleve pan.`}`;
  };
  casos([mx, mb], [["Se buscan", [0.15, 0.2]], ["Sin relación", [0.12, 0.2]], ["Engaña", [0.2, 0.4]]]);
  c.dibuja(pinta);
};

/** Lo que da una moneda y dónde quedó este reparto. */
export const gruposDesiguales: Figura = (c) => {
  let d = 600, T = 20000;
  const s = svg(c.raiz, "Diferencias que da el azar y la que salió"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const md = mando(G, { rotulo: "Personas de más en un grupo", min: 0, max: 1000, paso: 20, valor: d, alMover: (v) => { d = v; pinta(); } });
  const mT = mando(G, { rotulo: "Personas en total", min: 5000, max: 100000, paso: 1000, valor: T, formato: miles, alMover: (v) => { T = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), z = d / Math.sqrt(T), X = (v: number) => W / 2 + (v / 7) * (W / 2 - 14), Y = (v: number) => 140 - 126 * Math.exp((-v * v) / 2), P: P2[] = [...Array(57)].map((_, i) => [X(-7 + i / 4), Y(-7 + i / 4)]), t = Math.min(z, 7);
    s.pon(W, 184, pol([...P, [X(7), 140], [X(-7), 140]], C.poblacion, filete) + [-3.5, 3.5].map((v) => lin([X(v), 60], [X(v), 146], C.tinta, 2, 'stroke-dasharray="6 5"')).join("") + lin([X(t), 40], [X(t), 140], C.estimacion, 5) + circ(X(t), 40, 7, C.estimacion, filete) + [-3.5, 0, 3.5].map((v) => txt(X(v), 164, num(v, 1).replace("-", "−"), { a: "middle", t: 14 })).join("") + txt(W / 2, 181, "desviaciones", { a: "middle", t: 14 }));
    cuenta(c.raiz, `= ${dato(md, d)} / √(${dato(mT, miles(T))}) = <b>${fijo(z)}</b>`);
    nota.textContent = `En blanco, lo que da el azar. ${z > 3.5 ? `Este reparto queda fuera${z > 7 ? ", más allá del dibujo" : ""}: algo falló.` : z > 2 ? "Es raro, pero todavía puede ser azar." : "Este reparto es normal."}`;
  };
  casos([md, mT], [["10 300 y 9700", [600, 20000]], ["10 100 y 9900", [200, 20000]], ["Misma diferencia, más gente", [600, 100000]]]);
  c.dibuja(pinta);
};

/** Ventas que ya estaban y ventas que trajo el anuncio. */
export const publicidadVentas: Figura = (c) => {
  let a = 520, g = 0.3;
  const s = svg(c.raiz, "Ventas con anuncio, separadas en las que habría igual y las nuevas"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const ma = mando(G, { rotulo: "Ventas con anuncio, en miles", letra: "V_1", min: 500, max: 600, paso: 5, valor: a, alMover: (v) => { a = v; pinta(); } });
  const mg = mando(G, { rotulo: "Margen", letra: "g", min: 0.1, max: 0.6, paso: 0.05, valor: g, formato: pc, alMover: (v) => { g = dos(v); pinta(); } });
  const pinta = () => {
    const W = s.ancho(), u = (W - 8) / 600, r = ((a - 500) * g) / 10, k = (W - 8) / 60;
    s.pon(W, 168, txt(4, 17, `Ventas con anuncio: ${a} mil`, { w: 600 }) + rec(4, 25, 500 * u, 24, C.muestra, filete) + rec(4 + 500 * u, 25, (a - 500) * u, 24, C.estimacion, a > 500 ? filete : "")
      + txt(4, 73, `Ganancia de las nuevas: ${num(uno((a - 500) * g), 1)} mil`, { w: 600 }) + rec(4, 81, (a - 500) * g * k, 24, C.estimacion, filete) + txt(4, 129, "Gasto en el anuncio: 10 mil", { w: 600 }) + rec(4, 137, 10 * k, 24, C.poblacion, filete));
    cuenta(c.raiz, `= (${dato(ma, `${a} 000`)} − 500 000) × ${dato(mg, fijo(g))} / 10 000 = <b>${fijo(r)}</b>`);
    nota.textContent = a === 500 ? "Se vende lo mismo sin anuncio. Todo lo gastado se pierde." : `En negro, lo que se vendería igual. Por cada sol vuelven ${fijo(r)}: ${Math.abs(r - 1) < 1e-9 ? "queda a mano." : r > 1 ? "se paga." : "no se paga."}`;
  };
  casos([ma, mg], [["Ejemplo", [520, 0.3]], ["Trae más ventas", [560, 0.3]], ["No trae nada", [500, 0.3]]]);
  c.dibuja(pinta);
};

/** Los dos canales se cruzan: el cruce se parte a medias. */
export const repartoCanales: Figura = (c) => {
  let a = 40, t = 80;
  const s = svg(c.raiz, "Ventas de cada canal y lo que le toca del total"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const ma = mando(G, { rotulo: "La radio sola", letra: "v_1", min: 0, max: 60, paso: 5, valor: a, alMover: (v) => { a = v; pinta(); } });
  const mt = mando(G, { rotulo: "Las dos juntas", min: 60, max: 160, paso: 5, valor: t, alMover: (v) => { t = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), u = (W - 8) / 160, r = (a + t - 60) / 2;
    s.pon(W, 168, txt(4, 17, `Radio sola: ${a}`, { w: 600 }) + rec(4, 25, a * u, 24, C.muestra, filete) + txt(4, 73, "Redes solas: 60", { w: 600 }) + rec(4, 81, 60 * u, 24, C.poblacion, filete) + txt(4, 129, `Juntas: ${t}`, { w: 600 }) + rec(4, 137, r * u, 24, C.estimacion, filete) + rec(4 + r * u, 137, (t - r) * u, 24, C.poblacion, filete));
    cuenta(c.raiz, `= (${dato(ma, a)} + (${dato(mt, t)} − 60)) / 2 = <b>${num(r, 1)}</b>`);
    nota.textContent = `En azul, la parte de la radio: ${num(r, 1)} de ${t}. ${t < a + 60 ? `Hay ${a + 60 - t} ventas que cualquiera de las dos lograría.` : t === a + 60 ? "No se cruzan: a cada una le toca lo suyo." : `Juntas logran ${t - a - 60} más que por separado.`} Sin radio se perderían ${t - 60}.`;
  };
  casos([ma, mt], [["Se cruzan", [40, 80]], ["No se cruzan", [40, 100]], ["Se ayudan", [40, 140]]]);
  c.dibuja(pinta);
};

/** Lo que entra por lo nuevo y lo que sale por lo viejo. */
export const canibalizacion: Figura = (c) => {
  let q = 500, a = 6;
  const s = svg(c.raiz, "Ganancia del producto nuevo y ganancia perdida en el de siempre"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const mq = mando(G, { rotulo: "Bolsas de siempre perdidas", letra: "q", min: 0, max: 1000, paso: 50, valor: q, alMover: (v) => { q = v; pinta(); } });
  const ma = mando(G, { rotulo: "Deja la nueva, en soles", letra: "a", min: 2, max: 10, paso: 1, valor: a, alMover: (v) => { a = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), r = 1000 * a - q * 10;
    s.pon(W, 168, barras(W, [[`Deja lo nuevo: ${miles(1000 * a)}`, 1000 * a, C.estimacion], [`Se pierde en lo de siempre: ${miles(q * 10)}`, q * 10, C.poblacion], [r < 0 ? `Falta: ${miles(-r)}` : `Queda: ${miles(r)}`, Math.abs(r), r < 0 ? C.poblacion : C.muestra]], 10000));
    cuenta(c.raiz, `= 1000 × ${dato(ma, a)} − ${dato(mq, q)} × 10 = <b>${miles(r)}</b>`);
    nota.textContent = `Se venden 1000 bolsas nuevas, y ${q === 0 ? "ninguna le quita clientes a la de siempre." : `${pc(q / 1000)} sale de la de siempre.`} Se empieza a perder si pasa de ${a * 10} %.`;
  };
  casos([mq, ma], [["Ejemplo", [500, 6]], ["Clientes nuevos", [0, 6]], ["Casi todo desplazado", [900, 6]]]);
  c.dibuja(pinta);
};

/** La ganancia como área: antes y después de rebajar. */
export const descuentoVolumen: Figura = (c) => {
  let g = 30, d = 10;
  const s = svg(c.raiz, "Ganancia antes y después del descuento, como dos áreas iguales"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const mg = mando(G, { rotulo: "Margen, en %", letra: "g", min: 20, max: 60, paso: 1, valor: g, alMover: (v) => { g = v; pinta(); } });
  const md = mando(G, { rotulo: "Descuento, en %", letra: "d", min: 0, max: 15, paso: 1, valor: d, alMover: (v) => { d = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), u = (W - 8) / 400, h = (v: number) => (v / 60) * 74, x = d / (g - d), q = Math.min(400, 100 * (1 + x));
    s.pon(W, 204, txt(4, 17, W < 380 ? `Antes: 100 ventas, ${g} soles cada una` : `Antes: 100 ventas que dejan ${g} soles`, { w: 600 }) + rec(4, 25, 100 * u, h(g), C.muestra, filete) + txt(4, 121, W < 380 ? `Después: ${num(100 * (1 + x), 0)} ventas, ${g - d} cada una` : `Después: ${num(100 * (1 + x), 0)} ventas que dejan ${g - d} soles`, { w: 600 }) + rec(4, 129, q * u, h(g - d), C.estimacion, filete));
    cuenta(c.raiz, `= ${dato(md, d)} / (${dato(mg, g)} − ${d}) = <b>${fijo(x)}</b>`);
    nota.textContent = d === 0 ? "Sin descuento no hace falta vender más." : `Las dos áreas valen lo mismo. Hay que vender ${num(100 * x, 0)} % más solo para quedar igual.`;
  };
  casos([mg, md], [["Ejemplo", [30, 10]], ["Margen chico", [20, 15]], ["Margen grande", [60, 10]]]);
  c.dibuja(pinta);
};

/** Tiendas de siempre y tiendas nuevas, apiladas. */
export const localesComparables: Figura = (c) => {
  let b = 10.2, n = 2.4;
  const s = svg(c.raiz, "Ventas del año pasado y de este año, con las tiendas nuevas aparte"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const mb = mando(G, { rotulo: "Las de siempre, este año", letra: "B", min: 8, max: 12, paso: 0.1, valor: b, formato: (v) => num(v, 1), alMover: (v) => { b = uno(v); pinta(); } });
  const mn = mando(G, { rotulo: "Las nuevas", min: 0, max: 5, paso: 0.1, valor: n, formato: (v) => num(v, 1), alMover: (v) => { n = uno(v); pinta(); } });
  const pinta = () => {
    const W = s.ancho(), u = (W - 8) / 17, x = uno((b / 10 - 1) * 100), t = uno(((b + n) / 10 - 1) * 100);
    s.pon(W, 112, txt(4, 17, "Año pasado: 10 millones", { w: 600 }) + rec(4, 25, 10 * u, 24, C.muestra, filete) + txt(4, 73, `Este año: ${num(b, 1)} y ${num(n, 1)} de las nuevas`, { w: 600 }) + rec(4, 81, b * u, 24, C.estimacion, filete) + rec(4 + b * u, 81, n * u, 24, C.poblacion, n ? filete : ""));
    cuenta(c.raiz, `= ${dato(mb, num(b, 1))} / 10 − 1 = <b>${fijo(b / 10 - 1)}</b>`);
    nota.textContent = `La cadena ${t >= 0 ? "crece" : "baja"} ${num(Math.abs(t), 1)} %. Las tiendas de siempre ${x >= 0 ? "crecen" : "bajan"} ${num(Math.abs(x), 1)} %. ${n === 0 ? "Sin tiendas nuevas es lo mismo." : x < 0 && t > 0 ? "El total esconde que las de antes venden menos." : ""}`;
  };
  casos([mb, mn], [["Ejemplo", [10.2, 2.4]], ["Bajan las de siempre", [9.2, 3.5]], ["Crece de verdad", [11.5, 0.5]]]);
  c.dibuja(pinta);
};

/** Dos costos que se cruzan y su suma. */
export const pedidoOptimo: Figura = (c) => {
  let D = 1200, K = 50;
  const s = svg(c.raiz, "Costo de pedir, costo de guardar y su suma, según el tamaño del pedido"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const mD = mando(G, { rotulo: "Sacos al año", letra: "D", min: 300, max: 4800, paso: 100, valor: D, alMover: (v) => { D = v; pinta(); } });
  const mK = mando(G, { rotulo: "Cada pedido, en soles", letra: "K", min: 10, max: 100, paso: 5, valor: K, alMover: (v) => { K = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), X = (v: number) => 14 + (v / 650) * (W - 24), T = 2000, Y = (v: number) => 172 - (Math.min(v, T) / T) * 160, q = Math.sqrt((2 * D * K) / 3), pide = (x: number) => (D * K) / x, guarda = (x: number) => 1.5 * x;
    const Q = [...Array(129)].map((_, i) => 10 + i * 5), linea = (f: (x: number) => number, col: string, w: number) => quebrada(Q.filter((x) => f(x) <= T).map((x): P2 => [X(x), Y(f(x))]), col, w);
    s.pon(W, 214, linea(pide, C.tinta, 2.5) + linea(guarda, C.poblacion, 4) + linea((x) => pide(x) + guarda(x), C.estimacion, 4) + lin([X(0), 8], [X(0), 172], C.tinta, 1.5) + lin([X(0), 172], [W - 8, 172], C.tinta, 1.5) + lin([X(q), Y(pide(q) + guarda(q))], [X(q), 172], C.tinta, 1.5, 'stroke-dasharray="6 5"') + circ(X(q), Y(pide(q) + guarda(q)), 8, C.estimacion, filete) + [0, 200, 400, 600].map((v) => txt(X(v), 191, v, { a: "middle", t: 14 })).join("") + txt(W / 2, 210, "sacos por pedido", { a: "middle", t: 14 }));
    cuenta(c.raiz, `= √(2 × ${dato(mD, D)} × ${dato(mK, K)} / 3) = <b>${miles(q)}</b>`);
    nota.textContent = `En negro, pedir. En blanco, guardar. En azul, la suma. Es menor con pedidos de ${miles(q)}, y cuesta ${miles(pide(q) + guarda(q))} soles al año.`;
  };
  casos([mD, mK], [["Comedor", [1200, 50]], ["Cuatro veces más uso", [4800, 50]], ["Pedir es barato", [1200, 10]]]);
  c.dibuja(pinta);
};

/** La curva de lo que se podría vender y hasta dónde conviene preparar. */
export const cuantoPedir: Figura = (c) => {
  let f = 12, b = 6;
  const s = svg(c.raiz, "Ventas posibles y cantidad que conviene preparar"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const mf = mando(G, { rotulo: "Cuesta que falte uno, en soles", letra: "f", min: 1, max: 30, paso: 1, valor: f, alMover: (v) => { f = v; pinta(); } });
  const mb = mando(G, { rotulo: "Cuesta que sobre uno, en soles", letra: "s", min: 1, max: 30, paso: 1, valor: b, alMover: (v) => { b = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), p = f / (f + b); let lo = -4, hi = 4; for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; if (Phi(m) < p) lo = m; else hi = m; }
    const z = (lo + hi) / 2, X = (v: number) => W / 2 + (v / 3.2) * (W / 2 - 10), Y = (v: number) => 140 - 122 * Math.exp((-v * v) / 2), arco = (a: number, k: number): P2[] => [...Array(41)].map((_, i) => { const v = a + ((k - a) * i) / 40; return [X(v), Y(v)] as P2; });
    s.pon(W, 184, pol([...arco(-3.2, 3.2), [X(3.2), 140], [X(-3.2), 140]], C.poblacion, filete) + pol([...arco(-3.2, z), [X(z), 140], [X(-3.2), 140]], C.estimacion, filete) + lin([X(0), 10], [X(0), 146], C.tinta, 2, 'stroke-dasharray="6 5"') + [-2, 0, 2].map((v) => txt(X(v), 163, 500 + v * 100, { a: "middle", t: 14 })).join("") + txt(W / 2, 181, "panetones que se podrían vender", { a: "middle", t: 14 }));
    cuenta(c.raiz, `= ${dato(mf, f)} / (${f} + ${dato(mb, b)}) = <b>${fijo(p)}</b>`);
    nota.textContent = `Conviene preparar ${Math.round(500 + 100 * z)}. En azul, las veces que alcanza: ${pc(p)}. ${f === b ? "Faltar y sobrar cuestan igual, y sale el promedio." : f > b ? "Es más que el promedio, porque que falte cuesta más." : "Es menos que el promedio, porque que sobre cuesta más."}`;
  };
  casos([mf, mb], [["Panetones", [12, 6]], ["Cuestan igual", [6, 6]], ["Sobrar es caro", [3, 15]]]);
  c.dibuja(pinta);
};

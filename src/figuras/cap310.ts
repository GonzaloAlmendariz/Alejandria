import { fijo, num } from "../comun/numeros";
import { C, casos, cuenta, dato, dice, el, filete, lin, mando, quebrada, rec, svg, txt, type Figura } from "./kit";

const redondo = (v: number, k = 2) => Math.round(v * 10 ** k) / 10 ** k;
const miles = (v: number) => { const t = String(Math.round(Math.abs(v))); return (v < 0 ? "−" : "") + (t.length > 4 ? t.replace(/\B(?=(\d{3})+$)/g, " ") : t); };
const juntos = (v: number) => miles(v).replace(/ /g, "\u00a0");
/** Barras una debajo de otra, con su rótulo encima. */
const barras = (W: number, D: [string, number, string][], tope: number) => D.map(([n, v, col], i) => txt(4, i * 56 + 17, n, { w: 600 }) + rec(4, i * 56 + 25, (Math.max(0, Math.min(v, tope)) / tope) * (W - 8), 24, col, filete)).join("");

/** Peso en la región contra peso en el país. */
export const especializacionRegion: Figura = (c) => {
  let x = 30, X = 10;
  const s = svg(c.raiz, "Peso de un sector en la región y en el país"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const mx = mando(G, { rotulo: "En el sector, de 200 mil", letra: "x", min: 0, max: 100, paso: 2, valor: x, alMover: (v) => { x = v; pinta(); } });
  const mX = mando(G, { rotulo: "Peso en el país, en %", letra: "X", min: 1, max: 40, paso: 1, valor: X, alMover: (v) => { X = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), a = x / 2, q = a / X, de = x - 2 * X;
    s.pon(W, 116, barras(W, [[`En la región: ${num(a, 0)} %`, a, C.estimacion], [`En el país: ${X} %`, X, C.muestra]], 50));
    cuenta(c.raiz, `= (${dato(mx, x)} / 200) / (${dato(mX, X)} / 100) = <b>${num(q, 2)}</b>`);
    nota.textContent = de === 0 ? "Pesa lo mismo que en el país: no distingue a la región." : `La región tiene ${Math.abs(de)} mil trabajadores ${de > 0 ? "más" : "menos"} de los que tendría con el peso del país.`;
  };
  casos([mx, mX], [["Pesca en la costa", [30, 10]], ["Comercio, como todos", [40, 20]], ["Casi no existe", [2, 10]]]);
  c.dibuja(pinta);
};

/** Tres partes del cambio del empleo, desde el cero. */
export const cambioParticipacion: Figura = (c) => {
  let g = 5, a = 2, r = 8;
  const s = svg(c.raiz, "Cambio del empleo separado en país, sector y región"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz), f = (v: number) => `${v} %`;
  const mg = mando(G, { rotulo: "Creció el país", letra: "g", min: -5, max: 12, paso: 1, valor: g, formato: f, alMover: (v) => { g = v; pinta(); } });
  const ma = mando(G, { rotulo: "El sector, en el país", letra: "s", min: -5, max: 12, paso: 1, valor: a, formato: f, alMover: (v) => { a = v; pinta(); } });
  const mr = mando(G, { rotulo: "El sector, en la región", letra: "r", min: -5, max: 12, paso: 1, valor: r, formato: f, alMover: (v) => { r = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), D: [string, number, string][] = [["País", g * 100, C.poblacion], ["Sector", (a - g) * 100, C.muestra], ["Región", (r - a) * 100, C.estimacion]], T = 1700, m = W / 2, u = (W / 2 - 6) / T;
    s.pon(W, 176, D.map(([n, v, col], i) => txt(4, i * 56 + 17, `${n}: ${miles(v)}`, { w: 600 }) + rec(Math.min(m, m + v * u), i * 56 + 25, Math.abs(v) * u, 24, col, filete)).join("") + lin([m, 22], [m, 170]));
    const p = (v: number) => (v < 0 ? `(${v})` : String(v));
    cuenta(c.raiz, `= 10 000 × (${dato(mg, p(g))} + (${dato(ma, p(a))} − ${p(g)}) + (${dato(mr, p(r))} − ${p(a)})) / 100 = <b>${miles(r * 100)}</b>`);
    nota.textContent = `De 10\u00a0000 empleos, el cambio fue de ${juntos(r * 100)}. ${r === a ? "A la región le fue igual que al sector en el país." : `Lo propio de la región ${r > a ? "suma" : "resta"} ${juntos(Math.abs(r - a) * 100)}, y la cuenta no dice por qué.`}`;
  };
  casos([mg, ma, mr], [["El ejemplo", [5, 2, 8]], ["Crece y se atrasa", [9, 9, 4]], ["Un buen sector", [2, 10, 10]]]);
  c.dibuja(pinta);
};

/** Peso en lo que vende el país y en lo que vende el mundo. */
export const ventajaRevelada: Figura = (c) => {
  let x = 3, X = 50, w = 2;
  const s = svg(c.raiz, "Peso de un producto en las exportaciones del país y del mundo"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const mx = mando(G, { rotulo: "Exporta de fruta", letra: "x", min: 0, max: 10, paso: 0.5, valor: x, formato: (v) => num(v, 1), alMover: (v) => { x = redondo(v, 1); pinta(); } });
  const mX = mando(G, { rotulo: "Exporta en total", letra: "X", min: 30, max: 100, paso: 5, valor: X, alMover: (v) => { X = v; pinta(); } });
  const mw = mando(G, { rotulo: "Peso en el mundo, en %", letra: "w", min: 0.5, max: 8, paso: 0.5, valor: w, formato: (v) => num(v, 1), alMover: (v) => { w = redondo(v, 1); pinta(); } });
  const pinta = () => {
    const W = s.ancho(), a = (100 * x) / X, q = a / w;
    s.pon(W, 116, barras(W, [[`En el país: ${num(a, 1)} %`, a, C.estimacion], [`En el mundo: ${num(w, 1)} %`, w, C.muestra]], Math.max(10, a)));
    cuenta(c.raiz, `= (${dato(mx, num(x, 1))} / ${dato(mX, X)}) / (${dato(mw, num(w, 1))} / 100) = <b>${num(q, 2)}</b>`);
    nota.textContent = q > 1 ? `Vende ${num(q, 1)} veces lo que le tocaría por el peso del producto en el mundo.` : "Vende lo que le tocaría o menos. Eso no dice que no pueda crecer.";
  };
  casos([mx, mX, mw], [["La fruta", [3, 50, 2]], ["Sube el cobre", [3, 70, 2]], ["Producto débil", [0.5, 50, 4]]]);
  c.dibuja(pinta);
};

/** Directos, arrastre y perdidos. */
export const empleoArrastre: Figura = (c) => {
  let n = 500, m = 0.6, d = 200;
  const s = svg(c.raiz, "Empleos directos, los que traen y los que se pierden"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const mn = mando(G, { rotulo: "Puestos directos", letra: "n", min: 50, max: 1000, paso: 50, valor: n, alMover: (v) => { n = v; pinta(); } });
  const mm = mando(G, { rotulo: "Trae cada puesto", letra: "m", min: 0, max: 6, paso: 0.1, valor: m, formato: (v) => num(v, 1), alMover: (v) => { m = redondo(v, 1); pinta(); } });
  const md = mando(G, { rotulo: "Se pierden", letra: "d", min: 0, max: 1000, paso: 50, valor: d, alMover: (v) => { d = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), t = n * (1 + m) - d, K = Math.max(1000, n, n * m, d);
    s.pon(W, 172, barras(W, [[`Directos: ${miles(n)}`, n, C.muestra], [`Los que traen: ${miles(n * m)}`, n * m, C.estimacion], [`Se pierden: ${miles(d)}`, d, C.poblacion]], K));
    cuenta(c.raiz, `= ${dato(mn, n)} × (1 + ${dato(mm, num(m, 1))}) − ${dato(md, d)} = <b>${miles(t)}</b>`);
    nota.textContent = t <= 0 ? "Se pierden tantos puestos como los que llegan, o más." : `Quedan ${juntos(t)} empleos. ${m > 2.5 ? "Un arrastre así es mayor que el medido en ciudades de Estados Unidos." : `Son ${num(t / n, 1)} por cada puesto directo.`}`;
  };
  casos([mn, mm, md], [["La planta", [500, 0.6, 200]], ["El anuncio", [500, 6, 0]], ["Como en el estudio", [500, 1.6, 0]]]);
  c.dibuja(pinta);
};

/** Mil negocios y los que quedan cada año. */
export const vidaEmpresas: Figura = (c) => {
  let a = 0.8, b = 0.85, d = 0.9;
  const s = svg(c.raiz, "De mil negocios, cuántos quedan cada año"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const f = (v: number) => fijo(v);
  const ma = mando(G, { rotulo: "Pasan el primer año", letra: "a", min: 0.4, max: 1, paso: 0.01, valor: a, formato: f, alMover: (v) => { a = redondo(v); pinta(); } });
  const mb = mando(G, { rotulo: "Pasan el segundo", letra: "b", min: 0.4, max: 1, paso: 0.01, valor: b, formato: f, alMover: (v) => { b = redondo(v); pinta(); } });
  const md = mando(G, { rotulo: "Pasan el tercero", letra: "c", min: 0.4, max: 1, paso: 0.01, valor: d, formato: f, alMover: (v) => { d = redondo(v); pinta(); } });
  const pinta = () => {
    const W = s.ancho(), D = [1000, 1000 * a, 1000 * a * b, 1000 * a * b * d], u = (W - 8) / 4;
    s.pon(W, 206, D.map((v, i) => rec(4 + i * u + 6, 172 - v * 0.14, u - 12, v * 0.14, i === 3 ? C.estimacion : i ? C.muestra : C.poblacion, filete) + txt(4 + i * u + u / 2, 164 - v * 0.14, miles(v), { w: 600, a: "middle" }) + txt(4 + i * u + u / 2, 194, i ? `año ${i}` : "abren", { t: 14, a: "middle" })).join("") + lin([4, 172], [W - 4, 172]));
    cuenta(c.raiz, `= ${dato(ma, fijo(a))} × ${dato(mb, fijo(b))} × ${dato(md, fijo(d))} = <b>${num(a * b * d, 3)}</b>`);
    nota.textContent = `De 1000 que abrieron quedan ${Math.round(D[3])}. Si se empieza a contar al año de abiertos, parecen quedar ${num(100 * b * d, 0)} de cada 100.`;
  };
  casos([ma, mb, md], [["El ejemplo", [0.8, 0.85, 0.9]], ["Lo que dice el gremio", [0.6, 0.65, 0.77]], ["Riesgo que no baja", [0.8, 0.8, 0.8]]]);
  c.dibuja(pinta);
};

/** La brecha año por año. */
export const regionesConvergen: Figura = (c) => {
  let B = 10, v = 2, t = 20;
  const s = svg(c.raiz, "Brecha entre dos regiones durante cincuenta años"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const mB = mando(G, { rotulo: "Brecha de hoy, en miles", letra: "B", min: 1, max: 20, paso: 1, valor: B, alMover: (x) => { B = x; pinta(); } });
  const mv = mando(G, { rotulo: "Se cierra cada año", min: 0, max: 10, paso: 0.5, valor: v, formato: (x) => `${num(x, 1)} %`, alMover: (x) => { v = redondo(x, 1); pinta(); } });
  const mt = mando(G, { rotulo: "Años", min: 0, max: 50, paso: 1, valor: t, alMover: (x) => { t = x; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), q = 1 - v / 100, X = (i: number) => 6 + (i / 50) * (W - 12), Y = (p: number) => 156 - p * 120, r = q ** t;
    s.pon(W, 190, lin([6, 156], [W - 6, 156]) + lin([6, Y(0.5)], [W - 6, Y(0.5)], C.muestra, 1.5, `stroke-dasharray="4 5"`) + quebrada([...Array(51)].map((_, i) => [X(i), Y(q ** i)] as [number, number]), C.estimacion, 4) + rec(X(t) - 6, Y(r) - 6, 12, 12, C.muestra, filete) + txt(W - 6, Y(0.5) - 8, "la mitad", { t: 14, a: "end" }) + txt(6, 20, "brecha", { t: 14 }) + txt(6, 180, "hoy", { t: 14 }) + txt(W - 6, 180, "50 años", { t: 14, a: "end" }));
    cuenta(c.raiz, `= ${dato(mB, B)} × ${dato(mv, num(q, 3))}<sup>${dato(mt, t)}</sup> = <b>${num(B * r, 2)}</b>`);
    nota.textContent = v === 0 ? "Sin convergencia la brecha queda igual." : `Queda ${num(100 * r, 0)} % de la brecha. A este paso llega a la mitad en ${num(Math.log(0.5) / Math.log(q), 0)} años.`;
  };
  casos([mB, mv, mt], [["Lo visto en otros países", [10, 2, 20]], ["El doble de rápido", [10, 4, 20]], ["Promesa de diez años", [10, 2, 10]]]);
  c.dibuja(pinta);
};

/** Dos ciudades y el flujo entre ellas. */
export const modeloGravedad: Figura = (c) => {
  let A = 200, B = 50, d = 4;
  const s = svg(c.raiz, "Dos ciudades separadas por horas de viaje"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const mA = mando(G, { rotulo: "Una ciudad, en miles", letra: "A", min: 20, max: 400, paso: 10, valor: A, alMover: (v) => { A = v; pinta(); } });
  const mB = mando(G, { rotulo: "La otra, en miles", letra: "B", min: 10, max: 400, paso: 10, valor: B, alMover: (v) => { B = v; pinta(); } });
  const md = mando(G, { rotulo: "Horas de viaje", letra: "d", min: 1, max: 12, paso: 0.5, valor: d, formato: (v) => num(v, 1), alMover: (v) => { d = redondo(v, 1); pinta(); } });
  const pinta = () => {
    const W = s.ancho(), k = Math.min(3, W / 160), ra = Math.sqrt(A) * k * 0.62, rb = Math.sqrt(B) * k * 0.62, libre = W - 8 - 2 * ra - 2 * rb, x = 4 + 2 * ra + (d / 12) * libre, f = (0.8 * A * B) / d, y = 62;
    s.pon(W, 146, lin([4 + 2 * ra, y], [x, y], C.muestra, Math.max(1.5, Math.min(16, Math.sqrt(f) / 8))) + `<circle cx="${4 + ra}" cy="${y}" r="${ra}" fill="${C.poblacion}" ${`stroke="${C.muestra}" stroke-width="2"`}/><circle cx="${x + rb}" cy="${y}" r="${rb}" fill="${C.poblacion}" stroke="${C.muestra}" stroke-width="2"/>` + txt(4, 138, "más grueso, más viajes", { t: 14 }));
    cuenta(c.raiz, `= 0.8 × ${dato(mA, A)} × ${dato(mB, B)} / ${dato(md, num(d, 1))} = <b>${miles(f)}</b>`);
    nota.textContent = `Se esperan ${juntos(f)} viajes al día. Si estuvieran al doble de horas, serían ${juntos(f / 2)}.`;
  };
  casos([mA, mB, md], [["El ejemplo", [200, 50, 4]], ["Con carretera nueva", [200, 50, 2.5]], ["Grandes y lejos", [400, 400, 12]]]);
  c.dibuja(pinta);
};

/** Lo que se deja de cobrar y lo que se cobraría. */
export const gastoTributario: Figura = (c) => {
  let b = 1000, t = 0.18, q = 0.75;
  const s = svg(c.raiz, "Impuesto que se deja de cobrar y parte que se recaudaría"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const mb = mando(G, { rotulo: "Ventas sin impuesto, en millones", letra: "b", min: 100, max: 2000, paso: 100, valor: b, alMover: (v) => { b = v; pinta(); } });
  const mt = mando(G, { rotulo: "Tasa", letra: "t", min: 0.02, max: 0.3, paso: 0.01, valor: t, formato: (v) => fijo(v), alMover: (v) => { t = redondo(v); pinta(); } });
  const mq = mando(G, { rotulo: "Parte que se cobraría", letra: "c", min: 0.1, max: 1, paso: 0.05, valor: q, formato: (v) => fijo(v), alMover: (v) => { q = redondo(v); pinta(); } });
  const pinta = () => {
    const W = s.ancho(), a = b * t, r = a * q;
    s.pon(W, 116, barras(W, [[`Se deja de cobrar: ${num(a, 0)}`, a, C.poblacion], [`Se recaudaría: ${num(r, 0)}`, r, C.estimacion]], Math.max(250, a)));
    cuenta(c.raiz, `= ${dato(mb, b)} × ${dato(mt, fijo(t))} × ${dato(mq, fijo(q))} = <b>${num(r, 1)}</b>`);
    nota.textContent = q === 1 ? "Supone que nadie evade ni compra menos." : `En millones de soles. Al quitar el beneficio, ${num(a - r, 0)} no llegarían: evasión y menos compras.`;
  };
  casos([mb, mt, mq], [["El ejemplo", [1000, 0.18, 0.75]], ["Se cobra poco", [1000, 0.18, 0.3]], ["Todos pagan", [1000, 0.18, 1]]]);
  c.dibuja(pinta);
};

/** Un impuesto de diez soles, repartido. */
export const quienPagaImpuesto: Figura = (c) => {
  let o = 1.5, d = 0.5;
  const s = svg(c.raiz, "Diez soles de impuesto repartidos entre comprador y vendedor"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const mo = mando(G, { rotulo: "Reacción de quien vende", letra: "o", min: 0, max: 5, paso: 0.1, valor: o, formato: (v) => num(v, 1), alMover: (v) => { o = redondo(v, 1); pinta(); } });
  const md = mando(G, { rotulo: "Reacción de quien compra", letra: "d", min: 0.1, max: 5, paso: 0.1, valor: d, formato: (v) => num(v, 1), alMover: (v) => { d = redondo(v, 1); pinta(); } });
  const pinta = () => {
    const W = s.ancho(), p = o / (o + d), L = W - 8;
    s.pon(W, 108, txt(4, 17, `Comprador: ${fijo(10 * p)}`, { w: 600 }) + txt(W - 4, 17, `Vendedor: ${fijo(10 - 10 * p)}`, { w: 600, a: "end" }) + rec(4, 28, L * p, 42, C.estimacion, filete) + rec(4 + L * p, 28, L * (1 - p), 42, C.poblacion, filete) + txt(4, 96, "de un impuesto de 10 soles", { t: 14 }));
    cuenta(c.raiz, `= ${dato(mo, num(o, 1))} / (${num(o, 1)} + ${dato(md, num(d, 1))}) = <b>${num(p, 2)}</b>`);
    nota.textContent = `Paga más quien ${p > 0.5 ? "compra: le cuesta dejar el producto" : p < 0.5 ? "vende: el comprador tiene a dónde ir" : "sea, a medias: los dos reaccionan igual"}.`;
  };
  casos([mo, md], [["El ejemplo", [1.5, 0.5]], ["Una medicina necesaria", [2, 0.1]], ["Fruta que se malogra", [0.2, 1.8]]]);
  c.dibuja(pinta);
};

/** Costo por empleo de la nota de prensa y el verdadero. */
export const incentivoInversion: Figura = (c) => {
  let K = 20, n = 1000, q = 0.1;
  const s = svg(c.raiz, "Empleos de las empresas y los que se deben al incentivo"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const mK = mando(G, { rotulo: "Costo, en millones", letra: "C", min: 1, max: 60, paso: 1, valor: K, alMover: (v) => { K = v; pinta(); } });
  const mn = mando(G, { rotulo: "Empleos de las empresas", letra: "n", min: 100, max: 3000, paso: 100, valor: n, alMover: (v) => { n = v; pinta(); } });
  const mq = mando(G, { rotulo: "Vino por el incentivo", letra: "q", min: 0.02, max: 1, paso: 0.01, valor: q, formato: (v) => fijo(v), alMover: (v) => { q = redondo(v); pinta(); } });
  const pinta = () => {
    const W = s.ancho(), r = (K * 1000) / (n * q), L = W - 8;
    s.pon(W, 108, txt(4, 17, `Por el incentivo: ${miles(n * q)}`, { w: 600 }) + rec(4, 28, L, 42, C.poblacion, filete) + rec(4, 28, L * q, 42, C.estimacion, filete) + txt(4, 96, "en blanco, habrían venido igual", { t: 14 }));
    cuenta(c.raiz, `= ${dato(mK, K)} × 1000 / (${dato(mn, n)} × ${dato(mq, fijo(q))}) = <b>${num(r, 1)}</b>`);
    nota.textContent = `En miles de soles por empleo. La nota de prensa diría ${num((K * 1000) / n, 1)}. ${q > 0.25 ? "La parte supuesta es mayor que la hallada en los estudios." : ""}`.trim();
  };
  casos([mK, mn, mq], [["El ejemplo", [20, 1000, 0.1]], ["Lo mejor de los estudios", [20, 1000, 0.25]], ["Lo que supone el anuncio", [20, 1000, 1]]]);
  c.dibuja(pinta);
};

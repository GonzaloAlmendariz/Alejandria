import { fijo, num } from "../comun/numeros";
import { C, casos, circ, cuenta, dato, dice, el, filete, lin, mando, rec, svg, txt, type Figura } from "./kit";

const redondo = (v: number, k = 2) => Math.round(v * 10 ** k) / 10 ** k;
const miles = (v: number) => { const t = String(Math.round(Math.abs(v))); return (v < 0 ? "−" : "") + (t.length > 4 ? t.replace(/\B(?=(\d{3})+$)/g, " ") : t); };
const juntos = (v: number) => miles(v).replace(/ /g, "\u00a0");
/** Barras una debajo de otra, con su rótulo encima. */
const barras = (W: number, D: [string, number, string][], tope: number) => D.map(([n, v, col], i) => txt(4, i * 56 + 17, n, { w: 600 }) + rec(4, i * 56 + 25, (Math.max(0, Math.min(v, tope)) / tope) * (W - 8), 24, col, filete)).join("");

/** Cien personas inscritas de entrada: quieren, no quieren y salieron. */
export const opcionInicial: Figura = (c) => {
  let n = 0.4, a = 0.3;
  const s = svg(c.raiz, "Cien personas inscritas de entrada, según quieran estar o no"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz), f = (v: number) => fijo(v);
  const mn = mando(G, { rotulo: "No quiere estar", letra: "n", min: 0, max: 1, paso: 0.05, valor: n, formato: f, alMover: (v) => { n = redondo(v); pinta(); } });
  const ma = mando(G, { rotulo: "Hace el trámite", letra: "a", min: 0, max: 1, paso: 0.05, valor: a, formato: f, alMover: (v) => { a = redondo(v); pinta(); } });
  const pinta = () => {
    const W = s.ancho(), u = Math.min(24, (W - 16) / 20), x0 = (W - 20 * u) / 2, q = Math.round(100 * (1 - n)), sin = Math.round(100 * n * (1 - a));
    s.pon(W, 5 * u + 40, [...Array(100)].map((_, i) => circ(x0 + (i % 20) * u + u / 2, Math.floor(i / 20) * u + u / 2 + 4, u * 0.36, i < q ? C.estimacion : i < q + sin ? C.muestra : "none", filete)).join("") + txt(4, 5 * u + 30, "azul, quiere; negro, está sin querer", { t: 14 }));
    cuenta(c.raiz, `= 1 − ${dato(mn, fijo(n))} × ${dato(ma, fijo(a))} = <b>${num(1 - n * a, 3)}</b>`);
    nota.textContent = `Quedan ${num(100 * (1 - n * a), 0)} de cada 100, y ${sin} no quería estar. Si hubiera que pedir entrar, serían ${num(100 * (1 - n) * a, 0)}.`;
  };
  casos([mn, ma], [["El plan de ahorro", [0.4, 0.3]], ["Salir es fácil", [0.4, 0.95]], ["Nadie sabe cómo salir", [0.4, 0]]]);
  c.dibuja(pinta);
};

/** Ganancia contra pérdida con su peso. */
export const perdidaPesa: Figura = (c) => {
  let g = 300, p = 200, k = 2;
  const s = svg(c.raiz, "Ganancia y pérdida, y lo que pesa la pérdida"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const mg = mando(G, { rotulo: "Gana, en soles", letra: "G", min: 0, max: 600, paso: 20, valor: g, alMover: (v) => { g = v; pinta(); } });
  const mp = mando(G, { rotulo: "Pierde, en soles", letra: "P", min: 0, max: 400, paso: 20, valor: p, alMover: (v) => { p = v; pinta(); } });
  const mk = mando(G, { rotulo: "Peso de perder", letra: "k", min: 1, max: 4, paso: 0.1, valor: k, formato: (v) => num(v, 1), alMover: (v) => { k = redondo(v, 1); pinta(); } });
  const pinta = () => {
    const W = s.ancho(), t = g / 2 - (k * p) / 2;
    s.pon(W, 172, barras(W, [[`Gana: ${g}`, g, C.estimacion], [`Pierde: ${p}`, p, C.poblacion], [`Se siente como: ${num(k * p, 0)}`, k * p, C.muestra]], Math.max(600, g, k * p)));
    cuenta(c.raiz, `= 0.5 × ${dato(mg, g)} − 0.5 × ${dato(mk, num(k, 1))} × ${dato(mp, p)} = <b>${num(t, 1)}</b>`);
    nota.textContent = `En soles, el promedio es ${num((g - p) / 2, 0)}. ${t > 0 ? "Aun pesando la pérdida, acepta." : t < 0 ? (g > p ? "Conviene en promedio y dirá que no." : "No conviene, y dirá que no.") : "Le da igual."}`;
  };
  casos([mg, mp, mk], [["La semilla nueva", [300, 200, 2]], ["Con seguro", [300, 100, 2]], ["Pesan lo mismo", [300, 200, 1]]]);
  c.dibuja(pinta);
};

/** Esfuerzo de hoy contra beneficio de después, ya pesado. */
export const preferirHoy: Figura = (c) => {
  let b = 0.9, B = 54, K = 50;
  const s = svg(c.raiz, "Esfuerzo de hoy y beneficio futuro según su peso"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const mb = mando(G, { rotulo: "Peso del futuro", letra: "b", min: 0.4, max: 1, paso: 0.01, valor: b, formato: (v) => fijo(v), alMover: (v) => { b = redondo(v); pinta(); } });
  const mB = mando(G, { rotulo: "Beneficio de después", letra: "B", min: 10, max: 100, paso: 1, valor: B, alMover: (v) => { B = v; pinta(); } });
  const mK = mando(G, { rotulo: "Esfuerzo de hoy", letra: "C", min: 10, max: 100, paso: 1, valor: K, alMover: (v) => { K = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), h = b * B, u = (W - 8) / 100;
    s.pon(W, 116, barras(W, [[`Beneficio, visto hoy: ${num(h, 1)}`, h, C.estimacion], [`Esfuerzo: ${K}`, K, C.muestra]], 100) + `<rect x="4" y="25" width="${B * u}" height="24" fill="none" stroke="${C.muestra}" stroke-width="2" stroke-dasharray="5 4"/>`);
    cuenta(c.raiz, `= ${dato(mb, fijo(b))} × ${dato(mB, B)} − ${dato(mK, K)} = <b>${num(h - K, 1)}</b>`);
    nota.textContent = h > K ? "Lo hace hoy." : B > K ? "Para el próximo mes dice que sí. Cuando llega el día, lo deja." : "No le conviene ni hoy ni después.";
  };
  casos([mb, mB, mK], [["La vacuna", [0.9, 54, 50]], ["Feria en el colegio", [0.9, 54, 45]], ["Pesa todo igual", [1, 54, 50]]]);
  c.dibuja(pinta);
};

/** Veinte clientes: quién acepta y cuánto ahorra de más. */
export const compromisoAhorro: Figura = (c) => {
  let a = 0.25, e = 400;
  const s = svg(c.raiz, "Ahorro adicional de veinte clientes y su promedio"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const ma = mando(G, { rotulo: "Acepta la cuenta", letra: "a", min: 0, max: 1, paso: 0.05, valor: a, formato: (v) => fijo(v), alMover: (v) => { a = redondo(v); pinta(); } });
  const me = mando(G, { rotulo: "Ahorra de más, en soles", letra: "e", min: 0, max: 600, paso: 20, valor: e, alMover: (v) => { e = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), u = (W - 8) / 20, k = Math.round(20 * a), Y = (v: number) => 160 - (v / 600) * 130;
    s.pon(W, 190, [...Array(20)].map((_, i) => (i < k ? rec(4 + i * u + 2, Y(e), u - 4, 160 - Y(e), C.muestra, filete) : "")).join("") + lin([4, 160], [W - 4, 160]) + lin([4, Y(a * e)], [W - 4, Y(a * e)], C.estimacion, 4) + txt(W - 4, Math.max(18, Y(a * e) - 8), "promedio de todos", { t: 14, a: "end" }) + txt(4, 184, "veinte clientes", { t: 14 }));
    cuenta(c.raiz, `= ${dato(ma, fijo(a))} × ${dato(me, e)} = <b>${num(a * e, 1)}</b>`);
    nota.textContent = `En promedio, ${num(a * e, 0)} soles más por cliente. ${k < 20 ? `De cada 20, ${20 - k} no cambiaron nada.` : "Aquí cambiaron todos."}`;
  };
  casos([ma, me], [["El banco", [0.25, 400]], ["Muchos, un poco", [1, 100]], ["Pocos, bastante", [0.1, 600]]]);
  c.dibuja(pinta);
};

/** Antes y después, con multa y sin ella. */
export const multaPrecio: Figura = (c) => {
  let d = 18.7, D = 8.3;
  const a = 8, A = 10, s = svg(c.raiz, "Tardanzas antes y después, en guarderías con multa y sin ella"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz), f = (v: number) => num(v, 1);
  const md = mando(G, { rotulo: "Después, con multa", letra: "d", min: 0, max: 24, paso: 0.1, valor: d, formato: f, alMover: (v) => { d = redondo(v, 1); pinta(); } });
  const mD = mando(G, { rotulo: "Después, sin multa", letra: "D", min: 0, max: 24, paso: 0.1, valor: D, formato: f, alMover: (v) => { D = redondo(v, 1); pinta(); } });
  const pinta = () => {
    const W = s.ancho(), Y = (v: number) => 160 - (v / 24) * 130, x = W * 0.2, z = W * 0.8, t = d - a - (D - A);
    s.pon(W, 192, lin([6, 160], [W - 6, 160]) + lin([x, Y(a)], [z, Y(d)], C.estimacion, 4) + lin([x, Y(A)], [z, Y(D)], C.muestra, 4) + [[x, a, C.estimacion], [z, d, C.estimacion], [x, A, C.muestra], [z, D, C.muestra]].map(([p, v, col]) => circ(p as number, Y(v as number), 7, col as string, filete)).join("") + txt(x, 184, "antes", { t: 14, a: "middle" }) + txt(z, 184, "después", { t: 14, a: "middle" }) + txt(W / 2, 18, "azul, con multa; negro, sin multa", { t: 14, a: "middle" }));
    cuenta(c.raiz, `= (${dato(md, num(d, 1))} − 8) − (${dato(mD, num(D, 1))} − 10) = <b>${num(t, 1)}</b>`);
    nota.textContent = Math.abs(t) < 0.05 ? "Los dos grupos cambiaron igual: la multa no hizo nada." : t > 0 ? `Con multa hay ${num(t, 1)} tardanzas más por semana de las que habría sin ella.` : `Con multa hay ${num(-t, 1)} tardanzas menos por semana.`;
  };
  casos([md, mD], [["Lo que pasó", [18.7, 8.3]], ["Lo que se esperaba", [3, 8.3]], ["Subió en todas", [18, 20]]]);
  c.dibuja(pinta);
};

/** Pasan, se detienen y compran. */
export const muchasOpciones: Figura = (c) => {
  let m = 0.6, q = 0.05;
  const s = svg(c.raiz, "Personas que se detienen y que compran, de cien que pasan"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz), f = (v: number) => fijo(v);
  const mm = mando(G, { rotulo: "Se detiene", letra: "m", min: 0, max: 1, paso: 0.05, valor: m, formato: f, alMover: (v) => { m = redondo(v); pinta(); } });
  const mq = mando(G, { rotulo: "De esas, compra", letra: "c", min: 0, max: 0.5, paso: 0.01, valor: q, formato: f, alMover: (v) => { q = redondo(v); pinta(); } });
  const pinta = () => {
    const W = s.ancho(), u = Math.min(24, (W - 16) / 20), x0 = (W - 20 * u) / 2, k = Math.round(100 * m), b = Math.round(100 * m * q), t = 1000 * m * q;
    s.pon(W, 5 * u + 40, [...Array(100)].map((_, i) => circ(x0 + (i % 20) * u + u / 2, Math.floor(i / 20) * u + u / 2 + 4, u * 0.36, i < b ? C.estimacion : i < k ? C.poblacion : "none", filete)).join("") + txt(4, 5 * u + 30, "azul, compra; blanco, solo mira", { t: 14 }));
    cuenta(c.raiz, `= 1000 × ${dato(mm, fijo(m))} × ${dato(mq, fijo(q))} = <b>${num(t, 1)}</b>`);
    nota.textContent = `De 1000 que pasan compran ${num(t, 0)}. ${t > 48.5 ? "Más que la mesa de 6 del ejemplo." : t < 47.5 ? "Menos que la mesa de 6 del ejemplo, con 48." : "Igual que la mesa de 6 del ejemplo."}`;
  };
  casos([mm, mq], [["Mesa de 24", [0.6, 0.05]], ["Mesa de 6", [0.4, 0.12]], ["Muchas y bien ordenadas", [0.6, 0.12]]]);
  c.dibuja(pinta);
};

/** De cien ayudadas: igual, gracias a la ayuda y ninguna. */
export const ayudaLlenar: Figura = (c) => {
  let K = 88, e = 0.08;
  const s = svg(c.raiz, "Cien personas ayudadas según lo que habría pasado sin ayuda"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const mK = mando(G, { rotulo: "Costo por persona", letra: "C", min: 5, max: 200, paso: 1, valor: K, alMover: (v) => { K = v; pinta(); } });
  const me = mando(G, { rotulo: "Sube, como proporción", letra: "e", min: 0.01, max: 0.5, paso: 0.01, valor: e, formato: (v) => fijo(v), alMover: (v) => { e = redondo(v); pinta(); } });
  const pinta = () => {
    const W = s.ancho(), u = Math.min(24, (W - 16) / 20), x0 = (W - 20 * u) / 2, k = Math.round(100 * e);
    s.pon(W, 5 * u + 40, [...Array(100)].map((_, i) => circ(x0 + (i % 20) * u + u / 2, Math.floor(i / 20) * u + u / 2 + 4, u * 0.36, i < 34 ? C.poblacion : i < 34 + k ? C.estimacion : "none", filete)).join("") + txt(4, 5 * u + 30, "azul, gracias a la ayuda", { t: 14 }));
    cuenta(c.raiz, `= ${dato(mK, K)} / ${dato(me, fijo(e))} = <b>${num(K / e, 0)}</b>`);
    nota.textContent = `Se ayuda a 100 y cambian ${k}. Los 34 en blanco lo habrían logrado solos. Cada cambio cuesta ${juntos(K / e)}.`;
  };
  casos([mK, me], [["El estudio, redondeado", [88, 0.08]], ["Casi sin efecto", [10, 0.01]], ["Ayuda barata", [30, 0.15]]]);
  c.dibuja(pinta);
};

/** Faltas por cada cien citas con dos textos. */
export const fraseMensaje: Figura = (c) => {
  let N = 100, p = 11.1, q = 8.4;
  const s = svg(c.raiz, "Faltas con el texto de siempre y con el nuevo"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz), f = (v: number) => `${num(v, 1)} %`;
  const mN = mando(G, { rotulo: "Mensajes, en miles", letra: "N", min: 1, max: 200, paso: 1, valor: N, alMover: (v) => { N = v; pinta(); } });
  const mp = mando(G, { rotulo: "Faltan, texto viejo", letra: "p", min: 0, max: 30, paso: 0.1, valor: p, formato: f, alMover: (v) => { p = redondo(v, 1); pinta(); } });
  const mq = mando(G, { rotulo: "Faltan, texto nuevo", letra: "q", min: 0, max: 30, paso: 0.1, valor: q, formato: f, alMover: (v) => { q = redondo(v, 1); pinta(); } });
  const pinta = () => {
    const W = s.ancho(), t = N * 10 * (p - q);
    s.pon(W, 116, barras(W, [[`Texto de siempre: ${num(p, 1)} %`, p, C.muestra], [`Texto nuevo: ${num(q, 1)} %`, q, C.estimacion]], Math.max(15, p, q)));
    cuenta(c.raiz, `= ${dato(mN, N)} × 1000 × (${dato(mp, num(p, 1))} − ${dato(mq, num(q, 1))}) / 100 = <b>${miles(t)}</b>`);
    nota.textContent = Math.abs(t) < 0.5 ? "Los dos textos dan lo mismo." : t > 0 ? `Se evitan ${juntos(t)} faltas al año sin mandar un mensaje más.` : `Con el texto nuevo hay ${juntos(-t)} faltas más. También pasa, y por eso se prueba.`;
  };
  casos([mN, mp, mq], [["Decir el costo", [100, 11.1, 8.4]], ["Otros asisten", [100, 11.1, 10]], ["Pensar en los demás", [100, 8.2, 10.7]]]);
  c.dibuja(pinta);
};

/** Costo de evitar un abandono, con y sin verificar. */
export const etiquetaDinero: Figura = (c) => {
  let m = 600, v = 100, e = 0.07;
  const s = svg(c.raiz, "Costo de evitar un abandono sin verificar y verificando"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const mm = mando(G, { rotulo: "Dinero por niño", letra: "m", min: 100, max: 1200, paso: 50, valor: m, alMover: (x) => { m = x; pinta(); } });
  const mv = mando(G, { rotulo: "Verificar, por niño", letra: "v", min: 0, max: 400, paso: 10, valor: v, alMover: (x) => { v = x; pinta(); } });
  const me = mando(G, { rotulo: "Baja el abandono", letra: "e", min: 0.02, max: 0.2, paso: 0.005, valor: e, formato: (x) => num(x, 3), alMover: (x) => { e = redondo(x, 3); pinta(); } });
  const pinta = () => {
    const W = s.ancho(), a = m / 0.07, b = (m + v) / e;
    s.pon(W, 116, barras(W, [[`Sin verificar, baja 0.07: ${miles(a)}`, a, C.muestra], [`Verificando: ${miles(b)}`, b, C.estimacion]], Math.max(a, b) * 1.1));
    cuenta(c.raiz, `= (${dato(mm, m)} + ${dato(mv, v)}) / ${dato(me, num(e, 3))} = <b>${miles(b)}</b>`);
    nota.textContent = Math.abs(a - b) < 0.01 * a ? "Cuestan casi lo mismo: la verificación apenas se paga." : b > a ? `Verificar sale más caro. Se pagaría si el abandono bajara ${num((m + v) / a, 3)} o más.` : "Aquí verificar se paga: logra bastante más.";
  };
  casos([mm, mv, me], [["Mismo efecto", [600, 100, 0.07]], ["Se paga sola", [600, 100, 0.1]], ["Control caro", [600, 300, 0.07]]]);
  c.dibuja(pinta);
};

/** Costo de un sorteo por persona que cambió. */
export const premioSorteo: Figura = (c) => {
  let K = 200, N = 100, e = 0.02;
  const s = svg(c.raiz, "Costo por persona que cambió con un sorteo y con una carta"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const mK = mando(G, { rotulo: "Costo, en miles", letra: "K", min: 10, max: 500, paso: 10, valor: K, alMover: (x) => { K = x; pinta(); } });
  const mN = mando(G, { rotulo: "Llega a, en miles", letra: "N", min: 10, max: 500, paso: 10, valor: N, alMover: (x) => { N = x; pinta(); } });
  const me = mando(G, { rotulo: "Cambia, como proporción", letra: "e", min: 0.002, max: 0.1, paso: 0.001, valor: e, formato: (x) => num(x, 3), alMover: (x) => { e = redondo(x, 3); pinta(); } });
  const pinta = () => {
    const W = s.ancho(), r = K / (N * e), carta = 20 / (100 * 0.015);
    s.pon(W, 116, barras(W, [[`Sorteo: ${num(r, 0)} soles`, r, C.estimacion], [`La carta del ejemplo: ${num(carta, 0)} soles`, carta, C.muestra]], Math.max(120, r)));
    cuenta(c.raiz, `= ${dato(mK, K)} / (${dato(mN, N)} × ${dato(me, num(e, 3))}) = <b>${num(r, 1)}</b>`);
    nota.textContent = `Cambian ${juntos(N * 1000 * e)} personas, a ${num(r, 0)} soles cada una. ${r > 250 ? "Cuesta más que un pago promedio de 250." : ""}`.trim();
  };
  casos([mK, mN, me], [["El municipio", [200, 100, 0.02]], ["Casi no mueve", [200, 100, 0.005]], ["Llega a más gente", [200, 400, 0.02]]]);
  c.dibuja(pinta);
};

import { fijo, num } from "../comun/numeros";
import { C, casos, circ, cuenta, dato, dice, el, elige, filete, lin, mando, rec, svg, txt, type Figura } from "./kit";

const pc = (v: number) => `${Math.round(v * 100)} %`;
const dos = (v: number) => Math.round(v * 100) / 100;
const uno = (v: number) => Math.round(v * 10) / 10;
const miles = (v: number) => { const t = String(Math.round(Math.abs(v))); return (v < 0 ? "−" : "") + (t.length > 4 ? t.replace(/\B(?=(\d{3})+$)/g, " ") : t); };
const signo = (v: number, d = 1) => (v < 0 ? "−" : "") + num(Math.abs(v), d);
const cn = (html: string, v: number) => (v < 0 ? `(${html})` : html);
/** Barras una debajo de otra, con su rótulo encima. */
const barras = (W: number, D: [string, number, string][], tope: number) => D.map(([n, v, col], i) => txt(4, i * 56 + 17, n, { w: 600 }) + rec(4, i * 56 + 25, (v / tope) * (W - 8), 24, col, filete)).join("");

/** Lo ganado año a año frente al costo. */
export const funcionaCaminos: Figura = (c) => {
  let C0 = 150, g = 4;
  const s = svg(c.raiz, "Ganancia acumulada por año frente al costo del camino"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const mC = mando(G, { rotulo: "Costo, en miles de dólares", letra: "C", min: 20, max: 300, paso: 10, valor: C0, alMover: (v) => { C0 = v; pinta(); } });
  const mg = mando(G, { rotulo: "Ganancia al año, en miles", letra: "g", min: 1, max: 30, paso: 1, valor: g, alMover: (v) => { g = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), H = 210, a = C0 / g, X = (v: number) => 6 + (v / 40) * (W - 24), Y = (v: number) => H - 42 - (v / 320) * (H - 62), fin = Math.min(40, 320 / g);
    s.pon(W, H, lin([X(0), Y(C0)], [X(40), Y(C0)], C.tinta, 3, 'stroke-dasharray="6 6"') + txt(X(0) + 4, Y(C0) - 8, "costo", { t: 14, w: 700 }) + lin([X(0), Y(0)], [X(fin), Y(g * fin)], C.estimacion, 5) + (a <= 40 ? lin([X(a), Y(0)], [X(a), Y(C0)], C.tinta, 2) + circ(X(a), Y(C0), 9, C.estimacion, filete) : "") + lin([X(0), Y(0)], [X(40), Y(0)], C.tinta, 1.8) + [0, 10, 20, 30, 40].map((v) => txt(X(v), H - 22, v, { a: v ? "middle" : "start", t: 14 })).join("") + txt(X(20), H - 4, "años", { a: "middle", t: 14 }));
    cuenta(c.raiz, `= ${dato(mC, C0)} / ${dato(mg, g)} = <b>${num(uno(a), 1)}</b>`);
    nota.textContent = a > 40 ? "En cuarenta años no alcanza a cubrir el costo." : `La línea azul es lo que se va ganando. Alcanza al costo en ${num(uno(a), 1)} años. ${a > 20 ? "Un camino sin mantenimiento no dura tanto." : a < 5 ? "Pocas obras se pagan tan rápido." : "Falta contar el mantenimiento."}`;
  };
  casos([mC, mg], [["Caso de la India", [150, 4]], ["Zona aislada", [150, 15]], ["Ya conectada", [300, 2]]]);
  c.dibuja(pinta);
};

/** Muertes de cada mil niños, con agua tratada. */
export const funcionaAgua: Figura = (c) => {
  let r = 0.03, o = 0.75;
  const s = svg(c.raiz, "Muertes por cada mil niños sin y con agua tratada"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const mr = mando(G, { rotulo: "Riesgo sin programa", letra: "r", min: 0.005, max: 0.05, paso: 0.005, valor: r, formato: (v) => `${num(v * 100, 1)} %`, alMover: (v) => { r = Math.round(v * 1000) / 1000; pinta(); } });
  const mo = mando(G, { rotulo: "Queda del riesgo", min: 0.3, max: 1.5, paso: 0.05, valor: o, formato: (v) => fijo(v), alMover: (v) => { o = dos(v); pinta(); } });
  const pinta = () => {
    const W = s.ancho(), e = 1000 * r * (1 - o), z = Math.min((W - 8) / 25, 26), n = Math.round(1000 * r), q = Math.round(1000 * r * o), t = Math.max(n, q), f = Math.ceil(t / 25);
    s.pon(W, 3 * z + 30, [...Array(t)].map((_, i) => circ(4 + ((i % 25) + 0.5) * z, (Math.floor(i / 25) + 0.5) * z + 2, z * 0.38, i < Math.min(n, q) ? C.muestra : q < n ? C.poblacion : C.claro, filete)).join("") + txt(4, Math.max(1, f) * z + 24, `${n} muertes de cada 1000 sin programa`, { t: 14, w: 600 }));
    cuenta(c.raiz, `= 1000 × ${dato(mr, num(r, 3))} × (1 − ${dato(mo, fijo(o))}) = <b>${signo(uno(e))}</b>`);
    nota.textContent = o > 1 ? `Aquí morirían ${q - n} más. El rango para un lugar nuevo no lo descarta, aunque es poco probable.` : `En blanco, las que se evitan: cerca de ${num(uno(e), 1)} de cada 1000 niños. ${r <= 0.01 ? "Con poco riesgo se evitan pocas, aunque el porcentaje sea el mismo." : o === 1 ? "Si nadie usa el cloro, no cambia nada." : "En una provincia con 20\u00a0000 niños son " + miles(e * 20) + "."}`;
  };
  casos([mr, mo], [["El ejemplo", [0.03, 0.75]], ["Menos riesgo", [0.01, 0.75]], ["El promedio", [0.03, 0.7]]]);
  c.dibuja(pinta);
};

/** Las prácticas de los dos grupos en tres momentos. */
export const funcionaAsesoria: Figura = (c) => {
  const D: [string, number, number, string][] = [["Al terminar", 0.6, 0.4, "Las dos mejoraron con el diagnóstico. Las acompañadas, 20 puntos más."], ["Nueve años después", 0.46, 0.32, "Las dos abandonaron una parte. En estas fábricas la ventaja sigue."]];
  let k = 0;
  elige(c.raiz, D.map(([t], i) => [i, t] as const), k, (v) => { k = v; pinta(); }, "Momento");
  const s = svg(c.raiz, "Parte de las prácticas aplicadas en fábricas acompañadas y en las demás"), nota = dice(c.raiz);
  const pinta = () => {
    const W = s.ancho(), [, a, b, n] = D[k];
    s.pon(W, 112, barras(W, [[`Con acompañamiento: ${pc(a)}`, a, C.estimacion], [`Solo con diagnóstico: ${pc(b)}`, b, C.muestra]], 0.7));
    nota.textContent = `Parte de las 38 prácticas que aplican. ${n}`;
  };
  c.dibuja(pinta);
};

/** Casos ganados según la mejora que se suponga. */
export const funcionaComentarios: Figura = (c) => {
  let n = 40000, d = 2.7;
  const s = svg(c.raiz, "Mejora supuesta frente a lo que se vio en 292 estudios"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const mn = mando(G, { rotulo: "Veces al año", letra: "n", min: 1000, max: 80000, paso: 1000, valor: n, formato: miles, alMover: (v) => { n = v; pinta(); } });
  const md = mando(G, { rotulo: "Mejora, en puntos", letra: "Δ", min: 0, max: 15, paso: 0.1, valor: d, formato: (v) => num(v, 1), alMover: (v) => { d = uno(v); pinta(); } });
  const pinta = () => {
    const W = s.ancho(), X = (v: number) => 8 + (v / 15) * (W - 24), g = (n * d) / 100;
    s.pon(W, 146, rec(X(0), 44, X(8.6) - X(0), 26, C.poblacion, filete) + txt(X(0), 34, "la mitad central de los estudios", { t: 14, w: 600 }) + lin([X(2.7), 40], [X(2.7), 74], C.tinta, 5) + lin([X(0), 92], [X(15), 92], C.tinta, 1.8) + circ(X(d), 92, 10, C.estimacion, filete) + [0, 5, 10, 15].map((v) => txt(X(v), 120, v, { a: v === 0 ? "start" : v === 15 ? "end" : "middle", t: 14 })).join("") + txt(X(7.5), 140, "puntos de mejora", { a: "middle", t: 14 }));
    cuenta(c.raiz, `= ${dato(mn, String(n))} × ${dato(md, num(d, 1))} / 100 = <b>${miles(g)}</b>`);
    nota.textContent = `Son ${miles(g)} casos bien hechos de más. ${d > 8.6 ? "Tres de cada cuatro estudios lograron menos que eso." : d <= 2.7 ? "La mitad de los estudios logró al menos 2.7 puntos." : "Más de la mitad de los estudios logró menos que eso."}`;
  };
  casos([mn, md], [["Estudio del medio", [40000, 2.7]], ["Promedio", [40000, 6.2]], ["Una promesa", [40000, 15]]]);
  c.dibuja(pinta);
};

/** Muestra que hace falta si el efecto es menor que el esperado. */
export const funcionaRecordatorios: Figura = (c) => {
  let e = 8.7, r = 1.4;
  const s = svg(c.raiz, "Efecto esperado y efecto que hay, y la muestra que pide cada uno"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const me = mando(G, { rotulo: "Efecto que se esperaba", letra: "e", min: 1, max: 12, paso: 0.1, valor: e, formato: (v) => num(v, 1), alMover: (v) => { e = uno(v); pinta(); } });
  const mr = mando(G, { rotulo: "Efecto que hay", letra: "r", min: 0.5, max: 12, paso: 0.1, valor: r, formato: (v) => num(v, 1), alMover: (v) => { r = uno(v); pinta(); } });
  const pinta = () => {
    const W = s.ancho(), v = (e / r) ** 2;
    s.pon(W, 112, barras(W, [[`Se esperaba: ${num(e, 1)} puntos`, e, C.poblacion], [`Hay: ${num(r, 1)} puntos`, r, C.estimacion]], 12));
    cuenta(c.raiz, `= (${dato(me, num(e, 1))} / ${dato(mr, num(r, 1))})<sup>2</sup> = <b>${v < 10 ? fijo(v) : num(uno(v), 1)}</b>`);
    nota.textContent = v > 1.05 ? `Si se planeó con 500 personas por grupo, hacen falta ${miles(500 * v)}. ${v > 20 ? "Con mensajes es posible. Con encuestas en casa, casi nunca." : "El efecto se achica una vez y la muestra crece dos."}` : v < 0.95 ? "El efecto es mayor que el esperado, y sobra muestra. Pasa pocas veces." : "Se planeó con el efecto correcto.";
  };
  casos([me, mr], [["Revistas y oficinas", [8.7, 1.4]], ["La mitad", [4, 2]], ["Bien planeado", [1.4, 1.4]]]);
  c.dibuja(pinta);
};

/** Lo que trae y lo que cuesta una tanda de cartas. */
export const funcionaImpuestos: Figura = (c) => {
  let p = 5, k = 3;
  const s = svg(c.raiz, "Lo que traen y lo que cuestan diez mil cartas"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const mp = mando(G, { rotulo: "Puntos que sube el pago", letra: "Δ", min: 0, max: 8, paso: 0.5, valor: p, formato: (v) => num(v, 1), alMover: (v) => { p = v; pinta(); } });
  const mk = mando(G, { rotulo: "Costo de cada carta, en soles", letra: "c", min: 0.5, max: 10, paso: 0.5, valor: k, formato: (v) => num(v, 1), alMover: (v) => { k = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), a = 20000 * p, b = 10000 * k, n = a - b;
    s.pon(W, 112, barras(W, [[`Traen ${miles(a)} soles`, a, C.estimacion], [`Cuestan ${miles(b)} soles`, b, C.muestra]], 160000));
    cuenta(c.raiz, `= 10000 × (${dato(mp, num(p, 1))} / 100 × 200 − ${dato(mk, num(k, 1))}) = <b>${miles(n)}</b>`);
    nota.textContent = `Diez mil cartas, con pagos de 200 soles. ${n > 0 ? `Quedan ${miles(n)} soles.` : n === 0 ? "Se recupera justo lo gastado." : `Se pierden ${miles(-n)} soles.`} Hacen falta ${num(k / 2, 2)} puntos para no perder.`;
  };
  casos([mp, mk], [["Vecinos que cumplen", [5, 3]], ["Recordatorio", [3, 3]], ["Carta cara", [2, 6]]]);
  c.dibuja(pinta);
};

/** Pocas calles que bajan mucho y muchas que suben un poco. */
export const funcionaSeguridad: Figura = (c) => {
  let d = -2, q = 0.15;
  const s = svg(c.raiz, "Cambio en las calles vigiladas, en las vecinas y en total"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const md = mando(G, { rotulo: "Cada calle vigilada", letra: "d", min: -4, max: 0, paso: 0.25, valor: d, formato: (v) => signo(v, 2), alMover: (v) => { d = v; pinta(); } });
  const mq = mando(G, { rotulo: "Cada calle vecina", letra: "q", min: -0.2, max: 0.4, paso: 0.05, valor: q, formato: (v) => signo(v, 2), alMover: (v) => { q = dos(v); pinta(); } });
  const pinta = () => {
    const W = s.ancho(), a = 100 * d, b = 1000 * q, t = a + b, X = (v: number) => 6 + ((v + 600) / 1000) * (W - 12), F: [string, number, string][] = [["100 calles vigiladas", a, C.muestra], ["1000 calles vecinas", b, C.muestra], ["Total", t, C.estimacion]];
    s.pon(W, 172, F.map(([n, v, col], i) => txt(4, i * 58 + 17, `${n}: ${signo(v, 0)} delitos`, { w: 600 }) + rec(X(Math.min(0, v)), i * 58 + 25, Math.abs(X(v) - X(0)), 24, col, filete) + lin([X(0), i * 58 + 21], [X(0), i * 58 + 53], C.tinta, 3)).join(""));
    cuenta(c.raiz, `= 100 × ${cn(dato(md, signo(d, 2)), d)} + 1000 × ${cn(dato(mq, signo(q, 2)), q)} = <b>${signo(t, 0)}</b>`);
    nota.textContent = q > 0 ? (t < 0 ? `El anuncio diría ${miles(-a)} menos. Contando las vecinas son ${miles(-t)}.` : t === 0 ? "Todo lo que bajó en unas subió en las otras." : "En total hay más delitos, aunque las calles vigiladas estén mejor.") : q < 0 ? "Las vecinas también mejoran, como en la mayoría de los estudios. Mirar solo las vigiladas se queda corto." : "Las vecinas no cambian, y lo que se ve es lo que hay.";
  };
  casos([md, mq], [["El ejemplo", [-2, 0.15]], ["Se muda todo", [-2, 0.2]], ["Mejoran las dos", [-2, -0.05]]]);
  c.dibuja(pinta);
};

/** De la ración al niño. */
export const funcionaDesayuno: Figura = (c) => {
  let u = 0.8, z = 250;
  const s = svg(c.raiz, "Calorías entregadas, comidas y agregadas"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const mu = mando(G, { rotulo: "Parte que se come", letra: "u", min: 0.1, max: 1, paso: 0.05, valor: u, formato: pc, alMover: (v) => { u = dos(v); pinta(); } });
  const ms = mando(G, { rotulo: "Deja de comer en casa", letra: "s", min: 0, max: 500, paso: 10, valor: z, alMover: (v) => { z = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), a = 500 * u, n = a - z, k = (W - 8) / 500;
    s.pon(W, 168, txt(4, 17, "Se entregan 500 calorías", { w: 600 }) + rec(4, 25, 500 * k, 24, C.muestra, filete) + txt(4, 73, `Se comen ${miles(a)}`, { w: 600 }) + rec(4, 81, 500 * k, 24, C.poblacion, filete) + rec(4, 81, a * k, 24, C.muestra, filete) + txt(4, 129, `De más en el día: ${miles(n)}`, { w: 600 }) + rec(4, 137, a * k, 24, C.poblacion, filete) + rec(4, 137, Math.max(0, n) * k, 24, C.estimacion, filete));
    cuenta(c.raiz, `= 500 × ${dato(mu, fijo(u))} − ${dato(ms, z)} = <b>${miles(n)}</b>`);
    nota.textContent = n < 0 ? "Come menos que antes: en casa le quitaron más de lo que recibió." : z === 0 ? "En casa no desayunaba, y todo lo que come es de más. En esos niños se han visto los efectos." : `De la ración, ${Math.round((100 * n) / 500)} % es comida de más para ese niño. Lo demás se quedó en el plato o en la casa.`;
  };
  casos([mu, ms], [["El ejemplo", [0.8, 250]], ["No desayunaba", [0.8, 0]], ["No le gusta", [0.3, 100]]]);
  c.dibuja(pinta);
};

/** Cien visitas y los negocios que cambian. */
export const funcionaFormalizar: Figura = (c) => {
  let k = 60, d = 3;
  const s = svg(c.raiz, "Cien negocios visitados y los que se formalizan por eso"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const mk = mando(G, { rotulo: "Soles por visita", letra: "c", min: 5, max: 200, paso: 5, valor: k, alMover: (v) => { k = v; pinta(); } });
  const md = mando(G, { rotulo: "De cada 100, se formalizan", letra: "Δ", min: 1, max: 30, paso: 1, valor: d, alMover: (v) => { d = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), z = (W - 8) / 20, v = (100 * k) / d;
    s.pon(W, 5 * z + 4, [...Array(100)].map((_, i) => rec(4 + (i % 20) * z + z * 0.14, Math.floor(i / 20) * z + z * 0.14 + 2, z * 0.72, z * 0.72, i < d ? C.estimacion : C.poblacion, filete)).join(""));
    cuenta(c.raiz, `= ${dato(mk, k)} / (${dato(md, d)} / 100) = <b>${miles(v)}</b>`);
    nota.textContent = `Para lograr ${d === 1 ? "uno" : `los ${d}`} en azul se pagan 100 visitas: ${miles(v)} soles por negocio. ${v > 1000 ? `Con una tasa de 180 soles al año, tarda ${num(uno(v / 180), 1)} años en volver.` : "Vuelve en pocos años, si el negocio sigue abierto."}`;
  };
  casos([mk, md], [["El ejemplo", [60, 3]], ["Bien elegidos", [60, 15]], ["Visita cara", [180, 3]]]);
  c.dibuja(pinta);
};

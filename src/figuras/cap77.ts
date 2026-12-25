import { fijo, num } from "../comun/numeros";
import { C, casos, circ, cuenta, dato, dice, el, filete, lin, mando, rec, svg, txt, type Figura } from "./kit";

const pc = (v: number) => `${Math.round(v * 100)} %`;
const dos = (v: number) => Math.round(v * 100) / 100;
const uno = (v: number) => Math.round(v * 10) / 10;
const miles = (v: number) => { const t = String(Math.round(Math.abs(v))); return (v < 0 ? "−" : "") + (t.length > 4 ? t.replace(/\B(?=(\d{3})+$)/g, " ") : t); };
/** Barras una debajo de otra, con su rótulo encima. */
const barras = (W: number, D: [string, number, string][], tope: number) => D.map(([n, v, col], i) => txt(4, i * 56 + 17, n, { w: 600 }) + rec(4, i * 56 + 25, (Math.max(0, Math.min(v, tope)) / tope) * (W - 8), 24, col, filete)).join("");
/** Cien personas en cinco filas, con un color para cada una. */
const cien = (W: number, color: (i: number) => string) => { const z = (W - 8) / 20; return [...Array(100)].map((_, i) => circ(4 + ((i % 20) + 0.5) * z, (Math.floor(i / 20) + 0.5) * z + 3, z * 0.38, color(i), filete)).join(""); };
const alto = (W: number) => (W - 8) / 4 + 6;

/** De cada cien niños, los que siguen con anemia y los que se evitan. */
export const funcionaAnemia: Figura = (c) => {
  let p = 0.44, k = 0.18;
  const s = svg(c.raiz, "Cien niños: con anemia, sin ella y casos evitados"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const mp = mando(G, { rotulo: "Tiene anemia", letra: "p", min: 0.05, max: 0.7, paso: 0.01, valor: p, formato: pc, alMover: (v) => { p = dos(v); pinta(); } });
  const mc = mando(G, { rotulo: "Casos que se evitan", letra: "c", min: 0, max: 0.6, paso: 0.01, valor: k, formato: pc, alMover: (v) => { k = dos(v); pinta(); } });
  const pinta = () => {
    const W = s.ancho(), n = Math.round(100 * p), x = 100 * p * k, q = Math.round(x);
    s.pon(W, alto(W), cien(W, (i) => (i < n - q ? C.muestra : i < n ? C.estimacion : C.poblacion)));
    cuenta(c.raiz, `= 100 × ${dato(mp, fijo(p))} × ${dato(mc, fijo(k))} = <b>${num(uno(x), 1)}</b>`);
    nota.textContent = `De cada 100 niños, ${n} tienen anemia. En azul, los ${q} casos que se evitan. En negro, los ${n - q} que quedan. ${k > 0.25 ? "Ningún resumen de estudios respalda una caída así solo con sobres." : k < 0.1 ? "Es lo que pasa si se entregan y no se toman." : "Es cerca de lo que se halló en 29 estudios."}`;
  };
  casos([mp, mc], [["Perú, 2024", [0.44, 0.18]], ["No se toman", [0.44, 0.05]], ["La promesa", [0.44, 0.5]]]);
  c.dibuja(pinta);
};

/** Diarrea con y sin programa en los tres países. */
export const funcionaBanos: Figura = (c) => {
  let b = 5.9, k = 0.4;
  const s = svg(c.raiz, "Niños con diarrea en la semana, sin programa y con él"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const mb = mando(G, { rotulo: "Enfermos sin programa, de cada 100", letra: "b", min: 1, max: 20, paso: 0.1, valor: b, formato: (v) => num(v, 1), alMover: (v) => { b = uno(v); pinta(); } });
  const mc = mando(G, { rotulo: "Casos que se evitan", letra: "c", min: 0, max: 0.6, paso: 0.05, valor: k, formato: pc, alMover: (v) => { k = dos(v); pinta(); } });
  const pinta = () => {
    const W = s.ancho(), x = b * k;
    s.pon(W, 112, barras(W, [[`Sin programa: ${num(b, 1)} de cada 100`, b, C.muestra], [`Con programa: ${num(uno(b - x), 1)} de cada 100`, b - x, C.estimacion]], 20));
    cuenta(c.raiz, `= ${dato(mb, num(b, 1))} × ${dato(mc, fijo(k))} = <b>${num(x, 2)}</b>`);
    nota.textContent = k === 0 ? "No baja nada. Es lo que se vio en Kenia y en Zimbabue." : `Baja ${num(uno(x), 1)} puntos. ${Math.abs(k - 0.4) < 0.01 ? "Es la caída que se vio en Bangladesh." : "En los tres ensayos se vio una caída de 40 % en un país y ninguna en los otros dos."} La talla de los niños no cambió en ninguno.`;
  };
  casos([mb, mc], [["Bangladesh", [5.9, 0.4]], ["Kenia y Zimbabue", [5.9, 0]], ["Más enfermos", [15, 0.4]]]);
  c.dibuja(pinta);
};

/** Catorce comidas de la semana y el humo que queda. */
export const funcionaCocinas: Figura = (c) => {
  let n = 3, k = 0.9;
  const s = svg(c.raiz, "Catorce comidas de la semana, según la cocina usada, y el humo que queda"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const mn = mando(G, { rotulo: "Comidas en la cocina nueva, de 14", min: 0, max: 14, paso: 1, valor: n, alMover: (v) => { n = v; pinta(); } });
  const mk = mando(G, { rotulo: "Humo que quita en cada una", letra: "k", min: 0.1, max: 1, paso: 0.05, valor: k, formato: pc, alMover: (v) => { k = dos(v); pinta(); } });
  const pinta = () => {
    const W = s.ancho(), z = (W - 8) / 14, q = 1 - (n / 14) * k;
    s.pon(W, z + 74, [...Array(14)].map((_, i) => rec(4 + i * z + 2, 4, z - 4, z - 4, i < n ? C.estimacion : C.muestra, filete)).join("") + txt(4, z + 24, `Humo que queda: ${pc(q)}`, { w: 600 }) + rec(4, z + 34, W - 8, 28, C.poblacion, filete) + rec(4, z + 34, q * (W - 8), 28, C.muestra, filete));
    cuenta(c.raiz, `= 1 − ${dato(mn, n)} / 14 × ${dato(mk, fijo(k))} = <b>${fijo(q)}</b>`);
    nota.textContent = `En azul, las comidas en la cocina nueva. ${n === 0 ? "Está instalada y nadie la usa." : n < 7 ? `Quita el ${pc(k)} en cada una, y en la semana solo el ${pc(1 - q)}.` : n === 14 ? "Con uso completo se logra lo mismo que en el laboratorio." : `En la semana quita el ${pc(1 - q)}. El uso ya pesa a favor.`}`;
  };
  casos([mn, mk], [["Como en la India", [3, 0.9]], ["Uso alto", [10, 0.9]], ["Peor cocina, usada siempre", [14, 0.6]]]);
  c.dibuja(pinta);
};

/** Las horas de trabajo de un hogar, antes y con título. */
export const funcionaTitulos: Figura = (c) => {
  let h = 80, k = 0.17;
  const s = svg(c.raiz, "Horas de trabajo del hogar por semana, sin título y con él"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const mh = mando(G, { rotulo: "Horas del hogar por semana", letra: "h", min: 20, max: 140, paso: 5, valor: h, alMover: (v) => { h = v; pinta(); } });
  const mc = mando(G, { rotulo: "Suben con el título", letra: "c", min: 0, max: 0.4, paso: 0.01, valor: k, formato: pc, alMover: (v) => { k = dos(v); pinta(); } });
  const pinta = () => {
    const W = s.ancho(), x = h * k, u = (W - 8) / 200;
    s.pon(W, 112, txt(4, 17, `Sin título: ${h} horas`, { w: 600 }) + rec(4, 25, h * u, 24, C.muestra, filete) + txt(4, 73, `Con título: ${num(uno(h + x), 1)} horas`, { w: 600 }) + rec(4, 81, h * u, 24, C.muestra, filete) + rec(4 + h * u, 81, x * u, 24, C.estimacion, filete));
    cuenta(c.raiz, `= ${dato(mh, h)} × ${dato(mc, fijo(k))} = <b>${num(uno(x), 1)}</b>`);
    nota.textContent = x === 0 ? "Si nadie se quedaba a cuidar la casa, el título no libera horas." : `En azul, ${num(uno(x), 1)} horas más por semana: ${num(uno(x / 8), 1)} jornadas. ${x >= 12 && x <= 16 ? "Está dentro de lo que halló el estudio del Perú, entre 12 y 16." : x > 16 ? "Es más de lo que halló el estudio del Perú, entre 12 y 16." : "Es menos de lo que halló el estudio del Perú, entre 12 y 16."}`;
  };
  casos([mh, mc], [["El ejemplo", [80, 0.17]], ["Hogar chico", [45, 0.17]], ["Sin miedo a perderla", [80, 0]]]);
  c.dibuja(pinta);
};

/** Adónde va cada sol de la pensión. */
export const funcionaPension: Figura = (c) => {
  let g = 90, T = 125;
  const s = svg(c.raiz, "Lo que se transfiere y lo que sube el consumo"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const mg = mando(G, { rotulo: "Sube el consumo, en soles", letra: "g", min: 0, max: 200, paso: 5, valor: g, alMover: (v) => { g = v; pinta(); } });
  const mT = mando(G, { rotulo: "Transferencia, en soles", letra: "T", min: 50, max: 250, paso: 5, valor: T, alMover: (v) => { T = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), u = (W - 8) / 250, v = g / T;
    s.pon(W, 112, txt(4, 17, `Recibe ${T} soles`, { w: 600 }) + rec(4, 25, T * u, 24, C.muestra, filete) + txt(4, 73, `Gasta ${g} más`, { w: 600 }) + rec(4, 81, T * u, 24, C.poblacion, filete) + rec(4, 81, g * u, 24, C.estimacion, filete));
    cuenta(c.raiz, `= ${dato(mg, g)} / ${dato(mT, T)} = <b>${fijo(v)}</b>`);
    nota.textContent = v > 1 ? "Gasta más de lo que recibe. Puede ser que la pensión le permita endeudarse, o un error al medir." : v === 1 ? "Consume todo lo que recibe." : `De cada sol, ${Math.round(100 * v)} céntimos van al consumo. En blanco, ${T - g} soles que pueden ser ahorro, ayuda a otros o el sueldo que dejó de ganar.`;
  };
  casos([mg, mT], [["El ejemplo", [90, 125]], ["Consume todo", [125, 125]], ["Guarda o reparte", [40, 125]]]);
  c.dibuja(pinta);
};

/** Cien hectáreas: las que se pierden igual, las que se salvan y las que nadie iba a talar. */
export const funcionaBosques: Figura = (c) => {
  let p = 100, d = 0.05;
  const s = svg(c.raiz, "Cien hectáreas pagadas y las que se salvan por el pago"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const mp = mando(G, { rotulo: "Pago por hectárea, en soles", letra: "p", min: 20, max: 300, paso: 10, valor: p, alMover: (v) => { p = v; pinta(); } });
  const md = mando(G, { rotulo: "Se salva por el pago", letra: "d", min: 0.01, max: 0.2, paso: 0.01, valor: d, formato: pc, alMover: (v) => { d = dos(v); pinta(); } });
  const pinta = () => {
    const W = s.ancho(), n = Math.round(100 * d), z = (W - 8) / 20;
    s.pon(W, 5 * z + 6, [...Array(100)].map((_, i) => rec(4 + (i % 20) * z + z * 0.1, Math.floor(i / 20) * z + z * 0.1 + 2, z * 0.8, z * 0.8, i < n ? C.estimacion : C.poblacion, filete)).join(""));
    cuenta(c.raiz, `= ${dato(mp, p)} / ${dato(md, fijo(d))} = <b>${miles(p / d)}</b>`);
    nota.textContent = `Se pagan 100 hectáreas y se salvan ${n}, en azul. Las demás no cambian por el pago. ${n <= 2 ? "Donde casi nadie tala, casi todo el dinero paga lo que iba a pasar igual." : `Cada hectárea salvada cuesta ${miles(p / d)} soles.`}`;
  };
  casos([mp, md], [["El ejemplo", [100, 0.05]], ["Casi nadie tala", [100, 0.01]], ["Se tala mucho", [100, 0.15]]]);
  c.dibuja(pinta);
};

/** Cien madres con cupo: las que ya trabajaban, las que empiezan y las que no. */
export const funcionaGuarderias: Figura = (c) => {
  let y = 0.6, e = 0.2;
  const s = svg(c.raiz, "Cien madres con cupo: ya trabajaban, empiezan a trabajar o siguen sin trabajar"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const my = mando(G, { rotulo: "Ya trabajaban", letra: "y", min: 0, max: 0.95, paso: 0.05, valor: y, formato: pc, alMover: (v) => { y = dos(v); pinta(); } });
  const me = mando(G, { rotulo: "Empiezan, de las demás", letra: "e", min: 0, max: 0.8, paso: 0.05, valor: e, formato: pc, alMover: (v) => { e = dos(v); pinta(); } });
  const pinta = () => {
    const W = s.ancho(), n = Math.round(100 * y), x = 100 * (1 - y) * e, q = Math.round(x);
    s.pon(W, alto(W), cien(W, (i) => (i < n ? C.muestra : i < n + q ? C.estimacion : C.poblacion)));
    cuenta(c.raiz, `= 100 × (1 − ${dato(my, fijo(y))}) × ${dato(me, fijo(e))} = <b>${num(uno(x), 1)}</b>`);
    nota.textContent = `De 100 cupos, ${q === 1 ? "sale 1 empleo" : `salen ${q} empleos`} de más, en azul. En negro, las ${n} que ya trabajaban. ${y >= 0.8 ? "Casi no queda quien pueda empezar. Hay que mirar a abuelos y hermanos, como en Río." : "El cupo también les sirve a las de negro, y eso se mide aparte."}`;
  };
  casos([my, me], [["El ejemplo", [0.6, 0.2]], ["Casi todas trabajan", [0.85, 0.2]], ["Pocas trabajan", [0.3, 0.3]]]);
  c.dibuja(pinta);
};

/** Lo que paga el programa y lo que se deja de ganar. */
export const funcionaObras: Figura = (c) => {
  let p = 1000, w = 500;
  const s = svg(c.raiz, "Pago del programa, lo que deja de ganar y lo que mejora"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const mp = mando(G, { rotulo: "Paga el programa, en soles", letra: "p", min: 400, max: 1500, paso: 50, valor: p, alMover: (v) => { p = v; pinta(); } });
  const mw = mando(G, { rotulo: "Deja de ganar", letra: "w", min: 0, max: 1500, paso: 50, valor: w, alMover: (v) => { w = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), g = p - w, u = (W - 8) / 1500;
    s.pon(W, 112, txt(4, 17, `Paga ${p}`, { w: 600 }) + rec(4, 25, p * u, 24, C.muestra, filete) + txt(4, 73, g >= 0 ? `Mejora ${g}` : `Pierde ${-g}`, { w: 600 }) + rec(4, 81, Math.min(p, w) * u, 24, C.poblacion, filete) + (g > 0 ? rec(4 + w * u, 81, g * u, 24, C.estimacion, filete) : ""));
    cuenta(c.raiz, `= ${dato(mp, p)} − ${dato(mw, w)} = <b>${miles(g)}</b>`);
    nota.textContent = g <= 0 ? "Nadie entraría: gana lo mismo o más en lo que ya hace." : `En blanco, lo que deja de ganar. En azul, lo que de verdad mejora su mes: ${Math.round((100 * g) / p)} % del pago. ${w === 0 ? "Pasa en una emergencia, cuando no hay otro trabajo." : Math.abs(g / p - 0.5) < 0.06 ? "Es parecido a lo que se vio en Costa de Marfil." : ""}`;
  };
  casos([mp, mw], [["El ejemplo", [1000, 500]], ["Emergencia", [1000, 0]], ["Plena cosecha", [1000, 900]]]);
  c.dibuja(pinta);
};

/** Cien becarios: los que habrían estudiado igual y los que estudian por la beca. */
export const funcionaBecas: Figura = (c) => {
  let a = 0.95, b = 0.7;
  const s = svg(c.raiz, "Cien becarios: habrían estudiado igual, estudian por la beca o no estudian"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const ma = mando(G, { rotulo: "Estudian con beca", letra: "a", min: 0.9, max: 1, paso: 0.01, valor: a, formato: pc, alMover: (v) => { a = dos(v); pinta(); } });
  const mb = mando(G, { rotulo: "Habrían estudiado igual", letra: "b", min: 0, max: 0.85, paso: 0.01, valor: b, formato: pc, alMover: (v) => { b = dos(v); pinta(); } });
  const pinta = () => {
    const W = s.ancho(), n = Math.round(100 * b), m = Math.round(100 * a), d = dos(a - b);
    s.pon(W, alto(W), cien(W, (i) => (i < n ? C.muestra : i < m ? C.estimacion : C.poblacion)));
    cuenta(c.raiz, `= 10000 / (${dato(ma, fijo(a))} − ${dato(mb, fijo(b))}) = <b>${miles(10000 / d)}</b>`);
    nota.textContent = `En negro, los ${n} que habrían estudiado igual. En azul, los ${m - n} que estudian por la beca. Con becas de 10\u00a0000 soles, cada uno de ellos cuesta ${miles(10000 / d)}.`;
  };
  casos([ma, mb], [["El ejemplo", [0.95, 0.7]], ["Bien dirigida", [0.95, 0.45]], ["Para quien ya iba", [0.95, 0.85]]]);
  c.dibuja(pinta);
};

/** Un mes de treinta días, los que ya se trabajaban y los que se agregan. */
export const funcionaSaludMental: Figura = (c) => {
  let d = 0.16, t = 10;
  const s = svg(c.raiz, "Treinta días del mes: trabajados antes y agregados"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const md = mando(G, { rotulo: "Efecto, en desviaciones estándar", letra: "d", min: 0, max: 0.6, paso: 0.01, valor: d, formato: (v) => fijo(v), alMover: (v) => { d = dos(v); pinta(); } });
  const ms = mando(G, { rotulo: "Desviación de los días", letra: "s", min: 2, max: 14, paso: 1, valor: t, alMover: (v) => { t = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), z = (W - 8) / 15, x = d * t;
    s.pon(W, 2 * z + 6, [...Array(30)].map((_, i) => { const X = 4 + (i % 15) * z + 2, Y = Math.floor(i / 15) * z + 3, f = Math.max(0, Math.min(1, 14 + x - i)); return rec(X, Y, z - 4, z - 4, i < 14 ? C.muestra : C.poblacion, filete) + (i >= 14 && f > 0 ? rec(X, Y, f * (z - 4), z - 4, C.estimacion, filete) : ""); }).join(""));
    cuenta(c.raiz, `= ${dato(md, fijo(d))} × ${dato(ms, t)} = <b>${num(x, 2)}</b>`);
    nota.textContent = `En negro, los 14 días que ya trabajaba en promedio. En azul, ${num(uno(x), 1)} días más al mes. ${d === 0 ? "" : d < 0.05 ? "Es menos de lo que se halló en promedio." : d <= 0.27 ? "Está dentro de lo que halló la revisión para depresión y ansiedad." : "Es más de lo que halló la revisión para depresión y ansiedad."}`;
  };
  casos([md, ms], [["Depresión y ansiedad", [0.16, 10]], ["Trastornos graves", [0.3, 10]], ["Días parejos", [0.16, 4]]]);
  c.dibuja(pinta);
};

/** Diez avisos: los que aciertan y los que no. */
export const funcionaEmergencias: Figura = (c) => {
  let k = 400, q = 0.6;
  const s = svg(c.raiz, "Diez avisos de inundación: los que se cumplen y las falsas alarmas"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const mk = mando(G, { rotulo: "Bono por hogar, en soles", letra: "c", min: 100, max: 1000, paso: 50, valor: k, alMover: (v) => { k = v; pinta(); } });
  const mq = mando(G, { rotulo: "Veces que acierta", letra: "q", min: 0.1, max: 1, paso: 0.1, valor: q, formato: pc, alMover: (v) => { q = dos(v); pinta(); } });
  const pinta = () => {
    const W = s.ancho(), z = Math.min(64, (W - 8) / 10), n = Math.round(10 * q), v = k / q;
    s.pon(W, z + 34, [...Array(10)].map((_, i) => circ(4 + (i + 0.5) * z, z / 2 + 3, z * 0.4, i < n ? C.estimacion : C.poblacion, filete)).join("") + lin([4, z + 12], [4 + 10 * z, z + 12], C.tinta, 1.5) + txt(4, z + 30, "diez avisos", { t: 14 }));
    cuenta(c.raiz, `= ${dato(mk, k)} / ${dato(mq, fijo(q))} = <b>${miles(v)}</b>`);
    nota.textContent = `De diez avisos, ${n === 10 ? "se cumplen todos" : n === 1 ? "se cumple 1" : `se cumplen ${n}`}, en azul. Son ${miles(v)} soles por hogar que sí se inunda. ${q >= 0.9 ? "Un aviso tan seguro suele llegar cuando ya queda poco tiempo." : q <= 0.3 ? "Con tantas falsas alarmas conviene un bono chico o un aviso más exigente." : "Se compara con lo que costaría ayudar después."}`;
  };
  casos([mk, mq], [["El ejemplo", [400, 0.6]], ["Muchas falsas alarmas", [400, 0.2]], ["Aviso casi seguro", [400, 0.9]]]);
  c.dibuja(pinta);
};

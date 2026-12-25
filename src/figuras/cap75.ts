import { fijo, num } from "../comun/numeros";
import { C, casos, circ, cuenta, dato, dice, el, elige, filete, lin, mando, quebrada, rec, svg, txt, type Figura } from "./kit";

const pc = (v: number) => `${Math.round(v * 100)} %`;
const dos = (v: number) => Math.round(v * 100) / 100;
const uno = (v: number) => Math.round(v * 10) / 10;
const miles = (v: number) => { const t = String(Math.round(Math.abs(v))); return (v < 0 ? "−" : "") + (t.length > 4 ? t.replace(/\B(?=(\d{3})+$)/g, " ") : t); };
const signo = (v: number, d = 1) => (v < 0 ? "−" : "") + num(Math.abs(v), d);
const cn = (html: string, v: number) => (v < 0 ? `(${html})` : html);

/** Cien solicitudes ordenadas: las que aprueban las dos, las que aprueba una y las que no aprueba ninguna. */
export const evaluadorAzar: Figura = (c) => {
  let r = 2000, d = 0.2;
  const s = svg(c.raiz, "Cien solicitudes ordenadas de mejor a peor, según quién las aprobaría"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const mr = mando(G, { rotulo: "Diferencia en ventas, en soles", letra: "r", min: 0, max: 5000, paso: 250, valor: r, formato: miles, alMover: (v) => { r = v; pinta(); } });
  const ms = mando(G, { rotulo: "Diferencia en lo aprobado", letra: "s", min: 0.02, max: 0.5, paso: 0.02, valor: d, formato: pc, alMover: (v) => { d = dos(v); pinta(); } });
  const pinta = () => {
    const W = s.ancho(), z = (W - 8) / 20, q = Math.round(d * 100), v = r / d;
    s.pon(W, 5 * z + 6, [...Array(100)].map((_, i) => circ(4 + ((i % 20) + 0.5) * z, (Math.floor(i / 20) + 0.5) * z + 3, z * 0.38, i < 40 ? C.muestra : i < 40 + q ? C.estimacion : C.poblacion, filete)).join(""));
    cuenta(c.raiz, `= ${dato(mr, r)} / ${dato(ms, fijo(d))} = <b>${miles(v)}</b>`);
    nota.textContent = `En negro, las 40 que aprueban las dos evaluadoras. En azul, las ${q} que dependen de cuál toque: ahí está el efecto, ${miles(v)} soles cada una. ${d <= 0.06 ? "Con tan pocas, un error pequeño en ventas cambia mucho el resultado." : "De las demás no se sabe nada."}`;
  };
  casos([mr, ms], [["El ejemplo", [2000, 0.2]], ["Casi iguales", [2000, 0.04]], ["Muy distintas", [2000, 0.5]]]);
  c.dibuja(pinta);
};

/** Lo esperado sin programa según cada método, para cada ingreso de antes. */
export const cambiosEnCambios: Figura = (c) => {
  let y = 600;
  const s = svg(c.raiz, "Ingreso de después según el ingreso de antes, con cada método"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const my = mando(G, { rotulo: "Ingreso antes, en soles", letra: "y", min: 400, max: 1200, paso: 50, valor: y, formato: miles, alMover: (v) => { y = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), H = 250, X = (v: number) => 10 + ((v - 300) / 1000) * (W - 24), Y = (v: number) => H - 44 - ((v - 400) / 1200) * (H - 62), k = y * 1.25, d = y + 200;
    s.pon(W, H, lin([X(300), Y(400)], [X(1300), Y(400)], C.tinta, 1.8) + [400, 600, 800, 1000, 1200].map((v) => txt(X(v), H - 24, miles(v), { a: "middle", t: 14 })).join("") + txt(X(800), H - 5, "ingreso antes", { a: "middle", t: 14 })
      + lin([X(400), Y(600)], [X(1200), Y(1400)], C.tinta, 3, 'stroke-dasharray="7 6"') + quebrada([[X(400), Y(500)], [X(1200), Y(1500)]], C.estimacion, 5) + [400, 600, 800, 1000, 1200].map((v) => circ(X(v), Y(v * 1.25), 6, C.muestra)).join("")
      + lin([X(y), Y(400)], [X(y), Y(Math.max(k, d))], C.tinta, 1.8) + circ(X(y), Y(d), 8, C.poblacion, filete) + circ(X(y), Y(k), 10, C.estimacion, filete));
    cuenta(c.raiz, `= ${dato(my, y)} × 1.25 = <b>${num(k, 1)}</b>`);
    nota.textContent = `Los puntos negros son la comparación, y la línea azul une su camino. Quien ganaba ${miles(y)} habría llegado a ${num(k, 1)}. La doble resta (a rayas) dice ${miles(d)}. ${k < d ? "Le pide más de lo que subió su par, y por eso ve menos efecto." : k > d ? "Le pide menos de lo que subió su par, y por eso ve más efecto." : "Justo en el promedio de la comparación coinciden."}`;
  };
  c.dibuja(pinta);
};

/** El efecto de cada dosis frente a cero, y lo que falta saber para comparar una con otra. */
export const dosisDobleResta: Figura = (c) => {
  let u = 3, d = 6;
  const s = svg(c.raiz, "Cambio en los distritos sin dinero, con diez soles y con veinte"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const md = mando(G, { rotulo: "Cambio donde se dieron 20 soles", min: 2, max: 9, paso: 0.5, valor: d, formato: (v) => num(v, 1), alMover: (v) => { d = v; pinta(); } });
  const mu = mando(G, { rotulo: "Ahí, efecto de los primeros 10 (no se ve)", min: 0, max: 6, paso: 0.5, valor: u, formato: (v) => num(v, 1), alMover: (v) => { u = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), H = 226, X = (i: number) => 46 + (i * (W - 92)) / 2, Y = (v: number) => H - 44 - (v / 9) * (H - 70), e = d - 2, b = Math.min(64, W / 6);
    const barra = (i: number, v: number) => rec(X(i) - b / 2, Y(2), b, Y(0) - Y(2), C.poblacion, filete) + (v > 2 ? rec(X(i) - b / 2, Y(v), b, Y(2) - Y(v), C.estimacion, filete) : "") + txt(X(i), Y(v) - 9, num(v, 1), { a: "middle", w: 700 });
    s.pon(W, H, barra(0, 2) + barra(1, 5) + barra(2, d) + lin([4, Y(2)], [W - 4, Y(2)], C.tinta, 2, 'stroke-dasharray="6 6"') + lin([X(2) - b / 2 - 8, Y(Math.min(9, 2 + u))], [X(2) + b / 2 + 8, Y(Math.min(9, 2 + u))], C.tinta, 4) + ["nada", "10 soles", "20 soles"].map((t, i) => txt(X(i), H - 20, t, { a: "middle", t: 14, w: 600 })).join(""));
    cuenta(c.raiz, `= ${dato(md, num(d, 1))} − 2 = <b>${num(e, 1)}</b>`);
    nota.textContent = `En azul, el efecto frente a no recibir nada: 3 con 10 soles y ${num(e, 1)} con 20. La raya gruesa es un supuesto: si en los distritos de 20 los primeros 10 soles logran ${num(u, 1)}, los segundos ${e - u > 0 ? `agregan ${num(e - u, 1)}` : e - u < 0 ? `quitan ${num(u - e, 1)}` : "no agregan nada"}.`;
  };
  casos([md, mu], [["Responden igual", [6, 3]], ["Cuesta más ahí", [6, 2]], ["Cuesta mucho más", [6, 1]]]);
  c.dibuja(pinta);
};

/** Los tres grupos y la edad que queda para los que cumplen. */
export const quienesCumplen: Figura = (c) => {
  let a = 0.1, n = 0.4;
  const s = svg(c.raiz, "Los que participan siempre, los que participan por la oferta y los que no participan nunca"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const ma = mando(G, { rotulo: "Participan sin oferta", min: 0, max: 0.4, paso: 0.05, valor: a, formato: pc, alMover: (v) => { a = dos(v); pinta(); } });
  const mn = mando(G, { rotulo: "No participan con oferta", min: 0, max: 0.5, paso: 0.05, valor: n, formato: pc, alMover: (v) => { n = dos(v); pinta(); } });
  const pinta = () => {
    const W = s.ancho(), k = W - 8, q = dos(1 - a - n), x = (30 - a * 26 - n * 36) / q;
    s.pon(W, 124, rec(4, 34, k, 44, C.poblacion, filete) + rec(4, 34, a * k, 44, C.muestra, filete) + rec(4 + a * k, 34, q * k, 44, C.estimacion, filete) + txt(4 + (a + q / 2) * k, 24, `por la oferta: ${pc(q)}`, { a: "middle", w: 700 }) + txt(4, 100, a ? `siempre: ${pc(a)}` : "siempre: nadie", { t: 14 }) + txt(W - 4, 100, n ? `nunca: ${pc(n)}` : "nunca: nadie", { a: "end", t: 14 }) + txt(4, 119, "26 años", { t: 14 }) + txt(W - 4, 119, "36 años", { a: "end", t: 14 }));
    cuenta(c.raiz, `= (30 − ${dato(ma, fijo(a))} × 26 − ${dato(mn, fijo(n))} × 36) / ${fijo(q)} = <b>${num(uno(x), 1)}</b>`);
    nota.textContent = `La edad promedio de todos es 30. El grupo azul tiene ${num(uno(x), 1)} años en promedio, y de él es el efecto que se mide. ${q <= 0.3 ? "Es una parte pequeña: su perfil cambia mucho de una muestra a otra." : n === 0 ? "Nadie rechaza la oferta, así que solo faltan los que irían igual." : "Nadie puede señalar uno por uno quiénes son."}`;
  };
  casos([ma, mn], [["El ejemplo", [0.1, 0.4]], ["Todos aceptan", [0.1, 0]], ["Pocos cambian", [0.3, 0.45]]]);
  c.dibuja(pinta);
};

/** El rango del efecto con ninguno, uno y dos supuestos. */
export const cotasSinSupuestos: Figura = (c) => {
  let p = 0.3, k = 0;
  elige(c.raiz, [[0, "Sin supuestos"], [1, "No daña a nadie"], [2, "Y van los de más posibilidades"]] as const, k, (v) => { k = v; pinta(); }, "Supuestos");
  const s = svg(c.raiz, "Rango en el que puede estar el efecto"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  mando(G, { rotulo: "Parte que participó", min: 0.05, max: 0.95, paso: 0.05, valor: p, formato: pc, alMover: (v) => { p = dos(v); pinta(); } });
  const pinta = () => {
    const W = s.ancho(), X = (v: number) => 16 + ((v + 100) / 200) * (W - 32), b0 = Math.round(100 * (p * 0.6 - ((1 - p) * 0.4 + p))), a0 = Math.round(100 * (p * 0.6 + 1 - p - (1 - p) * 0.4)), b = k ? 0 : b0, a = k === 2 ? 20 : a0;
    s.pon(W, 124, rec(X(b0), 42, X(a0) - X(b0), 30, C.poblacion, filete) + rec(X(b), 42, X(a) - X(b), 30, C.estimacion, filete) + lin([X(0), 34], [X(0), 82], C.tinta, 3) + txt(X(b), 28, signo(b, 0), { a: "middle", w: 700 }) + txt(X(a), 28, signo(a, 0), { a: "middle", w: 700 }) + lin([X(-100), 88], [X(100), 88], C.tinta, 1.8) + [-100, 0, 100].map((v) => txt(X(v), 108, signo(v, 0), { a: v < 0 ? "start" : v ? "end" : "middle", t: 14 })).join(""));
    cuenta(c.raiz, `= ${a} − ${cn(signo(b, 0), b)} = <b>${a - b}</b>`);
    nota.textContent = [`Trabaja el 60 % de los que fueron y el 40 % de los demás. Solo con eso, el efecto está entre ${signo(b, 0)} y ${a} puntos. Al mover la participación el rango se corre, pero siempre mide 100.`, `Si el curso no le quita el trabajo a nadie, el efecto no baja de cero. Queda entre 0 y ${a}.`, "Si además ya tenían más posibilidades, la diferencia simple de 20 puntos exagera. Es el máximo."][k];
  };
  c.dibuja(pinta);
};

/** La tendencia que ya venía, antes y después del programa. */
const Phi = (z: number) => { const t = 1 / (1 + 0.2316419 * Math.abs(z)), q = 0.3989423 * Math.exp((-z * z) / 2) * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274)))); return z > 0 ? 1 - q : q; };
export const pruebaPrevias: Figura = (c) => {
  let g = 1, t = 3;
  const s = svg(c.raiz, "Diferencia entre los grupos que ya venía creciendo, antes y después del programa"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const mg = mando(G, { rotulo: "Desvío de cada año, en puntos", letra: "g", min: 0, max: 4, paso: 0.25, valor: g, formato: (v) => num(v, 2), alMover: (v) => { g = v; pinta(); } });
  const mt = mando(G, { rotulo: "Años desde el programa", letra: "t", min: 1, max: 5, paso: 1, valor: t, alMover: (v) => { t = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), H = 230, alto = Math.max(5, g * t * 1.15), X = (v: number) => 16 + ((v + 1) / 6) * (W - 32), Y = (v: number) => H - 74 - (v / alto) * (H - 118), z = Phi(g - 1.96) + Phi(-g - 1.96), n = Math.round(100 * z);
    s.pon(W, H, lin([X(-1), Y(0)], [X(5), Y(0)], C.tinta, 1.8) + lin([X(0), 12], [X(0), Y(0) + 12], C.tinta, 2, 'stroke-dasharray="6 6"') + txt(X(0) + 8, 24, "empieza el programa", { t: 14 }) + lin([X(-1), Y(-g)], [X(0), Y(0)], C.muestra, 5) + lin([X(0), Y(0)], [X(t), Y(g * t)], C.estimacion, 5) + circ(X(-1), Y(-g), 7, C.muestra) + (g ? lin([X(t), Y(0)], [X(t), Y(g * t)], C.tinta, 2) : "") + circ(X(t), Y(g * t), 9, C.estimacion, filete) + txt(X(t), Y(g * t) - 16, `${num(g * t, 2)} puntos`, { a: t > 4 ? "end" : "middle", w: 700 }) + [-1, 0, 1, 2, 3, 4, 5].map((v) => txt(X(v), H - 4, signo(v, 0), { a: v < 0 ? "start" : "middle", t: 14 })).join(""));
    cuenta(c.raiz, `= ${dato(mg, num(g, 2))} × ${dato(mt, t)} = <b>${num(g * t, 2)}</b>`);
    nota.textContent = g === 0 ? "Sin desvío no hay sesgo. Aun así, la prueba da una falsa alarma 5 de cada 100 veces." : `Con error estándar de 1, la prueba previa nota este desvío ${n} de cada 100 veces. ${n < 80 ? `Las otras ${100 - n} pasa sin verse, y al año ${t} se leen ${num(g * t, 2)} puntos de efecto que no son del programa.` : "Casi siempre se ve a tiempo."}`;
  };
  casos([mg, mt], [["El ejemplo", [1, 3]], ["Se ve la mitad", [2, 3]], ["Se ve casi siempre", [3, 3]]]);
  c.dibuja(pinta);
};

import { fijo, num } from "../comun/numeros";
import { C, casos, circ, cuenta, dato, dice, el, filete, lin, mando, rec, svg, txt, type Figura } from "./kit";

const pc = (v: number) => `${Math.round(v * 100)} %`;
const dos = (v: number) => Math.round(v * 100) / 100;
const uno = (v: number) => Math.round(v * 10) / 10;

/** Cien convocados, los que recibieron el programa y lo que se nota entre todos. */
export const resultadoNulo: Figura = (c) => {
  let q = 0.25, e = 8;
  const s = svg(c.raiz, "Efecto en quien recibió el programa y efecto entre todos"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const mq = mando(G, { rotulo: "Parte que lo recibió", letra: "q", min: 0.05, max: 1, paso: 0.05, valor: q, formato: pc, alMover: (v) => { q = dos(v); pinta(); } });
  const me = mando(G, { rotulo: "Efecto en quien lo recibió, en puntos", letra: "e", min: 0, max: 20, paso: 1, valor: e, alMover: (v) => { e = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), k = W - 8, m = q * e;
    s.pon(W, 160, txt(4, 17, `En quien lo recibió: ${e} puntos`, { w: 600 }) + rec(4, 26, k, 40, C.poblacion, filete) + rec(4, 26, q * k, 40, C.estimacion, filete) + txt(4, 105, `Entre todos: ${num(m, 1)} puntos`, { w: 600 }) + rec(4, 114, k, 24, C.poblacion, filete) + rec(4, 114, (m / 20) * k, 24, C.estimacion, filete) + lin([4 + 0.2 * k, 108], [4 + 0.2 * k, 144], C.tinta, 4) + txt(4 + 0.2 * k, 158, "4, lo que se podía ver", { t: 14 }));
    cuenta(c.raiz, `= ${dato(mq, fijo(q))} × ${dato(me, e)} = <b>${num(m, 2)}</b>`);
    nota.textContent = `La barra de arriba muestra a cuántos llegó. ${e === 0 ? "Llegue a cuantos llegue, no cambia nada: aquí falla la idea." : m < 4 ? (e >= 4 ? "La idea funciona en quien la recibe, y el estudio no lo nota. Falló la entrega." : "El efecto es chico hasta en quien lo recibe.") : "Llega a bastantes y el estudio lo puede ver."}`;
  };
  casos([mq, me], [["No llegó", [0.25, 8]], ["Llegó y funciona", [0.8, 8]], ["Llegó y no funciona", [0.9, 0]]]);
  c.dibuja(pinta);
};

/** Dónde queda la opinión entre lo que se creía y lo que salió. */
export const opinionDecisores: Figura = (c) => {
  let w = 0.4, r = 2;
  const s = svg(c.raiz, "Lo que creía, lo que salió en el estudio y la opinión nueva"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const mw = mando(G, { rotulo: "Peso que le da al estudio", letra: "w", min: 0, max: 1, paso: 0.05, valor: w, formato: (v) => fijo(v), alMover: (v) => { w = dos(v); pinta(); } });
  const mr = mando(G, { rotulo: "Resultado del estudio, en puntos", letra: "r", min: 0, max: 14, paso: 1, valor: r, alMover: (v) => { r = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), X = (v: number) => 14 + (v / 14) * (W - 28), n = (1 - w) * 8 + w * r, d = 0.2 * 8 + 0.8 * r;
    s.pon(W, 132, lin([X(0), 70], [X(14), 70], C.tinta, 1.8) + lin([X(8), 70], [X(r), 70], C.claro, 8) + circ(X(8), 70, 10, C.poblacion, filete) + txt(X(8), 48, "creía 8", { a: "middle", w: 600 }) + circ(X(r), 70, 10, C.muestra) + txt(X(r), 26, `estudio ${r}`, { a: r < 2 ? "start" : r > 12 ? "end" : "middle", w: 600 }) + lin([X(r), 32], [X(r), 58], C.tinta, 1.5) + circ(X(n), 70, 12, C.estimacion, filete) + txt(X(n), 104, `ahora ${num(n, 1)}`, { a: "middle", w: 700 }) + [0, 14].map((v) => txt(X(v), 128, v, { a: v ? "end" : "start", t: 14 })).join(""));
    cuenta(c.raiz, `= (1 − ${dato(mw, fijo(w))}) × 8 + ${dato(mw, fijo(w))} × ${dato(mr, r)} = <b>${num(n, 2)}</b>`);
    nota.textContent = r === 8 ? "El estudio confirma lo que creía y no hay nada que mover." : w === 0 ? "No le hizo caso al estudio." : `Con un estudio el doble de preciso que su impresión, el peso debería ser 0.8 y la opinión, ${num(uno(d), 1)}. ${w < 0.75 ? `Se movió menos de lo que correspondía${r < 8 ? ", como suele pasar con las malas noticias." : "."}` : w > 0.85 ? "Se movió de más: su experiencia también cuenta." : "Es más o menos lo que hizo."}`;
  };
  casos([mw, mr], [["Mala noticia", [0.4, 2]], ["Buena noticia", [0.8, 12]], ["Solo el estudio", [1, 2]]]);
  c.dibuja(pinta);
};

/** El mismo cambio en puntos, en porcentaje y en personas. */
export const factoresDecision: Figura = (c) => {
  let d = 4, b = 20;
  const s = svg(c.raiz, "Cien jóvenes: los que ya se matriculaban y los que se agregan"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const md = mando(G, { rotulo: "Puntos que sube", letra: "Δ", min: 1, max: 20, paso: 1, valor: d, alMover: (v) => { d = v; pinta(); } });
  const mb = mando(G, { rotulo: "Nivel de partida, en %", letra: "b", min: 1, max: 80, paso: 1, valor: b, alMover: (v) => { b = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), z = (W - 8) / 20, v = (100 * d) / b;
    s.pon(W, 5 * z + 6, [...Array(100)].map((_, i) => circ(4 + ((i % 20) + 0.5) * z, (Math.floor(i / 20) + 0.5) * z + 3, z * 0.38, i < b ? C.muestra : i < b + d ? C.estimacion : C.poblacion, filete)).join(""));
    cuenta(c.raiz, `= ${dato(md, d)} / ${dato(mb, b)} = <b>${num(d / b, 3)}</b>`);
    nota.textContent = `De cada 100, antes eran ${b} y ahora ${b + d}. Se puede decir "${d} ${d === 1 ? "punto" : "puntos"}" o "${num(uno(v), 1)} %". ${v >= 5 * d ? "El porcentaje suena mucho mayor, y las personas en azul son las mismas." : v > d ? "El porcentaje suena algo mayor." : "Aquí las dos cifras se parecen."}`;
  };
  casos([md, mb], [["El ejemplo", [4, 20]], ["Tutoría", [6, 60]], ["Mensajes", [1, 2]]]);
  c.dibuja(pinta);
};

/** De los invitados a los que cambian. */
export const tallerEvidencia: Figura = (c) => {
  let a = 0.38, m = 10;
  const s = svg(c.raiz, "Cien alcaldes invitados, los que asisten y los que cambian por eso"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const ms = mando(G, { rotulo: "Parte que asiste", letra: "s", min: 0.05, max: 1, paso: 0.01, valor: a, formato: pc, alMover: (v) => { a = dos(v); pinta(); } });
  const mm = mando(G, { rotulo: "Puntos que sube la adopción", letra: "m", min: 0, max: 30, paso: 1, valor: m, alMover: (v) => { m = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), z = (W - 8) / 20, q = Math.round(100 * a), x = a * m, n = Math.round(x);
    s.pon(W, 5 * z + 6, [...Array(100)].map((_, i) => circ(4 + ((i % 20) + 0.5) * z, (Math.floor(i / 20) + 0.5) * z + 3, z * 0.38, i < n ? C.estimacion : i < q ? C.muestra : C.poblacion, filete)).join(""));
    cuenta(c.raiz, `= 100 × ${dato(ms, fijo(a))} × ${dato(mm, m)} / 100 = <b>${num(x, 1)}</b>`);
    nota.textContent = `De 100 invitados van ${q}, y unos ${n} aplican la medida gracias a la sesión, en azul. ${x ? `Si el ciclo cuesta 19\u00a0000 soles, son ${String(Math.round(19000 / x)).replace(/^(\d{2,})(\d{3})$/, "$1\u00a0$2")} por cada uno.` : "Si no cambia nada en quien asiste, invitar a más no ayuda."}`;
  };
  casos([ms, mm], [["Como en Brasil", [0.38, 10]], ["Asisten más", [0.6, 10]], ["Medida difícil", [0.38, 2]]]);
  c.dibuja(pinta);
};

/** Las recomendaciones cumplidas, y cuántas son con menos por informe. */
export const seguimientoRecomendaciones: Figura = (c) => {
  let h = 6, R = 20;
  const s = svg(c.raiz, "Recomendaciones hechas y cumplidas"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const mh = mando(G, { rotulo: "Cumplidas, con prueba", letra: "h", min: 0, max: 30, paso: 1, valor: h, alMover: (v) => { h = v; pinta(); } });
  const mR = mando(G, { rotulo: "Todas las que se hicieron", letra: "R", min: 1, max: 40, paso: 1, valor: R, alMover: (v) => { R = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), H = Math.min(h, R), z = (W - 8) / 10, f = Math.ceil(R / 10), v = H / R;
    s.pon(W, f * 34 + 6, [...Array(R)].map((_, i) => rec(4 + (i % 10) * z + 3, Math.floor(i / 10) * 34 + 4, z - 6, 26, i < H ? C.estimacion : C.poblacion, filete)).join(""));
    cuenta(c.raiz, `= ${dato(mh, H)} / ${dato(mR, R)} = <b>${num(v, 3)}</b>`);
    nota.textContent = `${H < h ? "No se pueden cumplir más de las que hay. " : ""}En azul, las cumplidas: ${pc(v)}. ${Math.abs(v - 0.34) < 0.05 ? "Es parecido a lo que halló el organismo de Naciones Unidas: 34 %." : v < 0.29 ? "Quedan por debajo del 34 % que halló aquel organismo." : "Superan el 34 % que halló aquel organismo."} ${R > 12 ? "Con tantas, conviene elegir por cuáles empezar." : ""}`;
  };
  casos([mh, mR], [["El ejemplo", [6, 20]], ["Pocas y claras", [3, 4]], ["Muchas", [6, 40]]]);
  c.dibuja(pinta);
};

/** Las ocho versiones del estudio, con y sin una decisión. */
export const reanalisis: Figura = (c) => {
  const V: [number, boolean][] = [[90, false], [84, false], [71, false], [66, false], [38, true], [35, true], [24, true], [20, true]];
  let u = 50;
  const s = svg(c.raiz, "Efecto en cada una de las ocho versiones"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  mando(G, { rotulo: "Desde cuántos soles se mantiene", min: 10, max: 100, paso: 5, valor: u, alMover: (v) => { u = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), H = 236, X = (i: number) => 20 + (i * (W - 40)) / 7, Y = (v: number) => H - 40 - (v / 105) * (H - 62), n = V.filter(([v]) => v >= u).length;
    s.pon(W, H, lin([4, Y(0)], [W - 4, Y(0)], C.tinta, 1.8) + lin([4, Y(u)], [W - 4, Y(u)], C.tinta, 2.4, 'stroke-dasharray="7 6"') + V.map(([v, k], i) => lin([X(i), Y(0)], [X(i), Y(v)], C.tinta, 1.5) + circ(X(i), Y(v), 10, k ? C.poblacion : C.estimacion, filete) + txt(X(i), Y(0) + 18, v, { a: "middle", t: 14, w: 600 })).join("") + txt(W / 2, H - 4, "soles en cada versión", { a: "middle", t: 14 }));
    cuenta(c.raiz, `= ${n} / ${V.length} = <b>${num(n / V.length, 3)}</b>`);
    nota.textContent = `Se mantiene en ${n} de 8. En blanco, las que cuentan como cero a quien no dijo su ingreso: son las cuatro más bajas. ${n === 4 ? "Esa decisión sola separa las que se mantienen de las que no." : n === 8 ? "Con un límite tan bajo se mantienen todas." : n === 0 ? "Ninguna llega a ese límite." : "Al mover el límite cambia la cuenta, pero no cuál es la decisión que importa."}`;
  };
  c.dibuja(pinta);
};

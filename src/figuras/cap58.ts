import { fijo, num } from "../comun/numeros";
import { C, casos, circ, cuenta, dato, dice, el, filete, lin, mando, quebrada, rec, svg, txt, type Figura, type P2 } from "./kit";
import { conNotas } from "./notas";

const CORTADA = 'stroke-dasharray="7 6"', BORDE = 'stroke="#fff" stroke-width="2"', TINTA = `stroke="${C.tinta}" stroke-width="1.5"`;
const pct = (v: number, d = 0) => `${fijo(100 * v, d)} %`;
const signo = (v: number, d = 0) => (Number(v.toFixed(d)) === 0 ? "0" : `${v > 0 ? "+" : "−"}${fijo(Math.abs(v), d)}`);
type Lienzo = ReturnType<typeof svg>;
const pon = (s: Lienzo, W: number, H: number, d: string, o: Parameters<typeof conNotas>[3]) => { const N = conNotas(W, H, d, o); s.pon(N.W, N.H, N.s); };
const rotulo = (W: number, y: number, t: string, z: string) => txt(0, y - 8, t, { w: 600 }) + txt(W, y - 8, z, { a: "end", w: 600 });
/** Barra de 0 a 1 con su rótulo y su cifra arriba. */
const barra = (W: number, y: number, v: number, t: string, z: string, color: string) => rotulo(W, y, t, z) + rec(0, y, W, 22, C.poblacion, filete) + rec(0, y, W * Math.min(1, Math.max(0, v)), 22, color);

/** Varianza del promedio actual según la parte de la muestra que se renueva. */
export const rotacionMuestra: Figura = (c) => {
  let u = 0.5, r = 0.8;
  const s = svg(c.raiz, "Varianza del promedio de este mes según la parte nueva de la muestra"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Parte nueva", letra: "u", min: 0, max: 1, paso: 0.05, valor: u, formato: (v) => pct(v), alMover: (v) => { u = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Correlación entre los dos meses", letra: "ρ", min: 0, max: 0.95, paso: 0.05, valor: r, formato: (v) => fijo(v, 2), alMover: (v) => { r = v; pinta(); } });
  casos([m1, m2], [["Mitad y mitad", [0.5, 0.8]], ["Los mismos", [0, 0.8]], ["Todos nuevos", [1, 0.8]]]);
  const pinta = () => {
    const f = (q: number) => (1 - q * r * r) / (1 - q * q * r * r), v = f(u), mejor = 1 / (1 + Math.sqrt(1 - r * r)), W = s.ancho(), A = 200, iz = 40, X = (q: number) => iz + q * (W - iz - 8), Y = (q: number) => A - ((q - 0.5) / 0.55) * (A - 10), k = Math.round(20 * u);
    const d = [0.6, 0.8, 1].map((q) => txt(iz - 6, Y(q) + 5, fijo(q, 1), { a: "end", t: 14 }) + lin([iz, Y(q)], [W, Y(q)], C.claro, 1)).join("") + quebrada(Array.from({ length: 51 }, (_, i) => [X(i / 50), Y(f(i / 50))] as P2), C.estimacion, 4) + (r > 0 ? lin([X(mejor), Y(f(mejor))], [X(mejor), A], C.tinta, 1.6, CORTADA) : "") + circ(X(u), Y(v), 9, C.estimacion, BORDE) + lin([iz, A], [W, A], C.tinta, 1.5) + [0, 0.5, 1].map((q) => txt(X(q), A + 20, pct(q), { a: q === 1 ? "end" : "middle", t: 14 })).join("") + txt((iz + W) / 2, A + 42, "parte nueva", { a: "middle", t: 14 });
    const paso = W / 20, y = A + 84;
    const gente = [0, 1].map((m) => txt(0, y + m * 44 - 12, m ? "Este mes" : "Mes pasado", { w: 600 }) + Array.from({ length: 20 }, (_, i) => circ((i + 0.5) * paso, y + m * 44 + 4, Math.min(7, paso * 0.4), m === 0 ? (i < k ? C.claro : C.muestra) : i < 20 - k ? C.muestra : C.estimacion, TINTA)).join("")).join("");
    pon(s, W, y + 88, d + gente + circ(8, y + 76, 7, C.muestra, TINTA) + txt(20, y + 81, "repiten", { t: 14 }) + circ(94, y + 76, 7, C.estimacion, TINTA) + txt(106, y + 81, "nuevos", { t: 14 }) + circ(178, y + 76, 7, C.claro, TINTA) + txt(190, y + 81, "salen", { t: 14 }), { ry: "varianza, 1 es la usual", izq: iz });
    const U = dato(m1, fijo(u, 2)), R = dato(m2, fijo(r, 2));
    cuenta(c.raiz, `= (1 − ${U} × ${R} × ${R}) / (1 − ${U} × ${U} × ${R} × ${R}) = <b>${fijo(v, 3)}</b>`);
    nota.textContent = u === 0 ? "Si repiten todos, el mes pasado no agrega nada." : u === 1 ? "Si todos son nuevos, nada conecta con el mes pasado." : `Queda el ${pct(v)} de la varianza. Lo mejor es renovar el ${pct(mejor)}, en la línea cortada.`;
  };
  c.dibuja(pinta);
};

/** Zonas de la región, las de la muestra maestra y las de una encuesta. */
export const muestraMaestra: Figura = (c) => {
  let a = 0.1, b = 0.3, v = 0.1;
  const s = svg(c.raiz, "Trescientas zonas: las de la muestra maestra y las que toma una encuesta"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Zonas en la muestra maestra", min: 0.05, max: 0.3, paso: 0.05, valor: a, formato: (q) => pct(q), alMover: (q) => { a = q; pinta(); } });
  const m2 = mando(g, { rotulo: "De ellas, toma esta encuesta", min: 0.1, max: 1, paso: 0.1, valor: b, formato: (q) => pct(q), alMover: (q) => { b = q; pinta(); } });
  const m3 = mando(g, { rotulo: "Viviendas por zona", min: 0.05, max: 0.3, paso: 0.05, valor: v, formato: (q) => pct(q), alMover: (q) => { v = q; pinta(); } });
  casos([m1, m2, m3], [["Una encuesta", [0.1, 0.3, 0.1]], ["Una encuesta grande", [0.1, 1, 0.1]], ["Muestra maestra mayor", [0.2, 0.3, 0.1]]]);
  // Orden fijo de las zonas, como si el sorteo ya estuviera hecho.
  const orden = Array.from({ length: 300 }, (_, i) => [((i * 7919 + 131) * 48271) % 2147483647, i]).sort((p, q) => p[0] - q[0]).map(([, i]) => i);
  const pinta = () => {
    const W = s.ancho(), col = 25, u = W / col, na = Math.round(300 * a), nb = Math.round(na * b), puesto = new Map(orden.map((z, i) => [z, i])), h = Math.min(u, 18);
    const d = Array.from({ length: 300 }, (_, i) => { const p = puesto.get(i)!; return rec((i % col) * u + 1, Math.floor(i / col) * h + 1, u - 3, h - 3, p < nb ? C.estimacion : p < na ? C.muestra : C.poblacion); }).join("");
    const y = 12 * h + 26, pi = a * b * v;
    pon(s, W, y + 60, d + rec(0, y - 11, 14, 14, C.poblacion, TINTA) + txt(20, y + 1, "región", { t: 14 }) + rec(84, y - 11, 14, 14, C.muestra) + txt(104, y + 1, "maestra", { t: 14 }) + rec(176, y - 11, 14, 14, C.estimacion) + txt(196, y + 1, "esta encuesta", { t: 14 }) + txt(0, y + 42, "Cada vivienda representa a", { w: 600 }) + txt(W, y + 42, num(Math.round(1 / pi)), { a: "end", w: 600, t: 20 }), {});
    cuenta(c.raiz, `= ${dato(m1, fijo(a, 2))} × ${dato(m2, fijo(b, 1))} × ${dato(m3, fijo(v, 2))} = <b>${fijo(pi, 4)}</b>`);
    nota.textContent = `De 300 zonas, ${na} se listaron una sola vez y esta encuesta usa ${nb}. ${b === 1 ? "No queda ninguna para otra encuesta." : `Quedan ${na - nb} ya listadas para otras.`}`;
  };
  c.dibuja(pinta);
};

/** Cuatro meses y los dos trimestres que forman. */
export const trimestreMovil: Figura = (c) => {
  const NM = ["Enero", "Febrero", "Marzo", "Abril"];
  let a = 7.5, b = 6, z = 6.6;
  const s = svg(c.raiz, "Desempleo de cuatro meses y de los dos trimestres móviles que forman"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz), f = (v: number) => `${fijo(v, 1)} %`;
  const m1 = mando(g, { rotulo: "Enero, el que sale", min: 4, max: 9, paso: 0.1, valor: a, formato: f, alMover: (v) => { a = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Febrero y marzo", min: 4, max: 9, paso: 0.1, valor: b, formato: f, alMover: (v) => { b = v; pinta(); } });
  const m3 = mando(g, { rotulo: "Abril, el que entra", min: 4, max: 9, paso: 0.1, valor: z, formato: f, alMover: (v) => { z = v; pinta(); } });
  casos([m1, m2, m3], [["Baja lo publicado, sube abril", [7.5, 6, 6.6]], ["Sale un mes bajo", [5, 6, 6]], ["Solo cambian los del medio", [6, 8, 6]]]);
  const pinta = () => {
    const m = [a, b, b, z], t1 = (a + 2 * b) / 3, t2 = (2 * b + z) / 3, W = s.ancho(), A = 210, iz = 34, u = (W - iz) / 4, X = (i: number) => iz + (i + 0.5) * u, Y = (v: number) => A - ((v - 3) / 6.5) * (A - 12);
    const tramo = (i: number, v: number, col: string) => lin([X(i) - u * 0.4, Y(v)], [X(i + 2) + u * 0.4, Y(v)], "#fff", 9) + lin([X(i) - u * 0.4, Y(v)], [X(i + 2) + u * 0.4, Y(v)], col, 5);
    const d = [4, 6, 8].map((v) => txt(iz - 6, Y(v) + 5, v, { a: "end", t: 14 }) + lin([iz, Y(v)], [W, Y(v)], C.claro, 1)).join("") + m.map((v, i) => rec(X(i) - u * 0.24, Y(v), u * 0.48, A - Y(v), i === 0 || i === 3 ? C.muestra : C.claro) + txt(X(i), A + 20, NM[i], { a: "middle", t: 14 })).join("") + tramo(0, t1, C.tinta) + tramo(1, t2, C.estimacion) + lin([iz, A], [W, A], C.tinta, 1.5);
    pon(s, W, A + 92, d + lin([0, A + 46], [26, A + 46], C.tinta, 5) + txt(36, A + 51, "Enero a marzo") + txt(W, A + 51, f(t1), { a: "end", w: 600 }) + lin([0, A + 74], [26, A + 74], C.estimacion, 5) + txt(36, A + 79, "Febrero a abril") + txt(W, A + 79, f(t2), { a: "end", w: 600 }), { ry: "desempleo, %", izq: iz });
    cuenta(c.raiz, `= (${dato(m3, fijo(z, 1))} − ${dato(m1, fijo(a, 1))}) / 3 = <b>${fijo((z - a) / 3, 2)}</b>`);
    nota.textContent = `Lo publicado cambia ${signo(t2 - t1, 1)}. De marzo a abril, el desempleo cambió ${signo(z - b, 1)}. Febrero y marzo están en los dos tramos y no cuentan en la resta.`;
  };
  c.dibuja(pinta);
};

/** Doscientos hogares: cambios verdaderos, verdaderos que no se notan y falsos. */
export const cambiosSituacion: Figura = (c) => {
  let k = 0.08, e = 0.05;
  const s = svg(c.raiz, "Doscientos hogares según si cambiaron y si la base muestra un cambio"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Cambiaron de verdad", letra: "c", min: 0, max: 0.4, paso: 0.01, valor: k, formato: (v) => pct(v), alMover: (v) => { k = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Mal clasificados en cada ronda", min: 0, max: 0.2, paso: 0.01, valor: e, formato: (v) => pct(v), alMover: (v) => { e = v; pinta(); } });
  casos([m1, m2], [["El ejemplo", [0.08, 0.05]], ["Nadie cambió", [0, 0.05]], ["Sin errores", [0.08, 0]]]);
  const pinta = () => {
    const q = Number((2 * e * (1 - e)).toFixed(3)), v = k * (1 - q) + (1 - k) * q, W = s.ancho(), a = Math.round(200 * k * (1 - q)), b = Math.round(200 * k) - a, x = Math.round(200 * (1 - k) * q), u = W / 25, r = Math.min(6, u * 0.36);
    const col = [...Array<string>(a).fill(C.muestra), ...Array<string>(x).fill(C.estimacion), ...Array<string>(b).fill(C.claro)];
    const ley = (X: number, y: number, z: string, t: string) => circ(X + 7, y - 5, 7, z, TINTA) + txt(X + 20, y, t, { t: 14 });
    pon(s, W, 310, ley(0, 14, C.muestra, `${a} cambiaron y se ve`) + ley(0, 38, C.estimacion, `${x} no cambiaron y parece que sí`) + ley(0, 62, C.claro, `${b} cambiaron y no se ve`) + Array.from({ length: 200 }, (_, i) => circ((Math.floor(i / 8) + 0.5) * u, 76 + (i % 8) * 16 + 8, r, col[i] ?? C.poblacion, TINTA)).join("") + barra(W, 234, v, "Cambios que muestra la base", pct(v, 1), C.estimacion) + barra(W, 286, k, "Cambios de verdad", pct(k), C.real), {});
    cuenta(c.raiz, `= ${dato(m1, fijo(k, 2))} × (1 − ${fijo(q, 3)}) + ${fijo(1 - k, 2)} × ${fijo(q, 3)} = <b>${fijo(v, 3)}</b>`);
    nota.textContent = e === 0 ? "Sin errores, la base muestra los cambios de verdad." : k === 0 ? `Nadie cambió, y la base muestra ${pct(v, 1)} de cambios.` : `De los cambios que se ven, ${pct(((1 - k) * q) / v)} son falsos. Vienen de los muchos que siguen igual.`;
  };
  c.dibuja(pinta);
};

/** Cambios por mes, con el salto donde se unen dos entrevistas. */
export const efectoCostura: Figura = (c) => {
  const FORMA = [1, 0.8, 1.2, 0.9, 1.1, 0, 0.9, 1.1, 1, 0.8, 1.2], L = ["F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"];
  let u = 150, m = 10;
  const s = svg(c.raiz, "Cambios de trabajo de cada mes en un panel con dos entrevistas"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Cambios en julio, donde se unen", min: 0, max: 300, paso: 5, valor: u, alMover: (v) => { u = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Cambios en un mes cualquiera", min: 5, max: 40, paso: 5, valor: m, alMover: (v) => { m = v; pinta(); } });
  casos([m1, m2], [["Sin recordar la respuesta", [150, 10]], ["Al recordarla", [40, 10]], ["Sin efecto", [10, 10]]]);
  const pinta = () => {
    const W = s.ancho(), A = 200, iz = 34, w = (W - iz) / 11, Y = (v: number) => A - (v / 300) * (A - 10);
    const d = [0, 100, 200, 300].map((v) => txt(iz - 6, Y(v) + (v === 300 ? 8 : 5), v, { a: "end", t: 14 }) + lin([iz, Y(v)], [W, Y(v)], C.claro, 1)).join("") + FORMA.map((q, i) => { const v = i === 5 ? u : q * m; return rec(iz + i * w + 2, Y(v), w - 4, A - Y(v), i === 5 ? C.estimacion : C.muestra) + txt(iz + (i + 0.5) * w, A + 20, L[i], { a: "middle", t: 14 }); }).join("") + lin([iz, A], [W, A], C.tinta, 1.5)
      + rec(iz, A + 32, 5 * w - 2, 10, C.poblacion, filete) + rec(iz + 6 * w + 2, A + 32, 5 * w - 2, 10, C.poblacion, filete) + txt(iz + 2.5 * w, A + 62, "1.ª entrevista", { a: "middle", t: 14 }) + txt(iz + 8.5 * w, A + 62, "2.ª entrevista", { a: "middle", t: 14 });
    pon(s, W, A + 70, d, { ry: "cambios de trabajo", izq: iz });
    cuenta(c.raiz, `= ${dato(m1, u)} / ${dato(m2, m)} = <b>${fijo(u / m, 1)}</b>`);
    nota.textContent = u > 1.5 * m ? `Julio tiene ${fijo(u / m, u % m ? 1 : 0)} veces los cambios de un mes cualquiera. Nada pasó en julio: ahí termina un relato y empieza otro.` : "Julio se parece a los demás meses.";
  };
  c.dibuja(pinta);
};

/** Desempleo de nuevos y de quienes ya van por la quinta entrevista. */
export const costumbrePanel: Figura = (c) => {
  let n = 7, i0 = 6.4, q = 5.5;
  const s = svg(c.raiz, "Desempleo entre los nuevos y entre los de la quinta entrevista, al inicio y ahora"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz), f = (v: number) => `${fijo(v, 1)} %`;
  const m1 = mando(g, { rotulo: "Nuevos", min: 3, max: 10, paso: 0.1, valor: n, formato: f, alMover: (v) => { n = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Los que siguieron, en su primera", min: 3, max: 10, paso: 0.1, valor: i0, formato: f, alMover: (v) => { i0 = v; pinta(); } });
  const m3 = mando(g, { rotulo: "Los que siguieron, en su quinta", min: 3, max: 10, paso: 0.1, valor: q, formato: f, alMover: (v) => { q = v; pinta(); } });
  casos([m1, m2, m3], [["El ejemplo", [7, 6.4, 5.5]], ["Solo se fue gente", [7, 5.8, 5.8]], ["Solo costumbre", [7, 7, 5.5]]]);
  const pinta = () => {
    const W = s.ancho(), X = (v: number) => 12 + ((v - 2) / 9) * (W - 24), fila = (y: number, t: string, v: number, col: string, o: string) => txt(0, y - 16, t, { w: 600 }) + txt(W, y - 16, f(v), { a: "end", w: 600 }) + lin([12, y], [W - 12, y], C.claro, 2) + circ(X(v), y, 9, col, o);
    const d = fila(30, "Nuevos", n, C.poblacion, filete) + fila(92, "Los que siguieron, en su primera", i0, C.claro, TINTA) + fila(154, "Los que siguieron, en su quinta", q, C.estimacion, BORDE);
    const paso = (y: number, a: number, b: number, col: string) => lin([X(a), y], [X(a), y + 40], C.tinta, 1.4, CORTADA) + lin([X(a), y + 14], [X(b), y + 14], col, 6);
    pon(s, W, 222, paso(39, n, i0, C.muestra) + paso(101, i0, q, C.estimacion) + d + lin([0, 190], [22, 190], C.muestra, 6) + txt(30, 195, `gente que se fue, ${signo(i0 - n, 1)}`, { t: 14 }) + lin([0, 214], [22, 214], C.estimacion, 6) + txt(30, 219, `costumbre, ${signo(q - i0, 1)}`, { t: 14 }), {});
    cuenta(c.raiz, `= (${dato(m3, fijo(q, 1))} − ${dato(m2, fijo(i0, 1))}) + (${dato(m2, fijo(i0, 1))} − ${dato(m1, fijo(n, 1))}) = <b>${fijo(q - n, 1)}</b>`);
    nota.textContent = `La diferencia total es ${signo(q - n, 1)}. Se parte en dos al mirar qué dijeron en su primera entrevista los que siguieron. Se supone que el desempleo no cambió entre las dos fechas.`;
  };
  c.dibuja(pinta);
};

/** Doce meses de gasto, el promedio del año y el de los meses de campo. */
export const campoAnual: Figura = (c) => {
  let k = 480, r = 330, n = 4;
  const M = ["E", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"];
  const s = svg(c.raiz, "Gasto de cada mes, promedio del año y promedio en cosecha"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz), f = (v: number) => `${v} soles`;
  const m1 = mando(g, { rotulo: "Gasto en cosecha", min: 300, max: 600, paso: 10, valor: k, formato: f, alMover: (v) => { k = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Gasto en el resto", min: 200, max: 500, paso: 10, valor: r, formato: f, alMover: (v) => { r = v; pinta(); } });
  const m3 = mando(g, { rotulo: "Meses de cosecha", min: 1, max: 8, paso: 1, valor: n, alMover: (v) => { n = v; pinta(); } });
  casos([m1, m2, m3], [["El ejemplo", [480, 330, 4]], ["Cosecha corta", [600, 300, 2]], ["Sin épocas", [380, 380, 4]]]);
  const pinta = () => {
    const W = s.ancho(), A = 200, iz = 40, w = (W - iz) / 12, Y = (v: number) => A - (v / 640) * (A - 8), an = (n * k + (12 - n) * r) / 12, es = (i: number) => i >= 3 && i < 3 + n;
    const d = [0, 200, 400, 600].map((v) => txt(iz - 6, Y(v) + 5, v, { a: "end", t: 14 }) + lin([iz, Y(v)], [W, Y(v)], C.claro, 1)).join("") + M.map((t, i) => rec(iz + i * w + 2, Y(es(i) ? k : r), w - 4, A - Y(es(i) ? k : r), es(i) ? C.muestra : C.claro) + txt(iz + (i + 0.5) * w, A + 20, t, { a: "middle", t: 14 })).join("") + lin([iz, A], [W, A], C.tinta, 1.5) + lin([iz, Y(an)], [W, Y(an)], "#fff", 8) + lin([iz, Y(an)], [W, Y(an)], C.real, 4);
    pon(s, W, A + 66, d + rec(0, A + 44, 14, 14, C.muestra) + txt(20, A + 56, "cosecha", { t: 14 }) + lin([96, A + 51], [120, A + 51], C.real, 4) + txt(128, A + 56, `promedio del año, ${fijo(an, 0)}`, { t: 14 }), { ry: "soles por persona", izq: iz });
    cuenta(c.raiz, `= (${dato(m3, n)} × ${dato(m1, k)} + ${12 - n} × ${dato(m2, r)}) / 12 = <b>${fijo(an, 1)}</b>`);
    const x = 100 * (k / an - 1);
    nota.textContent = Math.abs(x) < 0.5 ? "Si el gasto es igual todo el año, da lo mismo cuándo se va al campo." : `Una encuesta hecha solo en cosecha diría ${k}: ${fijo(Math.abs(x), 0)} % ${x > 0 ? "de más" : "de menos"}.`;
  };
  c.dibuja(pinta);
};

/** Un hogar con sorteados, unidos y nacidos, y el peso que comparten. */
export const pesoCompartido: Figura = (c) => {
  let a = 2, b = 1, z = 1, w = 300;
  const s = svg(c.raiz, "Miembros de un hogar según si se sortearon, y el peso que comparten"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Sorteados al inicio", min: 1, max: 4, paso: 1, valor: a, alMover: (v) => { a = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Se unieron, y ya existían", min: 0, max: 4, paso: 1, valor: b, alMover: (v) => { b = v; pinta(); } });
  const m3 = mando(g, { rotulo: "Nacieron después", min: 0, max: 3, paso: 1, valor: z, alMover: (v) => { z = v; pinta(); } });
  const m4 = mando(g, { rotulo: "Peso de cada sorteado", min: 100, max: 500, paso: 50, valor: w, alMover: (v) => { w = v; pinta(); } });
  casos([m1, m2, m3, m4], [["Hogar de Ana", [2, 1, 1, 300]], ["Rosa y Luis", [1, 1, 0, 500]], ["Nadie se unió", [2, 0, 1, 150]]]);
  const pinta = () => {
    const W = s.ancho(), p = (a * w) / (a + b), t = a + b + z, u = Math.min(64, W / t), x0 = (W - u * t) / 2, H = 110, y0 = 74, alto = (v: number) => (v / 500) * H, g1 = Array.from({ length: t }, (_, i) => (i < a ? 0 : i < a + b ? 1 : 2)), COL = [C.muestra, C.claro, C.poblacion];
    const persona = (x: number, y: number, col: string) => circ(x, y, Math.min(10, u * 0.22), col, TINTA) + `<path d="M${x - u * 0.3} ${y + 38} Q${x} ${y - 4} ${x + u * 0.3} ${y + 38} Z" fill="${col}" ${TINTA}/>`;
    const d = g1.map((q, i) => persona(x0 + (i + 0.5) * u, 14, COL[q])).join("") + g1.map((q, i) => rec(x0 + i * u + 4, y0 + H - alto(q === 0 ? w : 0), u - 8, alto(q === 0 ? w : 0), C.muestra) + txt(x0 + (i + 0.5) * u, y0 + H + 18, q === 0 ? w : q === 1 ? "0" : "", { a: "middle", t: 14 })).join("") + lin([x0, y0 + H], [x0 + u * t, y0 + H], C.tinta, 1.5) + lin([x0, y0 + H - alto(p)], [x0 + u * t, y0 + H - alto(p)], "#fff", 8) + lin([x0, y0 + H - alto(p)], [x0 + u * t, y0 + H - alto(p)], C.estimacion, 4.5);
    const y = y0 + H + 48;
    pon(s, W, y + 38, d + circ(8, y - 5, 7, C.muestra, TINTA) + txt(20, y, "sorteados", { t: 14 }) + circ(108, y - 5, 7, C.claro, TINTA) + txt(120, y, "se unieron", { t: 14 }) + circ(212, y - 5, 7, C.poblacion, TINTA) + txt(224, y, "nacieron", { t: 14 }) + lin([0, y + 24], [24, y + 24], C.estimacion, 4.5) + txt(32, y + 29, "peso que lleva cada uno", { t: 14 }) + txt(W, y + 29, fijo(p, p % 1 ? 1 : 0), { a: "end", w: 600 }), {});
    cuenta(c.raiz, `= ${dato(m1, a)} × ${dato(m4, w)} / (${dato(m1, a)} + ${dato(m2, b)}) = <b>${fijo(p, 1)}</b>`);
    nota.textContent = `${b ? `Se reparte entre ${a + b}: los que ya existían.` : "Nadie se unió, y el peso queda igual."} ${z ? "Quien nació después no cuenta en la división, y lleva el mismo peso." : ""}`.trim();
  };
  c.dibuja(pinta);
};

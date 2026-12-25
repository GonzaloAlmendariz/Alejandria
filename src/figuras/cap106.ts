import { fijo } from "../comun/numeros";
import { C, casos, cuenta, dato, dice, el, filete, lin, mando, rec, svg, txt, type Figura } from "./kit";
import { conNotas } from "./notas";

const TINTA = `stroke="${C.tinta}" stroke-width="1.5"`;
type Lienzo = ReturnType<typeof svg>;
const pon = (s: Lienzo, W: number, H: number, d: string, o: Parameters<typeof conNotas>[3] = {}) => { const N = conNotas(W, H, d, o); s.pon(N.W, N.H, N.s); };
const rotulo = (W: number, y: number, t: string, z: string) => txt(0, y - 8, t, { w: 600 }) + txt(W, y - 8, z, { a: "end", w: 600 });
/** Barra de 0 a `max` con su rótulo y su cifra arriba. */
const barra = (W: number, y: number, v: number, max: number, t: string, z: string, color: string) => rotulo(W, y, t, z) + rec(0, y, W, 22, C.poblacion, filete) + rec(0, y, W * Math.min(1, Math.max(0, v / max)), 22, color);
const leyenda = (X: number, y: number, z: string, t: string) => rec(X, y - 11, 14, 14, z, TINTA) + txt(X + 20, y, t, { t: 14 });

/** Dos caminos para quien no puede contestar y cuánto se aleja cada uno de lo real. */
export const respuestaPorOtro: Figura = (c) => {
  let w = 10, D = 52, e = 10;
  const s = svg(c.raiz, "Resultado al excluir y al aceptar a un familiar, y valor real"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "No pueden contestar", letra: "w", min: 0, max: 40, paso: 5, valor: w, formato: (v) => `${v} %`, alMover: (v) => { w = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Diferencia con el resto", min: 0, max: 60, paso: 2, valor: D, alMover: (v) => { D = v; pinta(); } });
  const m3 = mando(g, { rotulo: "Error del familiar", letra: "e", min: 0, max: 30, paso: 2, valor: e, alMover: (v) => { e = v; pinta(); } });
  casos([m1, m2, m3], [["Caminar", [10, 52, 10]], ["Algo que no se ve", [10, 6, 20]], ["Muchos enfermos", [30, 52, 10]]]);
  const pinta = () => {
    const W = s.ancho(), real = 8 + (w * D) / 100, ac = real + (w * e) / 100, M = 45, X = (v: number) => (v / M) * W;
    pon(s, W, 196, barra(W, 26, 8, M, "Excluir a quien no puede", `${fijo(8, 1)} %`, C.muestra) + barra(W, 84, ac, M, "Aceptar al familiar", `${fijo(ac, 1)} %`, C.estimacion) + barra(W, 142, real, M, "Valor real", `${fijo(real, 1)} %`, C.real) + [26, 84].map((y) => lin([X(real), y], [X(real), y + 22], C.real, 4)).join("") + txt(0, 188, `Se desvían ${fijo((w * D) / 100, 1)} y ${fijo((w * e) / 100, 1)} puntos.`, { w: 600 }));
    cuenta(c.raiz, `= ${dato(m1, fijo(w / 100, 2))} × ${dato(m3, e)} = <b>${fijo((w * e) / 100, 2)}</b>`);
    nota.textContent = w === 0 ? "Todos pueden contestar: los dos caminos dan lo mismo." : e < D ? "Conviene aceptar: el familiar se equivoca menos que lo que se pierde al excluir." : e === D ? "Los dos caminos se desvían igual." : "Conviene excluir y decirlo: el error del familiar es mayor.";
  };
  c.dibuja(pinta);
};

/** Dos edades que piensan igual y lo que mide una encuesta leída en voz alta. */
export const encuestaMayores: Figura = (c) => {
  let m = 31, j = 14;
  const s = svg(c.raiz, "Preferencia medida en mayores y en jóvenes que piensan igual"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Efecto en mayores", letra: "r_m", min: 0, max: 40, paso: 1, valor: m, alMover: (v) => { m = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Efecto en jóvenes", letra: "r_j", min: 0, max: 40, paso: 1, valor: j, alMover: (v) => { j = v; pinta(); } });
  casos([m1, m2], [["La revisión", [31, 14]], ["Con tarjeta a la vista", [8, 8]], ["Sin efecto", [0, 0]]]);
  const pinta = () => {
    const W = s.ancho(), a = 40 + m / 2, b = 40 + j / 2, X = (v: number) => (v / 100) * W;
    pon(s, W, 190, txt(0, 14, "Prefieren la opción que se leyó al final", { w: 600 }) + barra(W, 52, a, 100, "Mayores", `${fijo(a, 1)} %`, C.estimacion) + barra(W, 110, b, 100, "Jóvenes", `${fijo(b, 1)} %`, C.muestra) + lin([X(40), 46], [X(40), 146], C.real, 3) + txt(X(40), 164, "40 %, lo real en los dos", { a: "middle", t: 13, w: 600 }));
    cuenta(c.raiz, `= 0 + (${dato(m1, m)} - ${dato(m2, j)}) / 2 = <b>${fijo((m - j) / 2, 1)}</b>`);
    nota.textContent = m === j ? "El orden mueve a los dos por igual, y entre edades no aparece ninguna diferencia." : `Piensan igual, y el cuadro muestra ${fijo(Math.abs(m - j) / 2, 1)} puntos de diferencia.`;
  };
  c.dibuja(pinta);
};

/** Cuarenta conglomerados y los que necesitan a alguien que hable la otra lengua. */
export const variasLenguas: Figura = (c) => {
  let p = 0.1, b = 12;
  const s = svg(c.raiz, "Conglomerados con al menos una entrevista en la otra lengua"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Viviendas que la prefieren", letra: "p", min: 0, max: 0.5, paso: 0.01, valor: p, formato: (v) => fijo(v, 2), alMover: (v) => { p = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Viviendas por conglomerado", letra: "b", min: 1, max: 30, paso: 1, valor: b, alMover: (v) => { b = v; pinta(); } });
  casos([m1, m2], [["El ejemplo", [0.1, 12]], ["Pocas la prefieren", [0.02, 12]], ["Conglomerado grande", [0.05, 30]]]);
  const pinta = () => {
    const W = s.ancho(), P = 1 - (1 - p) ** b, k = Math.round(40 * P), q = Math.min(30, W / 10);
    pon(s, W, 224, txt(0, 14, "40 conglomerados", { w: 600 }) + Array.from({ length: 40 }, (_, i) => rec((i % 10) * q, 26 + Math.floor(i / 10) * 26, q - 6, 20, i < k ? C.estimacion : C.poblacion, filete)).join("") + leyenda(0, 150, C.estimacion, "con al menos una") + leyenda(W / 2, 150, C.poblacion, "con ninguna") + barra(W, 190, P, 1, "Necesitan a alguien que la hable", `${fijo(100 * P, 0)} %`, C.estimacion));
    cuenta(c.raiz, `= 1 - (1 - ${dato(m1, fijo(p, 2))})<sup>${dato(m2, b)}</sup> = <b>${fijo(P, 3)}</b>`);
    nota.textContent = p === 0 ? "Nadie la prefiere." : `La prefieren ${fijo(100 * p, 0)} de cada 100 viviendas, y hace falta en ${k} de 40 conglomerados, si están repartidas al azar.`;
  };
  c.dibuja(pinta);
};

/** Tres grupos y la parte de cada uno que un modo de encuesta deja fuera. */
export const encuestaAccesible: Figura = (c) => {
  let a = 90, b = 0, d = 50;
  const s = svg(c.raiz, "Personas de tres grupos que no pueden contestar"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const p = (v: number) => `${v} %`;
  const m1 = mando(g, { rotulo: "Quedan fuera, no oyen", min: 0, max: 100, paso: 5, valor: a, formato: p, alMover: (v) => { a = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Quedan fuera, ven poco", min: 0, max: 100, paso: 5, valor: b, formato: p, alMover: (v) => { b = v; pinta(); } });
  const m3 = mando(g, { rotulo: "Quedan fuera, comprender", min: 0, max: 100, paso: 5, valor: d, formato: p, alMover: (v) => { d = v; pinta(); } });
  casos([m1, m2, m3], [["Solo teléfono", [90, 0, 50]], ["Solo página web", [20, 60, 60]], ["Cada quien elige", [20, 0, 50]]]);
  const pinta = () => {
    const W = s.ancho(), F = 0.02 * a + 0.03 * b + 0.02 * d, q = W / 3.1, fila = (y: number, n: number, v: number, t: string) => txt(0, y - 8, t, { w: 600 }) + txt(W, y - 8, `fuera, ${fijo((n * v) / 100, 1)} de ${n}`, { a: "end", w: 600 }) + rec(0, y, n * q, 24, C.poblacion, filete) + rec(0, y, (n * q * v) / 100, 24, C.muestra);
    pon(s, W, 262, txt(0, 14, "De cada 100 personas", { w: 600 }) + fila(50, 2, a, "No oyen") + fila(106, 3, b, "Ven poco") + fila(162, 2, d, "Comprender") + barra(W, 222, F, 7, "Fuera del total", `${fijo(F, 1)} %`, C.estimacion));
    cuenta(c.raiz, `= 0.02 × ${a} + 0.03 × ${b} + 0.02 × ${d} = <b>${fijo(F, 1)}</b>`);
    nota.textContent = F === 0 ? "Todos pueden contestar." : `Quedan fuera ${fijo((100 * F) / 7, 0)} de cada 100 personas de estos tres grupos.`;
  };
  c.dibuja(pinta);
};

/** Grupos de cinco viviendas y cuántos hacen falta para 600 entrevistas. */
export const encuestaMigrantes: Figura = (c) => {
  let p = 60, t = 90;
  const s = svg(c.raiz, "Grupos de cinco viviendas y las que terminan en entrevista"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const z = (v: number) => `${v} %`;
  const m1 = mando(g, { rotulo: "Aún vive alguien del grupo", letra: "p", min: 10, max: 100, paso: 5, valor: p, formato: z, alMover: (v) => { p = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Contesta", letra: "t", min: 30, max: 100, paso: 5, valor: t, formato: z, alMover: (v) => { t = v; pinta(); } });
  casos([m1, m2], [["El ejemplo", [60, 90]], ["Lista de hace un año", [45, 90]], ["Desconfianza", [60, 50]]]);
  const pinta = () => {
    const W = s.ancho(), por = (5 * p * t) / 10000, m = 600 / por, q = Math.min(26, W / 13), k = Math.round((60 * p) / 100), h = Math.round((60 * p * t) / 10000), paso = 7;
    const casa = (i: number) => { const v = (i * paso) % 60, gr = Math.floor(i / 5), x = (gr % 2) * (5 * q + 1.5 * q) + (i % 5) * q, y = 28 + Math.floor(gr / 2) * 26; return rec(x, y, q - 4, 20, v < h ? C.estimacion : v < k ? C.claro : C.poblacion, filete); };
    pon(s, W, 290, txt(0, 14, "12 grupos de cinco viviendas", { w: 600 }) + Array.from({ length: 60 }, (_, i) => casa(i)).join("") + leyenda(0, 206, C.estimacion, "contesta") + leyenda(W / 3, 206, C.claro, "no contesta") + leyenda((2 * W) / 3, 206, C.poblacion, "ya no vive") + barra(W, 250, por, 5, "Entrevistas por grupo", fijo(por, 2), C.estimacion));
    cuenta(c.raiz, `= 600 / (5 × ${dato(m1, fijo(p / 100, 2))} × ${dato(m2, fijo(t / 100, 2))}) = <b>${fijo(m, 1)}</b>`);
    nota.textContent = `Para 600 entrevistas se sortean ${Math.ceil(m - 1e-9)} grupos.`;
  };
  c.dibuja(pinta);
};

/** Un cuadro: ancho, penales que aceptan; alto, internos que aceptan. */
export const encuestaCarceles: Figura = (c) => {
  let a = 98, b = 70;
  const s = svg(c.raiz, "Parte de los internos que contesta, según penales e internos que aceptan"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const p = (v: number) => `${v} %`;
  const m1 = mando(g, { rotulo: "Penales que aceptan", min: 0, max: 100, paso: 1, valor: a, formato: p, alMover: (v) => { a = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Internos que aceptan", min: 0, max: 100, paso: 1, valor: b, formato: p, alMover: (v) => { b = v; pinta(); } });
  casos([m1, m2], [["Estados Unidos, 2016", [98, 70]], ["Pocos penales", [50, 70]], ["Mitad y mitad", [50, 50]]]);
  const pinta = () => {
    const W = s.ancho(), H = 130, y0 = 28, x = (a / 100) * W, h = (b / 100) * H, T = (a * b) / 10000;
    pon(s, W, y0 + H + 132, txt(0, 14, "Ancho: penales. Alto: internos.", { w: 600 }) + rec(0, y0, W, H, C.poblacion, filete) + rec(0, y0, x, H, C.claro) + rec(0, y0 + H - h, x, h, C.muestra) + leyenda(0, y0 + H + 26, C.muestra, "contestan") + leyenda(W / 3, y0 + H + 26, C.claro, "se niegan") + leyenda((2 * W) / 3, y0 + H + 26, C.poblacion, "sin entrada") + barra(W, y0 + H + 78, T, 1, "Respuesta final", `${fijo(100 * T, 1)} %`, C.estimacion));
    cuenta(c.raiz, `= ${fijo(a / 100, 2)} × ${fijo(b / 100, 2)} = <b>${fijo(T, 3)}</b>`);
    nota.textContent = a === 100 ? "Entraron a todos los penales: la respuesta es la de los internos." : `A ${100 - a} de cada 100 penales no se pudo entrar, y sus internos no tuvieron ocasión de contestar.`;
  };
  c.dibuja(pinta);
};

/** Población pequeña: cuántos contestan y el margen con la corrección. */
export const encuestaDirectivos: Figura = (c) => {
  let N = 300, r = 102;
  const s = svg(c.raiz, "Margen de error con y sin corrección por población pequeña"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Directivos en la lista", letra: "N", min: 50, max: 2000, paso: 10, valor: N, alMover: (v) => { N = v; if (r > N) r = N; pinta(); } });
  const m2 = mando(g, { rotulo: "Contestan", letra: "r", min: 10, max: 300, paso: 1, valor: r, alMover: (v) => { r = Math.min(v, N); pinta(); } });
  casos([m1, m2], [["El ejemplo", [300, 102]], ["Hospitales", [200, 80]], ["Muchos directivos", [2000, 102]]]);
  const pinta = () => {
    const W = s.ancho(), sin = 98 / Math.sqrt(r), con = sin * Math.sqrt(1 - r / N);
    pon(s, W, 214, barra(W, 26, r, N, "Contestan", `${r} de ${N}`, C.muestra) + barra(W, 92, sin, 35, "Margen sin corrección", `${fijo(sin, 1)} puntos`, C.claro) + barra(W, 158, con, 35, "Margen con corrección", `${fijo(con, 1)} puntos`, C.estimacion) + txt(0, 204, "Vale si los que faltan se parecen.", { t: 13 }));
    cuenta(c.raiz, `= 196 × (0.25 / ${dato(m2, r)} × (1 - ${dato(m2, r)} / ${dato(m1, N)}))<sup>0.5</sup> = <b>${fijo(con, 1)}</b>`);
    nota.textContent = r === N ? "Contestaron todos: no queda error por la muestra." : r / N < 0.1 ? "Contestó una parte pequeña de la lista, y la corrección casi no cambia nada." : `Ya contestó el ${fijo((100 * r) / N, 0)} % de la lista. La corrección quita ${fijo(sin - con, 1)} puntos.`;
  };
  c.dibuja(pinta);
};

/** Dos especialidades que contestan en distinta medida, sin pesos y con pesos. */
export const encuestaProfesionales: Figura = (c) => {
  let a = 40, b = 20;
  const s = svg(c.raiz, "Resultado sin pesos y con pesos cuando dos especialidades contestan distinto"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const p = (v: number) => `${v} %`;
  const m1 = mando(g, { rotulo: "Contestan los generales", min: 5, max: 100, paso: 5, valor: a, formato: p, alMover: (v) => { a = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Contestan los cirujanos", min: 5, max: 100, paso: 5, valor: b, formato: p, alMover: (v) => { b = v; pinta(); } });
  casos([m1, m2], [["El ejemplo", [40, 20]], ["Contestan igual", [30, 30]], ["Casi ningún cirujano", [60, 5]]]);
  const pinta = () => {
    const W = s.ancho(), x = 6 * a, y = 4 * b, sin = (x * 30 + y * 60) / (x + y), f = x / (x + y), franja = (Y: number, q: number, t: string) => txt(0, Y - 8, t, { w: 600 }) + rec(0, Y, W, 22, C.claro, filete) + rec(0, Y, q * W, 22, C.muestra);
    pon(s, W, 270, franja(26, 0.6, "A quiénes se invitó: 1000") + franja(78, f, `Quiénes contestaron: ${x + y}`) + leyenda(0, 124, C.muestra, "generales") + leyenda(W / 2, 124, C.claro, "cirujanos") + barra(W, 170, sin, 100, "Más de 60 horas, sin pesos", `${fijo(sin, 1)} %`, C.poblacion) + rec(0, 170, (sin / 100) * W, 22, C.claro) + barra(W, 230, 42, 100, "Con pesos", "42 %", C.estimacion));
    cuenta(c.raiz, `= (${x} × 30 + ${y} × 60) / (${x} + ${y}) = <b>${fijo(sin, 1)}</b>`);
    nota.textContent = a === b ? "Contestan en igual medida, y los pesos no cambian el resultado." : `Sin pesos el resultado se aleja ${fijo(Math.abs(42 - sin), 1)} puntos. Cada cirujano pesa ${fijo(100 / b, 1)} y cada general, ${fijo(100 / a, 1)}.`;
  };
  c.dibuja(pinta);
};

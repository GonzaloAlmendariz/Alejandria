import { fijo, num } from "../comun/numeros";
import { C, casos, circ, cuenta, dato, dice, el, elige, filete, lin, mando, quebrada, rec, svg, txt, type Figura, type P2 } from "./kit";
import { parte } from "./notas";

const pc = (v: number) => `${Math.round(v * 100)} %`;
const uno = (v: number) => Math.round(v * 10) / 10;
const dos = (v: number) => Math.round(v * 100) / 100;
/** Un texto en varias líneas dentro de un ancho. */
const parrafo = (x: number, y: number, t: string, ancho: number, o: Parameters<typeof txt>[3] = {}) => parte(t, Math.max(8, Math.floor(ancho / 8.2))).map((l, i) => txt(x, y + i * 20, l, o)).join("");

/** Veinticuatro meses con sus límites: sin cambio y con un cambio desde el mes 13. */
const PASOS = [-0.5, 0.7, -0.8, 0.4, -0.2, 1, 0.1, -1.1, 0.4, -0.2, 0.7, -0.5, 0.3, -0.9, 0.6, -0.1, 0.9, -0.6, 0.2, -1.2, 0.5, 0, 0.8, -0.4];
export const graficoControl: Figura = (c) => {
  let m = 64, r = 3.6, cambio = 0;
  elige(c.raiz, [[0, "Nada cambió"], [4, "Mejoró un poco"], [13, "Mejoró mucho"]], cambio, (v) => { cambio = v; pinta(); }, "Lo que pasó desde el mes 13");
  const s = svg(c.raiz, "Indicador de veinticuatro meses con su promedio y sus límites"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const mm = mando(g, { rotulo: "Promedio", letra: "bar(x)", min: 40, max: 75, paso: 1, valor: m, alMover: (v) => { m = v; pinta(); } });
  const mr = mando(g, { rotulo: "Cambio medio de un mes a otro", letra: "bar(R)", min: 1, max: 6, paso: 0.2, valor: r, formato: (v) => num(uno(v), 1), alMover: (v) => { r = uno(v); pinta(); } });
  const pinta = () => {
    const W = s.ancho(), H = 220, sg = r / 1.128, l = 2.66 * r, V = PASOS.map((z, i) => m + z * sg + (i >= 12 ? cambio : 0)), x0 = 40, X = (i: number) => x0 + 8 + (i / 23) * (W - x0 - 22), Y = (v: number) => H / 2 - ((v - m) / 24) * (H / 2 - 8), recorta = (v: number) => Math.max(m - 23, Math.min(m + 23, v)), fuera = V.map((v) => Math.abs(v - m) > l);
    let seg = 0, racha = 0; V.forEach((v, i) => { seg = i && Math.sign(v - m) === Math.sign(V[i - 1] - m) ? seg + 1 : 1; racha = Math.max(racha, seg); });
    s.pon(W, H + 22, [m + l, m - l].map((v) => lin([x0, Y(v)], [W - 4, Y(v)], C.estimacion, 3) + txt(x0 - 6, Y(v) + 5, num(uno(v), 1), { a: "end", t: 14 })).join("") + lin([x0, Y(m)], [W - 4, Y(m)], C.tinta, 1.8, 'stroke-dasharray="5 6"') + txt(x0 - 6, Y(m) + 5, m, { a: "end", t: 14 }) + quebrada(V.map((v, i): P2 => [X(i), Y(recorta(v))]), C.tinta, 2.6) + V.map((v, i) => circ(X(i), Y(recorta(v)), fuera[i] ? 7.5 : 5, fuera[i] ? C.muestra : C.poblacion, filete)).join("") + lin([(X(11) + X(12)) / 2, 8], [(X(11) + X(12)) / 2, H - 4], C.tinta, 1.4, 'stroke-dasharray="2 6"') + txt(X(0), H + 17, "mes 1", { t: 14 }) + txt(X(12), H + 17, "mes 13", { t: 14 }) + txt(W - 4, H + 17, "mes 24", { a: "end", t: 14 }));
    cuenta(c.raiz, `= ${dato(mm, m)} + 2.66 × ${dato(mr, num(r, 1))} = <b>${num(uno(m + l), 1)}</b>`);
    const nf = fuera.filter(Boolean).length;
    nota.textContent = `${nf ? `${nf === 1 ? "Un mes sale" : `${nf} meses salen`} de los límites, en negro.` : "Ningún mes sale de los límites."} ${racha >= 8 ? `Hay ${racha} seguidos del mismo lado: el proceso cambió.` : nf ? "Es señal de que algo distinto pasó." : cambio ? "El cambio es chico frente a lo que varía cada mes, y todavía no se distingue." : "Las subidas y bajadas son las de siempre."}`;
  };
  casos([mm, mr], [["El ejemplo", [64, 3.6]], ["Varía poco", [64, 1.4]], ["Varía mucho", [64, 6]]]);
  c.dibuja(pinta);
};

/** Cien hogares: a quién llega un programa con tantos cupos como pobres. */
export const focalizarOTodos: Figura = (c) => {
  let p = 0.3, f = 0.3;
  const s = svg(c.raiz, "Cien hogares, pobres y no pobres, atendidos y no atendidos"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const mp = mando(g, { rotulo: "Hogares pobres", letra: "p", min: 0.1, max: 0.9, paso: 0.05, valor: p, formato: pc, alMover: (v) => { p = dos(v); pinta(); } });
  const mf = mando(g, { rotulo: "Filtración", letra: "L", min: 0, max: 0.8, paso: 0.05, valor: f, formato: pc, alMover: (v) => { f = dos(v); pinta(); } });
  const pinta = () => {
    const W = s.ancho(), n = Math.round(p * 100), malos = Math.min(Math.round(f * n), 100 - n), q = Math.min(26, (W - 8) / 20), x0 = (W - 20 * q) / 2, v = (1 - f) / p;
    s.pon(W, 5 * q + 62, [...Array(100)].map((_, i) => { const x = x0 + (Math.floor(i / 5) + 0.5) * q, y = (i % 5 + 0.5) * q, pobre = i < n, at = pobre ? i < n - malos : i < n + malos; return pobre ? circ(x, y, q * 0.38, at ? C.muestra : C.poblacion, filete) : at ? circ(x, y, q * 0.38, C.estimacion, filete) : circ(x, y, q * 0.13, C.tinta); }).join("") + [[C.muestra, "pobre atendido"], [C.poblacion, "pobre sin nada"], [C.estimacion, "no pobre atendido"]].map(([col, t], i) => { const dx = W < 420 ? (i % 2) * (W / 2) : i * (W / 3), dy = 5 * q + 22 + (W < 420 ? Math.floor(i / 2) * 26 : 0); return circ(12 + dx, dy, 7, col, filete) + txt(26 + dx, dy + 5, t, { t: 14 }); }).join(""));
    cuenta(c.raiz, `= (1 − ${dato(mf, fijo(f))}) / ${dato(mp, fijo(p))} = <b>${fijo(v)}</b>`);
    nota.textContent = `Hay ${n} cupos y ${n} hogares pobres. ${malos} ${malos === 1 ? "cupo va" : "cupos van"} a quien no es pobre, y ${malos === 1 ? "un pobre se queda" : `${malos} pobres se quedan`} sin nada. ${v < 1 ? "Llega menos a los pobres que dando a todos." : `Llega ${num(uno(v), 1)} veces lo que llegaría dando a todos.`}`;
  };
  casos([mp, mf], [["El ejemplo", [0.3, 0.3]], ["Casi todos pobres", [0.85, 0.15]], ["Mal elegidos", [0.3, 0.7]]]);
  c.dibuja(pinta);
};

/** La línea que ya venía y la que se le pide al programa. */
export const fijarMeta: Figura = (c) => {
  let b = 52, r = 3, t = 3;
  const s = svg(c.raiz, "Recorrido hasta la meta, con y sin programa"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const mb = mando(g, { rotulo: "Valor de hoy", letra: "b", min: 20, max: 80, paso: 1, valor: b, alMover: (v) => { b = v; pinta(); } });
  const mr = mando(g, { rotulo: "Mejora por año", letra: "r", min: 0, max: 8, paso: 0.5, valor: r, formato: (v) => num(v, 1), alMover: (v) => { r = v; pinta(); } });
  const mt = mando(g, { rotulo: "Años", letra: "t", min: 1, max: 6, paso: 1, valor: t, alMover: (v) => { t = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), H = 214, meta = b + r * t, X = (a: number) => 46 + (a / t) * (W - 122), alto = Math.max(12, r * t, t), Y = (v: number) => H - 44 - ((v - b) / alto) * (H - 72), x = X(t);
    s.pon(W, H, [...Array(t + 1)].map((_, a) => txt(X(a), H - 6, a === 0 ? "hoy" : `año ${a}`, { a: "middle", t: 14 })).filter((_, a) => t < 5 || W > 420 || a % 2 === 0).join("") + lin([X(0), H - 26], [x, H - 26], C.tinta, 1.6) + quebrada([[X(0), Y(b)], [x, Y(b + t)]], "#fff", 5, 'stroke-dasharray="9 7"') + quebrada([[X(0), Y(b)], [x, Y(meta)]], C.estimacion, 5) + circ(X(0), Y(b), 7, C.muestra) + txt(X(0) - 12, Y(b) + 5, b, { a: "end", w: 600 }) + circ(x, Y(meta), 8, C.estimacion, filete) + txt(x + 14, Y(meta) + 6, `${num(uno(meta), 1)} %`, { w: 700, t: 17 }) + (Math.abs(Y(meta) - Y(b + t)) > 22 ? txt(x + 14, Y(b + t) + 5, `${b + t} %`) : ""));
    cuenta(c.raiz, `= ${dato(mb, b)} + ${dato(mr, num(r, 1))} × ${dato(mt, t)} = <b>${num(uno(meta), 1)}</b>`);
    nota.textContent = `En azul, la meta. En blanco, a donde se llegaría sin programa si ya sube 1 punto por año. ${meta > 100 ? "Pasa de 100 %: no es una meta posible." : r > 1 ? `Al programa se le piden ${num(uno(meta - b - t), 1)} puntos.` : "Esta meta no le pide nada al programa."}${meta > 90 && meta <= 100 ? " Cerca del tope se avanza más lento." : ""}`;
  };
  casos([mb, mr, mt], [["El ejemplo", [52, 3, 3]], ["Lo que ya venía", [52, 1, 3]], ["Demasiado", [80, 8, 4]]]);
  c.dibuja(pinta);
};

/** Tiempos de llegada con una meta de 8 minutos: mejora verdadera y tiempos corregidos. */
export const trampasMeta: Figura = (c) => {
  let k = 0;
  elige(c.raiz, [[0, "Antes de la meta"], [1, "Llegan antes"], [2, "Se corrige la hora"], [3, "Se cambia el total"]], k, (v) => { k = v; pinta(); }, "Lo que ocurrió");
  const D = [[1, 3, 5, 8, 10, 12, 11, 10, 9, 8, 7, 6, 4, 3, 2, 1], [3, 6, 9, 13, 14, 12, 10, 8, 7, 5, 4, 3, 2, 2, 1, 1], [1, 3, 5, 8, 10, 12, 16, 20, 2, 3, 5, 6, 4, 3, 2, 0], [1, 3, 5, 8, 10, 12, 11, 10, 5, 4, 3, 3, 2, 1, 1, 1]];
  const s = svg(c.raiz, "Emergencias según los minutos que tardó la ambulancia"), nota = dice(c.raiz);
  const T = ["Es la forma natural: nada especial ocurre en el minuto 8.", "Todo el dibujo se corre a la izquierda. Es una mejora verdadera.", "Se amontonan casos justo antes del minuto 8 y queda un hueco después.", "Veinte llamadas tardías pasaron a \"no graves\". Los tiempos buenos son los mismos de antes."];
  const pinta = () => {
    const W = s.ancho(), H = 206, z = (W - 6) / 16, d = D[k], n = d.reduce((a, b) => a + b, 0), ok = d.slice(0, 8).reduce((a, b) => a + b, 0);
    s.pon(W, H + 22, d.map((v, i) => rec(3 + i * z + 1.5, H - 22 - v * 8, z - 3, v * 8, i < 8 ? C.muestra : C.poblacion, filete) + (i % 2 || W > 420 ? txt(3 + (i + 0.5) * z, H - 4, i + 1, { a: "middle", t: 13 }) : "")).join("") + lin([3 + 8 * z, 4], [3 + 8 * z, H - 20], C.estimacion, 4) + txt(3 + 8 * z + 9, 18, "meta: 8 minutos", { w: 600 }) + txt(W / 2, H + 17, "minutos hasta llegar", { a: "middle", t: 14 }));
    nota.textContent = `A tiempo: ${ok} de ${n}, el ${pc(ok / n)}. ${T[k]}`;
  };
  c.dibuja(pinta);
};

/** Lo informado y lo contado, y qué le hace al total de la región. */
export const verificarRegistros: Figura = (c) => {
  let a = 342, b = 400;
  const s = svg(c.raiz, "Atenciones informadas y contadas en la muestra de centros"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const ma = mando(g, { rotulo: "Contado en los cuadernos", min: 200, max: 500, paso: 2, valor: a, alMover: (v) => { a = v; pinta(); } });
  const mb = mando(g, { rotulo: "Informado", min: 200, max: 500, paso: 2, valor: b, alMover: (v) => { b = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), f = a / b, z = (W - 70) / 500, y = (i: number) => i * 58, k = (W - 70) / 12500;
    s.pon(W, 4 * 58 + 4, ([["Informado, en la muestra", b, C.poblacion, z], ["Contado, en la muestra", a, C.muestra, z], ["Informado, toda la región", 5000, C.poblacion, k], ["Estimado, toda la región", 5000 * f, C.estimacion, k]] as [string, number, string, number][]).map(([t, v, col, e], i) => txt(2, y(i) + 17, t, { w: 600 }) + rec(4, y(i) + 25, v * e, 22, col, filete) + txt(v * e + 12, y(i) + 42, num(Math.round(v), 0), { w: 600 })).join(""));
    cuenta(c.raiz, `= ${dato(ma, a)} / ${dato(mb, b)} = <b>${num(Math.round(f * 1000) / 1000, 3)}</b>`);
    nota.textContent = f < 0.9 ? "Se informó de más: por cada 100 informadas se encuentran menos de 90." : f > 1.1 ? "Se informó de menos: en los cuadernos hay bastante más de lo que se envió." : "La diferencia está dentro de lo que se suele aceptar, entre 0.9 y 1.1.";
  };
  casos([ma, mb], [["El ejemplo", [342, 400]], ["Coinciden", [396, 400]], ["Informan de menos", [460, 400]]]);
  c.dibuja(pinta);
};

/** El mismo número, solo y con compañía. */
export const tablero: Figura = (c) => {
  let k = 0;
  elige(c.raiz, [[0, "Solo"], [1, "Con su meta"], [2, "Con su historia"], [3, "Con sus distritos"]], k, (v) => { k = v; pinta(); }, "Con qué se compara");
  const s = svg(c.raiz, "La cobertura de un mes, comparada de distintas maneras"), nota = dice(c.raiz), H = [57, 60, 55, 59, 61, 56, 58, 60, 57, 59, 56, 58];
  const T = ["58 %. No hay manera de saber si es bueno.", "Faltan 7 puntos. No se sabe si va subiendo o si siempre estuvo ahí.", "Doce meses entre 55 y 61. No sube ni baja: con lo mismo de siempre no se llegará a 65.", "La distancia está en el distrito B, que tiene cuatro de cada cinco niños. Ya se sabe dónde mirar."];
  const pinta = () => {
    const W = s.ancho(), X = (v: number) => 4 + (v / 100) * (W - 60), barra = (y: number, v: number, col: string, h: number) => rec(4, y, X(v) - 4, h, col, filete);
    const dib = k === 0 ? txt(W / 2, 118, "58 %", { a: "middle", w: 700, t: 74 }) : k === 1 ? txt(4, 60, "58 %", { w: 700, t: 34 }) + barra(84, 58, C.muestra, 40) + lin([X(65), 74], [X(65), 134], C.estimacion, 6) + txt(X(65), 154, "meta: 65 %", { a: "middle", w: 600 }) : k === 2 ? (() => { const x = (i: number) => 12 + (i / 11) * (W - 72), y = (v: number) => 170 - (v - 50) * 8.5; return lin([12, y(65)], [W - 56, y(65)], C.estimacion, 4) + txt(W - 48, y(65) + 5, "65", { w: 600 }) + quebrada(H.map((v, i): P2 => [x(i), y(v)]), C.tinta, 4) + circ(x(11), y(58), 8, C.muestra) + txt(W - 44, y(58) + 6, "58", { w: 700, t: 17 }) + txt(12, 192, "hace un año", { t: 14 }) + txt(x(11), 192, "hoy", { a: "middle", t: 14 }); })() : ([["Distrito A, 1000 niños", 90, 16], ["Distrito B, 4000 niños", 50, 64]] as [string, number, number][]).map(([t, v, h], i) => txt(4, i * 72 + 22, t, { w: 600 }) + barra(i * 72 + 32, v, i ? C.muestra : C.poblacion, h) + txt(X(v) + 10, i * 72 + 32 + h / 2 + 6, `${v} %`, { w: 700 })).join("");
    s.pon(W, 200, dib);
    nota.textContent = T[k];
  };
  c.dibuja(pinta);
};

/** Cinco clases de dato: qué responden y qué decisión permiten. */
export const queSeguir: Figura = (c) => {
  const D: [string, string, string, string][] = [["Dinero", "¿Cuánto cuesta cada tutoría dictada?", "S/ 42 por alumno al mes", "Juntar grupos chicos en los colegios donde cuesta el doble"], ["Actividades", "¿Se hizo lo previsto?", "17 de 20 sesiones", "Reponer las tres que faltan antes del examen"], ["Llegada", "¿Vienen los que tenían que venir?", "6 de cada 10 ya aprobaban", "Cambiar la forma de invitar"], ["Uso", "¿Terminan? ¿Vuelven?", "La mitad deja de venir al segundo mes", "Llamar a quien falta dos veces seguidas"], ["Opinión", "¿Qué cambiarían?", "El horario choca con la comida", "Empezar media hora después"]];
  let k = 3;
  elige(c.raiz, D.map(([t], i) => [i, t] as const), k, (v) => { k = v; pinta(); }, "Clase de dato");
  const s = svg(c.raiz, "Una clase de dato, lo que muestra y la decisión que permite"), nota = dice(c.raiz);
  const pinta = () => {
    const W = s.ancho(), [, q, v, dec] = D[k], caja = (y: number, h: number, col: string, rot: string, t: string, tinta: string) => rec(4, y, W - 8, h, col, filete) + txt(18, y + 24, rot, { w: 700, color: tinta, t: 14 }) + parrafo(18, y + 48, t, W - 40, { color: tinta, w: 600 });
    s.pon(W, 252, caja(2, 74, C.poblacion, "Pregunta", q, C.tinta) + lin([W / 2, 76], [W / 2, 88], C.tinta, 4) + caja(88, 74, C.poblacion, "Lo que se ve", v, C.tinta) + lin([W / 2, 162], [W / 2, 174], C.tinta, 4) + caja(174, 76, C.muestra, "Lo que se decide", dec, "#fff"));
    nota.textContent = "Un programa de tutoría, con datos inventados. Si no se puede llenar la última caja, el dato no hace falta.";
  };
  c.dibuja(pinta);
};

/** Tres zonas con su decisión, escritas antes de ver el dato. */
export const reunionDecidir: Figura = (c) => {
  let v = 600;
  const s = svg(c.raiz, "Inscritos hoy frente a lo previsto, con la decisión de cada zona"), nota = dice(c.raiz);
  const m = mando(c.raiz, { rotulo: "Inscritos hoy, de 800 previstos", min: 320, max: 880, paso: 20, valor: v, alMover: (x) => { v = x; pinta(); } });
  const Z: [number, number, string, string][] = [[0.4, 0.7, "Se detiene", "Se detiene la compra de materiales y se revisa el plan."], [0.7, 0.9, "Se ajusta", "La coordinación propone un cambio en dos semanas."], [0.9, 1.1, "Se sigue", "Se sigue igual."]];
  const pinta = () => {
    const W = s.ancho(), p = v / 800, X = (q: number) => 4 + ((q - 0.4) / 0.7) * (W - 8), i = p < 0.7 ? 0 : p < 0.9 ? 1 : 2;
    s.pon(W, 158, Z.map(([a, b, t], j) => rec(X(a), 58, X(b) - X(a), 58, j === i ? C.muestra : C.poblacion, filete) + txt((X(a) + X(b)) / 2, 93, t, { a: "middle", w: 700, color: j === i ? "#fff" : C.tinta, t: W < 420 ? 14 : 17 })).join("") + [0.7, 0.9].map((q) => txt(X(q), 138, pc(q), { a: "middle", t: 14 })).join("") + lin([X(p), 32], [X(p), 122], C.estimacion, 6) + txt(Math.max(30, Math.min(W - 34, X(p))), 22, pc(p), { a: "middle", w: 700, t: 19 }));
    nota.textContent = `${v} de 800: ${pc(p)} de lo previsto a esta fecha. ${Z[i][3]} Los cortes se escribieron antes de conocer el dato.`;
  };
  casos([m], [["El ejemplo", [600]], ["Va muy atrás", [480]], ["Va bien", [760]]]);
  c.dibuja(pinta);
};

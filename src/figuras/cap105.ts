import { fijo, num } from "../comun/numeros";
import { C, casos, circ, cuenta, dato, dice, el, filete, lin, mando, rec, svg, txt, type Figura } from "./kit";
import { conNotas } from "./notas";

const TINTA = `stroke="${C.tinta}" stroke-width="1.5"`;
type Lienzo = ReturnType<typeof svg>;
const pon = (s: Lienzo, W: number, H: number, d: string, o: Parameters<typeof conNotas>[3] = {}) => { const N = conNotas(W, H, d, o); s.pon(N.W, N.H, N.s); };
const rotulo = (W: number, y: number, t: string, z: string) => txt(0, y - 8, t, { w: 600 }) + txt(W, y - 8, z, { a: "end", w: 600 });
/** Barra de 0 a `max` con su rótulo y su cifra arriba. */
const barra = (W: number, y: number, v: number, max: number, t: string, z: string, color: string) => rotulo(W, y, t, z) + rec(0, y, W, 22, C.poblacion, filete) + rec(0, y, W * Math.min(1, Math.max(0, v / max)), 22, color);
const leyenda = (X: number, y: number, z: string, t: string) => rec(X, y - 11, 14, 14, z, TINTA) + txt(X + 20, y, t, { t: 14 });

/** Tres problemas, quiénes tropiezan y la probabilidad de haberlos visto. */
export const usuariosPrueba: Figura = (c) => {
  let n = 5, p = 0.1;
  const s = svg(c.raiz, "Probabilidad de ver un problema según el número de personas"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Personas que se prueban", letra: "n", min: 1, max: 30, paso: 1, valor: n, alMover: (v) => { n = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Probabilidad de tropezar", letra: "p", min: 0.05, max: 0.6, paso: 0.05, valor: p, formato: (v) => fijo(v, 2), alMover: (v) => { p = v; pinta(); } });
  casos([m1, m2], [["Problema raro", [5, 0.1]], ["Problema común", [5, 0.3]], ["Raro, con quince", [15, 0.1]]]);
  const pinta = () => {
    const W = s.ancho(), H = 180, y0 = 28, x0 = 34, X = (v: number) => x0 + (v / 30) * (W - x0 - 8), Y = (v: number) => y0 + H * (1 - v), f = (q: number, k: number) => 1 - (1 - q) ** k, P = f(p, n);
    const cur = (q: number, col: string, w: number) => `<polyline points="${Array.from({ length: 31 }, (_, i) => `${X(i)},${Y(f(q, i))}`).join(" ")}" fill="none" stroke="${col}" stroke-width="${w}"/>`;
    pon(s, W, y0 + H + 122, txt(0, 14, "Probabilidad de verlo al menos una vez", { w: 600 }) + rec(x0, y0, W - x0 - 8, H, C.poblacion, filete) + lin([x0, Y(0.8)], [W - 8, Y(0.8)], C.claro, 2, 'stroke-dasharray="6 4"') + cur(0.31, C.claro, 3) + cur(p, C.estimacion, 4) + lin([X(n), Y(0)], [X(n), Y(P)], C.tinta, 2, 'stroke-dasharray="6 4"') + circ(X(n), Y(P), 7, C.estimacion, TINTA) + [0, 50, 100].map((v) => txt(x0 - 6, Y(v / 100) + 5, v, { a: "end", t: 13 })).join("") + [0, 10, 20, 30].map((v) => txt(X(v), y0 + H + 18, v, { a: "middle", t: 13 })).join("") + txt(0, y0 + H + 42, "Celeste: la regla de los cinco, con 0.31.", { t: 13 }) + barra(W, y0 + H + 78, P, 1, "Se ve", `${fijo(100 * P, 0)} %`, C.estimacion));
    cuenta(c.raiz, `= 1 - (1 - ${dato(m2, fijo(p, 2))})<sup>${dato(m1, n)}</sup> = <b>${fijo(P, 3)}</b>`);
    const falta = Math.ceil(Math.log(0.2) / Math.log(1 - p) - 1e-9);
    nota.textContent = P >= 0.8 ? `Con ${n} ${n === 1 ? "persona" : "personas"} es muy probable verlo.` : `Se escapa ${fijo(100 * (1 - P), 0)} de cada 100 veces. Para llegar a 80 % hacen falta ${falta} personas.`;
  };
  c.dibuja(pinta);
};

/** Quién logró la tarea y el intervalo con dos y dos agregados. */
export const exitoTarea: Figura = (c) => {
  let n = 10, x = 8;
  const s = svg(c.raiz, "Personas que lograron la tarea y el intervalo de 95 %"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Personas", min: 3, max: 40, paso: 1, valor: n, alMover: (v) => { n = v; if (x > n) x = n; pinta(); } });
  const m2 = mando(g, { rotulo: "Lo lograron", min: 0, max: 40, paso: 1, valor: x, alMover: (v) => { x = v; pinta(); } });
  casos([m1, m2], [["Ocho de diez", [10, 8]], ["Cinco de cinco", [5, 5]], ["32 de 40", [40, 32]]]);
  const pinta = () => {
    const W = s.ancho(), k = Math.min(x, n), q = (k + 2) / (n + 4), m = 1.96 * Math.sqrt((q * (1 - q)) / (n + 4)), a = Math.max(0, q - m), b = Math.min(1, q + m), d = Math.min(26, W / 10), f = Math.ceil(n / 10), y1 = 26 + f * 28;
    pon(s, W, y1 + 104, txt(0, 14, `Lo lograron ${k} de ${n}`, { w: 600 }) + Array.from({ length: n }, (_, i) => circ(12 + (i % 10) * d, 38 + Math.floor(i / 10) * 28, 9, i < k ? C.muestra : C.poblacion, filete)).join("") + txt(0, y1 + 24, "En la población", { w: 600 }) + txt(W, y1 + 24, `de ${fijo(100 * a, 0)} a ${fijo(100 * b, 0)} %`, { a: "end", w: 600 }) + rec(0, y1 + 34, W, 28, C.poblacion, filete) + rec(a * W, y1 + 34, (b - a) * W, 28, C.claro) + lin([(k / n) * W, y1 + 28], [(k / n) * W, y1 + 68], C.estimacion, 5) + [0, 50, 100].map((v) => txt((v * W) / 100, y1 + 86, `${v} %`, { a: v === 0 ? "start" : v === 100 ? "end" : "middle", t: 13 })).join(""));
    cuenta(c.raiz, `= (${k} + 1) / (${n} + 2) = <b>${fijo((k + 1) / (n + 2), 3)}</b>`);
    nota.textContent = k === n ? `Lo lograron todas. Se estima ${fijo((100 * (n + 1)) / (n + 2), 0)} %, no 100.` : `El intervalo mide ${fijo(100 * (b - a), 0)} puntos de lado a lado.`;
  };
  c.dibuja(pinta);
};

/** Cinco tiempos, uno que se puede alargar, y tres promedios. */
export const tiempoTarea: Figura = (c) => {
  let u = 200;
  const s = svg(c.raiz, "Tiempos de cinco personas y tres maneras de resumirlos"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Segundos de la más lenta", min: 50, max: 400, paso: 10, valor: u, alMover: (v) => { u = v; pinta(); } });
  casos([m1], [["El ejemplo", [200]], ["Sin nadie trabado", [60]], ["Muy trabada", [400]]]);
  const pinta = () => {
    const t = [20, 30, 40, 50, u], W = s.ancho(), X = (v: number) => (v / 470) * W, G = (1.2e6 * u) ** (1 / 5), m = (140 + u) / 5;
    pon(s, W, 300, txt(0, 14, "Segundos de cada persona", { w: 600 }) + t.map((v, i) => rec(0, 26 + i * 22, X(v), 16, C.muestra) + txt(X(v) + 6, 39 + i * 22, v, { t: 13, w: 600 })).join("") + barra(W, 166, 40, 470, "Mediana", "40", C.claro) + barra(W, 216, G, 470, "Media geométrica", fijo(G, 1), C.estimacion) + barra(W, 266, m, 470, "Promedio simple", fijo(m, 1), C.claro));
    cuenta(c.raiz, `= (20 × 30 × 40 × 50 × ${u})<sup>1/5</sup> = <b>${fijo(G, 1)}</b>`);
    nota.textContent = `${t.filter((v) => v < m).length} de 5 personas tardaron menos que el promedio simple. La media geométrica se mueve menos con la más lenta.`;
  };
  c.dibuja(pinta);
};

/** Diez respuestas, los puntos de cada una y el puntaje. */
export const escalaSus: Figura = (c) => {
  let a = 4, b = 2;
  const s = svg(c.raiz, "Puntos de cada frase del SUS y puntaje de 0 a 100"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Respuesta a las frases a favor", min: 1, max: 5, paso: 1, valor: a, alMover: (v) => { a = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Respuesta a las frases en contra", min: 1, max: 5, paso: 1, valor: b, alMover: (v) => { b = v; pinta(); } });
  casos([m1, m2], [["Buena opinión", [4, 2]], ["Marca 3 en todo", [3, 3]], ["Marca 5 en todo", [5, 5]]]);
  const pinta = () => {
    const W = s.ancho(), w = W / 10, H = 90, y0 = 28, v = 2.5 * (5 * (a - 1) + 5 * (5 - b)), X = (q: number) => (q * W) / 100;
    pon(s, W, y0 + H + 142, txt(0, 14, "Puntos de cada frase, de 0 a 4", { w: 600 }) + rec(0, y0, W, H, C.poblacion, filete) + Array.from({ length: 10 }, (_, i) => { const p = i % 2 ? 5 - b : a - 1, h = (p * H) / 4; return rec(i * w + 3, y0 + H - h, w - 6, h, i % 2 ? C.claro : C.muestra) + txt(i * w + w / 2, y0 + H + 16, i + 1, { a: "middle", t: 13 }); }).join("") + leyenda(0, y0 + H + 40, C.muestra, "a favor") + leyenda(W / 2, y0 + H + 40, C.claro, "en contra, volteadas") + barra(W, y0 + H + 82, v, 100, "Puntaje SUS", num(v), C.estimacion) + lin([X(68), y0 + H + 76], [X(68), y0 + H + 112], C.tinta, 3) + txt(X(68), y0 + H + 130, "bueno desde 68", { a: "middle", t: 13, w: 600 }));
    cuenta(c.raiz, `= 2.5 × (5 × (${a} - 1) + 5 × (5 - ${b})) = <b>${v}</b>`);
    nota.textContent = a === b ? `Marcó ${a} en frases contrarias. Da 50 siempre, y conviene revisar si leyó.` : v >= 68 ? "Es una buena opinión. Falta saber si pudo terminar." : "La opinión es baja. El puntaje no dice por qué.";
  };
  c.dibuja(pinta);
};

/** Personas que llegan directo, con vueltas y las que no llegan. */
export const pruebaArbol: Figura = (c) => {
  let d = 18, v = 10;
  const s = svg(c.raiz, "Cuarenta personas que buscan un trámite en un menú"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Llegan directo", min: 0, max: 20, paso: 1, valor: d, alMover: (x) => { d = x; pinta(); } });
  const m2 = mando(g, { rotulo: "Llegan con vueltas", min: 0, max: 20, paso: 1, valor: v, alMover: (x) => { v = x; pinta(); } });
  casos([m1, m2], [["El ejemplo", [18, 10]], ["Buscan en varios sitios", [6, 20]], ["Seguras y equivocadas", [6, 2]]]);
  const pinta = () => {
    const W = s.ancho(), q = Math.min(30, W / 10), e = (d + v) / 40;
    pon(s, W, 306, txt(0, 14, "40 personas buscan dónde pagar", { w: 600 }) + Array.from({ length: 40 }, (_, i) => circ(12 + (i % 10) * q, 40 + Math.floor(i / 10) * 28, 10, i < d ? C.muestra : i < d + v ? C.claro : C.poblacion, filete)).join("") + leyenda(0, 160, C.muestra, "directo") + leyenda(W / 3, 160, C.claro, "con vueltas") + leyenda((2 * W) / 3, 160, C.poblacion, "no llegan") + barra(W, 202, e, 1, "Éxito", `${fijo(100 * e, 0)} %`, C.estimacion) + barra(W, 258, d / 40, 1, "Éxito directo", `${fijo((100 * d) / 40, 0)} %`, C.muestra));
    cuenta(c.raiz, `= (${d} + ${v}) / 40 = <b>${fijo(e, 3)}</b>`);
    nota.textContent = e < 0.5 ? "La mayoría termina en otro lugar: un nombre del menú engaña o no dice nada." : v > d ? "Se encuentra, pero buscando en varios sitios." : "La mayoría llega, y casi siempre a la primera.";
  };
  c.dibuja(pinta);
};

/** Mil personas y tres pasos. */
export const embudoPasos: Figura = (c) => {
  let a = 80, b = 50, d = 90;
  const s = svg(c.raiz, "Personas que quedan después de cada paso de un trámite"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const p = (v: number) => `${v} %`;
  const m1 = mando(g, { rotulo: "Pasan los datos", min: 10, max: 100, paso: 5, valor: a, formato: p, alMover: (v) => { a = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Pasan los documentos", min: 10, max: 100, paso: 5, valor: b, formato: p, alMover: (v) => { b = v; pinta(); } });
  const m3 = mando(g, { rotulo: "Pasan el pago", min: 10, max: 100, paso: 5, valor: d, formato: p, alMover: (v) => { d = v; pinta(); } });
  casos([m1, m2, m3], [["El ejemplo", [80, 50, 90]], ["Documentos más fáciles", [80, 60, 90]], ["Pago perfecto", [80, 50, 100]]]);
  const pinta = () => {
    const W = s.ancho(), N = [1000, 10 * a, (a * b) / 10, (a * b * d) / 1000], R = ["Empiezan", "Pasan los datos", "Pasan los documentos", "Terminan"];
    pon(s, W, 234, N.map((v, i) => { const y = 26 + i * 56, w = (v / 1000) * W; return txt(0, y - 8, R[i], { w: 600 }) + txt(W, y - 8, num(Math.round(v)), { a: "end", w: 600 }) + rec(0, y, W, 28, C.poblacion, filete) + rec((W - w) / 2, y, w, 28, i === 3 ? C.estimacion : C.muestra); }).join(""));
    cuenta(c.raiz, `= ${fijo(a / 100, 2)} × ${fijo(b / 100, 2)} × ${fijo(d / 100, 2)} = <b>${fijo(N[3] / 1000, 3)}</b>`);
    const pi = [N[0] - N[1], N[1] - N[2], N[2] - N[3]], M = Math.max(...pi);
    nota.textContent = M === 0 ? "Nadie se va." : `Donde más gente se va es en ${["los datos", "los documentos", "el pago"][pi.indexOf(M)]}: ${num(Math.round(M))} personas.`;
  };
  c.dibuja(pinta);
};

/** Quienes terminan y quienes se van, con la satisfacción de cada grupo. */
export const encuestaEmergente: Figura = (c) => {
  let t = 60, a = 85, b = 20;
  const s = svg(c.raiz, "Satisfacción de quienes terminan y de quienes abandonan"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const p = (v: number) => `${v} %`;
  const m1 = mando(g, { rotulo: "Terminan el trámite", letra: "c", min: 10, max: 100, paso: 5, valor: t, formato: p, alMover: (v) => { t = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Satisfechos, si terminan", min: 0, max: 100, paso: 5, valor: a, formato: p, alMover: (v) => { a = v; pinta(); } });
  const m3 = mando(g, { rotulo: "Satisfechos, si se van", min: 0, max: 100, paso: 5, valor: b, formato: p, alMover: (v) => { b = v; pinta(); } });
  casos([m1, m2, m3], [["El ejemplo", [60, 85, 20]], ["Casi todos terminan", [95, 85, 20]], ["Mes con fallas", [30, 90, 5]]]);
  const pinta = () => {
    const W = s.ancho(), S = (t * a + (100 - t) * b) / 100, H = 120, y0 = 28, x = (t / 100) * W, h = (v: number) => (v * H) / 100;
    pon(s, W, y0 + H + 166, txt(0, 14, "Ancho: personas. Alto: satisfechas.", { w: 600 }) + rec(0, y0, W, H, C.poblacion, filete) + rec(0, y0 + H - h(a), x, h(a), C.muestra) + rec(x, y0 + H - h(b), W - x, h(b), C.claro) + lin([x, y0], [x, y0 + H], C.tinta, 2) + leyenda(0, y0 + H + 26, C.muestra, "terminan") + leyenda(W / 2, y0 + H + 26, C.claro, "se van") + barra(W, y0 + H + 68, a, 100, "Encuesta del final", `${a} %`, C.muestra) + barra(W, y0 + H + 122, S, 100, "Con todos", `${fijo(S, 0)} %`, C.estimacion));
    cuenta(c.raiz, `= ${dato(m1, fijo(t / 100, 2))} × ${a} + (1 - ${dato(m1, fijo(t / 100, 2))}) × ${b} = <b>${fijo(S, 1)}</b>`);
    nota.textContent = Math.abs(a - S) < 3 ? "Se va tan poca gente que la encuesta del final alcanza." : `La encuesta del final se aleja ${fijo(Math.abs(a - S), 0)} puntos de la opinión de todos.`;
  };
  c.dibuja(pinta);
};

/** Cinco respuestas, las dos más altas y el promedio. */
export const satisfaccionCaja: Figura = (c) => {
  let f1 = 10, f3 = 30, f5 = 20;
  const s = svg(c.raiz, "Respuestas de 1 a 5, las dos más altas y el promedio"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Marcan 1, de cada 100", min: 0, max: 40, paso: 5, valor: f1, alMover: (v) => { f1 = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Marcan 2 o 3", min: 0, max: 40, paso: 5, valor: f3, alMover: (v) => { f3 = v; pinta(); } });
  const m3 = mando(g, { rotulo: "Marcan 5", min: 0, max: 20, paso: 5, valor: f5, alMover: (v) => { f5 = v; pinta(); } });
  casos([m1, m2, m3], [["Descontento repartido", [10, 30, 20]], ["Muchos con 1", [40, 0, 20]], ["Todos contentos", [0, 5, 20]]]);
  const pinta = () => {
    const W = s.ancho(), f4 = 100 - f1 - f3 - f5, p2 = f3 / 3, p3 = 2 * p2, F = [f1, p2, p3, f4, f5], A = f4 + f5, M = (f1 + 2 * p2 + 3 * p3 + 4 * f4 + 5 * f5) / 100, H = 120, y0 = 28, w = W / 5;
    pon(s, W, y0 + H + 144, txt(0, 14, "De cada 100 personas", { w: 600 }) + rec(0, y0, W, H, C.poblacion, filete) + F.map((v, i) => { const h = (v * (H - 18)) / 100; return rec(i * w + 5, y0 + H - h, w - 10, h, i > 2 ? C.estimacion : C.muestra) + txt(i * w + w / 2, y0 + H - h - 5, fijo(v, v % 1 ? 1 : 0), { a: "middle", t: 13 }) + txt(i * w + w / 2, y0 + H + 18, i + 1, { a: "middle", t: 13, w: 600 }); }).join("") + barra(W, y0 + H + 52, A, 100, "Marcan 4 o 5", `${A} %`, C.estimacion) + barra(W, y0 + H + 104, M - 1, 4, "Promedio, de 1 a 5", fijo(M, 2), C.claro));
    cuenta(c.raiz, `= (${f4} + ${f5}) / 100 = <b>${fijo(A / 100, 2)}</b>`);
    nota.textContent = f1 >= 20 ? `El ${A} % está satisfecho, y ${f1} de cada 100 marcaron la peor respuesta.` : `El ${A} % está satisfecho. El resto está repartido.`;
  };
  c.dibuja(pinta);
};

import { azar, fijo, normal, num, Phi, suma } from "../comun/numeros";
import { apunta, boton, C, circ, dice, el, elige, fila, filete, flecha, flechita, lin, mando, NOMBRE, pol, quebrada, rec, svg, txt, type Figura, type P2 } from "./kit";

/** Deja sitio arriba para las notas a mano. */
const baja = (alto: number, d: string) => `<g transform="translate(0 ${alto})">${d}</g>`;
/** Letra a mano sin flecha, para cuando la flecha sale de un lado. */
const mano = (x: number, y: number, l: string[], a = "start") => l.map((t, i) => `<text class="mano" x="${x}" y="${y + i * 21}" text-anchor="${a}" font-size="17" fill="currentColor">${t}</text>`).join("");

/** Cuarenta aulas de 25: sortear aulas enteras o dentro de cada una. */
export const agrupados: Figura = (c) => {
  let que = "aula", icc = 0.2;
  elige(c.raiz, [["aula", "Aulas enteras"], ["dentro", "La mitad de cada aula"]], que, (v) => { que = v; pinta(); }, "Unidad de asignación");
  const s = svg(c.raiz, "Cuarenta aulas de 25 alumnos; en negro, quienes recibieron el programa"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz), r = azar(4);
  mando(g, { rotulo: NOMBRE.icc("compañeros"), min: 0, max: 0.5, paso: 0.01, valor: icc, formato: (v) => fijo(v, 2), alMover: (v) => { icc = v; pinta(); } });
  const orden = [...Array(40).keys()].map((k) => [r(), k]).sort((a, b) => a[0] - b[0]).map((x) => x[1]), toca = new Set(orden.slice(0, 20)), alum = orden.map(() => { const o = [...Array(25).keys()].map((k) => [r(), k]).sort((a, b) => a[0] - b[0]).map((x) => x[1]); return new Set(o.slice(0, 12 + (r() < 0.5 ? 1 : 0))); });
  const pinta = () => {
    const W = s.ancho(), col = W > 460 ? 10 : 8, fil = 40 / col, a = W / col, u = (a - 7) / 5, H = fil * a + 96, f = que === "aula" ? 1 + 24 * icc : 1 - icc, falsa = 2 * (1 - Phi(1.96 / Math.sqrt(f))), B = (e: number) => Math.min(W, (e / 3.7) * W), y = fil * a;
    let q = "";
    for (let k = 0; k < 40; k++) for (let i = 0; i < 25; i++) q += rec((k % col) * a + (i % 5) * u, Math.floor(k / col) * a + Math.floor(i / 5) * u, u - 1, u - 1, (que === "aula" ? toca.has(k) : alum[k].has(i)) ? C.muestra : C.poblacion);
    const aula = orden.map((_, k) => k).find((k) => k > 0 && k < col && toca.has(k)) ?? 1, corta = W < 560;
    s.pon(W, H + 38, baja(38, q + txt(0, y + 16, "error común", { w: 600 }) + rec(0, y + 22, B(1), 13, C.estimacion) + txt(0, y + 62, "error verdadero", { w: 600 }) + rec(0, y + 68, B(Math.sqrt(f)), 13, C.real, 'stroke="#fff" stroke-width="2"')
      + mano(W - 2, y + 34, [corta ? "lo que dice la fórmula" : "lo que dice la fórmula común"], "end") + flechita([W - (corta ? 190 : 250), y + 29], [B(1) + 7, y + 29], -0.08))
      + apunta([2, 16], [(aula + 0.4) * a, 34], [que === "aula" ? "esta aula entera recibió el programa" : "aquí lo recibió la mitad del aula"], { a: "start" }));
    nota.textContent = `La varianza verdadera es ${num(f, 2)} veces la común. ${que === "aula" ? `Los 1000 alumnos equivalen a ${Math.round(1000 / f)}. Si el programa no sirve, el error común dirá que sí el ${Math.round(falsa * 100)} % de las veces.` : icc ? "Al sortear dentro del aula, lo que comparten los compañeros se cancela, y el error verdadero es menor que el común." : "Sin parecido, los dos diseños tienen el mismo error."}`;
  };
  c.dibuja(pinta);
};

/** Dos zonas con pendientes distintas y la recta que las resume. */
export const pesosRegresion: Figura = (c) => {
  let sur = 50, w = "no";
  const r = azar(12), Z = [...Array(100)].map(() => [normal(r), normal(r)]);
  elige(c.raiz, [["no", "Sin pesos"], ["si", "Con pesos"]], w, (v) => { w = v; pinta(); });
  const s = svg(c.raiz, "Hogares del norte y del sur con la recta de la regresión"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  mando(g, { rotulo: "Encuestas en el sur, de 100", min: 10, max: 90, paso: 5, valor: sur, alMover: (v) => { sur = v; pinta(); } });
  const pinta = () => {
    const pn = w === "si" ? 0.8 : (100 - sur) / 100, ps = 1 - pn, b = (pn * 1 + ps * 4 * 3) / (pn + ps * 4), W = s.ancho(), H = 300, X = (v: number) => W / 2 + (v / 5) * (W / 2 - 8), Y = (v: number) => H / 2 - (v / 13) * (H / 2 - 10);
    const recta = (m: number, l: number, f: string, g2: number, x = "") => lin([X(-l), Y(-l * m)], [X(l), Y(l * m)], f, g2, x);
    s.pon(W, H, Z.map(([a, e], k) => { const S = k < sur, x = Math.max(-4.8, Math.min(4.8, S ? 2 * a : a)), y = (S ? 3 : 1) * x + e * 1.3; return circ(X(x), Y(Math.max(-12.6, Math.min(12.6, y))), 4, S ? C.muestra : C.poblacion, 'stroke="rgba(22,25,31,.6)" stroke-width="1"'); }).join("") + recta(1, 4.6, C.tinta, 2, 'stroke-dasharray="7 6"') + recta(3, 4.1, C.tinta, 2, 'stroke-dasharray="7 6"') + recta(b, 4.4, C.estimacion, 6)
      + mano(X(1.6), 22, ["el sur sube rápido"], "end") + flechita([X(1.6) + 8, 17], [X(3.75), Y(11.4)], -0.1) + apunta([W - 4, H - 40], [X(4.2), Y(4.2) + 6], ["el norte sube poco"], { a: "end", debajo: true, curva: 0.16 }));
    nota.textContent = `Blanco, el norte (800 hogares, efecto 1). Negro, el sur (200, efecto 3 y x más variable). La recta azul da ${fijo(b, 2)}. ${w === "si" ? "Con pesos sale siempre 2, el valor de un censo. El efecto promedio de los hogares es 1.4." : "Sin pesos depende de cuántas entrevistas se hicieron en cada zona."}`;
  };
  c.dibuja(pinta);
};

/** La curva en S y el cambio en puntos. */
export const siNo: Figura = (c) => {
  let p0 = 0.23, b = 0.7;
  const F = (t: number) => 1 / (1 + Math.exp(-t)), s = svg(c.raiz, "Curva logística con la probabilidad antes y después"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  mando(g, { rotulo: "Probabilidad de partida", min: 0.01, max: 0.98, paso: 0.01, valor: p0, formato: (v) => `${Math.round(v * 100)} %`, alMover: (v) => { p0 = v; pinta(); } });
  mando(g, { rotulo: "Coeficiente", min: 0, max: 3, paso: 0.1, valor: b, formato: (v) => fijo(v, 1), alMover: (v) => { b = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), H = 270, e0 = Math.log(p0 / (1 - p0)), p1 = F(e0 + b), X = (v: number) => 44 + ((v + 5) / 12) * (W - 54), Y = (v: number) => H - 20 - v * (H - 34);
    const mx = X(e0 + b / 2), my = Y((p0 + p1) / 2), ty = Y(0.28), corta = W < 560;
    s.pon(W, H, [0, 0.5, 1].map((v) => lin([44, Y(v)], [W, Y(v)], C.tinta, v ? 1 : 2.4, v ? 'stroke-dasharray="3 6"' : "") + txt(0, Y(v) + 5, `${v * 100} %`)).join("") + quebrada([...Array(121).keys()].map((k) => [X(k / 10 - 5), Y(F(k / 10 - 5))] as P2), C.tinta, 4) + lin([X(e0), Y(p0)], [X(e0 + b), Y(p0)], C.tinta, 2, 'stroke-dasharray="5 5"') + (b ? lin([X(e0 + b), Y(p0)], [X(e0 + b), Y(p1)], C.estimacion, 6) : "") + circ(X(e0), Y(p0), 8, C.muestra, 'stroke="#fff" stroke-width="2"') + circ(X(e0 + b), Y(p1), 8, C.estimacion, 'stroke="#fff" stroke-width="2"')
      + (b >= 0.3 && p0 < 0.6 ? apunta([50, 40], [mx, Y(p0) - 7], corta ? ["el empujón"] : ["el coeficiente", "es siempre igual"], { a: "start" }) : "") + (b >= 0.3 ? mano(W - 4, ty, [corta ? "lo que cambia" : "lo que cambia, en puntos"], "end") + (X(e0 + b) > W - (corta ? 150 : 250) ? flechita([W - 60, ty - 20], [X(e0 + b) + 4, my + 10], 0.1) : flechita([W - (corta ? 118 : 206), ty - 6], [X(e0 + b) + 9, my], -0.1)) : ""));
    nota.textContent = `De ${fijo(p0 * 100, 0)} a ${fijo(p1 * 100, 1)} %: ${fijo((p1 - p0) * 100, 1)} puntos más. Los momios se multiplican por ${fijo(Math.exp(b), 2)}, sea cual sea la probabilidad de partida. En puntos, el máximo está cerca de 50 %.`;
  };
  c.dibuja(pinta);
};

/** Una actitud que no se ve, cuatro cortes y cinco barras. */
export const likert: Figura = (c) => {
  let m = 3, d = 1, k4 = 4.5;
  const s = svg(c.raiz, "Campana de actitudes cortada en cinco tramos, y el porcentaje de cada respuesta"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz), LO = -1, HI = 7, azul = ["#ffffff", "#c9d6ee", "#8fabdc", "#4c74bd", C.estimacion];
  const mm = mando(g, { rotulo: "Actitud media", min: 1, max: 5.5, paso: 0.1, valor: m, formato: (v) => fijo(v, 1), alMover: (v) => { m = v; pinta(); } }), md = mando(g, { rotulo: "Dispersión", min: 0.3, max: 3, paso: 0.1, valor: d, formato: (v) => fijo(v, 1), alMover: (v) => { d = v; pinta(); } });
  mando(g, { rotulo: "Último corte", min: 3.6, max: 6, paso: 0.1, valor: k4, formato: (v) => fijo(v, 1), alMover: (v) => { k4 = v; pinta(); } });
  const f = fila(c.raiz), pon = (a: number, b: number) => { m = a; d = b; mm.pon(a); md.pon(b); pinta(); };
  boton(f, "Grupo A", () => pon(4.2, 0.6)); boton(f, "Grupo B", () => pon(4.6, 2));
  const pinta = () => {
    const K = [1.5, 2.5, 3.5, k4], W = s.ancho(), h = 130, H = 290, X = (v: number) => ((v - LO) / (HI - LO)) * W, al = (v: number) => h - 6 - Math.min(1.25, 1 / d) * 92 * Math.exp(-((v - m) ** 2) / (2 * d * d)), P = [...K.map((k) => Phi((k - m) / d)), 1].map((p, i, a) => p - (i ? a[i - 1] : 0)), pr = suma(P.map((p, i) => p * (i + 1)));
    const E = [LO, ...K, HI];
    const corta = W < 560, xa = Math.max(LO + 0.2, m - d);
    s.pon(W, H + 44, baja(44, P.map((_, i) => { const p: P2[] = [[X(E[i]), h]]; for (let j = 0; j <= 30; j++) { const v = E[i] + ((E[i + 1] - E[i]) * j) / 30; p.push([X(v), al(v)]); } p.push([X(E[i + 1]), h]); return pol(p, azul[i]); }).join("") + lin([0, h], [W, h]) + K.map((k) => lin([X(k), 8], [X(k), h], C.tinta, 2)).join("") + P.map((p, i) => { const a = W / 5, y = H - 26 - p * 96; return rec(i * a + 4, y, a - 8, p * 96 + 0.5, azul[i], filete) + txt(i * a + a / 2, y - 6, `${Math.round(p * 100)} %`, { a: "middle" }) + txt(i * a + a / 2, H - 6, i + 1, { a: "middle", w: 600 }); }).join(""))
      + apunta([2, 16], [X(xa) - 3, al(xa) + 38], [corta ? "la actitud" : "la actitud de la gente"], { a: "start", curva: X(xa) > W * 0.4 ? 0.05 : -0.1 }) + apunta([W - 2, 16], [X(k4) + 4, 52], [corta ? "desde aquí, un 5" : "desde este corte responden 5"], { a: "end", curva: -0.08 }));
    nota.textContent = `Promedio de 1 a 5: ${fijo(pr, 2)}. Responde 4 o 5 el ${Math.round((P[3] + P[4]) * 100)} %. ${k4 !== 4.5 ? "Al mover el corte cambiaron las respuestas, aunque la actitud de cada persona es la misma." : d >= 2 ? "La actitud está muy repartida: hay muchas personas en los dos extremos." : m > 4.4 ? "Casi todos están en el extremo superior de la escala." : "Compara el grupo A con el B: B tiene mejor actitud y peor promedio."}`;
  };
  c.dibuja(pinta);
};

/** Aulas que se acercan al promedio general según su tamaño. */
export const multinivel: Figura = (c) => {
  let icc = 0.1;
  const A = [[5, 80], [25, 80], [8, 45], [40, 66], [6, 72], [30, 52], [12, 58], [35, 71], [4, 41], [20, 63], [10, 50], [28, 47]], mu = 60;
  const s = svg(c.raiz, "Doce aulas: promedio crudo y estimado"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  mando(g, { rotulo: NOMBRE.icc("compañeros"), min: 0, max: 0.5, paso: 0.01, valor: icc, formato: (v) => fijo(v, 2), alMover: (v) => { icc = v; pinta(); } });
  const pinta = () => {
    const E = A.map(([n, y]) => ({ n, y, e: mu + ((n * icc) / (1 + (n - 1) * icc)) * (y - mu) })).sort((a, b) => b.y - a.y || a.n - b.n), W = s.ancho(), h = 25, H = E.length * h + 58, X = (v: number) => 96 + ((v - 38) / 45) * (W - 112);
    const corta = W < 560;
    s.pon(W, H + 26, baja(26, txt(0, 16, "alumnos", { w: 600 }) + lin([X(mu), 26], [X(mu), H - 26], C.tinta, 2, 'stroke-dasharray="6 6"') + E.map(({ n, y, e }, k) => { const q = 40 + k * h; return txt(0, q + 5, n) + lin([X(y), q], [X(e), q], C.tinta, 2) + circ(X(y), q, 5, C.muestra) + circ(X(e), q, 3.5 + Math.sqrt(n), C.estimacion, 'stroke="#fff" stroke-width="2"'); }).join("") + [40, 60, 80].map((v) => txt(X(v), H - 6, v, { a: "middle" })).join(""))
      + apunta([W - 2, 16], [X(E[0].y), 58], [corta ? "lo que sacó" : "lo que sacó el aula"], { a: "end", curva: 0.06 }) + apunta([W - (corta ? 116 : 180), 16], [X(E[0].e) - 2, 58], [corta ? "lo que estimas" : "lo que se estima"], { a: "end" }));
    const o = [...E].sort((a, b) => b.e - a.e);
    nota.textContent = icc === 0 ? "Si las aulas son iguales por dentro y por fuera, todas se estiman en 60." : `Negro, el promedio crudo; azul, el estimado. Las dos aulas de 80 se estiman en ${fijo(E[0].e, 1)} (5 alumnos) y ${fijo(E[1].e, 1)} (25). El primer lugar estimado es de un aula de ${o[0].n}; el segundo, de una de ${o[1].n}.`;
  };
  c.dibuja(pinta);
};

/** Una tabla de artículo con partes que se encienden. */
export const tablaPublicada: Figura = (c) => {
  const T = [["Programa", "4.8", "(1.9)**", "3.1", "(1.6)*"], ["Mujer", "", "", "1.2", "(0.7)*"], ["Secundaria", "", "", "2.5", "(0.9)***"], ["Superior", "", "", "6.0", "(1.1)***"], ["Constante", "58.2", "(1.3)***", "54.0", "(1.5)***"], ["N", "1000", "", "940", ""], ["R²", "0.02", "", "0.11", ""]];
  const P: [string, (f: number, k: number) => boolean, string][] = [
    ["Unidades", () => false, "El resultado es la nota de matemática, de 0 a 100. Por eso 3.1 son puntos de esa nota."],
    ["Fila principal", (f) => f === 0, "La pregunta es sobre el programa. Las demás filas son controles."],
    ["Referencia", (f) => f === 2 || f === 3, "Falta primaria: es la referencia. Superior son 6 puntos más que primaria, y 3.5 más que secundaria."],
    ["Paréntesis", (f, k) => (k === 2 || k === 4) && f < 5, "Son errores estándar, según la nota al pie. El intervalo de 3.1 es, aproximadamente, 3.1 ± 3.2."],
    ["Columnas", (f, k) => (f === 0 || f === 5) && k > 0, "Con controles baja de 4.8 a 3.1. También se perdieron 60 alumnos: cambiaron dos cosas."],
    ["Pie", () => false, "Errores agrupados por aula, con 40 aulas. La precisión depende más de ese número que de los 940 alumnos."],
  ];
  let i = 1;
  elige(c.raiz, P.map((p, k) => [k, p[0]] as const), i, (v) => { i = v; pinta(); }, "Parte de la tabla");
  const s = svg(c.raiz, "Tabla de regresión con dos columnas"), nota = dice(c.raiz);
  const pinta = () => {
    const W = s.ancho(), h = 34, y0 = 64, H = y0 + T.length * h + 40, L = ["puntos de la nota", "la pregunta está aquí", "se comparan con primaria", "errores estándar", "cambian los controles y los alumnos", "de esto depende la precisión"], meta: P2[] = [[W * 0.975, 32], [W * 0.975, y0 + 15], [W * 0.975, y0 + 3 * h + 15], [W * 0.975, y0 + 4 * h + 15], [W * 0.78, y0 + 5 * h + 15]], X = [0, W * 0.44, W * 0.45, W * 0.74, W * 0.75], az = (x: number, y: number, w: number, al: number) => rec(x, y, w, al, C.estimacion);
    let q = (i === 0 ? az(0, 2, W, 26) : "") + txt(6, 20, "Nota de matemática (0 a 100)", { w: 600, color: i === 0 ? "#fff" : C.tinta }) + txt(X[1], 50, "(1)", { a: "end" }) + txt(X[3], 50, "(2)", { a: "end" }) + lin([0, y0 - 6], [W, y0 - 6], C.tinta, 3);
    T.forEach((fila2, f) => fila2.forEach((v, k) => { const on = P[i][1](f, k), y = y0 + f * h; if (on && v) q += k === 0 ? az(0, y, W * 0.33, h - 4) : k % 2 ? az(X[k] - 52, y, 56, h - 4) : az(X[k] - 1, y, W < 560 && k === 2 && i === 3 ? 70 : W * 0.22, h - 4); q += txt(k === 0 ? 6 : X[k] + (k % 2 ? -2 : 5), y + 21, v, { a: k % 2 ? "end" : "start", t: k % 2 ? 16 : k ? 14 : 15, w: k % 2 ? 600 : 500, color: on && v ? "#fff" : C.tinta }); }));
    s.pon(W, H + 44, q + lin([0, H - 34], [W, H - 34], C.tinta, 2) + (i === 5 ? az(0, H - 28, W, 26) : "") + txt(6, H - 10, "Errores agrupados por aula (40)", { t: 14, color: i === 5 ? "#fff" : C.tinta })
      + mano(W - 4, H + 36, [L[i]], "end") + (i === 5 ? flechita([W - 212, H + 30], [W - 244, H + 5], 0.2) : flechita([W - 34, H + 18], meta[i], [W - 2, (H + meta[i][1]) / 2 - 20])));
    nota.textContent = P[i][2];
  };
  c.dibuja(pinta);
};

/** Distritos: directo, modelo y mezcla. */
export const areas: Figura = (c) => {
  let a = 4;
  const D = [[30, 3, 38], [50, 8, 38], [22, 5, 27], [61, 9, 45], [44, 2, 47], [18, 7, 33]];
  const s = svg(c.raiz, "Seis distritos con su estimación directa, la del modelo y la mezcla"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  mando(g, { rotulo: "Error del modelo, en puntos", min: 0.5, max: 12, paso: 0.5, valor: a, formato: (v) => num(v, 1), alMover: (v) => { a = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), h = 40, H = D.length * h + 34, X = (v: number) => 24 + (v / 82) * (W - 34);
    s.pon(W, H, D.map(([y, e, m], k) => { const q = 22 + k * h, ga = (a * a) / (a * a + e * e), t = ga * y + (1 - ga) * m; return txt(0, q + 5, k + 1, { w: 600 }) + lin([X(Math.max(0, y - 1.96 * e)), q], [X(Math.min(82, y + 1.96 * e)), q], C.tinta, 2) + circ(X(y), q, 6, C.muestra) + rec(X(m) - 6, q - 6, 12, 12, "#fff", filete) + (Math.abs(t - y) > 2.5 ? flecha([X(y), q - 13], [X(t), q - 13], C.estimacion, 3) : "") + circ(X(t), q, 7, C.estimacion, 'stroke="#fff" stroke-width="2"'); }).join("") + lin([24, H - 26], [W, H - 26]) + [0, 40, 80].map((v) => txt(X(v), H - 6, `${v} %`, { a: "middle" })).join("")
      + mano(X(56), 18, W < 560 ? ["la firme se", "mueve poco"] : ["encuesta firme:", "se mueve poco"]) + flechita([X(55), 22], [X(42), 22], 0.1) + mano(X(51), 218, W < 560 ? ["la dudosa se", "mueve más"] : ["encuesta dudosa:", "se mueve más"]) + flechita([X(50), 222], [X(37), 222], 0.1));
    const f = (k: number) => { const [y, e, m] = D[k], ga = (a * a) / (a * a + e * e); return fijo(ga * y + (1 - ga) * m, 1); };
    nota.textContent = `Negro, la encuesta sola con su intervalo. Cuadro blanco, el modelo. Azul, la mezcla: distrito 1, ${f(0)}; distrito 2, ${f(1)}. ${a <= 1 ? "Si el modelo fuera casi perfecto, dominaría en todos los distritos." : a >= 10 ? "Con un modelo malo, cada distrito conserva casi su propia estimación." : "Los de intervalo ancho se mueven más hacia el modelo."}`;
  };
  c.dibuja(pinta);
};

import { fijo, Phi } from "../comun/numeros";
import { C, casos, circ, cuenta, dice, el, filete, lin, mando, rec, svg, txt, type Figura } from "./kit";
import { conNotas } from "./notas";

const TINTA = `stroke="${C.tinta}" stroke-width="1.5"`;
type Lienzo = ReturnType<typeof svg>;
const pon = (s: Lienzo, W: number, H: number, d: string, o: Parameters<typeof conNotas>[3] = {}) => { const N = conNotas(W, H, d, o); s.pon(N.W, N.H, N.s); };
const rotulo = (W: number, y: number, t: string, z: string) => txt(0, y - 8, t, { w: 600 }) + txt(W, y - 8, z, { a: "end", w: 600 });
/** Barra de 0 a `max` con su rótulo y su cifra arriba. */
const barra = (W: number, y: number, v: number, max: number, t: string, z: string, color: string) => rotulo(W, y, t, z) + rec(0, y, W, 22, C.poblacion, filete) + rec(0, y, W * Math.min(1, Math.max(0, v / max)), 22, color);
const leyenda = (X: number, y: number, z: string, t: string) => rec(X, y - 11, 14, 14, z, TINTA) + txt(X + 20, y, t, { t: 14 });
/** Eje de 0 a 100 con un tramo marcado. */
const tramo = (W: number, y: number, a: number, b: number, t: string, z: string) => rotulo(W, y, t, z) + rec(0, y, W, 24, C.poblacion, filete) + rec((a / 100) * W, y, Math.max(3, ((b - a) / 100) * W), 24, C.estimacion);

/** Lo que las actas dejan saber del paso de votos. */
export const traspasoVotos: Figura = (c) => {
  let g = 80, m = 60;
  const s = svg(c.raiz, "Límites de la parte de votantes de A que eligió a C, según los totales de una mesa"), nota = dice(c.raiz), h = el("div", "mandos", "", c.raiz), f = (z: number) => `${z} %`;
  const m1 = mando(h, { rotulo: "A en la primera vuelta", min: 5, max: 100, paso: 1, valor: g, formato: f, alMover: (z) => { g = z; pinta(); } });
  const m2 = mando(h, { rotulo: "C en la segunda", min: 0, max: 100, paso: 1, valor: m, formato: f, alMover: (z) => { m = z; pinta(); } });
  casos([m1, m2], [["El ejemplo", [80, 60]], ["Barrio bajo", [20, 30]], ["Casi todos por A", [95, 60]]]);
  const pinta = () => {
    const W = s.ancho(), X = (z: number) => (z / 100) * W, lo = Math.max(0, m - (100 - g)), hi = Math.min(g, m), a = (100 * lo) / g, b = (100 * hi) / g;
    pon(s, W, 262, rotulo(W, 26, "Primera vuelta: A", `${g} %`) + rec(0, 26, W, 24, C.poblacion, filete) + rec(0, 26, X(g), 24, C.muestra) + rotulo(W, 82, "Segunda vuelta: C", `${m} %`) + rec(0, 82, W, 24, C.poblacion, filete) + rec(0, 82, X(m), 24, C.claro) + rec(0, 82, X(lo), 24, C.estimacion, TINTA) + leyenda(0, 134, C.estimacion, "seguro de A") + leyenda(W / 2, 134, C.claro, "no se sabe") + tramo(W, 182, a, b, "De los de A, votó por C", a === b ? `${fijo(a, 0)} %` : `entre ${fijo(a, 0)} y ${fijo(b, 0)} %`) + txt(0, 226, "0", { t: 13 }) + txt(W, 226, "100 %", { a: "end", t: 13 }));
    cuenta(c.raiz, `= (${m} - ${100 - g}) / ${g} = <b>${fijo((m - 100 + g) / g, 2)}</b>`);
    nota.textContent = a === 0 && b === 100 ? "Con estos totales no se sabe nada de los de A." : lo === 0 ? "Los demás alcanzan para explicar todos los votos de C: el mínimo es cero." : `Los demás son ${100 - g} de cada 100. No alcanzan: ${lo} votos vienen de A.`;
  };
  c.dibuja(pinta);
};

/** Todos iguales, solo los seguros o cada uno con su peso. */
export const votanteProbable: Figura = (c) => {
  let v = 77, q = 36, a = 60;
  const s = svg(c.raiz, "Porcentaje de A según cómo se cuente a cada entrevistado"), nota = dice(c.raiz), h = el("div", "mandos", "", c.raiz), f = (z: number) => `${z} %`;
  const m1 = mando(h, { rotulo: "Van de los que dicen \"seguro\"", min: 5, max: 100, paso: 1, valor: v, formato: f, alMover: (z) => { v = z; pinta(); } });
  const m2 = mando(h, { rotulo: "Van de los que dudan", min: 0, max: 100, paso: 1, valor: q, formato: f, alMover: (z) => { q = z; pinta(); } });
  const m3 = mando(h, { rotulo: "Eligen A entre los que dudan", min: 0, max: 100, paso: 1, valor: a, formato: f, alMover: (z) => { a = z; pinta(); } });
  casos([m1, m2, m3], [["Como el ejemplo", [77, 36, 60]], ["Van todos", [100, 100, 60]], ["Mucho entusiasmo", [90, 70, 60]]]);
  const pinta = () => {
    const W = s.ancho(), S = 7 * v, D = 3 * q, T = (700 * 0.45 + 300 * (a / 100)) / 10, P = (100 * (S * 0.45 + D * (a / 100))) / (S + D), M = (y: number) => lin([W / 2, y - 3], [W / 2, y + 25], C.tinta, 3);
    pon(s, W, 272, txt(0, 14, "700 dicen que irán seguro, 300 dudan", { w: 600 }) + barra(W, 56, T, 100, "A, contando a todos igual", `${fijo(T, 1)} %`, C.claro) + M(56) + barra(W, 110, 45, 100, "A, solo los seguros", "45.0 %", C.claro) + M(110) + barra(W, 164, P, 100, "A, cada uno con su peso", `${fijo(P, 1)} %`, C.estimacion) + M(164) + txt(W / 2, 210, "50 %", { a: "middle", t: 13 }) + txt(0, 246, `Se espera que voten ${fijo(S + D, 0)} de 1000`, { w: 600 }));
    cuenta(c.raiz, `= (${fijo(S * 0.45, 0)} + ${fijo((D * a) / 100, 0)}) / (${S} + ${D}) = <b>${fijo(P / 100, 3)}</b>`);
    nota.textContent = Math.abs(P - T) < 0.05 ? "Si los dos grupos van igual, los pesos no cambian nada." : `Con los pesos, A ${P < T ? "baja" : "sube"} ${fijo(Math.abs(P - T), 1)} puntos.`;
  };
  c.dibuja(pinta);
};

/** Catorce indecisos por repartir. */
export const repartoIndecisos: Figura = (c) => {
  let a = 38, b = 36, r = 50;
  const s = svg(c.raiz, "Votos de A y de B después de repartir a los indecisos"), nota = dice(c.raiz), h = el("div", "mandos", "", c.raiz), f = (z: number) => `${z} %`;
  const m1 = mando(h, { rotulo: "A tiene", min: 20, max: 44, paso: 1, valor: a, formato: f, alMover: (z) => { a = z; pinta(); } });
  const m2 = mando(h, { rotulo: "B tiene", min: 20, max: 44, paso: 1, valor: b, formato: f, alMover: (z) => { b = z; pinta(); } });
  const m3 = mando(h, { rotulo: "Indecisos que van con A", min: 0, max: 100, paso: 1, valor: r, formato: f, alMover: (z) => { r = z; pinta(); } });
  casos([m1, m2, m3], [["Mitad y mitad", [38, 36, 50]], ["Dos de tres con B", [38, 36, 33]], ["Muchos indecisos", [28, 24, 50]]]);
  const pinta = () => {
    const W = s.ancho(), i = 88 - a - b, X = (z: number) => (z / 88) * W, A = a + (i * r) / 100, n = i ? (44 - a) / i : 0, p = (100 * A) / 88, k = Math.min(1, Math.max(0, n));
    pon(s, W, 284, rotulo(W, 26, "Hoy", `${i} sin decidir`) + rec(0, 26, W, 28, C.poblacion, filete) + rec(0, 26, X(a), 28, C.estimacion) + rec(W - X(b), 26, X(b), 28, C.muestra) + rotulo(W, 88, `A, ${fijo(p, 1)} %`, `B, ${fijo(100 - p, 1)} %`) + rec(0, 88, X(A), 28, C.estimacion) + rec(X(A), 88, W - X(A), 28, C.muestra) + rec(0, 88, W, 28, "none", TINTA) + lin([W / 2, 20], [W / 2, 124], "#ffffff", 3) + txt(W / 2, 138, "la mitad", { a: "middle", t: 13 }) + leyenda(0, 166, C.estimacion, "A") + leyenda(W / 3, 166, C.muestra, "B") + leyenda((2 * W) / 3, 166, C.poblacion, "indecisos") + rotulo(W, 214, "Indecisos que A necesita", n > 1 ? "ni con todos" : n < 0 ? "ninguno" : `${fijo(100 * n, 1)} %`) + rec(0, 214, W, 22, C.poblacion, filete) + rec(0, 214, k * W, 22, C.claro) + lin([(r / 100) * W, 210], [(r / 100) * W, 240], C.tinta, 4) + txt(0, 270, "La línea marca los que recibe", { t: 13 }));
    cuenta(c.raiz, i > 0 ? `= (44 - ${a}) / ${i} = <b>${fijo(n, 3)}</b>` : `= ${a} / 88 = <b>${fijo(a / 88, 3)}</b>`);
    nota.textContent = i === 0 ? "Ya no quedan indecisos." : Math.abs(A - 44) < 0.05 ? "Empate exacto." : `Con este reparto gana ${A > 44 ? "A" : "B"} por ${fijo(Math.abs(2 * p - 100), 1)} puntos.`;
  };
  c.dibuja(pinta);
};

/** La misma opción sobre el total y sobre los válidos. */
export const simulacroVoto: Figura = (c) => {
  let e = 18, n = 32, a = 17, z = 35;
  const s = svg(c.raiz, "Opción A en la encuesta y en el simulacro, sobre el total y sobre los válidos"), nota = dice(c.raiz), h = el("div", "mandos", "", c.raiz), f = (v: number) => `${v} %`;
  const m1 = mando(h, { rotulo: "A en la encuesta", min: 1, max: 40, paso: 1, valor: e, formato: f, alMover: (v) => { e = v; pinta(); } });
  const m2 = mando(h, { rotulo: "No eligen en la encuesta", min: 0, max: 55, paso: 1, valor: n, formato: f, alMover: (v) => { n = v; pinta(); } });
  const m3 = mando(h, { rotulo: "A en el simulacro", min: 1, max: 40, paso: 1, valor: a, formato: f, alMover: (v) => { a = v; pinta(); } });
  const m4 = mando(h, { rotulo: "Blancos y nulos en el simulacro", min: 0, max: 55, paso: 1, valor: z, formato: f, alMover: (v) => { z = v; pinta(); } });
  casos([m1, m2, m3, m4], [["El ejemplo", [18, 32, 17, 35]], ["Muchos nulos", [24, 30, 19, 45]], ["Cambio de verdad", [18, 32, 25, 32]]]);
  const pinta = () => {
    const W = s.ancho(), E = (100 * e) / (100 - n), S = (100 * a) / (100 - z);
    const par = (y: number, t: string, x: number, no: number, v: number) => txt(0, y, t, { w: 600 }) + rec(0, y + 12, W, 24, C.poblacion, filete) + rec(0, y + 12, (x / 100) * W, 24, C.claro) + rec(W - (no / 100) * W, y + 12, (no / 100) * W, 24, C.muestra) + barra(W, y + 66, v, 100, "sobre los válidos", `${fijo(v, 1)} %`, C.estimacion) + txt(W, y, `${x} % del total`, { a: "end", w: 600 });
    pon(s, W, 262, par(14, "Encuesta", e, n, E) + par(130, "Simulacro", a, z, S) + leyenda(0, 250, C.claro, "A") + leyenda(W / 2, 250, C.muestra, "no eligen a nadie"));
    cuenta(c.raiz, `= ${a} / (100 - ${z}) = <b>${fijo(S / 100, 3)}</b>`);
    nota.textContent = Math.abs(S - E) < 1 ? "Sobre los válidos, A está igual en los dos." : `Sobre los válidos, A ${S > E ? "sube" : "baja"} ${fijo(Math.abs(S - E), 1)} puntos.`;
  };
  c.dibuja(pinta);
};

/** Quién acepta contestar en la puerta. */
export const bocaUrna: Figura = (c) => {
  let j = 75, m = 25;
  const s = svg(c.raiz, "Resultado de A según quién acepta contestar a la salida"), nota = dice(c.raiz), h = el("div", "mandos", "", c.raiz), f = (z: number) => `${z} %`;
  const m1 = mando(h, { rotulo: "Aceptan de los jóvenes", min: 5, max: 100, paso: 5, valor: j, formato: f, alMover: (z) => { j = z; pinta(); } });
  const m2 = mando(h, { rotulo: "Aceptan de los mayores", min: 5, max: 100, paso: 5, valor: m, formato: f, alMover: (z) => { m = z; pinta(); } });
  casos([m1, m2], [["El ejemplo", [75, 25]], ["Aceptan igual", [45, 45]], ["Los jóvenes corren", [20, 70]]]);
  const pinta = () => {
    const W = s.ancho(), J = 0.6 * j, M = 0.6 * m, R = (J * 60 + M * 40) / (J + M), w = (W - 16) / 24, red = (x: number, n: number) => Array.from({ length: 60 }, (_, i) => rec(x + (i % 12) * w, 28 + Math.floor(i / 12) * 15, w - 2, 12, i < Math.round(n) ? C.muestra : C.poblacion, filete)).join(""), L = (y: number) => lin([W / 2, y], [W / 2, y + 22], C.real, 4);
    pon(s, W, 274, txt(0, 14, "60 jóvenes", { w: 600 }) + txt(W / 2 + 8, 14, "60 mayores", { w: 600 }) + red(0, J) + red(W / 2 + 8, M) + leyenda(0, 130, C.muestra, "contestan") + leyenda(W / 2 + 8, 130, C.poblacion, "se niegan") + barra(W, 176, R, 100, "A, sin corregir", `${fijo(R, 1)} %`, C.claro) + L(176) + barra(W, 230, 50, 100, "A, corregido por edad", "50.0 %", C.estimacion) + L(230));
    cuenta(c.raiz, `= (${fijo(J * 0.6, 1)} + ${fijo(M * 0.4, 1)}) / (${fijo(J, 0)} + ${fijo(M, 0)}) = <b>${fijo(R / 100, 3)}</b>`);
    nota.textContent = Math.abs(R - 50) < 0.05 ? "Si los dos aceptan igual, no hay nada que corregir." : `Sin corregir, A sale ${fijo(Math.abs(R - 50), 1)} puntos ${R > 50 ? "arriba" : "abajo"} de la línea roja, su voto real.`;
  };
  c.dibuja(pinta);
};

/** El voto anterior como ajuste. */
export const votoRecordado: Figura = (c) => {
  let r = 54, o = 45;
  const s = svg(c.raiz, "Voto anterior que recuerda la muestra, resultado oficial y aprobación"), nota = dice(c.raiz), h = el("div", "mandos", "", c.raiz), f = (z: number) => `${z} %`;
  const m1 = mando(h, { rotulo: "Dicen que votaron por A", min: 20, max: 80, paso: 1, valor: r, formato: f, alMover: (z) => { r = z; pinta(); } });
  const m2 = mando(h, { rotulo: "Sacó A en la elección", min: 20, max: 80, paso: 1, valor: o, formato: f, alMover: (z) => { o = z; pinta(); } });
  casos([m1, m2], [["Como el ejemplo", [54, 45]], ["Coinciden", [45, 45]], ["Nadie quiere decirlo", [35, 45]]]);
  const pinta = () => {
    const W = s.ancho(), d = 22.7, p = (z: number) => (z * 60 + (100 - z) * d) / 100, a = p(r), b = p(o), w = o / r;
    pon(s, W, 264, barra(W, 26, r, 100, "A, según lo que recuerdan", `${r} %`, C.muestra) + barra(W, 80, o, 100, "A, resultado oficial", `${o} %`, C.real) + barra(W, 156, a, 100, "Aprueba hoy, sin ajustar", `${fijo(a, 1)} %`, C.claro) + barra(W, 210, b, 100, "Aprueba hoy, ajustado", `${fijo(b, 1)} %`, C.estimacion) + txt(0, 256, `Cada votante de A pesa ${fijo(w, 2)}`, { w: 600 }));
    cuenta(c.raiz, `= ${o} / ${r} = <b>${fijo(w, 3)}</b>`);
    nota.textContent = r === o ? "Si el recuerdo coincide con el resultado, no se ajusta nada." : `El ajuste mueve la aprobación ${fijo(Math.abs(Number(a.toFixed(1)) - Number(b.toFixed(1))), 1)} puntos. Vale solo si el recuerdo es bueno.`;
  };
  c.dibuja(pinta);
};

/** Pregunta directa contra pregunta protegida. */
export const votoOculto: Figura = (c) => {
  let l = 36, e = 4, d = 30;
  const s = svg(c.raiz, "Apoyo con pregunta directa y con pregunta protegida, con sus márgenes"), nota = dice(c.raiz), h = el("div", "mandos", "", c.raiz);
  const m1 = mando(h, { rotulo: "Con pregunta protegida", min: 10, max: 60, paso: 0.1, valor: l, formato: (z) => `${fijo(z, 1)} %`, alMover: (z) => { l = z; pinta(); } });
  const m2 = mando(h, { rotulo: "Error de la protegida", min: 1, max: 6, paso: 0.1, valor: e, formato: (z) => fijo(z, 1), alMover: (z) => { e = z; pinta(); } });
  const m3 = mando(h, { rotulo: "Con pregunta directa", min: 10, max: 60, paso: 0.1, valor: d, formato: (z) => `${fijo(z, 1)} %`, alMover: (z) => { d = z; pinta(); } });
  casos([m1, m2, m3], [["El ejemplo", [36, 4, 30]], ["Cuatro veces más gente", [36, 2, 30]], ["Estados Unidos, 2016", [29.6, 3.3, 32.5]]]);
  const pinta = () => {
    const W = s.ancho(), X = (z: number) => Math.min(W - 8, Math.max(8, 8 + (z / 70) * (W - 16))), E = Math.sqrt(e * e + 2.25), z = (l - d) / E, fila = (y: number, t: string, v: number, m: number, col: string) => rotulo(W, y, t, `${fijo(v, 1)} %`) + lin([X(v - 1.96 * m), y + 14], [X(v + 1.96 * m), y + 14], col, 5) + circ(X(v), y + 14, 9, col);
    pon(s, W, 226, fila(26, "Directa", d, 1.5, C.muestra) + fila(88, "Protegida", l, e, C.estimacion) + lin([8, 138], [W - 8, 138], C.tinta, 2) + [0, 20, 40, 60].map((v) => txt(X(v), 156, `${v} %`, { a: v ? "middle" : "start", t: 13 })).join("") + txt(0, 192, `Diferencia: ${fijo(l - d, 1)} puntos`, { w: 600 }) + txt(0, 216, `Error de la diferencia: ${fijo(E, 2)}`));
    cuenta(c.raiz, `= (${fijo(l, 1)} - ${fijo(d, 1)}) / ${fijo(E, 2)} = <b>${fijo(z, 2)}</b>`);
    nota.textContent = z > 1.96 ? "Pasa de 1.96: hay señales de que parte de la gente lo esconde." : z < -1.96 ? "Con protección sale menos apoyo. No es voto oculto." : z > 0 ? "Sale más con protección, y la diferencia cabe en el azar." : "Con protección no sale más. No hay señal de voto oculto.";
  };
  c.dibuja(pinta);
};

/** De la ventaja a la probabilidad de ir primero. */
export const ventajaProbabilidad: Figura = (c) => {
  let a = 52, n = 1000, k = 1;
  const s = svg(c.raiz, "Ventajas posibles en la gente, según la encuesta"), nota = dice(c.raiz), h = el("div", "mandos", "", c.raiz);
  const m1 = mando(h, { rotulo: "A, votos válidos", min: 45, max: 60, paso: 0.5, valor: a, formato: (z) => `${fijo(z, 1)} %`, alMover: (z) => { a = z; pinta(); } });
  const m2 = mando(h, { rotulo: "Votos válidos en la encuesta", min: 200, max: 4000, paso: 100, valor: n, alMover: (z) => { n = z; pinta(); } });
  const m3 = mando(h, { rotulo: "Error real, veces el publicado", min: 1, max: 3, paso: 0.5, valor: k, formato: (z) => fijo(z, 1), alMover: (z) => { k = z; pinta(); } });
  casos([m1, m2, m3], [["El ejemplo", [52, 1000, 1]], ["Error al doble", [52, 1000, 2]], ["Ventaja de 10", [55, 1000, 2]]]);
  const pinta = () => {
    const W = s.ancho(), D = 2 * a - 100, E = k * 100 * Math.sqrt((1 - (D / 100) ** 2) / n), z = D / E, p = 100 * Phi(z), y0 = 24, H = 150, b = y0 + H, X = (v: number) => ((v + 30) / 60) * W, Y = (v: number) => b - (H - 8) * Math.exp(-((v - D) ** 2) / (2 * E * E));
    const area = (u: number, v: number) => { const P = Array.from({ length: 81 }, (_, i) => u + ((v - u) * i) / 80); return `M${X(u).toFixed(1)} ${b}${P.map((q) => `L${X(q).toFixed(1)} ${Y(q).toFixed(1)}`).join("")}L${X(v).toFixed(1)} ${b}Z`; };
    pon(s, W, 262, txt(0, 14, "Ventaja de A en la gente", { w: 600 }) + `<path d="${area(-30, 0)}" fill="${C.muestra}"/><path d="${area(0, 30)}" fill="${C.estimacion}"/>` + lin([0, b], [W, b], C.tinta, 2) + lin([X(0), y0], [X(0), b], C.tinta, 2) + [-20, 0, 20].map((v) => txt(X(v), b + 18, v === 0 ? "0" : `${v > 0 ? "+" : "-"}20`, { a: "middle", t: 13 })).join("") + leyenda(0, b + 46, C.muestra, "va primero B") + leyenda(W / 2, b + 46, C.estimacion, "va primero A") + txt(0, b + 78, `A va primero: ${p > 99.5 ? "más de 99" : p < 0.5 ? "menos de 1" : fijo(p, 0)} %`, { w: 600 }));
    cuenta(c.raiz, `= ${fijo(D, 0)} / ${fijo(E, 2)} = <b>${fijo(z, 2)}</b>`);
    nota.textContent = D === 0 ? "Sin ventaja, es una moneda al aire." : p > 97.5 ? "La ventaja supera lo que explicaría el azar." : p > 50 ? `Una de cada ${fijo(100 / (100 - p), 0)} veces iría primero B.` : "B va adelante en la encuesta.";
  };
  c.dibuja(pinta);
};

/** Un partido chico cerca del mínimo. */
export const vallaElectoral: Figura = (c) => {
  let t = 4, q = 30, n = 1200;
  const s = svg(c.raiz, "Porcentaje de votos válidos de un partido chico y la valla de 5 %"), nota = dice(c.raiz), h = el("div", "mandos", "", c.raiz);
  const m1 = mando(h, { rotulo: "Lo eligen, del total", min: 1, max: 8, paso: 0.5, valor: t, formato: (z) => `${fijo(z, 1)} %`, alMover: (z) => { t = z; pinta(); } });
  const m2 = mando(h, { rotulo: "No eligen a nadie", min: 0, max: 60, paso: 1, valor: q, formato: (z) => `${z} %`, alMover: (z) => { q = z; pinta(); } });
  const m3 = mando(h, { rotulo: "Entrevistados", min: 400, max: 6000, paso: 200, valor: n, alMover: (z) => { n = z; pinta(); } });
  casos([m1, m2, m3], [["El ejemplo", [4, 30, 1200]], ["Todos eligen", [4, 0, 1200]], ["Encuesta grande", [4, 30, 6000]]]);
  const pinta = () => {
    const W = s.ancho(), N = n * (1 - q / 100), p = t / (100 - q), E = 100 * Math.sqrt((p * (1 - p)) / N), P = 100 * p, z = (P - 5) / E, pr = 100 * Phi(z), X = (v: number) => 6 + (Math.min(20, Math.max(0, v)) / 20) * (W - 12), y = 92;
    pon(s, W, 230, txt(0, 14, "Porcentaje de los votos válidos", { w: 600 }) + rec(0, 44, X(5), 88, C.claro) + rec(0, 44, W, 88, "none", filete) + lin([X(5), 36], [X(5), 140], C.tinta, 4) + txt(X(5) + 8, 60, "valla, 5 %", { w: 600, t: 14 }) + circ(X(t), y - 14, 7, C.poblacion, TINTA) + lin([X(P - 1.96 * E), y + 14], [X(P + 1.96 * E), y + 14], C.estimacion, 5) + circ(X(P), y + 14, 9, C.estimacion) + [0, 5, 10, 15, 20].map((v) => txt(X(v), 158, v, { a: v === 0 ? "start" : v === 20 ? "end" : "middle", t: 13 })).join("") + leyenda(0, 188, C.poblacion, `del total, ${fijo(t, 1)} %`) + leyenda(W / 2, 188, C.estimacion, `válidos, ${fijo(P, 1)} %`) + txt(0, 220, `Pasa los votos: ${pr > 99.5 ? "más de 99" : pr < 0.5 ? "menos de 1" : fijo(pr, 0)} %`, { w: 600 }));
    cuenta(c.raiz, `= (${fijo(P, 2)} - 5) / ${fijo(E, 2)} = <b>${fijo(z, 2)}</b>`);
    nota.textContent = Math.abs(z) < 1.96 ? "El intervalo cruza la valla: la encuesta no alcanza para asegurarlo." : z > 0 ? "Todo el intervalo está por encima. Falta el número de escaños." : "Todo el intervalo queda por debajo.";
  };
  c.dibuja(pinta);
};

/** Aprobación, desaprobación y saldo con su margen. */
export const aprobacionGestion: Figura = (c) => {
  let a = 30, d = 60, n = 1200;
  const s = svg(c.raiz, "Aprobación, desaprobación y saldo con su margen"), nota = dice(c.raiz), h = el("div", "mandos", "", c.raiz), f = (z: number) => `${z} %`;
  const m1 = mando(h, { rotulo: "Aprueba", min: 5, max: 40, paso: 1, valor: a, formato: f, alMover: (z) => { a = z; pinta(); } });
  const m2 = mando(h, { rotulo: "Desaprueba", min: 5, max: 60, paso: 1, valor: d, formato: f, alMover: (z) => { d = z; pinta(); } });
  const m3 = mando(h, { rotulo: "Entrevistados", min: 200, max: 4000, paso: 200, valor: n, alMover: (z) => { n = z; pinta(); } });
  casos([m1, m2, m3], [["El ejemplo", [30, 60, 1200]], ["Un mes después", [32, 60, 1200]], ["Poco conocido", [30, 20, 1200]]]);
  const pinta = () => {
    const W = s.ancho(), S = a - d, E = 100 * Math.sqrt(((a + d) / 100 - (S / 100) ** 2) / n), M = 1.96 * E, X = (z: number) => 6 + ((z + 80) / 160) * (W - 12), g = (z: number) => (z > 0 ? `+${z}` : `${z}`);
    pon(s, W, 232, txt(0, 18, `Aprueba ${a} %`, { w: 600 }) + txt(W, 18, `Desaprueba ${d} %`, { a: "end", w: 600 }) + rec(0, 28, W, 28, C.poblacion, filete) + rec(0, 28, (a / 100) * W, 28, C.estimacion) + rec(W - (d / 100) * W, 28, (d / 100) * W, 28, C.muestra) + txt(0, 78, `No precisa ${100 - a - d} %`, { t: 14 }) + rotulo(W, 126, "Saldo", `${g(S)}, más o menos ${fijo(M, 1)}`) + lin([X(0), 128], [X(0), 172], C.tinta, 2) + lin([X(S - M), 150], [X(S + M), 150], C.estimacion, 6) + circ(X(S), 150, 9, C.estimacion) + lin([6, 176], [W - 6, 176], C.tinta, 2) + [-80, -40, 0, 40, 80].map((v) => txt(X(v), 196, g(v), { a: v === -80 ? "start" : v === 80 ? "end" : "middle", t: 13 })).join(""));
    cuenta(c.raiz, `= 1.96 × ${fijo(E, 2)} = <b>${fijo(M, 1)}</b>`);
    nota.textContent = Math.abs(S) < M ? "El saldo no se distingue de cero." : 100 - a - d >= 40 ? "Mucha gente no precisa: la aprobación baja puede ser desconocimiento." : `El margen del saldo es ${fijo(M / (196 * Math.sqrt(((a / 100) * (1 - a / 100)) / n)), 1)} veces el de la aprobación.`;
  };
  c.dibuja(pinta);
};

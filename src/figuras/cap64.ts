import { azar, num, suma } from "../comun/numeros";
import { C, casos, circ, dice, elige, el, filete, flecha, lin, mando, pol, quebrada, rec, svg, txt, type Figura, type P2 } from "./kit";
import { conNotas } from "./notas";

const CORTADA = 'stroke-dasharray="7 6"', BORDE = 'stroke="#fff" stroke-width="1.5"', NEGRO = "#15171b";
const phi = (z: number) => Math.exp((-z * z) / 2) / Math.sqrt(2 * Math.PI);
/** Área de la normal hasta z, sumando trapecios. */
const PHI = (z: number) => { const h = (z + 6) / 300; return h <= 0 ? 0 : h * (suma([...Array(301)].map((_, i) => phi(-6 + i * h))) - (phi(-6) + phi(z)) / 2); };
const menos = (v: number, d = 0) => (Math.round(v * 10 ** d) < 0 ? `−${num(-v, d)}` : num(Math.abs(v), d));

/** Dos indicadores, un distrito que se mueve y los que quedan igual que él. */
export const indiceCompuesto: Figura = (c) => {
  let que: "prom" | "geo" = "prom";
  const s = svg(c.raiz, "Dos distritos según agua y docentes, y la línea de los que valen lo mismo"), nota = dice(c.raiz);
  elige(c.raiz, [["prom", "Promedio"], ["geo", "Media geométrica"]] as const, que, (v) => { que = v; pinta(); }, "Combinación");
  const g = el("div", "mandos", "", c.raiz), ma = mando(g, { rotulo: "Agua en A", min: 0.05, max: 1, paso: 0.05, valor: 0.9, formato: (v) => num(v, 2), alMover: () => pinta() }), md = mando(g, { rotulo: "Docentes en A", min: 0.05, max: 1, paso: 0.05, valor: 0.1, formato: (v) => num(v, 2), alMover: () => pinta() });
  casos([ma, md], [["Muy desparejo", [0.9, 0.1]], ["Algo desparejo", [0.7, 0.3]], ["Parejo", [0.45, 0.45]]]);
  const pinta = () => {
    const a = ma.valor(), d = md.valor(), prom = que === "prom", v = prom ? (a + d) / 2 : Math.sqrt(a * d), W = Math.min(s.ancho(), 400), H = 300, x0 = 36, L = W - x0 - 10, h = H - 62, X = (t: number) => x0 + t * L, Y = (t: number) => 22 + h - t * h;
    const curva = prom ? ([[Math.max(0, 2 * v - 1), Math.min(1, 2 * v)], [Math.min(1, 2 * v), Math.max(0, 2 * v - 1)]] as P2[]) : [...Array(41)].map((_, i): P2 => { const x = v * v * (1 / (v * v)) ** (i / 40); return [x, (v * v) / x]; });
    const N = conNotas(W, H, txt(0, 14, "Docentes, de 0 a 1", { t: 14 }) + rec(x0, 22, L, h, C.poblacion, filete) + [0, 0.5, 1].map((t) => txt(x0 - 6, Y(t) + 5, num(t, 1), { a: "end", t: 14 }) + txt(X(t), H - 22, num(t, 1), { a: t === 1 ? "end" : "middle", t: 14 })).join("") + txt(W - 10, H - 4, "agua, de 0 a 1", { a: "end", t: 14 })
      + quebrada(curva.map(([x, y]): P2 => [X(x), Y(y)]), C.estimacion, 4) + circ(X(0.5), Y(0.5), 9, C.muestra, BORDE) + txt(X(0.5) + 13, Y(0.5) - 8, "B", { t: 16, w: 600, color: NEGRO }) + circ(X(a), Y(d), 10, C.estimacion, BORDE) + txt(X(a) + (a > 0.9 ? -14 : 14), Y(d) + (d > 0.9 ? 18 : -8), "A", { a: a > 0.9 ? "end" : "start", t: 16, w: 600, color: NEGRO }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = `A vale ${num(v, 2)} y B, 0.5. ${Math.abs(v - 0.5) < 0.005 ? "Empatan" : v > 0.5 ? "Gana A" : "Gana B"}. En la línea azul están los que valen lo mismo que A.`;
  };
  c.dibuja(pinta);
};

/** El peso escrito y la influencia de dos indicadores. */
export const pesosIndice: Figura = (c) => {
  const s = svg(c.raiz, "Peso escrito e influencia de dos indicadores"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const mw = mando(g, { rotulo: "Peso de vacunas", min: 5, max: 95, paso: 5, valor: 50, formato: (v) => `${v} %`, alMover: () => pinta() }), ma = mando(g, { rotulo: "Diferencias en vacunas", min: 0.02, max: 0.4, paso: 0.02, valor: 0.1, formato: (v) => num(v, 2), alMover: () => pinta() }), mb = mando(g, { rotulo: "Diferencias en agua", min: 0.02, max: 0.4, paso: 0.02, valor: 0.3, formato: (v) => num(v, 2), alMover: () => pinta() });
  casos([mw, ma, mb], [["Pesos iguales", [50, 0.1, 0.3]], ["Misma variación", [50, 0.2, 0.2]], ["Para que influyan igual", [75, 0.1, 0.3]]]);
  const pinta = () => {
    const w = mw.valor() / 100, a = (w * ma.valor()) ** 2, b = ((1 - w) * mb.valor()) ** 2, f = a / (a + b), W = s.ancho(), H = 178;
    const barra = (y: number, t: string, v: number) => txt(0, y, t, { t: 15, w: 600 }) + rec(0, y + 9, W * v, 40, C.estimacion) + rec(W * v, y + 9, W * (1 - v), 40, C.muestra) + (v > 0.14 ? txt(8, y + 35, `${num(100 * v, 0)} %`, { t: 16, w: 600, color: "#fff" }) : "") + (v < 0.86 ? txt(W - 8, y + 35, `${num(100 * (1 - v), 0)} %`, { a: "end", t: 16, w: 600, color: "#fff" }) : "");
    const N = conNotas(W, H, barra(16, "Peso escrito", w) + barra(90, "Influencia en el orden", f) + rec(0, 156, 14, 14, C.estimacion) + txt(20, 168, "vacunas", { t: 14 }) + rec(110, 156, 14, 14, C.muestra) + txt(130, 168, "agua", { t: 14 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = `Las vacunas pesan ${num(100 * w, 0)} % y explican el ${num(100 * f, 0)} % de las diferencias entre distritos. ${Math.abs(f - 0.5) < 0.03 && Math.abs(f - w) > 0.03 ? "Así las dos influyen lo mismo." : Math.abs(f - w) < 0.03 ? "Aquí el peso dice la verdad." : f < w ? "Casi todos los distritos se parecen en eso." : "Varían más que el agua, así que influyen más."}`;
  };
  c.dibuja(pinta);
};

/** El índice de cuatro distritos según el peso del primer indicador. */
export const ordenIndice: Figura = (c) => {
  const Z: [string, number, number][] = [["A", 0.9, 0.1], ["B", 0.5, 0.5], ["C", 0.3, 0.8], ["D", 0.6, 0.3]], COL = [C.estimacion, C.muestra, C.eje2, C.muestra];
  const s = svg(c.raiz, "Índice de cuatro distritos según el peso"), nota = dice(c.raiz), m = mando(c.raiz, { rotulo: "Peso del primer indicador", letra: "w", min: 0, max: 1, paso: 0.02, valor: 0.5, formato: (v) => num(v, 2), alMover: () => pinta() });
  casos([m], [["Peso 0.3", [0.3]], ["Peso 0.5", [0.5]], ["Peso 0.7", [0.7]]]);
  const pinta = () => {
    const w = m.valor(), W = s.ancho(), H = 300, x0 = 32, x1 = W - 24, X = (t: number) => x0 + t * (x1 - x0), Y = (v: number) => H - 42 - v * (H - 66), v = Z.map(([n, a, b]) => ({ n, i: w * a + (1 - w) * b })).sort((p, q) => q.i - p.i);
    const N = conNotas(W, H, txt(0, 14, "Índice", { t: 14 }) + rec(x0, 24, x1 - x0, H - 66, C.poblacion) + [0, 0.5, 1].map((t) => txt(x0 - 6, Y(t) + 5, num(t, 1), { a: "end", t: 14 }) + txt(X(t), H - 22, num(t, 1), { a: "middle", t: 14 })).join("") + txt(x1, H - 3, "peso del primer indicador", { a: "end", t: 14 }) + lin([X(w), 24], [X(w), H - 42], C.tinta, 3, CORTADA)
      + Z.map(([n, a, b], i) => lin([X(0), Y(b)], [X(1), Y(a)], COL[i], 4, n === "C" ? CORTADA : "") + circ(X(w), Y(w * a + (1 - w) * b), 7, COL[i], BORDE) + txt(x1 + 6, Y(a) + 5, n, { t: 16, w: 600 })).join(""), {});
    s.pon(W, N.H, N.s);
    const empate = v[0].i - v[1].i < 0.012;
    nota.textContent = `Orden: ${v.map((x) => x.n).join(", ")}. ${empate ? `${v[0].n} y ${v[1].n} casi empatan: un peso apenas distinto los da vuelta.` : `Primero queda ${v[0].n}, con ${num(v[0].i, 2)}.`}`;
  };
  c.dibuja(pinta);
};

/** Diferencias entre dos métodos, con el sesgo y los límites. */
export const limitesAcuerdo: Figura = (c) => {
  const r = azar(9), Q = [...Array(60)].map(() => [300 + 900 * r(), Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(2 * Math.PI * r())]), mz = suma(Q.map((q) => q[1])) / 60, sz = Math.sqrt(suma(Q.map((q) => (q[1] - mz) ** 2)) / 59);
  const s = svg(c.raiz, "Diferencia entre dos métodos en sesenta hogares"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const mb = mando(g, { rotulo: "Error que se repite", min: -300, max: 300, paso: 20, valor: -120, formato: (v) => `${menos(v)} soles`, alMover: () => pinta() }), ms = mando(g, { rotulo: "Error de cada hogar", min: 10, max: 200, paso: 10, valor: 150, formato: (v) => `${v} soles`, alMover: () => pinta() });
  casos([mb, ms], [["El ejemplo", [-120, 150]], ["Mucho sesgo", [-300, 20]], ["Sin sesgo", [0, 180]]]);
  const pinta = () => {
    const b = mb.valor(), sd = ms.valor(), P = Q.map(([a, z]) => { const d = b + (sd * (z - mz)) / sz; return [a, a + d, d]; }), lo = b - 1.96 * sd, hi = b + 1.96 * sd;
    const A = P.map((p) => p[0]), B = P.map((p) => p[1]), pm = (v: number[]) => suma(v) / 60, ma = pm(A), mB = pm(B), cor = suma(A.map((v, i) => (v - ma) * (B[i] - mB))) / Math.sqrt(suma(A.map((v) => (v - ma) ** 2)) * suma(B.map((v) => (v - mB) ** 2)));
    const W = s.ancho(), H = 310, x0 = 46, x1 = W - 4, X = (v: number) => x0 + 6 + ((v - 100) / 1400) * (x1 - x0 - 12), Y = (v: number) => 24 + ((700 - v) / 1400) * (H - 66);
    const N = conNotas(W, H, txt(0, 14, "Pregunta menos diario, en soles", { t: 14 }) + rec(x0, 24, x1 - x0, H - 66, C.poblacion) + rec(x0, Y(hi), x1 - x0, Y(lo) - Y(hi), C.escena, 'fill-opacity="0.4"') + [-600, -300, 0, 300, 600].map((v) => txt(x0 - 6, Y(v) + 5, menos(v), { a: "end", t: 14 })).join("") + lin([x0, Y(0)], [x1, Y(0)], NEGRO, 2) + lin([x0, Y(b)], [x1, Y(b)], C.real, 4) + [lo, hi].map((v) => lin([x0, Y(v)], [x1, Y(v)], C.estimacion, 3, CORTADA)).join("")
      + P.map(([p, q, d]) => circ(X((p + q) / 2), Y(d), 4, C.muestra, 'stroke="#fff" stroke-width="1"')).join("") + [400, 800, 1200].map((v) => txt(X(v), H - 24, v, { a: "middle", t: 14 })).join("") + txt(x1, H - 5, "promedio de los dos métodos", { a: "end", t: 14 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = `La correlación es ${num(cor, 2)}. En un hogar, la pregunta puede dar entre ${menos(lo)} y ${menos(hi)} soles de diferencia, entre las líneas azules.`;
  };
  c.dibuja(pinta);
};

/** Cuánto puede moverse un puntaje sin que la persona cambie. */
export const cambioDetectable: Figura = (c) => {
  const s = svg(c.raiz, "Cambio visto y cambio que puede producir el ruido"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const mr = mando(g, { rotulo: "Fiabilidad", letra: "r", min: 0.5, max: 0.98, paso: 0.02, valor: 0.84, formato: (v) => num(v, 2), alMover: () => pinta() }), md = mando(g, { rotulo: "Cambio visto", min: -20, max: 20, paso: 1, valor: 8, formato: (v) => `${menos(v)} puntos`, alMover: () => pinta() }), mn = mando(g, { rotulo: "Personas", letra: "n", min: 1, max: 100, paso: 1, valor: 1, alMover: () => pinta() });
  casos([mr, md, mn], [["Una niña", [0.84, 8, 1]], ["Prueba más fiable", [0.94, 8, 1]], ["Grupo de 100", [0.84, 8, 100]]]);
  const pinta = () => {
    const r = mr.valor(), d = md.valor(), n = mn.valor(), e = (Math.SQRT2 * 10 * Math.sqrt(1 - r)) / Math.sqrt(n), cm = 1.96 * e, W = s.ancho(), H = 224, X = (v: number) => W / 2 + (v / 30) * (W / 2 - 8), Y0 = H - 50, alto = 128, y = (v: number) => Y0 - alto * Math.exp(-((v / e) ** 2) / 2), P = [...Array(121)].map((_, i): P2 => { const v = -30 + i / 2; return [X(v), y(v)]; }), dentro = [...Array(61)].map((_, i): P2 => { const v = Math.max(-30, Math.min(30, -cm + (i / 30) * cm)); return [X(v), y(v)]; });
    const fino = [...Array(81)].map((_, i): P2 => { const v = (-4 + i / 10) * e; return [X(v), y(v)]; }).filter(([x]) => x > 0 && x < W);
    const fuera = Math.abs(d) > cm;
    const N = conNotas(W, H, txt(0, 14, "Cambios que da el puro ruido", { t: 14 }) + pol([...dentro, [dentro[60][0], Y0], [dentro[0][0], Y0]], C.poblacion) + quebrada(e < 2 ? fino : P, C.muestra, 3) + lin([0, Y0], [W, Y0]) + lin([X(d), 36], [X(d), Y0], fuera ? C.estimacion : C.real, 4) + circ(X(d), 36, 7, fuera ? C.estimacion : C.real, BORDE) + [-20, -10, 0, 10, 20].map((v) => txt(X(v), Y0 + 20, menos(v), { a: "middle", t: 14 })).join("") + txt(W, H - 6, "cambio, en puntos", { a: "end", t: 14 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = `El ruido solo da cambios de hasta ${num(cm, 1)} puntos, en blanco. ${fuera ? "Este pasa de ahí: se le puede creer." : "Este cae dentro: no se distingue del ruido."}`;
  };
  c.dibuja(pinta);
};

/** Dos grupos de hogares, un corte y lo que cuestan los errores. */
export const puntoCorte: Figura = (c) => {
  const costo = (t: number, k: number) => { const fu = 300 * PHI(t - 5.5), de = 700 * (1 - PHI(t - 3.5)); return { fu, de, c: fu * k + de }; }, T = [...Array(41)].map((_, i) => 2 + i / 10);
  const s = svg(c.raiz, "Puntaje de los hogares pobres y no pobres, con un corte"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const mt = mando(g, { rotulo: "Corte del puntaje", min: 2, max: 6, paso: 0.1, valor: 5, formato: (v) => num(v, 1), alMover: () => pinta() }), mk = mando(g, { rotulo: "Dejar fuera es peor", min: 1, max: 15, paso: 1, valor: 3, formato: (v) => (v === 1 ? "igual" : `${v} veces`), alMover: () => pinta() });
  casos([mt, mk], [["Corte alto", [5.5, 3]], ["Igual de malos", [4.9, 1]], ["Diez veces peor", [3.8, 10]]]);
  const pinta = () => {
    const t = mt.valor(), k = mk.valor(), q = costo(t, k), mej = T.reduce((a, b) => (costo(b, k).c < costo(a, k).c ? b : a)), W = s.ancho(), H = 262, X = (v: number) => ((v - 0.5) / 8) * W, Y0 = H - 72, Y = (d: number) => Y0 - d * 480, den = (m: number, p: number, a: number, b: number): P2[] => [...Array(41)].map((_, i) => { const v = a + ((b - a) * i) / 40; return [X(v), Y(p * phi(v - m))]; }), area = (p: P2[]) => [...p, [p[40][0], Y0] as P2, [p[0][0], Y0] as P2];
    const N = conNotas(W, H, pol(area(den(3.5, 0.7, 0.5, 8.5)), C.poblacion, filete) + pol(area(den(3.5, 0.7, t, 8.5)), C.estimacion, 'fill-opacity="0.75"') + pol(area(den(5.5, 0.3, 0.5, t)), C.real, 'fill-opacity="0.85"') + quebrada(den(5.5, 0.3, 0.5, 8.5), C.muestra, 4) + lin([0, Y0], [W, Y0]) + lin([X(t), 22], [X(t), Y0], C.tinta, 4) + txt(Math.min(W - 30, X(t) + 8), 34, "entran", { t: 14 }) + lin([X(mej), Y0 + 2], [X(mej), Y0 + 18], C.tinta, 4) + txt(X(mej), Y0 + 34, "menor costo", { a: "middle", t: 14 })
      + rec(0, H - 26, 14, 14, C.real) + txt(20, H - 14, `${num(q.fu, 0)} pobres fuera`, { t: 14 }) + rec(W / 2, H - 26, 14, 14, C.estimacion) + txt(W / 2 + 20, H - 14, `${num(q.de, 0)} no pobres dentro`, { t: 14 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = `De mil hogares, 300 son pobres, los de la línea negra. ${Math.abs(t - mej) < 0.15 ? "Este corte es el que menos cuesta." : t > mej ? "Bajar el corte costaría menos: hoy se deja fuera a demasiados." : "Subir el corte costaría menos: hoy entran demasiados que no son pobres."}`;
  };
  c.dibuja(pinta);
};

/** Cuatro preguntas en dos versiones, y una que se marca más alto por la traducción. */
export const invarianza: Figura = (c) => {
  const B = [3.2, 2.8, 3.4, 3];
  let que = "todas";
  const s = svg(c.raiz, "Promedio de cuatro preguntas en dos versiones de una escala"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const mr = mando(g, { rotulo: "Diferencia real de confianza", min: 0, max: 0.6, paso: 0.05, valor: 0.15, formato: (v) => num(v, 2), alMover: () => pinta() }), mt = mando(g, { rotulo: "Lo que agrega la traducción", min: 0, max: 1.2, paso: 0.1, valor: 0.4, formato: (v) => num(v, 1), alMover: () => pinta() });
  casos([mr, mt], [["El ejemplo", [0.15, 0.4]], ["Misma confianza", [0, 0.8]], ["Buena traducción", [0.3, 0]]]);
  elige(c.raiz, [["todas", "Las cuatro"], ["tres", "Sin la pregunta 4"]] as const, que, (v) => { que = v; pinta(); }, "Se promedian");
  const pinta = () => {
    const d = mr.valor(), t = mt.valor(), n = que === "todas" ? 4 : 3, V = B.map((v, i) => v + d + (i === 3 ? t : 0)), dif = d + (n === 4 ? t / 4 : 0), W = s.ancho(), H = 252, a = W / 4, Y = (v: number) => H - 50 - ((v - 1) / 4) * (H - 86);
    const N = conNotas(W, H, rec(0, 2, 14, 14, C.poblacion, filete) + txt(20, 14, "castellano", { t: 14 }) + rec(110, 2, 14, 14, C.estimacion) + txt(130, 14, "quechua", { t: 14 }) + B.map((v, i) => { const x = i * a, w = a / 2 - 8, op = i < n ? "" : ' opacity="0.35"'; return `<g${op}>` + rec(x + 6, Y(v), w, Y(1) - Y(v), C.poblacion, filete) + rec(x + 6 + w, Y(V[i]), w, Y(1) - Y(V[i]), C.estimacion, filete) + txt(x + 6 + 1.5 * w, Y(V[i]) - 6, `+${num(V[i] - v, 2)}`, { a: "middle", t: 14, w: 600 }) + "</g>" + txt(x + 6 + w, Y(1) + 20, `P${i + 1}`, { a: "middle", t: 14 }); }).join("") + lin([0, Y(1)], [W, Y(1)]) + txt(0, H - 6, `Diferencia en la escala: ${num(dif, 2)}`, { t: 16, w: 600 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = `La diferencia real es ${num(d, 2)}. ${dif - d > 0.004 ? `La traducción de la pregunta 4 agrega ${num(dif - d, 2)} al promedio.` : t > 0 ? "Sin la pregunta 4, la escala da la diferencia real." : "Todas las preguntas suben lo mismo, y la escala dice la verdad."}`;
  };
  c.dibuja(pinta);
};

/** Tres dibujos con las mismas correlaciones. */
export const modeloEstructural: Figura = (c) => {
  let que: "ida" | "comun" | "vuelta" = "ida";
  const s = svg(c.raiz, "Diagrama de flechas entre capacitación, confianza y pago"), nota = dice(c.raiz);
  elige(c.raiz, [["ida", "En cadena"], ["comun", "Causa común"], ["vuelta", "Al revés"]] as const, que, (v) => { que = v; pinta(); }, "Dibujo");
  const g = el("div", "mandos", "", c.raiz), ma = mando(g, { rotulo: "Capacitación y confianza", min: 0, max: 0.9, paso: 0.1, valor: 0.5, formato: (v) => num(v, 1), alMover: () => pinta() }), mb = mando(g, { rotulo: "Confianza y pago", min: 0, max: 0.9, paso: 0.1, valor: 0.4, formato: (v) => num(v, 1), alMover: () => pinta() });
  casos([ma, mb], [["El ejemplo", [0.5, 0.4]], ["Muy ligadas", [0.9, 0.8]], ["Un tramo roto", [0.8, 0]]]);
  const pinta = () => {
    const a = ma.valor(), b = mb.valor(), W = Math.min(s.ancho(), 520), H = 236, w = 108, cx: P2 = [w / 2 + 1, 150], cm: P2 = [W / 2, 40], cp: P2 = [W - w / 2 - 1, 150];
    const caja = ([x, y]: P2, t: string) => rec(x - w / 2, y - 20, w, 40, C.poblacion, filete) + txt(x, y + 5, t, { a: "middle", t: 15, w: 600, color: NEGRO });
    const bajoIzq: P2 = [cm[0] - 34, 62], bajoDer: P2 = [cm[0] + 34, 62], ix: P2 = [cx[0] + 6, 128], dx: P2 = [cp[0] - 6, 128];
    const N = conNotas(W, H, (que === "ida" ? flecha(ix, bajoIzq, C.estimacion, 5) : flecha(bajoIzq, ix, C.estimacion, 5)) + (que === "vuelta" ? flecha(dx, bajoDer, C.estimacion, 5) : flecha(bajoDer, dx, C.estimacion, 5)) + caja(cx, "capacitación") + caja(cm, "confianza") + caja(cp, "pago")
      + txt((ix[0] + bajoIzq[0]) / 2 - 12, 88, num(a, 1), { a: "end", t: 17, w: 600 }) + txt((dx[0] + bajoDer[0]) / 2 + 12, 88, num(b, 1), { t: 17, w: 600 }) + lin([cx[0] + w / 2 + 4, 150], [cp[0] - w / 2 - 4, 150], C.tinta, 2, CORTADA) + txt(W / 2, 200, `Correlación esperada entre capacitación y pago: `, { a: "middle", t: 14 }) + txt(W / 2, 224, num(a * b, 2), { a: "middle", t: 19, w: 600 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = que === "ida" ? "Capacitar sube la confianza, y la confianza sube el pago. Cambia el dibujo y mira la correlación." : que === "comun" ? "La confianza mueve las otras dos. Capacitar no sirve de nada, y la correlación es la misma." : "El pago sube la confianza, y esta trae capacitación. La correlación sigue igual.";
  };
  c.dibuja(pinta);
};

/** Dos perfiles y la probabilidad de ser de cada uno según tres respuestas. */
export const clasesLatentes: Figura = (c) => {
  const P = [[0.9, 0.8, 0.7], [0.2, 0.1, 0.3]], Q = ["Banco", "Compra", "Trámites"], y = [1, 1, 0];
  const s = svg(c.raiz, "Perfil de dos clases y respuestas de una persona"), nota = dice(c.raiz);
  Q.forEach((q, j) => elige(c.raiz, [[1, `${q}: sí`], [0, `${q}: no`]] as const, y[j], (v) => { y[j] = v; pinta(); }, q));
  const m = mando(c.raiz, { rotulo: "Tamaño de la clase digital", min: 5, max: 95, paso: 5, valor: 40, formato: (v) => `${v} %`, alMover: () => pinta() });
  const pinta = () => {
    const t = m.valor() / 100, l = P.map((p, k) => (k ? 1 - t : t) * p.reduce((a, v, j) => a * (y[j] ? v : 1 - v), 1)), f = l[0] / (l[0] + l[1]), W = s.ancho(), H = 306, x0 = 40, a = (W - x0) / 3, X = (j: number) => x0 + (j + 0.5) * a, Y = (v: number) => 24 + (1 - v) * 150;
    const N = conNotas(W, H, txt(0, 14, "Probabilidad de decir sí", { t: 14 }) + rec(x0, 24, W - x0, 150, C.poblacion) + [0, 0.5, 1].map((v) => txt(x0 - 6, Y(v) + 5, num(v, 1), { a: "end", t: 14 })).join("") + P.map((p, k) => quebrada(p.map((v, j): P2 => [X(j), Y(v)]), k ? C.muestra : C.estimacion, 4) + p.map((v, j) => circ(X(j), Y(v), 6, k ? C.muestra : C.estimacion, BORDE)).join("")).join("") + txt(X(0) - 12, Y(0.9) + 24, "digital", { a: "middle", t: 14, color: NEGRO }) + txt(X(0) - 12, Y(0.2) - 14, "presencial", { a: "middle", t: 14, color: NEGRO }) + Q.map((q, j) => txt(X(j), 194, `${q}: ${y[j] ? "sí" : "no"}`, { a: "middle", t: 14, w: 600 })).join("")
      + txt(0, 226, "Probabilidad de ser de cada clase", { t: 14 }) + rec(0, 236, W * f, 36, C.estimacion) + rec(W * f, 236, W * (1 - f), 36, C.muestra) + (f > 0.12 ? txt(8, 260, num(f, 2), { t: 16, w: 600, color: "#fff" }) : "") + (f < 0.88 ? txt(W - 8, 260, num(1 - f, 2), { a: "end", t: 16, w: 600, color: "#fff" }) : "") + txt(0, 294, "digital", { t: 14 }) + txt(W, 294, "presencial", { a: "end", t: 14 }), {});
    s.pon(W, N.H, N.s);
    const si = suma(y);
    nota.textContent = `Con ${si === 0 ? "ningún sí" : si === 1 ? "un sí" : si === 2 ? "dos sí" : "tres sí"}, la probabilidad de ser digital es ${num(f, 2)}. ${f > 0.9 || f < 0.1 ? "Casi no hay duda." : "Queda duda: no conviene tratarla como si se supiera."}`;
  };
  c.dibuja(pinta);
};

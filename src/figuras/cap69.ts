import { azar, cuantil, num, Phi, suma } from "../comun/numeros";
import { boton, C, casos, circ, dice, elige, el, filete, lin, mando, quebrada, rec, svg, txt, type Figura, type P2 } from "./kit";
import { conNotas } from "./notas";

const CORTADA = 'stroke-dasharray="7 6"', BORDE = 'stroke="#fff" stroke-width="1.5"', NEGRO = "#15171b", prom = (v: number[]) => suma(v) / v.length;
const phi = (z: number) => Math.exp((-z * z) / 2) / Math.sqrt(2 * Math.PI), logis = (t: number) => 1 / (1 + Math.exp(-t)), pc = (v: number) => `${num(v)} %`;
const pendiente = (x: number[], y: number[], w = x.map(() => 1)) => { const s = suma(w), a = suma(x.map((v, i) => v * w[i])) / s, b = suma(y.map((v, i) => v * w[i])) / s, m = suma(x.map((v, i) => w[i] * (v - a) * (y[i] - b))) / suma(x.map((v, i) => w[i] * (v - a) ** 2)); return [b - m * a, m] as const; };
/** Columnas de valores normales con promedio 0, desviación 1 y sin relación entre ellas. */
const normales = (semilla: number, n: number, k: number) => {
  const r = azar(semilla), salen: number[][] = [];
  for (let j = 0; j < k; j++) {
    let v = [...Array(n)].map(() => Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(2 * Math.PI * r()));
    const m = prom(v); v = v.map((x) => x - m);
    for (const u of salen) { const q = suma(v.map((x, i) => x * u[i])) / n; v = v.map((x, i) => x - q * u[i]); }
    const d = Math.sqrt(prom(v.map((x) => x * x))); salen.push(v.map((x) => x / d));
  }
  return salen;
};

/** Tres distritos y dos rectas: cada uno cuenta igual, o según sus entrevistas. */
export const varianzaDesigual: Figura = (c) => {
  const x = [0, 3, 6], y = [10, 16, 10], s = svg(c.raiz, "Tres distritos con la recta común y la recta con pesos"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const ma = mando(g, { rotulo: "Entrevistas en A", min: 50, max: 600, paso: 50, valor: 300, alMover: () => pinta() }), mc = mando(g, { rotulo: "Entrevistas en C", min: 50, max: 600, paso: 50, valor: 100, alMover: () => pinta() });
  casos([ma, mc], [["El ejemplo", [300, 100]], ["Iguales", [200, 200]], ["C más grande", [100, 600]]]);
  const pinta = () => {
    const w = [ma.valor(), 200, mc.valor()], W = s.ancho(), H = 272, X = (v: number) => 62 + (v / 6) * (W - 116), Y = (v: number) => 210 - ((v - 6) / 12) * 180, [a, b] = pendiente(x, y, w), [d, e] = pendiente(x, y);
    const N = conNotas(W, H, rec(28, 24, W - 28, 192, C.poblacion) + [10, 15].map((k) => txt(22, Y(k) + 5, k, { a: "end", t: 14 })).join("") + txt(0, 14, "Puntaje", { t: 14 }) + lin([X(-0.4), Y(d - 0.4 * e)], [X(6.4), Y(d + 6.4 * e)], NEGRO, 3, CORTADA) + lin([X(-0.4), Y(a - 0.4 * b)], [X(6.4), Y(a + 6.4 * b)], C.estimacion, 5) + x.map((v, i) => { const r = 5 + Math.sqrt(w[i]) * 0.75; return circ(X(v), Y(y[i]), r, C.muestra, BORDE) + txt(X(v), Y(y[i]) + 5, "ABC"[i], { a: "middle", t: 14, w: 600, color: "#fff" }); }).join("") + x.map((v) => txt(X(v), 236, v, { a: "middle", t: 14 })).join("") + txt(W, 260, "horas de taller", { a: "end", t: 14 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = Math.abs(b) < 0.005 ? "Con el mismo peso en A y en C, las dos rectas son planas." : `La recta azul usa pesos y ${b > 0 ? "sube" : "baja"} ${num(Math.abs(b), 2)} por hora. La cortada trata igual a los tres y queda plana.`;
  };
  c.dibuja(pinta);
};

/** El error se suma a la variable explicativa y la recta se acuesta. */
export const errorEnX: Figura = (c) => {
  const [z, e, u] = normales(3, 80, 3); let que: "x" | "y" = "x";
  const s = svg(c.raiz, "Puntos con la recta verdadera y la que sale con el error"), nota = dice(c.raiz);
  elige(c.raiz, [["x", "En la explicativa"], ["y", "En el resultado"]] as const, que, (v) => { que = v; pinta(); }, "Dónde está el error");
  const m = mando(c.raiz, { rotulo: "Tamaño del error", min: 0, max: 1.5, paso: 0.05, valor: 0.5, formato: (v) => num(v, 2), alMover: () => pinta() });
  casos([m], [["Sin error", [0]], ["Fiabilidad 0.8", [0.5]], ["Fiabilidad 0.5", [1]]]);
  const pinta = () => {
    const d = m.valor(), x = z.map((v, i) => v + (que === "x" ? d * u[i] : 0)), y = z.map((v, i) => 5 * v + 2 * e[i] + (que === "y" ? 5 * d * u[i] : 0)), [a, b] = pendiente(x, y), W = s.ancho(), H = 274, X = (v: number) => W / 2 + (v / 4) * (W / 2), Y = (v: number) => 122 - (v / 18) * 112;
    const N = conNotas(W, H, rec(0, 10, W, 224, C.poblacion) + x.map((v, i) => (Math.abs(v) < 3.9 && Math.abs(y[i]) < 17.3 ? circ(X(v), Y(y[i]), 5, C.muestra, BORDE) : "")).join("") + lin([X(-3), Y(-15)], [X(3), Y(15)], C.real, 4) + lin([X(-3), Y(a - 3 * b)], [X(3), Y(a + 3 * b)], C.estimacion, 5) + lin([0, 256], [22, 256], C.real, 4) + txt(28, 261, "verdadera", { t: 15 }) + lin([112, 256], [134, 256], C.estimacion, 5) + txt(140, 261, "la que sale", { t: 15 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = d < 0.01 ? "Sin error, las dos rectas son la misma: 5 puntos." : que === "x" ? `La fiabilidad es ${num(1 / (1 + d * d), 2)}. La pendiente baja de 5 a ${num(b, 1)}.` : `Los puntos se alejan de la recta y la pendiente sigue en ${num(b, 1)}.`;
  };
  c.dibuja(pinta);
};

/** Lo que queda en el coeficiente según la fiabilidad del control. */
export const controlMalMedido: Figura = (c) => {
  const s = svg(c.raiz, "Coeficiente de los libros según la fiabilidad del control"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const mr = mando(g, { rotulo: "Fiabilidad del control", letra: "r", min: 0, max: 1, paso: 0.05, valor: 0.5, formato: (v) => num(v, 2), alMover: () => pinta() }), mp = mando(g, { rotulo: "Correlación con el control", letra: "ρ", min: 0.1, max: 0.9, paso: 0.1, valor: 0.6, formato: (v) => num(v, 1), alMover: () => pinta() });
  casos([mr, mp], [["Una pregunta", [0.5, 0.6]], ["Un índice", [0.8, 0.6]], ["Sin error", [1, 0.6]]]);
  const f = (p: number, r: number) => (p * (1 - r)) / (1 - p * p * r);
  const pinta = () => {
    const r = mr.valor(), p = mp.valor(), W = s.ancho(), H = 262, X = (v: number) => 34 + v * (W - 52), Y = (v: number) => 208 - v * 180, q = f(p, r);
    const N = conNotas(W, H, [0, 0.5, 1].map((k) => txt(26, Y(k) + 5, num(k, 1), { a: "end", t: 14 }) + lin([34, Y(k)], [W, Y(k)], C.tinta, k ? 0.7 : 2)).join("") + quebrada([...Array(51)].map((_, i): P2 => [X(i / 50), Y(f(p, i / 50))]), C.muestra, 4) + lin([X(r), Y(0)], [X(r), Y(q)], C.estimacion, 3) + circ(X(r), Y(q), 9, C.estimacion, BORDE) + [0, 0.5, 1].map((k) => txt(X(k), 228, num(k, 1), { a: "middle", t: 14 })).join("") + txt(W, 252, "fiabilidad del control", { a: "end", t: 14 }) + txt(0, 12, "Coeficiente de los libros", { t: 14 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = r > 0.995 ? "Con el control sin error, el coeficiente es 0, que es la verdad." : r < 0.005 ? `Un control que es puro ruido no quita nada. Queda ${num(p, 2)}.` : `Los libros no tienen efecto. Aun así, sale ${num(q, 2)}: el control quitó el ${num(100 * (1 - q / p), 0)}\u00a0% de lo que debía.`;
  };
  c.dibuja(pinta);
};

/** Dos variables unidas solo por la edad, antes y después de quitarla. */
export const correlacionParcial: Figura = (c) => {
  const [z, u, v] = normales(8, 90, 3); let que: "todo" | "sin" = "todo";
  const s = svg(c.raiz, "Zapato y vocabulario de noventa niños"), nota = dice(c.raiz);
  elige(c.raiz, [["todo", "Como están"], ["sin", "Sin la edad"]] as const, que, (k) => { que = k; pinta(); }, "Datos");
  const m = mando(c.raiz, { rotulo: "Relación propia, sin la edad", min: -0.8, max: 0.8, paso: 0.1, valor: 0, formato: (k) => num(k, 1), alMover: () => pinta() });
  const pinta = () => {
    const p = m.valor(), rx = u, ry = u.map((k, i) => p * k + Math.sqrt(1 - p * p) * v[i]), todo = que === "todo", x = todo ? z.map((k, i) => 0.8 * k + 0.6 * rx[i]) : rx, y = todo ? z.map((k, i) => 0.6 * k + 0.8 * ry[i]) : ry, r = todo ? 0.48 + 0.48 * p : p, W = s.ancho(), H = 274, X = (k: number) => W / 2 + (k / 3.2) * (W / 2), Y = (k: number) => 126 - (k / 3.2) * 108;
    const N = conNotas(W, H, txt(0, 12, todo ? "Vocabulario" : "Vocabulario, sin lo que explica la edad", { t: 14 }) + rec(0, 20, W, 212, C.poblacion) + x.map((k, i) => (Math.abs(k) < 3.1 && Math.abs(y[i]) < 3 ? circ(X(k), Y(y[i]), 5, todo && z[i] < 0 ? C.poblacion : C.muestra, todo && z[i] < 0 ? filete : BORDE) : "")).join("") + lin([X(-2.6), Y(-2.6 * r)], [X(2.6), Y(2.6 * r)], C.estimacion, 5) + txt(W, 250, todo ? "zapato" : "zapato, sin la edad", { a: "end", t: 14 }) + (todo ? circ(8, 262, 6, C.poblacion, filete) + txt(20, 267, "menores", { t: 14 }) + circ(98, 262, 6, C.muestra) + txt(110, 267, "mayores", { t: 14 }) : ""), {});
    s.pon(W, N.H, N.s);
    nota.textContent = todo ? `La correlación es ${num(r, 2)}. La edad sola ya crea una de 0.48.` : Math.abs(p) < 0.05 ? "Entre niños de la misma edad, la correlación es 0." : `Sin la edad queda una correlación de ${num(p, 1)}.`;
  };
  c.dibuja(pinta);
};

/** La recta y la curva logística para una probabilidad. */
export const rectaSiNo: Figura = (c) => {
  const s = svg(c.raiz, "Porcentaje que termina según las horas, con recta y con curva"), nota = dice(c.raiz), m = mando(c.raiz, { rotulo: "Horas de tutoría", min: 0, max: 7, paso: 0.5, valor: 6, formato: (v) => num(v, 1), alMover: () => pinta() });
  casos([m], [["2 horas", [2]], ["4 horas", [4]], ["6 horas", [6]]]);
  const recta = (h: number) => 20 + 15 * h, curva = (h: number) => 100 * logis(-1.386 + 0.693 * h);
  const pinta = () => {
    const h = m.valor(), W = s.ancho(), H = 270, X = (v: number) => 48 + (v / 7) * (W - 62), Y = (v: number) => 214 - (v / 130) * 186, a = recta(h), b = curva(h);
    const N = conNotas(W, H, rec(48, Y(100), W - 48, Y(0) - Y(100), C.poblacion) + [0, 50, 100].map((k) => txt(42, Y(k) + 5, `${k} %`, { a: "end", t: 14 })).join("") + lin([48, Y(100)], [W, Y(100)], C.tinta, 1.5) + lin([48, Y(0)], [W, Y(0)], C.tinta, 2) + quebrada([...Array(36)].map((_, i): P2 => [X(i / 5), Y(curva(i / 5))]), NEGRO, 4) + lin([X(0), Y(20)], [X(7), Y(recta(7))], C.estimacion, 4) + circ(X(h), Y(b), 8, NEGRO, BORDE) + circ(X(h), Y(a), 8, C.estimacion, BORDE) + [0, 2, 4, 6].map((k) => txt(X(k), 234, k, { a: "middle", t: 14 })).join("") + txt(W, 234, "horas", { a: "end", t: 14 }) + lin([0, 258], [20, 258], C.estimacion, 4) + txt(26, 263, "recta", { t: 15 }) + lin([84, 258], [104, 258], NEGRO, 4) + txt(110, 263, "logística", { t: 15 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = a > 100 ? `Con ${num(h, 1)} horas, la recta predice ${num(a, 0)}\u00a0%, que no existe. La logística, ${num(b, 0)}\u00a0%.` : `Con ${num(h, 1)} ${h === 1 ? "hora" : "horas"}, la recta predice ${num(a, 0)}\u00a0% y la logística ${num(b, 0)}\u00a0%.`;
  };
  c.dibuja(pinta);
};

/** El mismo cambio en momios mueve distinto según el punto de partida. */
export const regresionProporcion: Figura = (c) => {
  const s = svg(c.raiz, "Parte de la tierra con riego, sin crédito y con crédito"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const mp = mando(g, { rotulo: "Promedio sin crédito", min: 2, max: 98, paso: 1, valor: 20, formato: pc, alMover: () => pinta() }), mv = mando(g, { rotulo: "Veces que crecen los momios", min: 1, max: 10, paso: 0.5, valor: 4, formato: (v) => num(v, 1), alMover: () => pinta() });
  casos([mp, mv], [["El ejemplo", [20, 4]], ["Desde la mitad", [50, 4]], ["Casi todo", [90, 4]]]);
  const pinta = () => {
    const p = mp.valor() / 100, o = (p / (1 - p)) * mv.valor(), q = o / (1 + o), W = s.ancho(), H = 188;
    const f = (y: number, t: string, v: number, col: string) => txt(0, y, `${t}: ${num(100 * v, 0)} %`, { t: 15, w: 600 }) + rec(1, y + 9, W - 2, 34, C.poblacion, filete) + rec(2, y + 10, (W - 4) * v, 32, col);
    const N = conNotas(W, H, f(16, "Sin crédito", p, C.muestra) + f(88, "Con crédito", q, C.estimacion) + [0, 50, 100].map((k) => txt((k / 100) * W, 156, `${k} %`, { a: k ? (k === 100 ? "end" : "middle") : "start", t: 14 })).join("") + txt(W / 2, 180, "de la tierra con riego", { a: "middle", t: 14 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = mv.valor() === 1 ? "Con momios iguales no hay ningún cambio." : `Los momios se multiplican por ${num(mv.valor(), 1)} y el promedio sube ${num(100 * (q - p), 0)} puntos. Desde otro punto de partida subiría distinto.`;
  };
  c.dibuja(pinta);
};

/** Dos grupos y un puntaje máximo. */
export const valorTope: Figura = (c) => {
  const s = svg(c.raiz, "Notas de dos grupos, con un puntaje máximo"), nota = dice(c.raiz), m = mando(c.raiz, { rotulo: "Puntaje máximo", min: 14, max: 34, paso: 1, valor: 20, alMover: () => pinta() });
  casos([m], [["Fácil", [16]], ["Hasta 20", [20]], ["Difícil", [32]]]);
  const media = (mu: number, t: number) => { const z = (t - mu) / 4; return mu * Phi(z) - 4 * phi(z) + t * (1 - Phi(z)); };
  const pinta = () => {
    const t = m.valor(), W = s.ancho(), H = 296, X = (v: number) => 10 + ((v - 4) / 31) * (W - 20), a = media(16, t), b = media(22, t);
    const f = (y: number, n: string, mu: number, md: number) => { const P = [...Array(63)].map((_, i): P2 => [X(4 + i / 2), y - phi((4 + i / 2 - mu) / 4) * 170]), pt = 1 - Phi((t - mu) / 4), vis = P.filter((p) => p[0] <= X(t)), pasa = P.filter((p) => p[0] >= X(t)); return `<polygon points="${[[X(4), y], ...vis, [X(t), y]].map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ")}" fill="${C.poblacion}" ${filete}/>` + (pasa.length > 1 ? quebrada(pasa, C.tinta, 2, 'stroke-dasharray="4 4"') : "") + rec(X(t) - 7, y - pt * 74, 14, pt * 74, C.muestra) + lin([X(md), y - 78], [X(md), y], C.estimacion, 4) + txt(0, y - 86, `${n}: promedio ${num(md, 1)}`, { t: 15, w: 600 }) + lin([10, y], [W - 10, y]); };
    const N = conNotas(W, H, f(104, "Comparación", 16, a) + f(226, "Programa", 22, b) + [10, 20, 30].map((k) => txt(X(k), 246, k, { a: "middle", t: 14 })).join("") + txt(W, 246, "nota", { a: "end", t: 14 }) + rec(0, 268, 14, 14, C.muestra) + txt(20, 281, `con el máximo: ${num(100 * (1 - Phi((t - 16) / 4)), 0)} y ${num(100 * (1 - Phi((t - 22) / 4)), 0)} %`, { t: 15 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = b - a > 5.9 ? "Casi nadie llega al máximo, y la diferencia se ve completa: 6 puntos." : `La diferencia real es de 6 puntos. Con un máximo de ${t}, se ven ${num(b - a, 1)}.`;
  };
  c.dibuja(pinta);
};

/** Nueve alumnos y dos maneras de cortar la muestra. */
export const cortarResultado: Figura = (c) => {
  const x = [0, 0, 0, 1, 1, 1, 2, 2, 2], y = x.map((v, i) => 4 + 2 * v + 2 * ((i % 3) - 1)); let que: "no" | "nota" | "taller" = "nota";
  const s = svg(c.raiz, "Notas de nueve alumnos según sus talleres"), nota = dice(c.raiz);
  elige(c.raiz, [["no", "Los nueve"], ["nota", "Nota de 6 o más"], ["taller", "Algún taller"]] as const, que, (v) => { que = v; pinta(); }, "Alumnos en la base");
  const pinta = () => {
    const si = x.map((v, i) => que === "no" || (que === "nota" ? y[i] >= 6 : v >= 1)), id = x.map((_, i) => i).filter((i) => si[i]), [a, b] = pendiente(id.map((i) => x[i]), id.map((i) => y[i])), W = s.ancho(), H = 268, X = (v: number) => 74 + (v / 2) * (W - 118), Y = (v: number) => 210 - (v / 11) * 188;
    const N = conNotas(W, H, rec(28, 20, W - 28, 196, C.poblacion) + txt(0, 12, "Nota", { t: 14 }) + [2, 6, 10].map((k) => txt(22, Y(k) + 5, k, { a: "end", t: 14 })).join("") + (que === "nota" ? lin([28, Y(5)], [W, Y(5)], NEGRO, 2, CORTADA) : que === "taller" ? lin([X(0.5), 20], [X(0.5), 216], NEGRO, 2, CORTADA) : "") + lin([X(-0.08), Y(3.84)], [X(2.08), Y(8.16)], C.real, 4) + lin([X(-0.08), Y(a - 0.08 * b)], [X(2.08), Y(a + 2.08 * b)], C.estimacion, que === "nota" ? 5 : 2) + x.map((v, i) => circ(X(v), Y(y[i]), 10, si[i] ? C.muestra : C.poblacion, si[i] ? BORDE : `stroke="${NEGRO}" stroke-width="1.5" stroke-dasharray="3 3"`)).join("") + [0, 1, 2].map((k) => txt(X(k), 236, k, { a: "middle", t: 14 })).join("") + txt(W, 260, "talleres", { a: "end", t: 14 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = que === "no" ? "Con los nueve, cada taller agrega 2 puntos." : que === "nota" ? "De los que no tomaron talleres queda solo el mejor. La recta azul da 1 punto por taller, y son 2." : "Se cortó por los talleres, no por la nota. La pendiente sigue en 2.";
  };
  c.dibuja(pinta);
};

/** La parte de la campana que se ve y su promedio. */
export const heckman: Figura = (c) => {
  const s = svg(c.raiz, "Campana de todas las personas y la parte que trabaja"), nota = dice(c.raiz), m = mando(c.raiz, { rotulo: "Porcentaje que trabaja", min: 5, max: 95, paso: 1, valor: 50, formato: pc, alMover: () => pinta() });
  casos([m], [["Con hijos", [50]], ["Sin hijos", [84]], ["Muy pocas", [10]]]);
  const pinta = () => {
    const p = m.valor() / 100, k = -cuantil(p), l = phi(k) / p, W = s.ancho(), H = 236, X = (v: number) => 8 + ((v + 3.2) / 6.4) * (W - 16), Y = (v: number) => 178 - v * 330, pts = (a: number, b: number): P2[] => [...Array(41)].map((_, i) => { const v = a + ((b - a) * i) / 40; return [X(v), Y(phi(v))]; }), pg = (q: P2[], col: string) => `<polygon points="${[[q[0][0], Y(0)], ...q, [q[40][0], Y(0)]].map((r) => `${r[0].toFixed(1)},${r[1].toFixed(1)}`).join(" ")}" fill="${col}" ${filete}/>`;
    const N = conNotas(W, H, pg(pts(-3.2, k), C.poblacion) + pg(pts(k, 3.2), C.muestra) + lin([X(0), 34], [X(0), Y(0)], "#fff", 7) + lin([X(0), 34], [X(0), Y(0)], C.real, 4) + lin([X(l), 34], [X(l), Y(0)], "#fff", 8) + lin([X(l), 34], [X(l), Y(0)], C.estimacion, 5) + txt(X(0) - 6, 24, "todas", { a: "end", t: 15, w: 600 }) + txt(X(l) + (l < 0.4 ? 8 : 0), 24, "las que se ven", { a: l > 1 ? "middle" : "start", t: 15, w: 600 }) + lin([8, Y(0)], [W - 8, Y(0)]) + txt(8, 200, "menos ganas de trabajar", { t: 14 }) + txt(W - 8, 200, W > 380 ? "más ganas de trabajar" : "más", { a: "end", t: 14 }) + txt(W / 2, 228, `Lambda: ${num(l, 2)}`, { a: "middle", t: 15, w: 600 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = `Trabaja el ${num(100 * p, 0)}\u00a0%. Con 500 soles de peso, su promedio sale ${num(500 * l, 0)} soles por encima del de todas.`;
  };
  c.dibuja(pinta);
};

/** Una curva con multa por doblarse. */
export const curvaSuave: Figura = (c) => {
  const n = 40, [e] = normales(21, n, 1), t = [...Array(n)].map((_, i) => i / (n - 1)), y = t.map((v, i) => 5 + 30 * (v - 0.45) ** 2 + 0.9 * e[i]);
  const s = svg(c.raiz, "Satisfacción según la edad y una curva suave"), nota = dice(c.raiz), m = mando(c.raiz, { rotulo: "Multa por doblarse", min: 0, max: 10, paso: 1, valor: 5, alMover: () => pinta() });
  casos([m], [["Casi gratis", [0]], ["Media", [5]], ["Muy cara", [10]]]);
  /** Resuelve (I + λD'D) f = v, con D las segundas diferencias. */
  const resuelve = (la: number, B: number[][]) => {
    const A = t.map((_, i) => t.map((__, j) => (i === j ? 1 : 0)));
    for (let k = 0; k < n - 2; k++) { const d = [1, -2, 1]; for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) A[k + a][k + b] += la * d[a] * d[b]; }
    const R = A.map((f, i) => [...f, ...B.map((q) => q[i])]);
    for (let i = 0; i < n; i++) for (let j = i + 1; j < Math.min(n, i + 3); j++) { const q = R[j][i] / R[i][i]; if (q) for (let k = i; k < R[j].length; k++) R[j][k] -= q * R[i][k]; }
    return B.map((_, q) => { const f = Array(n).fill(0) as number[]; for (let i = n - 1; i >= 0; i--) { let v = R[i][n + q]; for (let k = i + 1; k < Math.min(n, i + 3); k++) v -= R[i][k] * f[k]; f[i] = v / R[i][i]; } return f; });
  };
  const base = t.map((_, i) => t.map((__, j) => (i === j ? 1 : 0)));
  const pinta = () => {
    const la = 10 ** (m.valor() * 0.75 - 1.5), [f, ...h] = resuelve(la, [y, ...base]), g = suma(h.map((q, i) => q[i])) - 1, W = s.ancho(), H = 262, X = (v: number) => 30 + v * (W - 40), Y = (v: number) => 212 - ((v - 2) / 12) * 186;
    const N = conNotas(W, H, rec(22, 20, W - 22, 196, C.poblacion) + txt(0, 12, "Satisfacción", { t: 14 }) + t.map((v, i) => circ(X(v), Y(y[i]), 5, C.muestra, BORDE)).join("") + quebrada(f.map((v, i): P2 => [X(t[i]), Y(v)]), C.estimacion, 5) + [20, 40, 60, 80].map((k) => txt(X((k - 18) / 62), 236, k, { a: "middle", t: 14 })).join("") + txt(W, 258, "edad", { a: "end", t: 14 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = `Forma usada: ${num(g, 1)} ${num(g, 1) === "1" ? "grado" : "grados"}. ${g > 12 ? "La curva persigue el azar de cada punto." : g < 1.6 ? "Doblarse es tan caro que sale casi una recta, y se pierde la subida del final." : "Sigue la bajada y la subida sin perseguir cada punto."}`;
  };
  c.dibuja(pinta);
};

/** El mismo efecto en los momios de dos clases de personas y en su promedio. */
export const efectoPoblacion: Figura = (c) => {
  const s = svg(c.raiz, "Uso de mosquitero de dos clases de personas y de la población"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const mv = mando(g, { rotulo: "Veces, en cada persona", min: 1, max: 15, paso: 1, valor: 9, alMover: () => pinta() }), md = mando(g, { rotulo: "Uso de la clase baja, sin charla", min: 5, max: 50, paso: 5, valor: 10, formato: pc, alMover: () => pinta() });
  casos([mv, md], [["El ejemplo", [9, 10]], ["Personas parecidas", [9, 45]], ["Todas iguales", [9, 50]]]);
  const mas = (p: number, k: number) => { const o = (p / (1 - p)) * k; return o / (1 + o); };
  const pinta = () => {
    const k = mv.valor(), a = md.valor() / 100, b = 1 - a, a2 = mas(a, k), b2 = mas(b, k), q = (a2 + b2) / 2, op = q / (1 - q), W = s.ancho(), H = 252, x0 = 78, x1 = W - 84, Y = (p: number) => 214 - p * 180;
    const raya = (p: number, r: number, col: string, w: number) => lin([x0, Y(p)], [x1, Y(r)], col, w) + circ(x0, Y(p), 7, col, BORDE) + circ(x1, Y(r), 7, col, BORDE);
    const N = conNotas(W, H, [0, 0.5, 1].map((p) => txt(42, Y(p) + 5, `${100 * p} %`, { a: "end", t: 14 }) + lin([48, Y(p)], [W, Y(p)], C.tinta, p ? 0.6 : 2)).join("") + (b - a > 0.01 ? raya(a, a2, C.muestra, 3) + raya(b, b2, C.muestra, 3) : "") + raya(0.5, q, C.estimacion, 5) + txt(x1 + 14, Y(q) + 5 + (b2 - q < 0.09 && b - a > 0.01 ? 8 : 0), pc(Math.round(100 * q)), { t: 15, w: 600 }) + txt(x0, 236, "sin charla", { a: "middle", t: 14 }) + txt(x1, 236, "con charla", { a: "middle", t: 14 }) + txt(0, 14, "Noches con mosquitero", { t: 14 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = k === 1 ? "Sin efecto, los dos números son 1." : b - a < 0.01 ? `Si todas parten igual, los momios crecen ${k} veces en la persona y en la población.` : `En cada persona, los momios crecen ${k} veces. En la población, en azul, ${num(op, 1)}.`;
  };
  c.dibuja(pinta);
};

/** La incidencia acumulada y la cuenta que ignora el otro evento. */
export const riesgosCompetidores: Figura = (c) => {
  const s = svg(c.raiz, "Impago acumulado por año, con la cuenta correcta y la común"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const mh = mando(g, { rotulo: "Impago cada año", min: 2, max: 30, paso: 1, valor: 10, formato: pc, alMover: () => pinta() }), mk = mando(g, { rotulo: "Cancelación cada año", min: 0, max: 60, paso: 5, valor: 40, formato: pc, alMover: () => pinta() });
  casos([mh, mk], [["Muchos cancelan", [10, 40]], ["Pocos cancelan", [10, 5]], ["Nadie cancela", [10, 0]]]);
  const pinta = () => {
    const h = mh.valor() / 100, k = mk.valor() / 100, W = s.ancho(), H = 268, X = (t: number) => 48 + (t / 8) * (W - 62), Y = (p: number) => 206 - p * 176, I = [0], G = [0]; let v = 1, u = 1;
    for (let t = 1; t <= 8; t++) { I.push(I[t - 1] + v * h); v *= 1 - h - k; u *= 1 - h; G.push(1 - u); }
    const N = conNotas(W, H, [0, 0.5, 1].map((p) => txt(42, Y(p) + 5, `${100 * p} %`, { a: "end", t: 14 }) + lin([48, Y(p)], [W, Y(p)], C.tinta, p ? 0.6 : 2)).join("") + quebrada(G.map((p, t): P2 => [X(t), Y(p)]), C.muestra, 3, CORTADA) + quebrada(I.map((p, t): P2 => [X(t), Y(p)]), C.estimacion, 5) + circ(X(8), Y(G[8]), 6, C.muestra, BORDE) + circ(X(8), Y(I[8]), 7, C.estimacion, BORDE) + [0, 2, 4, 6, 8].map((t) => txt(X(t), 226, t, { a: "middle", t: 14 })).join("") + txt(W, 244, "año", { a: "end", t: 14 }) + lin([0, 256], [22, 256], C.estimacion, 5) + txt(28, 261, "correcta", { t: 15 }) + lin([102, 256], [126, 256], C.muestra, 3, CORTADA) + txt(132, 261, "común", { t: 15 }) + txt(0, 14, "Préstamos que dejaron de pagarse", { t: 14 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = k ? `En ocho años deja de pagarse el ${num(100 * I[8], 0)}\u00a0%. La cuenta común dice ${num(100 * G[8], 0)}\u00a0%, porque imagina que nadie cancela.` : "Si nadie cancela, las dos cuentas son la misma.";
  };
  c.dibuja(pinta);
};

/** Valores p de variables que no sirven. */
export const seleccionPorPasos: Figura = (c) => {
  let semilla = 5;
  const s = svg(c.raiz, "Valor p de cada variable probada"), nota = dice(c.raiz), m = mando(c.raiz, { rotulo: "Variables probadas", min: 1, max: 60, paso: 1, valor: 20, alMover: () => pinta() });
  casos([m], [["1", [1]], ["20", [20]], ["60", [60]]]);
  boton(c.raiz, "Otra muestra", () => { semilla++; pinta(); });
  const pinta = () => {
    const n = m.valor(), r = azar(semilla), p = [...Array(60)].map(() => r()).slice(0, n), k = p.filter((v) => v < 0.05).length, W = s.ancho(), H = 232, X = (i: number) => 42 + ((i + 0.5) / n) * (W - 50), Y = (v: number) => 188 - v * 160;
    const N = conNotas(W, H, rec(36, Y(1) - 8, W - 36, 176, C.poblacion) + rec(36, Y(0.05), W - 36, Y(0) - Y(0.05) + 8, C.estimacion, 'fill-opacity="0.25"') + p.map((v, i) => circ(X(i), Y(v), v < 0.05 ? 8 : 5, v < 0.05 ? C.estimacion : C.muestra, BORDE)).join("") + [0, 0.5, 1].map((v) => txt(28, Y(v) + 5, num(v, 1), { a: "end", t: 14 })).join("") + txt(0, 12, "Valor p", { t: 14 }) + txt(W, 220, n === 1 ? "una variable sin relación" : `${n} variables sin relación`, { a: "end", t: 14 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = `${k === 0 ? "Esta vez no salió ninguna significativa" : k === 1 ? "Salió 1 significativa, y no sirve" : `Salieron ${k} significativas, y ninguna sirve`}. Con ${n} ${n === 1 ? "variable" : "variables"}, sale al menos una en el ${num(100 * (1 - 0.95 ** n), 0)}\u00a0% de las muestras.`;
  };
  c.dibuja(pinta);
};

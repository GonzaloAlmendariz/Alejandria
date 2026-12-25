import { azar, fijo, num, suma } from "../comun/numeros";
import { C, casos, circ, dice, el, elige, filete, lin, mando, pol, quebrada, rec, svg, txt, type Figura, type P2 } from "./kit";
import { conNotas } from "./notas";

const BORDE = 'stroke="#fff" stroke-width="1.5"', NEGRO = "#15171b", CORTADA = 'stroke-dasharray="6 6"', FINO = 'stroke="#15171b" stroke-width="1.5"';
const serie = (n: number) => [...Array(n)].map((_, i) => i), miles = (x: number) => { const t = num(x, 0); return t.replace("−", "").length > 4 ? t.replace(/(\d)(?=(\d{3})+$)/g, "$1 ") : t; };
const leyenda = (x: number, y: number, col: string, t: string, blanco = false) => rec(x, y - 12, 13, 13, col, blanco ? FINO : "") + txt(x + 19, y, t, { t: 14 });
/** Barra con rótulo a la izquierda y número a la derecha. */
const barra = (W: number, y: number, r: string, v: number, tope: number, t: string, col: string, h = 28) => txt(0, y + 14, r, { t: 15, w: 600 }) + txt(W, y + 14, t, { a: "end", t: 15, w: 700 }) + rec(1, y + 22, W - 2, h, C.poblacion, filete) + rec(2, y + 23, (W - 4) * Math.min(1, Math.max(0, v / tope)), h - 2, col);

/** Las piezas del error estándar, una por una. */
export const leerFormula: Figura = (c) => {
  const s = svg(c.raiz, "Piezas de la fórmula del error estándar"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const mn = mando(g, { rotulo: "Familias entrevistadas, de 100", letra: "n", min: 5, max: 100, paso: 5, valor: 20, alMover: () => pinta() }), ms = mando(g, { rotulo: "Desviación del gasto", letra: "S", min: 1, max: 10, paso: 1, valor: 5, alMover: () => pinta() });
  casos([mn, ms], [["El ejemplo", [20, 5]], ["Todas", [100, 5]], ["Muy pocas", [5, 5]]]);
  const pinta = () => {
    const n = mn.valor(), S = ms.valor(), p = 1 - n / 100, q = (S * S) / n, e = Math.sqrt(p * q), W = s.ancho(), H = 214;
    const N = conNotas(W, H, barra(W, 0, "Primera pieza: 1 − n/N", p, 1, num(p), C.muestra) + barra(W, 72, "Segunda pieza: S²/n", q, 20, num(q), C.muestra) + barra(W, 144, "La raíz del producto: el error", e, 4.5, num(e), C.estimacion, 36), {});
    s.pon(W, N.H, N.s);
    nota.textContent = n === 100 ? "Ya no falta nadie por ver: la primera pieza es cero, y el error también." : `La raíz de ${num(p)} por ${num(q)} es ${num(e)}. ${n < 20 ? "Con pocas familias manda la segunda pieza." : "Mueve un número y mira qué pieza cambia."}`;
  };
  c.dibuja(pinta);
};

/** Diez familias y lo que nombra cada símbolo. */
export const letrasSimbolos: Figura = (c) => {
  const Y = [3, 8, 10, 7, 5, 4, 9, 2, 6, 6], ES = { N: ["N", "todas las familias"], n: ["n", "las entrevistadas, en negro"], y2: ["y con un 2 abajo", "el dato de la segunda familia"], yb: ["y barra", "el promedio de las entrevistadas"], mu: ["mu", "el promedio de todas, que en la práctica no se conoce"] } as const;
  type Q = keyof typeof ES; let que: Q = "yb";
  const s = svg(c.raiz, "Diez familias, cuatro de ellas en la muestra"), nota = dice(c.raiz);
  elige(c.raiz, [["N", "N"], ["n", "n"], ["y2", "y₂"], ["yb", "ȳ"], ["mu", "μ"]] as const, que, (v) => { que = v; pinta(); }, "Símbolo");
  const pinta = () => {
    const W = s.ancho(), H = 220, w = W / 5, V = { N: 10, n: 4, y2: 8, yb: 7, mu: 6 }[que], en = (i: number) => (que === "N" || que === "mu" ? true : que === "y2" ? i === 1 : i < 4);
    const N = conNotas(W, H, Y.map((y, i) => { const x = (i % 5) * w + w / 2, yy = 34 + Math.floor(i / 5) * 72, m = i < 4; return (en(i) ? circ(x, yy, 30, "none", `stroke="${C.estimacion}" stroke-width="4"`) : "") + circ(x, yy, 23, m ? C.muestra : C.poblacion, m ? "" : FINO) + txt(x, yy + 6, y, { a: "middle", t: 17, w: 700, color: m ? "#fff" : NEGRO }); }).join("") + txt(0, 172, "gasto de cada familia, en soles", { t: 14 }) + txt(0, 210, `Vale ${V}`, { t: 22, w: 700, color: C.estimacion }) + leyenda(W - 108, 206, C.muestra, "entrevistada"), {});
    s.pon(W, N.H, N.s);
    nota.textContent = `Se lee "${ES[que][0]}": ${ES[que][1]}.`;
  };
  c.dibuja(pinta);
};

/** El camino de ida y el de vuelta. */
export const despejar: Figura = (c) => {
  const s = svg(c.raiz, "Cuentas que se hacen y cuentas que las deshacen"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const mt = mando(g, { rotulo: "Presupuesto", min: 8000, max: 53000, paso: 900, valor: 26000, formato: (v) => miles(v), alMover: () => pinta() }), mp = mando(g, { rotulo: "Paso", min: 0, max: 2, paso: 1, valor: 2, alMover: () => pinta() });
  const pinta = () => {
    const T = mt.valor(), p = mp.valor(), W = s.ancho(), H = 262, w = Math.min(104, W * 0.29), X = [w / 2 + 1, W / 2, W - w / 2 - 1];
    const caja = (x: number, y: number, t: string, col: string, tinta: string) => rec(x - w / 2, y, w, 44, col, filete) + txt(x, y + 28, t, { a: "middle", t: 17, w: 700, color: tinta });
    const paso = (x: number, y: number, t: string, col: string) => txt(x, y, t, { a: "middle", t: 15, w: 700, color: col });
    const va = (a: number, b: number, y: number, col: string) => { const d = b > a ? 1 : -1, x1 = X[b] - d * (w / 2 + 3), x0 = X[a] + d * (w / 2 + 3); return lin([x0, y], [x1 - d * 8, y], col, 3) + pol([[x1, y], [x1 - d * 10, y - 6], [x1 - d * 10, y + 6]], col); };
    const A = [(T - 8000) / 45, T - 8000, T];
    const N = conNotas(W, H, txt(0, 15, "Lo que se le hizo a n", { t: 15, w: 600 }) + ["n", "45 n", miles(T)].map((t, i) => caja(X[i], 48, t, C.poblacion, NEGRO)).join("") + va(0, 1, 70, NEGRO) + va(1, 2, 70, NEGRO) + paso((X[0] + X[1]) / 2, 38, "× 45", NEGRO) + paso((X[1] + X[2]) / 2, 38, "+ 8000", NEGRO) + txt(0, 134, "Lo que lo deshace, al revés", { t: 15, w: 600 }) + caja(X[2], 172, miles(T), C.poblacion, NEGRO) + (p > 0 ? va(2, 1, 194, C.estimacion) + paso((X[1] + X[2]) / 2, 162, "− 8000", C.estimacion) + caja(X[1], 172, miles(A[1]), p === 1 ? C.estimacion : C.poblacion, p === 1 ? "#fff" : NEGRO) : "") + (p > 1 ? va(1, 0, 194, C.estimacion) + paso((X[0] + X[1]) / 2, 162, "÷ 45", C.estimacion) + caja(X[0], 172, miles(A[0]), C.estimacion, "#fff") : "") + txt(0, 250, p > 1 ? `comprobación: 45 por ${miles(A[0])}, más 8000` : "", { t: 14 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = p === 0 ? "La letra n pasó por dos cuentas. Avanza un paso para deshacer la última." : p === 1 ? "Primero se quita lo último que se hizo: sumar 8000." : `Con ${miles(T)} soles se pagan ${miles(A[0])} encuestas.`;
  };
  c.dibuja(pinta);
};

/** Lo que diría la regla de tres y lo que ocurre. */
export const reglaDeTres: Figura = (c) => {
  const Q = { arroz: ["Pago por el arroz, en soles", 20, (k: number) => 20 * k], encuestas: ["Costo del estudio, en soles", 40000, (k: number) => 10000 + 30000 * k], terreno: ["Semilla del terreno, en kilos", 8, (k: number) => 8 * k * k], margen: ["Margen de error, en puntos", 5, (k: number) => 5 / Math.sqrt(k)] } as const;
  let que: keyof typeof Q = "encuestas"; const s = svg(c.raiz, "Regla de tres y valor real"), nota = dice(c.raiz);
  elige(c.raiz, [["encuestas", "Encuestas"], ["arroz", "Kilos de arroz"], ["terreno", "Lado de un terreno"], ["margen", "Muestra"]] as const, que, (v) => { que = v; pinta(); }, "Lo que se multiplica");
  const m = mando(c.raiz, { rotulo: "Se multiplica por", min: 1, max: 4, paso: 0.5, valor: 2, alMover: () => pinta() });
  const pinta = () => {
    const k = m.valor(), [r, b, f] = Q[que], v = f(k), t = que === "margen" ? b / k : b * k, tope = que === "margen" ? 5 : que === "terreno" ? 128 : b * 4, W = s.ancho(), H = 234, n = (x: number) => (x > 999 ? miles(x) : num(x, 1));
    const N = conNotas(W, H, txt(0, 15, r, { t: 15, w: 600 }) + barra(W, 28, "Al comienzo", b, tope, n(b), C.claro) + barra(W, 98, "Regla de tres", t, tope, n(t), C.poblacion) + (t ? rec(2, 121, (W - 4) * (t / tope), 26, C.claro) : "") + barra(W, 168, "Lo que ocurre", v, tope, n(v), C.estimacion, 34), {});
    s.pon(W, N.H, N.s);
    nota.textContent = k === 1 ? "Sin cambio, las dos cuentas coinciden." : que === "arroz" ? "Aquí sí vale: cada kilo cuesta lo mismo y sin arroz no se paga nada." : que === "encuestas" ? `La regla de tres se pasa por ${n(t - v)} soles: cobra de nuevo la parte fija.` : que === "terreno" ? `Con el lado ${num(k)} veces mayor, el terreno es ${num(k * k)} veces más grande.` : `Con ${num(k)} veces la muestra, el margen baja a ${num(v, 1)}, no a ${num(t, 1)}.`;
  };
  c.dibuja(pinta);
};

/** Dos cambios seguidos. */
export const porcentajesCadena: Figura = (c) => {
  const s = svg(c.raiz, "Un valor de 100 y dos cambios seguidos"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz), f = (v: number) => `${v > 0 ? "+" : ""}${num(v)} %`;
  const M = ["Primer cambio", "Segundo cambio"].map((r, i) => mando(g, { rotulo: r, min: -50, max: 100, paso: 5, valor: i ? -20 : 20, formato: f, alMover: () => pinta() }));
  casos(M, [["Sube y baja 20", [20, -20]], ["Baja a la mitad y vuelve", [-50, 100]], ["Sube 50 dos veces", [50, 50]]]);
  const pinta = () => {
    const [a, b] = M.map((m) => m.valor()), V = [100, 100 + a, ((100 + a) * (100 + b)) / 100], W = s.ancho(), H = 238, w = W / 3, k = 172 / 400 * (Math.max(...V) > 200 ? 1 : 2), Y = (v: number) => 200 - v * k;
    const N = conNotas(W, H, rec(0, 6, W, 194, C.poblacion) + V.map((v, i) => rec(i * w + w * 0.2, Y(v), w * 0.6, v * k, i === 2 ? C.estimacion : i ? C.claro : C.muestra) + txt((i + 0.5) * w, v * k > 26 ? 193 : Y(v) - 7, num(v), { a: "middle", t: 16, w: 700, color: v * k > 26 && i !== 1 ? "#fff" : NEGRO }) + txt((i + 0.5) * w, 220, i ? `por ${num(1 + [a, b][i - 1] / 100)}` : "comienzo", { a: "middle", t: 14 })).join("") + lin([0, Y(100)], [W, Y(100)], C.real, 2.5, CORTADA) + lin([0, 200], [W, 200]), {}), d = V[2] - 100;
    s.pon(W, N.H, N.s);
    nota.textContent = `En total ${Math.abs(d) < 1e-9 ? "queda igual" : `${d > 0 ? "sube" : "baja"} ${num(Math.abs(d))} %`}. Sumar los porcentajes ${Math.abs(a + b - d) < 1e-9 ? "da lo mismo" : `diría ${f(a + b)}`}.`;
  };
  c.dibuja(pinta);
};

/** Dos errores como los lados de un triángulo. */
export const cuadradosRaices: Figura = (c) => {
  const s = svg(c.raiz, "Dos errores y su combinación, como un triángulo recto"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const ma = mando(g, { rotulo: "Primer error", min: 1, max: 10, paso: 1, valor: 3, alMover: () => pinta() }), mb = mando(g, { rotulo: "Segundo error", min: 1, max: 10, paso: 1, valor: 4, alMover: () => pinta() });
  casos([ma, mb], [["3 y 4", [3, 4]], ["Uno manda", [1, 10]], ["Iguales", [5, 5]]]);
  const pinta = () => {
    const a = ma.valor(), b = mb.valor(), h = Math.hypot(a, b), W = s.ancho(), H = 300, k = Math.min((W - 100) / b, 146 / a), x0 = 44, y0 = 176, l = (W - 4) / 20;
    const tramo = (y: number, x: number, v: number, col: string) => rec(2 + x * l, y, v * l, 24, col, col === C.poblacion ? FINO : "");
    const N = conNotas(W, H, rec(0, 4, W, 204, C.poblacion) + pol([[x0, y0], [x0 + b * k, y0], [x0, y0 - a * k]], C.claro) + lin([x0, y0], [x0, y0 - a * k], NEGRO, 5) + lin([x0, y0], [x0 + b * k, y0], NEGRO, 5) + lin([x0, y0 - a * k], [x0 + b * k, y0], C.estimacion, 5) + txt(x0 - 10, y0 - (a * k) / 2 + 5, a, { a: "end", t: 17, w: 700 }) + txt(x0 + (b * k) / 2, y0 + 23, b, { a: "middle", t: 17, w: 700 }) + txt(x0 + (b * k) / 2 + 14, y0 - (a * k) / 2 - 8, num(h, 1), { t: 18, w: 700, color: C.estimacion }) + tramo(222, 0, a, C.muestra) + tramo(222, a, b, C.poblacion) + txt(Math.min(W, 10 + (a + b) * l), 239, a + b > 16 ? "" : `sumados: ${a + b}`, { t: 14 }) + tramo(262, 0, h, C.estimacion) + txt(10 + h * l, 279, h > 12.5 ? "" : `juntos: ${num(h, 1)}`, { t: 14 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = `Juntos dan ${num(h, 1)}, no ${a + b}. ${Math.max(a, b) >= 3 * Math.min(a, b) ? "El error chico casi no agrega nada." : "Se suman los cuadrados y se saca la raíz."}`;
  };
  c.dibuja(pinta);
};

/** Una distancia, dibujada en la recta. */
export const desigualdades: Figura = (c) => {
  let que: "cerca" | "lejos" = "cerca"; const s = svg(c.raiz, "Números que cumplen una condición sobre la distancia"), nota = dice(c.raiz);
  elige(c.raiz, [["cerca", "|x − centro| ≤ distancia"], ["lejos", "|x − centro| > distancia"]] as const, que, (v) => { que = v; pinta(); }, "Condición");
  const g = el("div", "mandos", "", c.raiz), mc = mando(g, { rotulo: "Centro", min: 45, max: 55, paso: 1, valor: 50, alMover: () => pinta() }), md = mando(g, { rotulo: "Distancia", min: 0, max: 8, paso: 1, valor: 4, alMover: () => pinta() });
  const pinta = () => {
    const m = mc.valor(), d = md.valor(), W = s.ancho(), H = 158, X = (v: number) => 16 + ((v - 35) / 30) * (W - 32), a = X(m - d), b = X(m + d), si = que === "cerca", tr = (x: number, z: number) => rec(x, 58, z - x, 28, C.estimacion);
    const N = conNotas(W, H, rec(0, 4, W, 106, C.poblacion) + (si ? tr(a - 1.5, b + 1.5) : tr(0, a) + tr(b, W)) + lin([0, 86], [W, 86], NEGRO, 2.5) + serie(31).map((i) => lin([X(35 + i), 86], [X(35 + i), i % 5 ? 92 : 99], NEGRO, 1.5)).join("") + circ(X(m), 86, 7, C.muestra, BORDE) + (d ? lin([X(m), 40], [b, 40], NEGRO, 2.5) + lin([X(m), 33], [X(m), 47], NEGRO, 2.5) + lin([b, 33], [b, 47], NEGRO, 2.5) + txt((X(m) + b) / 2, 28, d, { a: "middle", t: 16, w: 700 }) : "") + [35, 40, 45, 50, 55, 60, 65].map((v) => txt(X(v), 130, v, { a: "middle", t: 14 })).join("") + txt(0, 153, "en azul, los números que cumplen", { t: 14 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = si ? (d ? `Estar a ${d} o menos de ${m} es estar entre ${m - d} y ${m + d}.` : `A distancia cero solo está el ${m}.`) : `Estar a más de ${d} de ${m} es ser menor que ${m - d} o mayor que ${m + d}: dos puntas.`;
  };
  c.dibuja(pinta);
};

/** Una curva y la tasa entre dos puntos. */
export const funcion: Figura = (c) => {
  type D = { r: string; e: string; u: string; f: (x: number) => number; x: [number, number]; y: [number, number]; p: number; k: number };
  const Q: Record<"margen" | "ingreso" | "nota", D> = {
    margen: { r: "Margen, en puntos", e: "encuestas", u: "puntos por cada 100 encuestas", f: (x) => 98 / Math.sqrt(x), x: [100, 1600], y: [0, 10], p: 100, k: 100 },
    ingreso: { r: "Ingreso, en soles", e: "años de estudio", u: "soles por año", f: (x) => 800 + 150 * x, x: [0, 16], y: [0, 3500], p: 1, k: 1 },
    nota: { r: "Nota", e: "horas de estudio", u: "puntos por hora", f: (x) => 8 + 10 * (1 - Math.exp(-x / 4)), x: [0, 16], y: [0, 20], p: 1, k: 1 },
  };
  let que: keyof typeof Q = "margen"; const s = svg(c.raiz, "Curva de una función y dos puntos"), nota = dice(c.raiz);
  elige(c.raiz, [["margen", "Margen"], ["ingreso", "Ingreso"], ["nota", "Nota"]] as const, que, (v) => { que = v; pinta(); }, "Función");
  const g = el("div", "mandos", "", c.raiz), ma = mando(g, { rotulo: "Primer punto", min: 0, max: 14, paso: 1, valor: 0, formato: (v) => String(en(v)), alMover: () => pinta() }), md = mando(g, { rotulo: "Distancia hasta el segundo", min: 1, max: 15, paso: 1, valor: 3, formato: (v) => String(v * Q[que].p), alMover: () => pinta() });
  function en(i: number) { return Q[que].x[0] + i * Q[que].p; }
  const pinta = () => {
    const q = Q[que], i = ma.valor(), a = en(i), b = Math.min(q.x[1], a + md.valor() * q.p), W = s.ancho(), H = 262, X = (x: number) => 52 + ((x - q.x[0]) / (q.x[1] - q.x[0])) * (W - 66), Y = (y: number) => 208 - ((y - q.y[0]) / (q.y[1] - q.y[0])) * 176, A: P2 = [X(a), Y(q.f(a))], B: P2 = [X(b), Y(q.f(b))], t = (q.k * (q.f(b) - q.f(a))) / (b - a);
    ma.pon(i); md.pon(md.valor());
    const N = conNotas(W, H, rec(46, 24, W - 46, 188, C.poblacion) + txt(0, 14, q.r, { t: 14, w: 600 }) + [0, 0.5, 1].map((p) => { const v = q.y[0] + p * (q.y[1] - q.y[0]); return txt(40, Y(v) + 5, num(v), { a: "end", t: 14 }); }).join("") + quebrada(serie(81).map((j): P2 => { const x = q.x[0] + ((q.x[1] - q.x[0]) * j) / 80; return [X(x), Y(q.f(x))]; }), NEGRO, 4) + lin(A, [B[0], A[1]], C.tinta, 2, CORTADA) + lin([B[0], A[1]], B, C.tinta, 2, CORTADA) + lin(A, B, C.estimacion, 4) + circ(A[0], A[1], 8, C.estimacion, BORDE) + circ(B[0], B[1], 8, C.estimacion, BORDE) + [0, 0.5, 1].map((p) => { const v = q.x[0] + p * (q.x[1] - q.x[0]); return txt(X(v), 233, num(v), { a: p === 1 ? "end" : "middle", t: 14 }); }).join("") + txt(W, 255, q.e, { a: "end", t: 14 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = `De ${num(a)} a ${num(b)} ${q.e}: ${t < 0 ? "baja" : "sube"} ${num(Math.abs(t))} ${q.u}. ${que === "ingreso" ? "Es una recta: la tasa es la misma en todos los tramos." : "Mueve el primer punto y la tasa cambia."}`;
  };
  c.dibuja(pinta);
};

/** Crecer un porcentaje y crecer siempre lo mismo. */
export const crecePorcentaje: Figura = (c) => {
  const s = svg(c.raiz, "Crecimiento por porcentajes contra crecimiento parejo"), nota = dice(c.raiz), m = mando(c.raiz, { rotulo: "Crece al año", letra: "r", min: 1, max: 10, paso: 0.5, valor: 5, formato: (v) => `${num(v)} %`, alMover: () => pinta() });
  casos([m], [["1 %", [1]], ["5 %", [5]], ["10 %", [10]]]);
  const pinta = () => {
    const r = m.valor() / 100, d = Math.log(2) / Math.log(1 + r), W = s.ancho(), H = 262, fin = (1 + r) ** 40, tope = fin > 10 ? 50 : fin > 4 ? 10 : 4, X = (t: number) => 34 + (t / 40) * (W - 42), Y = (v: number) => 200 - (v / tope) * 180;
    const D = serie(8).map((i) => (i + 1) * d).filter((t) => t <= 40), N = conNotas(W, H, rec(28, 8, W - 28, 196, C.poblacion) + D.map((t, i) => lin([X(t), 200], [X(t), Y(2 ** (i + 1))], C.claro, 3)).join("") + [1, tope / 2, tope].map((v) => txt(22, Y(v) + 5, v, { a: "end", t: 14 })).join("") + lin([X(0), Y(1)], [X(40), Y(1 + 40 * r)], C.tinta, 3, CORTADA) + quebrada(serie(81).map((i): P2 => [X(i / 2), Y((1 + r) ** (i / 2))]), NEGRO, 4) + D.map((t, i) => circ(X(t), Y(2 ** (i + 1)), 7, C.estimacion, BORDE)).join("") + [0, 20, 40].map((t) => txt(X(t), 225, t ? `año ${t}` : "0", { a: t === 40 ? "end" : "middle", t: 14 })).join("") + circ(8, 247, 7, C.estimacion) + txt(20, 252, "se duplicó", { t: 14 }) + lin([110, 247], [132, 247], C.tinta, 3, CORTADA) + txt(138, 252, "si agregara siempre lo mismo", { t: 14 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = `Se duplica cada ${num(d, 1)} años. ${D.length ? `En 40 años es ${num(fin, 1)} veces el comienzo` : `En 40 años todavía no: va en ${num(fin, 1)} veces`}, y no ${num(1 + 40 * r, 1)}.`;
  };
  c.dibuja(pinta);
};

/** El mismo número en dos reglas. */
export const logaritmos: Figura = (c) => {
  let b: 2 | 10 = 10; const s = svg(c.raiz, "Un número en la escala usual y en la de logaritmo"), nota = dice(c.raiz);
  elige(c.raiz, [[10, "Multiplicar por 10"], [2, "Multiplicar por 2"]] as const, b, (v) => { b = v; pinta(); }, "Base");
  const m = mando(c.raiz, { rotulo: "Número, de 1 a 1000", min: 0, max: 60, paso: 1, valor: 40, formato: (v) => miles(10 ** (v / 20)), alMover: () => pinta() });
  casos([m], [["10", [20]], ["100", [40]], ["1000", [60]]]);
  const pinta = () => {
    const x = Math.round(10 ** (m.valor() / 20)), L = Math.log(x) / Math.log(b), tope = Math.log(1000) / Math.log(b), W = s.ancho(), H = 218, U = (v: number) => 12 + (v / 1000) * (W - 34), Z = (k: number) => 12 + (k / tope) * (W - 34);
    const pasos = serie(Math.floor(tope + 1e-9) + 1), N = conNotas(W, H, txt(0, 15, "Distancias iguales al sumar", { t: 15, w: 600 }) + rec(0, 24, W, 44, C.poblacion, filete) + pasos.map((k) => lin([U(b ** k), 50], [U(b ** k), 68], NEGRO, 2)).join("") + lin([U(x), 24], [U(x), 68], C.estimacion, 5) + txt(U(0), 88, "0", { a: "middle", t: 14 }) + txt(U(500), 88, "500", { a: "middle", t: 14 }) + txt(W, 88, "1000", { a: "end", t: 14 }) + txt(0, 124, "Distancias iguales al multiplicar", { t: 15, w: 600 }) + rec(0, 133, W, 44, C.poblacion, filete) + rec(1, 134, Z(L) - 1, 42, C.claro) + pasos.map((k) => lin([Z(k), 159], [Z(k), 177], NEGRO, 2)).join("") + lin([Z(L), 133], [Z(L), 177], C.estimacion, 5) + pasos.filter((k) => b === 10 || k % 3 === 0).map((k) => txt(k === 3 && b === 10 ? W : Z(k), 197, b ** k, { a: k === 3 && b === 10 ? "end" : "middle", t: 14 })).join("") + txt(0, 216, "las rayas son los mismos números en las dos reglas", { t: 14 }), {}), e = Math.abs(L - Math.round(L)) < 0.005;
    s.pon(W, N.H, N.s);
    nota.textContent = `Para llegar a ${x} hay que multiplicar ${e ? `${Math.round(L)} ${Math.round(L) === 1 ? "vez" : "veces"}` : `unas ${num(L, 1)} veces`} por ${b}. Ese es su logaritmo en base ${b}.`;
  };
  c.dibuja(pinta);
};

/** Las tres medias en un semicírculo. */
export const tresMedias: Figura = (c) => {
  const s = svg(c.raiz, "Medias aritmética, geométrica y armónica en un semicírculo"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const ma = mando(g, { rotulo: "Primer número", letra: "a", min: 5, max: 100, paso: 5, valor: 40, alMover: () => pinta() }), mb = mando(g, { rotulo: "Segundo número", letra: "b", min: 5, max: 100, paso: 5, valor: 60, alMover: () => pinta() });
  casos([ma, mb], [["El viaje", [40, 60]], ["Muy distintos", [10, 90]], ["Iguales", [50, 50]]]);
  const pinta = () => {
    const a = ma.valor(), b = mb.valor(), A = (a + b) / 2, G = Math.sqrt(a * b), Hh = (2 * a * b) / (a + b), W = s.ancho(), R = Math.min(W / 2 - 14, 150), H = R + 138, k = R / A, cx = W / 2, y0 = 26 + R, px = cx - R + a * k, py = y0 - G * k, ux = (cx - px) / R, uy = (y0 - py) / R, f: P2 = [px + ux * Hh * k, py + uy * Hh * k];
    const arco = serie(61).map((i): P2 => [cx - R * Math.cos((Math.PI * i) / 60), y0 - R * Math.sin((Math.PI * i) / 60)]);
    const N = conNotas(W, H, pol(arco, C.poblacion, filete) + lin([px, y0], f, C.tinta, 1.5, CORTADA) + lin([cx, y0], [px, py], C.muestra, 3) + lin([px, y0], [px, py], C.real, 4) + lin([px, py], f, C.estimacion, 7) + circ(px, py, 5, C.muestra) + txt((cx - R + px) / 2, y0 + 20, a, { a: "middle", t: 16, w: 700 }) + txt((px + cx + R) / 2, y0 + 20, b, { a: "middle", t: 16, w: 700 }) + lin([px, y0 - 5], [px, y0 + 7], NEGRO, 3) + ([["aritmética, el radio", A, C.muestra], ["geométrica, la altura", G, C.real], ["armónica, la parte azul", Hh, C.estimacion]] as const).map(([r, v, col], i) => lin([0, y0 + 48 + i * 25], [22, y0 + 48 + i * 25], col, 5) + txt(30, y0 + 53 + i * 25, r, { t: 14 }) + txt(W, y0 + 53 + i * 25, num(v, 1), { a: "end", t: 16, w: 700 })).join(""), {});
    s.pon(W, N.H, N.s);
    nota.textContent = a === b ? "Con números iguales, las tres medias son la misma." : `Las tres quedan en orden. Entre la mayor y la menor hay ${num(A - Hh, 1)}: ${A - Hh > 0.1 * A ? "elegir mal cambia la respuesta." : "se parecen porque los números se parecen."}`;
  };
  c.dibuja(pinta);
};

/** Cien personas, dos condiciones. */
export const conjuntos: Figura = (c) => {
  const s = svg(c.raiz, "Cien personas según dos condiciones"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz), f = (v: number) => `${v} de 100`;
  const ma = mando(g, { rotulo: "Ven televisión", letra: "A", min: 0, max: 100, paso: 5, valor: 45, formato: f, alMover: () => pinta() }), mb = mando(g, { rotulo: "Oyen radio", letra: "B", min: 0, max: 100, paso: 5, valor: 60, formato: f, alMover: () => pinta() }), mc = mando(g, { rotulo: "Hacen las dos cosas", min: 0, max: 100, paso: 5, valor: 25, formato: f, alMover: () => pinta() });
  const pinta = () => {
    const a = ma.valor(), b = mb.valor(), lo = Math.max(0, a + b - 100), hi = Math.min(a, b), x = Math.max(lo, Math.min(hi, mc.valor())); if (x !== mc.valor()) mc.pon(x);
    const u = a + b - x, W = s.ancho(), H = 226, w = W / 20, r = Math.min(w / 2 - 1.5, 12);
    const N = conNotas(W, H, serie(100).map((i) => { const t = i < a - x ? 0 : i < a ? 1 : i < u ? 2 : 3; return circ((i % 20) * w + w / 2, 16 + Math.floor(i / 20) * 28, r, [C.muestra, C.estimacion, C.claro, C.poblacion][t], FINO); }).join("") + ([["solo televisión", a - x, C.muestra], ["las dos", x, C.estimacion], ["solo radio", b - x, C.claro], ["ninguna", 100 - u, C.poblacion]] as const).map(([t, v, col], i) => { const X = (i % 2) * (W / 2), y = 172 + Math.floor(i / 2) * 30; return circ(X + 8, y - 5, 7, col, FINO) + txt(X + 22, y, `${t}: ${v}`, { t: 14 }); }).join(""), {});
    s.pon(W, N.H, N.s);
    nota.textContent = `Al menos una: ${a} más ${b} menos ${x}, ${u} de cada 100. ${lo === hi ? "El cruce no puede ser otro." : `El cruce puede ir de ${lo} a ${hi}.`}`;
  };
  c.dibuja(pinta);
};

/** Una tabla que se suma casa por casa. */
export const sumaDoble: Figura = (c) => {
  const T = [[2, 4], [3, 5, 7], [6]]; let que: "filas" | "columnas" = "filas";
  const s = svg(c.raiz, "Gasto de seis casas en tres manzanas"), nota = dice(c.raiz);
  elige(c.raiz, [["filas", "Primero las casas"], ["columnas", "Primero las manzanas"]] as const, que, (v) => { que = v; pinta(); }, "Suma de adentro");
  const m = mando(c.raiz, { rotulo: "Casas ya sumadas", min: 0, max: 6, paso: 1, valor: 3, alMover: () => pinta() });
  const pinta = () => {
    const O = que === "filas" ? T.flatMap((f, h) => f.map((_, i) => [h, i])) : [0, 1, 2].flatMap((i) => T.flatMap((f, h) => (i < f.length ? [[h, i]] : []))), k = m.valor(), ya = new Set(O.slice(0, k).map((o) => o.join())), W = s.ancho(), H = 226, x0 = 88, w = (W - x0 - 64) / 3, va = suma(O.slice(0, k).map(([h, i]) => T[h][i]));
    const N = conNotas(W, H, [0, 1, 2].map((i) => txt(x0 + (i + 0.5) * w, 18, `casa ${i + 1}`, { a: "middle", t: 14 })).join("") + txt(W, 18, "total", { a: "end", t: 14 }) + T.map((f, h) => { const y = 28 + h * 52, t = suma(f.filter((_, i) => ya.has(`${h},${i}`))); return txt(0, y + 29, `manzana ${h + 1}`, { t: 14 }) + f.map((v, i) => { const si = ya.has(`${h},${i}`), ul = k > 0 && O[k - 1].join() === `${h},${i}`; return rec(x0 + i * w + 2, y, w - 4, 44, ul ? C.estimacion : si ? C.muestra : C.poblacion, filete) + txt(x0 + (i + 0.5) * w, y + 29, v, { a: "middle", t: 18, w: 700, color: si ? "#fff" : NEGRO }); }).join("") + (que === "filas" ? txt(W, y + 29, t || "", { a: "end", t: 17, w: 700 }) : ""); }).join("") + (que === "columnas" ? [0, 1, 2].map((i) => txt(x0 + (i + 0.5) * w, 204, suma(T.map((f, h) => (ya.has(`${h},${i}`) ? f[i] : 0))) || "", { a: "middle", t: 17, w: 700 })).join("") : "") + txt(W, 212, va, { a: "end", t: 22, w: 700, color: C.estimacion }) + txt(0, 212, "va sumando", { t: 14 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = k === 6 ? "El total es 27, sin importar por dónde se empezó." : k === 0 ? "Avanza de casa en casa." : que === "filas" ? `Se recorre la manzana ${O[k - 1][0] + 1}. Al terminarla se pasa a la siguiente.` : `Se recorren las casas ${O[k - 1][1] + 1} de todas las manzanas, y después las siguientes.`;
  };
  c.dibuja(pinta);
};

/** Una cercanía pedida y desde dónde se cumple. */
export const tiendeA: Figura = (c) => {
  let que: "formula" | "monedas" = "formula"; const r = azar(21), M: number[] = []; let caras = 0; for (let i = 1; i <= 1200; i++) { caras += r() < 0.5 ? 1 : 0; M.push(caras / i); }
  const s = svg(c.raiz, "Valores que se acercan a un límite"), nota = dice(c.raiz);
  elige(c.raiz, [["formula", "(2n + 5) / n"], ["monedas", "Porcentaje de caras"]] as const, que, (v) => { que = v; pinta(); }, "Lo que se acerca");
  const m = mando(c.raiz, { rotulo: "Cercanía que se pide", min: 1, max: 10, paso: 1, valor: 4, formato: (v) => (que === "formula" ? num(v / 20) : `${v} puntos`), alMover: () => pinta() });
  const pinta = () => {
    m.pon(m.valor()); const fo = que === "formula", n = fo ? 120 : 600, D = serie(n).map((i) => (fo ? (2 * (i + 1) + 5) / (i + 1) : 100 * M[i])), L = fo ? 2 : 50, e = fo ? m.valor() / 20 : m.valor(), R = fo ? 1.1 : 22, W = s.ancho(), H = 244, X = (i: number) => 44 + ((i - 1) / (n - 1)) * (W - 54), Y = (v: number) => 106 - (Math.max(-1, Math.min(1, (v - L) / R)) * 92), mal = (fo ? D : M.map((v) => 100 * v)).findLastIndex((v) => Math.abs(v - L) >= e - 1e-9), desde = mal + 2, dentro = desde <= n;
    const N = conNotas(W, H, rec(38, 8, W - 38, 196, C.poblacion) + rec(38, Y(L + e), W - 38, Y(L - e) - Y(L + e), C.claro) + lin([38, Y(L)], [W, Y(L)], C.real, 3) + (fo ? D.map((v, i) => circ(X(i + 1), Y(v), 2.6, C.muestra)).join("") : quebrada(D.map((v, i): P2 => [X(i + 1), Y(v)]), NEGRO, 2.5)) + (dentro ? lin([X(desde), 8], [X(desde), 204], C.estimacion, 3) : "") + txt(32, Y(L) + 5, L, { a: "end", t: 15, w: 700 }) + [1, n / 2, n].map((v) => txt(X(v), 224, v, { a: v === n ? "end" : "middle", t: 14 })).join("") + txt(44, 242, fo ? "n" : "monedas lanzadas", { t: 14 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = dentro ? `Desde ${fo ? "n = " : "la moneda "}${desde} ya no se aleja más de ${fo ? num(e) : `${e} puntos`}. ${fo ? "Pide más cercanía: siempre hay desde dónde." : "Con el azar, ninguna fórmula dice de antemano desde dónde."}` : `En estas ${n} monedas todavía no se queda adentro. Hace falta seguir.`;
  };
  c.dibuja(pinta);
};

/** Restar antes o después de redondear. */
export const cifrasRedondeo: Figura = (c) => {
  let d: 0 | 1 = 0; const s = svg(c.raiz, "Dos porcentajes, exactos y redondeados"), nota = dice(c.raiz);
  elige(c.raiz, [[0, "Enteros"], [1, "Un decimal"]] as const, d, (v) => { d = v; pinta(); }, "Se redondea a");
  const g = el("div", "mandos", "", c.raiz), M = [35.43, 31.58].map((v, i) => mando(g, { rotulo: i ? "Hombres" : "Mujeres", min: 30, max: 40, paso: 0.01, valor: v, formato: (x) => fijo(x, 2), alMover: () => pinta() }));
  casos(M, [["El ejemplo", [35.43, 31.58]], ["Casi iguales", [33.52, 33.48]], ["Se esconde", [34.49, 33.51]]]);
  const pinta = () => {
    const V = M.map((m) => m.valor()), r = (x: number) => Math.round(x * 10 ** d + 1e-9) / 10 ** d, Q = V.map(r), bien = r(Math.abs(V[0] - V[1])), mal = r(Math.abs(Q[0] - Q[1])), W = s.ancho(), H = 226, X = (v: number) => 12 + ((v - 30) / 10) * (W - 24);
    const fila = (y: number, t: string, P: number[], col: string, v: number) => txt(0, y, t, { t: 15, w: 600 }) + txt(W, y, `diferencia: ${fijo(v, d)}`, { a: "end", t: 15, w: 700 }) + rec(0, y + 9, W, 46, C.poblacion) + serie(11).map((i) => lin([X(30 + i), y + 45], [X(30 + i), y + 55], NEGRO, 1.5)).join("") + lin([X(P[0]), y + 32], [X(P[1]), y + 32], col, 5) + P.map((p) => circ(X(p), y + 32, 8, col, BORDE)).join("");
    const N = conNotas(W, H, fila(15, "Restar y redondear", V, C.estimacion, bien) + fila(103, "Redondear y restar", Q, C.muestra, mal) + [30, 35, 40].map((v) => txt(X(v), 178, v, { a: v === 40 ? "end" : v === 30 ? "start" : "middle", t: 14 })).join("") + txt(0, 204, `exactos: ${fijo(V[0], 2)} y ${fijo(V[1], 2)}`, { t: 14 }) + txt(0, 223, `redondeados: ${fijo(Q[0], d)} y ${fijo(Q[1], d)}`, { t: 14 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = Math.abs(bien - mal) < 1e-9 ? "Con estos números, los dos caminos coinciden." : `La diferencia es ${fijo(bien, d)}. Redondear antes la cambia a ${fijo(mal, d)}.`;
  };
  c.dibuja(pinta);
};

/** Cien hogares y la única casilla que rompe la regla. */
export const siEntonces: Figura = (c) => {
  let que: "ida" | "vuelta" = "ida"; const s = svg(c.raiz, "Cien hogares según luz e internet"), nota = dice(c.raiz);
  elige(c.raiz, [["ida", "Si internet, entonces luz"], ["vuelta", "Si luz, entonces internet"]] as const, que, (v) => { que = v; pinta(); }, "Regla");
  const m = mando(c.raiz, { rotulo: "Hogares con internet y sin luz", min: 0, max: 20, paso: 1, valor: 0, alMover: () => pinta() });
  const pinta = () => {
    const k = m.valor(), T = [[40, 30], [k, 30 - k]], W = s.ancho(), H = 256, x0 = 62, w = (W - x0) / 2, malo = que === "ida" ? [1, 0] : [0, 1];
    const N = conNotas(W, H, ["con internet", "sin internet"].map((t, j) => txt(x0 + (j + 0.5) * w, 16, t, { a: "middle", t: 14, w: 600 })).join("") + T.map((f, i) => txt(0, 26 + i * 104 + 54, i ? "sin luz" : "con luz", { t: 14, w: 600 }) + f.map((n, j) => { const x = x0 + j * w, y = 26 + i * 104, mal = malo[0] === i && malo[1] === j, p = (w - 16) / 10; return rec(x + 2, y, w - 4, 100, C.poblacion, mal ? `stroke="${C.real}" stroke-width="5"` : FINO) + serie(n).map((q) => circ(x + 8 + (q % 10) * p + p / 2, y + 16 + Math.floor(q / 10) * 17, Math.min(6, p / 2 - 0.8), mal ? C.real : C.muestra)).join("") + txt(x + w - 10, y + 92, n, { a: "end", t: 16, w: 700 }); }).join("")).join("") + rec(2, 238, 13, 13, C.poblacion, `stroke="${C.real}" stroke-width="3"`) + txt(22, 250, "la única casilla que rompe la regla", { t: 14 }), {}), n = T[malo[0]][malo[1]];
    s.pon(W, N.H, N.s);
    nota.textContent = n ? `La regla falla en ${n} ${n === 1 ? "hogar" : "hogares"}. ${que === "vuelta" ? "La flecha al revés es otra afirmación, y es falsa." : "Basta uno para que no sea cierta siempre."}` : "Se cumple en todos. Los hogares sin internet no la contradicen, tengan luz o no.";
  };
  c.dibuja(pinta);
};

/** Grupos unidos de dos en dos. */
export const demostrar: Figura = (c) => {
  const s = svg(c.raiz, "Grupos y sus comparaciones de a dos"), nota = dice(c.raiz), m = mando(c.raiz, { rotulo: "Grupos", letra: "k", min: 1, max: 12, paso: 1, valor: 5, alMover: () => pinta() });
  const pinta = () => {
    const k = m.valor(), W = s.ancho(), H = 278, R = 108, P = serie(k).map((i): P2 => { const a = -Math.PI / 2 + (2 * Math.PI * i) / Math.max(k, 1); return [W / 2 + R * Math.cos(a), 128 + R * Math.sin(a)]; }), L = serie(k).flatMap((i) => serie(i).map((j) => [i, j]));
    const N = conNotas(W, H, rec(0, 2, W, 252, C.poblacion) + L.map(([i, j]) => lin(P[i], P[j], i === k - 1 ? C.estimacion : C.claro, i === k - 1 ? 3 : 2)).join("") + P.map((p, i) => circ(p[0], p[1], 11, i === k - 1 ? C.estimacion : C.muestra, BORDE)).join("") + lin([0, 270], [22, 270], C.estimacion, 4) + txt(29, 275, "las que agrega el último grupo", { t: 14 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = k === 1 ? "Con un grupo no hay nada que comparar: 0. Ahí empieza la inducción." : `Había ${((k - 1) * (k - 2)) / 2} y el grupo ${k} agrega ${k - 1}. Son ${(k * (k - 1)) / 2}, lo que da la fórmula.`;
  };
  c.dibuja(pinta);
};

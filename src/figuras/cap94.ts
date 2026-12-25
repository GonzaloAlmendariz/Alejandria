import { azar, cuantil, normal, num, Phi, S2, suma, tCuantil } from "../comun/numeros";
import { boton, C, casos, circ, dice, el, elige, filete, lin, mando, pol, quebrada, rec, svg, txt, type Figura, type P2 } from "./kit";
import { conNotas } from "./notas";

const BORDE = 'stroke="#fff" stroke-width="1.5"', NEGRO = "#15171b", CORTADA = 'stroke-dasharray="6 6"', FINO = 'stroke="#15171b" stroke-width="1.5"';
const serie = (n: number) => [...Array(n)].map((_, i) => i), miles = (n: number) => (n >= 10000 ? String(n).replace(/(\d{3})$/, " $1") : String(n));
const poder = (z: number) => Phi(z - 1.96) + Phi(-z - 1.96), campana = (x: number) => Math.exp((-x * x) / 2);
const recta = (x0: number, x1: number, y: number, col: string, w = 5) => lin([x0, y], [x1, y], col, w) + [x0, x1].map((x) => lin([x, y - 9], [x, y + 9], col, 3)).join("");

/** Una nube y lo que se sabe de su correlación. */
export const muestraCorrelacion: Figura = (c) => {
  const NS = [10, 25, 50, 85, 200, 400, 1000], s = svg(c.raiz, "Nube de puntos e intervalo de su correlación"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz), r = azar(8), D = serie(1000).map(() => [normal(r), normal(r)]);
  const mr = mando(g, { rotulo: "Correlación", letra: "r", min: 0, max: 0.9, paso: 0.05, valor: 0.3, alMover: () => pinta() }), mn = mando(g, { rotulo: "Casos", letra: "n", min: 0, max: 6, paso: 1, valor: 2, formato: (v) => String(NS[v]), alMover: () => pinta() });
  const pinta = () => {
    const q = mr.valor(), n = NS[mn.valor()], W = s.ancho(), H = 274, z = Math.atanh(q), e = 1.96 / Math.sqrt(n - 3), a = Math.tanh(z - e), b = Math.tanh(z + e), X = (v: number) => 14 + ((v + 0.7) / 1.7) * (W - 28), tope = (v: number, m: number) => Math.max(-m, Math.min(m, v));
    const N = conNotas(W, H, rec(1, 1, W - 2, 156, C.poblacion, filete) + D.slice(0, n).map(([u, v]) => circ(W / 2 + (tope(u, 2.9) / 3) * (W / 2 - 8), 79 - (tope(q * u + Math.sqrt(1 - q * q) * v, 2.9) / 3) * 72, n > 300 ? 2.5 : 4, C.muestra)).join("") + lin([X(-0.7), 212], [X(1), 212], C.tinta, 1.5) + lin([X(0), 184], [X(0), 234], C.tinta, 2.5) + recta(X(a), X(b), 212, C.estimacion) + circ(X(q), 212, 8, C.estimacion, BORDE) + [-0.5, 0, 0.5, 1].map((v) => txt(X(v), 254, num(v, 1), { a: v === 1 ? "end" : "middle", t: 14 })).join("") + txt(0, 272, "correlación, con su intervalo de 95 %", { t: 14 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = `Con ${n} casos, la correlación puede ir de ${num(a)} a ${num(b)}. ${a > 0 ? "Se distingue de cero." : "No se distingue de cero."}`;
  };
  c.dibuja(pinta);
};

/** Lo que queda de una variable cuando otra la anticipa. */
export const muestraRegresion: Figura = (c) => {
  const s = svg(c.raiz, "Variación propia de una variable y muestra necesaria"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const mr = mando(g, { rotulo: "Educación que anticipa el control", min: 0, max: 90, paso: 5, valor: 30, formato: (v) => `${v} %`, alMover: () => pinta() }), ms = mando(g, { rotulo: "Ingreso que no se explica, desviación", min: 300, max: 600, paso: 50, valor: 600, alMover: () => pinta() });
  casos([mr, ms], [["Sin controles", [0, 600]], ["Con la madre", [30, 600]], ["Y el trabajo", [30, 500]]]);
  const pinta = () => {
    const r = mr.valor() / 100, d = ms.valor(), n = Math.round((7.84 * d * d) / (900 * 16 * (1 - r))), W = s.ancho(), H = 212, L = W - 4, tope = 2000;
    const N = conNotas(W, H, txt(0, 15, "Variación de la educación", { t: 15, w: 600 }) + rec(1, 24, W - 2, 46, C.poblacion, filete) + rec(2, 25, L * (1 - r), 44, C.muestra) + txt(10, 53, "propia", { t: 15, w: 600, color: r > 0.75 ? "none" : "#fff" }) + rec(0, 80, 13, 13, C.muestra) + txt(19, 92, "propia", { t: 14 }) + rec(84, 80, 13, 13, C.poblacion, FINO) + txt(103, 92, "repetida por el control", { t: 14 }) + txt(0, 128, "Personas que hacen falta", { t: 15, w: 600 }) + txt(W, 128, miles(n), { a: "end", t: 18, w: 700 }) + rec(1, 138, W - 2, 46, C.poblacion, filete) + rec(2, 139, (L * n) / tope, 44, C.estimacion) + lin([2 + (L * 196) / tope, 132], [2 + (L * 196) / tope, 190], C.real, 4) + txt(0, 208, "en rojo, 196: sin controles", { t: 14 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = n > 200 ? `Queda ${num(100 * (1 - r), 0)} % de educación propia para comparar. Hacen falta ${num(n / 196, 1)} veces las personas.` : n < 192 ? `El control explica parte del ingreso y compensa lo que repite: bastan ${n} personas.` : `Hacen falta ${n}, casi lo mismo que sin controles.`;
  };
  c.dibuja(pinta);
};

/** Lo que un modelo promete y lo que cumple. */
export const muestraModelo: Figura = (c) => {
  const s = svg(c.raiz, "Diferencia que predice el modelo y diferencia que ocurre"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const mp = mando(g, { rotulo: "Coeficientes que se prueban", letra: "p", min: 2, max: 40, paso: 1, valor: 20, alMover: () => pinta() }), mn = mando(g, { rotulo: "Casos", letra: "n", min: 200, max: 4000, paso: 100, valor: 400, alMover: () => pinta() });
  casos([mp, mn], [["Diez por variable", [20, 200]], ["Lo recomendado", [20, 1700]], ["Menos variables", [5, 400]]]);
  const pinta = () => {
    const p = mp.valor(), n = mn.valor(); let a = 0.1001, b = 0.99999; for (let i = 0; i < 60; i++) { const m = (a + b) / 2; if (p / ((m - 1) * Math.log(1 - 0.1 / m)) < n) a = m; else b = m; }
    const S = (a + b) / 2, W = s.ancho(), H = 266, X = (v: number) => 52 + (v / 20) * (W - 62), Y = (v: number) => 206 - v * 9.4;
    const N = conNotas(W, H, rec(44, 8, W - 44, 206, C.poblacion) + pol([[X(0), Y(0)], [X(20), Y(20)], [X(20), Y(20 * S)]], C.claro) + lin([X(0), Y(0)], [X(20), Y(20)], C.tinta, 2.5, CORTADA) + lin([X(0), Y(0)], [X(20), Y(20 * S)], C.estimacion, 5) + circ(X(20), Y(20 * S), 8, C.estimacion, BORDE) + [0, 10, 20].map((v) => txt(38, Y(v) + 5, v, { a: "end", t: 14 }) + txt(X(v), 234, v, { a: v === 20 ? "end" : "middle", t: 14 })).join("") + txt(W, 256, "puntos que predice", { a: "end", t: 14 }) + txt(54, 26, "puntos que ocurren", { t: 14 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = `Donde el modelo dice 20 puntos más de riesgo, ocurren ${num(20 * S, 1)}. ${S >= 0.899 ? "Pierde menos de 10 %: la muestra alcanza." : `Pierde ${num(100 * (1 - S), 0)} %: faltan casos o sobran variables.`}`;
  };
  c.dibuja(pinta);
};

/** El efecto en todos y la diferencia entre dos grupos, con la misma muestra. */
export const muestraInteraccion: Figura = (c) => {
  const NS = [196, 392, 784, 1568, 3136, 6272, 12544], s = svg(c.raiz, "Intervalo del efecto y de la diferencia entre mujeres y hombres"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const mn = mando(g, { rotulo: "Personas", letra: "n", min: 0, max: 6, paso: 1, valor: 2, formato: (v) => miles(NS[v]), alMover: () => pinta() }), mk = mando(g, { rotulo: "Diferencia, como parte del efecto", letra: "k", min: 0.25, max: 2, paso: 0.25, valor: 0.5, alMover: () => pinta() });
  casos([mn, mk], [["El ejemplo", [2, 0.5]], ["Solo en mujeres", [2, 2]], ["Con 12 544", [6, 0.5]]]);
  const pinta = () => {
    const n = NS[mn.valor()], k = mk.valor(), e = 2 / Math.sqrt(n), W = s.ancho(), H = 196, X = (v: number) => 4 + ((v + 0.5) / 1.5) * (W - 8), P = [Phi(0.2 / e - 1.96), Phi((0.2 * k) / (2 * e) - 1.96)];
    const f = (y: number, r: string, v: number, m: number, q: number) => txt(0, y, r, { t: 15, w: 600 }) + txt(W, y, `se detecta ${num(100 * q, 0)} de 100 veces`, { a: "end", t: 14 }) + rec(0, y + 8, W, 46, C.poblacion) + lin([X(0), y + 8], [X(0), y + 54], C.tinta, 2.5) + recta(Math.max(2, X(v - m)), Math.min(W - 2, X(v + m)), y + 31, C.estimacion) + circ(X(v), y + 31, 8, C.estimacion, BORDE);
    const N = conNotas(W, H, f(15, "Efecto", 0.2, 1.96 * e, P[0]) + f(97, "Diferencia", 0.2 * k, 3.92 * e, P[1]) + [-0.5, 0, 0.5, 1].map((v) => txt(X(v), 170, v === 0 ? "0" : num(v, 1), { a: v === 1 ? "end" : v < 0 ? "start" : "middle", t: 14 })).join("") + txt(0, 191, "en desviaciones, con su intervalo de 95 %", { t: 14 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = P[1] >= 0.795 ? "Con esta muestra se ven las dos cosas." : `El intervalo de la diferencia es el doble de ancho. Para verla harían falta ${miles(Math.round((784 * 4) / (k * k)))} personas.`;
  };
  c.dibuja(pinta);
};

/** Error de cada reparto, con el mismo presupuesto. */
export const repartoGrupos: Figura = (c) => {
  const s = svg(c.raiz, "Varianza según los controles por participante"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const mk = mando(g, { rotulo: "Controles por participante", letra: "k", min: 0.5, max: 10, paso: 0.5, valor: 1, alMover: () => pinta() }), mc = mando(g, { rotulo: "Costo de un participante, veces el de un control", min: 1, max: 16, paso: 1, valor: 4, alMover: () => pinta() });
  casos([mk, mc], [["El ejemplo", [2, 4]], ["Mitad y mitad", [1, 4]], ["Mismo costo", [4, 1]]]);
  const pinta = () => {
    const k = mk.valor(), r = mc.valor(), V = (q: number) => ((1 + 1 / q) * (r + q)) / (2 * (r + 1)), W = s.ancho(), H = 278, X = (q: number) => 48 + ((q - 0.5) / 9.5) * (W - 60), Y = (v: number) => 186 - (Math.min(v, 3.2) - 0.5) * 65, m = Math.sqrt(r), n1 = 100000 / (100 * (r + k)), a = Math.round(n1), b = Math.round(n1 * k), T = (W - 2) / Math.max(a + b, 1);
    const N = conNotas(W, H, rec(42, 6, W - 42, 184, C.poblacion) + [1, 2, 3].map((v) => txt(36, Y(v) + 5, v, { a: "end", t: 14 }) + lin([42, Y(v)], [W, Y(v)], C.tinta, v === 1 ? 1.5 : 0.7, v === 1 ? CORTADA : "")).join("") + quebrada(serie(96).map((i): P2 => [X(0.5 + i / 10), Y(V(0.5 + i / 10))]), NEGRO, 4) + lin([X(m), Y(V(m))], [X(m), 190], C.real, 3) + circ(X(k), Y(V(k)), 9, C.estimacion, BORDE) + [1, 5, 10].map((q) => txt(X(q), 210, q, { a: q === 10 ? "end" : "middle", t: 14 })).join("") + txt(0, 230, "varianza, contra 1 con dos mitades", { t: 14 }) + rec(1, 240, W - 2, 16, C.poblacion, FINO) + rec(1, 240, a * T, 16, C.muestra) + txt(0, 274, `${a} en el programa`, { t: 14, w: 600 }) + txt(W, 274, `${b} controles`, { a: "end", t: 14, w: 600 }), {}), d = V(k);
    s.pon(W, N.H, N.s);
    nota.textContent = Math.abs(k - m) < 0.26 ? `Es el mejor reparto con estos costos${r > 1 ? `: la varianza baja ${num(100 * (1 - d), 0)} % sin gastar más` : ""}.` : d < 0.995 ? `Gana algo frente a dos mitades. El mejor está en ${num(m, 1)}, donde marca el rojo.` : `Con el mismo dinero, ${d > 1.005 ? "es peor que" : "da lo mismo que"} repartir por mitades. El mejor está en ${num(m, 1)}.`;
  };
  c.dibuja(pinta);
};

/** Cuarenta estudios inventados, con dos análisis. */
export const poderSimulacion: Figura = (c) => {
  let ef: 0 | 1 = 1, an: "sueltos" | "colegios" = "sueltos", semilla = 5;
  const s = svg(c.raiz, "Cuarenta estudios inventados y sus intervalos"), nota = dice(c.raiz);
  elige(c.raiz, [[1, "Con efecto de 0.3"], [0, "Sin efecto"]] as const, ef, (v) => { ef = v; pinta(); }, "Efecto que se inventa");
  elige(c.raiz, [["sueltos", "Alumnos sueltos"], ["colegios", "Por colegio"]] as const, an, (v) => { an = v; pinta(); }, "Análisis");
  boton(c.raiz, "Otros cuarenta", () => { semilla++; pinta(); }, true);
  const pinta = () => {
    const r = azar(semilla), t = ef * 0.3, W = s.ancho(), H = 262, w = W / 40, Y = (v: number) => 128 - Math.max(-0.7, Math.min(1.1, v)) * 100;
    const E = serie(40).map(() => {
      const M = serie(20).map((i) => t * (i >= 10 ? 1 : 0) + normal(r) * Math.sqrt(0.1 + 0.9 / 25)), a = M.slice(0, 10), b = M.slice(10), d = (suma(b) - suma(a)) / 10, dentro = 432 * (1 + normal(r) * Math.sqrt(2 / 480)), entre = 9 * (S2(a) + S2(b));
      return { d, m: an === "sueltos" ? 1.965 * Math.sqrt(((25 * entre + dentro) / 498) * (2 / 250)) : 2.101 * Math.sqrt((entre / 18) * (2 / 10)) };
    }), ve = E.filter((e) => Math.abs(e.d) > e.m).length;
    const N = conNotas(W, H, rec(0, 4, W, 204, C.poblacion) + lin([0, Y(0)], [W, Y(0)], C.tinta, 2) + (ef ? lin([0, Y(0.3)], [W, Y(0.3)], C.real, 3) : "") + E.map((e, i) => { const x = (i + 0.5) * w, si = Math.abs(e.d) > e.m; return lin([x, Y(e.d - e.m)], [x, Y(e.d + e.m)], si ? C.estimacion : C.claro, 3) + circ(x, Y(e.d), Math.min(3.5, w / 2), si ? C.estimacion : C.poblacion, si ? "" : FINO); }).join("") + lin([0, 226], [18, 226], C.estimacion, 4) + txt(24, 231, "no incluye el cero", { t: 14 }) + (ef ? lin([164, 226], [182, 226], C.real, 3) + txt(188, 231, "efecto real", { t: 14 }) : "") + lin([0, 249], [18, 249], C.claro, 4) + txt(24, 254, "incluye el cero", { t: 14 }) + lin([164, 249], [182, 249], C.tinta, 2) + txt(188, 254, "cero", { t: 14 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = ef ? `${ve} de 40 estudios detectan el efecto. ${an === "sueltos" ? "Parece mucho. Mira qué pasa sin efecto." : "Es el poder de verdad, con 20 colegios."}` : `${ve} de 40 ven un efecto que no existe. ${an === "sueltos" ? "Lo aceptable son dos: este análisis engaña." : "Lo esperado son dos."}`;
  };
  c.dibuja(pinta);
};

/** El resultado, su valor p y el poder que sale de él. */
export const poderObservado: Figura = (c) => {
  const s = svg(c.raiz, "Si el efecto real fuera el que salió"), nota = dice(c.raiz), m = mando(c.raiz, { rotulo: "Resultado, en errores estándar", min: 0, max: 4, paso: 0.02, valor: 1.5, alMover: () => pinta() });
  casos([m], [["El ejemplo", [1.5]], ["Justo en el límite", [1.96]], ["Muy claro", [2.8]]]);
  const pinta = () => {
    const z = m.valor(), W = s.ancho(), H = 226, X = (v: number) => 4 + ((v + 3.4) / 10.6) * (W - 8), Y = (v: number) => 168 - campana(v - z) * 128, P = (a: number, b: number) => serie(41).map((i): P2 => { const v = a + ((b - a) * i) / 40; return [X(v), Y(v)]; });
    const o = 100 * poder(z), p = 2 * Phi(-z), N = conNotas(W, H, rec(0, 4, W, 164, C.poblacion) + pol([[X(1.96), 168], ...P(1.96, 7.2), [X(7.2), 168]], C.claro) + pol([[X(-3.4), 168], ...P(-3.4, -1.96), [X(-1.96), 168]], C.claro) + quebrada(P(-3.4, 7.2), C.estimacion, 4) + lin([X(1.96), 20], [X(1.96), 176], C.real, 4) + lin([X(-1.96), 20], [X(-1.96), 176], C.real, 2, CORTADA) + lin([0, 168], [W, 168], C.tinta, 2) + txt(X(1.96), 192, "1.96", { a: "middle", t: 14 }) + txt(X(0) - 8, 192, "0", { a: "middle", t: 14 }) + txt(0, 217, `valor p: ${p < 0.0005 ? "menos de 0.001" : num(p, p < 0.1 ? 3 : 2)}`, { t: 15, w: 700 }) + txt(W, 217, `poder observado: ${num(o, 0)} %`, { a: "end", t: 15, w: 700 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = Math.abs(z - 1.96) < 0.03 ? "Con el resultado en el límite, la mitad del área queda de cada lado." : z < 1.96 ? "No es significativo, y por eso el poder observado sale menor de 50 %. Es el mismo dato dos veces." : "Es significativo, y por eso el poder observado pasa de 50 %. Es el mismo dato dos veces.";
  };
  c.dibuja(pinta);
};

/** Qué porcentajes siguen siendo creíbles si no apareció ninguno. */
export const ningunCaso: Figura = (c) => {
  const s = svg(c.raiz, "Probabilidad de no encontrar ninguno, según el porcentaje real"), nota = dice(c.raiz), m = mando(c.raiz, { rotulo: "Casos revisados, sin ninguno", letra: "n", min: 10, max: 300, paso: 10, valor: 60, alMover: () => pinta() });
  casos([m], [["Los expedientes", [60]], ["Menos de 1 %", [300]], ["Muy pocos", [20]]]);
  const pinta = () => {
    const n = m.valor(), W = s.ancho(), H = 238, t = 1 - 0.05 ** (1 / n), F = (p: number) => (1 - p) ** n, X = (p: number) => 54 + (p / 0.3) * (W - 66), Y = (v: number) => 182 - v * 160;
    const N = conNotas(W, H, rec(46, 10, W - 46, 176, C.poblacion) + pol([[X(0), Y(0)], ...serie(41).map((i): P2 => [X((t * i) / 40), Y(F((t * i) / 40))]), [X(t), Y(0)]], C.claro) + quebrada(serie(121).map((i): P2 => [X(i / 400), Y(F(i / 400))]), NEGRO, 3) + lin([X(t), 40], [X(t), 190], C.estimacion, 4) + txt(X(t) + (t > 0.2 ? -10 : 10), 54, `${num(100 * t, 1)} %`, { a: t > 0.2 ? "end" : "start", t: 18, w: 700, color: C.estimacion }) + [0, 0.5, 1].map((v) => txt(40, Y(v) + 5, `${100 * v} %`, { a: "end", t: 14 })).join("") + [0, 0.1, 0.2, 0.3].map((p) => txt(X(p), 210, `${num(100 * p, 0)} %`, { a: p === 0.3 ? "end" : "middle", t: 14 })).join("") + txt(W, 231, "porcentaje real en el archivo", { a: "end", t: 14 }) + txt(W - 6, 28, "probabilidad de no ver ninguno", { a: "end", t: 14 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = `Con ${n} revisados y ninguno encontrado, todavía puede ser hasta ${num(100 * t, 1)} %. Más que eso ya habría aparecido, 95 de cada 100 veces.`;
  };
  c.dibuja(pinta);
};

/** Cuarenta pilotos y la desviación que da cada uno. */
export const desviacionPiloto: Figura = (c) => {
  let semilla = 3; const MS = [10, 20, 30, 50, 100, 300], s = svg(c.raiz, "Desviación en cuarenta pilotos distintos"), nota = dice(c.raiz), m = mando(c.raiz, { rotulo: "Casos en cada piloto", min: 0, max: 5, paso: 1, valor: 1, formato: (v) => String(MS[v]), alMover: () => pinta() });
  boton(c.raiz, "Otros cuarenta pilotos", () => { semilla++; pinta(); }, true);
  const pinta = () => {
    const k = MS[m.valor()], r = azar(semilla * 31), D = serie(40).map(() => Math.sqrt(S2(serie(k).map(() => 12 * normal(r))))), W = s.ancho(), H = 226, X = (v: number) => 10 + ((Math.max(4, Math.min(22, v)) - 4) / 18) * (W - 20), col = new Map<number, number>(), R = 6.5;
    const pos = [...D].sort((a, b) => a - b).map((d) => { const b = Math.round(X(d) / (2 * R + 1)), j = col.get(b) ?? 0; col.set(b, j + 1); return [b, j, d]; }), paso = Math.min(2 * R + 1, 112 / Math.max(...pos.map(([, j]) => j)));
    const pts = pos.map(([b, j, d]) => circ(b * (2 * R + 1), 152 - j * paso, R, d < 12 ? C.estimacion : C.muestra, BORDE)).join("");
    const a = Math.min(...D), b = Math.max(...D), corta = D.filter((d) => d < 12).length, casosPara = (d: number) => Math.ceil(((1.96 * d) / 2) ** 2);
    const N = conNotas(W, H, rec(0, 4, W, 158, C.poblacion) + lin([X(12), 24], [X(12), 170], C.real, 4) + pts + txt(X(12), 20, "la real: 12", { a: "middle", t: 14, w: 600 }) + lin([0, 162], [W, 162], C.tinta, 2) + [4, 8, 16, 20].map((v) => txt(X(v), 184, v, { a: v === 4 ? "start" : "middle", t: 14 })).join("") + txt(X(12), 184, "12", { a: "middle", t: 14, w: 700 }) + circ(7, 212, R, C.estimacion) + txt(20, 217, "se queda corta", { t: 14 }) + circ(134, 212, R, C.muestra) + txt(147, 217, "se pasa", { t: 14 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = `${corta} de 40 pilotos se quedan cortos. Según cuál toque, la muestra sería de ${casosPara(a)} a ${casosPara(b)}. Harían falta 139.`;
  };
  c.dibuja(pinta);
};

/** Dónde se pone el 5 %. */
export const unaCola: Figura = (c) => {
  let que: "dos" | "una" = "dos"; const s = svg(c.raiz, "Zona de rechazo con una y con dos colas"), nota = dice(c.raiz);
  elige(c.raiz, [["dos", "Dos colas"], ["una", "Una cola, a favor"]] as const, que, (v) => { que = v; pinta(); }, "Prueba");
  const m = mando(c.raiz, { rotulo: "Resultado, en errores estándar", min: -3.4, max: 3.4, paso: 0.02, valor: 1.82, formato: (v) => num(v), alMover: () => pinta() });
  casos([m], [["El ejemplo", [1.82]], ["Muy claro", [2.6]], ["Un daño", [-2.6]]]);
  const pinta = () => {
    const z = m.valor(), L = que === "dos" ? 1.96 : 1.6449, W = s.ancho(), H = 226, X = (v: number) => W / 2 + (v / 3.6) * (W / 2 - 6), Y = (v: number) => 162 - campana(v) * 124, P = (a: number, b: number) => serie(41).map((i): P2 => { const v = a + ((b - a) * i) / 40; return [X(v), Y(v)]; }), si = que === "dos" ? Math.abs(z) > L : z > L, p = que === "dos" ? 2 * Phi(-Math.abs(z)) : Phi(-z);
    const cola = (a: number, b: number, x: number) => pol([[X(a), 162], ...P(a, b), [X(b), 162]], C.real) + txt(X(x), 124, que === "dos" ? "2.5 %" : "5 %", { a: "middle", t: 15, w: 700 });
    const N = conNotas(W, H, rec(0, 4, W, 158, C.poblacion) + cola(L, 3.6, 2.75) + (que === "dos" ? cola(-3.6, -L, -2.75) : "") + quebrada(P(-3.6, 3.6), NEGRO, 3) + lin([0, 162], [W, 162], C.tinta, 2) + lin([X(z), 14], [X(z), 162], C.estimacion, 4) + circ(X(z), 14, 8, C.estimacion, BORDE) + txt(X(L), 184, num(L), { a: "middle", t: 14 }) + (que === "dos" ? txt(X(-L), 184, num(-L), { a: "middle", t: 14 }) : "") + txt(X(0), 184, "0", { a: "middle", t: 14 }) + txt(0, 184, "empeora", { t: 14 }) + txt(W, 184, "mejora", { a: "end", t: 14 }) + txt(0, 216, `valor p: ${p < 0.0005 ? "menos de 0.001" : num(p, p < 0.1 ? 3 : 2)}`, { t: 16, w: 700 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = si ? (z < 0 ? "Pasa el límite: la prueba avisa del daño." : "Pasa el límite de esta prueba.") : que === "una" && z < -1.96 ? "Un daño claro, y esta prueba solo dice que no hay evidencia de mejora." : que === "dos" && z > 1.645 ? "No pasa el límite. Con una cola, el mismo resultado sí pasaría." : "No pasa el límite de esta prueba.";
  };
  c.dibuja(pinta);
};

/** El mismo efecto conocido con más o menos precisión. */
export const muestraPrecision: Figura = (c) => {
  const NS = [100, 200, 392, 768, 1500, 3073], s = svg(c.raiz, "Intervalo de un efecto de 0.20 según la muestra"), nota = dice(c.raiz), m = mando(c.raiz, { rotulo: "Personas por grupo", letra: "n", min: 0, max: 5, paso: 1, valor: 2, formato: (v) => String(NS[v]), alMover: () => pinta() });
  const pinta = () => {
    const i = m.valor(), W = s.ancho(), H = 248, X = (v: number) => 48 + ((v + 0.1) / 0.6) * (W - 56), w = (n: number) => 1.96 * Math.sqrt(2 / n);
    const N = conNotas(W, H, rec(42, 2, W - 42, 192, C.poblacion) + lin([X(0), 2], [X(0), 194], C.tinta, 2.5) + NS.map((n, j) => { const y = 20 + j * 31, el2 = j === i; return (el2 ? rec(42, y - 15, W - 42, 30, C.escena) + lin([X(0), y - 15], [X(0), y + 15], C.tinta, 2.5) : "") + txt(36, y + 5, n, { a: "end", t: 14, w: el2 ? 700 : 500 }) + recta(X(0.2 - w(n)), X(0.2 + w(n)), y, el2 ? C.estimacion : C.claro, el2 ? 6 : 4) + circ(X(0.2), y, 6, el2 ? C.estimacion : C.claro); }).join("") + [0, 0.2, 0.4].map((v) => txt(X(v), 216, num(v, 1), { a: "middle", t: 14 })).join("") + txt(W, 240, "efecto, en desviaciones", { a: "end", t: 14 }), {}), n = NS[i], e = w(n);
    s.pon(W, N.H, N.s);
    nota.textContent = `Si sale 0.20, el intervalo va de ${num(0.2 - e)} a ${num(0.2 + e)}. ${e > 0.2 ? "Ni siquiera se separa del cero." : e > 0.13 ? "Se sabe que hay efecto, no si es chico o grande." : e > 0.09 ? "Ya se sabe de qué tamaño es, más o menos." : "Se conoce bien su tamaño."}`;
  };
  c.dibuja(pinta);
};

/** Tres rangos con los mismos datos. */
export const rangoCasiTodos: Figura = (c) => {
  const NS = [10, 20, 50, 100, 300, 1000], s = svg(c.raiz, "Duración de las visitas y tres rangos"), nota = dice(c.raiz), m = mando(c.raiz, { rotulo: "Visitas medidas", letra: "n", min: 0, max: 5, paso: 1, valor: 2, formato: (v) => String(NS[v]), alMover: () => pinta() });
  const ji = (v: number) => { const z = cuantil(0.05), h = 2 / (9 * v); return v * (1 - h + z * Math.sqrt(h)) ** 3; };
  const pinta = () => {
    const n = NS[m.valor()], t = tCuantil(0.975, n - 1), R = [(10 * t) / Math.sqrt(n), 10 * t * Math.sqrt(1 + 1 / n), 19.6 * Math.sqrt(((n - 1) * (1 + 1 / n)) / ji(n - 1))], W = s.ancho(), H = 276, X = (v: number) => 6 + ((v - 2) / 76) * (W - 12), Y = (v: number) => 108 - campana((v - 40) / 10) * 92;
    const N = conNotas(W, H, rec(0, 4, W, 104, C.poblacion) + pol([[X(2), 108], ...serie(77).map((i): P2 => [X(2 + i), Y(2 + i)]), [X(78), 108]], C.poblacion, FINO) + [20.4, 59.6].map((v) => lin([X(v), Y(v) - 14], [X(v), 108], C.real, 3)).join("") + ["Promedio", "Próxima visita", "Casi todas"].map((r, i) => { const y = 130 + i * 38; return txt(0, y, r, { t: 14, w: 600 }) + txt(W, y, `${num(40 - R[i], 0)} a ${num(40 + R[i], 0)}`, { a: "end", t: 14, w: 700 }) + recta(X(40 - R[i]), X(40 + R[i]), y + 12, i === 2 ? C.estimacion : i ? C.claro : NEGRO); }).join("") + [10, 40, 70].map((v) => txt(X(v), 246, v, { a: "middle", t: 14 })).join("") + txt(W, 272, "minutos", { a: "end", t: 14 }) + lin([0, 267], [20, 267], C.real, 3) + txt(26, 272, "el 95 % real", { t: 14 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = `Con ${n} visitas, el promedio se conoce con ±${num(R[0], 1)} minutos. Casi todas duran entre ${num(40 - R[2], 0)} y ${num(40 + R[2], 0)}, y ese rango no se cierra más allá de 20 a 60.`;
  };
  c.dibuja(pinta);
};

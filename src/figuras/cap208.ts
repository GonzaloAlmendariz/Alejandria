import { azar, fijo, num } from "../comun/numeros";
import { C, casos, circ, dice, el, lin, mando, quebrada, rec, svg, txt, type Figura, type P2 } from "./kit";
import { conNotas } from "./notas";

const BORDE = 'stroke="#fff" stroke-width="1.5"', CORTADA = 'stroke-dasharray="6 6"', serie = (n: number) => [...Array(n)].map((_, i) => i);
const normales = (semilla: number, n: number) => { const a = azar(semilla); return serie(n).map(() => Math.sqrt(-2 * Math.log(1 - a())) * Math.cos(2 * Math.PI * a())); };
/** Deja una lista con promedio cero y desviación uno, para que la figura muestre lo que dicen los controles. */
const pareja = (x: number[]) => { const m = x.reduce((a, b) => a + b, 0) / x.length, d = Math.sqrt(x.reduce((a, b) => a + (b - m) ** 2, 0) / (x.length - 1)); return x.map((t) => (t - m) / d); };

/** Lo que varían las aulas y lo que varían sus promedios. */
export const repartoNiveles: Figura = (c) => {
  const s = svg(c.raiz, "Nivel verdadero y promedio de veinte aulas"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz), t = mando(g, { rotulo: "Desviación verdadera entre aulas", min: 0, max: 10, paso: 1, valor: 3, alMover: () => pinta() }), n = mando(g, { rotulo: "Alumnos por aula", min: 4, max: 100, paso: 4, valor: 16, alMover: () => pinta() });
  casos([t, n], [["Aulas iguales", [0, 16]], ["Pocos alumnos", [3, 4]], ["Muchos alumnos", [3, 100]]]);
  const J = 20, z = pareja(normales(2081, J)).sort((a, b) => a - b), r = normales(2082, J), m = r.reduce((a, b) => a + b, 0) / J, cruce = r.reduce((a, b, i) => a + (b - m) * z[i], 0) / (J - 1), e = pareja(r.map((x, i) => x - m - cruce * z[i]));
  const pinta = () => {
    const T = t.valor(), E = 20 / Math.sqrt(n.valor()), W = s.ancho(), H = 262, x0 = 34, an = (W - x0) / J, Y = (y: number) => 100 - y * 2.35, sd = Math.sqrt(T * T + E * E);
    const N = conNotas(W, H, rec(x0, 8, W - x0, 184, C.poblacion) + lin([x0, Y(0)], [W, Y(0)], C.muestra, 1, CORTADA) + z.map((u, i) => { const x = x0 + (i + 0.5) * an; return lin([x, Y(T * u)], [x, Y(T * u + E * e[i])], C.muestra, 1) + lin([x - an * 0.4, Y(T * u)], [x + an * 0.4, Y(T * u)], C.real, 4) + circ(x, Y(T * u + E * e[i]), 5, C.muestra, BORDE); }).join("") + [30, 50, 70, 90].map((v) => txt(x0 - 6, Y(v - 60) + 5, v, { a: "end", t: 14 })).join("") + txt(0, 212, "veinte aulas; a la izquierda, la nota", { t: 14 }) + txt(0, 234, "negro: promedio de los evaluados", { t: 14 }) + txt(0, 256, "rojo: nivel verdadero del aula", { t: 14 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = `Los promedios tienen una desviación de ${fijo(sd, 1)}. ${T === 0 ? "Todo es azar: las aulas son iguales." : `La verdadera es ${T}. El azar de evaluar a ${n.valor()} alumnos pone el resto.`}`;
  };
  c.dibuja(pinta);
};

/** Rectas de distintas escuelas. */
export const pendientesGrupo: Figura = (c) => {
  const s = svg(c.raiz, "Rectas de veinte escuelas según horas de refuerzo"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz), b = mando(g, { rotulo: "Desviación de la pendiente", min: 0, max: 4, paso: 0.5, valor: 2, formato: (t) => num(t, 1), alMover: () => pinta() }), r = mando(g, { rotulo: "Correlación con el nivel", min: -0.9, max: 0.9, paso: 0.1, valor: -0.4, formato: (t) => num(t, 1), alMover: () => pinta() });
  casos([b, r], [["Rectas paralelas", [0, 0]], ["El ejemplo", [2, -0.4]], ["Se abren", [3, 0.8]]]);
  const J = 20, z = pareja(normales(2083, J)), w0 = pareja(normales(2084, J)), k = z.reduce((a, x, i) => a + x * w0[i], 0) / (J - 1), w = pareja(w0.map((x, i) => x - k * z[i]));
  const pinta = () => {
    const B = b.valor(), R = r.valor(), W = s.ancho(), H = 262, x0 = 34, X = (x: number) => x0 + 8 + (x / 6) * (W - x0 - 18), Y = (y: number) => 188 - (y / 140) * 176, p = z.map((u, i) => 3 + B * (R * u + Math.sqrt(1 - R * R) * w[i])), negativas = p.filter((q) => q < -1e-9).length, var6 = 100 + 2 * R * 10 * B * 6 + B * B * 36;
    const N = conNotas(W, H, rec(x0, 8, W - x0, 184, C.poblacion) + z.map((u, i) => lin([X(0), Y(50 + 10 * u)], [X(6), Y(50 + 10 * u + 6 * p[i])], p[i] < -1e-9 ? C.muestra : C.claro, 2.5)).join("") + lin([X(0), Y(50)], [X(6), Y(68)], "#fff", 8) + lin([X(0), Y(50)], [X(6), Y(68)], C.estimacion, 5) + [0, 40, 80, 120].map((v) => txt(x0 - 6, Y(v) + 5, v, { a: "end", t: 14 })).join("") + serie(7).map((v) => txt(X(v), 212, v, { a: "middle", t: 14 })).join("") + txt(0, 234, "horas de refuerzo; a la izquierda, la nota", { t: 14 }) + txt(0, 256, "azul: promedio; negras: escuelas que bajan", { t: 14 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = `${negativas === 0 ? "Ninguna escuela baja." : negativas === 1 ? "Una de 20 escuelas baja." : `${negativas} de 20 escuelas bajan.`} La desviación entre escuelas pasa de 10, sin refuerzo, a ${fijo(Math.sqrt(var6), 1)} con 6 horas.`;
  };
  c.dibuja(pinta);
};

/** Diferencia entre dos grupos al azar, en razón de momios. */
export const momiosMediana: Figura = (c) => {
  const s = svg(c.raiz, "Diferencia entre dos grupos al azar"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz), t = mando(g, { rotulo: "Varianza entre grupos", letra: "τ²", min: 0.05, max: 2, paso: 0.05, valor: 0.5, formato: (v) => num(v, 2), alMover: () => pinta() });
  casos([t], [["Grupos parecidos", [0.05]], ["El ejemplo", [0.5]], ["Muy distintos", [2]]]);
  const pinta = () => {
    const sd = Math.sqrt(2 * t.valor()), md = 0.6744898 * sd, W = s.ancho(), H = 236, L = Math.log(20), X = (x: number) => W / 2 + (x / L) * (W / 2 - 4), Y = (x: number) => 186 - 160 * Math.exp((-x * x) / (2 * sd * sd)), xs = serie(241).map((i) => -L + (i / 240) * 2 * L), dentro = [-md, ...xs.filter((x) => Math.abs(x) < md), md];
    const N = conNotas(W, H, rec(0, 8, W, 180, C.poblacion) + `<path d="M${X(-md)} 186${dentro.map((x) => `L${X(x)} ${Y(x)}`).join("")}L${X(md)} 186Z" fill="${C.claro}"/>` + quebrada(xs.map((x) => [X(x), Y(x)] as P2), C.estimacion, 4) + lin([X(0), 14], [X(0), 186], C.muestra, 1, CORTADA) + ([["1/10", -10], ["1/3", -3], ["1", 1], ["3", 3], ["10", 10]] as [string, number][]).map(([r, v]) => txt(X(Math.sign(v) * Math.log(Math.abs(v))), 207, r, { a: "middle", t: 14 })).join("") + txt(0, 230, "razón de momios; celeste: la mitad de los pares", { t: 14 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = `En la mitad de los pares de grupos, los momios de uno son más de ${fijo(Math.exp(md), 2)} veces los del otro.`;
  };
  c.dibuja(pinta);
};

/** Más alumnos o más escuelas. */
export const variableDelGrupo: Figura = (c) => {
  const s = svg(c.raiz, "Error de la diferencia según alumnos por escuela"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz), j = mando(g, { rotulo: "Escuelas de cada tipo", min: 5, max: 60, paso: 5, valor: 20, alMover: () => pinta() }), n = mando(g, { rotulo: "Alumnos por escuela", min: 5, max: 100, paso: 5, valor: 25, alMover: () => pinta() });
  casos([j, n], [["El ejemplo", [20, 25]], ["Más alumnos", [20, 100]], ["Más escuelas", [40, 25]]]);
  const ee = (J: number, k: number) => Math.sqrt((2 / J) * (16 + 100 / k));
  const pinta = () => {
    const J = j.valor(), K = n.valor(), W = s.ancho(), H = 262, x0 = 30, X = (k: number) => x0 + (k / 104) * (W - x0), Y = (e: number) => 190 - (e / 4) * 176, tope = Math.sqrt(32 / J);
    const N = conNotas(W, H, rec(x0, 8, W - x0, 184, C.poblacion) + lin([x0, Y(tope)], [W, Y(tope)], C.muestra, 2, CORTADA) + quebrada(serie(96).map((i) => [X(i + 5), Y(ee(J, i + 5))] as P2), C.estimacion, 4) + circ(X(K), Y(ee(J, K)), 8, C.muestra, BORDE) + [0, 1, 2, 3, 4].map((e) => txt(x0 - 6, Y(e) + 5, e, { a: "end", t: 14 })).join("") + [5, 25, 50, 75, 100].map((k) => txt(X(k), 212, k, { a: "middle", t: 14 })).join("") + txt(0, 234, "alumnos por escuela; a la izquierda, el error", { t: 14 }) + txt(0, 256, "cortada: el error con infinitos alumnos", { t: 14 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = `Con ${num(2 * J * K)} alumnos en ${2 * J} escuelas, el error es ${fijo(ee(J, K), 2)}. Con más alumnos en las mismas escuelas no baja de ${fijo(tope, 2)}.`;
  };
  c.dibuja(pinta);
};

/** Ocho escuelas, sus barras para comparar y el rango de su puesto. */
export const puestosInciertos: Figura = (c) => {
  const s = svg(c.raiz, "Promedio de ocho escuelas y rango de su puesto"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz), e = mando(g, { rotulo: "Error estándar", min: 0.5, max: 6, paso: 0.5, valor: 3, formato: (t) => num(t, 1), alMover: () => pinta() });
  casos([e], [["Muchos alumnos", [0.5]], ["El ejemplo", [3]], ["Pocos alumnos", [6]]]);
  const P = [71, 68, 66, 65, 64, 62, 60, 57], M = 4000, z = normales(2085, 8 * M);
  const pinta = () => {
    const E = e.valor(), W = s.ancho(), H = 286, x0 = 22, x1 = W - 64, X = (v: number) => x0 + ((v - 47) / 34) * (x1 - x0), cuenta = P.map(() => serie(9).map(() => 0));
    for (let k = 0; k < M; k++) { const v = P.map((p, i) => p + E * z[8 * k + i]); v.forEach((a, i) => { cuenta[i][1 + v.filter((o) => o > a).length]++; }); }
    const corte = (q: number[], f: number) => { let a = 0, i = 0; while (a < f * M && i < 8) a += q[++i]; return i; }, rango = cuenta.map((q) => [corte(q, 0.025), corte(q, 0.975)]);
    let pares = 0; P.forEach((a, i) => P.slice(i + 1).forEach((o) => { if (a - o > 1.96 * Math.SQRT2 * E) pares++; }));
    const N = conNotas(W, H, rec(x0, 26, x1 - x0, 212, C.poblacion) + txt(W, 17, "puesto", { a: "end", t: 14 }) + P.map((p, i) => { const y = 40 + i * 26.5, h = 1.386 * E; return txt(0, y + 5, "ABCDEFGH"[i], { t: 14, w: 600 }) + lin([X(p - h), y], [X(p + h), y], C.estimacion, 4) + circ(X(p), y, 6, C.muestra, BORDE) + txt(W, y + 5, rango[i][0] === rango[i][1] ? `${rango[i][0]}` : `${rango[i][0]} a ${rango[i][1]}`, { a: "end", t: 14 }); }).join("") + [50, 60, 70, 80].map((v) => txt(X(v), 257, v, { a: "middle", t: 14 })).join("") + txt(0, 280, "nota promedio de cada escuela", { t: 14 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = `Dos barras que no se tocan se distinguen. ${pares === 0 ? "Ningún par se distingue" : pares === 1 ? "Solo un par de 28 se distingue" : `De 28 pares, ${pares} se distinguen`}. La escuela D puede estar del puesto ${rango[3][0]} al ${rango[3][1]}.`;
  };
  c.dibuja(pinta);
};

import { azar, num, Phi, suma } from "../comun/numeros";
import { C, casos, circ, dice, elige, el, filete, lin, mando, quebrada, rec, svg, txt, type Figura, type P2 } from "./kit";
import { conNotas } from "./notas";

const BORDE = 'stroke="#fff" stroke-width="1.5"', NEGRO = "#15171b", CORTADA = 'stroke-dasharray="6 6"';
const prom = (v: number[]) => suma(v) / v.length, comb = (n: number, k: number) => { let r = 1; for (let i = 1; i <= k; i++) r = (r * (n - k + i)) / i; return r; };
const pval = (p: number) => (p < 0.001 ? "menos de 0.001" : num(p, 3));

/** Tres respuestas y la prueba que corresponde. */
export const quePrueba: Figura = (c) => {
  let r: "num" | "orden" | "sino" = "num", g: "2" | "3" = "2", m: "no" | "si" = "no";
  const NOMBRE = { num: { no: { 2: "Prueba t de Welch", 3: "Análisis de varianza de Welch" }, si: { 2: "Prueba t pareada", 3: "Medidas repetidas" } }, orden: { no: { 2: "Mann-Whitney", 3: "Kruskal-Wallis" }, si: { 2: "Prueba de los signos", 3: "Friedman" } }, sino: { no: { 2: "Comparación de dos porcentajes", 3: "Chi cuadrado" }, si: { 2: "McNemar", 3: "Un modelo multinivel" } } } as const;
  const s = svg(c.raiz, "Grupos de personas y la prueba que corresponde"), nota = dice(c.raiz);
  elige(c.raiz, [["num", "Número"], ["orden", "Orden"], ["sino", "Sí o no"]] as const, r, (v) => { r = v; pinta(); }, "Resultado");
  elige(c.raiz, [["2", "Dos grupos"], ["3", "Tres o más"]] as const, g, (v) => { g = v; pinta(); }, "Grupos");
  elige(c.raiz, [["no", "Personas distintas"], ["si", "Las mismas"]] as const, m, (v) => { m = v; pinta(); }, "Personas");
  const base = [0.12, 0.3, 0.42, 0.58, 0.74], sube = [0, 0.12, 0.2], mueve = [0.04, -0.03, 0.05, -0.02, 0.03];
  const pinta = () => {
    const k = Number(g), W = s.ancho(), H = 226, X = (j: number) => W * ((j + 0.5) / k), Y = (v: number) => 178 - v * 150;
    const v = (i: number, j: number) => { const x = base[i] + sube[j] + mueve[(i + j) % 5]; return r === "num" ? x : r === "orden" ? Math.min(3, Math.floor(x * 4)) / 3 : x > 0.5 ? 0.85 : 0.15; };
    const px = (i: number, j: number) => X(j) + (r === "num" && m === "si" ? 0 : (i - 2) * 17);
    let q = "";
    for (let j = 0; j < k; j++) q += rec(X(j) - 50, 14, 100, 176, C.poblacion, filete) + txt(X(j), 212, m === "si" ? `Vez ${j + 1}` : `Grupo ${"ABC"[j]}`, { a: "middle", t: 14 });
    if (m === "si") for (let j = 1; j < k; j++) for (let i = 0; i < 5; i++) q += lin([px(i, j - 1), Y(v(i, j - 1))], [px(i, j), Y(v(i, j))], C.estimacion, 2);
    for (let j = 0; j < k; j++) for (let i = 0; i < 5; i++) q += r === "sino" && v(i, j) < 0.5 ? circ(px(i, j), Y(v(i, j)), 7, C.poblacion, filete) : circ(px(i, j), Y(v(i, j)), 7, C.muestra, BORDE);
    const N = conNotas(W, H, q, {});
    s.pon(W, N.H, N.s);
    nota.textContent = `${NOMBRE[r][m][g]}.${m === "si" ? " Las líneas unen a la misma persona." : ""}`;
  };
  c.dibuja(pinta);
};

/** La recta pasa por los dos promedios. */
export const pruebasModelo: Figura = (c) => {
  const s = svg(c.raiz, "Dos grupos y la recta que pasa por sus promedios"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const md = mando(g, { rotulo: "Promedio con taller", min: 1, max: 9, paso: 0.5, valor: 7, formato: (v) => num(v, 1), alMover: () => pinta() }), me = mando(g, { rotulo: "Distancia al promedio", min: 0.5, max: 2, paso: 0.5, valor: 1, formato: (v) => num(v, 1), alMover: () => pinta() });
  casos([md, me], [["El ejemplo", [7, 1]], ["Más dispersos", [7, 2]], ["Sin diferencia", [3, 1]]]);
  const pinta = () => {
    const b = md.valor(), e = me.valor(), W = s.ancho(), H = 262, X = (v: number) => W * (0.26 + 0.5 * v), Y = (v: number) => 206 - (v / 11) * 186, t = (b - 3) / (Math.SQRT2 * e);
    const N = conNotas(W, H, rec(28, 14, W - 28, 196, C.poblacion) + [0, 5, 10].map((k) => txt(20, Y(k) + 5, k, { a: "end", t: 14 })).join("") + lin([X(-0.3), Y(3 - 0.3 * (b - 3))], [X(1.3), Y(3 + 1.3 * (b - 3))], C.estimacion, 5) + [[0, 3], [1, b]].map(([x, m]) => lin([X(x) - 26, Y(m)], [X(x) + 26, Y(m)], C.estimacion, 3) + circ(X(x), Y(m - e), 9, C.muestra, BORDE) + circ(X(x), Y(m + e), 9, C.muestra, BORDE)).join("") + txt(X(0), 230, "0", { a: "middle", t: 15, w: 600 }) + txt(X(1), 230, "1", { a: "middle", t: 15, w: 600 }) + txt(X(0), 250, "sin taller", { a: "middle", t: 14 }) + txt(X(1), 250, "con taller", { a: "middle", t: 14 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = Math.abs(b - 3) < 0.01 ? "Los promedios son iguales y la recta es plana: t = 0." : `La pendiente es ${num(b - 3, 1)}, la diferencia de los promedios. La regresión y la prueba dan t = ${num(t, 2)}.`;
  };
  c.dibuja(pinta);
};

const REG = ["Costa", "Sierra", "Selva"], VIA = ["Teléfono", "Oficina", "Internet"], TABLA = [[120, 50, 30], [40, 30, 30], [40, 40, 20]], FILA = [200, 100, 100], COL = [200, 120, 80];
const esperado = (i: number, j: number) => (FILA[i] * COL[j]) / 400, ajustado = (i: number, j: number) => (TABLA[i][j] - esperado(i, j)) / Math.sqrt(esperado(i, j) * (1 - FILA[i] / 400) * (1 - COL[j] / 400));

/** La tabla con lo contado, lo esperado y el residuo de cada casilla. */
export const residuosAjustados: Figura = (c) => {
  let que: "o" | "e" | "r" = "r";
  const s = svg(c.raiz, "Tabla de región y forma de pago"), nota = dice(c.raiz);
  elige(c.raiz, [["o", "Contado"], ["e", "Esperado"], ["r", "Residuo ajustado"]] as const, que, (v) => { que = v; pinta(); }, "Qué se muestra");
  const m = mando(c.raiz, { rotulo: "Personas en la encuesta", min: 100, max: 1200, paso: 100, valor: 400, alMover: () => pinta() });
  const pinta = () => {
    const n = m.valor(), k = n / 400, W = s.ancho(), H = 236, x0 = 58, w = (W - x0) / 3;
    let q = VIA.map((t, j) => txt(x0 + w * (j + 0.5), 16, t, { a: "middle", t: 14, w: 600 })).join(""), pasan = 0;
    for (let i = 0; i < 3; i++) {
      q += txt(0, 26 + 62 * i + 36, REG[i], { t: 14, w: 600 });
      for (let j = 0; j < 3; j++) {
        const r = ajustado(i, j) * Math.sqrt(k), fuera = Math.abs(r) > 2.773, on = que === "r" && fuera; pasan += fuera ? 1 : 0;
        q += rec(x0 + w * j + 1, 26 + 62 * i, w - 3, 58, on ? (r > 0 ? C.estimacion : C.muestra) : C.poblacion, filete) + txt(x0 + w * (j + 0.5), 26 + 62 * i + 35, que === "o" ? num(TABLA[i][j] * k, 0) : que === "e" ? num(esperado(i, j) * k, 0) : num(Math.abs(r) < 0.005 ? 0 : r, 2).replace("-", "−"), { a: "middle", t: 18, w: 600, color: on ? "#fff" : C.tinta });
      }
    }
    if (que === "r") q += rec(0, 220, 13, 13, C.estimacion) + txt(18, 232, "de más", { t: 14 }) + rec(84, 220, 13, 13, C.muestra) + txt(102, 232, "de menos", { t: 14 });
    const N = conNotas(W, H, q, {});
    s.pon(W, N.H, N.s);
    nota.textContent = que === "o" ? "Lo contado no dice qué casilla sobra: la costa tiene el doble de gente." : que === "e" ? "Lo que habría en cada casilla si la región no importara." : pasan ? `${pasan === 1 ? "Una casilla pasa" : `${pasan} casillas pasan`} de 2.77, el corte para nueve casillas.` : "Con tan pocas personas, ninguna casilla pasa de 2.77.";
  };
  c.dibuja(pinta);
};

/** El chi cuadrado crece con la muestra y V no. */
export const vCramer: Figura = (c) => {
  const s = svg(c.raiz, "Chi cuadrado y V de Cramér"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const mn = mando(g, { rotulo: "Personas", min: 100, max: 2000, paso: 100, valor: 400, alMover: () => pinta() }), mf = mando(g, { rotulo: "Diferencia entre los grupos, en puntos", min: 0, max: 60, paso: 5, valor: 20, alMover: () => pinta() });
  casos([mn, mf], [["400 personas", [400, 20]], ["2000 personas", [2000, 20]], ["Más diferencia", [400, 50]]]);
  const pinta = () => {
    const n = mn.valor(), v = mf.valor() / 100, x = n * v * v, W = s.ancho(), H = 250, l = W - 4, a = 50 + mf.valor() / 2;
    const barra = (y: number, t: string, u: number, col: string, fin: string) => txt(0, y, t, { t: 15, w: 600 }) + rec(1, y + 9, l, 28, C.poblacion, filete) + rec(2, y + 10, (l - 2) * Math.min(1, u), 26, col) + txt(0, y + 56, "0", { t: 14 }) + txt(W, y + 56, fin, { a: "end", t: 14 });
    const N = conNotas(W, H, txt(0, 16, `Apoyan ${num(a, 1)} % en un grupo y ${num(100 - a, 1)} % en el otro`, { t: 15 }) + barra(56, `Chi cuadrado: ${num(x, 1)}`, x / 720, C.muestra, "720") + barra(156, `V de Cramér: ${num(v, 2)}`, v, C.estimacion, "1"), {});
    s.pon(W, N.H, N.s);
    nota.textContent = v < 0.01 ? "Sin diferencia, los dos valen cero." : "Cambia solo las personas: se mueve el chi cuadrado, y V se queda donde está.";
  };
  c.dibuja(pinta);
};

/** Con quién hace pareja cada casilla. */
export const gammaOrdinal: Figura = (c) => {
  const T = [[30, 20, 10], [20, 20, 20], [10, 20, 30]], ED = ["Baja", "Media", "Alta"], AP = ["Poco", "Medio", "Mucho"];
  const s = svg(c.raiz, "Tabla de educación y apoyo, con las parejas de una casilla"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const mi = mando(g, { rotulo: "Educación", min: 0, max: 2, paso: 1, valor: 0, formato: (v) => ED[v].toLowerCase(), alMover: () => pinta() }), mj = mando(g, { rotulo: "Apoyo", min: 0, max: 2, paso: 1, valor: 0, formato: (v) => AP[v].toLowerCase(), alMover: () => pinta() });
  const pinta = () => {
    const a = mi.valor(), b = mj.valor(), W = s.ancho(), H = 240, x0 = 54, w = (W - x0) / 3; let mas = 0, menos = 0;
    let q = AP.map((t, j) => txt(x0 + w * (j + 0.5), 16, t, { a: "middle", t: 14, w: 600 })).join("");
    for (let i = 0; i < 3; i++) {
      q += txt(0, 26 + 62 * i + 36, ED[i], { t: 14, w: 600 });
      for (let j = 0; j < 3; j++) {
        const z = (i - a) * (j - b), yo = i === a && j === b; if (z > 0) mas += T[i][j]; if (z < 0) menos += T[i][j];
        q += rec(x0 + w * j + 1, 26 + 62 * i, w - 3, 58, z > 0 ? C.estimacion : z < 0 ? C.muestra : C.poblacion, filete) + (yo ? rec(x0 + w * j + 5, 30 + 62 * i, w - 11, 50, C.poblacion, `stroke="${NEGRO}" stroke-width="5"`) : "") + txt(x0 + w * (j + 0.5), 26 + 62 * i + 35, T[i][j], { a: "middle", t: 18, w: 600, color: z ? "#fff" : C.tinta });
      }
    }
    const N = conNotas(W, H, q + rec(0, 224, 13, 13, C.estimacion) + txt(18, 236, "mismo sentido", { t: 14 }) + rec(132, 224, 13, 13, C.muestra) + txt(150, 236, "al revés", { t: 14 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = `Cada persona de esta casilla va en el mismo sentido que ${mas} y al revés que ${menos}. Con las demás empata.`;
  };
  c.dibuja(pinta);
};

/** Tres porcentajes en orden y la recta que los sigue. */
export const tendenciaProporcion: Figura = (c) => {
  const s = svg(c.raiz, "Porcentaje de apoyo en tres edades, con una recta"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz), E = ["Jóvenes", "Adultos", "Mayores"], V = [30, 39, 45];
  const ms = E.map((t, i) => mando(g, { rotulo: `${t}, de 100`, min: 10, max: 70, paso: 1, valor: V[i], alMover: () => pinta() }));
  casos(ms, [["El ejemplo", V], ["Sube y baja", [25, 48, 27]], ["Sin orden", [39, 30, 45]]]);
  const pinta = () => {
    const v = ms.map((m) => m.valor()), p = prom(v) / 100, k = p * (1 - p), x = suma(v.map((a) => 100 * (a / 100 - p) ** 2)) / k, b = (v[2] - v[0]) / 200, t = (b * b * 200) / k, W = s.ancho(), H = 256, X = (i: number) => 40 + (W - 46) * ((i + 0.5) / 3), Y = (a: number) => 206 - (a / 80) * 186, an = Math.min(70, W / 5);
    const N = conNotas(W, H, [0, 40, 80].map((a) => txt(32, Y(a) + 5, `${a} %`, { a: "end", t: 14 }) + lin([38, Y(a)], [W, Y(a)], C.tinta, a ? 0.7 : 2)).join("") + v.map((a, i) => rec(X(i) - an / 2, Y(a), an, Y(0) - Y(a), C.muestra) + txt(X(i), 228, E[i], { a: "middle", t: 14 }) + txt(X(i), Y(0) - 10, `${a} %`, { a: "middle", t: 15, w: 600, color: "#fff" })).join("") + lin([X(-0.3), Y(100 * (p - 1.3 * b))], [X(2.3), Y(100 * (p + 1.3 * b))], "#fff", 8) + lin([X(-0.3), Y(100 * (p - 1.3 * b))], [X(2.3), Y(100 * (p + 1.3 * b))], C.estimacion, 5) + txt(0, 252, `Común: ${num(x, 1)} (corte 5.99)`, { t: 14 }) + txt(W, 252, `Tendencia: ${num(t, 1)} (3.84)`, { a: "end", t: 14 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = t > 3.84 && x < 5.99 ? "La tendencia pasa su corte y el chi cuadrado común no." : t < 3.84 && x > 5.99 ? "Los grupos son distintos, y una recta no lo ve." : t > 3.84 ? "Las dos pruebas pasan su corte." : "Ninguna de las dos pasa su corte.";
  };
  c.dibuja(pinta);
};

/** Quienes no cambiaron se cancelan. */
export const mcnemar: Figura = (c) => {
  const s = svg(c.raiz, "Respuestas de 400 personas antes y después"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const mb = mando(g, { rotulo: "Pasaron de no a sí", letra: "b", min: 0, max: 100, paso: 2, valor: 64, alMover: () => pinta() }), mc = mando(g, { rotulo: "Pasaron de sí a no", letra: "c", min: 0, max: 100, paso: 2, valor: 36, alMover: () => pinta() });
  casos([mb, mc], [["El ejemplo", [64, 36]], ["Entran y salen igual", [80, 80]], ["Pocos cambios", [12, 4]]]);
  const pinta = () => {
    const b = mb.valor(), k = mc.valor(), W = s.ancho(), H = 236, u = (W - 4) / 260, x = b + k ? (b - k) ** 2 / (b + k) : 0, a = (120 + k) / 4, d = (120 + b) / 4;
    const f = (y: number, t: string, n: number, col: string, r: string) => txt(0, y, t, { t: 15, w: 600 }) + rec(2, y + 10, 120 * u, 40, C.muestra) + txt(2 + 60 * u, y + 35, "120", { a: "middle", t: 15, w: 600, color: "#fff" }) + rec(2 + 120 * u, y + 10, n * u, 40, col, n ? filete : "") + (n > 14 ? txt(2 + (120 + n / 2) * u, y + 35, n, { a: "middle", t: 15, w: 600, color: r }) : "");
    const N = conNotas(W, H, f(16, `Antes: ${num(a, 1)} % dijo sí`, k, C.poblacion, C.tinta) + f(98, `Después: ${num(d, 1)} % dijo sí`, b, C.estimacion, "#fff") + rec(0, 172, 14, 14, C.muestra) + txt(20, 185, "sí las dos veces", { t: 14 }) + rec(0, 194, 14, 14, C.poblacion, filete) + txt(20, 207, "dejaron de decir sí", { t: 14 }) + rec(0, 216, 14, 14, C.estimacion) + txt(20, 229, "empezaron a decir sí", { t: 14 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = b + k === 0 ? "Nadie cambió y no hay nada que probar." : b === k ? `Cambiaron ${b + k} personas y el porcentaje no se movió.` : `La prueba da ${num(x, 2)}${x > 3.84 ? ", más que 3.84" : ", menos que 3.84"}. Las 120 de siempre no cuentan.`;
  };
  c.dibuja(pinta);
};

/** Una moneda por persona. */
export const pruebaSignos: Figura = (c) => {
  const s = svg(c.raiz, "Probabilidad de cada cantidad de mejoras con monedas"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const mn = mando(g, { rotulo: "Personas que cambiaron", min: 4, max: 24, paso: 1, valor: 12, alMover: () => pinta() }), mk = mando(g, { rotulo: "De cada 12, mejoraron", min: 6, max: 12, paso: 1, valor: 10, alMover: () => pinta() });
  casos([mn, mk], [["10 de 12", [12, 10]], ["9 de 12", [12, 9]], ["El doble de gente", [24, 9]]]);
  const pinta = () => {
    const n = mn.valor(), k = Math.max(Math.ceil(n / 2), Math.round((n * mk.valor()) / 12)), P = [...Array(n + 1)].map((_, i) => comb(n, i) / 2 ** n), mx = Math.max(...P), W = s.ancho(), H = 226, w = W / (n + 1), p = Math.min(1, 2 * suma(P.slice(k)));
    const N = conNotas(W, H, P.map((q, i) => { const f = i >= k || i <= n - k; return rec(i * w + 1, 180 - (q / mx) * 160, w - 2, (q / mx) * 160, f ? C.estimacion : C.poblacion, f ? "" : 'stroke="#15171b" stroke-width="1.5"'); }).join("") + lin([0, 180], [W, 180]) + [0, k, n].filter((v, i, z) => z.indexOf(v) === i && (v === k || Math.abs(v - k) * w > 24)).map((v) => txt((v + 0.5) * w, 200, v, { a: v === n ? "end" : v ? "middle" : "start", t: 14, w: v === k ? 700 : 500 })).join("") + txt(0, 222, "personas que mejorarían por azar", { t: 14 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = `Mejoraron ${k} de ${n}. En azul, lo que sería igual de raro o más: p = ${p > 0.999 ? "1" : pval(p)}.`.replace("p = menos", "p es menos");
  };
  c.dibuja(pinta);
};

/** Falsas alarmas de tres pruebas, de 20 mil simulaciones por caso (R, semilla 7). */
export const varianzasDistintas: Figura = (c) => {
  const S = { chico: { t: "60, 30 y 10", f: [[7, 5, 6], [15, 5, 10], [24, 5, 13], [29, 5, 15], [37, 5, 16]] }, igual: { t: "30, 30 y 30", f: [[6, 5, 6], [5, 5, 6], [6, 5, 6], [7, 5, 6], [8, 5, 8]] }, grande: { t: "10, 30 y 60", f: [[8, 5, 6], [2, 5, 3], [1, 5, 2], [1, 5, 2], [0, 5, 2]] } }, D = [5, 10, 15, 20, 30];
  let que: keyof typeof S = "chico";
  const s = svg(c.raiz, "Falsas alarmas de tres pruebas"), nota = dice(c.raiz);
  elige(c.raiz, [["chico", "Varía más el chico"], ["igual", "Mismo tamaño"], ["grande", "Varía más el grande"]] as const, que, (v) => { que = v; pinta(); }, "Tamaño de los grupos");
  const m = mando(c.raiz, { rotulo: "Desviación del tercer grupo", min: 0, max: 4, paso: 1, valor: 3, formato: (v) => String(D[v]), alMover: () => pinta() });
  const pinta = () => {
    const f = S[que].f[m.valor()], W = s.ancho(), H = 252, X = (v: number) => 2 + (v / 40) * (W - 44);
    const N = conNotas(W, H, txt(0, 14, `Personas: ${S[que].t}`, { t: 15 }) + ["Común", "Welch", "Kruskal-Wallis"].map((t, i) => { const y = 44 + i * 60; return txt(0, y, t, { t: 15, w: 600 }) + rec(2, y + 8, X(f[i]) - 2, 24, i === 1 ? C.estimacion : C.muestra) + txt(Math.max(X(f[i]), X(5)) + 7, y + 26, `${f[i]} %`, { t: 15, w: 600 }); }).join("") + [52, 112, 172].map((y) => lin([X(5), y - 4], [X(5), y + 28], C.real, 4)).join("") + txt(X(5) - 3, 232, "5 % prometido", { t: 14 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = f[0] > 9 ? `La versión común da ${f[0]} falsas alarmas de cada 100. La de Welch, 5.` : f[0] < 4 ? "La versión común casi nunca encuentra nada, tampoco lo que sí existe." : "En este caso las tres andan cerca de lo prometido.";
  };
  c.dibuja(pinta);
};

/** Seis valores p contra tres maneras de cortar. */
export const compararGrupos: Figura = (c) => {
  let que: "nada" | "bonf" | "holm" = "holm";
  const s = svg(c.raiz, "Seis valores p y el corte de cada uno"), nota = dice(c.raiz);
  elige(c.raiz, [["nada", "Sin corregir"], ["bonf", "Bonferroni"], ["holm", "Holm"]] as const, que, (v) => { que = v; pinta(); }, "Corrección");
  const m = mando(c.raiz, { rotulo: "Segundo valor p", min: 0.005, max: 0.012, paso: 0.001, valor: 0.009, formato: (v) => num(v, 3), alMover: () => pinta() });
  const pinta = () => {
    const p = [0.004, m.valor(), 0.012, 0.03, 0.2, 0.6], corte = (k: number) => (que === "nada" ? 0.05 : que === "bonf" ? 0.05 / 6 : 0.05 / (6 - k)); let paso = true;
    const si = p.map((v, k) => { const ok = v <= corte(k); if (que === "holm") { paso = paso && ok; return paso; } return ok; }), W = s.ancho(), H = 262, w = (W - 44) / 6, X = (k: number) => 44 + w * (k + 0.5), Y = (v: number) => 212 - (Math.min(v, 0.064) / 0.064) * 184;
    const N = conNotas(W, H, [0, 0.025, 0.05].map((v) => txt(38, Y(v) + 5, num(v, 3), { a: "end", t: 14 }) + lin([44, Y(v)], [W, Y(v)], C.tinta, v ? 0.7 : 2)).join("") + p.map((v, k) => rec(X(k) - w * 0.28, Y(v), w * 0.56, Y(0) - Y(v), si[k] ? C.estimacion : C.poblacion, filete) + (v > 0.064 ? txt(X(k), Y(v) - 8, num(v, 1), { a: "middle", t: 14, w: 600 }) : "") + lin([X(k) - w * 0.48, Y(corte(k))], [X(k) + w * 0.48, Y(corte(k))], C.real, 4) + txt(X(k), 232, k + 1, { a: "middle", t: 14 })).join("") + lin([44, 250], [66, 250], C.real, 4) + txt(72, 255, "corte", { t: 14 }) + rec(126, 243, 13, 13, C.estimacion) + txt(144, 255, "se declara distinta", { t: 14 }), {}), n = si.filter(Boolean).length;
    s.pon(W, N.H, N.s);
    nota.textContent = que === "holm" ? `Holm declara ${n}. Su corte sube con cada una que pasa, y se detiene en la primera que falla.` : que === "bonf" ? `Bonferroni declara ${n}, con el mismo corte para todas.` : `Sin corregir se declaran ${n}, y nadie cuida al conjunto.`;
  };
  c.dibuja(pinta);
};

/** Un valor enorme no mueve los puestos. */
export const kruskal: Figura = (c) => {
  const s = svg(c.raiz, "Días de nueve trámites y sus puestos"), nota = dice(c.raiz), m = mando(c.raiz, { rotulo: "El trámite más largo, en días", min: 11, max: 60, paso: 1, valor: 30, alMover: () => pinta() });
  casos([m], [["12 días", [12]], ["30 días", [30]], ["60 días", [60]]]);
  const pinta = () => {
    const G = [[2, 3, 5], [4, 7, 8], [9, 10, m.valor()]], R = [[1, 2, 4], [3, 5, 6], [7, 8, 9]], W = s.ancho(), H = 252, X = (v: number) => 34 + (v / 60) * (W - 50), Z = (r: number) => 34 + ((r - 0.5) / 9) * (W - 40), todos = G.flat(), M = prom(todos), F = suma(G.map((g) => 3 * (prom(g) - M) ** 2)) / 2 / (suma(G.map((g) => suma(g.map((v) => (v - prom(g)) ** 2)))) / 6);
    const f = (y: number, x: (v: number) => number, D: number[][], col: string) => D.map((g, i) => txt(0, y + i * 30 + 5, "ABC"[i], { t: 15, w: 600 }) + lin([28, y + i * 30], [W, y + i * 30], C.tinta, 0.7) + g.map((v) => circ(x(v), y + i * 30, 7, C.muestra, BORDE)).join("") + lin([x(prom(g)), y + i * 30 - 13], [x(prom(g)), y + i * 30 + 13], col, 5)).join("");
    const N = conNotas(W, H, txt(0, 14, "Días, y su promedio", { t: 15, w: 600 }) + f(38, X, G, C.estimacion) + txt(0, 142, "Puestos del 1 al 9, y su promedio", { t: 15, w: 600 }) + f(168, Z, R, C.estimacion), {});
    s.pon(W, N.H, N.s);
    nota.textContent = `Con los puestos la prueba no se mueve: 6.5, sobre un corte de 6. Con los días, F vale ${num(F, 1)}, y su corte es 5.1.`;
  };
  c.dibuja(pinta);
};

/** Diez órdenes y la suma de puestos de cada proyecto. */
export const friedman: Figura = (c) => {
  const s = svg(c.raiz, "Suma de puestos de tres proyectos"), nota = dice(c.raiz), T = ["Parque", "Pista", "Posta"], r = azar(12), O = [[1, 2, 3], [1, 3, 2], [2, 1, 3], [2, 3, 1], [3, 1, 2], [3, 2, 1]], otros = [...Array(10)].map(() => O[Math.floor(r() * 6)]);
  const m = mando(c.raiz, { rotulo: "Vecinos con el mismo orden", min: 0, max: 10, paso: 1, valor: 5, alMover: () => pinta() });
  casos([m], [["Cada uno a su gusto", [0]], ["La mitad", [5]], ["Todos igual", [10]]]);
  const pinta = () => {
    const k = m.valor(), D = otros.map((o, i) => (i < k ? O[0] : o)), S = T.map((_, j) => suma(D.map((o) => o[j]))), Q = 0.1 * suma(S.map((v) => v * v)) - 120, W = s.ancho(), H = 238, X = (v: number) => 62 + (v / 30) * (W - 96);
    const N = conNotas(W, H, T.map((t, j) => { const y = 30 + j * 58; return txt(0, y + 23, t, { t: 15, w: 600 }) + rec(62, y, X(S[j]) - 62, 34, C.muestra) + txt(74, y + 23, S[j], { t: 15, w: 600, color: "#fff" }); }).join("") + lin([X(20), 20], [X(20), 190], C.estimacion, 3, CORTADA) + txt(X(20), 210, "20, sin preferencias", { a: "middle", t: 14 }) + txt(0, 14, "Suma de puestos: menos es mejor", { t: 14 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = `El acuerdo es W = ${num(Q / 20, 2)}. La prueba da ${num(Q, 1)}, ${Q > 5.99 ? "más" : "menos"} que su corte de 5.99.`;
  };
  c.dibuja(pinta);
};

/** Cuatro alumnos en tres momentos, antes y después de quitar lo propio de cada uno. */
export const medidasRepetidas: Figura = (c) => {
  const T = [[4, 6, 8], [6, 7, 11], [2, 5, 8], [8, 10, 9]], N4 = ["Ana", "Beto", "Carla", "Dante"], TR = ["", 'stroke-dasharray="9 5"', 'stroke-dasharray="3 5"', 'stroke-dasharray="14 4 3 4"']; let que: "todo" | "sin" = "todo";
  const s = svg(c.raiz, "Notas de cuatro alumnos en tres momentos"), nota = dice(c.raiz);
  elige(c.raiz, [["todo", "Como están"], ["sin", "Sin lo propio de cada uno"]] as const, que, (v) => { que = v; pinta(); }, "Notas");
  const pinta = () => {
    const D = T.map((f) => (que === "todo" ? f : f.map((v) => v - prom(f) + 7))), W = s.ancho(), H = 276, X = (j: number) => 30 + (W - 76) * (0.06 + 0.44 * j), Y = (v: number) => 214 - (v / 12) * 196;
    const N = conNotas(W, H, rec(28, 14, W - 28, 204, C.poblacion) + [0, 5, 10].map((k) => txt(22, Y(k) + 5, k, { a: "end", t: 14 })).join("") + D.map((f, i) => quebrada(f.map((v, j): P2 => [X(j), Y(v)]), NEGRO, 2.5, TR[i]) + f.map((v, j) => circ(X(j), Y(v), 5, C.muestra, BORDE)).join("")).join("") + quebrada([5, 7, 9].map((v, j): P2 => [X(j), Y(v)]), C.estimacion, 6) + ["Marzo", "Julio", "Noviembre"].map((t, j) => txt(X(j), 238, t, { a: "middle", t: 14 })).join("") + N4.map((t, i) => lin([(i * W) / 4, 260], [(i * W) / 4 + 22, 260], NEGRO, 2.5, TR[i]) + txt((i * W) / 4 + 27, 265, t, { t: 14 })).join(""), {});
    s.pon(W, N.H, N.s);
    nota.textContent = que === "todo" ? "Cada alumno va a su altura, y esa distancia tapa el cambio: F = 3.6." : "Con todos a la misma altura, el cambio se ve claro: F = 9.6.";
  };
  c.dibuja(pinta);
};

/** Dos escaleras y el lugar donde más se separan. */
export const kolmogorov: Figura = (c) => {
  const s = svg(c.raiz, "Porcentaje acumulado de duración de dos encuestadores"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const md = mando(g, { rotulo: "Desviación de Ana", min: 5, max: 25, paso: 1, valor: 20, formato: (v) => `${v} min`, alMover: () => pinta() }), mm = mando(g, { rotulo: "Promedio de Ana", min: 20, max: 40, paso: 1, valor: 30, formato: (v) => `${v} min`, alMover: () => pinta() });
  casos([md, mm], [["Más dispersa", [20, 30]], ["Más lenta", [10, 36]], ["Iguales", [10, 30]]]);
  const pinta = () => {
    const a = (x: number) => Phi((x - mm.valor()) / md.valor()), b = (x: number) => Phi((x - 30) / 10); let x = 0, d = 0;
    for (let i = 0; i <= 600; i++) { const v = Math.abs(a(i / 10) - b(i / 10)); if (v > d) { d = v; x = i / 10; } }
    const W = s.ancho(), H = 266, X = (v: number) => 48 + (v / 60) * (W - 58), Y = (p: number) => 204 - p * 184, pts = [...Array(61)].map((_, i) => i);
    const N = conNotas(W, H, rec(48, 14, W - 48, 194, C.poblacion) + [0, 0.5, 1].map((p) => txt(42, Y(p) + 5, `${100 * p} %`, { a: "end", t: 14 })).join("") + (d > 0.005 ? rec(X(x) - 9, Math.min(Y(a(x)), Y(b(x))), 18, Math.abs(Y(a(x)) - Y(b(x))), C.escena) : "") + quebrada(pts.map((v): P2 => [X(v), Y(b(v))]), NEGRO, 4) + quebrada(pts.map((v): P2 => [X(v), Y(a(v))]), C.estimacion, 4) + (d > 0.005 ? lin([X(x), Y(a(x))], [X(x), Y(b(x))], C.real, 4) : "") + [0, 20, 40, 60].map((v) => txt(X(v), 228, v, { a: v === 60 ? "end" : "middle", t: 14 })).join("") + txt(W, 254, "minutos", { a: "end", t: 14 }) + lin([0, 249], [22, 249], C.estimacion, 4) + txt(28, 254, "Ana", { t: 15 }) + lin([76, 249], [98, 249], NEGRO, 4) + txt(104, 254, "Beto", { t: 15 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = d < 0.005 ? "Las dos escaleras son la misma." : `Lo que más se separan son ${num(100 * d, 0)} puntos, en el minuto ${num(x, 0)}. Con 200 entrevistas cada uno, el corte es 13.6.`;
  };
  c.dibuja(pinta);
};

/** Más casos: la inclinación se nota más y daña menos. */
export const probarNormalidad: Figura = (c) => {
  const s = svg(c.raiz, "Cuánto se nota la inclinación y cuánto daña"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz), NS = [10, 20, 50, 100, 200, 500, 1000];
  const mn = mando(g, { rotulo: "Casos", letra: "n", min: 0, max: 6, paso: 1, valor: 2, formato: (v) => String(NS[v]), alMover: () => pinta() }), ma = mando(g, { rotulo: "Asimetría de los datos", min: 0.1, max: 1, paso: 0.1, valor: 0.5, formato: (v) => num(v, 1), alMover: () => pinta() });
  casos([mn, ma], [["20 casos", [1, 0.5]], ["200 casos", [4, 0.5]], ["1000 casos", [6, 0.5]]]);
  const pinta = () => {
    const n = NS[mn.valor()], k = ma.valor(), z = k / Math.sqrt(6 / n), q = k / Math.sqrt(n), W = s.ancho(), H = 226, l = W - 4, U = (v: number) => 2 + (Math.min(v, 8) / 8) * (l - 2);
    const N = conNotas(W, H, txt(0, 16, `Lo que se nota: ${num(z, 1)} errores estándar`, { t: 15, w: 600 }) + rec(1, 26, l, 36, C.poblacion, filete) + rec(2, 27, U(z) - 2, 34, C.muestra) + lin([U(1.96), 20], [U(1.96), 70], C.real, 4) + txt(U(1.96), 86, "aquí la prueba avisa", { t: 14 }) + txt(0, 130, `Lo que daña: asimetría del promedio, ${num(q, 2)}`, { t: 15, w: 600 }) + rec(1, 140, l, 36, C.poblacion, filete) + rec(2, 141, (l - 2) * Math.min(1, q / 0.35), 34, C.estimacion) + txt(0, 196, "0, una campana", { t: 14 }) + txt(W, 196, "0.35", { a: "end", t: 14 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = z > 1.96 ? (q < 0.05 ? "La prueba avisa, y el promedio ya es casi una campana." : "La prueba avisa, y todavía hay algo de inclinación en el promedio.") : "La prueba no avisa, aunque aquí el daño es mayor que con más casos.";
  };
  c.dibuja(pinta);
};

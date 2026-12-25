import { num, suma, tCuantil } from "../comun/numeros";
import { C, casos, circ, dice, elige, el, filete, lin, mando, quebrada, real, rec, svg, txt, type Figura, type P2 } from "./kit";
import { conNotas } from "./notas";

const BORDE = 'stroke="#fff" stroke-width="1.5"', NEGRO = "#15171b", CORTADA = 'stroke-dasharray="6 6"';
const prom = (v: number[]) => suma(v) / v.length, serie = (n: number) => [...Array(n)].map((_, i) => i);

const RESTO = [[1, -1, 0], [-1, 0, 1], [0, 1, -1], [0, 0, 0]];
/** Doce días de prueba: con la oficina apartada y sin apartarla. */
export const bloques: Figura = (c) => {
  let ve: "si" | "no" = "si";
  const s = svg(c.raiz, "Minutos por trámite de tres formularios en cuatro oficinas"), nota = dice(c.raiz);
  elige(c.raiz, [["si", "Con oficinas"], ["no", "Sin oficinas"]] as const, ve, (v) => { ve = v; pinta(); }, "Análisis");
  const g = el("div", "mandos", "", c.raiz), m = mando(g, { rotulo: "Distancia entre oficinas", min: 0, max: 5, paso: 1, valor: 4, formato: (v) => `${v} min`, alMover: () => pinta() });
  const pinta = () => {
    const d = m.valor(), W = s.ancho(), H = 256, X = (i: number) => 40 + (W - 48) * ((i + 0.5) / 3), Y = (v: number) => 212 - (v / 24) * 200, y = RESTO.map((f, j) => f.map((r, i) => 12 + d * (j - 1.5) + 2 * (i - 1) + r));
    const sb = 3 * suma([-1.5, -0.5, 0.5, 1.5].map((q) => (d * q) ** 2)), F = ve === "si" ? 16 : 16 / ((6 + sb) / 9);
    const N = conNotas(W, H, rec(32, 8, W - 32, 208, C.poblacion) + [0, 10, 20].map((v) => txt(26, Y(v) + 5, v, { a: "end", t: 14 })).join("") + (ve === "si" ? y.map((f) => quebrada(f.map((v, i) => [X(i), Y(v)] as P2), C.claro, 4)).join("") : "") + [10, 12, 14].map((v, i) => lin([X(i) - 30, Y(v)], [X(i) + 30, Y(v)], C.estimacion, 5)).join("") + y.map((f) => f.map((v, i) => circ(X(i), Y(v), 7, C.muestra, BORDE)).join("")).join("") + serie(3).map((i) => txt(X(i), 234, `Formulario ${"ABC"[i]}`, { a: "middle", t: 14 })).join("") + txt(40, 252, "minutos por trámite; en azul, el promedio", { t: 14 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = `F = ${num(F, 1)}. ${F > 5.14 ? "Los formularios se distinguen" : "Los formularios no se distinguen"}${ve === "si" ? ": lo que separa a las oficinas no entra en el error." : d ? ": la distancia entre oficinas se cuenta como error." : ": las oficinas son iguales y no estorban."}`;
  };
  c.dibuja(pinta);
};

/** Qué casillas entran en cada promedio. */
export const cuadradoLatino: Figura = (c) => {
  let v: "A" | "B" | "C" = "A", como: "cuadrado" | "igual" = "cuadrado";
  const s = svg(c.raiz, "Cuadrado de tres oficinas por tres semanas"), nota = dice(c.raiz);
  elige(c.raiz, [["cuadrado", "Cuadrado latino"], ["igual", "Mismo orden en todas"]] as const, como, (x) => { como = x; pinta(); }, "Reparto");
  elige(c.raiz, [["A", "A"], ["B", "B"], ["C", "C"]] as const, v, (x) => { v = x; pinta(); }, "Forma de atender");
  const pinta = () => {
    const W = s.ancho(), H = 232, x0 = 78, w = (W - x0) / 3, L = (i: number, j: number) => (como === "cuadrado" ? (i + j) % 3 : j), val = (i: number, j: number) => 20 + 4 * (i - 1) + 2 * (j - 1) + 3 * (L(i, j) - 1), k = "ABC".indexOf(v);
    let q = "", mios: number[] = [];
    for (let i = 0; i < 3; i++) {
      q += txt(0, 32 + 66 * i + 38, `Oficina ${i + 1}`, { t: 14 });
      for (let j = 0; j < 3; j++) {
        const mia = L(i, j) === k; if (mia) mios.push(val(i, j));
        q += rec(x0 + w * j + 2, 32 + 66 * i, w - 4, 62, mia ? C.muestra : C.poblacion, filete) + txt(x0 + w * (j + 0.5), 32 + 66 * i + 38, `${"ABC"[L(i, j)]} ${val(i, j)}`, { a: "middle", t: 18, w: 600, color: mia ? "#fff" : NEGRO });
      }
    }
    q += serie(3).map((j) => txt(x0 + w * (j + 0.5), 18, `Semana ${j + 1}`, { a: "middle", t: 14 })).join("");
    const N = conNotas(W, H, q, {});
    s.pon(W, N.H, N.s);
    nota.textContent = como === "cuadrado" ? `${v} pasa una vez por cada oficina y cada semana. Su promedio es ${num(prom(mios), 0)} minutos.` : `${v} solo se probó en la semana ${k + 1}. Su promedio, ${num(prom(mios), 0)}, mezcla la forma de atender y la semana.`;
  };
  c.dibuja(pinta);
};

const CARTAS = serie(8).map((i) => [i & 1 ? 1 : -1, i & 2 ? 1 : -1, i & 4 ? 1 : -1] as const), NOMBRES = ["Firma", "Sobre a mano", "Recordatorio"];
const responde = (a: number, b: number, d: number, ac: number) => 30 + 2 * a + b + 5 * d + (ac / 2) * a * d;
/** Las mismas ocho cartas, partidas de tres maneras. */
export const dosNiveles: Figura = (c) => {
  let k: 0 | 1 | 2 = 0;
  const s = svg(c.raiz, "Ocho cartas partidas en dos mitades"), nota = dice(c.raiz);
  elige(c.raiz, [[0, "Firma"], [1, "Sobre"], [2, "Recordatorio"]] as const, k, (v) => { k = v; pinta(); }, "Cambio que se mide");
  const pinta = () => {
    const W = s.ancho(), H = 262, X = (l: number, i: number) => 36 + (W - 40) * ((l > 0 ? 0.5 : 0) + (i + 0.5) / 8), Y = (v: number) => 176 - ((v - 20) / 22) * 160;
    let q = rec(30, 8, W - 30, 176, C.poblacion) + [20, 30, 40].map((v) => txt(24, Y(v) + 5, v, { a: "end", t: 14 })).join(""); const P: number[] = [];
    for (const l of [-1, 1]) {
      const mias = CARTAS.filter((x) => x[k] === l), ys = mias.map(([a, b, d]) => responde(a, b, d, 2)), p = prom(ys); P.push(p);
      q += lin([X(l, 0) - 14, Y(p)], [X(l, 3) + 14, Y(p)], C.estimacion, 5) + ys.map((v, i) => circ(X(l, i), Y(v), 8, C.muestra, BORDE) + [0, 1, 2].map((f) => rec(X(l, i) - 7, 192 + 14 * f, 14, 12, mias[i][f] > 0 ? C.muestra : C.poblacion, 'stroke="#15171b" stroke-width="1.5"')).join("")).join("") + txt((X(l, 0) + X(l, 3)) / 2, 252, `${l > 0 ? "con" : "sin"}: ${num(p, 0)} %`, { a: "middle", t: 15, w: 600 });
    }
    const N = conNotas(W, H, q + lin([(X(-1, 3) + X(1, 0)) / 2, 8], [(X(-1, 3) + X(1, 0)) / 2, 238], C.tinta, 2, CORTADA), {});
    s.pon(W, N.H, N.s);
    nota.textContent = `${NOMBRES[k]}: ${num(P[1], 0)} − ${num(P[0], 0)} = ${num(P[1] - P[0], 0)} puntos. Cada carta tiene tres casillas: firma, sobre a mano y recordatorio, en negro si los lleva.`;
  };
  c.dibuja(pinta);
};

/** Cuatro casillas y los caminos de a un cambio. */
export const unoALaVez: Figura = (c) => {
  const s = svg(c.raiz, "Duración de un rodamiento con dos cambios"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz), m = mando(g, { rotulo: "Duración con los dos cambios", min: 16, max: 106, paso: 5, valor: 106, alMover: () => pinta() });
  casos([m], [["El caso real", [106]], ["Solo se suman", [26]], ["Se estorban", [16]]]);
  const pinta = () => {
    const j = m.valor(), v = [["Ninguno", 18], ["Calor", 21], ["Anillo", 23], ["Los dos", j]] as const, W = s.ancho(), H = 224, w = (W - 8) / 4, Y = (x: number) => 186 - (x / 110) * 160;
    const N = conNotas(W, H, rec(0, 8, W, 180, C.poblacion) + v.map(([r, x], i) => rec(4 + w * (i + 0.18), Y(x), w * 0.64, 187 - Y(x), i === 3 ? C.estimacion : C.muestra) + txt(4 + w * (i + 0.5), Y(x) - 7, x, { a: "middle", t: 16, w: 600 }) + txt(4 + w * (i + 0.5), 206, r, { a: "middle", t: 14 })).join("") + (Math.abs(j - 26) > 5 ? real([4 + w * 3.05, Y(26)], [4 + w * 3.95, Y(26)]) : ""), {});
    s.pon(W, N.H, N.s);
    nota.textContent = Math.abs(j - 26) < 0.5 ? "Salen 26, justo la suma. De a uno se habría llegado a lo mismo." : `La suma de los dos efectos predice 26${Math.abs(j - 26) > 5 ? ", en rojo," : ""} y salen ${j}. ${j > 26 ? "De a uno, cada cambio parecía casi inútil." : "Cada cambio ayuda solo y juntos se estorban."}`;
  };
  c.dibuja(pinta);
};

/** Ocho cartas o la mitad, y lo que sale para el sobre a mano. */
export const fraccion: Figura = (c) => {
  let que: "todas" | "mitad" = "mitad";
  const s = svg(c.raiz, "Efectos estimados con las ocho cartas o con la mitad"), nota = dice(c.raiz);
  elige(c.raiz, [["todas", "Las ocho"], ["mitad", "La mitad"]] as const, que, (v) => { que = v; pinta(); }, "Cartas que se prueban");
  const g = el("div", "mandos", "", c.raiz), m = mando(g, { rotulo: "Interacción de firma y recordatorio", min: -4, max: 6, paso: 1, valor: 2, formato: (v) => `${v} puntos`, alMover: () => pinta() });
  casos([m], [["El ejemplo", [2]], ["Sin interacción", [0]], ["Engaño grande", [6]], ["Lo esconde", [-2]]]);
  const pinta = () => {
    const ac = m.valor(), usa = CARTAS.filter(([a, b, d]) => que === "todas" || a * b * d === 1), ef = (k: number) => { const f = (l: number) => prom(usa.filter((x) => x[k] === l).map(([a, b, d]) => responde(a, b, d, ac))); return f(1) - f(-1); }, R = [4, 2, 10];
    const W = s.ancho(), H = 262, w = W / 8, X = (v: number) => 8 + ((v + 4) / 16) * (W - 16);
    let q = CARTAS.map((x, i) => { const v = usa.includes(x); return rec(w * i + 3, 4, w - 6, 48, v ? C.poblacion : C.claro, v ? filete : 'stroke="#15171b" stroke-width="1.5" stroke-dasharray="4 4"') + [0, 1, 2].map((f) => v ? rec(w * (i + 0.5) - 7, 9 + 13 * f, 14, 11, x[f] > 0 ? C.muestra : C.poblacion, 'stroke="#15171b" stroke-width="1.5"') : "").join(""); }).join("");
    NOMBRES.forEach((r, k) => { const y = 74 + 58 * k, e = ef(k); q += txt(0, y + 4, r, { t: 14, w: 600 }) + txt(W, y + 4, `sale ${num(e, 0)}, es ${R[k]}`, { a: "end", t: 14 }) + rec(0, y + 12, W, 28, C.poblacion) + rec(Math.min(X(0), X(e)), y + 16, Math.abs(X(e) - X(0)), 20, C.estimacion) + lin([X(0), y + 12], [X(0), y + 40], C.tinta, 2) + lin([X(R[k]), y + 9], [X(R[k]), y + 43], C.real, 4); });
    const N = conNotas(W, H, q + txt(0, 252, "en azul, lo que sale; en rojo, lo real", { t: 14 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = que === "todas" ? "Con las ocho cartas, cada efecto sale separado de la interacción." : ac === 0 ? "Sin interacción, la mitad de las cartas da lo mismo que las ocho." : `Con la mitad, el sobre a mano sale con la interacción sumada: 2 ${ac < 0 ? "−" : "+"} ${Math.abs(ac)} = ${2 + ac}.`;
  };
  c.dibuja(pinta);
};

/** Tres montos y la curva que pasa por ellos. */
export const mejorPunto: Figura = (c) => {
  const s = svg(c.raiz, "Respuesta según el monto del incentivo"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m2 = mando(g, { rotulo: "Responden con S/ 20", min: 42, max: 60, paso: 1, valor: 54, formato: (v) => `${v} %`, alMover: () => pinta() }), m3 = mando(g, { rotulo: "Responden con S/ 30", min: 42, max: 64, paso: 1, valor: 56, formato: (v) => `${v} %`, alMover: () => pinta() });
  casos([m2, m3], [["El ejemplo", [54, 56]], ["Baja al final", [56, 48]], ["Sigue subiendo", [50, 58]]]);
  const pinta = () => {
    const y2 = m2.valor(), y3 = m3.valor(), b1 = (y3 - 40) / 2, b2 = (40 + y3) / 2 - y2, f = (x: number) => y2 + b1 * x + b2 * x * x, W = s.ancho(), H = 260, X = (soles: number) => 40 + ((soles - 5) / 30) * (W - 48), Y = (v: number) => 212 - ((v - 35) / 33) * 196, cima = -b1 / (2 * b2), hay = b2 < -0.01 && Math.abs(cima) <= 1;
    const curva = serie(41).map((i) => [X(10 + i / 2), Y(f(i / 20 - 1))] as P2);
    const N = conNotas(W, H, rec(32, 8, W - 32, 210, C.poblacion) + [40, 50, 60].map((v) => txt(26, Y(v) + 5, v, { a: "end", t: 14 })).join("") + quebrada(curva, C.estimacion, 5) + (hay ? lin([X(20 + 10 * cima), Y(f(cima))], [X(20 + 10 * cima), 217], C.estimacion, 3, CORTADA) + circ(X(20 + 10 * cima), Y(f(cima)), 9, C.poblacion, `stroke="${C.estimacion}" stroke-width="4"`) : "") + [[10, 40], [20, y2], [30, y3]].map(([x, v]) => circ(X(x), Y(v), 8, C.muestra, BORDE) + txt(X(x), 236, `S/ ${x}`, { a: "middle", t: 14 })).join("") + txt(40, 256, "porcentaje que responde", { t: 14 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = hay ? `La curva llega a lo más alto en S/ ${num(20 + 10 * cima, 1)}, con ${num(f(cima), 1)} %. Con S/ 20 responde ${y2} %.` : b2 >= -0.01 ? "La curva no tiene cima entre estos montos: lo mejor está en un extremo." : "La cima cae fuera de lo probado. Hay que probar montos mayores.";
  };
  c.dibuja(pinta);
};

/** Tres preguntas a los mismos cuatro promedios. */
export const contrastes: Figura = (c) => {
  const G = ["Sin aviso", "Carta", "Mensaje", "Llamada"], M = [50, 55, 57, 60], P = { a: [-1, 1 / 3, 1 / 3, 1 / 3], b: [0, -0.5, -0.5, 1], c: [0, -1, 1, 0] } as const, S = { a: ["−1", "⅓", "⅓", "⅓"], b: ["0", "−½", "−½", "1"], c: ["0", "−1", "1", "0"] } as const;
  let q: "a" | "b" | "c" = "a";
  const s = svg(c.raiz, "Cuatro promedios y los pesos de una comparación"), nota = dice(c.raiz);
  elige(c.raiz, [["a", "¿Avisar sirve?"], ["b", "¿Llamar o escribir?"], ["c", "¿Mensaje o carta?"]] as const, q, (v) => { q = v; pinta(); }, "Pregunta");
  const g = el("div", "mandos", "", c.raiz), m = mando(g, { rotulo: "Personas por grupo", letra: "n", min: 10, max: 200, paso: 5, valor: 25, alMover: () => pinta() });
  const pinta = () => {
    const w = P[q], n = m.valor(), L = suma(w.map((v, i) => v * M[i])), ee = 10 * Math.sqrt(suma(w.map((v) => v * v)) / n), W = s.ancho(), H = 256, k = W / 4, Y = (v: number) => 172 - ((v - 44) / 20) * 150, t = tCuantil(0.975, 4 * n - 4), lado = (z: number) => suma(w.map((v, i) => (v * z > 0 ? Math.abs(v) * M[i] : 0)));
    const N = conNotas(W, H, rec(0, 8, W, 166, C.poblacion) + G.map((r, i) => circ(k * (i + 0.5), Y(M[i]), 12, w[i] ? (w[i] > 0 ? C.estimacion : C.muestra) : C.poblacion, w[i] ? BORDE : filete) + txt(k * (i + 0.5), Y(M[i]) - 19, M[i], { a: "middle", t: 15, w: 600 }) + txt(k * (i + 0.5), 194, r, { a: "middle", t: 14 }) + txt(k * (i + 0.5), 224, S[q][i], { a: "middle", t: 19, w: 700 })).join("") + txt(0, 250, "azul suma, negro resta; abajo, el peso", { t: 14 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = `${num(lado(1), 1)} − ${num(lado(-1), 1)} = ${num(L, 1)}, con un intervalo de ${num(L - t * ee, 1)} a ${num(L + t * ee, 1)}. ${L > t * ee ? "Se distingue de cero." : "No se distingue de cero."}`;
  };
  c.dibuja(pinta);
};

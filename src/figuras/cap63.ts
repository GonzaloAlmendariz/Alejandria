import { num, suma } from "../comun/numeros";
import { C, casos, circ, dice, elige, el, filete, lin, mando, pol, quebrada, rec, svg, txt, type Figura, type P2 } from "./kit";
import { conNotas } from "./notas";

const CORTADA = 'stroke-dasharray="7 6"', BORDE = 'stroke="#fff" stroke-width="1.5"';
const theil = (x: number[]) => { const T = suma(x); return suma(x.map((v) => (v > 0 ? (v / T) * Math.log((x.length * v) / T) : 0))); };
const acumula = (p: number[]) => p.reduce<number[]>((a, v) => [...a, a[a.length - 1] + v], [0]);
const gini = (p: number[]) => { const a = acumula(p), T = a[a.length - 1]; return 1 - suma(p.map((_, i) => a[i] + a[i + 1])) / p.length / T; };
/** Menos con su signo tipográfico. */
const sg = (v: number, d = 0) => (Math.round(v * 10 ** d) < 0 ? `−${num(-v, d)}` : num(Math.abs(v), d));

/** Diez deciles y los grupos que entran en cada cociente. */
export const cocientesIngreso: Figura = (c) => {
  let que = "palma";
  const s = svg(c.raiz, "Parte del ingreso de cada decil"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  elige(c.raiz, [["palma", "Palma"], ["quintil", "S80/S20"]] as const, que, (v) => { que = v; pinta(); }, "Cociente");
  const mr = mando(g, { rotulo: "Decil más rico", min: 24, max: 45, paso: 1, valor: 31, formato: (v) => `${v} %`, alMover: () => pinta() }), mp = mando(g, { rotulo: "Cuatro más pobres", min: 4, max: 14, paso: 1, valor: 14, formato: (v) => `${v} %`, alMover: () => pinta() });
  casos([mr, mp], [["El ejemplo", [31, 14]], ["Más parejo", [24, 14]], ["Muy desigual", [45, 6]]]);
  const pinta = () => {
    const r = mr.valor(), p = mp.valor(), m = 100 - r - p, D = [...[2, 3, 4, 5].map((v) => (v * p) / 14), ...[7, 8, 10, 13, 17].map((v) => (v * m) / 55), r], pal = que === "palma", ab = pal ? 4 : 2, ar = pal ? 9 : 8;
    const W = s.ancho(), H = 262, a = W / 10, Y = (v: number) => H - 52 - (v / 52) * (H - 92), x = suma(D.slice(ar)), y = suma(D.slice(0, ab));
    const N = conNotas(W, H, txt(0, 14, "Parte del ingreso, en %", { t: 14 }) + D.map((v, i) => { const usa = i < ab || i >= ar; return rec(i * a + 3, Y(v), a - 6, Y(0) - Y(v), usa ? C.estimacion : C.poblacion, filete) + txt((i + 0.5) * a, Y(v) - 6, num(v, 0), { a: "middle", t: 14, w: usa ? 600 : 400 }) + txt((i + 0.5) * a, H - 34, i + 1, { a: "middle", t: 14 }); }).join("") + lin([0, Y(0)], [W, Y(0)]) + txt(0, H - 10, "más pobres", { t: 14 }) + txt(W, H - 10, "más ricos", { a: "end", t: 14 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = `${num(x, 0)} % dividido entre ${num(y, 0)} % da ${num(x / y, 1)}. Los deciles 5 a 9 tienen ${num(m, 0)} %${pal ? " y no entran en la cuenta" : ""}.`;
  };
  c.dibuja(pinta);
};

/** Cuatro casas en dos zonas: lo que hay entre ellas y lo que hay dentro. */
export const theilEntre: Figura = (c) => {
  const s = svg(c.raiz, "Ingreso de cuatro casas en dos zonas y partes del índice de Theil"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const md = mando(g, { rotulo: "Distancia entre zonas", min: 0, max: 6, paso: 0.5, valor: 4, alMover: () => pinta() }), mc = mando(g, { rotulo: "Distancia dentro de cada zona", min: 0, max: 3.5, paso: 0.5, valor: 2, alMover: () => pinta() });
  casos([md, mc], [["El ejemplo", [4, 2]], ["Zonas iguales", [0, 3.5]], ["Todo entre zonas", [4, 0]]]);
  const pinta = () => {
    const d = md.valor() / 2, w = mc.valor() / 2, X = [5 - d - w, 5 - d + w, 5 + d - w, 5 + d + w], T = theil(X), E = theil([5 - d, 5 - d, 5 + d, 5 + d]), I = T - E, W = s.ancho(), H = 314, a = (W - 20) / 4, Y = (v: number) => 186 - v * 15.5, pos = (i: number) => i * a + (i > 1 ? 20 : 0), tope = 0.3, L = (v: number) => (v / tope) * W;
    const N = conNotas(W, H, X.map((v, i) => rec(pos(i) + 8, Y(v), a - 16, Y(0) - Y(v), C.poblacion, filete) + txt(pos(i) + a / 2, Y(0) + 18, num(v, 2), { a: "middle", t: 15, w: 600 })).join("") + lin([0, Y(0)], [W, Y(0)]) + [5 - d, 5 + d].map((m, k) => lin([pos(2 * k), Y(m)], [pos(2 * k) + 2 * a, Y(m)], C.real, 3, CORTADA) + txt(pos(2 * k) + a, Y(0) + 36, k ? "ciudad" : "campo", { a: "middle", t: 14 })).join("")
      + txt(0, 250, `Theil: ${num(T, 3)}`, { t: 15, w: 600 }) + rec(0, 260, L(E), 26, C.real) + rec(L(E), 260, L(I), 26, C.estimacion) + rec(0, 260, W, 26, "none", filete) + rec(0, 294, 14, 14, C.real) + txt(20, 306, `entre ${num(E, 3)}`, { t: 14 }) + rec(W / 2, 294, 14, 14, C.estimacion) + txt(W / 2 + 20, 306, `dentro ${num(Math.max(0, I), 3)}`, { t: 14 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = T < 1e-9 ? "Las cuatro casas ganan igual: no hay nada que repartir entre las dos partes." : `Entre las zonas está el ${num((100 * E) / T, 0)} % de la desigualdad. ${E < 1e-9 ? "Con promedios iguales, todo queda dentro." : I < 1e-9 ? "Dentro de cada zona todas ganan lo mismo." : "La línea roja es el promedio de cada zona."}`;
  };
  c.dibuja(pinta);
};

/** El ingreso igual para todos que valdría lo mismo, según cuánto importan los pobres. */
export const atkinson: Figura = (c) => {
  const X = [2, 4, 6, 8], ede = (e: number) => (Math.abs(e - 1) < 1e-9 ? Math.exp(suma(X.map(Math.log)) / 4) : (suma(X.map((v) => v ** (1 - e))) / 4) ** (1 / (1 - e)));
  const s = svg(c.raiz, "Cuatro ingresos, su promedio y el ingreso equivalente"), nota = dice(c.raiz);
  const m = mando(c.raiz, { rotulo: "Cuánto importan los más pobres", letra: "ε", min: 0, max: 5, paso: 0.25, valor: 1, formato: (v) => num(v, 2), alMover: () => pinta() });
  casos([m], [["Nada", [0]], ["Moderado", [1]], ["Alto", [2]], ["Muy alto", [5]]]);
  const pinta = () => {
    const e = m.valor(), q = ede(e), W = s.ancho(), H = 256, x1 = W - 96, a = x1 / 4, Y = (v: number) => H - 26 - v * 25, cerca = Y(q) - Y(5) < 20;
    const N = conNotas(W, H, X.map((v, i) => rec(i * a + 8, Y(v), a - 16, Y(0) - Y(v), C.poblacion, filete) + txt((i + 0.5) * a, Y(0) + 18, v, { a: "middle", t: 15, w: 600 })).join("") + rec(0, Y(5), x1, Y(q) - Y(5), C.real, 'fill-opacity="0.35"') + lin([0, Y(0)], [x1, Y(0)]) + lin([0, Y(5)], [x1, Y(5)], C.tinta, 3, CORTADA) + lin([0, Y(q)], [x1, Y(q)], C.estimacion, 4)
      + txt(x1 + 6, Y(5) + (cerca ? -4 : 5), "promedio 5", { t: 14 }) + txt(x1 + 6, Y(q) + (cerca ? 16 : 5), `igual ${num(q, 2)}`, { t: 14, w: 600 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = e === 0 ? "Si solo importa el total, la desigualdad no cuesta nada: el índice es 0." : `Que todos ganen ${num(q, 2)} valdría tanto como el reparto de hoy. Se pierde el ${num(100 * (1 - q / 5), 0)} %, la franja roja.`;
  };
  c.dibuja(pinta);
};

/** Cuánto creció cada quintil y cuánto creció el promedio. */
export const incidenciaCrecimiento: Figura = (c) => {
  const A = [200, 400, 650, 1000, 2250], K = { pobres: [15, 12, 8, 3, 100 * (2290 / 2250 - 1)], ricos: [1, 2, 3, 5, 9], todos: [5, 5, 5, 5, 5] };
  let que: keyof typeof K = "pobres", como = "por";
  const s = svg(c.raiz, "Crecimiento del ingreso por quintil"), nota = dice(c.raiz);
  elige(c.raiz, [["pobres", "Más abajo"], ["ricos", "Más arriba"], ["todos", "Parejo"]] as const, que, (v) => { que = v; pinta(); }, "Crecimiento");
  elige(c.raiz, [["por", "En porcentaje"], ["sol", "En soles"]] as const, como, (v) => { como = v; pinta(); }, "Medida");
  const pinta = () => {
    const G = K[que], S = A.map((v, i) => (v * G[i]) / 100), por = como === "por", V = por ? G : S, m = por ? (100 * suma(S)) / suma(A) : suma(S) / 5, W = s.ancho(), H = 260, tope = por ? 16 : 210, x1 = W - 74, a = x1 / 5, Y = (v: number) => H - 48 - (v / tope) * (H - 88);
    const N = conNotas(W, H, txt(0, 14, por ? "Creció, en %" : "Creció, en soles por persona", { t: 14 }) + V.map((v, i) => rec(i * a + 5, Y(v), a - 10, Y(0) - Y(v), C.estimacion, filete) + txt((i + 0.5) * a, (Y(v) - 22 < Y(m) && Y(v) > Y(m) ? Y(m) : Y(v)) - 7, num(v, por && v % 1 ? 1 : 0), { a: "middle", t: 15, w: 600 }) + txt((i + 0.5) * a, H - 30, i + 1, { a: "middle", t: 14 })).join("") + lin([0, Y(0)], [x1, Y(0)]) + lin([0, Y(m)], [x1 + 4, Y(m)], C.real, 3, CORTADA) + txt(x1 + 8, Y(m) - 2, "promedio", { t: 14 }) + txt(x1 + 8, Y(m) + 15, num(m, 1), { t: 14, w: 600 }) + txt(0, H - 6, "quintil más pobre", { t: 14 }) + txt(x1, H - 6, "más rico", { a: "end", t: 14 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = que === "todos" ? (por ? "Todos crecen lo mismo en porcentaje, y la desigualdad queda igual." : "El mismo 5 % son 10 soles para el más pobre y 113 para el más rico.") : que === "pobres" ? (por ? "La línea roja está cerca del quintil rico: en el promedio pesan más sus soles." : "En soles el más pobre no es quien más ganó, aunque creció 15 %.") : por ? "El promedio creció bastante y a los más pobres les llegó 1 %." : "De cada 100 soles nuevos, casi 70 fueron al quintil más rico.";
  };
  c.dibuja(pinta);
};

/** Diez personas, una línea de pobreza y dos maneras de reducirla. */
export const crecimientoReparto: Figura = (c) => {
  const A = [1, 2, 3, 4, 5, 6, 8, 10, 13, 18], z = 5.5;
  const s = svg(c.raiz, "Ingreso de diez personas y línea de pobreza"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const mk = mando(g, { rotulo: "Crecimiento", min: -20, max: 60, paso: 5, valor: 0, formato: (v) => `${v < 0 ? "−" : ""}${Math.abs(v)} %`, alMover: () => pinta() }), mr = mando(g, { rotulo: "Impuesto que se reparte igual", min: 0, max: 50, paso: 5, valor: 0, formato: (v) => `${v} %`, alMover: () => pinta() });
  casos([mk, mr], [["Antes", [0, 0]], ["Solo crecer", [20, 0]], ["Solo repartir", [0, 20]], ["Las dos cosas", [20, 20]]]);
  const calcula = (k: number, r: number) => A.map((v) => (1 + k / 100) * ((1 - r / 100) * v + (r / 100) * 7)), H0 = (x: number[]) => 10 * x.filter((v) => v < z).length;
  const pinta = () => {
    const k = mk.valor(), r = mr.valor(), X = calcula(k, r), h = H0(X), W = s.ancho(), H = 262, a = W / 10, Y = (v: number) => H - 30 - (v / 30) * (H - 60), cr = (H0(calcula(k, 0)) - 50 + h - H0(calcula(0, r))) / 2, re = h - 50 - cr;
    const N = conNotas(W, H, X.map((v, i) => { const p = v < z; return rec(i * a + 3, Y(v), a - 6, Y(0) - Y(v), p ? C.muestra : C.poblacion, filete) + rec(i * a + 3, Y(A[i]) - 1.5, a - 6, 3, C.real) + txt((i + 0.5) * a, H - 12, num(v, v < 9.95 ? 1 : 0), { a: "middle", t: 14, w: p ? 600 : 400 }); }).join("") + lin([0, Y(0)], [W, Y(0)]) + lin([0, Y(z)], [W, Y(z)], C.estimacion, 3, CORTADA) + txt(0, 16, `Pobreza: ${h} %`, { t: 17, w: 600 }) + txt(0, 36, "en negro, bajo la línea azul", { t: 14 }) + txt(0, 54, "en rojo, el ingreso de antes", { t: 14 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = k === 0 && r === 0 ? "Cinco de diez están bajo la línea. Haz crecer el ingreso o repártelo mejor." : h === 50 ? "La pobreza sigue en 50 %, aunque los ingresos cambiaron." : `Cambió ${sg(h - 50)} puntos: ${sg(cr, cr % 1 ? 1 : 0)} por crecimiento y ${sg(re, re % 1 ? 1 : 0)} por reparto.`;
  };
  c.dibuja(pinta);
};

/** El ingreso y tres gastos, acumulados de pobre a rico. */
export const curvaConcentracion: Figura = (c) => {
  const I = [5, 9, 14, 22, 50], P = { bono: [35, 28, 20, 12, 5], pension: [8, 13, 18, 24, 37], gasolina: [2, 5, 10, 20, 63] };
  let que: keyof typeof P = "pension";
  const s = svg(c.raiz, "Curva de concentración de un gasto y curva de Lorenz del ingreso"), nota = dice(c.raiz);
  elige(c.raiz, [["bono", "Bono focalizado"], ["pension", "Pensión para todos"], ["gasolina", "Subsidio a la gasolina"]] as const, que, (v) => { que = v; pinta(); }, "Gasto");
  const pinta = () => {
    const W = Math.min(s.ancho(), 460), H = 330, x0 = 40, L = W - x0 - 10, h = H - 74, X = (i: number) => x0 + (i / 5) * L, Y = (v: number) => 24 + h - (v / 100) * h, cur = (p: number[]) => acumula(p).map((v, i): P2 => [X(i), Y(v)]), g = P[que], k = gini(g);
    const N = conNotas(W, H, txt(0, 14, "% acumulado del dinero", { t: 14 }) + rec(x0, 24, L, h, C.poblacion) + pol([...cur(g), ...cur(I).reverse()], C.escena, 'fill-opacity="0.45"') + [0, 50, 100].map((v) => txt(x0 - 7, Y(v) + 5, v, { a: "end", t: 14 })).join("") + [1, 2, 3, 4, 5].map((q) => txt(X(q - 0.5), H - 32, q, { a: "middle", t: 14 })).join("") + txt(x0, H - 10, "quintil más pobre", { t: 14 }) + txt(W - 10, H - 10, "más rico", { a: "end", t: 14 })
      + lin([X(0), Y(0)], [X(5), Y(100)], "#15171b", 2, CORTADA) + quebrada(cur(I), C.muestra, 4) + quebrada(cur(g), C.estimacion, 4) + cur(g).slice(1, 5).map(([x, y]) => circ(x, y, 5, C.estimacion, BORDE)).join("")
      + (que === "bono" ? lin([W - 118, Y(20)], [W - 98, Y(20)], C.muestra, 4) + txt(W - 92, Y(20) + 5, "ingreso", { t: 14, color: "#15171b" }) + lin([W - 118, Y(10)], [W - 98, Y(10)], C.estimacion, 4) + txt(W - 92, Y(10) + 5, "gasto", { t: 14, color: "#15171b" }) : lin([x0 + 10, Y(92)], [x0 + 30, Y(92)], C.muestra, 4) + txt(x0 + 36, Y(92) + 5, "ingreso", { t: 14, color: "#15171b" }) + lin([x0 + 10, Y(82)], [x0 + 30, Y(82)], C.estimacion, 4) + txt(x0 + 36, Y(82) + 5, "gasto", { t: 14, color: "#15171b" })), {});
    s.pon(W, N.H, N.s);
    nota.textContent = que === "bono" ? `Pasa por encima de la diagonal: da más soles a los pobres. Su coeficiente es ${sg(k, 2)}.` : que === "pension" ? `Está entre la diagonal y el ingreso: da más soles a los ricos y aun así acerca a los pobres. Coeficiente ${num(k, 2)}, menor que ${num(gini(I), 2)}.` : `Está por debajo del ingreso: aumenta la desigualdad. Coeficiente ${num(k, 2)}, mayor que ${num(gini(I), 2)}.`;
  };
  c.dibuja(pinta);
};

/** De qué grupo a qué grupo pasaron trescientas familias. */
export const matrizTransicion: Figura = (c) => {
  const M = [[62, 28, 10], [27, 46, 27], [11, 26, 63]], G = ["Bajo", "Medio", "Alto"], K: Record<string, (i: number, j: number) => boolean> = { igual: (i, j) => i === j, sube: (i, j) => j > i, baja: (i, j) => j < i };
  let que = "igual";
  const s = svg(c.raiz, "Matriz de transición entre tres grupos de ingreso"), nota = dice(c.raiz);
  elige(c.raiz, [["igual", "Siguen igual"], ["sube", "Subieron"], ["baja", "Bajaron"]] as const, que, (v) => { que = v; pinta(); }, "Familias que");
  const m = mando(c.raiz, { rotulo: "Error al declarar el ingreso", min: 0, max: 100, paso: 10, valor: 0, formato: (v) => `${v} %`, alMover: () => pinta() });
  const pinta = () => {
    const e = m.valor() / 100, V = M.map((f) => f.map((v) => (1 - e) * v + (e * 100) / 3)), W = Math.min(s.ancho(), 480), H = 262, x0 = 62, a = (W - x0) / 3, h = 60, y0 = 50, n = suma(V.flatMap((f, i) => f.filter((_, j) => K[que](i, j))));
    const N = conNotas(W, H, txt(x0 + 1.5 * a, 16, "Grupo en 2024", { a: "middle", t: 14 }) + G.map((t, j) => txt(x0 + (j + 0.5) * a, 40, t, { a: "middle", t: 15, w: 600 }) + txt(0, y0 + j * h + 35, t, { t: 15, w: 600 })).join("") + V.map((f, i) => f.map((v, j) => { const u = K[que](i, j); return rec(x0 + j * a + 3, y0 + i * h + 3, a - 6, h - 6, u ? C.estimacion : C.poblacion, filete) + txt(x0 + (j + 0.5) * a, y0 + i * h + 36, num(v, 0), { a: "middle", t: 18, w: 600, color: u ? "#fff" : "#15171b" }); }).join("")).join("") + txt(0, H - 10, "Cada fila: 100 familias según su grupo en 2019", { t: 14 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = `${que === "igual" ? "Siguen en su grupo" : que === "sube" ? "Subieron de grupo" : "Bajaron de grupo"} ${num(n / 3, 0)} de cada 100. ${e === 0 ? "Son las casillas en azul." : e === 1 ? "Con puro error, la tabla no dice nada: 33 en cada casilla." : "Con familias mal medidas aparece movimiento que no hubo."}`;
  };
  c.dibuja(pinta);
};

/** El Gini de la encuesta y el que saldría con el grupo que falta. */
export const ricosEncuesta: Figura = (c) => {
  const s = svg(c.raiz, "Gini de la encuesta y Gini corregido"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const ms = mando(g, { rotulo: "Parte del ingreso que tienen", min: 1, max: 30, paso: 1, valor: 15, formato: (v) => `${v} %`, alMover: () => pinta() }), mp = mando(g, { rotulo: "Personas que faltan", min: 0.5, max: 5, paso: 0.5, valor: 1, formato: (v) => `${num(v, 1)} %`, alMover: () => pinta() }), mg = mando(g, { rotulo: "Gini de la encuesta", min: 0.25, max: 0.6, paso: 0.01, valor: 0.4, formato: (v) => num(v, 2), alMover: () => pinta() });
  casos([ms, mp, mg], [["El ejemplo", [15, 1, 0.4]], ["Faltan pocos soles", [3, 1, 0.4]], ["Mucho arriba", [28, 1, 0.45]]]);
  const pinta = () => {
    const S = Math.max(ms.valor(), mp.valor()) / 100, p = mp.valor() / 100, G = mg.valor(), a = (1 - p) * (1 - S) * G, b = S - p, W = s.ancho(), H = 214, X = (v: number) => (v / 0.8) * W, H1 = 40;
    const N = conNotas(W, H, txt(0, 18, `En la encuesta: ${num(G, 2)}`, { t: 15, w: 600 }) + rec(0, 28, X(G), H1, C.muestra) + txt(0, 98, `Con los que faltan: ${num(a + b, 2)}`, { t: 15, w: 600 }) + rec(0, 108, X(a), H1, C.estimacion) + rec(X(a), 108, X(b), H1, C.real) + lin([X(G), 104], [X(G), 152], C.tinta, 3, CORTADA) + lin([0, 160], [W, 160]) + [0, 0.2, 0.4, 0.6].map((v) => txt(X(v), 178, num(v, 1), { a: v ? "middle" : "start", t: 14 })).join("") + rec(0, 194, 14, 14, C.estimacion) + txt(20, 206, "los que contestaron", { t: 14 }) + rec(W / 2 + 14, 194, 14, 14, C.real) + txt(W / 2 + 34, 206, "los que faltan", { t: 14 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = `Falta el ${num(100 * p, 1)} % de la gente, con el ${num(100 * S, 0)} % del ingreso. El Gini ${Math.abs(a + b - G) < 0.005 ? "casi no cambia" : a + b > G ? `sube ${num(a + b - G, 2)}` : `baja ${num(G - a - b, 2)}`}.`;
  };
  c.dibuja(pinta);
};

/** Tres formas de dividir el ingreso de un hogar. */
export const tamanoHogar: Figura = (c) => {
  const s = svg(c.raiz, "Ingreso de un hogar dividido de tres maneras"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const mi = mando(g, { rotulo: "Ingreso del hogar", min: 1000, max: 6000, paso: 100, valor: 3000, formato: (v) => `${num(v, 0)} soles`, alMover: () => pinta() }), ma = mando(g, { rotulo: "Adultos", min: 1, max: 5, paso: 1, valor: 2, alMover: () => pinta() }), mn = mando(g, { rotulo: "Niños", min: 0, max: 5, paso: 1, valor: 2, alMover: () => pinta() });
  casos([mi, ma, mn], [["Familia", [3000, 2, 2]], ["Pareja sola", [3000, 2, 0]], ["Una persona", [1200, 1, 0]]]);
  const pinta = () => {
    const y = mi.valor(), a = ma.valor(), n = mn.valor(), D: [string, number][] = [["Por persona", a + n], ["OCDE modificada", 1 + 0.5 * (a - 1) + 0.3 * n], ["Raíz del tamaño", Math.sqrt(a + n)]], W = s.ancho(), H = 226, tope = Math.max(2400, y / D[2][1], y / D[1][1]), X = (v: number) => (v / tope) * (W - 66), sol = 1200;
    const N = conNotas(W, H, D.map(([t, d], i) => { const Y = 18 + i * 62, v = y / d; return txt(0, Y, `${t}: entre ${num(d, 2)}`, { t: 15 }) + rec(0, Y + 8, X(v), 26, C.estimacion, filete) + txt((X(v) < X(sol) + 4 && X(v) + 50 > X(sol) ? X(sol) : X(v)) + 8, Y + 27, num(v, 0), { t: 16, w: 600, halo: C.escena }) + lin([X(sol), Y + 5], [X(sol), Y + 37], C.real, 4); }).join("") + txt(0, 216, "Línea roja: persona sola con 1200 soles", { t: 14 }), {});
    s.pon(W, N.H, N.s);
    const mej = D.map(([, d]) => y / d > sol + 0.5), q = mej.filter(Boolean).length;
    nota.textContent = a + n === 1 ? "Con una sola persona las tres maneras dan lo mismo." : q === 3 ? "Vive mejor que quien gana 1200 y está solo, se divida como se divida." : q === 0 ? "No pasa a quien gana 1200 y está solo, se divida como se divida." : "Si vive mejor o peor que una persona sola con 1200 depende de cómo se divida.";
  };
  c.dibuja(pinta);
};

/** Las cuotas de cuatro empresas, dibujadas como cuadrados. */
export const concentracionMercado: Figura = (c) => {
  let une = "no";
  const s = svg(c.raiz, "Cuotas de cuatro empresas y sus cuadrados"), nota = dice(c.raiz);
  elige(c.raiz, [["no", "Separadas"], ["si", "Se unen C y D"]] as const, une, (v) => { une = v; pinta(); }, "Empresas");
  const m = mando(c.raiz, { rotulo: "Cuota de la empresa A", min: 25, max: 91, paso: 3, valor: 40, formato: (v) => `${v} %`, alMover: () => pinta() });
  casos([m], [["Iguales", [25]], ["El ejemplo", [40]], ["Casi todo", [91]]]);
  const pinta = () => {
    const A = m.valor(), r = 100 - A, B = A === 25 ? [25, 25, 25] : [25, 20, 15].map((v) => (v * r) / 60), Q = une === "si" ? [A, B[0], B[1] + B[2]] : [A, ...B], n = ["A", "B", une === "si" ? "C y D" : "C", "D"], h = suma(Q.map((v) => v * v)), W = Math.min(s.ancho(), 420), L = Math.min(W, 300), k = L / 100, y0 = 26;
    let p = 0;
    const N = conNotas(W, L + 76, txt(0, 14, "Cada lado mide la cuota", { t: 14 }) + rec(0, y0, L, L, C.poblacion, filete) + Q.map((v, i) => { const q = p * k, l = v * k; p += v; return rec(q, y0 + q, l, l, i ? C.muestra : C.estimacion, BORDE) + (l > 24 ? txt(q + l / 2, y0 + q + l / 2 + 5, l > 62 ? `${n[i]}: ${num(v, 0)} %` : n[i].length > 1 && l < 50 ? "C+D" : n[i], { a: "middle", t: 14, w: 600, color: "#fff" }) : ""); }).join("") + txt(0, L + 52, `Índice: ${num(h, 0)} de 10 000`, { t: 17, w: 600 }) + txt(0, L + 72, "Es la parte del cuadrado que está pintada", { t: 14 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = `Equivale a ${num(10000 / h, 1)} empresas iguales. ${une === "si" ? `Al unirse C y D el índice sube ${num(2 * B[1] * B[2], 0)}.` : A >= 60 ? "Casi todo el índice lo pone la empresa A." : "Con más empresas, o más parecidas, se pinta menos."}`;
  };
  c.dibuja(pinta);
};

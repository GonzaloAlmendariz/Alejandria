import { fijo, num } from "../comun/numeros";
import { C, casos, circ, cuenta, dice, el, filete, lin, mando, rec, svg, txt, type Figura } from "./kit";
import { conNotas } from "./notas";

const TINTA = `stroke="${C.tinta}" stroke-width="1.5"`;
type Lienzo = ReturnType<typeof svg>;
const pon = (s: Lienzo, W: number, H: number, d: string, o: Parameters<typeof conNotas>[3] = {}) => { const N = conNotas(W, H, d, o); s.pon(N.W, N.H, N.s); };
const rotulo = (W: number, y: number, t: string, z: string) => txt(0, y - 8, t, { w: 600 }) + txt(W, y - 8, z, { a: "end", w: 600 });
/** Barra de 0 a `max` con su rótulo y su cifra arriba. */
const barra = (W: number, y: number, v: number, max: number, t: string, z: string, color: string) => rotulo(W, y, t, z) + rec(0, y, W, 22, C.poblacion, filete) + rec(0, y, W * Math.min(1, Math.max(0, v / max)), 22, color);
const leyenda = (X: number, y: number, z: string, t: string) => rec(X, y - 11, 14, 14, z, TINTA) + txt(X + 20, y, t, { t: 14 });

/** Probabilidad de que salgan exactamente x malas en n. */
const bin = (n: number, x: number, p: number) => { let v = (1 - p) ** (n - x) * p ** x; for (let i = 1; i <= x; i++) v = (v * (n - x + i)) / i; return v; };
const acepta = (n: number, k: number, p: number) => Array.from({ length: k + 1 }, (_, x) => bin(n, x, p)).reduce((a, b) => a + b, 0);
/** Marco con porcentajes a la izquierda y la calidad del lote abajo, de 0 a 25 %. */
const marco = (W: number, y0: number, H: number, x0: number) => rec(x0, y0, W - x0 - 10, H, C.poblacion, filete) + [0, 50, 100].map((v) => txt(x0 - 6, y0 + H * (1 - v / 100) + 5, v, { a: "end", t: 13 })).join("");

/** La curva de un plan: qué lotes pasan según su calidad. */
export const planAceptacion: Figura = (c) => {
  let n = 30, k = 1, p = 5;
  const s = svg(c.raiz, "Probabilidad de aceptar un lote según su parte con defecto"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Se revisan", min: 5, max: 120, paso: 1, valor: n, alMover: (v) => { n = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Se toleran", min: 0, max: 5, paso: 1, valor: k, alMover: (v) => { k = v; pinta(); } });
  const m3 = mando(g, { rotulo: "Defectos en el lote", min: 0, max: 25, paso: 1, valor: p, formato: (v) => `${v} %`, alMover: (v) => { p = v; pinta(); } });
  casos([m1, m2, m3], [["El ejemplo", [30, 1, 5]], ["Sin tolerar ninguno", [30, 0, 5]], ["Revisar más", [80, 2, 5]]]);
  const pinta = () => {
    const W = s.ancho(), H = 180, y0 = 28, x0 = 34, X = (v: number) => x0 + (v / 25) * (W - x0 - 10), Y = (v: number) => y0 + H * (1 - v), P = acepta(n, k, p / 100);
    pon(s, W, y0 + H + 104, txt(0, 14, "De cada 100 lotes, los que pasan", { w: 600 }) + marco(W, y0, H, x0) + `<polyline points="${Array.from({ length: 101 }, (_, i) => `${X(i / 4)},${Y(acepta(n, k, i / 400))}`).join(" ")}" fill="none" stroke="${C.estimacion}" stroke-width="4"/>` + lin([X(p), Y(0)], [X(p), Y(P)], C.tinta, 2, 'stroke-dasharray="6 4"') + circ(X(p), Y(P), 7, C.estimacion, TINTA) + [0, 5, 10, 15, 20, 25].map((v) => txt(X(v), y0 + H + 18, `${v} %`, { a: v === 25 ? "end" : "middle", t: 13 })).join("") + txt(W, y0 + H + 38, "defectos en el lote", { a: "end", t: 13 }) + barra(W, y0 + H + 74, P, 1, "Se acepta", `${fijo(100 * P, 1)} %`, C.estimacion));
    cuenta(c.raiz, `= ${Array.from({ length: k + 1 }, (_, x) => fijo(bin(n, x, p / 100), 4)).join(" + ")} = <b>${fijo(P, 3)}</b>`);
    nota.textContent = `Se esperan ${fijo((n * p) / 100, 1)} defectos en la muestra. ${P > 0.9 ? "Estos lotes pasan casi siempre." : P < 0.1 ? "Estos lotes casi nunca pasan." : "Que pasen depende sobre todo del azar."}`;
  };
  c.dibuja(pinta);
};

/** Dos lotes, uno bueno y uno malo, y los dos errores del mismo plan. */
export const riesgosPlan: Figura = (c) => {
  let n = 10, k = 0;
  const s = svg(c.raiz, "Riesgo de rechazar un lote bueno y de aceptar uno malo"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Se revisan", min: 5, max: 150, paso: 1, valor: n, alMover: (v) => { n = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Se toleran", min: 0, max: 5, paso: 1, valor: k, alMover: (v) => { k = v; pinta(); } });
  casos([m1, m2], [["Diez y ninguna", [10, 0]], ["Treinta y ninguna", [30, 0]], ["Ochenta y dos", [80, 2]]]);
  const pinta = () => {
    const W = s.ancho(), a = 1 - acepta(n, k, 0.01), b = acepta(n, k, 0.1), X = (v: number) => v * W;
    pon(s, W, 176, barra(W, 26, a, 1, "Rechaza un lote con 1 %", `${fijo(100 * a, 1)} %`, C.claro) + lin([X(0.05), 22], [X(0.05), 52], C.tinta, 3) + barra(W, 96, b, 1, "Acepta un lote con 10 %", `${fijo(100 * b, 1)} %`, C.claro) + lin([X(0.1), 92], [X(0.1), 122], C.tinta, 3) + txt(0, 146, "Rayas: 5 % para quien vende", { t: 13 }) + txt(0, 164, "y 10 % para quien compra.", { t: 13 }));
    cuenta(c.raiz, `= 1 - (${Array.from({ length: k + 1 }, (_, x) => fijo(bin(n, x, 0.01), 4)).join(" + ")}) = <b>${fijo(a, 3)}</b>`);
    nota.textContent = a <= 0.05 && b <= 0.1 ? "El plan cuida a los dos." : a > 0.05 && b > 0.1 ? "El plan falla a los dos: hace falta revisar más." : a > 0.05 ? "Cuida a quien compra y castiga a quien vende." : "Cuida a quien vende. A quien compra le llegan demasiados lotes malos.";
  };
  c.dibuja(pinta);
};

/** Tres oficinas con la misma calidad y el mismo porcentaje revisado. */
export const muestraPorcentaje: Figura = (c) => {
  let f = 10, p = 2;
  const s = svg(c.raiz, "Probabilidad de hallar un error en tres oficinas de distinto tamaño"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Se revisa", min: 2, max: 40, paso: 2, valor: f, formato: (v) => `${v} %`, alMover: (v) => { f = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Tienen error", min: 1, max: 10, paso: 1, valor: p, formato: (v) => `${v} %`, alMover: (v) => { p = v; pinta(); } });
  casos([m1, m2], [["El ejemplo", [10, 2]], ["Revisar el 20 %", [20, 2]], ["Más errores", [10, 5]]]);
  const pinta = () => {
    const W = s.ancho(), N = [50, 200, 1000], q = N.map((v) => Math.max(1, Math.round((v * f) / 100))), P = q.map((v) => 1 - (1 - p / 100) ** v);
    pon(s, W, 178, txt(0, 14, "Se halla al menos un error", { w: 600 }) + N.map((v, i) => barra(W, 48 + i * 52, P[i], 1, `${q[i]} de ${num(v)}`, `${fijo(100 * P[i], 0)} %`, C.estimacion)).join(""));
    cuenta(c.raiz, `= 1 - (1 - ${fijo(p / 100, 2)})<sup>${q[0]}</sup> = <b>${fijo(P[0], 3)}</b>`);
    nota.textContent = `Las tres tienen la misma calidad. En la chica se halla algo ${fijo(100 * P[0], 0)} de cada 100 veces y en la grande, ${fijo(100 * P[2], 0)}.`;
  };
  c.dibuja(pinta);
};

/** Lo que se decide en la primera muestra y lo que pide una segunda. */
export const dobleMuestra: Figura = (c) => {
  let p = 5, n2 = 20;
  const s = svg(c.raiz, "Resultado de la primera muestra y unidades revisadas en promedio"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Defectos en el lote", min: 0, max: 30, paso: 1, valor: p, formato: (v) => `${v} %`, alMover: (v) => { p = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Segunda muestra", min: 10, max: 60, paso: 5, valor: n2, alMover: (v) => { n2 = v; pinta(); } });
  casos([m1, m2], [["El ejemplo", [5, 20]], ["Lote muy bueno", [1, 20]], ["Lote muy malo", [25, 20]]]);
  const pinta = () => {
    const W = s.ancho(), q = p / 100, a = bin(20, 0, q), d = bin(20, 1, q), r = Math.max(0, 1 - a - d), E = 20 + n2 * d;
    pon(s, W, 210, txt(0, 14, "Después de revisar 20", { w: 600 }) + rec(0, 26, W, 40, C.poblacion, filete) + rec(0, 26, a * W, 40, C.claro) + rec(a * W, 26, d * W, 40, C.estimacion) + rec((a + d) * W, 26, r * W, 40, C.muestra) + leyenda(0, 92, C.claro, `acepta, ${fijo(100 * a, 0)} %`) + leyenda(W / 2, 92, C.estimacion, `duda, ${fijo(100 * d, 0)} %`) + leyenda(0, 114, C.muestra, `rechaza, ${fijo(100 * r, 0)} %`) + barra(W, 156, E, 20 + n2, "Se revisan en promedio", fijo(E, 1), C.estimacion) + txt(W, 196, `máximo ${20 + n2}`, { a: "end", t: 13 }));
    cuenta(c.raiz, `= 20 + ${n2} × ${fijo(d, 4)} = <b>${fijo(E, 1)}</b>`);
    nota.textContent = d < 0.1 ? "Casi siempre se decide con la primera muestra." : `La segunda muestra hace falta ${fijo(100 * d, 0)} de cada 100 veces.`;
  };
  c.dibuja(pinta);
};

/** Dos rectas y el punto donde va la revisión. */
export const muestraSecuencial: Figura = (c) => {
  let n = 20, x = 0;
  const s = svg(c.raiz, "Zonas de aceptar, seguir y rechazar según lo revisado"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Revisados", min: 1, max: 100, paso: 1, valor: n, alMover: (v) => { n = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Con error", min: 0, max: 7, paso: 1, valor: x, alMover: (v) => { x = v; pinta(); } });
  casos([m1, m2], [["Veinte sin error", [20, 0]], ["Veintisiete sin error", [27, 0]], ["Dos en los primeros cinco", [5, 2]]]);
  const pinta = () => {
    const W = s.ancho(), H = 200, y0 = 28, x0 = 24, k = Math.min(x, n), X = (v: number) => x0 + (v / 100) * (W - x0 - 10), Y = (v: number) => y0 + H * (1 - v / 8), S = 0.05025, a = S * n - 1.3285, r = S * n + 1.7056, zona = k <= a ? 0 : k >= r ? 2 : 1, pol = (q: [number, number][], z: string) => `<polygon points="${q.map(([u, v]) => `${X(u)},${Y(v)}`).join(" ")}" fill="${z}"/>`;
    pon(s, W, y0 + H + 64, txt(0, 14, "Expedientes con error", { w: 600 }) + rec(x0, y0, W - x0 - 10, H, C.poblacion, filete) + pol([[26.44, 0], [100, S * 100 - 1.3285], [100, 0]], C.claro) + pol([[0, 1.7056], [100, S * 100 + 1.7056], [100, 8], [0, 8]], C.muestra) + txt(X(97), Y(0.5), "aceptar", { a: "end", w: 600, t: 14 }) + txt(X(50), Y(2.6), "seguir", { a: "middle", w: 600, t: 14 }) + `<rect x="${X(6)}" y="${Y(7.3)}" width="78" height="24" fill="${C.poblacion}"/>` + txt(X(6) + 39, Y(7.3) + 17, "rechazar", { a: "middle", w: 600, t: 14 }) + circ(X(n), Y(k), 8, C.estimacion, TINTA) + [0, 2, 4, 6, 8].map((v) => txt(x0 - 6, Y(v) + 5, v, { a: "end", t: 13 })).join("") + [0, 25, 50, 75, 100].map((v) => txt(X(v), y0 + H + 18, v, { a: v === 100 ? "end" : "middle", t: 13 })).join("") + txt(W, y0 + H + 38, "expedientes revisados", { a: "end", t: 13 }));
    cuenta(c.raiz, `= 0.05025 × ${n} - 1.3285 = <b>${fijo(a, 2)}</b>`);
    nota.textContent = zona === 0 ? `Con ${k} en ${n} se acepta y se deja de revisar.` : zona === 2 ? `Con ${k} en ${n} se rechaza y se deja de revisar.` : `Con ${k} en ${n} todavía no está claro: se revisa otro.`;
  };
  c.dibuja(pinta);
};

/** Reparto del peso de las bolsas y las tres reglas de la norma. */
export const contenidoNeto: Figura = (c) => {
  let e = -1.2, d = 5;
  const s = svg(c.raiz, "Peso de las bolsas de un lote y límites de la norma"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Sobra o falta, en gramos", min: -6, max: 6, paso: 0.2, valor: e, formato: (v) => fijo(v, 1), alMover: (v) => { e = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Desviación estándar", min: 1, max: 12, paso: 1, valor: d, alMover: (v) => { d = v; pinta(); } });
  casos([m1, m2], [["El ejemplo", [-1.2, 5]], ["Bolsas más parejas", [-1.2, 3]], ["Regala y es dispareja", [3, 12]]]);
  const pinta = () => {
    const W = s.ancho(), H = 130, y0 = 28, X = (v: number) => ((v + 40) / 70) * W, f = (v: number) => Math.exp(-((v - e) ** 2) / (2 * d * d)), v0 = e + 0.25 * d, b = Array.from({ length: 35 }, (_, i) => -40 + 2 * i), T = b.reduce((q, v) => q + f(v + 1), 0), falta = b.filter((v) => v < -15).reduce((q, v) => q + (v === -16 ? 0.5 : 1) * f(v + 1), 0) / T;
    pon(s, W, y0 + H + 112, txt(0, 14, "Peso de cada bolsa, en gramos", { w: 600 }) + rec(0, y0, W, H, C.poblacion, filete) + b.map((v) => rec(X(v) + 1, y0 + H - f(v + 1) * (H - 14), W / 35 - 2, f(v + 1) * (H - 14), v < -15 ? C.muestra : C.claro)).join("") + lin([X(0), y0], [X(0), y0 + H], C.tinta, 3) + lin([X(-15), y0], [X(-15), y0 + H], C.tinta, 2, 'stroke-dasharray="6 4"') + lin([X(e), y0 + H - 34], [X(e), y0 + H], C.estimacion, 5) + txt(X(-30), y0 + H + 18, "470", { a: "middle", t: 13 }) + txt(X(-15), y0 + H + 18, "485", { a: "middle", t: 13 }) + txt(X(0), y0 + H + 18, "500", { a: "middle", t: 13, w: 600 }) + txt(X(15), y0 + H + 18, "515", { a: "middle", t: 13 }) + leyenda(0, y0 + H + 46, C.estimacion, "promedio") + leyenda(W / 2, y0 + H + 46, C.muestra, "falta de más") + txt(0, y0 + H + 76, `Regla 1, promedio: ${v0 >= -1e-9 ? "cumple" : "no cumple"}`, { w: 600 }) + txt(0, y0 + H + 98, `Regla 2, a lo más 2.5 %: ${falta <= 0.025 ? "cumple" : "no cumple"}`, { w: 600 }));
    cuenta(c.raiz, `= ${fijo(e, 1)} + 0.25 × ${d} = <b>${fijo(v0, 2)}</b>`);
    nota.textContent = v0 < -1e-9 ? "Falta más de lo que se explica por el azar de la muestra." : falta > 0.025 ? `El promedio está bien, y a ${fijo(100 * falta, 0)} de cada 100 bolsas les faltan más de 15 g.` : "El lote cumple las dos primeras reglas. Falta ver que ninguna bajó de 470 g.";
  };
  c.dibuja(pinta);
};

/** Cien frutos: con plaga reconocida, con plaga que se escapa y sanos. */
export const muestraDeteccion: Figura = (c) => {
  let p = 5, e = 80;
  const s = svg(c.raiz, "Frutos con plaga, los que se reconocen y la muestra necesaria"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Nivel de plaga", min: 1, max: 20, paso: 1, valor: p, formato: (v) => `${v} %`, alMover: (v) => { p = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Casos que se reconocen", min: 20, max: 100, paso: 10, valor: e, formato: (v) => `${v} %`, alMover: (v) => { e = v; pinta(); } });
  casos([m1, m2], [["El ejemplo", [5, 80]], ["Se reconocen todos", [5, 100]], ["Se reconoce la mitad", [5, 50]]]);
  const pinta = () => {
    const W = s.ancho(), q = (p * e) / 10000, n = Math.log(0.05) / Math.log(1 - q), d = Math.min(24, W / 20), v = Math.round((p * e) / 100);
    pon(s, W, 244, txt(0, 14, "De cada 100 frutos", { w: 600 }) + Array.from({ length: 100 }, (_, i) => { const u = (i * 37 + 11) % 100; return circ(d / 2 + (i % 20) * d, 36 + Math.floor(i / 20) * d, d / 2 - 2, u < v ? C.estimacion : u < p ? C.muestra : C.poblacion, filete); }).join("") + leyenda(0, 170, C.estimacion, "se reconoce") + leyenda(W / 2, 170, C.muestra, "se escapa") + barra(W, 212, Math.ceil(n), 400, "Frutos que se revisan", num(Math.ceil(n - 1e-9)), C.muestra));
    cuenta(c.raiz, `= ${fijo(Math.log(0.05), 4)} / ${fijo(Math.log(1 - q), 5)} = <b>${fijo(n, 1)}</b>`);
    nota.textContent = e === 100 ? "La inspección no deja escapar ningún caso." : `Hay ${p} de cada 100 con plaga, y la inspección ve como si hubiera ${fijo((p * e) / 100, 1)}.`;
  };
  c.dibuja(pinta);
};

/** Cuatro productos, lo registrado y lo contado, con signo y sin signo. */
export const exactitudInventario: Figura = (c) => {
  let a = 90, b = 112, d = 98;
  const s = svg(c.raiz, "Registro y conteo de cuatro productos"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Guantes contados", min: 60, max: 140, paso: 1, valor: a, alMover: (v) => { a = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Gasas contadas", min: 60, max: 140, paso: 1, valor: b, alMover: (v) => { b = v; pinta(); } });
  const m3 = mando(g, { rotulo: "Jeringas contadas", min: 60, max: 140, paso: 1, valor: d, alMover: (v) => { d = v; pinta(); } });
  casos([m1, m2, m3], [["El ejemplo", [90, 112, 98]], ["Todo coincide", [100, 100, 100]], ["Se tapan", [60, 140, 100]]]);
  const pinta = () => {
    const W = s.ancho(), V = [a, b, d, 100], R = ["Guantes", "Gasas", "Jeringas", "Alcohol"], x0 = 74, M = (W + x0) / 2, u = (W - x0) / 2 / 42, D = V.map((v) => v - 100), abs = D.reduce((q, v) => q + Math.abs(v), 0), neto = D.reduce((q, v) => q + v, 0), E = 1 - abs / 400, ok = D.filter((v) => v === 0).length;
    pon(s, W, 294, txt(M, 14, "Conteo menos registro", { a: "middle", w: 600 }) + rec(x0, 24, W - x0, 124, C.poblacion, filete) + D.map((v, i) => { const y = 32 + i * 29, w = Math.abs(v) * u; return txt(0, y + 16, R[i], { t: 14 }) + (v === 0 ? "" : rec(v < 0 ? M - w : M, y, w, 20, v < 0 ? C.muestra : C.claro)) + (v === 0 ? txt(M + 6, y + 15, "0", { t: 13 }) : ""); }).join("") + lin([M, 24], [M, 148], C.tinta, 2) + leyenda(0, 172, C.muestra, "falta") + leyenda(W / 2, 172, C.claro, "sobra") + barra(W, 212, E, 1, "Exactitud por unidades", `${fijo(100 * E, 1)} %`, C.estimacion) + barra(W, 264, ok / 4, 1, "Exactitud por producto", `${25 * ok} %`, C.muestra));
    cuenta(c.raiz, `= 1 - (${Math.abs(D[0])} + ${Math.abs(D[1])} + ${Math.abs(D[2])} + 0) / 400 = <b>${fijo(E, 3)}</b>`);
    nota.textContent = abs === 0 ? "Los cuatro productos coinciden con el sistema." : `Con signo la diferencia es ${neto}. Sin signo hay ${abs} unidades fuera de lugar.`;
  };
  c.dibuja(pinta);
};

/** Lo caro contado, el resto según el sistema y la corrección. */
export const valorInventario: Figura = (c) => {
  let d = -6, n = 100;
  const s = svg(c.raiz, "Valor del inventario corregido y margen de dos maneras de estimarlo"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Diferencia promedio, en soles", min: -30, max: 30, paso: 1, valor: d, alMover: (v) => { d = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Productos contados del resto", min: 30, max: 400, paso: 10, valor: n, alMover: (v) => { n = v; pinta(); } });
  casos([m1, m2], [["El ejemplo", [-6, 100]], ["Contar 400", [-6, 400]], ["Falta mucho", [-30, 100]]]);
  const pinta = () => {
    const W = s.ancho(), V = 700000 + 2000 * d, m = (1.96 * 2000 * 30) / Math.sqrt(n), m0 = (1.96 * 2000 * 200) / Math.sqrt(n), M = 800000, r = (v: number) => String(Math.round(v)).replace(/(\d)(?=(\d{3})+$)/g, (q) => (Math.abs(v) < 9999.5 ? q : `${q} `));
    pon(s, W, 250, txt(0, 14, "Valor, en soles", { w: 600 }) + barra(W, 46, 700000, M, "Según el sistema", "700 000", C.claro) + rec(0, 46, (400000 / M) * W, 22, C.muestra) + barra(W, 98, V, M, "Corregido con la muestra", r(V), C.estimacion) + rec(0, 98, (400000 / M) * W, 22, C.muestra) + txt(0, 142, "Negro: los 50 caros, contados todos.", { t: 13 }) + barra(W, 176, m, 150000, "Margen con las diferencias", r(m), C.estimacion) + barra(W, 226, m0, 150000, "Margen sin usar el sistema", r(m0), C.claro));
    cuenta(c.raiz, `= 400000 + 300000 + 2000 × (${d}) = <b>${V}</b>`);
    nota.textContent = Math.abs(2000 * d) > m ? `${d < 0 ? "Faltan" : "Sobran"} ${r(Math.abs(2000 * d))} soles, más que el margen de ${r(m)}.` : `La diferencia de ${r(Math.abs(2000 * d))} soles cabe en el margen de ${r(m)}.`;
  };
  c.dibuja(pinta);
};

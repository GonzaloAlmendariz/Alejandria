import { fijo, num } from "../comun/numeros";
import { C, casos, circ, cuenta, dice, el, filete, lin, mando, quebrada, rec, svg, txt, type Figura, type P2 } from "./kit";
import { conNotas } from "./notas";

const TINTA = `stroke="${C.tinta}" stroke-width="1.5"`;
type Lienzo = ReturnType<typeof svg>;
const pon = (s: Lienzo, W: number, H: number, d: string, o: Parameters<typeof conNotas>[3] = {}) => { const N = conNotas(W, H, d, o); s.pon(N.W, N.H, N.s); };
const rotulo = (W: number, y: number, t: string, z: string) => txt(0, y - 8, t, { w: 600 }) + txt(W, y - 8, z, { a: "end", w: 600 });
/** Barra de 0 a `max` con su rótulo y su cifra arriba. */
const barra = (W: number, y: number, v: number, max: number, t: string, z: string, color: string) => rotulo(W, y, t, z) + rec(0, y, W, 22, C.poblacion, filete) + rec(0, y, W * Math.min(1, Math.max(0, v / max)), 22, color);
const leyenda = (X: number, y: number, z: string, t: string) => rec(X, y - 11, 14, 14, z, TINTA) + txt(X + 20, y, t, { t: 14 });
/** Serie fija de números entre 0 y 1: la figura sale siempre igual. */
const serie = (i: number) => { const v = Math.sin(i * 12.9898 + 4.1) * 43758.5453; return v - Math.floor(v); };

/** Un bosque inventado de 60 por 40 metros: posición y diámetro de cada árbol, en metros. */
const BOSQUE = Array.from({ length: 64 }, (_, i) => ({ x: ((i % 10) + 0.15 + 0.7 * serie(i)) * 6, y: (Math.floor(i / 10) + 0.15 + 0.7 * serie(i + 100)) * (40 / 6.4), d: 0.15 + 0.5 * serie(i + 200) ** 1.6 })).filter((a) => a.y < 39);

/** Desde un punto, los árboles que se ven más anchos que el ángulo. */
export const arbolesAngulo: Figura = (c) => {
  let x = 50, f = 4;
  const s = svg(c.raiz, "Bosque visto desde arriba, con los árboles que se cuentan desde un punto"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Lugar del punto", min: 25, max: 75, paso: 1, valor: x, formato: (v) => `${fijo(v * 0.6, 0)} m`, alMover: (v) => { x = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Factor", min: 2, max: 9, paso: 1, valor: f, alMover: (v) => { f = v; pinta(); } });
  casos([m1, m2], [["Factor 4", [50, 4]], ["Factor 2", [50, 2]], ["Otro punto", [34, 4]]]);
  const pinta = () => {
    const W = s.ancho(), e = W / 60, H = 40 * e, y0 = 26, X = x * 0.6, k = 50 / Math.sqrt(f), B = BOSQUE.map((a) => ({ ...a, D: Math.hypot(a.x - X, a.y - 20) })), si = B.filter((a) => a.D < k * a.d), P = (a: { x: number; y: number }): P2 => [a.x * e, y0 + a.y * e], gordo = si.reduce((q, a) => (a.D > q.D ? a : q), si[0]);
    pon(s, W, y0 + H + 58, txt(0, 14, "Un cuarto de hectárea, desde arriba", { w: 600 }) + rec(0, y0, W, H, C.poblacion, filete) + si.map((a) => lin([X * e, y0 + 20 * e], P(a), C.estimacion, 1.5)).join("") + B.map((a) => circ(...P(a), Math.max(2.5, a.d * 14 * Math.min(1, W / 480)), a.D < k * a.d ? C.estimacion : C.claro, TINTA)).join("") + circ(X * e, y0 + 20 * e, 6, C.muestra, 'stroke="#fff" stroke-width="2"') + leyenda(0, y0 + H + 26, C.estimacion, `se cuentan: ${si.length}`) + leyenda(W / 2, y0 + H + 26, C.claro, "no se cuentan") + txt(0, y0 + H + 50, "Negro: donde se para la persona.", { t: 13 }));
    cuenta(c.raiz, `= ${f} × ${si.length} = <b>${f * si.length}</b>`);
    nota.textContent = `Un árbol se cuenta a menos de ${fijo(k, 0)} diámetros. ${gordo ? `El más lejano está a ${fijo(gordo.D, 0)} m y mide ${fijo(100 * gordo.d, 0)} cm. ` : ""}Hay ${f * si.length} m² de tronco por hectárea.`;
  };
  c.dibuja(pinta);
};

/** Mapa de manchas de 160 por 160 metros, en celdas de 5 metros. */
const MANCHAS = (() => {
  const L = Array.from({ length: 26 }, (_, i) => [serie(i + 300) * 32, serie(i + 400) * 32, 1.8 + 2.2 * serie(i + 500)]);
  return Array.from({ length: 32 }, (_, y) => Array.from({ length: 32 }, (_, x) => 0.12 + L.reduce((q, [a, b, r]) => q + Math.exp(-((x + 0.5 - a) ** 2 + (y + 0.5 - b) ** 2) / (2 * r * r)), 0)));
})();

/** La misma superficie en parcelas de otra forma, sobre plantas que crecen en manchas. */
export const formaParcela: Figura = (c) => {
  let a = 2, b = 2;
  const s = svg(c.raiz, "Parcelas sobre un mapa de plantas en manchas y error que resulta"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz), fm = (v: number) => `${5 * 2 ** v} m`;
  const m1 = mando(g, { rotulo: "Ancho", min: 0, max: 3, paso: 1, valor: a, formato: fm, alMover: (v) => { a = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Largo", min: 0, max: 4, paso: 1, valor: b, formato: fm, alMover: (v) => { b = v; pinta(); } });
  casos([m1, m2], [["20 por 20", [2, 2]], ["5 por 80", [0, 4]], ["Dos de 40 por 40", [3, 3]], ["10 por 10", [1, 1]]]);
  const pinta = () => {
    const W = s.ancho(), w = 2 ** a, h = 2 ** b, q = 128 / (w * h), nx = 32 / h, ny = 32 / w, T = Array.from({ length: nx * ny }, (_, i) => { const x = (i % nx) * h, y = Math.floor(i / nx) * w; let v = 0; for (let j = 0; j < w; j++) for (let k = 0; k < h; k++) v += MANCHAS[y + j][x + k]; return { x, y, v: v / (w * h) }; }), M = T.reduce((z, t) => z + t.v, 0) / T.length, CV = (100 * Math.sqrt(T.reduce((z, t) => z + (t.v - M) ** 2, 0) / T.length)) / M, E = CV / Math.sqrt(q), lado = Math.min(W, 330), e = lado / 32, x0 = (W - lado) / 2, y0 = 26, mx = Math.max(...MANCHAS.flat()), S = T.map((t, i) => ({ t, r: serie(i + 900) })).sort((z, y) => z.r - y.r).slice(0, q);
    pon(s, W, y0 + lado + 100, txt(0, 14, "Mapa de 160 por 160 m", { w: 600 }) + rec(x0, y0, lado, lado, C.poblacion) + MANCHAS.flatMap((f, y) => f.map((v, x) => circ(x0 + (x + 0.5) * e, y0 + (y + 0.5) * e, Math.sqrt(v / mx) * e * 0.55, C.claro))).join("") + S.map(({ t }) => rec(x0 + t.x * e, y0 + t.y * e, h * e, w * e, "none", `stroke="${C.tinta}" stroke-width="3"`)).join("") + rec(x0, y0, lado, lado, "none", filete) + barra(W, y0 + lado + 48, E, 60, "Error estándar", `${fijo(E, 1)} %`, C.estimacion) + txt(0, y0 + lado + 92, `Borde por medir: ${num(q * 10 * (w + h))} m`, { t: 14 }));
    cuenta(c.raiz, `= ${fijo(CV, 1)} / √${q} = <b>${fijo(E, 1)}</b>`);
    nota.textContent = `${q === 1 ? "Una parcela" : `${q} parcelas`} de ${5 * w} por ${5 * h} m. ${q <= 2 ? "Con tan pocas, el azar decide en qué manchas caen." : w !== h ? "Las alargadas cruzan varias manchas." : "Cada una cae dentro o fuera de las manchas."}`;
  };
  c.dibuja(pinta);
};

/** El peso de un árbol, contado en árboles delgados. */
export const carbonoBosque: Figura = (c) => {
  let d = 40, h = 25, r = 0.6;
  const s = svg(c.raiz, "Árbol, su peso seco y cuántos árboles delgados pesan lo mismo"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Diámetro", min: 10, max: 80, paso: 1, valor: d, formato: (v) => `${v} cm`, alMover: (v) => { d = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Altura", min: 8, max: 40, paso: 1, valor: h, formato: (v) => `${v} m`, alMover: (v) => { h = v; pinta(); } });
  const m3 = mando(g, { rotulo: "Densidad de la madera", min: 0.3, max: 0.9, paso: 0.05, valor: r, formato: (v) => fijo(v, 2), alMover: (v) => { r = v; pinta(); } });
  casos([m1, m2, m3], [["El ejemplo", [40, 25, 0.6]], ["Delgado", [20, 15, 0.6]], ["Grueso", [80, 35, 0.6]]]);
  const pinta = () => {
    const W = s.ancho(), B = 0.0673 * (r * d * d * h) ** 0.976, N = B / 199.05, y1 = 210, u = 4.4, X = W * 0.2, alto = h * u, t = Math.max(4, d * 0.28), x0 = W * 0.44, q = (W - x0) / 10, n = Math.max(1, Math.round(N));
    pon(s, W, 310, txt(0, 14, "El árbol", { w: 600 }) + txt(x0, 14, `Pesa como ${n} de 20 cm`, { w: 600 }) + rec(X - t / 2, y1 - alto * 0.6, t, alto * 0.6, C.tinta) + circ(X, y1 - alto * 0.72, alto * 0.28, C.claro, filete) + lin([0, y1], [W * 0.4, y1], C.tinta, 3) + Array.from({ length: Math.min(n, 80) }, (_, i) => circ(x0 + (i % 10) * q + q / 2, 36 + Math.floor(i / 10) * Math.min(q, 22), Math.min(q, 22) / 2 - 2, C.claro, TINTA)).join("") + [["Peso seco", B, C.claro], ["Carbono", 0.47 * B, C.estimacion], ["Dióxido de carbono", (0.47 * B * 44) / 12, C.muestra]].map(([a, v, z], i) => leyenda(0, 246 + i * 26, z as string, a as string) + txt(W, 246 + i * 26, `${num(Math.round(v as number))} kg`, { a: "end", w: 600 })).join(""));
    cuenta(c.raiz, `= 0.47 × ${fijo(B, 1)} = <b>${fijo(0.47 * B, 1)}</b>`);
    nota.textContent = N > 20 ? "Un solo árbol grueso pesa como un bosquecito de delgados." : N < 0.5 ? "Los muy delgados casi no cuentan en el total." : `Guarda ${num(Math.round(0.47 * B))} kg de carbono en la madera, las ramas y las hojas.`;
  };
  c.dibuja(pinta);
};

const comb = (n: number, k: number) => { if (k > n) return 0; let v = 1; for (let i = 1; i <= k; i++) v = (v * (n - k + i)) / i; return v; };
/** Probabilidad de ver una especie con x árboles entre N, si se sacan m. */
const ver = (N: number, x: number, m: number) => 1 - comb(N - x, m) / comb(N, m);
const ESP_A = [40, 20, 15, 10, 6, 4, 2, 1, 1, 1], ESP_B = [9, 6, 4, 3, 1, 1, 1];

/** Dos curvas de especies esperadas según los árboles que se miran. */
export const especiesComparables: Figura = (c) => {
  let m = 25;
  const s = svg(c.raiz, "Especies esperadas según el número de árboles en dos bosques"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Árboles que se miran", min: 1, max: 100, paso: 1, valor: m, alMover: (v) => { m = v; pinta(); } });
  casos([m1], [["Al tamaño de B", [25]], ["Diez árboles", [10]], ["Todos los de A", [100]]]);
  const pinta = () => {
    const W = s.ancho(), H = 200, y0 = 28, x0 = 26, X = (v: number) => x0 + (v / 100) * (W - x0 - 12), Y = (v: number) => y0 + H * (1 - v / 11), E = (z: number[], k: number) => { const N = z.reduce((a, b) => a + b, 0); return z.reduce((a, x) => a + ver(N, x, k), 0); }, a = E(ESP_A, m), b = m <= 25 ? E(ESP_B, m) : null;
    pon(s, W, y0 + H + 74, txt(0, 14, "Especies que se esperan", { w: 600 }) + rec(x0, y0, W - x0 - 12, H, C.poblacion, filete) + quebrada(Array.from({ length: 100 }, (_, i): P2 => [X(i + 1), Y(E(ESP_A, i + 1))]), C.estimacion) + quebrada(Array.from({ length: 25 }, (_, i): P2 => [X(i + 1), Y(E(ESP_B, i + 1))]), C.muestra) + lin([X(m), y0], [X(m), y0 + H], C.tinta, 2, 'stroke-dasharray="6 4"') + circ(X(m), Y(a), 7, C.estimacion, TINTA) + (b === null ? "" : circ(X(m), Y(b), 7, C.muestra, 'stroke="#fff" stroke-width="2"')) + [0, 5, 10].map((v) => txt(x0 - 6, Y(v) + 5, v, { a: "end", t: 13 })).join("") + [0, 25, 50, 75, 100].map((v) => txt(X(v), y0 + H + 18, v, { a: v === 100 ? "end" : "middle", t: 13 })).join("") + txt(W, y0 + H + 38, "árboles que se miran", { a: "end", t: 13 }) + leyenda(0, y0 + H + 64, C.estimacion, `A: ${fijo(a, 1)}`) + leyenda(W / 2, y0 + H + 64, C.muestra, b === null ? "B: sin datos" : `B: ${fijo(b, 1)}`));
    cuenta(c.raiz, `= ${ESP_A.map((x) => fijo(ver(100, x, m), 3)).join(" + ")} = <b>${fijo(a, 2)}</b>`);
    nota.textContent = b === null ? "En B solo se miraron 25 árboles: más allá no hay con qué comparar." : Math.abs(a - b) < 0.6 ? `Con ${m} árboles en cada uno, los dos bosques son igual de variados.` : `Con ${m} árboles, se esperan ${fijo(a, 1)} especies en A y ${fijo(b, 1)} en B.`;
  };
  c.dibuja(pinta);
};

/** Cuántas especies iguales darían la misma variedad. */
export const diversidadEfectiva: Figura = (c) => {
  let k = 5, p = 60;
  const s = svg(c.raiz, "Reparto de los árboles entre especies y especies equivalentes"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Especies", min: 2, max: 10, paso: 1, valor: k, alMover: (v) => { k = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Parte de la más común", min: 50, max: 96, paso: 1, valor: p, formato: (v) => `${v} %`, alMover: (v) => { p = v; pinta(); } });
  casos([m1, m2], [["Cinco especies", [5, 60]], ["Una domina", [5, 90]], ["Diez y una domina", [10, 90]], ["Dos iguales", [2, 50]]]);
  const pinta = () => {
    const W = s.ancho(), a = p / 100, q = (1 - a) / (k - 1), P = [a, ...Array.from({ length: k - 1 }, () => q)], D = 1 / (a * a + (k - 1) * q * q), H = 130, y1 = 26 + H, w = W / 10;
    pon(s, W, 262, txt(0, 14, "Parte de cada especie", { w: 600 }) + P.map((v, i) => rec(i * w + 3, y1 - v * H, w - 6, v * H, i ? C.claro : C.muestra)).join("") + lin([0, y1], [W, y1], C.tinta, 3) + txt(0, y1 + 34, "Equivale a", { w: 600 }) + txt(W, y1 + 34, `${fijo(D, 2)} especies iguales`, { a: "end", w: 600 }) + Array.from({ length: 10 }, (_, i) => rec(i * w + 3, y1 + 44, w - 6, 26, C.poblacion, filete) + rec(i * w + 3, y1 + 44, (w - 6) * Math.min(1, Math.max(0, D - i)), 26, C.estimacion)).join("") + txt(0, y1 + 94, `Se cuentan ${k} especies.`, { t: 14 }));
    cuenta(c.raiz, `= 1 / (${fijo(a, 2)}<sup>2</sup> + ${k - 1} × ${fijo(q, 4)}<sup>2</sup>) = <b>${fijo(D, 2)}</b>`);
    nota.textContent = D < k / 2 ? `Hay ${k} especies y la variedad es la de ${fijo(D, 1)}. La más común decide.` : `Hay ${k} especies y la variedad es la de ${fijo(D, 1)}.`;
  };
  c.dibuja(pinta);
};

/** Tres lanchas: el ancho son las horas, el alto los kilos por hora y el área los kilos. */
export const capturaEsfuerzo: Figura = (c) => {
  let h = 2, v = 40;
  const s = svg(c.raiz, "Kilos por hora de tres lanchas, con el ancho según las horas"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Horas de la lancha 2", min: 1, max: 20, paso: 1, valor: h, alMover: (z) => { h = z; pinta(); } });
  const m2 = mando(g, { rotulo: "Kilos por hora de la lancha 2", min: 5, max: 45, paso: 1, valor: v, alMover: (z) => { v = z; pinta(); } });
  casos([m1, m2], [["El ejemplo", [2, 40]], ["Sale 20 horas", [20, 40]], ["Pesca poco", [10, 5]]]);
  const pinta = () => {
    const W = s.ancho(), L = [[6, 20], [h, v], [10, 10]], T = 16 + h, K = 120 + h * v + 100, U = K / T, M = (20 + v + 10) / 3, H = 170, y1 = 28 + H, x0 = 26, e = (W - x0 - 4) / 36, Y = (z: number) => y1 - (z / 48) * H;
    let x = x0;
    const B = L.map(([a, b], i) => { const w = a * e, z = rec(x, Y(b), w, y1 - Y(b), i === 1 ? C.muestra : C.claro, filete) + txt(x + w / 2, y1 + 18, i + 1, { a: "middle", t: 14, w: 600 }); x += w; return z; }).join("");
    pon(s, W, y1 + 78, txt(0, 14, "Kilos por hora", { w: 600 }) + B + lin([x0, y1], [W, y1], C.tinta, 3) + lin([x0, Y(U)], [x, Y(U)], "#fff", 8) + lin([x0, Y(U)], [x, Y(U)], C.estimacion, 5) + [0, 20, 40].map((z) => txt(x0 - 6, Y(z) + 5, z, { a: "end", t: 13 })).join("") + txt(x0, y1 + 38, "Lancha. El ancho son sus horas.", { t: 13 }) + leyenda(0, y1 + 66, C.estimacion, `en conjunto: ${fijo(U, 1)}`) + txt(W, y1 + 66, `promedio: ${fijo(M, 1)}`, { a: "end", t: 14 }));
    cuenta(c.raiz, `= (120 + ${h * v} + 100) / (6 + ${h} + 10) = <b>${fijo(U, 1)}</b>`);
    nota.textContent = Math.abs(U - M) < 1 ? "Aquí las dos cuentas casi coinciden." : `El promedio de las tres lanchas da ${fijo(M, 1)}, porque no mira cuántas horas salió cada una.`;
  };
  c.dibuja(pinta);
};

/** Cien peces, dos pasadas y el total que se calcula. */
export const remocion: Figura = (c) => {
  let p = 60, q = 60;
  const s = svg(c.raiz, "Peces retirados en dos pasadas y total estimado"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Se atrapa en la primera", min: 45, max: 90, paso: 5, valor: p, formato: (v) => `${v} %`, alMover: (v) => { p = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Se atrapa en la segunda", min: 10, max: 60, paso: 5, valor: q, formato: (v) => `${v} %`, alMover: (v) => { q = v; pinta(); } });
  casos([m1, m2], [["Igual en las dos", [60, 60]], ["Quedan los difíciles", [60, 40]], ["Quedan muy difíciles", [70, 10]]]);
  const pinta = () => {
    const W = s.ancho(), a = p, b = Math.round(((100 - a) * q) / 100), N = (a * a) / (a - b), d = Math.min(26, W / 20), y = 32 + 5 * d, X = (v: number) => (v / 200) * W;
    pon(s, W, y + 120, txt(0, 14, "Los 100 peces del tramo", { w: 600 }) + Array.from({ length: 100 }, (_, i) => circ(d / 2 + (i % 20) * d, 26 + d / 2 + Math.floor(i / 20) * d, d / 2 - 2, i < a ? C.muestra : i < a + b ? C.claro : C.poblacion, filete)).join("") + leyenda(0, y + 14, C.muestra, `primera: ${a}`) + leyenda(W * 0.36, y + 14, C.claro, `segunda: ${b}`) + leyenda(W * 0.72, y + 14, C.poblacion, `quedan: ${100 - a - b}`) + barra(W, y + 60, N, 200, "Total calculado", fijo(N, 0), C.estimacion) + lin([X(100), y + 54], [X(100), y + 88], "#fff", 8) + lin([X(100), y + 54], [X(100), y + 88], C.real, 4) + txt(X(100), y + 108, "real: 100", { a: "middle", t: 13, w: 600 }));
    cuenta(c.raiz, `= ${a}<sup>2</sup> / (${a} - ${b}) = <b>${fijo(N, 1)}</b>`);
    nota.textContent = Math.abs(N - 100) < 2 ? "Si se atrapa la misma parte en las dos pasadas, el total sale bien." : N < 100 ? `Los que quedaron eran más difíciles. Faltan ${fijo(100 - N, 0)} y los datos no lo avisan.` : `La segunda pasada atrapó más de lo debido y sobran ${fijo(N - 100, 0)}.`;
  };
  c.dibuja(pinta);
};

/** Doce cámaras, los días que funcionó cada una y la tasa. */
export const camarasTrampa: Figura = (c) => {
  let k = 1, d = 10, f = 17;
  const s = svg(c.raiz, "Días que funcionó cada cámara y visitas por cada cien días"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Cámaras que fallaron", min: 0, max: 8, paso: 1, valor: k, alMover: (v) => { k = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Días que duraron", min: 1, max: 29, paso: 1, valor: d, alMover: (v) => { d = v; pinta(); } });
  const m3 = mando(g, { rotulo: "Visitas", min: 0, max: 40, paso: 1, valor: f, alMover: (v) => { f = v; pinta(); } });
  casos([m1, m2, m3], [["El ejemplo", [1, 10, 17]], ["Fallan seis", [6, 5, 17]], ["Ninguna falla", [0, 10, 17]]]);
  const pinta = () => {
    const W = s.ancho(), D = (12 - k) * 30 + k * d, T = (100 * f) / D, T0 = (100 * f) / 360, h = 13;
    pon(s, W, 306, txt(0, 14, "Días de cada cámara, de 30", { w: 600 }) + Array.from({ length: 12 }, (_, i) => rec(0, 24 + i * h, W, h - 3, C.poblacion, TINTA) + rec(0, 24 + i * h, (W * (i < 12 - k ? 30 : d)) / 30, h - 3, C.claro)).join("") + barra(W, 218, T, 20, "Visitas por 100 días de cámara", fijo(T, 1), C.estimacion) + barra(W, 276, T0, 20, "Con los días planeados", fijo(T0, 1), C.claro));
    cuenta(c.raiz, `= 100 × ${f} / (${12 - k} × 30 + ${k} × ${d}) = <b>${fijo(T, 1)}</b>`);
    nota.textContent = k === 0 ? "Funcionaron todas: 360 días de cámara." : `Funcionaron ${D} días de los 360 planeados.${T - T0 > 0.5 ? " Con los planeados parecería que hay menos animales." : ""}`;
  };
  c.dibuja(pinta);
};

/** Tres especies y las tres partes de su importancia. */
export const importanciaEspecie: Figura = (c) => {
  let a = 10, b = 12, f = 4;
  const s = svg(c.raiz, "Partes del índice de valor de importancia de tres especies"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Árboles de tornillo", min: 1, max: 60, paso: 1, valor: a, alMover: (v) => { a = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Área basal del tornillo, en m²", min: 1, max: 20, paso: 1, valor: b, alMover: (v) => { b = v; pinta(); } });
  const m3 = mando(g, { rotulo: "Parcelas con tornillo", min: 1, max: 10, paso: 1, valor: f, alMover: (v) => { f = v; pinta(); } });
  casos([m1, m2, m3], [["El ejemplo", [10, 12, 4]], ["Se talan los gruesos", [2, 1, 2]], ["Muchos y en todas", [50, 12, 10]]]);
  const pinta = () => {
    const W = s.ancho(), E = [{ n: "Cetico", v: [50, 4, 10] }, { n: "Tornillo", v: [a, b, f] }, { n: "Cumala", v: [40, 4, 6] }], S = [90 + a, 8 + b, 16 + f], Z = [C.muestra, C.claro, C.estimacion], I = E.map((e) => e.v.map((v, i) => (100 * v) / S[i])), t = I.map((r) => r.reduce((x, y) => x + y, 0));
    pon(s, W, 232, E.map((e, i) => { let x = 0; return rotulo(W, 26 + i * 58, e.n, `IVI ${fijo(t[i], 0)}`) + rec(0, 26 + i * 58, W, 24, C.poblacion, filete) + I[i].map((v, j) => { const w = (v / 200) * W, z = rec(x, 26 + i * 58, w, 24, Z[j]); x += w; return z; }).join(""); }).join("") + leyenda(0, 198, Z[0], "árboles") + leyenda(W / 2, 198, Z[1], "área basal") + leyenda(0, 222, Z[2], "apariciones"));
    cuenta(c.raiz, `= 100 × ${a} / ${S[0]} + 100 × ${b} / ${S[1]} + 100 × ${f} / ${S[2]} = <b>${fijo(t[1], 0)}</b>`);
    nota.textContent = Math.abs(t[1] - t[2]) < 3 ? "Tornillo y cumala empatan, con partes muy distintas." : `El tornillo reúne el ${fijo(I[1][1], 0)} % del área basal y el ${fijo(I[1][0], 0)} % de los árboles.`;
  };
  c.dibuja(pinta);
};

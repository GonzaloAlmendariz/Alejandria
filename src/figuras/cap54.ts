import { fijo } from "../comun/numeros";
import { C, casos, circ, cuenta, dato, dice, el, filete, lin, mando, quebrada, rec, svg, txt, type Figura, type P2 } from "./kit";
import { conNotas } from "./notas";

const CORTADA = 'stroke-dasharray="7 6"', BORDE = 'stroke="#fff" stroke-width="2"', TINTA = `stroke="${C.tinta}" stroke-width="1.5"`;
const pct = (v: number, d = 0) => `${fijo(100 * v, d)} %`;
const suma = (a: number[]) => a.reduce((p, v) => p + v, 0);
type Lienzo = ReturnType<typeof svg>;
const pon = (s: Lienzo, W: number, H: number, d: string, o: Parameters<typeof conNotas>[3]) => { const N = conNotas(W, H, d, o); s.pon(N.W, N.H, N.s); };
const rotulo = (W: number, y: number, t: string, z: string) => txt(0, y - 8, t, { w: 600 }) + txt(W, y - 8, z, { a: "end", w: 600 });
/** Barra de 0 a 1 con su rótulo y su cifra arriba. */
const barra = (W: number, y: number, v: number, t: string, z: string, color: string) => rotulo(W, y, t, z) + rec(0, y, W, 22, C.poblacion, filete) + rec(0, y, W * Math.min(1, v), 22, color);
/** Cien personas en cuatro filas, pintadas por grupos seguidos. */
const gente = (W: number, y: number, grupos: [number, string][]) => {
  const u = W / 25, r = Math.min(7, u * 0.38), col = grupos.flatMap(([n, c]) => Array<string>(Math.max(0, n)).fill(c));
  return Array.from({ length: 100 }, (_, i) => circ((Math.floor(i / 4) + 0.5) * u, y + (i % 4) * 20 + 10, r, col[i] ?? C.poblacion, TINTA)).join("");
};

/** Cuatro clases de clientes con probabilidades fijas: la retención sube sola. */
export const retencionClientes: Figura = (c) => {
  let e = 0.2, t = 2;
  const s = svg(c.raiz, "Parte de los clientes que sigue cada mes, y la que seguiría si todos fueran iguales"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Diferencia entre un cliente y el siguiente", min: 0, max: 0.3, paso: 0.05, valor: e, formato: (v) => fijo(v, 2), alMover: (v) => { e = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Mes que se mira", min: 1, max: 8, paso: 1, valor: t, alMover: (v) => { t = v; pinta(); } });
  casos([m1, m2], [["Las cuatro casas", [0.2, 2]], ["Todos iguales", [0, 2]], ["Muy distintos", [0.3, 5]]]);
  const pinta = () => {
    const th = [-1.5, -0.5, 0.5, 1.5].map((q) => 0.5 + q * e), S = (k: number) => suma(th.map((p) => p ** k)) / 4, r = S(t) / S(t - 1);
    const W = s.ancho(), H = 180, iz = 34, u = (W - iz) / 9, X = (k: number) => iz + (k + 0.5) * u, Y = (v: number) => H - v * (H - 22);
    const d = [0, 0.5, 1].map((v) => txt(iz - 6, Y(v) + 5, `${100 * v}`, { a: "end", t: 14 })).join("") + Array.from({ length: 9 }, (_, k) => rec(X(k) - u * 0.32, Y(S(k)), u * 0.64, H - Y(S(k)), k === t ? C.estimacion : k === t - 1 ? C.muestra : C.poblacion, filete) + txt(X(k), H + 20, k, { a: "middle", t: 14 })).join("") + quebrada(Array.from({ length: 9 }, (_, k) => [X(k), Y(0.5 ** k)] as P2), C.tinta, 2.4, CORTADA) + lin([iz, H], [W, H], C.tinta, 1.5) + txt((iz + W) / 2, H + 42, "meses desde que entraron", { a: "middle", t: 14 });
    pon(s, W, H + 104, d + barra(W, H + 82, r, `Retención del mes ${t}`, pct(r), C.estimacion), { ry: "% que sigue", izq: iz });
    cuenta(c.raiz, `= ${fijo(S(t), 3)} / ${fijo(S(t - 1), 3)} = <b>${fijo(r, 2)}</b>`);
    nota.textContent = e === 0 ? "Todos siguen con probabilidad 0.5. La retención es 50 % todos los meses, y las barras siguen la línea." : `El promedio al empezar es 0.5, pero nadie es igual. ${t === 1 ? "El primer mes sigue la mitad." : `El mes ${t} sigue el ${pct(r)} de los que quedaban, y ningún cliente cambió.`} La línea cortada es lo que se esperaría con 50 % fijo.`;
  };
  c.dibuja(pinta);
};

/** Cien personas: las que notan la diferencia, las que aciertan por suerte y las que fallan. */
export const pruebaTriangular: Figura = (c) => {
  let p = 0.2, n = 60;
  const s = svg(c.raiz, "Cien personas según si notan la diferencia, aciertan por suerte o fallan"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Parte que nota la diferencia", letra: "p_d", min: 0, max: 1, paso: 0.05, valor: p, formato: (v) => fijo(v, 2), alMover: (v) => { p = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Personas en la prueba", min: 12, max: 300, paso: 6, valor: n, alMover: (v) => { n = v; pinta(); } });
  casos([m1, m2], [["Una de cada cinco", [0.2, 60]], ["Nadie la nota", [0, 60]], ["Pocas, con más gente", [0.1, 300]]]);
  /** Probabilidad de k o más aciertos, sumada desde arriba. */
  const cola = (k: number, q: number) => { if (q >= 1) return 1; let l = n * Math.log(q), a = Math.exp(l); for (let i = n; i > k; i--) { l += Math.log(i / (n - i + 1)) + Math.log((1 - q) / q); a += Math.exp(l); } return Math.min(1, a); };
  const pinta = () => {
    const pc = 1 / 3 + (2 / 3) * p, W = s.ancho(), nd = Math.round(100 * p), az = Math.round((100 - nd) / 3);
    let k = Math.ceil(n / 3); while (cola(k, 1 / 3) > 0.05) k++;
    const pot = cola(k, pc), y = 132;
    const ley = (x: number, yy: number, col: string, t: string) => circ(x + 7, yy - 5, 7, col, TINTA) + txt(x + 20, yy, t, { t: 14 });
    pon(s, W, y + 124, ley(0, 14, C.estimacion, `${nd} la notan`) + ley(W * 0.33, 14, C.muestra, `${az} por suerte`) + ley(W * 0.7, 14, C.poblacion, `${100 - nd - az} fallan`) + gente(W, 26, [[nd, C.estimacion], [az, C.muestra]]) + barra(W, y + 12, pc, "Aciertos esperados", pct(pc), C.muestra) + barra(W, y + 64, pot, "Pruebas que la detectan", pct(pot), C.claro) + txt(0, y + 112, `Con ${n} personas hacen falta ${k} aciertos`, { t: 14 }), {});
    cuenta(c.raiz, `= 1/3 + 2/3 × ${dato(m1, fijo(p, 2))} = <b>${fijo(pc, 2)}</b>`);
    nota.textContent = p === 0 ? "Nadie la nota, y un tercio acierta igual. Unas pocas pruebas dirán por error que hay diferencia: 5 de cada 100, como máximo." : `De cada 100, ${nd} la notan. De los otros ${100 - nd}, ${az} aciertan adivinando. ${pot < 0.8 ? "Con esta cantidad de gente, muchas pruebas no la encontrarían." : "Con esta cantidad de gente, casi siempre se detecta."}`;
  };
  c.dibuja(pinta);
};

/** Cien personas y dos opciones: a cuántas se llega con al menos una. */
export const alcanceCombinado: Figura = (c) => {
  let a = 50, b = 25, d0 = 5;
  const s = svg(c.raiz, "Cien personas según cuál de las dos opciones les gusta"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const ajusta = () => { const t = Math.min(a, b), mn = Math.max(0, a + b - 100); m3.limite(t); d0 = Math.min(t, Math.max(mn, d0)); m3.pon(d0); };
  const m1 = mando(g, { rotulo: "Les gusta la primera", letra: "a", min: 5, max: 90, paso: 5, valor: a, alMover: (v) => { a = v; ajusta(); pinta(); } });
  const m2 = mando(g, { rotulo: "Les gusta la segunda", letra: "b", min: 5, max: 90, paso: 5, valor: b, alMover: (v) => { b = v; ajusta(); pinta(); } });
  const m3 = mando(g, { rotulo: "Les gustan las dos", letra: "d", min: 0, max: 90, paso: 5, valor: d0, alMover: (v) => { d0 = v; ajusta(); pinta(); } });
  casos([m1, m2, m3], [["Fresa y lúcuma", [50, 25, 5]], ["Fresa y mango", [50, 45, 40]], ["Gente del todo distinta", [50, 45, 0]]]);
  m3.limite(Math.min(a, b));
  const pinta = () => {
    const R = a + b - d0, W = s.ancho(), ley = (x: number, y: number, col: string, t: string) => circ(x + 7, y - 5, 7, col, TINTA) + txt(x + 20, y, t, { t: 14 });
    pon(s, W, 208, ley(0, 14, C.muestra, `${a - d0} solo la primera`) + ley(W / 2, 14, C.claro, `${d0} las dos`) + ley(0, 38, C.estimacion, `${b - d0} solo la segunda`) + ley(W / 2, 38, C.poblacion, `${100 - R} ninguna`) + gente(W, 52, [[a - d0, C.muestra], [d0, C.claro], [b - d0, C.estimacion]]) + barra(W, 176, R / 100, "Alcance", `${R} %`, C.estimacion), {});
    cuenta(c.raiz, `= ${dato(m1, a)} + ${dato(m2, b)} − ${dato(m3, d0)} = <b>${R}</b>`);
    nota.textContent = `La segunda gusta a ${b} de cada 100, pero solo ${b - d0} son gente nueva. Eso es lo que agrega al alcance.`;
  };
  c.dibuja(pinta);
};

/** Tres respuestas: el ancho es cuántos la dieron y el alto, cuántos cumplen. */
export const intencionCompra: Figura = (c) => {
  let p = 0.2, k1 = 0.5, k3 = 0.04;
  const s = svg(c.raiz, "Personas según su respuesta, y la parte de cada grupo que compra"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Dicen seguro que sí", min: 0, max: 0.7, paso: 0.05, valor: p, formato: (v) => pct(v), alMover: (v) => { p = v; pinta(); } });
  const m2 = mando(g, { rotulo: "De esos, cumplen", min: 0.1, max: 1, paso: 0.05, valor: k1, formato: (v) => pct(v), alMover: (v) => { k1 = v; pinta(); } });
  const m3 = mando(g, { rotulo: "Cumplen de los demás", min: 0, max: 0.2, paso: 0.01, valor: k3, formato: (v) => pct(v), alMover: (v) => { k3 = v; pinta(); } });
  casos([m1, m2, m3], [["Caso del ejemplo", [0.2, 0.5, 0.04]], ["Todos los seguros cumplen", [0.2, 1, 0.04]], ["Los demás no compran", [0.2, 0.5, 0]]]);
  const pinta = () => {
    const P = [p, 0.3, 0.7 - p], K = [k1, 0.2, k3], tot = suma(P.map((v, i) => v * K[i])), dic = p + 0.3, W = s.ancho(), y0 = 26, H = 170;
    let x = 0;
    const d = P.map((v, i) => { const an = v * W, x0 = x; x += an; return an < 1 ? "" : rec(x0, y0, an, H - y0, C.poblacion, filete) + rec(x0, H - (H - y0) * K[i], an, (H - y0) * K[i], C.estimacion) + (an > 62 ? txt(x0 + an / 2, y0 - 9, ["Seguro", "Probable", "Otra"][i], { a: "middle", w: 600, t: 14 }) + txt(x0 + an / 2, H + 20, pct(v), { a: "middle", t: 14 }) : ""); }).join("");
    pon(s, W, H + 142, d + barra(W, H + 66, dic, "Dicen que comprarían", pct(dic), C.claro) + barra(W, H + 118, tot, "Se espera que compren", pct(tot, 1), C.estimacion), {});
    cuenta(c.raiz, `= ${dato(m1, fijo(p, 2))} × ${dato(m2, fijo(k1, 2))} + 0.30 × 0.20 + ${fijo(0.7 - p, 2)} × ${dato(m3, fijo(k3, 2))} = <b>${fijo(tot, 3)}</b>`);
    nota.textContent = `El ancho es cuántos dieron cada respuesta y el alto en azul, cuántos cumplen. Los que contestaron otra cosa aportan ${fijo(100 * (0.7 - p) * k3, 1)} puntos.`;
  };
  c.dibuja(pinta);
};

/** Cien personas: las que conocen, las que dicen que sí por decir y las demás. */
export const conocimientoMarca: Figura = (c) => {
  let p = 0.4, f = 0.1;
  const s = svg(c.raiz, "Cien personas según si conocen la marca o dicen que sí por decir"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Dicen conocer la marca", letra: "p", min: 0.05, max: 0.95, paso: 0.05, valor: p, formato: (v) => pct(v), alMover: (v) => { p = v; f = Math.min(f, p); m2.limite(Math.min(0.5, p)); m2.pon(f); pinta(); } });
  const m2 = mando(g, { rotulo: "Dicen conocer la inventada", letra: "f", min: 0, max: 0.5, paso: 0.05, valor: f, formato: (v) => pct(v), alMover: (v) => { f = v; pinta(); } });
  casos([m1, m2], [["Caso del ejemplo", [0.4, 0.1]], ["Nadie conoce la inventada", [0.4, 0]], ["Tanto como la inventada", [0.3, 0.3]]]);
  m2.limite(Math.min(0.5, p));
  const pinta = () => {
    const k = (p - f) / (1 - f), W = s.ancho(), a = Math.round(100 * k), b = Math.round(100 * p) - a, ley = (x: number, col: string, t: string) => circ(x + 7, 9, 7, col, TINTA) + txt(x + 20, 14, t, { t: 14 });
    pon(s, W, 236, ley(0, C.estimacion, `${a} la conocen`) + ley(W * 0.37, C.muestra, `${b} por decir`) + ley(W * 0.7, C.poblacion, `${100 - a - b} dicen no`) + gente(W, 26, [[a, C.estimacion], [b, C.muestra]]) + barra(W, 152, p, "Dicen conocerla", pct(p), C.muestra) + barra(W, 204, k, "La conocen", pct(k), C.estimacion), {});
    cuenta(c.raiz, `= (${dato(m1, fijo(p, 2))} − ${dato(m2, fijo(f, 2))}) / (1 − ${fijo(f, 2)}) = <b>${fijo(k, 2)}</b>`);
    nota.textContent = f === 0 ? "Nadie dijo conocer la inventada, así que no hay nada que descontar." : a === 0 ? "La marca no sale mejor que una que no existe. No se puede decir que alguien la conozca." : `De los ${100 - a} que no la conocen, ${b} dijeron que sí. Es la misma parte que con la marca inventada.`;
  };
  c.dibuja(pinta);
};

/** La curva de lo esperado: más hogares, más veces cada uno. */
export const penetracionMarca: Figura = (c) => {
  let b = 0.2, w0 = 2;
  const s = svg(c.raiz, "Veces que se compra una marca según la parte de los hogares que la compra"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Hogares que la compran", letra: "b", min: 0.05, max: 0.8, paso: 0.05, valor: b, formato: (v) => pct(v), alMover: (v) => { b = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Número propio del rubro", letra: "w_0", min: 1, max: 3, paso: 0.5, valor: w0, formato: (v) => fijo(v, 1), alMover: (v) => { w0 = v; pinta(); } });
  casos([m1, m2], [["Marca chica", [0.2, 2]], ["Marca grande", [0.5, 2]], ["La que más vende", [0.8, 2]]]);
  const pinta = () => {
    const w = w0 / (1 - b), W = s.ancho(), H = 190, iz = 34, X = (v: number) => iz + (v / 0.84) * (W - iz), Y = (v: number) => H - (v / 16) * H, ven = 100 * b * w;
    const d = rec(X(0), Y(w), X(b) - X(0), H - Y(w), C.claro) + [0, 5, 10, 15].map((v) => txt(iz - 6, Y(v) + 5, v, { a: "end", t: 14 })).join("") + quebrada(Array.from({ length: 41 }, (_, i) => [X(i / 50), Y(w0 / (1 - i / 50))] as P2), C.estimacion, 4) + lin([iz, H], [W, H], C.tinta, 1.5) + [0, 0.2, 0.4, 0.6, 0.8].map((v) => txt(X(v), H + 20, `${Math.round(100 * v)} %`, { a: "middle", t: 14 })).join("") + circ(X(b), Y(w), 9, C.muestra, BORDE) + txt((iz + W) / 2, H + 42, "hogares que la compran", { a: "middle", t: 14 });
    pon(s, W, H + 104, d + barra(W, H + 82, ven / (80 * 15), "Compras por cada 100 hogares", fijo(ven, 0), C.estimacion), { ry: "veces al año", izq: iz });
    cuenta(c.raiz, `= ${dato(m2, fijo(w0, 1))} / (1 − ${dato(m1, fijo(b, 2))}) = <b>${fijo(w, 1)}</b>`);
    nota.textContent = `El rectángulo son las compras: hogares por veces. Con ${pct(b)} de los hogares se esperan ${fijo(w, 1)} compras de cada uno. ${b < 0.35 ? "La marca pierde sobre todo por el ancho." : "Aquí el alto también ayuda."}`;
  };
  c.dibuja(pinta);
};

/** Un total armado con cuatro datos: su intervalo y de dónde viene la duda. */
export const tamanoMercado: Figura = (c) => {
  let a = 0.3, k = 12, x = 8, e = 0.2;
  const s = svg(c.raiz, "Intervalo del tamaño del mercado y parte de la duda que pone cada dato"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m4 = mando(g, { rotulo: "Error de las compras al año", min: 0, max: 0.3, paso: 0.05, valor: e, formato: (v) => pct(v), alMover: (v) => { e = v; pinta(); } });
  const m1 = mando(g, { rotulo: "Hogares que compran", letra: "a", min: 0.1, max: 0.6, paso: 0.05, valor: a, formato: (v) => fijo(v, 2), alMover: (v) => { a = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Compras al año", letra: "c", min: 2, max: 24, paso: 1, valor: k, alMover: (v) => { k = v; pinta(); } });
  const m3 = mando(g, { rotulo: "Soles por compra", letra: "x", min: 2, max: 20, paso: 1, valor: x, alMover: (v) => { x = v; pinta(); } });
  casos([m4, m1, m2, m3], [["Caso del ejemplo", [0.2, 0.3, 12, 8]], ["Compras mejor medidas", [0.05, 0.3, 12, 8]], ["Compras sin error", [0, 0.3, 12, 8]]]);
  const pinta = () => {
    const M = (50000 * a * k * x) / 1e6, v = [0.01, e * e, 0.0025], T = suma(v), eM = Math.sqrt(T), W = s.ancho(), lo = M * (1 - 1.96 * eM), hi = M * (1 + 1.96 * eM), tope = M * 1.8, X = (q: number) => (q / tope) * W, y = 44;
    const d = txt(0, 14, "Millones de soles al año", { w: 600 }) + lin([0, y + 22], [W, y + 22], C.tinta, 1.5) + lin([X(lo), y], [X(hi), y], C.estimacion, 8) + circ(X(M), y, 9, C.estimacion, BORDE) + txt(X(lo), y + 42, fijo(lo, 1), { a: "middle", t: 14 }) + txt(X(M), y + 42, fijo(M, 1), { a: "middle", t: 14, w: 700 }) + txt(Math.min(X(hi), W - 12), y + 42, fijo(hi, 1), { a: "middle", t: 14 });
    const y0 = 132;
    pon(s, W, y0 + 126, d + ["Hogares que compran", "Compras al año", "Soles por compra"].map((t, i) => barra(W, y0 + i * 50, v[i] / T, `Duda por ${t.toLowerCase()}`, pct(v[i] / T), i === v.indexOf(Math.max(...v)) ? C.estimacion : C.claro)).join(""), {});
    cuenta(c.raiz, `= 50000 × ${dato(m1, fijo(a, 2))} × ${dato(m2, k)} × ${dato(m3, x)} = <b>${fijo(M * 1e6, 0)}</b>`);
    nota.textContent = `El error del total es ${pct(eM)}. ${e >= 0.15 ? "Casi todo viene de las compras al año: es lo que conviene medir mejor." : "Ahora la mayor duda está en cuántos hogares compran. Medir mejor las compras ya casi no ayuda."}`;
  };
  c.dibuja(pinta);
};

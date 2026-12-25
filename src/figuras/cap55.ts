import { fijo, num } from "../comun/numeros";
import { C, casos, circ, cuenta, dato, dice, el, filete, lin, mando, rec, svg, txt, type Figura } from "./kit";
import { conNotas } from "./notas";

const CORTADA = 'stroke-dasharray="7 6"', BORDE = 'stroke="#fff" stroke-width="2"', TINTA = `stroke="${C.tinta}" stroke-width="1.5"`;
const suma = (a: number[]) => a.reduce((p, v) => p + v, 0);
const pct = (v: number, d = 0) => `${fijo(100 * v, d)} %`;
type Lienzo = ReturnType<typeof svg>;
const pon = (s: Lienzo, W: number, H: number, d: string, o: Parameters<typeof conNotas>[3]) => { const N = conNotas(W, H, d, o); s.pon(N.W, N.H, N.s); };
const rotulo = (W: number, y: number, t: string, z: string) => txt(0, y - 8, t, { w: 600 }) + txt(W, y - 8, z, { a: "end", w: 600 });
/** Barra de 0 a 1 con su rótulo y su cifra arriba. */
const barra = (W: number, y: number, v: number, t: string, z: string, color: string) => rotulo(W, y, t, z) + rec(0, y, W, 22, C.poblacion, filete) + rec(0, y, W * Math.min(1, Math.max(0, v)), 22, color);
const CASAS = [2, 4, 6, 8], NOMBRE = ["A", "B", "C", "D"], PARES = [[0, 1], [0, 2], [0, 3], [1, 2], [1, 3], [2, 3]];

/** Las seis parejas de cuatro casas: cuánto pone cada una a la varianza. */
export const varianzaParejas: Figura = (c) => {
  let q = 0.4, a = 0.1;
  const s = svg(c.raiz, "Lo que pone cada pareja de casas a la varianza del total"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const ajusta = () => { const mn = Math.max(0, 2 * q - 1); m2.limite(q); a = Math.min(q, Math.max(mn, a)); m2.pon(a); };
  const m1 = mando(g, { rotulo: "Probabilidad de A y de B", min: 0.1, max: 0.6, paso: 0.05, valor: q, formato: (v) => fijo(v, 2), alMover: (v) => { q = v; ajusta(); pinta(); } });
  const m2 = mando(g, { rotulo: "De que A y B salgan juntas", min: 0, max: 0.6, paso: 0.05, valor: a, formato: (v) => fijo(v, 2), alMover: (v) => { a = v; ajusta(); pinta(); } });
  casos([m1, m2], [["Caso del ejemplo", [0.4, 0.1]], ["Aportes más parejos", [0.3, 0.05]], ["Grandes con menos", [0.6, 0.25]]]);
  m2.limite(q);
  const pinta = () => {
    const p = [q, q, 1 - q, 1 - q], z = CASAS.map((y, i) => y / p[i]), x = (q - a) / 2, pp = [a, x, x, x, x, 1 - 2 * q + a];
    const v = PARES.map(([i, j], k) => (p[i] * p[j] - pp[k]) * (z[i] - z[j]) ** 2), V = suma(v), mx = Math.max(30, ...v), W = s.ancho(), u = W / 4, h = 27;
    const d = txt(0, 14, "Aporte de cada casa al total, si sale", { w: 600 }) + z.map((t, i) => circ(u * (i + 0.5), 42, 17, C.muestra) + txt(u * (i + 0.5), 47, NOMBRE[i], { a: "middle", w: 700, color: "#fff" }) + txt(u * (i + 0.5), 80, fijo(t, 1), { a: "middle", w: 600 })).join("")
      + txt(0, 112, "Lo que pone cada pareja a la varianza", { w: 600 }) + PARES.map(([i, j], k) => { const y = 122 + k * h; return txt(0, y + 16, `${NOMBRE[i]} y ${NOMBRE[j]}`, { t: 14 }) + rec(52, y + 2, ((W - 110) * Math.max(0, v[k])) / mx, 18, k === v.indexOf(Math.max(...v)) ? C.estimacion : C.claro) + txt(52 + ((W - 110) * Math.max(0, v[k])) / mx + 8, y + 16, fijo(v[k], 2), { t: 14 }); }).join("");
    pon(s, W, 122 + 6 * h, d, {});
    const r = v.map((t) => +fijo(t, 2));
    cuenta(c.raiz, `= ${r.map((t) => fijo(t, 2)).join(" + ").replace(/\+ -/g, "− ")} = <b>${fijo(suma(r), 2)}</b>`);
    nota.textContent = `El error estándar es ${fijo(Math.sqrt(Math.max(0, V)), 1)}. La mayor parte la pone la pareja ${PARES[v.indexOf(Math.max(...v))].map((i) => NOMBRE[i]).join(" y ")}, ${v.some((t) => t < -1e-9) ? "y una pareja resta, porque sale junta más de lo normal" : "que tiene aportes muy distintos"}. ${Math.abs(z[1] - z[2]) < 0.05 ? "B y C aportan igual y no suman nada." : ""}`;
  };
  c.dibuja(pinta);
};

/** Los cuatro valores posibles de una extracción y la franja del promedio de m. */
export const conReemplazo: Figura = (c) => {
  let m = 2, q = 0.3;
  const s = svg(c.raiz, "Total que estima cada casa por su cuenta, y variación del promedio"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Extracciones", letra: "m", min: 1, max: 20, paso: 1, valor: m, alMover: (v) => { m = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Probabilidad de C y de D", min: 0.05, max: 0.45, paso: 0.05, valor: q, formato: (v) => fijo(v, 2), alMover: (v) => { q = v; pinta(); } });
  casos([m1, m2], [["Dos extracciones", [2, 0.3]], ["Diez extracciones", [10, 0.3]], ["Las grandes salen poco", [2, 0.1]]]);
  const pinta = () => {
    const p = [0.5 - q, 0.5 - q, q, q], u = CASAS.map((y, i) => y / p[i]), V1 = suma(u.map((t, i) => p[i] * (t - 20) ** 2)), ee = Math.sqrt(V1 / m);
    const W = s.ancho(), mx = Math.max(40, Math.max(...u) * 1.08), X = (t: number) => (Math.max(0, t) / mx) * (W - 20) + 10, H = 150, ya: [number, number][] = [];
    const d = rec(X(20 - ee), 24, X(20 + ee) - X(20 - ee), H - 24, C.claro) + lin([X(20), 24], [X(20), H], C.real, 4) + lin([10, H], [W - 10, H], C.tinta, 1.5) + CASAS.map((_, i) => { const r = 8 + 38 * Math.sqrt(p[i] / Math.PI) * 0.8, cho = ya.filter(([t]) => Math.abs(X(t) - X(u[i])) < 44).length; ya.push([u[i], r]); const y = 116 - cho * 52; return circ(X(u[i]), y, r, C.muestra, BORDE) + txt(X(u[i]), y + 5, NOMBRE[i], { a: "middle", w: 700, color: "#fff", t: 14 }); }).join("") + [0, 10, 20, 30, 40, 60, 80, 100, 120, 140, 160].filter((t) => t <= mx && (mx < 60 || t % 20 === 0) && (mx < 100 || t % 40 === 0)).map((t) => txt(X(t), H + 20, t, { a: "middle", t: 14 })).join("") + txt(W / 2, H + 42, "total que estima cada casa", { a: "middle", t: 14 });
    pon(s, W, H + 104, d + barra(W, H + 82, ee / 30, `Error estándar con ${m === 1 ? "una" : m}`, fijo(ee, 1), C.estimacion), { arriba: [{ q: [X(20), 26], t: "valor real" }] });
    cuenta(c.raiz, `EE = √( ${fijo(V1, 1)} / ${dato(m1, m)} ) = <b>${fijo(Math.sqrt(+fijo(V1, 1) / m), 1)}</b>`);
    nota.textContent = `Un círculo grande es una casa que sale seguido. La franja es un error estándar a cada lado del promedio de ${m === 1 ? "una extracción" : `${m} extracciones`}. ${q < 0.2 ? "D sale poco, y cuando sale estima un total enorme." : m > 4 ? "Hacer más extracciones estrecha la franja, aunque se repitan casas." : ""}`;
  };
  c.dibuja(pinta);
};

/** Cuántas unidades salen cuando cada una se sortea por separado. */
export const muestreoPoisson: Figura = (c) => {
  let N = 100, p = 0.2;
  const s = svg(c.raiz, "Tamaños de muestra posibles y qué tan seguido sale cada uno"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Unidades en la población", min: 20, max: 400, paso: 20, valor: N, alMover: (v) => { N = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Probabilidad de cada una", letra: "π_i", min: 0.05, max: 0.95, paso: 0.05, valor: p, formato: (v) => fijo(v, 2), alMover: (v) => { p = v; pinta(); } });
  casos([m1, m2], [["Caso del ejemplo", [100, 0.2]], ["Los expedientes", [400, 0.1]], ["Población chica", [20, 0.1]]]);
  const pinta = () => {
    const M = N * p, ee = Math.sqrt(M * (1 - p)), lo = Math.max(0, Math.floor(M - 4 * ee)), hi = Math.min(N, Math.ceil(M + 4 * ee)), W = s.ancho(), H = 180, u = W / (hi - lo + 1), X = (k: number) => (k - lo + 0.5) * u;
    let l = 0; for (let i = 1; i <= lo; i++) l += Math.log((N - i + 1) / i);
    const pr = Array.from({ length: hi - lo + 1 }, (_, i) => { const k = lo + i; if (i) l += Math.log((N - k + 1) / k); return Math.exp(l + k * Math.log(p) + (N - k) * Math.log(1 - p)); }), mx = Math.max(...pr);
    const d = pr.map((v, i) => rec(i * u + u * 0.1, H - (v / mx) * (H - 20), u * 0.8, (v / mx) * (H - 20), Math.abs(lo + i - M) <= ee + 1e-9 ? C.estimacion : C.claro)).join("") + lin([0, H], [W, H], C.tinta, 1.5) + [M - 2 * ee, M, M + 2 * ee].map(Math.round).filter((k) => k >= lo && k <= hi).map((k) => txt(X(k), H + 20, k, { a: "middle", t: 14 })).join("") + txt(W / 2, H + 42, "unidades que salen", { a: "middle", t: 14 });
    pon(s, W, H + 104, d + barra(W, H + 82, ee / M, "Error del total si todas valen igual", pct(ee / M), C.muestra), {});
    cuenta(c.raiz, `= √( ${N} × ${dato(m2, fijo(p, 2))} × ${fijo(1 - p, 2)} ) = <b>${fijo(ee, 1)}</b>`);
    nota.textContent = `Se esperan ${fijo(M, 0)}, y lo normal es que salgan de ${Math.ceil(M - ee - 1e-9)} a ${Math.floor(M + ee + 1e-9)}. ${N * Math.log(1 - p) > Math.log(0.01) ? `En ${fijo(100 * (1 - p) ** N, 0)} de cada 100 sorteos no sale ninguna.` : "El total que divide entre las probabilidades se mueve en esa misma proporción. El cociente lo corrige."}`;
  };
  c.dibuja(pinta);
};

/** Las seis muestras de dos hogares: su cociente frente al divisor. */
export const sesgoRazon: Figura = (c) => {
  let x4 = 6;
  const s = svg(c.raiz, "Soles por persona en las seis muestras de dos hogares, según las personas por hogar"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Personas en el último hogar", min: 2, max: 12, paso: 1, valor: x4, alMover: (v) => { x4 = v; pinta(); } });
  casos([m1], [["Caso del ejemplo", [6]], ["Hogares parecidos", [2]], ["Un hogar enorme", [12]]]);
  const pinta = () => {
    const x = [1, 2, 3, x4], y = [5, 6, 7, 6], B = suma(y) / suma(x), mu = suma(x) / 4, P = PARES.map(([i, j]) => ({ x: (x[i] + x[j]) / 2, b: (y[i] + y[j]) / (x[i] + x[j]) })), Eb = suma(P.map((q) => q.b)) / 6;
    const de = (v: number[], m: number) => Math.sqrt(suma(v.map((t) => (t - m) ** 2)) / 6), eb = de(P.map((q) => q.b), Eb), ex = de(P.map((q) => q.x), mu), par = Math.abs(Eb - B) / eb;
    const W = s.ancho(), H = 190, iz = 30, X = (v: number) => iz + (v / 8) * (W - iz - 8), Y = (v: number) => H - (v / 4.2) * H;
    const d = [0, 1, 2, 3, 4].map((v) => txt(iz - 8, Y(v) + 5, v, { a: "end", t: 14 })).join("") + lin([iz, H], [W, H], C.tinta, 1.5) + lin([iz, Y(B)], [W, Y(B)], C.real, 4) + lin([iz, Y(Eb)], [W, Y(Eb)], C.estimacion, 3, CORTADA) + P.map((q) => circ(X(q.x), Y(q.b), 8, C.muestra, BORDE)).join("") + [0, 2, 4, 6, 8].map((v) => txt(X(v), H + 20, v, { a: "middle", t: 14 })).join("") + txt((iz + W) / 2, H + 42, "personas por hogar en la muestra", { a: "middle", t: 14 });
    pon(s, W, H + 156, d + barra(W, H + 82, par, "Sesgo, en errores estándar", fijo(par, 2), C.estimacion) + barra(W, H + 134, ex / mu, "Lo que varía el divisor", fijo(ex / mu, 2), C.muestra), { ry: "soles por persona", izq: iz });
    cuenta(c.raiz, `= ${fijo(ex, 2)} / ${fijo(mu, 2)} = <b>${fijo(+fijo(ex, 2) / +fijo(mu, 2), 2)}</b>`);
    nota.textContent = `Cada punto es una muestra. La línea roja es el valor real, ${fijo(B, 2)}, y la cortada, el promedio de las seis, ${fijo(Eb, 2)}. La primera barra nunca pasa de la segunda.`;
  };
  c.dibuja(pinta);
};

/** Dos estratos: el ancho son las familias del censo y el alto, el cociente de cada uno. */
export const razonEstratos: Figura = (c) => {
  let b1 = 3, b2 = 5, n2 = 600;
  const s = svg(c.raiz, "Familias del censo por agua por familia, en dos estratos"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Agua por familia en la costa", min: 1, max: 8, paso: 0.5, valor: b1, formato: (v) => fijo(v, 1), alMover: (v) => { b1 = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Agua por familia en la sierra", min: 1, max: 8, paso: 0.5, valor: b2, formato: (v) => fijo(v, 1), alMover: (v) => { b2 = v; pinta(); } });
  const m3 = mando(g, { rotulo: "Familias de la sierra, según la muestra", min: 300, max: 800, paso: 50, valor: n2, alMover: (v) => { n2 = v; pinta(); } });
  casos([m1, m2, m3], [["Caso del ejemplo", [3, 5, 600]], ["Cocientes iguales", [4, 4, 600]], ["Muestra bien repartida", [3, 5, 500]]]);
  const pinta = () => {
    const S = 1000 * b1 + 500 * b2, K = (1500 - n2) * b1 + n2 * b2, W = s.ancho(), H = 176, w = (2 * W) / 3, Y = (v: number) => H - (v / 8.4) * (H - 24), bc = K / 1500;
    const d = txt(w / 2, 14, "Costa", { a: "middle", w: 600 }) + txt(w + W / 6, 14, "Sierra", { a: "middle", w: 600 }) + rec(1, Y(b1), w - 2, H - Y(b1), C.estimacion) + rec(w + 1, Y(b2), W - w - 2, H - Y(b2), C.estimacion) + lin([0, Y(bc)], [W, Y(bc)], "#fff", 6) + lin([0, Y(bc)], [W, Y(bc)], C.tinta, 3, CORTADA) + lin([0, H], [W, H], C.tinta, 1.5) + txt(w / 2, H + 20, "1000 familias", { a: "middle", t: 14 }) + txt(w + W / 6, H + 20, "500", { a: "middle", t: 14 });
    pon(s, W, H + 142, d + barra(W, H + 66, S / 12000, "Razón separada", num(S), C.estimacion) + barra(W, H + 118, K / 12000, "Razón combinada", num(K), C.claro), {});
    cuenta(c.raiz, `= 1000 × ${dato(m1, fijo(b1, 1))} + 500 × ${dato(m2, fijo(b2, 1))} = <b>${fijo(S, 0)}</b>`);
    nota.textContent = `El azul es el total separado: familias del censo por su cociente. La línea cortada es el cociente único. ${S === K ? (b1 === b2 ? "Los dos cocientes son iguales y da lo mismo cuál se use." : "La muestra trae a cada zona en su proporción, y los dos caminos coinciden.") : `La muestra trae familias de ${n2 > 500 ? "más" : "menos"} en la sierra, y el cociente único se corre hacia ${n2 > 500 ? "ella" : "la costa"}.`}`;
  };
  c.dibuja(pinta);
};

/** Dos estimaciones con su error y tres maneras de juntarlas. */
export const varianzaInversa: Figura = (c) => {
  let e1 = 20, e2 = 40, t2 = 160;
  const t1 = 100, s = svg(c.raiz, "Dos estimaciones con su intervalo, y tres combinaciones"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Error de la primera", min: 5, max: 60, paso: 5, valor: e1, alMover: (v) => { e1 = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Error de la segunda", min: 5, max: 60, paso: 5, valor: e2, alMover: (v) => { e2 = v; pinta(); } });
  const m3 = mando(g, { rotulo: "Total de la segunda", min: 60, max: 200, paso: 10, valor: t2, alMover: (v) => { t2 = v; pinta(); } });
  casos([m1, m2, m3], [["Caso del ejemplo", [20, 40, 160]], ["Igual de precisas", [30, 30, 160]], ["Una casi no aporta", [10, 60, 160]]]);
  const pinta = () => {
    const a = (e2 * e2) / (e1 * e1 + e2 * e2), T = a * t1 + (1 - a) * t2, q1 = t1 / (e1 * e1), q2 = t2 / (e2 * e2), R = (q1 * t1 + q2 * t2) / (q1 + q2), ee = Math.sqrt((e1 * e1 * e2 * e2) / (e1 * e1 + e2 * e2));
    const W = s.ancho(), X = (v: number) => 8 + ((Math.max(-20, Math.min(320, v)) + 20) / 340) * (W - 16);
    const fila = (y: number, t: string, v: number, e: number, col: string) => rotulo(W, y - 6, t, fijo(v, 0)) + (e ? lin([X(v - 1.96 * e), y + 6], [X(v + 1.96 * e), y + 6], col, 6) : "") + circ(X(v), y + 6, 8, col, BORDE);
    const d = fila(28, "Primera encuesta", t1, e1, C.muestra) + fila(78, "Segunda encuesta", t2, e2, C.muestra) + fila(138, "Varianza inversa", T, ee, C.estimacion) + fila(188, "Estimación entre varianza", R, 0, C.estimacion) + fila(238, "Mitad y mitad", (t1 + t2) / 2, 0, C.tinta) + lin([8, 268], [W - 8, 268], C.tinta, 1.5) + [0, 100, 200, 300].map((v) => txt(X(v), 288, v, { a: "middle", t: 14 })).join("") + txt(W / 2, 310, "miles de hogares", { a: "middle", t: 14 });
    pon(s, W, 316, d, {});
    cuenta(c.raiz, `α = ${dato(m2, e2)}<sup>2</sup> / (${dato(m1, e1)}<sup>2</sup> + ${e2}<sup>2</sup>) = <b>${fijo(a, 2)}</b>`);
    nota.textContent = `La primera pesa ${pct(a)}. La combinación tiene error estándar ${fijo(ee, 1)}, menor que el de las dos. ${Math.abs(T - R) < 0.5 ? "Aquí la corrección casi no cambia nada." : `La corrección la mueve de ${fijo(T, 0)} a ${fijo(R, 0)}, porque una estimación baja suele traer una varianza baja.`}`;
  };
  c.dibuja(pinta);
};

/** Grupos sorteados y ordenados: de cada uno se mide un puesto. */
export const conjuntosOrdenados: Figura = (c) => {
  let m = 3, r = 1;
  const s = svg(c.raiz, "Grupos de parcelas ordenadas a ojo, con la que se mide de cada uno"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Parcelas por grupo", letra: "m", min: 2, max: 6, paso: 1, valor: m, alMover: (v) => { m = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Acierto al ordenar", min: 0, max: 1, paso: 0.1, valor: r, formato: (v) => fijo(v, 1), alMover: (v) => { r = v; pinta(); } });
  casos([m1, m2], [["Grupos de tres", [3, 1]], ["Orden regular", [3, 0.6]], ["Orden al azar", [3, 0]]]);
  const pinta = () => {
    const quita = (100 * r * r * (m - 1)) / (m + 1), Vo = (100 - quita) / m, Vs = 100 / m, W = s.ancho(), h = 34, u = (W - 74) / m, R = Math.min(15, u / 2 - 3);
    const d = txt(W, 14, "De menor a mayor. En negro, la medida", { t: 14, a: "end" }) + Array.from({ length: m }, (_, f) => txt(0, 24 + f * h + 22, `Grupo ${f + 1}`, { t: 14 }) + Array.from({ length: m }, (_, k) => circ(74 + u * (k + 0.5), 24 + f * h + h / 2, 5 + ((R - 5) * (k + 1)) / m, k === f ? C.muestra : C.poblacion, TINTA)).join("")).join("");
    const y = 24 + m * h + 40;
    pon(s, W, y + 74, d + barra(W, y, Vs / 50, "Varianza, muestra simple", fijo(Vs, 1), C.claro) + barra(W, y + 50, Vo / 50, "Varianza, conjuntos ordenados", fijo(Vo, 1), C.estimacion), {});
    cuenta(c.raiz, `= (100 − ${fijo(quita, 1)}) / ${dato(m1, m)} = <b>${fijo((100 - +fijo(quita, 1)) / m, 1)}</b>`);
    nota.textContent = r === 0 ? "Ordenar al azar no ayuda ni estorba: queda igual que una muestra simple." : `Se ven ${m * m} parcelas y se miden ${m}. Rinde como una muestra simple de ${fijo((m * Vs) / Vo, 1)}. ${r === 1 ? "Con orden perfecto, es la mayor ganancia posible." : "Un orden con errores quita ganancia y no mete sesgo."}`;
  };
  c.dibuja(pinta);
};

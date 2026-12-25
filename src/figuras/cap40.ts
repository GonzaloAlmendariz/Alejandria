import { azar, fijo, num } from "../comun/numeros";
import { boton, C, casos, circ, cuenta, dato, dice, elige, el, fila, filete, lin, mando, quebrada, real, rec, svg, txt, type Figura, type P2 } from "./kit";
import { conNotas } from "./notas";

const CORTADA = 'stroke-dasharray="7 6"', SUAVE = "rgba(22,25,31,.2)";
const pct = (v: number, d = 0) => `${fijo(100 * v, d)} %`;
const tope = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
type Lienzo = ReturnType<typeof svg>;
const pon = (s: Lienzo, W: number, H: number, d: string, o: Parameters<typeof conNotas>[3]) => { const N = conNotas(W, H, d, o); s.pon(N.W, N.H, N.s); };
const normales = (r: () => number) => () => Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(2 * Math.PI * r());

/** Dos porcentajes con su margen y, debajo, la ventaja con el suyo. */
export const diferenciaOpciones: Figura = (c) => {
  let p1 = 0.34, p2 = 0.29, n = 1200, f = 1;
  const s = svg(c.raiz, "Dos opciones con su margen y la ventaja con el suyo"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Primera opción", letra: "p_1", min: 0.05, max: 0.6, paso: 0.01, valor: p1, formato: (v) => pct(v), alMover: (v) => { p1 = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Segunda opción", letra: "p_2", min: 0.05, max: 0.4, paso: 0.01, valor: p2, formato: (v) => pct(v), alMover: (v) => { p2 = v; pinta(); } });
  const m3 = mando(g, { rotulo: "Entrevistas", min: 200, max: 4000, paso: 100, valor: n, formato: (v) => num(v), alMover: (v) => { n = v; pinta(); } });
  const m4 = mando(g, { rotulo: "Efecto de diseño", min: 1, max: 3, paso: 0.1, valor: f, formato: (v) => fijo(v, 1), alMover: (v) => { f = v; pinta(); } });
  casos([m1, m2, m3, m4], [["Caso del ejemplo", [0.34, 0.29, 1200, 1]], ["Con manzanas", [0.34, 0.29, 1200, 1.5]], ["Dos opciones pequeñas", [0.12, 0.09, 1200, 1]]]);
  const pinta = () => {
    const M = 98 * Math.sqrt(f / n), d = 100 * (p1 - p2), md = 2 * M * Math.sqrt(p1 + p2 - (p1 - p2) ** 2), W = s.ancho(), X = (v: number) => (v / 70) * W, Z = (v: number) => ((v + 20) / 80) * W, y3 = 178, sube = Math.abs(d) > md;
    const barra = (y: number, p: number, t: string) => { const m = 196 * Math.sqrt((f * p * (1 - p)) / n); return txt(0, y - 8, t, { w: 600 }) + txt(W, y - 8, `${fijo(100 * p, 0)} %, ±${fijo(m, 1)}`, { a: "end", w: 600 }) + rec(0, y, X(100 * p), 22, C.muestra) + rec(X(100 * p - m), y + 5, X(2 * m), 12, C.claro, filete); };
    const a = tope(Z(d - md), 0, W), b = tope(Z(d + md), 0, W);
    const dib = barra(22, p1, "Primera opción") + barra(78, p2, "Segunda opción") + txt(0, y3 - 30, "Ventaja, en puntos", { w: 600 }) + txt(W, y3 - 30, `${fijo(d, 0)}, ±${fijo(md, 1)}`, { a: "end", w: 600 }) + rec(a, y3 - 9, b - a, 18, sube ? C.estimacion : C.claro, filete) + circ(tope(Z(d), 0, W), y3, 7, C.muestra, 'stroke="#fff" stroke-width="2"') + lin([Z(0), y3 - 18], [Z(0), y3 + 22], C.tinta, 2.4) + lin([0, y3 + 22], [W, y3 + 22], C.tinta, 1.5) + [-20, 0, 20, 40, 60].map((v) => txt(Z(v), y3 + 42, v === 0 ? "0" : num(v), { a: v === -20 ? "start" : v === 60 ? "end" : "middle", t: 14 })).join("");
    pon(s, W, y3 + 46, dib, { abajo: [{ q: [Z(0), y3 + 46], t: "cero: ninguna va primero" }] });
    cuenta(c.raiz, `= 2 × ${fijo(M, 3)} × √( ${dato(m1, fijo(p1, 2))} + ${dato(m2, fijo(p2, 2))} − (${fijo(p1, 2)} − ${fijo(p2, 2)})<sup>2</sup> ) = <b>${fijo(md, 1)}</b>`);
    nota.textContent = `La ventaja real está entre ${fijo(d - md, 1)} y ${fijo(d + md, 1)} puntos. ${sube ? "No incluye el cero: una va primero, si el sorteo es el único error." : "Incluye el cero: esta encuesta no alcanza para decir cuál va primero."} El margen publicado sería ±${fijo(M, 1)}, y el de la ventaja es ${fijo(md / M, 1)} veces ese.`;
  };
  c.dibuja(pinta);
};

/** Cien entrevistados y las dos bases de la división. */
export const votoValido: Figura = (c) => {
  let p = 0.3, bl = 0.15, ind = 0.1, va = 0.4;
  const s = svg(c.raiz, "Cien entrevistados según su respuesta y el voto válido de la opción A"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Opción A, del total", letra: "p", min: 0.05, max: 0.5, paso: 0.01, valor: p, formato: (v) => pct(v), alMover: (v) => { p = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Blancos y nulos", min: 0, max: 0.25, paso: 0.01, valor: bl, formato: (v) => pct(v), alMover: (v) => { bl = v; pinta(); } });
  const m3 = mando(g, { rotulo: "No saben", min: 0, max: 0.25, paso: 0.01, valor: ind, formato: (v) => pct(v), alMover: (v) => { ind = v; pinta(); } });
  const m4 = mando(g, { rotulo: "Indecisos que irán con A", min: 0, max: 1, paso: 0.05, valor: va, formato: (v) => pct(v), alMover: (v) => { va = v; pinta(); } });
  casos([m1, m2, m3, m4], [["Se reparten igual", [0.3, 0.15, 0.1, 0.4]], ["Todos con A", [0.3, 0.15, 0.1, 1]], ["Ninguno con A", [0.3, 0.15, 0.1, 0]]]);
  const pinta = () => {
    const W = s.ancho(), otras = 1 - p - bl - ind, v = p / (1 - bl - ind), fin = (p + va * ind) / (1 - bl), lo = p / (1 - bl), hi = (p + ind) / (1 - bl), y2 = 92, y3 = 162;
    const trozos: [number, string, string][] = [[p, C.muestra, ""], [otras, C.poblacion, filete], [bl, C.claro, filete], [ind, "none", `${filete} ${CORTADA}`]]; let x = 0; const lug: number[] = [];
    const d = trozos.map(([q, k, e]) => { const r = rec(x * W, 22, q * W, 34, k, e); lug.push((x + q / 2) * W); x += q; return r; }).join("") + (p * W > 82 ? txt(8, 45, "Opción A", { w: 600, color: "#fff" }) : "") + (otras * W > 125 ? txt(lug[1], 45, "Otras opciones", { a: "middle", w: 600 }) : "") + txt(0, y2 - 8, "Voto válido, sin los que no saben", { w: 600 }) + txt(W, y2 - 8, pct(v, 1), { a: "end", w: 600 }) + rec(0, y2, W, 24, C.poblacion, filete) + rec(0, y2, W * v, 24, C.muestra) + txt(0, y3 - 8, "Voto válido si se deciden así", { w: 600 }) + txt(W, y3 - 8, pct(fin, 1), { a: "end", w: 600 }) + rec(0, y3, W, 24, C.poblacion, filete) + rec(W * lo, y3, W * (hi - lo), 24, C.claro, filete) + lin([W * fin, y3 - 4], [W * fin, y3 + 28], C.estimacion, 6);
    pon(s, W, y3 + 30, d, { abajo: [{ q: [W * (lo + hi) / 2, y3 + 28], t: "lo que podría salir" }], arriba: [bl > 0.03 && { q: [lug[2], 20], t: "blancos y nulos" }, ind > 0.03 && { q: [lug[3], 20], t: "no saben" }] });
    cuenta(c.raiz, `= ${dato(m1, fijo(p, 2))} / (1 − ${fijo(bl + ind, 2)}) = <b>${fijo(v, 3)}</b>`);
    nota.textContent = `${pct(p)} de los entrevistados es ${pct(v, 1)} de los votos válidos. Según cómo se decidan los que no saben, puede quedar entre ${pct(lo, 1)} y ${pct(hi, 1)}. ${ind === 0 ? "Sin indecisos, las dos cuentas coinciden." : ""}`;
  };
  c.dibuja(pinta);
};

/** Mesas sorteadas: cada columna es una mesa. */
export const conteoRapido: Figura = (c) => {
  let m = 1000, sb = 17, sem = 5;
  const s = svg(c.raiz, "Cien de las mesas sorteadas, con el porcentaje de una opción, y el margen del conteo"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Mesas sorteadas", letra: "m", min: 100, max: 3000, paso: 100, valor: m, formato: (v) => num(v), alMover: (v) => { m = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Puntos que varían las mesas entre sí", letra: "S_b", min: 2, max: 25, paso: 1, valor: sb, alMover: (v) => { sb = v; pinta(); } });
  casos([m1, m2], [["Caso del ejemplo", [1000, 17]], ["Mesas agrupadas por zona", [1000, 10]], ["Pocas mesas", [100, 17]]]);
  boton(fila(c.raiz), "Otras mesas", () => { sem++; pinta(); }, true);
  const pinta = () => {
    const r = azar(sem * 53), z = normales(r), V = Array.from({ length: 60 }, () => tope(50.5 + sb * z(), 3, 97)), W = s.ancho(), iz = 40, u = (W - iz) / 60, H = 150, Y = (v: number) => H - (v / 100) * H, M = (1.96 * sb) / Math.sqrt(m), mal = 98 / Math.sqrt(200 * m), y = H + 84, X = (v: number) => W / 2 + (v / 6) * (W / 2 - 4);
    const d = [0, 50, 100].map((v) => lin([iz, Y(v)], [W, Y(v)], v ? SUAVE : C.tinta, v === 50 ? 2 : 1) + txt(iz - 6, Y(v) + 5, v, { a: "end", t: 14 })).join("") + V.map((v, i) => rec(iz + i * u + 1, Y(v), u - 2, H - Y(v), C.muestra)).join("") + txt((iz + W) / 2, H + 20, "60 de las mesas sorteadas", { a: "middle", t: 14 })
      + txt(0, y - 22, "Margen del conteo, en puntos", { w: 600 }) + rec(X(-M), y - 10, X(M) - X(-M), 20, C.estimacion) + rec(X(-mal), y - 4, Math.max(3, X(mal) - X(-mal)), 8, "#fff") + lin([0, y + 18], [W, y + 18], C.tinta, 1.5) + [-6, -3, 0, 3, 6].map((v) => txt(X(v), y + 38, v === 0 ? "0" : num(v), { a: v === -6 ? "start" : v === 6 ? "end" : "middle", t: 14 })).join("");
    pon(s, W, y + 42, d, { ry: "% de la opción", izq: iz, arriba: [{ q: [iz + 30 * u, Y(Math.max(V[29], V[30]))], t: "cada barra, una mesa" }], abajo: [{ q: [X(0), y + 4], t: "en blanco, si contaras votos sueltos" }] });
    cuenta(c.raiz, `= 1.96 × ${dato(m2, sb)} / √( ${dato(m1, m)} ) = <b>${fijo(M, 2)}</b>`);
    nota.textContent = `Con ${num(m)} mesas el margen es ±${fijo(M, 2)}. Tratar los ${num(200 * m)} votos como independientes daría ±${fijo(mal, 2)}, ${fijo(M / mal, 1)} veces menos. ${M > 2 ? "Con este margen, una elección reñida no se puede anunciar." : ""}`;
  };
  c.dibuja(pinta);
};

/** Encuestas alrededor de un sesgo compartido y el error de su promedio. */
export const promedioEncuestas: Figura = (c) => {
  let b = 2.1, sg = 2.8, m = 9, sem = 2;
  const s = svg(c.raiz, "Encuestas, su promedio, el resultado real y el error según cuántas se promedian"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Encuestas que promedias", letra: "m", min: 1, max: 40, paso: 1, valor: m, alMover: (v) => { m = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Sesgo que comparten, en puntos", letra: "b", min: 0, max: 5, paso: 0.1, valor: b, formato: (v) => fijo(v, 1), alMover: (v) => { b = v; pinta(); } });
  const m3 = mando(g, { rotulo: "Lo propio de cada una, en puntos", letra: "σ", min: 0.5, max: 6, paso: 0.1, valor: sg, formato: (v) => fijo(v, 1), alMover: (v) => { sg = v; pinta(); } });
  casos([m1, m2, m3], [["Caso del ejemplo", [9, 2.1, 2.8]], ["Sin sesgo compartido", [9, 0, 2.8]], ["Cuarenta encuestas", [40, 2.1, 2.8]]]);
  boton(fila(c.raiz), "Otras encuestas", () => { sem++; pinta(); }, true);
  const pinta = () => {
    const z = normales(azar(sem * 67)), V = Array.from({ length: m }, () => b + sg * z()), pr = V.reduce((a, q) => a + q, 0) / m, err = (k: number) => Math.sqrt(b * b + (sg * sg) / k), W = s.ancho(), X = (v: number) => tope(W / 2 + (v / 12) * (W / 2 - 6), 4, W - 4), y = 60, h0 = 150, H = 120, iz = 34, K = (k: number) => iz + ((k - 1) / 39) * (W - iz - 6), Y = (v: number) => h0 + H - (v / 8) * H;
    const d = lin([0, y + 24], [W, y + 24], C.tinta, 1.5) + [-12, -6, 0, 6, 12].map((v) => txt(X(v), y + 44, v === 0 ? "0" : num(v), { a: v === -12 ? "start" : v === 12 ? "end" : "middle", t: 14 })).join("") + V.map((v, i) => circ(X(v), y - ((i * 7) % 5) * 9, 6, C.poblacion, filete)).join("") + real([X(0), y - 50], [X(0), y + 24], 4) + lin([X(pr), y - 50], [X(pr), y + 24], C.estimacion, 5)
      + [0, 4, 8].map((v) => lin([iz, Y(v)], [W, Y(v)], v ? SUAVE : C.tinta, v ? 1 : 1.5) + txt(iz - 6, Y(v) + 5, v, { a: "end", t: 14 })).join("") + lin([iz, Y(b)], [W, Y(b)], C.real, 2.4, CORTADA) + quebrada([...Array(40).keys()].map((k) => [K(k + 1), Y(err(k + 1))] as P2), C.estimacion, 5) + circ(K(m), Y(err(m)), 8, C.muestra, 'stroke="#fff" stroke-width="2"') + txt(iz + 6, h0 - 12, "error del promedio, en puntos", { t: 14 }) + [1, 10, 20, 30, 40].map((k) => txt(K(k), h0 + H + 20, k, { a: k === 40 ? "end" : "middle", t: 14 })).join("") + txt((iz + W) / 2, h0 + H + 42, "encuestas que promedias", { a: "middle", t: 14 });
    pon(s, W, h0 + H + 46, d, { arriba: [{ q: [X(0), y - 52], t: "el resultado" }, { q: [X(pr), y - 52], t: "el promedio" }] });
    cuenta(c.raiz, `= √( ${dato(m2, fijo(b, 1))}<sup>2</sup> + ${dato(m3, fijo(sg, 1))}<sup>2</sup> / ${dato(m1, m)} ) = <b>${fijo(err(m), 2)}</b>`);
    nota.textContent = `Una encuesta sola se equivoca unos ${fijo(err(1), 1)} puntos y el promedio de ${m}, unos ${fijo(err(m), 1)}. ${b > 0 ? `Por más que agregues, no baja de ${fijo(b, 1)}.` : "Sin sesgo compartido, el error baja sin límite. En la práctica siempre comparten algo."}`;
  };
  c.dibuja(pinta);
};

/** Dos grupos con distinta respuesta: la tasa y el indicador R. */
export const indicadorR: Figura = (c) => {
  let a = 0.7, b = 0.5;
  const s = svg(c.raiz, "Parte que contestó en casas y en edificios, la tasa y el indicador R"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Contestan en casas", min: 0.05, max: 1, paso: 0.05, valor: a, formato: (v) => pct(v), alMover: (v) => { a = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Contestan en edificios", min: 0.05, max: 1, paso: 0.05, valor: b, formato: (v) => pct(v), alMover: (v) => { b = v; pinta(); } });
  casos([m1, m2], [["Hoy", [0.7, 0.5]], ["Insistir donde es fácil", [0.9, 0.5]], ["Insistir en edificios", [0.7, 0.65]]]);
  const pinta = () => {
    const W = s.ancho(), t = (a + b) / 2, S = Math.abs(a - b) / 2, R = 1 - 2 * S, ses = (50 * S) / t, w = (W - 60) / 2, H = 150, iz = 40, Y = (v: number) => H - v * H, y = H + 64;
    const col = (x: number, v: number, q: string) => rec(x, Y(1), w - 20, H, C.poblacion, filete) + rec(x, Y(v), w - 20, H - Y(v), C.muestra) + txt(x + (w - 20) / 2, H + 20, q, { a: "middle", w: 600 });
    const d = [0, 0.5, 1].map((v) => txt(iz - 6, Y(v) + 5, num(100 * v), { a: "end", t: 14 })).join("") + col(iz + 4, a, "Casas") + col(iz + w + 14, b, "Edificios") + lin([iz, Y(t)], [W, Y(t)], C.estimacion, 4, CORTADA)
      + [[t, "Tasa de respuesta", pct(t, 1)], [R, "Indicador R", fijo(R, 2)]].map(([v, q, z], i) => txt(0, y + i * 50, String(q), { w: 600 }) + txt(W, y + i * 50, String(z), { a: "end", w: 600 }) + rec(0, y + 8 + i * 50, W, 20, C.poblacion, filete) + rec(0, y + 8 + i * 50, W * Number(v), 20, i ? C.estimacion : C.muestra)).join("");
    pon(s, W, y + 82, d, { ry: "% que contestó", izq: iz, arriba: [{ q: [iz + w + 2, Y(t)], t: "la tasa de toda la muestra" }] });
    cuenta(c.raiz, `= 1 − 2 × ${fijo(S, 3)} = <b>${fijo(R, 2)}</b>`);
    nota.textContent = `Tasa de ${pct(t, 1)} e indicador de ${fijo(R, 2)}. Un porcentaje podría desviarse hasta ${fijo(ses, 1)} puntos por quienes faltan. ${S < 0.03 ? "Los dos grupos contestaron casi por igual." : a === 0.9 && b === 0.5 ? "La tasa subió y la muestra quedó más despareja." : ""}`;
  };
  c.dibuja(pinta);
};

/** Respuestas verdaderas y falsas, y lo que se ve en la base. */
export const encuestaInternet: Figura = (c) => {
  let f = 0.05, p = 0.03, q = 0.9;
  const s = svg(c.raiz, "Doscientas respuestas, verdaderas y falsas, y el porcentaje que se ve"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Respuestas falsas", letra: "f", min: 0, max: 0.4, paso: 0.01, valor: f, formato: (v) => pct(v), alMover: (v) => { f = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Dicen que sí de verdad", letra: "p", min: 0, max: 0.8, paso: 0.01, valor: p, formato: (v) => pct(v), alMover: (v) => { p = v; pinta(); } });
  const m3 = mando(g, { rotulo: "Falsas que marcan sí", letra: "q", min: 0, max: 1, paso: 0.05, valor: q, formato: (v) => pct(v), alMover: (v) => { q = v; pinta(); } });
  casos([m1, m2, m3], [["Algo raro", [0.05, 0.03, 0.9]], ["Algo común", [0.05, 0.5, 0.9]], ["Muchas falsas", [0.2, 0.03, 0.9]]]);
  const pinta = () => {
    const W = s.ancho(), v = (1 - f) * p + f * q, u = W / 25, F = Math.round(200 * f), Vs = Math.round((200 - F) * p), Fs = Math.round(F * q), y = 8 * u * 0.8 + 54, a = u * 0.8;
    // Se llenan por columnas: primero las falsas y luego las verdaderas; dentro de cada grupo, las que marcan que sí.
    const d = [...Array(200).keys()].map((i) => { const fa = i < F, si = fa ? i < Fs : i - F < Vs; return rec(Math.floor(i / 8) * u + 1.5, (i % 8) * a + 1.5, u - 3, a - 3, si ? C.muestra : C.poblacion, `stroke="${fa ? C.estimacion : C.tinta}" stroke-width="${fa ? 3.4 : 1}"`); }).join("") + txt(0, y - 10, "Dicen que sí en la base", { w: 600 }) + txt(W, y - 10, pct(v, 1), { a: "end", w: 600 }) + rec(0, y, W, 26, C.poblacion, filete) + rec(0, y, W * (1 - f) * p, 26, C.muestra) + rec(W * (1 - f) * p, y, W * f * q, 26, C.estimacion) + real([W * p, y - 5], [W * p, y + 31], 3);
    pon(s, W, y + 32, d, { arriba: [F > 0 && { q: [Math.ceil(F / 8) * u / 2, 0], t: "borde azul, falsas" }, { q: [Math.min(24, Math.ceil(F / 8) + 9) * u, 0], t: "en negro, marcaron sí" }], abajo: [{ q: [W * p, y + 33], t: "lo real" }] });
    cuenta(c.raiz, `= (1 − ${dato(m1, fijo(f, 2))}) × ${dato(m2, fijo(p, 2))} + ${fijo(f, 2)} × ${dato(m3, fijo(q, 2))} = <b>${fijo(v, 4)}</b>`);
    nota.textContent = `Lo real es ${pct(p)} y en la base se ve ${pct(v, 1)}. ${f === 0 ? "Sin respuestas falsas, las dos cifras coinciden." : p > 0 && v / p > 1.5 ? `Son ${fijo(v / p, 1)} veces más: cuando algo es raro, unas pocas falsas pesan mucho.` : "Aquí las falsas mueven poco el resultado."}`;
  };
  c.dibuja(pinta);
};

/** Ocho mejoras y las veces que fueron la mejor o la peor. */
export const mejorPeor: Figura = (c) => {
  const D: [string, number, number][] = [["Más seguridad", 90, 90], ["Baños limpios", 95, 40], ["Precios a la vista", 150, 30], ["Horario más largo", 40, 110], ["Más puestos", 55, 75], ["Techo nuevo", 85, 60], ["Pago con celular", 60, 95], ["Música", 25, 100]];
  let que = "puntaje";
  const s = svg(c.raiz, "Ocho mejoras de un mercado con las veces que fueron la mejor y la peor"), nota = dice(c.raiz);
  elige(c.raiz, [["puntaje", "Orden por puntaje"], ["mejor", "Orden por mejor"], ["division", "Orden por desacuerdo"]], que, (v) => { que = v; pinta(); });
  const pinta = () => {
    const v = [...D].sort((a, b) => (que === "puntaje" ? b[1] - b[2] - a[1] + a[2] : que === "mejor" ? b[1] - a[1] : Math.min(b[1], b[2]) - Math.min(a[1], a[2]))), W = s.ancho(), cx = W / 2, X = (q: number) => (q / 160) * (W / 2 - 4), paso = 46;
    const d = v.map(([t, b, w], i) => { const y = 18 + i * paso; return txt(0, y - 4, t, { w: 600 }) + txt(W, y - 4, fijo((b - w) / 300, 2), { a: "end", w: 600 }) + rec(cx - X(w), y + 2, X(w), 20, C.poblacion, filete) + rec(cx, y + 2, X(b), 20, C.muestra); }).join("") + lin([cx, 16], [cx, 18 + 8 * paso - 18], C.tinta, 2.4);
    const y = 18 + 7 * paso + 24;
    pon(s, W, y, d, { abajo: [{ q: [cx - X(v[7][2]) / 2, y], t: "veces que fue la peor" }, { q: [cx + X(v[7][1]) / 2, y], t: "veces que fue la mejor" }] });
    nota.textContent = que === "puntaje" ? "Cada mejora se mostró 300 veces. A la derecha, su puntaje: la mejor menos la peor, entre 300." : que === "mejor" ? "Mirando solo quién la eligió primera, la seguridad sube al tercer lugar. No se ve que otros tantos la pusieron última." : "La seguridad tiene puntaje cero y es la que más divide: 90 la eligieron primera y 90, última. Conviene separar por tipo de persona.";
  };
  c.dibuja(pinta);
};

/** Curva de demanda y lo que queda a cada precio. */
export const disposicionPagar: Figura = (c) => {
  let x = 20, k = 8;
  const Q: P2[] = [[0, 0.95], [10, 0.8], [20, 0.6], [30, 0.35], [40, 0.15], [50, 0.04]], q = (v: number) => { const i = Math.min(4, Math.floor(v / 10)), t = (v - Q[i][0]) / 10; return Q[i][1] + t * (Q[i + 1][1] - Q[i][1]); };
  const s = svg(c.raiz, "Parte que compraría a cada precio y dinero que queda"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Precio", letra: "x", min: 5, max: 50, paso: 1, valor: x, formato: (v) => `${v} soles`, alMover: (v) => { x = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Costo de cada unidad", letra: "k", min: 0, max: 20, paso: 1, valor: k, formato: (v) => `${v} soles`, alMover: (v) => { k = v; pinta(); } });
  casos([m1, m2], [["A 20 soles", [20, 8]], ["A 30 soles", [30, 8]], ["Sin costo", [20, 0]]]);
  const pinta = () => {
    const G = (v: number) => 1000 * q(v) * (v - k), P = [...Array(46).keys()].map((i) => i + 5), mx = P.reduce((a, v) => (G(v) > G(a) ? v : a), 5), W = s.ancho(), iz = 54, X = (v: number) => iz + (v / 50) * (W - iz - 8), H = 120, Y = (v: number) => 14 + H - v * H, h0 = H + 64, H2 = 120, T = 13000, Z = (v: number) => h0 + H2 - (Math.max(0, v) / T) * H2;
    const d = [0, 0.5, 1].map((v) => lin([iz, Y(v)], [W, Y(v)], v ? SUAVE : C.tinta, v ? 1 : 1.5) + txt(iz - 6, Y(v) + 5, num(100 * v), { a: "end", t: 14 })).join("") + quebrada(Q.map((e) => [X(e[0]), Y(e[1])] as P2), C.estimacion, 5) + lin([X(x), Y(q(x))], [X(x), Y(0)], C.tinta, 1.8, CORTADA) + lin([X(x), h0], [X(x), h0 + H2], C.tinta, 1.8, CORTADA) + circ(X(x), Y(q(x)), 8, C.muestra, 'stroke="#fff" stroke-width="2"')
      + txt(iz + 6, h0 - 12, "soles que quedan, de 1000 personas", { t: 14 }) + [0, 5000, 10000].map((v) => lin([iz, Z(v)], [W, Z(v)], v ? SUAVE : C.tinta, v ? 1 : 1.5) + txt(iz - 6, Z(v) + 5, num(v), { a: "end", t: 14 })).join("") + quebrada(P.map((v) => [X(v), Z(G(v))] as P2), C.muestra, 4) + circ(X(mx), Z(G(mx)), 9, "none", `stroke="${C.estimacion}" stroke-width="4"`) + circ(X(x), Z(G(x)), 7, C.muestra, 'stroke="#fff" stroke-width="2"') + [0, 10, 20, 30, 40, 50].map((v) => txt(X(v), h0 + H2 + 20, v, { a: v === 50 ? "end" : "middle", t: 14 })).join("") + txt(iz, h0 + H2 + 42, "precio, en soles", { t: 14 });
    pon(s, W, h0 + H2 + 46, d, { ry: "% que compraría", izq: iz, abajo: [{ q: [X(mx), Z(0) + 2], t: `queda más a ${mx} soles` }] });
    cuenta(c.raiz, `= 1000 × ${fijo(q(x), 3)} × (${dato(m1, x)} − ${dato(m2, k)}) = <b>${num(Math.round(G(x)))}</b>`);
    nota.textContent = `A ${x} soles compraría el ${pct(q(x))} y quedarían ${num(Math.round(G(x)))} soles. ${x === mx ? "Es el precio que más deja con esta curva." : G(x) < 0 ? "Se pierde en cada venta." : `A ${mx} quedarían ${num(Math.round(G(mx)))}.`} ${Math.abs(G(mx) - G(x)) < 0.1 * G(mx) && x < mx ? `Por poca diferencia, a ${x} compran ${num(Math.round(1000 * (q(x) - q(mx))))} personas más.` : ""}`;
  };
  c.dibuja(pinta);
};

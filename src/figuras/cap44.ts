import { azar, fijo, num } from "../comun/numeros";
import { boton, C, casos, circ, cuenta, dato, dice, elige, el, fila, filete, lin, mando, quebrada, real, rec, svg, txt, type Figura, type P2 } from "./kit";
import { conNotas } from "./notas";

const CORTADA = 'stroke-dasharray="7 6"', SUAVE = "rgba(22,25,31,.2)";
const pct = (v: number, d = 0) => `${fijo(100 * v, d)} %`;
const tope = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
type Lienzo = ReturnType<typeof svg>;
const pon = (s: Lienzo, W: number, H: number, d: string, o: Parameters<typeof conNotas>[3]) => { const N = conNotas(W, H, d, o); s.pon(N.W, N.H, N.s); };
const normales = (r: () => number) => () => Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(2 * Math.PI * r());
/** n números distintos entre 0 y N − 1. */
const saca = (r: () => number, N: number, n: number) => [...Array(N).keys()].map((i) => [r(), i]).sort((a, b) => a[0] - b[0]).slice(0, n).map((x) => x[1]);
const barra = (W: number, y: number, v: number, t: string, z: string, color: string) => txt(0, y - 8, t, { w: 600 }) + txt(W, y - 8, z, { a: "end", w: 600 }) + rec(0, y, W, 22, C.poblacion, filete) + rec(0, y, W * tope(v, 0, 1), 22, color);

/** La diferencia medida, si es cero y si es la que se busca, con la muestra pedida. */
export const tamanoComparar: Figura = (c) => {
  let p1 = 0.35, p2 = 0.4, f = 1.5;
  const s = svg(c.raiz, "Diferencias que daría la encuesta si no hubo cambio y si hubo el que buscas"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Primer grupo", letra: "p_1", min: 0.05, max: 0.95, paso: 0.01, valor: p1, formato: (v) => pct(v), alMover: (v) => { p1 = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Segundo grupo", letra: "p_2", min: 0.05, max: 0.95, paso: 0.01, valor: p2, formato: (v) => pct(v), alMover: (v) => { p2 = v; pinta(); } });
  const m3 = mando(g, { rotulo: "Efecto de diseño", min: 1, max: 3, paso: 0.1, valor: f, formato: (v) => fijo(v, 1), alMover: (v) => { f = v; pinta(); } });
  casos([m1, m2, m3], [["Cinco puntos", [0.35, 0.4, 1.5]], ["Tres puntos", [0.35, 0.38, 1.5]], ["Diez puntos", [0.35, 0.45, 1.5]]]);
  const pinta = () => {
    const D = Math.abs(p1 - p2), W = s.ancho(), H = 150;
    if (D < 0.005) { pon(s, W, 60, txt(0, 30, "Los dos porcentajes son iguales", { w: 600 }), {}); cuenta(c.raiz, ""); nota.textContent = "Sin diferencia no hay nada que notar. Separa los dos porcentajes."; return; }
    const v = f * (p1 * (1 - p1) + p2 * (1 - p2)), n = Math.ceil((7.84 * v) / (D * D) - 1e-9), mu = 2.8, X = (z: number) => ((z + 3.2) / 9.2) * W, Y = (z: number, m: number) => H - Math.exp(-((z - m) ** 2) / 2) * (H - 14), curva = (m: number, a: number, b: number) => Array.from({ length: 41 }, (_, i) => { const z = a + ((b - a) * i) / 40; return [X(z), Y(z, m)] as P2; });
    const area = `<polygon points="${[[X(1.96), H] as P2, ...curva(mu, 1.96, 6), [X(6), H] as P2].map((q) => q.map((t) => t.toFixed(1)).join(",")).join(" ")}" fill="${C.claro}"/>`;
    const d = area + quebrada(curva(0, -3.2, 3.6), C.tinta, 3) + quebrada(curva(mu, -0.8, 6), C.estimacion, 5) + lin([X(1.96), 0], [X(1.96), H], C.tinta, 2, CORTADA) + lin([0, H], [W, H], C.tinta, 1.5) + txt(X(0), H + 20, "0", { a: "middle", t: 14 }) + txt(X(mu), H + 20, `${fijo(100 * D, 0)} puntos`, { a: "middle", t: 14 });
    pon(s, W, H + 26, d, { arriba: [{ q: [X(0), 12], t: "si no hubo cambio" }, { q: [X(mu) + 6, 12], t: "si hubo el que buscas" }], abajo: [{ q: [X(4.4), H + 3], t: "en azul claro, el 80 % que lo nota" }] });
    cuenta(c.raiz, `= ${dato(m3, fijo(f, 1))} × 7.84 × (${dato(m1, fijo(p1, 2))} × ${fijo(1 - p1, 2)} + ${dato(m2, fijo(p2, 2))} × ${fijo(1 - p2, 2)}) / ${fijo(D, 2)}<sup>2</sup> = <b>${fijo((7.84 * v) / (D * D), 1)}</b>`);
    nota.textContent = `Hacen falta ${num(n)} personas en cada grupo, ${num(2 * n)} en total. La línea cortada marca desde dónde se declara la diferencia. ${D >= 0.02 ? `Para notar la mitad, ${fijo(50 * D, 1)} puntos, harían falta unas cuatro veces más.` : ""}`;
  };
  c.dibuja(pinta);
};

/** De los números sorteados a las entrevistas. */
export const encuestaTelefonica: Figura = (c) => {
  let n = 1000, a = 0.55, k = 0.3, r = 0.7;
  const s = svg(c.raiz, "Números sorteados, los que sirven, los que contestan y las entrevistas"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Entrevistas que necesitas", letra: "n", min: 200, max: 3000, paso: 100, valor: n, formato: (v) => num(v), alMover: (v) => { n = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Números que sirven", letra: "a", min: 0.1, max: 1, paso: 0.05, valor: a, formato: (v) => pct(v), alMover: (v) => { a = v; pinta(); } });
  const m3 = mando(g, { rotulo: "Contestan", letra: "c", min: 0.05, max: 1, paso: 0.05, valor: k, formato: (v) => pct(v), alMover: (v) => { k = v; pinta(); } });
  const m4 = mando(g, { rotulo: "Aceptan", letra: "r", min: 0.1, max: 1, paso: 0.05, valor: r, formato: (v) => pct(v), alMover: (v) => { r = v; pinta(); } });
  casos([m1, m2, m3, m4], [["Caso del ejemplo", [1000, 0.55, 0.3, 0.7]], ["Con más llamadas", [1000, 0.55, 0.45, 0.7]], ["Lista ya depurada", [1000, 1, 0.3, 0.7]]]);
  const pinta = () => {
    const M = n / (a * k * r), W = s.ancho(), F: [string, number, string][] = [["Números sorteados", 1, C.poblacion], ["Son de alguien elegible", a, C.claro], ["Contestan", a * k, C.estimacion], ["Entrevistas", a * k * r, C.muestra]];
    const d = F.map(([t, v, q], i) => txt(0, 14 + i * 52, t, { w: 600 }) + txt(W, 14 + i * 52, num(Math.round(M * v)), { a: "end", w: 600 }) + rec(0, 22 + i * 52, Math.max(2, W * v), 24, q, filete)).join("");
    pon(s, W, 22 + 3 * 52 + 26, d, { abajo: [{ q: [(W * a * k * r) / 2, 22 + 3 * 52 + 26], t: "lo que queda al final" }] });
    cuenta(c.raiz, `= ${dato(m1, n)} / (${dato(m2, fijo(a, 2))} × ${dato(m3, fijo(k, 2))} × ${dato(m4, fijo(r, 2))}) = <b>${fijo(M, 1)}</b>`);
    nota.textContent = `Hay que sortear ${num(Math.ceil(M - 1e-9))} números, ${fijo(M / n, 1)} por cada entrevista. La tasa de respuesta es ${pct(k * r)}: se cuenta sobre los números que sirven.`;
  };
  c.dibuja(pinta);
};

/** Cincuenta entrevistas entre quinientas empresas, con dos sorteos. */
export const encuestaEmpresas: Figura = (c) => {
  let que = "corte", sem = 7;
  const r0 = azar(41), z = normales(r0), aj = (v: number[], m: number, d: number) => { const a = v.reduce((x, y) => x + y, 0) / v.length, q = Math.sqrt(v.reduce((x, y) => x + (y - a) ** 2, 0) / (v.length - 1)); return v.map((x) => m + (d * (x - a)) / q); };
  // Las grandes siguen una lista fija con promedio 10 y desviación 6; las pequeñas, promedio 0.5.
  const G = aj([1, 1.1, 1.2, 1.4, 1.5, 1.7, 1.9, 2, 2.2, 2.4, 2.6, 2.8, 3, 3.3, 3.6, 4, 4.5, 5, 6, 7], 10, 6).sort((a, b) => b - a), P = aj(Array.from({ length: 480 }, () => Math.exp(0.4 * z())), 0.5, 0.2), Y = [...G, ...P];
  const total = Y.reduce((a, b) => a + b, 0), est = (q: string, k: number) => { const r = azar(k * 131); if (q === "parejo") { const S = saca(r, 500, 50); return { S, t: 10 * S.reduce((a, i) => a + Y[i], 0) }; } const S = saca(r, 480, 30).map((i) => i + 20); return { S: [...Array(20).keys(), ...S], t: G.reduce((a, b) => a + b, 0) + 16 * S.reduce((a, i) => a + Y[i], 0) }; };
  const s = svg(c.raiz, "Las quinientas empresas según lo que venden y los totales estimados con cien muestras"), nota = dice(c.raiz);
  elige(c.raiz, [["corte", "Grandes todas, y 30 sorteadas"], ["parejo", "50 sorteadas por igual"]], que, (v) => { que = v; pinta(); });
  boton(fila(c.raiz), "Otra muestra", () => { sem++; pinta(); }, true);
  const T = { corte: Array.from({ length: 100 }, (_, i) => est("corte", 500 + i).t), parejo: Array.from({ length: 100 }, (_, i) => est("parejo", 500 + i).t) };
  const pinta = () => {
    const { S, t } = est(que, sem), van = new Set(S), W = s.ancho(), col = 35, u = W / col, X = (v: number) => (tope(v, 0, 1000) / 1000) * W;
    let y = 0, x = 0, alto = 0, d = "";
    G.forEach((v, i) => { const q = Math.sqrt(v) * u * 0.92; if (x + q > W) { x = 0; y += alto + 5; alto = 0; } d += rec(x, y, q, q, van.has(i) ? C.muestra : C.poblacion, filete); x += q + 5; alto = Math.max(alto, q); });
    y += alto + 14;
    d += P.map((_, i) => rec((i % col) * u + 1, y + Math.floor(i / col) * u * 0.8 + 1, u - 2.4, u * 0.8 - 2.4, van.has(i + 20) ? C.muestra : C.poblacion)).join("");
    const y1 = y + Math.ceil(480 / col) * u * 0.8 + 44, tira = (yy: number, q: "corte" | "parejo", rot: string) => txt(0, yy - 18, rot, { w: 600 }) + T[q].map((v) => circ(X(v), yy, 5, C.estimacion, 'fill-opacity=".45"')).join("") + (q === que ? circ(X(t), yy, 8, C.muestra, 'stroke="#fff" stroke-width="2"') : "") + real([X(total), yy - 11], [X(total), yy + 14], 3);
    d += tira(y1, "corte", "Grandes todas, cien muestras") + tira(y1 + 62, "parejo", "Sorteo parejo, cien muestras") + lin([0, y1 + 82], [W, y1 + 82], C.tinta, 1.5) + [0, 250, 500, 750, 1000].map((v) => txt(X(v), y1 + 102, v, { a: v === 0 ? "start" : v === 1000 ? "end" : "middle", t: 14 })).join("");
    pon(s, W, y1 + 106, d, { arriba: [{ q: [u * 2, 0], t: "cuadro grande, vende más" }], abajo: [{ q: [X(total), y1 + 106], t: "total real, en millones" }] });
    const g = S.filter((i) => i < 20).length;
    nota.textContent = `Entraron ${g} de las 20 grandes. El total estimado es ${num(Math.round(t))} millones, y el real, ${num(Math.round(total))}. ${que === "parejo" ? "Cada grande que toca se cuenta diez veces, y cada una que no toca, cero." : "Las grandes no aportan azar: solo se sortean las pequeñas."}`;
  };
  c.dibuja(pinta);
};

/** Una celda: lo que dice el mapa y lo que se encuentra. */
export const mapaCeldas: Figura = (c) => {
  let pc = 400, lc = 150, m = 30;
  const TOT = 60000, s = svg(c.raiz, "Viviendas de una celda según el mapa y según el listado, y a cuántas representa cada una"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Población de la celda, según el mapa", letra: "P_c", min: 100, max: 1000, paso: 20, valor: pc, formato: (v) => num(v), alMover: (v) => { pc = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Viviendas que encuentras", letra: "L_c", min: 10, max: 300, paso: 10, valor: lc, alMover: (v) => { lc = v; pinta(); } });
  const m3 = mando(g, { rotulo: "Celdas sorteadas", letra: "m", min: 10, max: 60, paso: 5, valor: m, alMover: (v) => { m = v; pinta(); } });
  casos([m1, m2, m3], [["Barrio nuevo", [400, 150, 30]], ["Mapa correcto", [400, 100, 30]], ["Zona despoblada", [400, 40, 30]]]);
  const pinta = () => {
    const W = s.ancho(), lm = Math.round(pc / 4), w1 = TOT / (m * pc), w = (w1 * lc) / 10, wm = (w1 * lm) / 10, col = 20, hueco = 18, L = (W - hueco) / 2, u = L / col, casas = (x0: number, k: number, van: boolean) => Array.from({ length: k }, (_, i) => { const x = x0 + (i % col) * u + 1, y = Math.floor(i / col) * u * 1.05 + 26; return rec(x, y, u - 2.4, u - 2.4, van && i % Math.max(1, Math.floor(k / 10)) === 0 && i / Math.max(1, Math.floor(k / 10)) < 10 ? C.muestra : C.poblacion, `stroke="${C.tinta}" stroke-width="1"`); }).join("");
    const H = 26 + Math.ceil(Math.max(lm, lc) / col) * u * 1.05, y = H + 38, mx = Math.max(w, wm, 1);
    const d = txt(0, 14, `Mapa: ${lm} viviendas`, { w: 600 }) + casas(0, lm, false) + txt(L + hueco, 14, `Listado: ${lc}`, { w: 600 }) + casas(L + hueco, lc, true) + barra(W, y, wm / mx, "Peso si usas el mapa", fijo(wm, 1), C.claro) + barra(W, y + 52, w / mx, "Peso con el listado", fijo(w, 1), C.estimacion);
    pon(s, W, y + 76, d, { abajo: [{ q: [(W * w) / mx / 2, y + 76], t: "el que se usa" }] });
    cuenta(c.raiz, `= 60000 / (${dato(m3, m)} × ${dato(m1, pc)}) × ${dato(m2, lc)} / 10 = <b>${fijo(w, 2)}</b>`);
    nota.textContent = lc === lm ? `El mapa acertó, y los dos pesos coinciden: ${fijo(w, 1)}. En negro, las 10 viviendas que visitas.` : `La celda salió con probabilidad ${pct(1 / w1, 1)} y se visitan 10 viviendas, las de negro. Cada una representa a ${fijo(w, 1)}. Con las del mapa se contaría ${lc > lm ? "de menos" : "de más"}: ${fijo(wm, 1)}.`;
  };
  c.dibuja(pinta);
};

/** Manzanas, primer sorteo y redes que se descubren. */
export const muestraAdaptativa: Figura = (c) => {
  const K = 20, F = 10, N = K * F, Y: number[] = Array(N).fill(0);
  // Tres redes inventadas y dos manzanas sueltas.
  for (const [f, k, v] of [[2, 3, 6], [2, 4, 11], [3, 3, 9], [3, 4, 14], [4, 4, 5], [6, 12, 4], [6, 13, 8], [7, 13, 6], [7, 14, 3], [1, 15, 7], [1, 16, 10], [2, 16, 5], [8, 5, 2], [4, 18, 3]]) Y[f * K + k] = v;
  const vec = (i: number) => { const f = Math.floor(i / K), k = i % K; return [f > 0 ? i - K : -1, f < F - 1 ? i + K : -1, k > 0 ? i - 1 : -1, k < K - 1 ? i + 1 : -1].filter((j) => j >= 0); };
  const red = Array.from({ length: N }, (_, i) => { if (!Y[i]) return [i]; const v = new Set([i]), cola = [i]; while (cola.length) for (const j of vec(cola.pop()!)) if (Y[j] && !v.has(j)) { v.add(j); cola.push(j); } return [...v]; });
  const E = red.map((r) => r.reduce((a, i) => a + Y[i], 0) / r.length), TOT = Y.reduce((a, b) => a + b, 0);
  let n = 20, sem = 9, ver = "adaptativo";
  const muestra = (q: number, k: number) => { const S = saca(azar(q * 211), N, k), V = new Set(S); for (const i of S) if (Y[i]) for (const j of red[i]) { V.add(j); for (const h of vec(j)) V.add(h); } const v = [...V]; return { S, V, bien: (N * S.reduce((a, i) => a + E[i], 0)) / k, mal: (N * v.reduce((a, i) => a + Y[i], 0)) / v.length }; };
  const s = svg(c.raiz, "Mapa de doscientas manzanas con las sorteadas y las redes descubiertas"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  elige(c.raiz, [["adaptativo", "Buscar alrededor"], ["primero", "Solo el primer sorteo"]], ver, (v) => { ver = v; pinta(); });
  mando(g, { rotulo: "Manzanas del primer sorteo", min: 5, max: 60, paso: 5, valor: n, alMover: (v) => { n = v; pinta(); } });
  boton(fila(c.raiz), "Otro sorteo", () => { sem++; pinta(); }, true);
  const pinta = () => {
    const M = muestra(sem, n), W = s.ancho(), u = W / K, a = u * 0.86, S = new Set(M.S), ad = ver === "adaptativo", solo = (N * M.S.reduce((x, i) => x + Y[i], 0)) / n, H = F * a, X = (v: number) => (tope(v, 0, 400) / 400) * W, y = H + 46;
    const T = Array.from({ length: 80 }, (_, i) => muestra(900 + i, n)), tira = (yy: number, t: string, v: number[], hoy: number) => txt(0, yy - 18, t, { w: 600 }) + v.map((q) => circ(X(q), yy, 5, C.estimacion, 'fill-opacity=".45"')).join("") + circ(X(hoy), yy, 8, C.muestra, 'stroke="#fff" stroke-width="2"') + real([X(TOT), yy - 11], [X(TOT), yy + 14], 3);
    const d = Y.map((v, i) => { const x = (i % K) * u, q = Math.floor(i / K) * a, en = S.has(i), ve = ad && M.V.has(i); return rec(x + 1, q + 1, u - 2, a - 2, en ? C.muestra : ve ? C.claro : C.poblacion) + (v && (en || ve) ? txt(x + u / 2, q + a / 2 + 5, v, { a: "middle", t: Math.min(14, a * 0.8), w: 700, color: en ? "#fff" : C.tinta }) : ""); }).join("")
      + (ad ? tira(y, "Con el promedio de cada red", T.map((q) => q.bien), M.bien) + tira(y + 60, "Promediando todo lo visitado", T.map((q) => q.mal), M.mal) : tira(y, "Solo el primer sorteo", T.map((q) => (N * q.S.reduce((x, i) => x + Y[i], 0)) / n), solo)), yf = y + (ad ? 60 : 0);
    const ini = M.S.find((i) => i < K) ?? -1;
    pon(s, W, yf + 44, d + lin([0, yf + 20], [W, yf + 20], C.tinta, 1.5) + [0, 100, 200, 300, 400].map((v) => txt(X(v), yf + 40, v, { a: v === 0 ? "start" : v === 400 ? "end" : "middle", t: 14 })).join(""), { arriba: [ini >= 0 && { q: [(ini + 0.5) * u, 2], t: "en negro, sorteadas" }], abajo: [{ q: [X(TOT), yf + 44], t: `los ${TOT} que hay` }] });
    const hallo = M.S.filter((i) => Y[i]).length;
    nota.textContent = ad ? `${hallo === 0 ? "Ninguna de las sorteadas tiene talleres, así que no se busca alrededor." : `${hallo} de las ${n} sorteadas ${hallo === 1 ? "tiene" : "tienen"} talleres. Se visitan ${M.V.size} manzanas en total.`} Con redes se estiman ${num(Math.round(M.bien))}, y promediando todo, ${num(Math.round(M.mal))}. Hay ${TOT}.` : `Sin buscar alrededor se estiman ${num(Math.round(solo))}. Hay ${TOT}. Mira cuánto más se reparten los puntos que con las redes.`;
  };
  c.dibuja(pinta);
};

/** El mismo número de visitas, repartido de dos maneras. */
export const clienteIncognito: Figura = (c) => {
  let sl = 12, sv = 16, L = 40, v = 2;
  const s = svg(c.raiz, "Margen de la nota de la red y de un solo local"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Diferencia entre locales, en puntos", letra: "σ_L", min: 0, max: 25, paso: 1, valor: sl, alMover: (q) => { sl = q; pinta(); } });
  const m2 = mando(g, { rotulo: "Cambio entre visitas, en puntos", letra: "σ_v", min: 0, max: 30, paso: 1, valor: sv, alMover: (q) => { sv = q; pinta(); } });
  const m3 = mando(g, { rotulo: "Locales", letra: "L", min: 10, max: 120, paso: 10, valor: L, alMover: (q) => { L = q; pinta(); } });
  const m4 = mando(g, { rotulo: "Visitas a cada uno", letra: "v", min: 1, max: 8, paso: 1, valor: v, alMover: (q) => { v = q; pinta(); } });
  casos([m1, m2, m3, m4], [["40 locales, 2 visitas", [12, 16, 40, 2]], ["80 locales, 1 visita", [12, 16, 80, 1]], ["10 locales, 8 visitas", [12, 16, 10, 8]]]);
  const pinta = () => {
    const a = (sl * sl) / L, b = (sv * sv) / (L * v), V = a + b, e = Math.sqrt(V), uno = 1.96 * sv / Math.sqrt(v), W = s.ancho(), X = (q: number) => (tope(70 + q, 0, 130) / 130) * W, vis = (W - 10) / 130, tot = Math.max(V, 0.01);
    const mar = (y: number, m: number, t: string, k: string) => txt(0, y - 16, t, { w: 600 }) + txt(W, y - 16, `±${fijo(m, 1)}`, { a: "end", w: 600 }) + rec(X(-m), y - 9, Math.max(4, X(m) - X(-m)), 18, k, filete) + circ(X(0), y, 6, C.muestra, 'stroke="#fff" stroke-width="2"');
    const d = mar(30, 1.96 * e, "Nota de la red, si salió 70", C.estimacion) + mar(92, uno, "Nota de un solo local, si salió 70", C.claro) + lin([0, 112], [W, 112], C.tinta, 1.5) + [0, 25, 50, 75, 100].map((q) => txt(vis * q, 132, q, { a: q === 0 ? "start" : "middle", t: 14 })).join("")
      + txt(0, 172, "De dónde sale la varianza de la red", { w: 600 }) + rec(0, 182, W, 24, C.poblacion, filete) + rec(0, 182, (W * a) / tot, 24, C.muestra) + rec((W * a) / tot, 182, (W * b) / tot, 24, C.claro, filete);
    pon(s, W, 206, d, { abajo: [a / tot > 0.04 && { q: [(W * a) / tot / 2, 207], t: "entre locales" }, b / tot > 0.04 && { q: [W * (a / tot + b / tot / 2), 207], t: "entre visitas" }] });
    cuenta(c.raiz, `= ${dato(m1, sl)}<sup>2</sup> / ${dato(m3, L)} + ${dato(m2, sv)}<sup>2</sup> / (${L} × ${dato(m4, v)}) = <b>${fijo(V, 2)}</b>`);
    nota.textContent = `Con ${L * v} visitas, la nota de la red tiene un margen de ±${fijo(1.96 * e, 1)} puntos. La de un solo local, ±${fijo(uno, 0)}. ${v > 1 && sl > 0 ? `Con las mismas ${L * v} visitas en ${L * v} locales, el de la red bajaría a ±${fijo(1.96 * Math.sqrt((sl * sl + sv * sv) / (L * v)), 1)}.` : ""}`;
  };
  c.dibuja(pinta);
};

/** Seis aspectos de un servicio, con las líneas donde las pongas. */
export const importanciaDesempeno: Figura = (c) => {
  const D: [string, number, number, "start" | "end" | "middle", number][] = [["Espera", 4.7, 2.9, "start", -10], ["Claridad", 4.5, 3.6, "start", -8], ["Horario", 4.2, 3.4, "end", -6], ["Trato", 4.6, 4.4, "end", -10], ["Estacionamiento", 2.8, 2.7, "middle", -14], ["Local limpio", 3.9, 4.5, "end", 22]];
  const mI = 24.7 / 6, mD = 21.5 / 6; let que = "zonas", li = 4.1, ld = 3.6;
  const s = svg(c.raiz, "Seis aspectos de un servicio según cuánto importan y qué tan bien se hacen"), nota = dice(c.raiz);
  elige(c.raiz, [["zonas", "Cuatro zonas"], ["brecha", "Diagonal"]], que, (v) => { que = v; pinta(); });
  const g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Línea de importancia", min: 2.5, max: 4.8, paso: 0.1, valor: li, formato: (v) => fijo(v, 1), alMover: (v) => { li = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Línea de desempeño", min: 2.5, max: 4.8, paso: 0.1, valor: ld, formato: (v) => fijo(v, 1), alMover: (v) => { ld = v; pinta(); } });
  casos([m1, m2], [["Promedio de los aspectos", [4.1, 3.6]], ["Centro de la escala", [3, 3]], ["Una décima más", [4.1, 3.7]]]);
  const pinta = () => {
    const W = s.ancho(), iz = 30, H = 300, X = (v: number) => iz + ((v - 2) / 3) * (W - iz - 4), Y = (v: number) => H - ((v - 2) / 3) * H, z = que === "zonas", i0 = Math.abs(li - 4.1) < 0.01 ? mI : li, d0 = Math.abs(ld - 3.6) < 0.01 ? mD : ld, pri = (i: number, d: number) => (z ? i > i0 && d < d0 : i > d);
    const fondo = z ? rec(X(2), Y(5), X(d0) - X(2), Y(i0) - Y(5), C.claro) + lin([X(d0), 0], [X(d0), H], C.tinta, 2.4) + lin([iz, Y(i0)], [W, Y(i0)], C.tinta, 2.4) + txt(X(2) + 8, 20, "Prioridad", { w: 700 }) + txt(W - 8, 20, "Mantener", { a: "end", w: 700 }) + txt(X(2) + 8, H - 10, "Puede esperar", { w: 700 }) + txt(W - 8, H - 10, "Quizá sobra", { a: "end", w: 700 }) : lin([X(2), Y(2)], [X(5), Y(5)], C.tinta, 2.4, CORTADA) + D.map(([, i, d]) => lin([X(d), Y(i)], [X(d), Y(d)], i > d ? C.estimacion : C.poblacion, 5)).join("");
    const dib = rec(iz, 0, W - iz, H, "none", `stroke="${SUAVE}" stroke-width="1"`) + fondo + [2, 3, 4, 5].map((v) => txt(X(v), H + 20, v, { a: v === 5 ? "end" : "middle", t: 14 }) + txt(iz - 8, Y(v) + (v === 5 ? 12 : 5), v, { a: "end", t: 14 })).join("") + txt((iz + W) / 2, H + 42, "qué tan bien se hace", { a: "middle", t: 14 }) + D.map(([t, i, d, a, dy]) => circ(X(d), Y(i), 7, pri(i, d) ? C.estimacion : C.muestra, 'stroke="#fff" stroke-width="2"') + txt(X(d) + (a === "start" ? 8 : a === "end" ? -8 : 0), Y(i) + dy, t, { a, t: 14, w: 600 })).join("");
    pon(s, W, H + 46, dib, { ry: "cuánto importa", izq: iz });
    const P = D.filter(([, i, d]) => i > i0 && d < d0).map((v) => v[0].toLowerCase());
    nota.textContent = z ? (P.length ? `Prioridad: ${P.join(", ").replace(/, ([^,]*)$/, " y $1")}. Mueve una línea una décima y mira quién cambia de zona.` : "Con las líneas ahí, ningún aspecto cae en prioridad, aunque la espera tenga una brecha de 1.8.") : "La barra azul es la brecha: espera 1.8, claridad 0.9, horario 0.8. El local limpio queda debajo de la diagonal, porque se hace mejor de lo que importa.";
  };
  c.dibuja(pinta);
};

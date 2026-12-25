import { azar, fijo, num } from "../comun/numeros";
import { boton, C, casos, circ, cuenta, dato, dice, elige, el, fila, filete, lin, mando, quebrada, real, rec, svg, txt, type Figura, type P2 } from "./kit";
import { conNotas } from "./notas";

const CORTADA = 'stroke-dasharray="7 6"', SUAVE = "rgba(22,25,31,.2)";
const pct = (v: number, d = 0) => `${fijo(100 * v, d)} %`;
type Lienzo = ReturnType<typeof svg>;
const pon = (s: Lienzo, W: number, H: number, d: string, o: Parameters<typeof conNotas>[3]) => { const N = conNotas(W, H, d, o); s.pon(N.W, N.H, N.s); };

/** Cien hogares, algunos fuera de la lista, y lo que diría la encuesta. */
export const marco: Figura = (c) => {
  let f = 0.15, d = 0.6, u = 0.2, i = 1;
  const NN = [100, 400, 1000, 4000], s = svg(c.raiz, "Cien hogares dentro y fuera de la lista, y el resultado de la encuesta"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Hogares que faltan en la lista", letra: "W_f", min: 0, max: 0.5, paso: 0.05, valor: f, formato: (v) => pct(v), alMover: (v) => { f = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Con internet, entre los que están", min: 0, max: 1, paso: 0.05, valor: d, formato: (v) => pct(v), alMover: (v) => { d = v; pinta(); } });
  const m3 = mando(g, { rotulo: "Con internet, entre los que faltan", min: 0, max: 1, paso: 0.05, valor: u, formato: (v) => pct(v), alMover: (v) => { u = v; pinta(); } });
  const m4 = mando(g, { rotulo: "Entrevistas", min: 0, max: 3, paso: 1, valor: i, formato: (v) => String(NN[v]), alMover: (v) => { i = v; pinta(); } });
  casos([m1, m2, m3, m4], [["Caso del ejemplo", [0.15, 0.6, 0.2, 1]], ["Más entrevistas", [0.15, 0.6, 0.2, 3]], ["Faltan hogares parecidos", [0.15, 0.6, 0.6, 1]]]);
  const pinta = () => {
    const W = s.ancho(), r = Math.min(W / 25, 26), n = NN[i], den = Math.round(100 * (1 - f)), hayD = Math.round(den * d), hayF = Math.round((100 - den) * u), re = (1 - f) * d + f * u, mg = 1.96 * Math.sqrt((d * (1 - d)) / n), sesgo = 100 * f * (d - u), yb = 4 * r + 64, X = (v: number) => Math.max(0, Math.min(1, v)) * W;
    const casas = [...Array(100).keys()].map((k) => { const x = Math.floor(k / 4) * r, y = (k % 4) * r, fuera = k >= den, tiene = fuera ? k - den < hayF : k < hayD; return rec(x + 2, y + 2, r - 4, r - 4, tiene ? C.muestra : C.poblacion, `stroke="${C.tinta}" stroke-width="1.4"${fuera ? ' opacity=".42" stroke-dasharray="3 2"' : ""}`); }).join("");
    const eje = lin([0, yb + 34], [W, yb + 34], C.tinta, 1.5) + [0, 0.25, 0.5, 0.75, 1].map((v) => txt(X(v), yb + 58, pct(v), { a: v === 0 ? "start" : v === 1 ? "end" : "middle", t: 14 })).join("");
    pon(s, W, yb + 64, casas + eje + rec(X(d - mg), yb + 6, X(d + mg) - X(d - mg), 20, C.claro, filete) + lin([X(d), yb], [X(d), yb + 32], C.estimacion, 5) + real([X(re), yb - 4], [X(re), yb + 38]), { arriba: f > 0 ? [{ q: [(den / 4 + (100 - den) / 8) * r, 0], t: "no están en la lista" }] : undefined, abajo: [{ q: [X(d), yb + 34], t: "lo que dice la encuesta" }, Math.abs(d - re) > 0.02 && { q: [X(re), yb + 38], t: "lo real" }] });
    cuenta(c.raiz, `= ${dato(m1, fijo(f, 2))} × (${dato(m2, fijo(100 * d, 0))} − ${dato(m3, fijo(100 * u, 0))}) = <b>${num(sesgo, 2)}</b>`);
    nota.textContent = `La encuesta diría ${pct(d)} con ±${fijo(100 * mg, 1)}, y lo real es ${pct(re, 1)}. ${Math.abs(sesgo) < 0.05 ? (f ? "Falta gente y no hay sesgo, porque los que faltan se parecen a los demás." : "Nadie falta en la lista.") : `El sesgo es de ${num(sesgo, 1)} puntos${Math.abs(sesgo) > 100 * mg ? ", más que el margen: el intervalo ni siquiera toca el valor real." : ". Pasar a más entrevistas no lo baja."}`}`;
  };
  c.dibuja(pinta);
};

/** Un croquis de manzana partido en segmentos. */
export const segmentos: Figura = (c) => {
  let k = 3, m = 12, sem = 4;
  const TOT = 360, s = svg(c.raiz, "Viviendas de una manzana, el segmento sorteado y las elegidas"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Segmentos", letra: "s_i", min: 1, max: 6, paso: 1, valor: k, alMover: (v) => { k = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Viviendas elegidas", letra: "m", min: 6, max: 24, paso: 3, valor: m, alMover: (v) => { m = v; pinta(); } });
  boton(fila(c.raiz), "Otro sorteo", () => { sem++; pinta(); }, true);
  const pinta = () => {
    const W = s.ancho(), cols = W < 520 ? 24 : 36, fil = TOT / cols, u = W / cols, H = fil * u, L = TOT / k, r = azar(sem * 13), sale = Math.floor(r() * k), van = new Set<number>(); while (van.size < m) van.add(sale * L + Math.floor(r() * L));
    // Las viviendas se numeran por columnas, para que cada segmento sea un pedazo seguido.
    const casa = (j: number): P2 => [Math.floor(j / fil) * u, (j % fil) * u], d = [...Array(TOT).keys()].map((j) => { const [x, y] = casa(j), en = Math.floor(j / L) === sale; return rec(x + 1.5, y + 1.5, u - 3, u - 3, van.has(j) ? C.muestra : C.poblacion, `stroke="${C.tinta}" stroke-width="1.2"${en ? "" : ' opacity=".35"'}`); }).join("") + Array.from({ length: k - 1 }, (_, i) => { const x = Math.round(((i + 1) * L) / fil) * u; return lin([x, -8], [x, H + 8], C.tinta, 3); }).join("");
    const a = casa([...van].sort((x, y) => (y % fil) - (x % fil))[0]), p = 0.25 * (1 / k) * (m / L);
    pon(s, W, H + 8, d, { arriba: [{ q: [((sale + 0.5) * L / fil) * u, 0], t: k > 1 ? "el segmento sorteado: solo aquí se lista" : "se lista toda la manzana" }], abajo: [{ q: [a[0] + u / 2, a[1] + u], t: "viviendas elegidas" }] });
    cuenta(c.raiz, `= 0.25 × 1/${dato(m1, k)} × ${dato(m2, m)}/${L} = <b>${fijo(p, 5)}</b>`);
    nota.textContent = `La manzana salió con probabilidad 0.25 y tiene ${TOT} viviendas. ${k > 1 ? `Se listan ${L} en vez de ${TOT}.` : "Hay que listarlas todas."} Cada elegida pesa ${fijo(1 / p, 0)}. ${k > 1 ? `Sin contar el sorteo del segmento diría ${fijo(1 / p / k, 0)}, y el total saldría ${k} veces más chico.` : ""}`;
  };
  c.dibuja(pinta);
};

/** Doce casas con sus adultos: uno por casa. */
export const personaHogar: Figura = (c) => {
  let que = "grandes", sem = 2;
  const M = [1, 1, 1, 2, 2, 2, 2, 3, 3, 4, 4, 5], USA: Record<string, number[]> = { grandes: [0, 0, 0, 0, 1, 1, 1, 2, 2, 3, 3, 4], igual: [1, 0, 1, 1, 1, 1, 1, 1, 2, 2, 2, 2], chicas: [1, 1, 1, 2, 1, 1, 1, 1, 1, 1, 0, 0] };
  const s = svg(c.raiz, "Doce casas, sus adultos y el que se entrevista en cada una"), nota = dice(c.raiz);
  elige(c.raiz, [["grandes", "Más uso en casas grandes"], ["igual", "Sin relación con el tamaño"], ["chicas", "Más uso en casas chicas"]], que, (v) => { que = v; pinta(); });
  boton(fila(c.raiz), "Otro sorteo", () => { sem++; pinta(); }, true);
  const pinta = () => {
    const W = s.ancho(), U = USA[que], r = azar(sem * 17), ele = M.map((m) => Math.floor(r() * m)), w = W / 12, alto = 5 * 26 + 8, tot = M.reduce((a, b) => a + b), si = U.reduce((a, b) => a + b) / tot, sin = M.reduce((a, m, i) => a + U[i] / m, 0) / 12, con = si;
    const rad = Math.min(10, w / 2 - 3), d = M.map((m, i) => rec(i * w + 2, alto - m * 26 - 6, w - 4, m * 26 + 6, C.poblacion, filete) + Array.from({ length: m }, (_, k) => { const y = alto - 16 - k * 26, usa = k < U[i]; return circ((i + 0.5) * w, y, rad, usa ? C.muestra : C.poblacion, `stroke="${C.tinta}" stroke-width="1.6"`) + (k === ele[i] ? circ((i + 0.5) * w, y, rad + 2.5, "none", `stroke="${C.estimacion}" stroke-width="4"`) : ""); }).join("")).join("");
    const X = (v: number) => v * W, fl = (y: number, v: number, t: string) => txt(0, y - 8, t, { w: 600 }) + txt(W, y - 8, pct(v), { a: "end", w: 600 }) + rec(0, y, W, 20, C.poblacion, filete) + rec(0, y, X(v), 20, C.estimacion), y1 = alto + 44, y2 = y1 + 54;
    pon(s, W, y2 + 24, d + fl(y1, sin, "Un voto por casa") + fl(y2, con, "Con peso por adultos") + real([X(si), y1 - 4], [X(si), y2 + 24], 3), { arriba: [{ q: [0.5 * w, alto - 34], t: "vive solo: sale seguro" }, { q: [11.5 * w, alto - 138], t: "uno de cinco" }], abajo: [{ q: [X(si), y2 + 24], t: "personas que usan la posta" }] });
    const lee = M.reduce((a, m, i) => a + (ele[i] < U[i] ? m : 0), 0);
    nota.textContent = `En promedio, sin pesos sale ${pct(sin)} y lo real es ${pct(si)}. ${Math.abs(sin - si) < 0.02 ? "Aquí el tamaño de la casa no importa y casi no hay sesgo." : sin < si ? "Las casas grandes usan más la posta y cuentan de menos." : "Las casas chicas usan más la posta y cuentan de más."} En este sorteo, con pesos, sale ${pct(lee / tot)}: ${ele.filter((e, i) => e < U[i]).length} de 12 entrevistados la usan.`;
  };
  c.dibuja(pinta);
};

/** El mismo dinero repartido entre la pregunta corta y la larga. */
export const dosFases: Figura = (c) => {
  let f1 = 0.5, f2 = 0.1, cc = 4;
  const DIN = 29600, A = 576, s = svg(c.raiz, "Muestra de cada fase y error estándar con el mismo dinero"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Pasan, del grupo que buscas", min: 0.05, max: 1, paso: 0.05, valor: f1, formato: (v) => pct(v), alMover: (v) => { f1 = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Pasan, de los demás", min: 0.05, max: 1, paso: 0.05, valor: f2, formato: (v) => pct(v), alMover: (v) => { f2 = v; pinta(); } });
  const m3 = mando(g, { rotulo: "Costo de la pregunta corta, en soles", min: 1, max: 50, paso: 1, valor: cc, alMover: (v) => { cc = v; pinta(); } });
  casos([m1, m2, m3], [["Caso del ejemplo", [0.5, 0.1, 4]], ["Todos a la entrevista larga", [1, 1, 4]], ["Pregunta corta cara", [0.5, 0.1, 40]]]);
  const pinta = () => {
    const n = DIN / (cc + 60 * (0.2 * f1 + 0.8 * f2)), v = (836 + 180 * (1 / f1 - 1) + 80 * (1 / f2 - 1)) / n, ee = Math.sqrt(v), uno = Math.sqrt(836 / (DIN / 60)), W = s.ancho(), H = 178, esc = W / Math.max(n, 2400), a = 0.2 * n * esc, b = 0.8 * n * esc, tope = Math.max(3, ee * 1.1), Z = (x: number) => (x / tope) * (W - 70);
    const d = rec(0, 2, a, 52, C.poblacion, filete) + rec(a, 2, b, 52, C.poblacion, filete) + rec(0, 2 + 52 * (1 - f1), a, 52 * f1, C.muestra) + rec(a, 2 + 52 * (1 - f2), b, 52 * f2, C.muestra) + txt(0, 74, `Pregunta corta: ${fijo(n, 0)} hogares`, { w: 600 })
      + txt(0, 106, "Error estándar, en soles", { w: 600 }) + rec(0, 116, Z(ee), 22, C.estimacion) + txt(Z(ee) + 8, 133, fijo(ee, 2), { w: 600 }) + rec(0, 146, Z(uno), 22, C.claro, filete) + txt(Z(uno) + 8, 163, `${fijo(uno, 2)}`, { w: 600 });
    pon(s, W, H, d, { arriba: [{ q: [a / 2, 2], t: "el grupo que buscas" }, { q: [a + b * 0.7, 54 - 52 * f2], t: "en negro, los que pasan a la larga" }], abajo: [{ q: [Z(uno) * 0.6, 168], t: "con una sola fase y el mismo dinero" }] });
    const o = (S: number) => S * Math.sqrt(cc / 60 / A);
    nota.textContent = `Con 29 600 soles, ${fijo(n, 0)} hogares contestan la corta y ${fijo(n * (0.2 * f1 + 0.8 * f2), 0)}, la larga. El error es ${fijo(ee, 2)} soles, ${ee < uno ? "menor" : "mayor"} que ${fijo(uno, 2)}, el de una sola fase. Lo que más conviene es pasar al ${pct(Math.min(1, o(30)))} y al ${pct(Math.min(1, o(10)))}.`;
  };
  c.dibuja(pinta);
};

/** Dos padrones que se superponen y tres maneras de sumar. */
export const marcoDoble: Figura = (c) => {
  let t = 0.5, tr = 0.35, sem = 3;
  const N = 2000, s = svg(c.raiz, "Dos listas que se superponen y el total que da cada manera de sumar"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Cuánto se le cree a la lista A", letra: "θ", min: 0, max: 1, paso: 0.1, valor: t, formato: (v) => fijo(v, 1), alMover: (v) => { t = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Personas que están en las dos", min: 0, max: 0.8, paso: 0.05, valor: tr, formato: (v) => pct(v), alMover: (v) => { tr = v; pinta(); } });
  casos([m1, m2], [["Mitad y mitad", [0.5, 0.35]], ["Solo la lista A decide", [1, 0.35]], ["Casi las mismas personas", [0.5, 0.8]]]);
  boton(fila(c.raiz), "Otra encuesta", () => { sem++; pinta(); }, true);
  const pinta = () => {
    const W = s.ancho(), so = (1 - tr) / 2, r = azar(sem * 23), LA = (so + tr) * N, nA = 200, nB = 200, saca = (n: number, parte: number) => { let k = 0; for (let i = 0; i < n; i++) if (r() < parte) k++; return k; }, abA = saca(nA, (tr * N) / LA), abB = saca(nB, (tr * N) / LA), w = LA / 200;
    const suma = 2 * LA, junto = (nA - abA) * w + (nB - abB) * w + (t * abA + (1 - t) * abB) * w, X = (v: number) => (v / (1.9 * N)) * W, P = (v: number) => v * W;
    const fl = (y: number, v: number, q: string) => txt(0, y - 8, q, { w: 600 }) + rec(0, y, X(v), 22, C.estimacion) + txt(Math.min(X(v) + 10, W), y - 8, num(Math.round(v)), { a: X(v) + 10 > W - 50 ? "end" : "start", w: 600 });
    pon(s, W, 214, rec(P(0), 0, P(so + tr), 30, C.poblacion, filete) + rec(P(so), 38, P(so + tr), 30, C.poblacion, filete) + rec(P(so), 0, P(tr), 30, C.claro, filete) + rec(P(so), 38, P(tr), 30, C.claro, filete) + txt(8, 20, "Lista A", { w: 600 }) + txt(W - 8, 58, "Lista B", { a: "end", w: 600 }) + fl(112, suma, "Suma de las dos listas") + fl(172, junto, "Con el peso corregido") + real([X(N), 104], [X(N), 200], 3), { arriba: tr > 0 ? [{ q: [P(so + tr / 2), 0], t: "están en las dos" }] : undefined, abajo: [{ q: [X(N), 202], t: "personas reales" }] });
    nota.textContent = `Son ${N} personas. Sumar las dos listas da ${num(Math.round(suma))}: cuenta dos veces a las ${num(Math.round(tr * N))} que están en ambas. Con los pesos corregidos, esta encuesta da ${num(Math.round(junto))}. ${t === 0 || t === 1 ? "Solo una de las muestras decide sobre los de ambas listas." : "Cualquier reparto acierta en promedio."}`;
  };
  c.dibuja(pinta);
};

/** Margen del cambio según cuánta gente se repite. */
export const rondas: Figura = (c) => {
  let P = 0, ro = 0.6, sem = 1;
  const n = 1200, s = svg(c.raiz, "Resultado de dos rondas y margen de la diferencia"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Personas que se repiten", letra: "P", min: 0, max: 1, paso: 0.05, valor: P, formato: (v) => pct(v), alMover: (v) => { P = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Parecido entre sus dos respuestas", letra: "ρ", min: 0, max: 0.95, paso: 0.05, valor: ro, formato: (v) => fijo(v, 2), alMover: (v) => { ro = v; pinta(); } });
  casos([m1, m2], [["Gente nueva", [0, 0.6]], ["Tres de cada cuatro", [0.75, 0.6]], ["La misma gente", [1, 0.6]]]);
  boton(fila(c.raiz), "Veinte encuestas más", () => { sem++; pinta(); }, true);
  const pinta = () => {
    const W = s.ancho(), v1 = (1.5 * 0.42 * 0.58) / n, v2 = (1.5 * 0.38 * 0.62) / n, ee = 100 * Math.sqrt(v1 + v2 - 2 * P * ro * Math.sqrt(v1 * v2)), r = azar(sem * 29), normal = () => Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(2 * Math.PI * r()), D = Array.from({ length: 20 }, () => -4 + ee * normal()), X = (v: number) => ((Math.max(-14, Math.min(6, v)) + 14) / 20) * (W - 12) + 6, H = 20 * 11 + 42;
    let ven = 0;
    const d = D.map((x, i) => { const ve = x + 1.96 * ee < 0; ven += ve ? 1 : 0; return lin([X(x - 1.96 * ee), 10 + i * 11], [X(x + 1.96 * ee), 10 + i * 11], ve ? C.estimacion : C.tinta, ve ? 5 : 2.4) + circ(X(x), 10 + i * 11, 3.6, ve ? C.poblacion : C.muestra, ve ? `stroke="${C.estimacion}" stroke-width="2"` : ""); }).join("");
    pon(s, W, H, lin([X(0), 0], [X(0), H - 32], C.tinta, 2, CORTADA) + d + real([X(-4), 0], [X(-4), H - 32], 3) + [-12, -8, -4, 0, 4].map((v) => txt(X(v), H - 12, v > 0 ? `+${v}` : num(v), { a: "middle" })).join(""), { arriba: [{ q: [X(-4), 0], t: "el cambio real" }, { q: [X(0), 0], t: "sin cambio" }], abajo: [{ q: [X(D[19]), 10 + 19 * 11 + 6], t: "cada línea, dos encuestas comparadas" }] });
    nota.textContent = `La aprobación bajó 4 puntos de verdad. El margen del cambio es ±${fijo(1.96 * ee, 1)}${P * ro ? `, con la varianza multiplicada por 1 − ${fijo(P, 2)} × ${fijo(ro, 2)} = ${fijo(1 - P * ro, 2)}` : ""}. De 20 pares de encuestas, ${ven} ${ven === 1 ? "distingue" : "distinguen"} la baja, en azul. ${P * ro > 0.4 ? "Repetir gente hace que se note mucho más." : P === 0 ? "Repite a una parte de la gente y mira cómo se angostan." : ""}`;
  };
  c.dibuja(pinta);
};

/** Visitas y personas en un mes de mercado. */
export const puntos: Figura = (c) => {
  let v = 4, a = 0.8, b = 0.5;
  const s = svg(c.raiz, "Las visitas de veinte compradores y el porcentaje conforme según se cuente"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Visitas al mes de los frecuentes", letra: "v_i", min: 1, max: 12, paso: 1, valor: v, alMover: (x) => { v = x; pinta(); } });
  const m2 = mando(g, { rotulo: "Conformes entre los frecuentes", min: 0, max: 1, paso: 0.1, valor: a, formato: (x) => pct(x), alMover: (x) => { a = x; pinta(); } });
  const m3 = mando(g, { rotulo: "Conformes entre los de una vez", min: 0, max: 1, paso: 0.1, valor: b, formato: (x) => pct(x), alMover: (x) => { b = x; pinta(); } });
  casos([m1, m2, m3], [["Cuatro visitas", [4, 0.8, 0.5]], ["Clientes de casi todos los días", [12, 0.8, 0.5]], ["Todos van igual", [1, 0.8, 0.5]]]);
  const pinta = () => {
    const W = s.ancho(), u = W / 20, r = Math.min(u / 2 - 2, 9), alto = 12 * (2 * r + 2), vis = (v * a + b) / (v + 1), per = (a + b) / 2, X = (x: number) => x * W;
    const d = [...Array(20).keys()].map((i) => { const fr = i < 10, veces = fr ? v : 1, con = fr ? i < 10 * a : i - 10 < 10 * b; return Array.from({ length: veces }, (_, k) => circ((i + 0.5) * u, alto - r - k * (2 * r + 2), r, con ? C.muestra : C.poblacion, `stroke="${C.tinta}" stroke-width="1.6"`)).join(""); }).join("") + lin([0, alto + 3], [W, alto + 3], C.tinta, 2);
    const fl = (y: number, x: number, t: string) => txt(0, y - 8, t, { w: 600 }) + txt(W, y - 8, pct(x), { a: "end", w: 600 }) + rec(0, y, W, 20, C.poblacion, filete) + rec(0, y, X(x), 20, C.estimacion);
    pon(s, W, alto + 122, d + fl(alto + 42, vis, "De cada 100 visitas") + fl(alto + 96, per, "De cada 100 personas"), { arriba: [{ q: [5 * u, alto - v * (2 * r + 2)], t: "van seguido: muchas visitas" }, { q: [15 * u, alto - 2 * r - 2], t: "van una vez" }] });
    nota.textContent = `Veinte compradores hacen ${10 * v + 10} visitas; cada punto es una y en negro van las conformes. Una encuesta a la salida diría ${pct(vis)}, porque sortea visitas. De las personas, está conforme el ${pct(per)}. ${v === 1 ? "Si todos van igual, las dos cifras coinciden." : a === b ? "Los dos grupos opinan igual, así que da lo mismo." : `Cada respuesta frecuente se divide entre ${v}.`}`;
  };
  c.dibuja(pinta);
};

const comb = (n: number, k: number) => { let r = 1; for (let i = 1; i <= k; i++) r = (r * (n - k + i)) / i; return r; };
/** Probabilidad de pasar según la cobertura real. */
export const lotes: Figura = (c) => {
  let n = 19, d = 13, p = 0.65;
  const s = svg(c.raiz, "Probabilidad de que una zona pase la regla según su cobertura real"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Cobertura real de la zona", letra: "p", min: 0.2, max: 1, paso: 0.01, valor: p, formato: (v) => pct(v), alMover: (v) => { p = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Personas por zona", letra: "n", min: 5, max: 60, paso: 1, valor: n, alMover: (v) => { n = v; if (d > n) { d = n; m3.pon(d); } pinta(); } });
  const m3 = mando(g, { rotulo: "Mínimo que debe cumplir", letra: "d", min: 1, max: 60, paso: 1, valor: d, alMover: (v) => { d = Math.min(v, n); if (d !== v) m3.pon(d); pinta(); } });
  casos([m1, m2, m3], [["Regla de 13 de 19", [0.65, 19, 13]], ["Zona en la meta", [0.8, 19, 13]], ["El triple de personas", [0.65, 57, 38]]]);
  const f = (q: number) => { let a = 0; for (let x = d; x <= n; x++) a += comb(n, x) * q ** x * (1 - q) ** (n - x); return Math.min(1, a); };
  const pinta = () => {
    const W = s.ancho(), H = 250, izq = 46, X = (q: number) => izq + ((q - 0.2) / 0.8) * (W - izq - 10), Y = (v: number) => 200 - v * 185, y = f(p), qs = [...Array(81).keys()].map((i) => 0.2 + i / 100);
    const dib = rec(X(0.5), 15, X(0.8) - X(0.5), 185, "rgba(255,255,255,.55)") + [0, 0.25, 0.5, 0.75, 1].map((v) => lin([izq, Y(v)], [W - 10, Y(v)], v ? SUAVE : C.tinta, v ? 1 : 2) + txt(izq - 6, Y(v) + 5, num(100 * v), { a: "end", t: 14 })).join("") + quebrada(qs.map((q) => [X(q), Y(f(q))] as P2), C.estimacion, 5) + lin([X(p), Y(0)], [X(p), Y(y)], C.tinta, 2, CORTADA) + circ(X(p), Y(y), 8, C.muestra, 'stroke="#fff" stroke-width="2"') + [0.2, 0.5, 0.8, 1].map((q) => txt(X(q), 220, pct(q), { a: q === 1 ? "end" : "middle" })).join("") + txt((izq + W) / 2, 242, "cobertura real de la zona", { a: "middle", t: 14 });
    pon(s, W, H, dib, { ry: "% de veces que pasa", izq, arriba: [{ q: [X(0.58), Y(0.93)], t: "zona gris, entre 50 y 80 %" }] });
    nota.textContent = `Una zona con ${pct(p)} de cobertura pasa el ${pct(y)} de las veces si se pide ${d} de ${n}. ${y > 0.25 && y < 0.75 ? "El resultado depende sobre todo del azar." : ""} Una con 80 % se reprueba ${pct(1 - f(0.8))} de las veces y una con 50 % pasa por error ${pct(f(0.5))}.`;
  };
  c.dibuja(pinta);
};

/** Una plaza contada dos veces. */
export const captura: Figura = (c) => {
  let p1 = 0.4, p2 = 0.35, dep = 1, sem = 6;
  const N = 200, s = svg(c.raiz, "Doscientas personas, las vistas en cada conteo y el total estimado"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Vistos en el primer conteo", min: 0.1, max: 0.8, paso: 0.05, valor: p1, formato: (v) => pct(v), alMover: (v) => { p1 = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Vistos en el segundo conteo", min: 0.1, max: 0.8, paso: 0.05, valor: p2, formato: (v) => pct(v), alMover: (v) => { p2 = v; pinta(); } });
  const m3 = mando(g, { rotulo: "Veces más probable salir en los dos", letra: "φ", min: 0.5, max: 2, paso: 0.1, valor: dep, formato: (v) => fijo(v, 1), alMover: (v) => { dep = v; pinta(); } });
  casos([m1, m2, m3], [["Conteos independientes", [0.4, 0.35, 1]], ["Salen los mismos", [0.4, 0.35, 1.8]], ["Muy pocos vistos", [0.15, 0.15, 1]]]);
  boton(fila(c.raiz), "Otros dos conteos", () => { sem++; pinta(); }, true);
  const pinta = () => {
    // Quien salió en el primero vuelve a salir con otra probabilidad; en total sale la misma parte.
    const a = Math.max(0, p2 - (1 - p1), Math.min(1, p2 * dep) * p1) / p1, si = Math.min(1, a), no = Math.max(0, Math.min(1, (p2 - p1 * si) / (1 - p1))), r = azar(sem * 37), V = Array.from({ length: N }, () => { const x = r() < p1; return [x, r() < (x ? si : no)] as const; });
    const n1 = V.filter((v) => v[0]).length, n2 = V.filter((v) => v[1]).length, m = V.filter((v) => v[0] && v[1]).length, est = ((n1 + 1) * (n2 + 1)) / (m + 1) - 1, vis = n1 + n2 - m, fi = si / p2;
    const W = s.ancho(), cols = W < 520 ? 20 : 25, u = W / cols, R = Math.min(u / 2 - 2, 9), paso = 2 * R + 5, alto = (N / cols) * paso, tope = Math.max(400, est * 1.08), X = (v: number) => (v / tope) * W, y = alto + 40;
    const lug = (i: number): P2 => [((i % cols) + 0.5) * u, (Math.floor(i / cols) + 0.5) * paso], d = V.map(([x, z], i) => { const [cx, cy] = lug(i); return circ(cx, cy, R, x && z ? C.estimacion : x ? C.muestra : C.poblacion, `stroke="${z ? C.estimacion : C.tinta}" stroke-width="${z ? 3.6 : 1.4}"${x || z ? "" : ' opacity=".45"'}`); }).join("");
    const rep = V.findIndex((v) => v[0] && v[1]), nunca = V.findIndex((v, i) => !v[0] && !v[1] && i % cols > cols / 2);
    pon(s, W, y + 28, d + txt(0, y - 10, "Total estimado", { w: 600 }) + rec(0, y, X(est), 24, C.estimacion) + rec(0, y, X(vis), 24, C.muestra) + real([X(N), y - 6], [X(N), y + 30], 3), { arriba: [rep >= 0 && { q: [lug(rep)[0], lug(rep)[1] - R], t: "en azul, vistos las dos veces" }, nunca >= 0 && { q: [lug(nunca)[0], lug(nunca)[1] - R], t: "pálidos, nunca vistos" }], abajo: [{ q: [X(vis / 2), y + 24], t: "vistos al menos una vez" }, { q: [X(N), y + 30], t: "los que son" }] });
    nota.textContent = `El primer conteo ve a ${n1}, el segundo a ${n2} y ${m} se repiten. La cuenta da ${fijo(est, 0)} y son ${N}. ${fi > 1.15 ? `Salen los mismos en los dos, así que en promedio daría ${fijo(N / fi, 0)}.` : fi < 0.87 ? `Quien salió en uno evita el otro, y en promedio daría ${fijo(N / fi, 0)}.` : m < 8 ? "Con tan pocos repetidos, el resultado salta mucho de un intento a otro." : "Repite los conteos y mira cuánto se mueve."}`;
  };
  c.dibuja(pinta);
};

/** Muchas muestras: el promedio simple y el corregido con un dato conocido. */
export const estimadorRegresion: Figura = (c) => {
  let ro = 0.8, n = 25, sem = 3;
  const N = 200, MU = 48, s = svg(c.raiz, "Colegios de la población y de la muestra, y el promedio de ochenta muestras sin corregir y corregido"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Correlación con el dato conocido", min: 0, max: 0.95, paso: 0.05, valor: ro, formato: (v) => fijo(v, 2), alMover: (v) => { ro = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Colegios en la muestra", min: 10, max: 100, paso: 5, valor: n, alMover: (v) => { n = v; pinta(); } });
  casos([m1, m2], [["Dato muy útil", [0.8, 25]], ["Dato casi inútil", [0.2, 25]], ["Más colegios", [0.2, 70]]]);
  boton(fila(c.raiz), "Otra muestra", () => { sem++; pinta(); }, true);
  const r0 = azar(221), nor = () => Math.sqrt(-2 * Math.log(1 - r0())) * Math.cos(2 * Math.PI * r0()), limpia = (v: number[]) => { const m = v.reduce((a, b) => a + b, 0) / N, d = Math.sqrt(v.reduce((a, b) => a + (b - m) ** 2, 0) / N); return v.map((x) => (x - m) / d); };
  const Z = limpia(Array.from({ length: N }, nor)), U0 = Array.from({ length: N }, nor), k0 = U0.reduce((a, b, i) => a + b * Z[i], 0) / N, U = limpia(U0.map((u, i) => u - k0 * Z[i]));
  const pinta = () => {
    const X0 = Z.map((z) => 300 + 60 * z), Y0 = Z.map((z, i) => MU + 12 * (ro * z + Math.sqrt(1 - ro * ro) * U[i])), B = (12 * ro) / 60, saca = (q: number) => { const r = azar(q * 97); return [...Array(N).keys()].map((i) => [r(), i]).sort((a, b) => a[0] - b[0]).slice(0, n).map((x) => x[1]); }, med = (v: number[], S: number[]) => S.reduce((a, i) => a + v[i], 0) / S.length;
    const mu = saca(sem), van = new Set(mu), xm = med(X0, mu), ym = med(Y0, mu), yr = ym + B * (300 - xm), T = Array.from({ length: 80 }, (_, i) => { const S = saca(1000 + i), a = med(Y0, S); return [a, a + B * (300 - med(X0, S))]; });
    const W = s.ancho(), iz = 40, H = 190, X = (v: number) => iz + ((Math.max(140, Math.min(460, v)) - 140) / 320) * (W - iz - 6), Y = (v: number) => H - ((Math.max(12, Math.min(84, v)) - 12) / 72) * H, P = (v: number) => ((Math.max(40, Math.min(56, v)) - 40) / 16) * W, y1 = H + 82, y2 = y1 + 62;
    const tira = (y: number, k: 0 | 1, t: string) => txt(0, y - 16, t, { w: 600 }) + T.map((v) => circ(P(v[k]), y, 5, C.estimacion, 'fill-opacity=".45"')).join("") + circ(P(k ? yr : ym), y, 8, C.muestra, 'stroke="#fff" stroke-width="2"');
    const d = [20, 50, 80].map((v) => txt(iz - 6, Y(v) + 5, v, { a: "end", t: 14 })).join("") + lin([iz, 0], [iz, H], C.tinta, 1.5) + lin([iz, H], [W, H], C.tinta, 1.5) + [200, 300, 400].map((v) => txt(X(v), H + 20, v, { a: "middle", t: 14 })).join("") + txt(W, H + 40, "alumnos del colegio", { a: "end", t: 14 }) + lin([X(300), 0], [X(300), H], C.tinta, 1.6, CORTADA) + X0.map((x, i) => (van.has(i) ? "" : circ(X(x), Y(Y0[i]), 3.6, C.poblacion, `stroke="${C.tinta}" stroke-width="1"`))).join("") + mu.map((i) => circ(X(X0[i]), Y(Y0[i]), 5.5, C.muestra, 'stroke="#fff" stroke-width="1"')).join("") + lin([X(150), Y(MU + B * -150)], [X(450), Y(MU + B * 150)], C.estimacion, 4)
      + tira(y1, 0, "Promedio simple, 80 muestras") + tira(y2, 1, "Promedio corregido, las mismas") + real([P(MU), y1 - 11], [P(MU), y1 + 14], 3) + real([P(MU), y2 - 11], [P(MU), y2 + 14], 3) + lin([0, y2 + 18], [W, y2 + 18], C.tinta, 1.5) + [40, 44, 48, 52, 56].map((v) => txt(P(v), y2 + 38, v, { a: v === 40 ? "start" : v === 56 ? "end" : "middle", t: 14 })).join("");
    pon(s, W, y2 + 42, d, { ry: "gasto en agua", izq: iz, arriba: [{ q: [X(300), 0], t: "promedio real de alumnos" }] });
    const dif = xm - 300, e = (1 - n / N) ** 0.5 * 12 / Math.sqrt(n);
    nota.textContent = `Esta muestra tiene ${fijo(Math.abs(dif), 0)} alumnos ${dif > 0 ? "de más" : "de menos"} por colegio. El promedio pasa de ${fijo(ym, 1)} a ${fijo(yr, 1)}, y lo real es ${MU}. El error estándar baja de ${fijo(e, 2)} a ${fijo(e * Math.sqrt(1 - ro * ro), 2)}. ${ro < 0.3 ? "Con una correlación así, el dato casi no ayuda." : ""}`;
  };
  c.dibuja(pinta);
};

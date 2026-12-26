import { azar, combina, fijo, media, num, S2, sortea, suma, type Azar } from "../comun/numeros";
import { ciudad3d, DISTRITOS, EE, GASTO, manzana, MU, TODOS } from "./ciudad3d";
import { apunta, boton, C, casos, circ, cuenta, dato, dice, el, elige, fila, filete, lin, mando, montana, NOMBRE, real, rec, svg, txt, type Figura } from "./kit";

const LETRAS = "ABCD", CASAS = [2, 4, 6, 8], pct = (v: number) => `${Math.round(v * 100)} %`;
const frac = (v: number) => ({ 0: "0", 0.25: "1/4", 0.5: "1/2", 1: "1" } as Record<string, string>)[v] ?? (Math.abs(v - 1 / 3) < 1e-6 ? "1/3" : Math.abs(v - 2 / 3) < 1e-6 ? "2/3" : num(v));

/** Cuatro diseños sobre las cuatro casas: la lista de muestras que pueden salir. */
export const inclusion: Figura = (c) => {
  const D: Record<string, { m: number[][]; t: string }> = {
    simple: { m: combina([0, 1, 2, 3], 2), t: "Las seis parejas pueden salir. Es una muestra aleatoria simple." },
    estratos: { m: [[0, 2], [0, 3], [1, 2], [1, 3]], t: "Una casa de cada calle. A y B nunca salen juntas, y aun así cada casa tiene 1/2, igual que en la muestra simple." },
    salto: { m: [[0, 2], [1, 3]], t: "Una de cada dos, empezando al azar. Solo hay dos muestras posibles y cada casa sigue teniendo 1/2." },
    fija: { m: [[0, 3], [1, 3], [2, 3]], t: "D entra siempre y se elige al azar una de las otras tres. Las probabilidades ya no son iguales, y suman 2, que es el tamaño de la muestra." },
  };
  let que = "simple", ve = -1;
  elige(c.raiz, [["simple", "Cualquier pareja"], ["estratos", "Una de cada calle"], ["salto", "Una de cada dos"], ["fija", "D entra siempre"]], que, (v) => { que = v; ve = -1; pinta(); }, "Diseño");
  const s = svg(c.raiz, "Muestras posibles y probabilidad de cada casa"), nota = dice(c.raiz), r = azar(3);
  boton(fila(c.raiz), "Sortear", () => { ve = Math.floor(r() * D[que].m.length); pinta(); }, true);
  const pinta = () => {
    const { m, t } = D[que], W = s.ancho(), corta = W < 640, h = 30, H = 6 * h + (corta ? 214 : 150), w = Math.min(90, (W - 100) / 4), x = (i: number) => 96 + i * w, d = 96 + 4 * w;
    const pi = [0, 1, 2, 3].map((i) => m.filter((z) => z.includes(i)).length / m.length);
    s.pon(W, H, [0, 1, 2, 3].map((i) => txt(x(i) + w / 2 - 5, 18, `Casa ${LETRAS[i]}`, { a: "middle", w: 600, t: w < 60 ? 14 : 15 })).join("") + m.map((z, k) => (k === ve ? rec(0, 28 + k * h, 96 + 4 * w, h - 4, C.poblacion) : "") + txt(6, 47 + k * h, `muestra ${k + 1}`, { t: 14, w: k === ve ? 700 : 500 }) + [0, 1, 2, 3].map((i) => rec(x(i) + w / 2 - 15, 31 + k * h, 20, 20, z.includes(i) ? C.muestra : "none", filete)).join("")).join("") + lin([0, 6 * h + 34], [96 + 4 * w, 6 * h + 34]) + txt(0, 6 * h + 90, "probabilidad", { t: 14, w: 600 }) + pi.map((p, i) => rec(x(i) + w / 2 - 27, 6 * h + 48, 44, 64, C.poblacion, filete) + rec(x(i) + w / 2 - 27, 6 * h + 48 + 64 * (1 - p), 44, 64 * p, C.estimacion) + txt(x(i) + w / 2 - 5, 6 * h + 138, frac(p), { a: "middle", t: 20, lectura: true })).join("")
      + (corta ? apunta([W / 2, H - 22], [x(1) + w / 2 - 5, 6 * h + 146], ["en qué parte de las filas", "sale esa casa"], { debajo: true }) : apunta([d + 14, 22], [x(3) + w / 2 + 14, 41 + h], ["cada fila es una", "muestra que puede salir"], { a: "start", curva: -0.15 }) + apunta([d + 14, 6 * h + 58], [x(3) + w / 2 + 24, 6 * h + 100], ["en qué parte de las", "filas sale esa casa"], { a: "start", curva: -0.15 })));
    nota.textContent = ve >= 0 ? `Salió la muestra ${ve + 1}: ${m[ve].map((i) => LETRAS[i]).join(" y ")}. ${t}` : t;
  };
  c.dibuja(pinta);
};

const porDistrito = (n: number[], r: Azar) => DISTRITOS.map((d, i) => sortea(d, n[i], r));

/** Sobremuestrear un distrito y corregir con pesos. */
export const pesoCiudad: Figura = (c) => {
  const REP: Record<string, number[]> = { parejo: [25, 25, 25, 25], cuatro: [10, 10, 10, 70], uno: [70, 10, 10, 10] };
  let que = "cuatro", con = false, sem = 1;
  elige(c.raiz, [["parejo", "25 en cada distrito"], ["cuatro", "70 en el más rico"], ["uno", "70 en el más pobre"]], que, (v) => { que = v; pinta(); }, "Reparto de las 100 entrevistas");
  const ciudad = ciudad3d(c, "La Ciudad con cien hogares elegidos, en negro."), s = svg(c.raiz, "Los cien hogares como barras; el ancho es el peso"), nota = dice(c.raiz), f = fila(c.raiz);
  const b = boton(f, "Aplicar los pesos", () => { con = !con; b.setAttribute("aria-pressed", String(con)); pinta(); }, true);
  b.setAttribute("aria-pressed", "false");
  boton(f, "Otras cien entrevistas", () => { sem++; pinta(); });
  const pinta = () => {
    const n = REP[que], g = porDistrito(n, azar(sem * 17)), todas = g.flat(), W = s.ancho(), H = 292, pie = H - 30, y = (v: number) => pie - v * 4.2, w = g.map((_, i) => (con ? 225 / n[i] : 9)), sinP = media(todas.map((i) => GASTO[i])), conP = suma(g.map((h, i) => (225 / n[i]) * suma(h.map((k) => GASTO[k])))) / 900;
    let x = 0;
    const foco = g.map((h) => h.length).indexOf((con ? Math.min : Math.max)(...n)), cx = ((suma(g.slice(0, foco).map((h, i) => h.length * w[i])) + (g[foco].length * w[foco]) / 2) / 900) * W;
    const barras = g.map((h, d) => { const a = x, z = [...h].sort((p, q) => GASTO[p] - GASTO[q]).map((k) => { const an = (w[d] / 900) * W, t = rec(x, y(GASTO[k]), an, pie - y(GASTO[k]), C.muestra, `stroke="${C.escena}" stroke-width="${an > 5 ? 1.2 : 0.5}"`); x += an; return t; }).join(""); return z + (x - a > 46 ? txt((a + x) / 2, H - 8, `distrito ${d + 1}`, { a: "middle", t: 14 }) : ""); }).join(""), e = con ? conP : sinP;
    ciudad.pon(todas);
    s.pon(W, H, barras + lin([0, pie], [W, pie]) + real([0, y(MU)], [W, y(MU)], 3) + lin([0, y(e)], [W, y(e)], C.estimacion, 5) + txt(4, y(e > MU ? e : MU) - 10, e > MU ? `promedio: ${fijo(e, 1)}` : `real: ${fijo(MU, 1)}`, { w: 600, halo: C.escena })
      + apunta([Math.max(100, Math.min(W - 100, cx)), 18], [cx, y(media(g[foco].map((k) => GASTO[k]))) - 26], con ? ["cada barra, tan ancha como", "los hogares que representa"] : que === "parejo" ? ["los cuatro distritos", "ocupan lo mismo"] : ["70 barras de un distrito:", "pesa de más"]));
    nota.textContent = `Sin peso, ${fijo(sinP, 1)}. Con peso, ${fijo(conP, 1)}. El real es ${fijo(MU, 1)}. ${con ? "Cada barra es tan ancha como los hogares que representa. Los cuatro distritos ocupan lo mismo, como en la ciudad." : que === "parejo" ? "Con el mismo número en cada distrito, los pesos son iguales y no cambian nada." : "Cada barra tiene el mismo ancho. El distrito con más entrevistas influye más de lo que le corresponde."}`;
  };
  c.dibuja(pinta);
};

/** Una sola casa sorteada estima el total. */
export const horvitz: Figura = (c) => {
  const P: Record<string, number[]> = { iguales: [0.25, 0.25, 0.25, 0.25], gasto: [0.1, 0.2, 0.3, 0.4], reves: [0.4, 0.3, 0.2, 0.1] };
  let que = "iguales", sale = -1;
  elige(c.raiz, [["iguales", "Iguales"], ["gasto", "Según el gasto"], ["reves", "Al revés"]], que, (v) => { que = v; sale = -1; pinta(); }, "Probabilidades");
  const s = svg(c.raiz, "Las cuatro casas y la estimación con cada una"), nota = dice(c.raiz), r = azar(8);
  boton(fila(c.raiz), "Sortear una casa", () => { const p = P[que]; let u = r(), i = 0; while (u > p[i] && i < 3) u -= p[i++]; sale = i; pinta(); }, true);
  const pinta = () => {
    const p = P[que], est = CASAS.map((v, i) => v / p[i]), W = s.ancho(), H = 376, w = W / 4, X = (v: number) => 14 + (v / 84) * (W - 28), ee = Math.sqrt(suma(est.map((e, i) => p[i] * (e - 20) ** 2))), y0 = H - 40;
    s.pon(W, H, CASAS.map((v, i) => rec(i * w + w * 0.24, 130 - v * 12, w * 0.52, v * 12, i === sale ? C.muestra : C.poblacion, filete) + txt(i * w + w / 2, 122 - v * 12, v, { a: "middle", t: 19, lectura: true }) + txt(i * w + w / 2, 150, `sale ${pct(p[i])}`, { a: "middle", t: 14 })).join("") + lin([0, 130], [W, 130]) + real([X(20), 232], [X(20), y0]) + txt(X(20) + (que === "gasto" ? -16 : 14), 240, "total real: 20", { w: 600, a: que === "gasto" ? "end" : "start" }) + lin([0, y0], [W, y0]) + est.map((e, i) => { const n = est.slice(0, i).filter((q) => Math.abs(q - e) < 0.01).length, R = 8 + 22 * Math.sqrt(p[i]) * 0.9; return circ(X(e), y0 - R - (n ? n * 24 : 0), que === "gasto" ? 11 : R, i === sale ? C.muestra : C.estimacion, i === sale ? "" : 'opacity=".9"') + txt(X(e), y0 - (que === "gasto" ? R : R) - (n ? n * 24 : 0) + 5, LETRAS[i], { a: "middle", color: "#fff", w: 600 }); }).join("") + [0, 20, 40, 60, 80].map((v) => txt(X(v), H - 14, v, { a: "middle" })).join("")
      + apunta([W * 0.02, 18], [W / 8, 77], W < 560 ? ["lo que gasta"] : ["lo que gasta la casa"], { a: "start" }) + apunta([W - 4, 184], [X(est[3]) + (que === "reves" ? 0 : 14), y0 - (que === "gasto" ? 104 : 30 + 26 * Math.sqrt(p[3]))], ["si sale D, dirías que el total", `es 8 entre ${num(p[3])}: ${num(est[3])}`], { a: "end", curva: que === "reves" ? 0.1 : -0.1 }));
    nota.textContent = `${sale >= 0 ? `Salió ${LETRAS[sale]}: ${CASAS[sale]} ÷ ${num(p[sale])} = ${num(est[sale], 1)}. ` : "Cada círculo es el total que se estimaría con esa casa. Su tamaño indica con qué frecuencia sale. "}Las cuatro estimaciones promedian 20 con sus probabilidades. El error estándar es ${num(ee, 1)}.`;
  };
  c.dibuja(pinta);
};

/** Muestra simple contra muestra por distritos. */
export const estratosCiudad: Figura = (c) => {
  let que = "distrito", sem = 1;
  const r0 = azar(4), azarG = sortea(TODOS, 900, r0), GR: Record<string, number[][]> = { distrito: DISTRITOS, azar: [0, 1, 2, 3].map((i) => azarG.slice(i * 225, i * 225 + 225)) };
  elige(c.raiz, [["distrito", "Estratos: los distritos"], ["azar", "Estratos armados al azar"]], que, (v) => { que = v; pinta(); });
  const ciudad = ciudad3d(c, "La Ciudad con 25 hogares elegidos en cada estrato."), s = svg(c.raiz, "Montaña de promedios con muestra simple y con estratos"), nota = dice(c.raiz);
  boton(fila(c.raiz), NOMBRE.otraMuestra, () => { sem++; pinta(); }, true);
  const pinta = () => {
    const g = GR[que], r = azar(sem * 13);
    ciudad.pon(g.flatMap((h) => sortea(h, 25, r)));
    const q = azar(5), A = [...Array(700)].map(() => media(sortea(TODOS, 100, q).map((i) => GASTO[i]))), B = [...Array(700)].map(() => media(g.flatMap((h) => sortea(h, 25, q)).map((i) => GASTO[i]))), W = s.ancho(), h = 118, lo = MU - 3.2, hi = MU + 3.2, X = (v: number) => ((v - lo) / (hi - lo)) * W, cas = Math.round(W / 9), M = (v: number[], y: number, t: string, col: string) => `<g transform="translate(0 ${y})">${montana(v, { w: W, h, lo, hi, casillas: cas, color: col, pie: 2, minimo: 78 })}${lin([0, h - 2], [W, h - 2])}${txt(0, 18, t, { w: 600, halo: C.escena })}</g>`;
    const Vh = suma(g.map((z) => S2(z.map((i) => GASTO[i])))) / 4, ee = Math.sqrt(((1 - 1 / 9) * Vh) / 100);
    s.pon(W, 2 * h + 46, M(A, 0, "Simple", C.poblacion) + M(B, h + 14, "Por estratos", C.estimacion) + real([X(MU), 26], [X(MU), 2 * h + 12], 3) + [-2, -1, 1, 2].map((d) => txt(X(MU + d), 2 * h + 34, `${d > 0 ? "+" : "−"}${Math.abs(d)}`, { a: "middle" })).join("")
      + apunta([W - 4, 20], [X(MU + 1.15), 78], W < 560 ? ["ancha: el", "promedio varía"] : ["ancha: el promedio cambia", "mucho de un sorteo a otro"], { a: "end", curva: -0.1 }) + apunta([W - 4, h + 34], [X(MU + (que === "distrito" ? 0.75 : 1.15)), h + 92], que === "distrito" ? ["más angosta,", "con la misma gente"] : ["igual de ancha:", "no hay mejora"], { a: "end", curva: -0.1 }));
    nota.textContent = `Error estándar: ${fijo(EE(100), 2)} con muestra simple y ${fijo(ee, 2)} con estratos. ${que === "distrito" ? "Los distritos son distintos entre sí. Al fijar cuántos hogares salen de cada uno, esa diferencia deja de contar como error." : "Estos estratos no se distinguen entre sí. No hay diferencia que descontar, y el error casi no cambia."}`;
  };
  c.dibuja(pinta);
};

/** Cien entrevistas repartidas entre cuatro estratos. */
export const reparto: Figura = (c) => {
  const S = [2, 4, 6, 12], n = [25, 25, 25, 25], V = (m: number[]) => suma(m.map((k, i) => (1 / 16) * (1 - k / 225) * S[i] ** 2 / k)), ideal = [8, 17, 25, 50];
  const f = fila(c.raiz), s = svg(c.raiz, "Entrevistas y dispersión de cada estrato"), p = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const ms = S.map((_, i) => mando(g, { rotulo: `Entrevistas en ${LETRAS[i]}`, min: 2, max: 94, paso: 1, valor: 25, alMover: (v) => { cambia(i, v); } }));
  const cambia = (i: number, v: number) => { const otros = [0, 1, 2, 3].filter((j) => j !== i), queda = 100 - v, t = suma(otros.map((j) => n[j])); n[i] = v; let d = queda; otros.forEach((j, k) => { n[j] = k === 2 ? d : Math.max(2, Math.round((n[j] / t) * queda)); d -= n[j]; }); if (n[otros[2]] < 2) { const m = otros.reduce((a, b) => (n[a] > n[b] ? a : b)); n[m] -= 2 - n[otros[2]]; n[otros[2]] = 2; } pinta(); };
  const pone = (v: number[]) => { v.forEach((x, i) => (n[i] = x)); pinta(); };
  boton(f, "Proporcional", () => pone([25, 25, 25, 25]));
  boton(f, "Menor error", () => pone(ideal), true);
  const pinta = () => {
    ms.forEach((m, i) => m.pon(n[i]));
    const W = s.ancho(), G = W < 560 ? 0 : 34, H = 318 + G, Q = H - 48, w = W / 4, ee = Math.sqrt(V(n)), lado = Math.min(13, (w - 26) / 10);
    s.pon(W, H, `<g transform="translate(0 ${G})">` + S.map((sd, i) => { const x = i * w + 6; return txt(x, 18, `Estrato ${LETRAS[i]}`, { w: 600 }) + txt(x, 38, `S = ${sd}`, { t: 14 }) + lin([x, 56], [x + (sd / 12) * (w - 26), 56], C.poblacion, 10) + [...Array(n[i]).keys()].map((k) => rec(x + (k % 10) * lado, 76 + Math.floor(k / 10) * lado, lado - 2, lado - 2, C.muestra)).join(""); }).join("") + "</g>" + rec(0, Q - 34, (ee / 1.6) * W, 18, C.estimacion) + lin([(Math.sqrt(V(ideal)) / 1.6) * W, Q - 42], [(Math.sqrt(V(ideal)) / 1.6) * W, Q - 8], C.tinta, 3) + txt(Math.min(W - 60, (ee / 1.6) * W + 8), Q - 19, fijo(ee, 2), { w: 600 })
      + apunta([4, H - 8], [(ee / 1.6) * W * 0.4, Q - 12], W < 560 ? ["el error"] : ["el error: corta es mejor"], { a: "start", debajo: true }) + apunta([Math.max(W < 560 ? 95 : 235, Math.min((Math.sqrt(V(ideal)) / 1.6) * W + 40, W - (W < 560 ? 150 : 310))), H - 8], [(Math.sqrt(V(ideal)) / 1.6) * W + 4, Q - 4], W < 560 ? ["lo mejor posible"] : ["la línea negra: el mínimo posible"], { a: "start", debajo: true, curva: 0.12 }) + (G ? apunta([W - 4, 14], [W - 40, 48 + G], ["aquí las casas varían mucho"], { a: "end", curva: 0.1 }) : ""));
    p.textContent = `Error estándar del promedio total: ${fijo(ee, 2)}. ${ee < 0.553 ? "Es el menor posible con 100 entrevistas: más entrevistas donde hay más variación." : "La marca negra es el menor posible, 0.55."} Los cuatro estratos tienen 225 hogares.`;
  };
  c.dibuja(pinta);
};

/** Pesos desiguales: cuántas entrevistas quedan. */
export const desiguales: Figura = (c) => {
  let k = 7, q = 0.3;
  const s = svg(c.raiz, "Cien entrevistas y su muestra efectiva"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Peso del grupo mayor", letra: "w_i", min: 1, max: 20, paso: 0.5, valor: k, formato: (v) => `${num(v)} veces`, alMover: (v) => { k = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Entrevistas de peso mayor", letra: "w_i", min: 0.05, max: 0.95, paso: 0.05, valor: q, formato: (v) => `${Math.round(v * 100)} de 100`, alMover: (v) => { q = v; pinta(); } });
  casos([m1, m2], [["Pesos iguales", [1, 0.3]], ["Sobremuestra moderada", [3, 0.3]], ["Unos pocos deciden", [15, 0.3]]]);
  const pinta = () => {
    const m = Math.round(100 * q), w = [...Array(100).keys()].map((i) => (i < m ? k : 1)), ne = suma(w) ** 2 / suma(w.map((x) => x * x)), W = s.ancho(), col = 20, u = W / col, R = u * 0.47, G = 40, H = 5 * u + 160;
    s.pon(W, H, `<g transform="translate(0 ${G})">` + w.map((x, i) => circ((i % col) * u + u / 2, Math.floor(i / col) * u + u / 2, Math.max(1.6, R * Math.sqrt(x / k)), C.muestra)).join("") + rec(0, 5 * u + 34, W, 26, C.poblacion, filete) + rec(0, 5 * u + 34, (ne / 100) * W, 26, C.muestra) + txt(0, 5 * u + 24, `Equivalen a ${Math.round(ne)}`, { w: 600 }) + "</g>"
      + apunta([4, 16], [u / 2, G - 2], ["círculo grande: representa a muchos"], { a: "start", curva: 0.1 }) + apunta([W * 0.5, H - 12], [Math.max(14, (ne / 100) * W * 0.6), G + 5 * u + 66], k === 1 ? ["todo negro: cuentan las 100"] : ["negro: muestra efectiva"], { debajo: true }));
    cuenta(c.raiz, `= (${dato(m2, m)} × ${dato(m1, num(k))} + ${dato(m2, 100 - m)} × 1)<sup>2</sup> / (${dato(m2, m)} × ${dato(m1, num(k))}<sup>2</sup> + ${dato(m2, 100 - m)} × 1<sup>2</sup>) = <b>${fijo(ne, 1)}</b>`);
    nota.textContent = `El área de cada círculo es su peso. ${k === 1 ? "Con pesos iguales no se pierde precisión." : `Unas pocas entrevistas deciden el promedio, y las 100 rinden como ${Math.round(ne)} de peso parejo. La varianza se multiplica por ${fijo(100 / ne, 2)}.`}`;
  };
  c.dibuja(pinta);
};

/** Recorrer la lista con un salto fijo. */
export const sistematico: Figura = (c) => {
  let lista = "manzanas", salto = 25, esq = true, arr = 0;
  const esEsq = (k: number) => [0, 4].includes(Math.floor(k / 30) % 5) && [0, 4].includes(k % 5), orden: Record<string, number[]> = { manzanas: [...TODOS].sort((a, b) => manzana(a) - manzana(b) || a - b), gasto: [...TODOS].sort((a, b) => GASTO[a] - GASTO[b]), azar: sortea(TODOS, 900, azar(21)) };
  elige(c.raiz, [["manzanas", "Lista por manzanas"], ["gasto", "Ordenada por gasto"], ["azar", "Revuelta"]], lista, (v) => { lista = v; pinta(); }, "Orden de la lista");
  const ciudad = ciudad3d(c, "Los hogares elegidos por el salto, en negro."), s = svg(c.raiz, "Promedio según el arranque"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const mA = mando(g, { rotulo: "Casa de arranque", min: 1, max: 25, paso: 1, valor: 1, alMover: (v) => { arr = v - 1; pinta(); } });
  const mk = mando(g, { rotulo: "Salto", letra: "k", min: 20, max: 30, paso: 1, valor: salto, formato: (v) => `una de cada ${v}`, alMover: (v) => { salto = v; mA.limite(v); arr = Math.min(arr, v - 1); mA.pon(arr + 1); pinta(); } });
  const b = boton(fila(c.raiz), "Las esquinas gastan 12 soles más", () => { esq = !esq; b.setAttribute("aria-pressed", String(esq)); pinta(); }, true);
  b.setAttribute("aria-pressed", "true");
  const pinta = () => {
    const y = GASTO.map((v, k) => v + (esq && esEsq(k) ? 12 : 0)), l = orden[lista], m = [...Array(salto).keys()].map((a) => media(l.filter((_, i) => i % salto === a).map((i) => y[i]))), mu = media(y), n = 900 / salto, ee = Math.sqrt(suma(m.map((x) => (x - mu) ** 2)) / salto), simple = Math.sqrt(((1 - n / 900) * S2(y)) / n);
    ciudad.pon(l.filter((_, i) => i % salto === arr), y);
    const W = s.ancho(), X = (v: number) => W / 2 + ((v - mu) / 13) * (W / 2 - 14), pila: Record<number, number> = {}, alto: Record<number, number> = {};
    m.forEach((v) => { const k = Math.round(X(v) / 13); alto[k] = (alto[k] ?? 0) + 1; });
    const H = 106 + 13 * Math.max(7, ...Object.values(alto)), ks = m.map((v) => Math.round(X(v) / 13)), yo = ks[arr], izq = yo * 13 < W / 2, otro = izq ? Math.max(...ks) : Math.min(...ks), corta = W < 560, mio = m.slice(0, arr + 1).filter((_, i) => ks[i] === yo).length;
    s.pon(W, H, real([X(mu), 70], [X(mu), H - 26], 3) + lin([0, H - 26], [W, H - 26]) + m.map((v, i) => { const k = Math.round(X(v) / 13), q = (pila[k] = (pila[k] ?? 0) + 1); return circ(k * 13, H - 34 - (q - 1) * 13, 6, i === arr ? C.muestra : C.estimacion); }).join("") + txt(X(mu), 62, "promedio real", { a: "middle", w: 600 }) + [-10, -5, 5, 10].map((d) => txt(X(mu + d), H - 7, `${d > 0 ? "+" : "−"}${Math.abs(d)}`, { a: "middle" })).join("")
      + apunta([izq ? 4 : W - 4, 16], [yo * 13 + (izq ? -4 : 4), H - 44 - (mio - 1) * 13], corta ? ["arranque"] : [`si se empieza en la ${arr + 1}`], { a: izq ? "start" : "end", curva: izq ? 0.1 : -0.1 }) + apunta([izq ? W - 4 : 4, 16], [otro * 13, H - 46 - ((alto[otro] ?? 1) - 1) * 13], corta ? ["otro arranque"] : ["si se empieza en otra casa"], { a: izq ? "end" : "start", curva: izq ? -0.1 : 0.1 }));
    cuenta(c.raiz, `= 1/${dato(mk, salto)} = <b>${num(1 / salto, 3)}</b>`);
    nota.textContent = `Solo hay ${salto} muestras posibles: una por cada arranque. Error estándar de ${fijo(ee, 2)}, contra ${fijo(simple, 2)} de una muestra simple. ${esq && lista === "manzanas" && salto === 25 ? "Cada manzana tiene 25 casas, así que el salto cae siempre en la misma posición. Si la primera es una esquina, todas lo son." : ee < simple * 0.75 ? "El orden de la lista ayuda: el salto reparte la muestra por toda la ciudad." : ee > simple * 1.3 ? "El salto coincide a medias con el patrón de la lista." : "Con este orden, se parece a una muestra simple."}`;
  };
  c.dibuja(pinta);
};

/** Manzanas de distinto tamaño: dividir entre N o entre lo que salió. */
export const razon: Figura = (c) => {
  let igual = false;
  const r = azar(31), M = [...Array(36).keys()].map((m) => TODOS.filter((k) => manzana(k) === m).slice(0, 5 + Math.floor(r() * 20))), N = suma(M.map((m) => m.length));
  elige(c.raiz, [["real", "El gasto de la Ciudad"], ["igual", "Todas las casas gastan 20"]], "real", (v) => { igual = v === "igual"; pinta(); });
  const s = svg(c.raiz, "Promedios de 600 muestras de seis manzanas, con dos divisores"), nota = dice(c.raiz);
  const pinta = () => {
    const y = (k: number) => (igual ? 20 : GASTO[k]), T = M.map((m) => suma(m.map(y))), mu = suma(T) / N, q = azar(6), A: number[] = [], B: number[] = [];
    for (let i = 0; i < 600; i++) { const z = sortea([...M.keys()], 6, q), t = suma(z.map((k) => T[k])); A.push((6 * t) / N); B.push(t / suma(z.map((k) => M[k].length))); }
    const W = s.ancho(), h = 130, lo = 6, hi = 38, X = (v: number) => ((v - lo) / (hi - lo)) * W, sd = (v: number[]) => Math.sqrt(media(v.map((x) => (x - mu) ** 2))), G = (v: number[], y0: number, t: string) => `<g transform="translate(0 ${y0})">${montana(v, { w: W, h, lo, hi, casillas: Math.round(W / 9), color: C.estimacion, pie: 2, minimo: igual ? 60 : 50 })}${lin([0, h - 2], [W, h - 2])}${txt(0, 18, t, { w: 600, halo: C.escena })}</g>`;
    s.pon(W, 2 * h + 48, G(A, 0, "Total estimado entre los hogares que hay") + G(B, h + 16, "Total entre los hogares que salieron") + real([X(mu), 28], [X(mu), 2 * h + 14], 3) + [10, 20, 30].map((v) => txt(X(v), 2 * h + 38, v, { a: "middle" })).join("")
      + apunta([W - 4, 48], [X(mu + sd(A) * 1.25), h - 24], ["se abre mucho"], { a: "end", curva: -0.12 }) + apunta([W - 4, h + 64], [igual ? X(mu) + 10 : X(mu + sd(B) * 1.3), 2 * h - 14], igual ? ["siempre 20"] : ["más junta"], { a: "end", curva: -0.12 }));
    nota.textContent = `Se sortean 6 de 36 manzanas que tienen entre 5 y 24 casas. El error es ${fijo(sd(A), 1)} de la primera manera y ${fijo(sd(B), 1)} de la segunda. ${igual ? "Todas las casas gastan lo mismo, y aun así la primera manera falla: si salen manzanas grandes, el total resulta alto. La razón acierta siempre." : "Si salen manzanas grandes, suben el total y también los hogares de la muestra. Al dividir, esa variación se cancela."}`;
  };
  c.dibuja(pinta);
};

/** Mismo peso, distinto error. */
export const mismoPeso: Figura = (c) => {
  let que = "simple";
  const l = [...TODOS].sort((a, b) => manzana(a) - manzana(b) || a - b), F: Record<string, (r: Azar) => number[]> = { simple: (r) => sortea(TODOS, 100, r), distritos: (r) => porDistrito([25, 25, 25, 25], r).flat(), manzanas: (r) => { const z = sortea([...Array(36).keys()], 4, r); return TODOS.filter((k) => z.includes(manzana(k))); }, salto: (r) => { const a = Math.floor(r() * 9); return l.filter((_, i) => i % 9 === a); } };
  elige(c.raiz, [["simple", "Simple"], ["distritos", "Por distritos"], ["salto", "Una de cada nueve"], ["manzanas", "Cuatro manzanas"]], que, (v) => { que = v; pinta(); }, "Diseño");
  const ciudad = ciudad3d(c, "Cien hogares elegidos con el diseño seleccionado."), s = svg(c.raiz, "Promedios de 600 muestras con el mismo diseño"), nota = dice(c.raiz);
  const pinta = () => {
    ciudad.pon(F[que](azar(7)));
    const r = azar(11), v = [...Array(600)].map(() => media(F[que](r).map((i) => GASTO[i]))), W = s.ancho(), H = 226, lo = 8, hi = 36, X = (x: number) => ((x - lo) / (hi - lo)) * W, ee = { simple: 0.85, distritos: 0.48, salto: 0.6, manzanas: 3.8 }[que]!;
    s.pon(W, H, `<g transform="translate(0 46)">${montana(v, { w: W, h: H - 46, lo, hi, casillas: Math.round(W / 7), minimo: 60 })}</g>` + lin([0, H - 28], [W, H - 28]) + real([X(MU), 64], [X(MU), H - 28], 3) + apunta([4, 18], [X(MU) - 8, 72], ["el promedio real"], { a: "start", curva: 0.08 }) + apunta([W - 4, 18], [X(MU + ee * 1.3) + 4, H - 60], W < 560 ? ["lo que se abre", "es el error"] : ["cuánto se abre la montaña:", "eso es el error"], { a: "end", curva: -0.1 }) + [10, 15, 20, 25, 30, 35].map((x) => txt(X(x), H - 8, x, { a: "middle" })).join(""));
    nota.textContent = `Cada hogar tuvo 1 posibilidad de 9 y pesa 9. El error estándar es ${fijo(ee, 2)}. El peso es el mismo con los tres diseños.`;
  };
  c.dibuja(pinta);
};

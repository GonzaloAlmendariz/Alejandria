import { azar, fijo, media, normal, num } from "../comun/numeros";
import { boton, C, casos, circ, cuenta, dato, dice, el, elige, filete, lin, mando, pol, quebrada, real, rec, recuerda, svg, txt, type Figura, type P2 } from "./kit";
import { conNotas } from "./notas";

const miles = (v: number) => Math.round(v).toLocaleString("en-US").replace(/,/g, " ");

/** Cien soles que llegan dentro de t años. */
export const valorPresente: Figura = (c) => {
  let r = 0.08, t = 10;
  const s = svg(c.raiz, "Valor de hoy de cien soles según el año en que llegan"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const mr = mando(g, { rotulo: "Tasa de descuento", letra: "r", min: 0, max: 0.15, paso: 0.01, valor: r, formato: (v) => `${Math.round(v * 100)} %`, alMover: (v) => { r = Math.round(v * 100) / 100; pinta(); } });
  const mt = mando(g, { rotulo: "Años que faltan", letra: "t", min: 0, max: 30, paso: 1, valor: t, alMover: (v) => { t = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), H = 230, x0 = 34, w = (W - x0 - 4) / 31, Y = (v: number) => H - 26 - (v / 100) * (H - 40), vp = 100 / (1 + r) ** t;
    const N = conNotas(W, H, [0, 50, 100].map((v) => txt(x0 - 8, Y(v) + 5, v, { a: "end", t: 14 })).join("") + [...Array(31)].map((_, i) => { const v = 100 / (1 + r) ** i, x = x0 + i * w + 1; return rec(x, Y(100), w - 2, Y(0) - Y(100), C.poblacion, i === t ? filete : 'stroke="#15171b" stroke-width=".6"') + rec(x, Y(v), w - 2, Y(0) - Y(v), i === t ? C.estimacion : C.claro); }).join("") + [0, 10, 20, 30].map((i) => txt(x0 + (i + 0.5) * w, H - 6, i, { a: "middle", t: 14 })).join(""), { arriba: [{ q: [x0 + (t + 0.5) * w, Y(vp) - 3], t: `vale hoy ${fijo(vp, 1)}` }], ry: "soles de hoy" });
    s.pon(N.W, N.H, N.s);
    cuenta(c.raiz, `= 100 / (1 + ${dato(mr, fijo(r))})<sup>${dato(mt, t)}</sup> = <b>${fijo(vp, 2)}</b>`);
    nota.textContent = t === 0 ? "Lo que se recibe hoy no se descuenta." : r === 0 ? "Con una tasa de cero, da lo mismo recibirlo hoy o después." : `Cien soles que llegan en ${t} ${t === 1 ? "año" : "años"} valen hoy ${fijo(vp, 1)}, con una tasa de ${Math.round(r * 100)} %. En blanco, lo que se pierde por esperar.`;
  };
  casos([mr, mt], [["Diez años al 8 %", [0.08, 10]], ["Una generación", [0.08, 25]], ["Tasa baja", [0.03, 25]]]);
  c.dibuja(pinta);
};

/** Costo contra días ganados: la pendiente entre dos programas. */
export const costoEfectividad: Figura = (c) => {
  let C1 = 300, E1 = 10;
  const s = svg(c.raiz, "Costo y días de clase ganados de dos programas"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const mc = mando(g, { rotulo: "Costo del programa nuevo, en soles", letra: "C_1", min: 130, max: 400, paso: 10, valor: C1, alMover: (v) => { C1 = v; pinta(); } });
  const me = mando(g, { rotulo: "Días que gana el nuevo", letra: "E_1", min: 9, max: 20, paso: 1, valor: E1, alMover: (v) => { E1 = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), H = 270, x0 = 46, X = (v: number) => x0 + (v / 21) * (W - x0 - 12), Y = (v: number) => H - 28 - (v / 430) * (H - 36), k = (C1 - 120) / (E1 - 8);
    const N = conNotas(W, H, lin([X(0), Y(0)], [X(21), Y(0)]) + lin([X(0), Y(0)], [X(0), Y(430)]) + [0, 200, 400].map((v) => txt(x0 - 8, Y(v) + 5, v, { a: "end", t: 14 })).join("") + [5, 10, 15, 20].map((v) => txt(X(v), H - 8, v, { a: "middle", t: 14 })).join("") + lin([X(0), Y(0)], [X(8), Y(120)], C.tinta, 2, 'stroke-dasharray="3 6"') + lin([X(8), Y(120)], [X(E1), Y(120)], C.tinta, 1.4, 'stroke-dasharray="3 5"') + lin([X(E1), Y(120)], [X(E1), Y(C1)], C.tinta, 1.4, 'stroke-dasharray="3 5"') + lin([X(8), Y(120)], [X(E1), Y(C1)], C.estimacion, 5) + circ(X(8), Y(120), 9, C.poblacion, filete) + circ(X(E1), Y(C1), 9, C.muestra) + txt(X(8) - 14, Y(120) - 10, "desayuno", { a: "end", w: 600 }) + txt(X(E1) + (E1 > 16 ? -16 : 16), Y(C1) + 5, "nuevo", { a: E1 > 16 ? "end" : "start", w: 600 }) + txt(X(21), H + 12, "días de clase ganados", { a: "end", t: 14 }), { ry: "soles por alumno", izq: 5 });
    s.pon(N.W, N.H + 18, N.s);
    cuenta(c.raiz, `= (${dato(mc, C1)} − 120) / (${dato(me, E1)} − 8) = <b>${fijo(k, 1)}</b>`);
    nota.textContent = `El desayuno gana 8 días por 120 soles: 15 soles por día. Pasar al nuevo cuesta ${num(k, 1)} soles por cada día adicional${k < 14.95 ? ", menos que el desayuno. Conviene más desde el primer día" : `, aunque su promedio sea de ${num(C1 / E1, 1)}`}.`;
  };
  casos([mc, me], [["Tutoría", [300, 10]], ["Más caro y mucho mejor", [300, 20]], ["Casi igual de bueno", [200, 9]]]);
  c.dibuja(pinta);
};

/** Mil soles hoy y trescientos al año. */
export const costoBeneficio: Figura = (c) => {
  let r = 0.08, n = 5;
  const s = svg(c.raiz, "Saldo acumulado de un proyecto, en valor de hoy"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const mr = mando(g, { rotulo: "Tasa de descuento", letra: "r", min: 0, max: 0.25, paso: 0.01, valor: r, formato: (v) => `${Math.round(v * 100)} %`, alMover: (v) => { r = Math.round(v * 100) / 100; pinta(); } });
  const mn = mando(g, { rotulo: "Años que dura el beneficio", min: 1, max: 10, paso: 1, valor: n, alMover: (v) => { n = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), H = 260, x0 = 50, w = (W - x0 - 4) / 11, lo = -1050, hi = 2050, Y = (v: number) => H - 24 - ((v - lo) / (hi - lo)) * (H - 34), ac = [-1000];
    for (let t = 1; t <= n; t++) ac.push(ac[t - 1] + 300 / (1 + r) ** t);
    const fin = ac[n], x = x0 + (n + 0.5) * w, cruza = ac.findIndex((v) => v >= 0);
    const N = conNotas(W, H, [-1000, 0, 1000, 2000].map((v) => txt(x0 - 8, Y(v) + 5, v < 0 ? `−${miles(-v)}` : miles(v), { a: "end", t: 14 })).join("") + ac.map((v, i) => rec(x0 + i * w + 2, Math.min(Y(0), Y(v)), w - 4, Math.abs(Y(v) - Y(0)), v < 0 ? C.muestra : C.estimacion, filete)).join("") + lin([x0, Y(0)], [W - 4, Y(0)]) + [...Array(11)].map((_, i) => txt(x0 + (i + 0.5) * w, H - 4, i, { a: "middle", t: 14 })).join(""), { arriba: [{ q: [x, Math.min(Y(0), Y(fin)) - 3], t: `VAN: ${num(Math.round(fin))}`, x: x + (n < 6 ? 50 : -50) }], ry: "saldo en soles de hoy", izq: 5 });
    s.pon(N.W, N.H, N.s);
    nota.textContent = `Se gastan 1000 soles hoy y se ganan 300 al final de cada año. ${fin >= 0 ? `Lo gastado se recupera en el año ${cruza}, y al final quedan ${num(Math.round(fin))} soles de hoy.` : `Con ${n} ${n === 1 ? "año" : "años"} y una tasa de ${Math.round(r * 100)} % no se recupera lo gastado.`} Sin descontar, el saldo sería ${num(300 * n - 1000)}.`;
  };
  casos([mr, mn], [["Cinco años al 8 %", [0.08, 5]], ["Un año menos", [0.08, 4]], ["Tasa de 20 %", [0.2, 5]]]);
  c.dibuja(pinta);
};

/** Filas con efecto e intervalo, y debajo los resúmenes. */
const filas = (W: number, F: { t: string; y: number; e: number; color: string; r?: number; w?: number }[], lo: number, hi: number, x0: number, A = 34) => {
  const X = (v: number) => x0 + ((Math.max(lo, Math.min(hi, v)) - lo) / (hi - lo)) * (W - x0 - 10), H = F.length * A;
  return { X, H, d: lin([X(0), 0], [X(0), H], C.tinta, 1.4, 'stroke-dasharray="3 5"') + F.map((f, i) => { const y = (i + 0.5) * A; return txt(0, y + 5, f.t, { w: 600, t: 14 }) + lin([X(f.y - f.e), y], [X(f.y + f.e), y], f.color, f.w ?? 3) + circ(X(f.y), y, f.r ?? 7, f.color === C.estimacion ? C.estimacion : C.muestra); }).join("") };
};

/** Cuatro estudios y su promedio, simple o según precisión. */
export const metaanalisis: Figura = (c) => {
  let como: string = "peso", e3 = 1;
  elige(c.raiz, [["peso", "Según su precisión"], ["igual", "Promedio simple"]], como, (v) => { como = v; pinta(); }, "Pesos");
  const s = svg(c.raiz, "Efectos de cuatro estudios y su promedio"), nota = dice(c.raiz);
  const m = mando(c.raiz, { rotulo: "Error estándar del estudio C", min: 0.5, max: 4, paso: 0.5, valor: e3, formato: (v) => fijo(v, 1), alMover: (v) => { e3 = v; pinta(); } });
  const pinta = () => {
    const y = [12, 5, 3, 9], e = [4, 2, e3, 3], w = e.map((x) => (como === "peso" ? 1 / x ** 2 : 1)), S = w.reduce((a, b) => a + b, 0), t = y.reduce((a, v, i) => a + v * w[i], 0) / S, ee = Math.sqrt(e.reduce((a, x, i) => a + (w[i] / S) ** 2 * x ** 2, 0)), W = s.ancho();
    const { X, H, d } = filas(W, [...y.map((v, i) => ({ t: `${"ABCD"[i]}: ${Math.round((100 * w[i]) / S)} %`, y: v, e: 1.96 * e[i], color: C.muestra, r: 4 + 12 * Math.sqrt(w[i] / S) })), { t: "Promedio", y: t, e: 1.96 * ee, color: C.estimacion, r: 9, w: 7 }], -6, 20, 78, 40);
    const N = conNotas(W, H + 24, lin([X(t), 0], [X(t), H], C.estimacion, 1.6) + d + [-5, 0, 5, 10, 15, 20].map((v) => txt(X(v), H + 18, num(v), { a: "middle", t: 14 })).join(""), { arriba: [{ q: [X(12), 9], t: "el punto crece con su peso" }] });
    s.pon(N.W, N.H, N.s);
    nota.textContent = `El promedio es ${fijo(t, 1)} puntos, con un error estándar de ${fijo(ee, 2)}. ${como === "peso" ? `El estudio C aporta el ${Math.round((100 * w[2]) / S)} % del peso.` : `Con pesos según la precisión, el error sería ${fijo(Math.sqrt(1 / e.reduce((a, x) => a + 1 / x ** 2, 0)), 2)}.`}`;
  };
  casos([m], [["C muy preciso", [0.5]], ["C como los demás", [3]], ["C muy impreciso", [4]]]);
  c.dibuja(pinta);
};

/** Cinco lugares que difieren: el promedio y el próximo lugar. */
export const heterogeneidad: Figura = (c) => {
  let T = 3;
  const s = svg(c.raiz, "Efectos en cinco lugares, promedio y lugar nuevo"), nota = dice(c.raiz);
  const m = mando(c.raiz, { rotulo: "Diferencia real entre lugares", letra: "τ", min: 0, max: 5, paso: 0.5, valor: T, formato: (v) => fijo(v, 1), alMover: (v) => { T = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), k = Math.sqrt((T * T + 1) / 10), y = [-2, 1, 2, -1, 0].map((v) => 4 + 2 * v * k), ee = Math.sqrt((T * T + 1) / 5), a = 2.776 * ee, b = 2.776 * Math.sqrt(T * T + ee * ee);
    const { X, H, d } = filas(W, [...y.map((v, i) => ({ t: `Lugar ${i + 1}`, y: v, e: 1.96, color: C.muestra })), { t: "Promedio", y: 4, e: a, color: C.estimacion, w: 7, r: 9 }, { t: "Lugar nuevo", y: 4, e: b, color: C.estimacion, w: 7, r: 9 }], -14, 22, 92);
    const N = conNotas(W, H + 22, d + [-10, 0, 10, 20].map((v) => txt(X(v), H + 18, num(v), { a: "middle", t: 14 })).join(""), { arriba: [{ q: [X(0), 2], t: "sin efecto" }] });
    s.pon(N.W, N.H, N.s);
    nota.textContent = `El promedio está entre ${fijo(4 - a, 1)} y ${fijo(4 + a, 1)}. Un lugar nuevo, entre ${fijo(4 - b, 1)} y ${fijo(4 + b, 1)}. ${T === 0 ? "Si los lugares no difieren, las dos barras coinciden." : 4 - b < 0 ? "En el próximo lugar el programa podría no ayudar." : "Aun en un lugar poco favorable, el efecto sería positivo."}`;
  };
  casos([m], [["Lugares iguales", [0]], ["Algo distintos", [1]], ["Muy distintos", [3]]]);
  c.dibuja(pinta);
};

/** Embudo de ciento veinte estudios con efecto real de 2. */
export const sesgoPublicacion: Figura = (c) => {
  let modo: string = "todos", sem = 5;
  elige(c.raiz, [["todos", "Todos los estudios"], ["sale", "Solo los publicados"]], modo, (v) => { modo = v; pinta(); }, "Estudios");
  const s = svg(c.raiz, "Gráfico de embudo de ciento veinte estudios"), nota = dice(c.raiz), guarda = recuerda<P2[]>();
  boton(c.raiz, "Otros estudios", () => { sem++; pinta(); });
  const pinta = () => {
    const d = guarda(String(sem), () => { const r = azar(sem * 71); return [...Array(120)].map((): P2 => { const e = 0.4 + 4.4 * Math.sqrt(r()); return [2 + e * normal(r), e]; }); }), ve = ([y, e]: P2) => y / e > 1.96, usa = modo === "todos" ? d : d.filter(ve), m = media(usa.map((q) => q[0])), W = s.ancho(), H = 280, X = (v: number) => 34 + ((v + 10) / 26) * (W - 42), Y = (e: number) => 8 + (e / 5) * (H - 40);
    const N = conNotas(W, H, pol([[X(2), Y(0)], [X(2 - 1.96 * 5), Y(5)], [X(2 + 1.96 * 5), Y(5)]], C.poblacion) + lin([X(-10), Y(5)], [X(16), Y(5)], C.tinta, 1.6) + [0, 2, 4].map((v) => txt(26, Y(v) + 5, v, { a: "end", t: 14 })).join("") + d.map((q) => { const si = modo === "todos" || ve(q); return q[0] < -10 || q[0] > 16 ? "" : circ(X(q[0]), Y(q[1]), 4.5, si ? C.muestra : "none", `stroke="#15171b" stroke-width="1"${si ? "" : ' stroke-dasharray="2 2"'}`); }).join("") + real([X(2), Y(0)], [X(2), Y(5)], 3) + lin([X(m), Y(0)], [X(m), Y(5)], C.estimacion, 4) + [-8, 0, 8, 16].map((v) => txt(X(v), H - 10, num(v), { a: v > 14 ? "end" : "middle", t: 14 })).join(""), { arriba: [{ q: [X(2) - 2, Y(0)], t: "el efecto real: 2", x: X(-3) }, modo !== "todos" && { q: [X(m) + 3, Y(0.3)], t: "el promedio publicado", x: X(10) }], ry: "error estándar", izq: 5 });
    s.pon(N.W, N.H, N.s);
    nota.textContent = modo === "todos" ? `Los 120 estudios promedian ${fijo(m, 1)}. Los precisos, arriba, están cerca del efecto real; los chicos se abren hacia los dos lados.` : `Se publican ${usa.length} de 120, los que salieron significativos. Promedian ${fijo(m, 1)}, y abajo a la izquierda queda un vacío.`;
  };
  c.dibuja(pinta);
};

/** El piloto se acerca al promedio de programas parecidos. */
export const escala: Figura = (c) => {
  let ee = 2, T = 2;
  const s = svg(c.raiz, "Efecto del piloto, de programas parecidos y efecto esperado"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const mt = mando(g, { rotulo: "Variación entre programas parecidos", letra: "τ", min: 0.5, max: 5, paso: 0.5, valor: T, formato: (v) => fijo(v, 1), alMover: (v) => { T = v; pinta(); } });
  const me = mando(g, { rotulo: "Error estándar del piloto", letra: "EE", min: 0.5, max: 5, paso: 0.5, valor: ee, formato: (v) => fijo(v, 1), alMover: (v) => { ee = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), q = (T * T) / (T * T + ee * ee), v = 2 + q * 8, X = (x: number) => 14 + ((x + 4) / 24) * (W - 28), H = 200, y1 = 86, y2 = 180;
    const bella = (mu: number, sd: number, y: number, h: number, color: string) => { const p = [...Array(81)].map((_, i): P2 => { const x = Math.max(-4, Math.min(20, mu + ((i - 40) / 10) * sd)); return [X(x), y - h * Math.exp(-0.5 * ((x - mu) / sd) ** 2) * Math.min(1, 1.6 / sd)]; }); return pol([[p[0][0], y], ...p, [p[80][0], y]], color) + quebrada(p, C.tinta, 1.6); };
    const N = conNotas(W, H, bella(2, T, y1, 66, C.poblacion) + bella(10, ee, y2, 66, C.claro) + lin([X(-4), y1], [X(20), y1]) + lin([X(-4), y2], [X(20), y2]) + lin([X(v), 0], [X(v), y2], C.estimacion, 5) + txt(X(20), y1 - 30, "parecidos", { a: "end", w: 600 }) + txt(X(-4), y2 - 30, "piloto", { w: 600 }) + [0, 5, 10, 15, 20].map((x) => txt(X(x), H - 1, x, { a: x > 19 ? "end" : "middle", t: 14 })).join(""), { arriba: [{ q: [X(v), 2], t: `se puede esperar ${fijo(v, 1)}` }] });
    s.pon(N.W, N.H + 4, N.s);
    cuenta(c.raiz, `= 2 + ${dato(mt, fijo(T, 1))}<sup>2</sup> / (${dato(mt, fijo(T, 1))}<sup>2</sup> + ${dato(me, fijo(ee, 1))}<sup>2</sup>) × (10 − 2) = <b>${fijo(v)}</b>`);
    nota.textContent = `El piloto dio 10 y los programas parecidos promedian 2. ${q > 0.8 ? "El piloto es preciso comparado con lo que varían los demás: se le cree casi todo." : q < 0.2 ? "El piloto tiene mucho error: casi no cambia lo que ya se sabía." : `Del salto de 8 puntos se conserva el ${Math.round(q * 100)} %.`}`;
  };
  casos([mt, me], [["Piloto chico", [2, 4]], ["A medias", [2, 2]], ["Piloto grande", [3, 0.5]]]);
  c.dibuja(pinta);
};

/** Cien personas: las que lo lograban igual, las que lo logran por el programa y las demás. */
export const presentarEfecto: Figura = (c) => {
  let a = 0.45, b = 0.36;
  const s = svg(c.raiz, "Cien participantes según su resultado"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz), f = (v: number) => `${Math.round(v * 100)} %`;
  const m1 = mando(g, { rotulo: "Lo logran con programa", letra: "p_1", min: 0.41, max: 0.95, paso: 0.01, valor: a, formato: f, alMover: (v) => { a = Math.round(v * 100) / 100; pinta(); } });
  const m0 = mando(g, { rotulo: "Lo lograban sin programa", letra: "p_0", min: 0.02, max: 0.4, paso: 0.01, valor: b, formato: f, alMover: (v) => { b = Math.round(v * 100) / 100; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), n = 20, p = Math.min(34, W / n), x0 = (W - n * p) / 2, A = Math.round(a * 100), B = Math.round(b * 100), d = A - B, H = 5 * p, q = B + Math.floor(d / 2);
    const N = conNotas(W, H, [...Array(100)].map((_, i) => circ(x0 + ((i % n) + 0.5) * p, (Math.floor(i / n) + 0.5) * p, p * 0.38, i < B ? C.muestra : i < A ? C.estimacion : C.poblacion, filete)).join(""), { arriba: [{ q: [x0 + ((q % n) + 0.5) * p, (Math.floor(q / n) + 0.2) * p], t: "gracias al programa" }] });
    s.pon(N.W, N.H, N.s);
    cuenta(c.raiz, `= 1 / (${dato(m1, fijo(a))} − ${dato(m0, fijo(b))}) = <b>${fijo(100 / d, 1)}</b>`);
    nota.textContent = `De cada 100, ${B} lo lograban igual y ${d} más lo ${d === 1 ? "logra" : "logran"} por el programa. Son ${d} puntos porcentuales, un aumento de ${Math.round((100 * d) / B)} %, o un resultado adicional por cada ${num(100 / d, 1)} participantes.`;
  };
  casos([m1, m0], [["Empleo", [0.45, 0.36]], ["Parte de poco", [0.41, 0.05]], ["Casi igual", [0.42, 0.4]]]);
  c.dibuja(pinta);
};

/** Un resumen inventado y qué se le pregunta a cada parte. */
export const revisarEvaluacion: Figura = (c) => {
  const T: [string, string, string][] = [
    ["Se capacitó a 300 productores.", "Selección", "No dice cómo entraron. Si se inscribieron los más interesados, habrían mejorado más de todas formas."],
    ["Respondieron 210 un año después.", "Pérdida", "Faltan 90, el 30 %. Pueden ser los que dejaron el campo porque les fue mal."],
    ["Ganaban 30 % más que al inicio.", "Comparación", "Se comparan consigo mismos. Si subió el precio del café, todos ganaron más, con programa o sin él."],
    ["El aumento es significativo.", "Azar", "Descarta que el aumento sea azar de la muestra. No dice que lo causó el programa."],
    ["Debe llevarse a todo el país.", "Alcance", "Un grupo de una zona no representa al país, y tampoco se sabe si el programa funcionó."],
  ];
  let k = 2;
  elige(c.raiz, T.map((t, i) => [i, t[1]] as [number, string]), k, (v) => { k = v; pinta(); }, "Pregunta");
  const s = svg(c.raiz, "Resumen de un informe inventado, frase por frase"), nota = dice(c.raiz);
  const pinta = () => {
    const W = s.ancho(), A = 44;
    s.pon(W, T.length * A + 4, rec(1, 1, W - 2, T.length * A + 1, C.poblacion, filete) + T.map(([t], i) => (i === k ? rec(8, i * A + 7, W - 16, A - 10, C.estimacion) : "") + txt(18, i * A + 30, t, { w: 600, t: W < 380 ? 15 : 17, color: i === k ? "#fff" : C.tinta })).join(""));
    nota.textContent = `${T[k][1]}. ${T[k][2]}`;
  };
  c.dibuja(pinta);
};

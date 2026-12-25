import { fijo, num } from "../comun/numeros";
import { C, casos, circ, cuenta, dato, dice, el, filete, lin, mando, rec, svg, txt, type Figura } from "./kit";
import { conNotas } from "./notas";

const TINTA = `stroke="${C.tinta}" stroke-width="1.5"`;
const pct = (v: number, d = 0) => `${fijo(100 * v, d)} %`;
type Lienzo = ReturnType<typeof svg>;
const pon = (s: Lienzo, W: number, H: number, d: string, o: Parameters<typeof conNotas>[3] = {}) => { const N = conNotas(W, H, d, o); s.pon(N.W, N.H, N.s); };
const rotulo = (W: number, y: number, t: string, z: string) => txt(0, y - 8, t, { w: 600 }) + txt(W, y - 8, z, { a: "end", w: 600 });
/** Barra de 0 a `max` con su rótulo y su cifra arriba. */
const barra = (W: number, y: number, v: number, max: number, t: string, z: string, color: string) => rotulo(W, y, t, z) + rec(0, y, W, 22, C.poblacion, filete) + rec(0, y, W * Math.min(1, Math.max(0, v / max)), 22, color);
const leyenda = (X: number, y: number, z: string, t: string) => rec(X, y - 11, 14, 14, z, TINTA) + txt(X + 20, y, t, { t: 14 });

/** El margen baja con las entrevistas hasta un piso que pone el equipo. */
export const cuantosEncuestadores: Figura = (c) => {
  const b = 10, rc = 0.05;
  let n = 1200, G = 20, re = 0.02;
  const s = svg(c.raiz, "Margen según las entrevistas, con un equipo fijo"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Entrevistas", min: 600, max: 6000, paso: 200, valor: n, formato: (v) => num(v), alMover: (v) => { n = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Encuestadores", min: 10, max: 60, paso: 5, valor: G, alMover: (v) => { G = v; pinta(); } });
  const m3 = mando(g, { rotulo: "Parecido por encuestador", min: 0, max: 0.1, paso: 0.01, valor: re, formato: (v) => fijo(v, 2), alMover: (v) => { re = v; pinta(); } });
  casos([m1, m2, m3], [["El ejemplo", [1200, 20, 0.02]], ["El doble de gente", [1200, 40, 0.02]], ["Muchas entrevistas", [6000, 20, 0.02]]]);
  const D = (x: number) => 1 + (b - 1) * rc + (x / G - 1) * re, M = (x: number) => 196 * Math.sqrt((0.25 * D(x)) / x);
  const pinta = () => {
    const W = s.ancho(), H = 180, y0 = 26, x0 = 26, max = 12, X = (v: number) => x0 + ((v - 600) / 5400) * (W - x0 - 8), Y = (v: number) => y0 + H * (1 - Math.min(v, max) / max), piso = 196 * Math.sqrt((0.25 * re) / G), e = M(n);
    const cur = Array.from({ length: 55 }, (_, i) => 600 + i * 100).map((v, i) => `${i ? "L" : "M"}${X(v).toFixed(1)} ${Y(M(v)).toFixed(1)}`).join("");
    pon(s, W, y0 + H + 70, txt(0, 14, "Margen, en puntos", { w: 600 }) + rec(x0, y0, W - x0, H, C.poblacion, filete) + [4, 8].map((v) => txt(x0 - 6, Y(v) + 5, v, { a: "end", t: 13 }) + lin([x0, Y(v)], [W, Y(v)], C.claro, 1)).join("") + rec(x0, Y(piso), W - x0, y0 + H - Y(piso), C.claro) + `<path d="${cur}" fill="none" stroke="${C.tinta}" stroke-width="4"/>` + circ(X(n), Y(e), 7, C.estimacion) + txt(x0, y0 + H + 18, "600", { t: 13 }) + txt(W - 4, y0 + H + 18, "6000 entrevistas", { a: "end", t: 13 }) + leyenda(0, y0 + H + 42, C.claro, `piso con ${G} personas, ${fijo(piso, 1)} puntos`) + txt(0, y0 + H + 66, `Ahora: ${fijo(e, 1)} puntos`, { t: 14, w: 600 }));
    const m = n / G, d = D(n);
    cuenta(c.raiz, `= 1 + (${b} − 1) × ${rc} + (${fijo(m, 1)} − 1) × ${fijo(re, 2)} = <b>${fijo(1 + (b - 1) * rc + (Number(fijo(m, 1)) - 1) * re, 2)}</b>`);
    nota.textContent = re === 0 ? "Si nadie dejara huella, más entrevistas siempre ayudarían." : `Cada persona hace ${fijo(m, 0)} entrevistas. Las ${num(n)} equivalen a ${num(Math.round(n / d))}.`;
  };
  c.dibuja(pinta);
};

/** Promedios de cada encuestador, repartidos al azar. */
export const repartoEncuestadores: Figura = (c) => {
  let E = 0.35, D = 0.21, m = 20;
  const s = svg(c.raiz, "Promedio que recoge cada encuestador"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Variación entre encuestadores", letra: "E", min: 0.1, max: 2, paso: 0.05, valor: E, formato: (v) => fijo(v, 2), alMover: (v) => { E = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Variación dentro de cada uno", letra: "D", min: 0.1, max: 0.25, paso: 0.01, valor: D, formato: (v) => fijo(v, 2), alMover: (v) => { D = v; pinta(); } });
  const m3 = mando(g, { rotulo: "Entrevistas de cada uno", letra: "m", min: 10, max: 60, paso: 5, valor: m, alMover: (v) => { m = v; pinta(); } });
  casos([m1, m2, m3], [["El ejemplo", [0.35, 0.21, 20]], ["Nadie influye", [0.2, 0.2, 20]], ["Pregunta política", [2, 0.2, 20]]]);
  const Z = [-1.63, 0.8, -0.32, 1.38, -0.8, 0.32, 1.02, -1.38, 0.54, -0.54, 1.63, -1.02], sd = Math.sqrt(Z.reduce((a, z) => a + z * z, 0) / 11);
  const pinta = () => {
    const W = s.ancho(), x0 = 0, r = (E - D) / (E + (m - 1) * D), X = (p: number) => x0 + Math.max(0.02, Math.min(0.98, p)) * W, y = 30, h = 17;
    const err = Math.sqrt(D / m), des = Math.sqrt(E / m);
    pon(s, W, y + 12 * h + 66, txt(0, 14, "Lo que recoge cada encuestador", { w: 600 }) + rec(0, y - 6, W, 12 * h + 8, C.poblacion, filete) + rec(X(0.5 - 1.96 * err), y - 6, X(0.5 + 1.96 * err) - X(0.5 - 1.96 * err), 12 * h + 8, C.claro) + Z.map((z, i) => { const p = 0.5 + (z / sd) * des; return lin([X(0.5), y + i * h + 5], [X(p), y + i * h + 5], C.tinta, 1) + circ(X(p), y + i * h + 5, 6, Math.abs(p - 0.5) > 1.96 * err ? C.estimacion : C.muestra); }).join("") + txt(2, y + 12 * h + 20, "0 %", { t: 13 }) + txt(W / 2, y + 12 * h + 20, "50 %", { a: "middle", t: 13 }) + txt(W - 2, y + 12 * h + 20, "100 %", { a: "end", t: 13 }) + leyenda(0, y + 12 * h + 46, C.claro, "lo que explica el azar"));
    cuenta(c.raiz, `= (${dato(m1, fijo(E, 2))} − ${dato(m2, fijo(D, 2))}) / (${fijo(E, 2)} + (${dato(m3, m)} − 1) × ${fijo(D, 2)}) = <b>${fijo(r, 3)}</b>`);
    nota.textContent = r <= 0 ? "Los promedios difieren lo que difieren por azar. La huella se lee como cero." : `La huella es ${fijo(r, 2)}. Multiplica la varianza por ${fijo(1 + (m - 1) * r, 1)}.`;
  };
  c.dibuja(pinta);
};

/** De los convocados a los que salen al campo. */
export const seleccionEncuestadores: Figura = (c) => {
  let G = 30, a = 0.8, r = 0.1;
  const s = svg(c.raiz, "Personas convocadas, aprobadas y en el campo"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Hacen falta en el campo", letra: "G", min: 5, max: 40, paso: 1, valor: G, alMover: (v) => { G = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Aprueban", letra: "a", min: 0.4, max: 1, paso: 0.05, valor: a, formato: (v) => pct(v), alMover: (v) => { a = v; pinta(); } });
  const m3 = mando(g, { rotulo: "Renuncian", letra: "r", min: 0, max: 0.4, paso: 0.05, valor: r, formato: (v) => pct(v), alMover: (v) => { r = v; pinta(); } });
  casos([m1, m2, m3], [["El ejemplo", [30, 0.8, 0.1]], ["Prueba exigente", [30, 0.5, 0.1]], ["Sin prueba", [30, 1, 0.1]]]);
  const pinta = () => {
    const W = s.ancho(), x = G / (a * (1 - r)), n = Math.ceil(x - 1e-9), si = Math.min(n, Math.ceil(x * a - 1e-9)), q = W / 20, filas = Math.ceil(n / 20), y = 28 + filas * 17 + 22;
    pon(s, W, y + 34, txt(0, 14, `Convocar a ${n}`, { w: 600 }) + Array.from({ length: n }, (_, i) => circ((i % 20) * q + q / 2, 34 + Math.floor(i / 20) * 17, Math.min(6.5, q / 2 - 1), i < G ? C.muestra : i < si ? C.claro : C.poblacion, 'stroke="#15171b" stroke-width="1.5"')).join("") + leyenda(0, y, C.muestra, `al campo, ${G}`) + leyenda(W / 2, y, C.claro, `renuncian, ${si - G}`) + leyenda(0, y + 24, C.poblacion, `no aprueban, ${n - si}`));
    cuenta(c.raiz, `= ${dato(m1, G)} / (${dato(m2, fijo(a, 2))} × (1 − ${dato(m3, fijo(r, 2))})) = <b>${fijo(x, 1)}</b>`);
    nota.textContent = a === 1 ? "Si aprueban todos, la prueba no escogió a nadie." : `Por cada 10 que hacen falta se convoca a ${fijo((10 * x) / G, 0)}.`;
  };
  c.dibuja(pinta);
};

/** Casos simples y complicados, y cuántos se contestan bien. */
export const repreguntaNeutral: Figura = (c) => {
  let q = 0.9, a2 = 0.28;
  const s = svg(c.raiz, "Aciertos en casos simples y complicados"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Casos simples", letra: "s", min: 0.3, max: 1, paso: 0.05, valor: q, formato: (v) => pct(v), alMover: (v) => { q = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Aciertos en los complicados", letra: "a_2", min: 0, max: 1, paso: 0.01, valor: a2, formato: (v) => pct(v), alMover: (v) => { a2 = v; pinta(); } });
  casos([m1, m2], [["Leer sin aclarar", [0.9, 0.28]], ["Aclarar", [0.9, 0.87]], ["Muchos casos raros", [0.5, 0.28]]]);
  const pinta = () => {
    const W = s.ancho(), H = 140, t = q + (1 - q) * a2, x1 = q * W;
    pon(s, W, 262, txt(0, 16, `Simples ${pct(q)}`, { w: 600 }) + txt(W, 16, `Complicados ${pct(1 - q)}`, { a: "end", w: 600 }) + rec(0, 24, W, H, C.poblacion, filete) + rec(0, 24, x1, H, C.muestra) + rec(x1, 24 + H * (1 - a2), W - x1, H * a2, C.claro) + lin([x1, 24], [x1, 24 + H], C.tinta, 2) + barra(W, 206, t, 1, "Respuestas correctas", pct(t, 1), C.estimacion) + txt(0, 252, "El área pintada son las correctas.", { t: 14 }));
    cuenta(c.raiz, `= ${dato(m1, fijo(q, 2))} × 1 + (1 − ${fijo(q, 2)}) × ${dato(m2, fijo(a2, 2))} = <b>${fijo(t, 3)}</b>`);
    nota.textContent = q === 1 ? "Si todos los casos son simples, aclarar no agrega nada." : `Aclarar todo bien subiría los aciertos ${fijo(100 * (1 - t), 0)} puntos, como mucho.`;
  };
  c.dibuja(pinta);
};

/** Un día de trabajo: las que pasan la revisión y las que no. */
export const pagoEncuestador: Figura = (c) => {
  let J = 120, h = 5, r = 0.04;
  const s = svg(c.raiz, "Costo de cada entrevista válida"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Pago de un día, en soles", letra: "J", min: 60, max: 240, paso: 5, valor: J, alMover: (v) => { J = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Entrevistas en un día", letra: "h", min: 2, max: 12, paso: 1, valor: h, alMover: (v) => { h = v; pinta(); } });
  const m3 = mando(g, { rotulo: "No pasan la revisión", letra: "r", min: 0, max: 0.5, paso: 0.01, valor: r, formato: (v) => pct(v), alMover: (v) => { r = v; pinta(); } });
  casos([m1, m2, m3], [["Pago por día", [120, 5, 0.04]], ["Con apuro", [200, 8, 0.2]], ["Muy lento", [120, 3, 0.04]]]);
  const pinta = () => {
    const W = s.ancho(), t = J / h, v = J / (h * (1 - r)), n = h * 10, mal = Math.round(n * r), q = W / 20, filas = Math.ceil(n / 20), y = 30 + filas * 20, max = Math.max(80, v);
    pon(s, W, y + 150, txt(0, 14, "Entrevistas de diez días", { w: 600 }) + Array.from({ length: n }, (_, i) => rec((i % 20) * q + 1, 24 + Math.floor(i / 20) * 20, q - 4, 15, i < n - mal ? C.muestra : C.poblacion, TINTA)).join("") + leyenda(0, y + 12, C.muestra, "válidas") + leyenda(W / 2, y + 12, C.poblacion, "no pasan") + barra(W, y + 54, t, max, "Costo de cada entrevista", `${fijo(t, 1)} soles`, C.claro) + barra(W, y + 108, v, max, "Costo de cada válida", `${fijo(v, 1)} soles`, C.estimacion));
    cuenta(c.raiz, `= ${dato(m1, J)} / (${dato(m2, h)} × (1 − ${dato(m3, fijo(r, 2))})) = <b>${fijo(v, 1)}</b>`);
    nota.textContent = r === 0 ? "Todas pasan la revisión. O nadie está revisando." : `Cada válida sale ${fijo(v - t, 1)} soles más cara de lo que parece.`;
  };
  c.dibuja(pinta);
};

/** La misma gente, encuestada por equipos con distinta mezcla. */
export const sexoEncuestador: Figura = (c) => {
  let h1 = 0.4, h2 = 0.7, F = 30, H = 18;
  const s = svg(c.raiz, "Resultado de dos años con distinta mezcla de encuestadores"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Encuestadoras, primer año", letra: "h_1", min: 0, max: 1, paso: 0.05, valor: h1, formato: (v) => pct(v), alMover: (v) => { h1 = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Encuestadoras, segundo año", letra: "h_2", min: 0, max: 1, paso: 0.05, valor: h2, formato: (v) => pct(v), alMover: (v) => { h2 = v; pinta(); } });
  const m3 = mando(g, { rotulo: "Ellas recogen, en %", min: 5, max: 60, paso: 1, valor: F, alMover: (v) => { F = v; pinta(); } });
  const m4 = mando(g, { rotulo: "Ellos recogen, en %", min: 5, max: 60, paso: 1, valor: H, alMover: (v) => { H = v; pinta(); } });
  casos([m1, m2, m3, m4], [["Cambió el equipo", [0.4, 0.7, 30, 18]], ["Mismo equipo", [0.5, 0.5, 30, 18]], ["Da igual quién", [0.4, 0.7, 24, 24]]]);
  const pinta = () => {
    const W = s.ancho(), p = (h: number) => h * F + (1 - h) * H, d = (h2 - h1) * (F - H);
    const equipo = (y: number, h: number, t: string) => txt(0, y - 8, t, { w: 600 }) + txt(W, y - 8, `${fijo(p(h), 1)} %`, { a: "end", w: 600 }) + rec(0, y, W, 16, C.poblacion, filete) + rec(0, y, W * h, 16, C.claro) + rec(0, y + 22, W, 22, C.poblacion, filete) + rec(0, y + 22, (W * p(h)) / 60, 22, C.estimacion);
    pon(s, W, 214, equipo(26, h1, "Primer año") + equipo(112, h2, "Segundo año") + leyenda(0, 182, C.claro, "encuestadoras") + leyenda(W / 2, 182, C.estimacion, "resultado") + txt(0, 208, "La gente encuestada piensa igual los dos años.", { t: 14 }));
    cuenta(c.raiz, `= (${dato(m2, fijo(h2, 2))} − ${dato(m1, fijo(h1, 2))}) × (${F} − ${H}) = <b>${fijo(d, 2)}</b>`);
    nota.textContent = Math.abs(d) < 0.05 ? "El resultado no se mueve por el equipo." : `El resultado ${d > 0 ? "sube" : "baja"} ${fijo(Math.abs(d), 1)} puntos solo por quién preguntó.`;
  };
  c.dibuja(pinta);
};

/** Dos listas de la misma manzana. */
export const listadoViviendas: Figura = (c) => {
  let m = 102, v = 120; const L = 110;
  const s = svg(c.raiz, "Dos listas de viviendas y lo que tienen en común"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Halladas por la segunda persona", letra: "v", min: 110, max: 150, paso: 1, valor: v, alMover: (x) => { v = x; pinta(); } });
  const m2 = mando(g, { rotulo: "Estaban en la primera lista", letra: "m", min: 50, max: 110, paso: 1, valor: m, alMover: (x) => { m = x; pinta(); } });
  casos([m1, m2], [["El ejemplo", [120, 102]], ["Lista muy buena", [112, 109]], ["Lista mala", [130, 70]]]);
  const pinta = () => {
    const W = s.ancho(), co = m / v, T = L / co, X = (z: number) => (z / T) * W, a = L - m;
    pon(s, W, 262, rotulo(W, 24, "Primera lista", String(L)) + rec(0, 24, X(L), 24, C.muestra) + rotulo(W, 80, "Segunda lista", String(v)) + rec(X(a), 80, X(v), 24, C.claro) + lin([X(a), 80], [X(a), 112], C.tinta, 2) + lin([X(L), 80], [X(L), 112], C.tinta, 2) + txt(X(a + m / 2), 128, `en las dos, ${m}`, { a: "middle", t: 14 }) + barra(W, 172, co, 1, "Cobertura de la primera", pct(co), C.estimacion) + txt(0, 222, `En total habría unas ${fijo(T, 0)} viviendas.`, { w: 600 }) + txt(0, 246, `A las dos personas se les pasó cerca de ${fijo(T - L - v + m, 0)}.`, { t: 14 }));
    cuenta(c.raiz, `= ${dato(m2, m)} / ${dato(m1, v)} = <b>${fijo(co, 2)}</b>`);
    nota.textContent = co > 0.95 ? "Casi todo lo que halló la segunda ya estaba en la lista." : `A la primera lista le falta cerca del ${pct(1 - co)}.`;
  };
  c.dibuja(pinta);
};

/** Duración mediana de cada encuestador frente a la del equipo. */
export const paradatos: Figura = (c) => {
  let te = 22, t = 40;
  const s = svg(c.raiz, "Duración mediana de ocho encuestadores"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Mediana de Iván, en minutos", letra: "t_e", min: 8, max: 70, paso: 1, valor: te, alMover: (v) => { te = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Mediana del equipo", letra: "t", min: 25, max: 55, paso: 1, valor: t, alMover: (v) => { t = v; pinta(); } });
  casos([m1, m2], [["Muy rápido", [22, 40]], ["Como los demás", [38, 40]], ["Muy lento", [66, 40]]]);
  const G = [["Rosa", 0.95], ["Luz", 1.05], ["Hugo", 0.9], ["Noé", 1.12], ["Inés", 1], ["Saúl", 0.86], ["Ruth", 1.02]] as [string, number][];
  const pinta = () => {
    const W = s.ancho(), x0 = 50, X = (v: number) => x0 + (Math.min(v, 75) / 75) * (W - x0), i = te / t, h = 26, L = [["Iván", i], ...G] as [string, number][];
    pon(s, W, 8 * h + 60, L.map(([n, k], j) => txt(0, 24 + j * h, n, { w: j ? 500 : 700 }) + rec(x0, 10 + j * h, X(k * t) - x0, 18, j ? C.muestra : C.estimacion)).join("") + lin([X(t), 4], [X(t), 8 * h + 6], C.tinta, 3) + rec(x0, 4, X(0.6 * t) - x0, 8 * h + 2, "none", `stroke="${C.tinta}" stroke-width="1.5" stroke-dasharray="4 4"`) + txt(X(t), 8 * h + 24, `equipo, ${t}`, { a: "middle", t: 14 }) + txt(0, 8 * h + 50, "Dentro del recuadro: menos de 0.6. Se revisa primero.", { t: 13 }));
    cuenta(c.raiz, `= ${dato(m1, te)} / ${dato(m2, t)} = <b>${fijo(i, 2)}</b>`);
    nota.textContent = i < 0.6 ? "Iván termina mucho antes que los demás. Se le revisa primero, sin suponer nada." : i > 1.5 ? "Iván demora mucho. Puede que explique de más, o que le tocaran hogares grandes." : "Iván trabaja a un ritmo parecido al del equipo.";
  };
  c.dibuja(pinta);
};

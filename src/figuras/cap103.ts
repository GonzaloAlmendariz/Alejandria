import { fijo, num } from "../comun/numeros";
import { C, casos, circ, cuenta, dato, dice, el, filete, lin, mando, rec, svg, txt, type Figura } from "./kit";
import { conNotas } from "./notas";

const TINTA = `stroke="${C.tinta}" stroke-width="1.5"`;
type Lienzo = ReturnType<typeof svg>;
const pon = (s: Lienzo, W: number, H: number, d: string, o: Parameters<typeof conNotas>[3] = {}) => { const N = conNotas(W, H, d, o); s.pon(N.W, N.H, N.s); };
const rotulo = (W: number, y: number, t: string, z: string) => txt(0, y - 8, t, { w: 600 }) + txt(W, y - 8, z, { a: "end", w: 600 });
/** Barra de 0 a `max` con su rótulo y su cifra arriba. */
const barra = (W: number, y: number, v: number, max: number, t: string, z: string, color: string) => rotulo(W, y, t, z) + rec(0, y, W, 22, C.poblacion, filete) + rec(0, y, W * Math.min(1, Math.max(0, v / max)), 22, color);
const leyenda = (X: number, y: number, z: string, t: string) => rec(X, y - 11, 14, 14, z, TINTA) + txt(X + 20, y, t, { t: 14 });

/** Diez minutos de calle: energía de cada uno, nivel equivalente y promedio simple. */
export const promedioDecibeles: Figura = (c) => {
  let k = 1, L = 80;
  const s = svg(c.raiz, "Diez minutos de ruido, con el nivel equivalente y el promedio simple"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Minutos con camión", min: 0, max: 10, paso: 1, valor: k, alMover: (v) => { k = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Decibeles del camión", min: 60, max: 95, paso: 5, valor: L, alMover: (v) => { L = v; pinta(); } });
  casos([m1, m2], [["El ejemplo", [1, 80]], ["Mitad y mitad", [5, 80]], ["Un minuto de 95", [1, 95]]]);
  const pinta = () => {
    const W = s.ancho(), en = ((10 - k) * 1e6 + k * 10 ** (L / 10)) / 10, q = 10 * Math.log10(en), m = 6 * (10 - k) + (k * L) / 10, H = 180, y0 = 28, w = W / 10, Y = (v: number) => y0 + H * (1 - (v - 40) / 60);
    pon(s, W, y0 + H + 64, txt(0, 14, "Decibeles de cada minuto", { w: 600 }) + rec(0, y0, W, H, C.poblacion, filete) + Array.from({ length: 10 }, (_, i) => { const v = i >= 10 - k ? L : 60; return rec(i * w + 3, Y(v), w - 6, y0 + H - Y(v), i >= 10 - k ? C.muestra : C.claro) + txt(i * w + w / 2, y0 + H - 8, v, { a: "middle", t: 13, w: 600, color: i >= 10 - k ? C.poblacion : C.tinta }); }).join("") + lin([0, Y(q)], [W, Y(q)], C.estimacion, 5) + lin([0, Y(m)], [W, Y(m)], C.tinta, 2, 'stroke-dasharray="6 4"') + leyenda(0, y0 + H + 28, C.estimacion, `equivalente, ${fijo(q, 1)}`) + txt(0, y0 + H + 56, `Línea cortada: promedio simple, ${fijo(m, 1)}`, { t: 14 }));
    const E = (10 - k) + k * 10 ** (L / 10 - 6);
    cuenta(c.raiz, `= (${10 - k} × 1 + ${k} × ${fijo(10 ** (L / 10 - 6), 1)}) / 10 = <b>${fijo(E / 10, 2)}</b>`);
    nota.textContent = q - m < 0.05 ? "Todos los minutos son iguales: los dos promedios coinciden." : `Un minuto de ${L} tiene ${num(Math.round(10 ** (L / 10 - 6)))} veces la energía de uno de 60. El promedio simple queda ${fijo(q - m, 1)} por debajo.`;
  };
  c.dibuja(pinta);
};

/** Diez pozos, los que no se detectan y dónde puede estar el promedio. */
export const noDetectados: Figura = (c) => {
  let LD = 5, no = 10;
  const v = [1, 2, 3, 4, 6, 7, 8, 10, 14, 25], s = svg(c.raiz, "Diez pozos y el promedio posible según el límite de detección"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Límite de detección", min: 0, max: 15, paso: 1, valor: LD, alMover: (x) => { LD = x; pinta(); } });
  const m2 = mando(g, { rotulo: "Norma", min: 5, max: 20, paso: 1, valor: no, alMover: (x) => { no = x; pinta(); } });
  casos([m1, m2], [["El ejemplo", [5, 10]], ["Aparato fino", [0, 10]], ["Aparato que no alcanza", [15, 10]]]);
  const pinta = () => {
    const W = s.ancho(), det = v.filter((x) => x >= LD), m = 10 - det.length, S = det.reduce((a, b) => a + b, 0), a = S / 10, b = (S + m * LD) / 10, X = (x: number) => (x / 28) * W, H = 150, y0 = 28, q = H / 10;
    pon(s, W, y0 + H + 122, txt(0, 14, "Diez pozos, de menor a mayor", { w: 600 }) + rec(0, y0, W, H, C.poblacion, filete) + v.map((x, i) => x < LD ? rec(0, y0 + i * q + 3, X(LD), q - 6, C.claro) : circ(X(x), y0 + i * q + q / 2, 5.5, C.muestra)).join("") + lin([X(no), y0], [X(no), y0 + H], C.tinta, 2, 'stroke-dasharray="6 4"') + txt(X(no), y0 + H + 18, `norma, ${no}`, { a: "middle", t: 13, w: 600 }) + txt(0, y0 + H + 50, "Promedio posible", { w: 600 }) + txt(W, y0 + H + 50, m ? `de ${fijo(a, 1)} a ${fijo(b, 1)}` : fijo(a, 1), { a: "end", w: 600 }) + rec(0, y0 + H + 60, W, 22, C.poblacion, filete) + rec(X(a), y0 + H + 60, Math.max(4, X(b) - X(a)), 22, C.estimacion) + txt(0, y0 + H + 112, "Celeste: no detectado, puede estar en toda la barra.", { t: 13 }));
    cuenta(c.raiz, `= (${S} + ${m} × ${dato(m1, LD)}) / 10 = <b>${fijo(b, 1)}</b>`);
    nota.textContent = LD > no ? "El aparato ve menos que la norma: de varios pozos no se sabe si cumplen." : `${v.filter((x) => x > no).length} de 10 pozos pasan la norma, y eso se sabe con seguridad.`;
  };
  c.dibuja(pinta);
};

/** Error del terreno y del laboratorio según sitios por mezcla. */
export const muestrasCompuestas: Figura = (c) => {
  let k = 10, n = 4;
  const s = svg(c.raiz, "Error estándar y costo según los sitios por mezcla"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Sitios en cada mezcla", letra: "k", min: 1, max: 20, paso: 1, valor: k, alMover: (v) => { k = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Mezclas analizadas", letra: "c", min: 1, max: 20, paso: 1, valor: n, alMover: (v) => { n = v; pinta(); } });
  casos([m1, m2], [["Cuatro de diez", [10, 4]], ["Sin mezclar", [1, 4]], ["Una sola mezcla", [20, 1]]]);
  const pinta = () => {
    const W = s.ancho(), t = 900 / (n * k), a = 100 / n, V = t + a, e = Math.sqrt(V), costo = 200 * n + 10 * n * k, X = (v: number) => (Math.min(v, 250) / 250) * W;
    pon(s, W, 236, rotulo(W, 24, "De dónde sale la varianza", fijo(V, 1)) + rec(0, 24, W, 34, C.poblacion, filete) + rec(0, 24, X(t), 34, C.muestra) + rec(X(t), 24, X(V) - X(t), 34, C.claro) + leyenda(0, 82, C.muestra, "terreno") + leyenda(W / 2, 82, C.claro, "laboratorio") + barra(W, 124, e, 32, "Error estándar", fijo(e, 1), C.estimacion) + barra(W, 182, costo, 8000, "Costo, en soles", num(costo), C.claro) + txt(0, 228, "Análisis, 200 soles. Toma, 10 soles.", { t: 13 }));
    cuenta(c.raiz, `= 900 / (${dato(m2, n)} × ${dato(m1, k)}) + 100 / ${dato(m2, n)} = <b>${fijo(V, 1)}</b>`);
    nota.textContent = a > t ? "Ya pesa más el laboratorio: conviene agregar mezclas, no sitios." : "Pesa más el terreno: conviene agregar sitios a cada mezcla.";
  };
  c.dibuja(pinta);
};

/** Terreno con malla y un foco que cambia de lugar. */
export const focoMalla: Figura = (c) => {
  let R = 8, G = 20;
  const s = svg(c.raiz, "Terreno con una malla de puntos y la zona donde el foco se encuentra"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Radio del foco, en metros", letra: "R", min: 2, max: 10, paso: 1, valor: R, alMover: (v) => { R = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Metros entre puntos", letra: "G", min: 20, max: 50, paso: 5, valor: G, alMover: (v) => { G = v; pinta(); } });
  casos([m1, m2], [["El ejemplo", [8, 20]], ["Malla abierta", [8, 50]], ["Foco chico", [3, 20]]]);
  const pinta = () => {
    const W = s.ancho(), L = Math.min(W, 260), x0 = (W - L) / 2, y0 = 26, E = L / 100, n = Math.floor(100 / G), o = (100 - n * G) / 2 + G / 2, P: [number, number][] = [];
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) P.push([o + i * G, o + j * G]);
    const p = (Math.PI * R * R) / (G * G), fx = 50 + G / 2 + (n % 2 ? 0 : G / 2) - G * 0.05, fy = 50 + (n % 2 ? G / 2 : 0), cerca = P.some(([a, b]) => Math.hypot(a - fx, b - fy) <= R);
    pon(s, W, y0 + L + 88, txt(x0, 14, "Terreno de 100 por 100 metros", { w: 600 }) + rec(x0, y0, L, L, C.poblacion, filete) + P.map(([a, b]) => circ(x0 + a * E, y0 + b * E, R * E, C.claro)).join("") + circ(x0 + fx * E, y0 + fy * E, R * E, C.real) + P.map(([a, b]) => circ(x0 + a * E, y0 + b * E, 4, C.muestra)).join("") + txt(0, y0 + L + 22, "Celeste: centros del foco que sí se encuentran.", { t: 13 }) + barra(W, y0 + L + 58, p, 1, "Probabilidad de encontrarlo", `${fijo(100 * p, 0)} %`, C.estimacion));
    cuenta(c.raiz, `= 3.1416 × ${dato(m1, R)} × ${dato(m1, R)} / (${dato(m2, G)} × ${dato(m2, G)}) = <b>${fijo(p, 2)}</b>`);
    nota.textContent = `${P.length} puntos. Este foco, en rojo, ${cerca ? "toca un punto y se encuentra" : "queda entre los puntos y no se ve"}.`;
  };
  c.dibuja(pinta);
};

/** Días medidos del año, los malos que se ven y los estimados. */
export const diasExcedidos: Figura = (c) => {
  let cada = 6, malos = 12, ini = 0;
  const s = svg(c.raiz, "Los días del año, los medidos y los que pasaron el límite"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Se mide un día de cada", min: 1, max: 12, paso: 1, valor: cada, alMover: (v) => { cada = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Días malos de verdad", min: 0, max: 40, paso: 1, valor: malos, alMover: (v) => { malos = v; pinta(); } });
  const m3 = mando(g, { rotulo: "Día en que se empieza", min: 1, max: 12, paso: 1, valor: ini + 1, alMover: (v) => { ini = v - 1; pinta(); } });
  casos([m1, m2, m3], [["Uno de cada seis", [6, 12, 1]], ["Todos los días", [1, 12, 1]], ["Otro comienzo", [6, 12, 4]]]);
  const orden = (() => { const o = Array.from({ length: 365 }, (_, i) => i); let x = 2027; for (let i = 364; i > 0; i--) { x = (x * 16807) % 2147483647; const j = x % (i + 1); [o[i], o[j]] = [o[j], o[i]]; } return o; })();
  const pinta = () => {
    const W = s.ancho(), M = new Set(orden.slice(0, malos)), co = 28, q = W / co, y0 = 28, fi = Math.ceil(365 / co), med = (i: number) => i % cada === ini % cada; let d = 0, x = 0;
    const D = Array.from({ length: 365 }, (_, i) => { const m = med(i), b = M.has(i); if (m) { d++; if (b) x++; } return rec((i % co) * q + 0.7, y0 + Math.floor(i / co) * q + 0.7, q - 1.4, q - 1.4, b ? (m ? C.estimacion : C.real) : m ? C.muestra : C.poblacion); }).join("");
    const E = (x * 365) / d, y1 = y0 + fi * q;
    pon(s, W, y1 + 148, txt(0, 14, "Los 365 días del año", { w: 600 }) + rec(0, y0, W, fi * q, C.claro) + D + leyenda(0, y1 + 24, C.estimacion, "malo y medido") + leyenda(W / 2, y1 + 24, C.real, "malo, sin medir") + leyenda(0, y1 + 48, C.muestra, "medido, bueno") + barra(W, y1 + 84, E, 60, "Días malos estimados", fijo(E, 0), C.estimacion) + lin([(W * 7) / 60, y1 + 78], [(W * 7) / 60, y1 + 112], C.tinta, 3, 'stroke-dasharray="6 4"') + txt((W * 7) / 60, y1 + 128, "permitidos, 7", { a: "middle", t: 13, w: 600 }));
    cuenta(c.raiz, `= ${x} × 365 / ${d} = <b>${fijo(E, 1)}</b>`);
    nota.textContent = `Se vieron ${x} días malos de ${malos}. ${(E > 7.5) === malos > 7 ? "La estimación lleva a la decisión correcta." : "Con estos días medidos, la decisión sale equivocada."}`;
  };
  c.dibuja(pinta);
};

/** Tres momentos de un río: ancho, caudal; alto, concentración. */
export const concentracionCaudal: Figura = (c) => {
  let q = 80, k = 12;
  const s = svg(c.raiz, "Caudal y concentración en tres momentos, con los dos promedios"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Caudal de la crecida, en m³/s", min: 10, max: 150, paso: 10, valor: q, alMover: (v) => { q = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Concentración en la crecida", min: 0, max: 20, paso: 1, valor: k, alMover: (v) => { k = v; pinta(); } });
  casos([m1, m2], [["El ejemplo", [80, 12]], ["La crecida diluye", [80, 1]], ["Sin crecida", [10, 2]]]);
  const pinta = () => {
    const W = s.ancho(), T = 20 + q, B = (40 + q * k) / T, m = (4 + k) / 3, H = 130, y0 = 28, Y = (v: number) => y0 + H * (1 - v / 21); let x = 0;
    const b = [[10, 2], [10, 2], [q, k]].map(([a, h], i) => { const w = (a / T) * W, r = rec(x, Y(h), w, y0 + H - Y(h), i === 2 ? C.estimacion : C.muestra, `stroke="${C.poblacion}" stroke-width="2"`); x += w; return r; }).join("");
    pon(s, W, 320, txt(0, 14, "Ancho: caudal. Alto: concentración.", { w: 600 }) + rec(0, y0, W, H, C.poblacion, filete) + b + leyenda(0, y0 + H + 26, C.muestra, "días secos") + leyenda(W / 2, y0 + H + 26, C.estimacion, "crecida") + barra(W, y0 + H + 66, B, 20, "Con caudal, en mg/L", fijo(B, 1), C.estimacion) + barra(W, y0 + H + 124, m, 20, "Promedio simple, en mg/L", fijo(m, 1), C.claro));
    cuenta(c.raiz, `= (10 × 2 + 10 × 2 + ${q} × ${k}) / ${T} = <b>${fijo(B, 1)}</b>`);
    nota.textContent = `En la crecida pasa el ${fijo((100 * q * k) / (40 + q * k), 0)} % del contaminante, en la tercera parte del tiempo.`;
  };
  c.dibuja(pinta);
};

/** Un duplicado y un blanco frente a lo que se acepta. */
export const duplicadosBlancos: Figura = (c) => {
  let a = 10, b = 12, z = 0;
  const s = svg(c.raiz, "Diferencia entre dos duplicados y el resultado del blanco"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Primer frasco", letra: "A", min: 1, max: 30, paso: 1, valor: a, alMover: (v) => { a = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Segundo frasco", letra: "B", min: 1, max: 30, paso: 1, valor: b, alMover: (v) => { b = v; pinta(); } });
  const m3 = mando(g, { rotulo: "Blanco", min: 0, max: 6, paso: 0.5, valor: z, formato: (v) => fijo(v, 1), alMover: (v) => { z = v; pinta(); } });
  casos([m1, m2, m3], [["El ejemplo", [10, 12, 0]], ["Muy distintos", [10, 20, 0]], ["Blanco sucio", [10, 12, 4]]]);
  const pinta = () => {
    const W = s.ancho(), d = Math.abs(a - b) / ((a + b) / 2), X = (v: number) => (Math.min(v, 100) / 100) * W;
    pon(s, W, 292, barra(W, 24, a, 30, "Primer frasco", num(a), C.muestra) + barra(W, 78, b, 30, "Segundo frasco", num(b), C.muestra) + barra(W, 132, z, 30, "Blanco", fijo(z, 1), z ? C.estimacion : C.claro) + (z ? lin([(W * Math.min(30, 5 * z)) / 30, 18], [(W * Math.min(30, 5 * z)) / 30, 104], C.tinta, 2, 'stroke-dasharray="6 4"') : "") + txt(0, 176, z ? "Línea cortada arriba: cinco veces el blanco." : "El blanco salió limpio.", { t: 13 }) + barra(W, 212, 100 * d, 100, "Diferencia relativa", `${fijo(100 * d, 0)} %`, d > 0.2 ? C.estimacion : C.claro) + lin([X(20), 206], [X(20), 240], C.tinta, 3) + txt(X(20), 256, "máximo, 20 %", { a: "middle", t: 13, w: 600 }));
    cuenta(c.raiz, `= ${fijo(Math.abs(a - b), 0)} / ((${dato(m1, a)} + ${dato(m2, b)}) / 2) = <b>${fijo(d, 2)}</b>`);
    nota.textContent = Math.min(a, b) < 5 * z ? "El resultado no llega a cinco veces el blanco: puede venir de una contaminación." : d > 0.2 ? "Los dos frascos difieren más de lo aceptado. Se revisa el análisis." : "Los dos frascos se parecen lo suficiente.";
  };
  c.dibuja(pinta);
};

/** Sensor junto a la estación, la recta y un valor corregido. */
export const sensorBarato: Figura = (c) => {
  let x = 60, b = 0.5;
  const s = svg(c.raiz, "Medidas del sensor y de la estación, con la recta que corrige"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Lo que marca el sensor", letra: "x", min: 0, max: 100, paso: 5, valor: x, alMover: (v) => { x = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Inclinación de la recta", letra: "b", min: 0.3, max: 0.9, paso: 0.05, valor: b, formato: (v) => fijo(v, 2), alMover: (v) => { b = v; pinta(); } });
  casos([m1, m2], [["El ejemplo", [60, 0.5]], ["Sensor casi exacto", [60, 0.9]], ["Aire limpio", [10, 0.5]]]);
  const E = [2, -2, 1, -1, 3, -3, 1.5, -1.5, 2, -2];
  const pinta = () => {
    const W = s.ancho(), H = 210, y0 = 28, X = (v: number) => 30 + (v / 100) * (W - 40), Y = (v: number) => y0 + H - (v / 100) * H, y = 4 + b * x;
    pon(s, W, y0 + H + 66, txt(0, 14, "Estación oficial", { w: 600 }) + rec(30, y0, W - 40, H, C.poblacion, filete) + lin([X(0), Y(0)], [X(100), Y(100)], C.claro, 3) + E.map((e, i) => circ(X(8 + i * 5), Y(4 + b * (8 + i * 5) + e), 5, C.muestra)).join("") + lin([X(0), Y(4)], [X(100), Y(4 + 100 * b)], C.estimacion, 4) + lin([X(x), Y(0)], [X(x), Y(y)], C.tinta, 2, 'stroke-dasharray="6 4"') + lin([X(0), Y(y)], [X(x), Y(y)], C.tinta, 2, 'stroke-dasharray="6 4"') + circ(X(x), Y(y), 8, C.estimacion, TINTA) + txt(0, Y(0) + 4, "0", { t: 13 }) + txt(0, Y(100) + 10, "100", { t: 13 }) + txt(W - 10, y0 + H + 20, "sensor", { a: "end", w: 600 }) + txt(0, y0 + H + 40, "Celeste: si los dos marcaran igual.", { t: 13 }) + txt(0, y0 + H + 60, "Negro: días que estuvieron juntos.", { t: 13 }));
    cuenta(c.raiz, `= 4 + ${dato(m2, fijo(b, 2))} × ${dato(m1, x)} = <b>${fijo(y, 1)}</b>`);
    nota.textContent = x > 53 ? `Marca ${x} y vale ${fijo(y, 0)}. Junto a la estación nunca pasó de 53: aquí la recta adivina.` : `Marca ${x} y vale ${fijo(y, 0)}.`;
  };
  c.dibuja(pinta);
};

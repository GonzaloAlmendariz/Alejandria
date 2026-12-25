import { fijo, num } from "../comun/numeros";
import { C, casos, circ, cuenta, dato, dice, el, filete, lin, mando, rec, svg, txt, type Figura } from "./kit";
import { conNotas } from "./notas";

const CORTADA = 'stroke-dasharray="7 6"', TINTA = `stroke="${C.tinta}" stroke-width="1.5"`;
const pct = (v: number, d = 0) => `${fijo(100 * v, d)} %`;
/** Un decimal solo cuando hace falta. */
const corto = (v: number) => fijo(v, Math.abs(v - Math.round(v)) < 0.05 ? 0 : 1);
type Lienzo = ReturnType<typeof svg>;
const pon = (s: Lienzo, W: number, H: number, d: string, o: Parameters<typeof conNotas>[3] = {}) => { const N = conNotas(W, H, d, o); s.pon(N.W, N.H, N.s); };
const rotulo = (W: number, y: number, t: string, z: string) => txt(0, y - 8, t, { w: 600 }) + txt(W, y - 8, z, { a: "end", w: 600 });
/** Barra de 0 a `max` con su rótulo y su cifra arriba. */
const barra = (W: number, y: number, v: number, max: number, t: string, z: string, color: string) => rotulo(W, y, t, z) + rec(0, y, W, 22, C.poblacion, filete) + rec(0, y, W * Math.min(1, Math.max(0, v / max)), 22, color);
const leyenda = (X: number, y: number, z: string, t: string) => rec(X, y - 11, 14, 14, z, TINTA) + txt(X + 20, y, t, { t: 14 });

/** Fuerzas de máxima verosimilitud para tres opciones con 50 votos por pareja. */
const fuerzas = (ab: number, ac: number, bc: number) => {
  const g = [ab + ac, 50 - ab + bc, 100 - ac - bc]; let a = [1 / 3, 1 / 3, 1 / 3];
  for (let t = 0; t < 400; t++) { const b = a.map((x, i) => g[i] / a.reduce((q, y, j) => (j === i ? q : q + 50 / (x + y)), 0)), S = b[0] + b[1] + b[2]; a = b.map((x) => x / S); }
  return a;
};

/** Votos de tres parejas y las fuerzas que mejor los explican. */
export const comparacionPares: Figura = (c) => {
  let v = [30, 40, 35];
  const s = svg(c.raiz, "Votos de tres parejas de obras y la fuerza de cada obra"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const M = ["Agua contra luz", "Agua contra parque", "Luz contra parque"].map((rotulo, i) => mando(g, { rotulo, min: 2, max: 48, paso: 1, valor: v[i], formato: (x) => `${x} de 50`, alMover: (x) => { v[i] = x; pinta(); } }));
  casos(M, [["El ejemplo", [30, 40, 35]], ["Todo parejo", [25, 25, 25]], ["En círculo", [35, 15, 35]]]);
  const pinta = () => {
    const a = fuerzas(v[0], v[1], v[2]).map((x) => 100 * x), W = s.ancho(), N = ["Agua", "Luz", "Parque"], par = [[0, 1], [0, 2], [1, 2]];
    const d = N.map((_, i) => barra(W, 24 + i * 50, a[i], 100, ["Fuerza del agua", "Fuerza de la luz", "Fuerza del parque"][i], corto(a[i]), C.estimacion)).join("") + txt(0, 188, "Victorias de la primera de cada pareja", { w: 600 }) + par.map(([i, j], k) => { const y = 214 + k * 34, x0 = 118, L = W - x0 - 8, X = (p: number) => x0 + p * L; return txt(0, y + 5, `${N[i]} y ${N[j].toLowerCase()}`, { t: 14 }) + lin([x0, y], [x0 + L, y], C.poblacion, 6) + lin([x0, y], [x0 + L, y], C.tinta, 1) + lin([X(a[i] / (a[i] + a[j])), y - 11], [X(a[i] / (a[i] + a[j])), y + 11], C.estimacion, 5) + circ(X(v[k] / 50), y, 6, C.muestra, 'stroke="#fff" stroke-width="2"'); }).join("") + circ(7, 317, 6, C.muestra) + txt(20, 322, "votos", { t: 14 }) + lin([78, 308], [78, 326], C.estimacion, 5) + txt(88, 322, "lo que dicen las fuerzas", { t: 14 });
    pon(s, W, 330, d);
    const x = Number(fijo(a[0], 1)), y = Number(fijo(a[1], 1));
    cuenta(c.raiz, `Agua contra luz = ${fijo(x, 1)} / (${fijo(x, 1)} + ${fijo(y, 1)}) = <b>${fijo(x / (x + y), 2)}</b>`);
    const peor = Math.max(...par.map(([i, j], k) => Math.abs(a[i] / (a[i] + a[j]) - v[k] / 50)));
    nota.textContent = peor < 0.03 ? "Las tres fuerzas explican bien los votos de las tres parejas." : `Una pareja se aparta ${corto(100 * peor)} puntos de lo que dicen las fuerzas. Un solo número por obra no alcanza para explicar estos votos.`;
  };
  c.dibuja(pinta);
};

/** Posición promedio vista y corregida. */
export const ordenarOpciones: Figura = (c) => {
  let J = 4, r = 2.1, h = 0.8;
  const s = svg(c.raiz, "Posición promedio que se vio y posición entre quienes leyeron"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Opciones", min: 3, max: 8, paso: 1, valor: J, alMover: (v) => { J = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Posición promedio que se vio", min: 1, max: 8, paso: 0.05, valor: r, formato: (v) => fijo(v, 2), alMover: (v) => { r = v; pinta(); } });
  const m3 = mando(g, { rotulo: "Ordenó con atención", letra: "h", min: 0.3, max: 1, paso: 0.05, valor: h, formato: (v) => pct(v), alMover: (v) => { h = v; pinta(); } });
  casos([m1, m2, m3], [["El problema", [4, 2.1, 0.8]], ["Tres opciones", [3, 1.65, 0.7]], ["Muchos sin leer", [4, 2.1, 0.4]]]);
  const pinta = () => {
    const m = (J + 1) / 2, real = m + (r - m) / h, W = s.ancho(), iz = 14, X = (v: number) => iz + ((Math.min(J, Math.max(1, v)) - 1) / (J - 1)) * (W - 2 * iz), fuera = r > J || real < 1 || real > J;
    const fila = (y: number, t: string, z: string) => rotulo(W, y, t, z) + lin([X(1), y + 16], [X(J), y + 16], C.tinta, 1.5) + Array.from({ length: J }, (_, i) => lin([X(i + 1), y + 10], [X(i + 1), y + 22], C.tinta, 1.5) + txt(X(i + 1), y + 42, i + 1, { a: "middle", t: 14 })).join("");
    const d = fila(24, "Lo que se vio", fijo(r, 2)) + lin([X(m), 40], [X(r), 40], C.muestra, 6) + circ(X(r), 40, 9, C.muestra, 'stroke="#fff" stroke-width="2"') + fila(114, "Entre quienes leyeron", fuera ? "fuera" : fijo(real, 2)) + lin([X(m), 130], [X(real), 130], C.estimacion, 6) + (fuera ? "" : circ(X(real), 130, 9, C.estimacion, 'stroke="#fff" stroke-width="2"')) + txt(0, 192, "primera", { t: 14 }) + txt(W, 192, "última", { a: "end", t: 14 });
    pon(s, W, 200, d);
    cuenta(c.raiz, `= ${corto(m)} + (${fijo(r, 2)} − ${corto(m)}) / ${dato(m3, fijo(h, 2))} = <b>${fijo(real, 2)}</b>`);
    nota.textContent = fuera ? "Esa combinación no puede pasar: la posición corregida cae fuera de la lista." : h === 1 ? "Todos leyeron, y no hay nada que corregir." : `Quienes no leyeron empujaron la posición hacia el medio, que es ${corto(m)}. Al corregir, se aleja ${fijo(Math.abs(real - r), 2)}.`;
  };
  c.dibuja(pinta);
};

/** Cuadro de cinco columnas con filas iguales y filas distintas. */
export const matrizPreguntas: Figura = (c) => {
  let k = 5, a = 4;
  const s = svg(c.raiz, "Cuadro de preguntas con las respuestas de una persona"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Filas del cuadro", letra: "k", min: 2, max: 5, paso: 1, valor: k, alMover: (v) => { k = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Filas en la misma columna", min: 1, max: 5, paso: 1, valor: a, alMover: (v) => { a = v; pinta(); } });
  casos([m1, m2], [["Rosa", [5, 4]], ["Todo igual", [5, 5]], ["Todo distinto", [5, 1]]]);
  const pinta = () => {
    const q = Math.min(a, k), otras = k - q, W = s.ancho(), x0 = 92, u = (W - x0) / 5, h = 34, N = ["Agua", "Limpieza", "Alumbrado", "Parques", "Seguridad"], libres = [2, 3, 0, 4];
    const col = Array.from({ length: k }, (_, i) => (i < q ? 1 : libres[i - q])), y0 = 30;
    const d = rec(x0 + u + 2, 6, u - 4, y0 + k * h - 6, C.claro) + [1, 2, 3, 4, 5].map((v, i) => txt(x0 + (i + 0.5) * u, 22, v, { a: "middle", w: 600 })).join("") + col.map((z, i) => lin([0, y0 + i * h], [W, y0 + i * h], C.tinta, 1) + txt(0, y0 + (i + 0.5) * h + 5, N[i], { t: 14 }) + [0, 1, 2, 3, 4].map((j) => circ(x0 + (j + 0.5) * u, y0 + (i + 0.5) * h, 9, j === z ? C.muestra : C.poblacion, TINTA)).join("")).join("") + lin([0, y0 + k * h], [W, y0 + k * h], C.tinta, 1);
    pon(s, W, y0 + k * h + 4, d);
    const val = (q * q + otras) / (k * k);
    cuenta(c.raiz, `= (${dato(m2, q)} × ${q} + ${otras}) / (${dato(m1, k)} × ${k}) = <b>${fijo(val, 2)}</b>`);
    nota.textContent = q === k ? "Marcó lo mismo en todas. Puede pensar así de todas, o puede no haber leído." : q === 1 ? `Cada fila en una columna distinta. Con ${k} filas, la igualdad no puede bajar de aquí.` : `${q} filas en la misma columna y ${otras} en ${otras === 1 ? "otra" : "otras"}.`;
  };
  c.dibuja(pinta);
};

/** Sí en cada filtro, de uno en uno y con los filtros juntos. */
export const preguntasFiltro: Figura = (c) => {
  let p = 60, q = 5, n = 8;
  const s = svg(c.raiz, "Porcentaje de sí en cada pregunta filtro con los dos formatos"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Deberían decir sí", min: 20, max: 90, paso: 5, valor: p, formato: (v) => `${v} %`, alMover: (v) => { p = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Se callan más en cada pregunta", min: 0, max: 20, paso: 1, valor: q, formato: (v) => `${v} %`, alMover: (v) => { q = v; pinta(); } });
  const m3 = mando(g, { rotulo: "Preguntas filtro", min: 2, max: 10, paso: 1, valor: n, alMover: (v) => { n = v; pinta(); } });
  casos([m1, m2, m3], [["Lista de ocho", [60, 5, 8]], ["Aprenden rápido", [60, 15, 8]], ["Nadie aprende", [60, 0, 8]]]);
  const pinta = () => {
    const W = s.ancho(), A = 190, iz = 46, u = (W - iz) / n, Y = (v: number) => A - (v / 100) * (A - 14), y = Array.from({ length: n }, (_, i) => p * (1 - q / 100) ** i), prom = y.reduce((a, b) => a + b, 0) / n;
    const d = [0, 50, 100].map((v) => txt(iz - 6, Y(v) + (v === 100 ? 9 : 5), `${v} %`, { a: "end", t: 13 }) + lin([iz, Y(v)], [W, Y(v)], C.claro, 1)).join("") + y.map((v, i) => rec(iz + i * u + 3, Y(p), u - 6, A - Y(p), C.poblacion, `${TINTA} ${CORTADA}`) + rec(iz + i * u + 3, Y(v), u - 6, A - Y(v), C.muestra) + txt(iz + (i + 0.5) * u, A + 20, i + 1, { a: "middle", t: 14 })).join("") + lin([iz, A], [W, A], C.tinta, 1.5) + txt((iz + W) / 2, A + 40, "pregunta filtro", { a: "middle", t: 14 }) + leyenda(0, A + 66, C.muestra, "sí, de uno en uno") + leyenda(0, A + 90, C.poblacion, "sí, con los filtros juntos");
    pon(s, W, A + 96, d, { izq: iz });
    const f = 1 - q / 100;
    cuenta(c.raiz, `Última pregunta = ${dato(m1, p)} × ${fijo(f, 2)}<sup>${n - 1}</sup> = <b>${fijo(p * f ** (n - 1), 1)}</b>`);
    nota.textContent = q === 0 ? "Si nadie aprende, los dos formatos dan lo mismo." : `En promedio dicen que sí ${corto(prom)} % en vez de ${p} %. Se calla el ${corto(100 * (1 - prom / p))} % de los que debían decirlo.`;
  };
  c.dibuja(pinta);
};

/** Casillas vacías: no le pasó, o no la vio. */
export const listaSiNo: Figura = (c) => {
  let r = 40, v = 0.25;
  const s = svg(c.raiz, "Respuestas de cien personas con los dos formatos"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "A cuántos les pasó", min: 5, max: 95, paso: 1, valor: r, formato: (x) => `${x} %`, alMover: (x) => { r = x; pinta(); } });
  const m2 = mando(g, { rotulo: "No llegan a leer la opción", min: 0, max: 0.6, paso: 0.01, valor: v, formato: (x) => pct(x), alMover: (x) => { v = x; pinta(); } });
  casos([m1, m2], [["Falta de agua", [40, 0.25]], ["El taller, como en el estudio", [52, 0.31]], ["Todos leen todo", [40, 0]]]);
  const pinta = () => {
    const a = r * (1 - v), W = s.ancho(), X = (p: number) => (p / 100) * W;
    const d = rotulo(W, 24, "Sí o no en cada opción", `${r} % dice sí`) + rec(0, 24, W, 36, C.poblacion, filete) + rec(0, 24, X(r), 36, C.muestra) + rotulo(W, 100, "Marque todas", `${corto(a)} % marca`) + rec(0, 100, W, 36, C.poblacion, filete) + rec(X(a), 100, X(r) - X(a), 36, C.claro, filete) + rec(0, 100, X(a), 36, C.muestra) + leyenda(0, 166, C.muestra, "contestó que sí") + leyenda(0, 190, C.claro, "le pasó y dejó la casilla vacía") + leyenda(0, 214, C.poblacion, "no le pasó");
    pon(s, W, 220, d);
    cuenta(c.raiz, `Marcan = ${dato(m1, r)} × (1 − ${dato(m2, fijo(v, 2))}) = <b>${corto(a)}</b>`);
    nota.textContent = v === 0 ? "Si todos leen la lista entera, los dos formatos dan lo mismo." : `De ${corto(100 - a)} casillas vacías, ${corto(r - a)} son de gente a la que sí le pasó. En la base se ven iguales.`;
  };
  c.dibuja(pinta);
};

/** Una línea en la pantalla y lo que cubre el dedo. */
export const deslizador: Figura = (c) => {
  let L = 60, w = 8, x = 72;
  const s = svg(c.raiz, "Línea de respuesta con la marca y lo que cubre el dedo"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Largo de la línea", letra: "L", min: 40, max: 200, paso: 5, valor: L, formato: (v) => `${v} mm`, alMover: (v) => { L = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Ancho del dedo o la flecha", min: 1, max: 14, paso: 1, valor: w, formato: (v) => `${v} mm`, alMover: (v) => { w = v; pinta(); } });
  const m3 = mando(g, { rotulo: "Lo que quiere contestar", min: 0, max: 100, paso: 1, valor: x, alMover: (v) => { x = v; pinta(); } });
  casos([m1, m2, m3], [["Teléfono", [60, 8, 72]], ["Computadora", [150, 1, 72]], ["Tableta", [130, 8, 72]]]);
  const pinta = () => {
    const W = s.ancho(), iz = 12, u = (W - 2 * iz) / 200, l = L * u, X = (v: number) => iz + (v / 100) * l, r = (w * u) / 2, a = Math.max(0, x - (50 * w) / L), b = Math.min(100, x + (50 * w) / L);
    const d = txt(0, 16, "La línea en la pantalla", { w: 600 }) + rec(X(x) - r, 34, 2 * r, 48, C.estimacion, 'opacity="0.35"') + lin([X(0), 58], [X(100), 58], C.tinta, 4) + [0, 50, 100].map((v) => lin([X(v), 50], [X(v), 66], C.tinta, 2) + txt(X(v), 102, v, { a: "middle", t: 14 })).join("") + circ(X(x), 58, 6, C.muestra, 'stroke="#fff" stroke-width="2"') + rotulo(W, 146, "Puede salir", `${fijo(a, 0)} a ${fijo(b, 0)}`) + rec(0, 146, W, 22, C.poblacion, filete) + rec((a / 100) * W, 146, Math.max(2, ((b - a) / 100) * W), 22, C.estimacion);
    pon(s, W, 172, d);
    cuenta(c.raiz, `Dentro del dedo = ${dato(m2, w)} / ${dato(m1, L)} × 100 = <b>${fijo((w / L) * 100, 1)}</b>`);
    nota.textContent = `${w >= 5 ? "El dedo" : "La flecha"} cubre ${fijo((w / L) * 100, 1)} puntos de la escala. ${w / L > 0.1 ? "Un número como 72 dice más de lo que la persona pudo apuntar." : "Aquí la puntería alcanza. Falta que la persona distinga 72 de 74."}`;
  };
  c.dibuja(pinta);
};

/** Recuerdo, centro de la escala y respuesta. */
export const rangosRespuesta: Figura = (c) => {
  let r = 2, m = 3.5, a = 0.3;
  const s = svg(c.raiz, "Horas que recuerda, centro de los rangos y lo que contesta"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Lo que recuerda", min: 0, max: 6, paso: 0.1, valor: r, formato: (v) => `${fijo(v, 1)} h`, alMover: (v) => { r = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Centro de los rangos", min: 0.5, max: 6, paso: 0.1, valor: m, formato: (v) => `${fijo(v, 1)} h`, alMover: (v) => { m = v; pinta(); } });
  const m3 = mando(g, { rotulo: "Se apoya en la escala", letra: "a", min: 0, max: 1, paso: 0.05, valor: a, formato: (v) => pct(v), alMover: (v) => { a = v; pinta(); } });
  casos([m1, m2, m3], [["Rangos altos", [2, 3.5, 0.3]], ["Rangos bajos", [2, 1.2, 0.3]], ["Lo sabe de memoria", [2, 3.5, 0]]]);
  const pinta = () => {
    const y = (1 - a) * r + a * m, W = s.ancho(), iz = 10, X = (v: number) => iz + (v / 6) * (W - 2 * iz);
    const eje = (Y: number) => lin([X(0), Y], [X(6), Y], C.tinta, 1.5) + [0, 1, 2, 3, 4, 5, 6].map((v) => lin([X(v), Y - 5], [X(v), Y + 5], C.tinta, 1.5) + txt(X(v), Y + 24, v, { a: "middle", t: 14 })).join("");
    const d = rotulo(W, 24, "Recuerda", `${fijo(r, 1)} horas`) + lin([X(0), 34], [X(r), 34], C.real, 12) + rotulo(W, 76, "Centro de los rangos que ve", `${fijo(m, 1)} horas`) + lin([X(0), 86], [X(m), 86], C.claro, 12) + rotulo(W, 128, "Contesta", `${fijo(y, 2)} horas`) + lin([X(0), 138], [X(y), 138], C.estimacion, 12) + eje(168);
    pon(s, W, 198, d);
    cuenta(c.raiz, `= (1 − ${dato(m3, fijo(a, 2))}) × ${dato(m1, fijo(r, 1))} + ${fijo(a, 2)} × ${dato(m2, fijo(m, 1))} = <b>${fijo(y, 2)}</b>`);
    const dif = Math.round(60 * (y - r));
    nota.textContent = dif === 0 ? "Contesta lo que recuerda. La escala no la movió." : `La escala le ${dif > 0 ? "sumó" : "quitó"} ${Math.abs(dif)} minutos. Es un modelo para razonar.`;
  };
  c.dibuja(pinta);
};

/** Tres tramos de ingreso y el promedio que sale de ellos. */
export const ingresoTramos: Figura = (c) => {
  let p = 30, q = 50, m = 3000;
  const s = svg(c.raiz, "Parte de la gente en cada tramo de ingreso y promedio estimado"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Hasta 1000 soles", min: 0, max: 50, paso: 5, valor: p, formato: (v) => `${v} %`, alMover: (v) => { p = v; pinta(); } });
  const m2 = mando(g, { rotulo: "De 1000 a 2000", min: 0, max: 50, paso: 5, valor: q, formato: (v) => `${v} %`, alMover: (v) => { q = v; pinta(); } });
  const m3 = mando(g, { rotulo: "Ingreso típico de los de arriba", min: 2000, max: 8000, paso: 250, valor: m, formato: num, alMover: (v) => { m = v; pinta(); } });
  casos([m1, m2, m3], [["El ejemplo", [30, 50, 3000]], ["Otro supuesto", [30, 50, 5000]], ["Zona de oficinas", [15, 40, 5000]]]);
  const pinta = () => {
    const z = 100 - p - q, y = (p * 500 + q * 1500 + z * m) / 100, W = s.ancho(), A = 170, X = (v: number) => (v / 8000) * W, alto = (v: number) => A - (v / 100) * (A - 26);
    const caja = (a: number, b: number, v: number, color: string, extra = "") => rec(X(a) + 1, alto(v), X(b) - X(a) - 2, A - alto(v), color, extra);
    const d = caja(0, 1000, p, C.muestra) + caja(1000, 2000, q, C.muestra) + caja(2000, 8000, z, C.claro, `${TINTA} ${CORTADA}`) + ([[500, p], [1500, q], [5000, z]] as const).map(([x, v]) => txt(X(x), alto(v) - 7, `${v} %`, { a: "middle", w: 600, t: 14 })).join("") + lin([0, A], [W, A], C.tinta, 1.5) + txt(X(1000), A + 20, "1000", { a: "middle", t: 13 }) + txt(X(2000) + 10, A + 20, "2000", { a: "middle", t: 13 }) + txt(W, A + 20, "sin techo", { a: "end", t: 14 }) + lin([X(m), A - 16], [X(m), A], C.tinta, 4) + lin([0, 228], [W, 228], C.tinta, 1.5) + circ(X(y), 228, 9, C.estimacion, 'stroke="#fff" stroke-width="2"') + txt(0, 212, "Promedio", { w: 600 }) + txt(W, 212, `${num(Math.round(y))} soles`, { a: "end", w: 600 });
    pon(s, W, 242, d);
    cuenta(c.raiz, `= (${dato(m1, p)} × 500 + ${dato(m2, q)} × 1500 + ${z} × ${dato(m3, m)}) / 100 = <b>${fijo(y, 0)}</b>`);
    nota.textContent = `El tramo de arriba tiene al ${z} % de la gente y pone el ${corto((z * m) / y)} % del promedio. Su ingreso típico es un supuesto.`;
  };
  c.dibuja(pinta);
};

/** Doscientas personas: quién lee y quién falla el control. */
export const preguntaControl: Figura = (c) => {
  let d0 = 0.1, sn = 0.7, f = 0.1;
  const s = svg(c.raiz, "Doscientas personas según si leen y si fallan el control"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Contestan sin leer", letra: "d", min: 0.01, max: 0.5, paso: 0.01, valor: d0, formato: (v) => pct(v), alMover: (v) => { d0 = v; pinta(); } });
  const m2 = mando(g, { rotulo: "De ellos, fallan", letra: "s", min: 0.05, max: 1, paso: 0.05, valor: sn, formato: (v) => pct(v), alMover: (v) => { sn = v; pinta(); } });
  const m3 = mando(g, { rotulo: "De los que leen, fallan", letra: "f", min: 0, max: 0.4, paso: 0.01, valor: f, formato: (v) => pct(v), alMover: (v) => { f = v; pinta(); } });
  casos([m1, m2, m3], [["Una orden confusa", [0.1, 0.7, 0.1]], ["Una pregunta clara", [0.1, 0.7, 0.01]], ["Muchos sin leer", [0.3, 0.7, 0.1]]]);
  const pinta = () => {
    const n = 200, a = Math.round(n * d0), af = Math.round(n * d0 * sn), bf = Math.round(n * (1 - d0) * f), W = s.ancho(), u = W / 25, r = Math.min(6.5, u * 0.38), v = (d0 * sn) / (d0 * sn + (1 - d0) * f);
    const puntos = Array.from({ length: n }, (_, i) => circ((Math.floor(i / 8) + 0.5) * u, 12 + (i % 8) * 17, r, i < af ? C.muestra : i < a ? C.claro : i < a + bf ? C.estimacion : C.poblacion, TINTA)).join("");
    pon(s, W, 304, puntos + leyenda(0, 170, C.muestra, `no lee y falla, ${af}`) + leyenda(0, 194, C.claro, `no lee y pasa, ${a - af}`) + leyenda(0, 218, C.estimacion, `lee y falla, ${bf}`) + leyenda(0, 242, C.poblacion, `lee y pasa, ${n - a - bf}`) + rotulo(W, 278, "De los que fallan, no leían", pct(v)) + rec(0, 278, W, 22, C.estimacion) + rec(0, 278, W * v, 22, C.muestra));
    cuenta(c.raiz, `= ${dato(m1, fijo(d0, 2))} × ${dato(m2, fijo(sn, 2))} / (${fijo(d0, 2)} × ${fijo(sn, 2)} + (1 − ${fijo(d0, 2)}) × ${dato(m3, fijo(f, 2))}) = <b>${fijo(v, 2)}</b>`);
    nota.textContent = v < 0.5 ? "Al borrar a los que fallan, se borra a más gente que leía que a gente que no." : v > 0.995 ? "Aquí solo fallan los que no leían. Casi nunca es así." : `De cada 100 personas que se borrarían, ${Math.round(100 * (1 - v))} estaban leyendo.`;
  };
  c.dibuja(pinta);
};

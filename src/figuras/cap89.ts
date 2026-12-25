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

/** Parte que sigue tomando leche materna a cada edad. El área es la duración promedio. */
export const duracionLactancia: Figura = (c) => {
  let v = [0.95, 0.9, 0.7, 0.4, 0.15, 0.05];
  const s = svg(c.raiz, "Parte que sigue tomando leche materna a cada edad"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const pone = (i: number, x: number) => { v = v.map((y, k) => (k === i ? x : y)); pinta(); };
  const m1 = mando(g, { rotulo: "De 6 a 11 meses", min: 0, max: 1, paso: 0.05, valor: v[1], formato: (x) => pct(x), alMover: (x) => pone(1, x) });
  const m2 = mando(g, { rotulo: "De 12 a 17", min: 0, max: 1, paso: 0.05, valor: v[2], formato: (x) => pct(x), alMover: (x) => pone(2, x) });
  const m3 = mando(g, { rotulo: "De 18 a 23", min: 0, max: 1, paso: 0.05, valor: v[3], formato: (x) => pct(x), alMover: (x) => pone(3, x) });
  casos([m1, m2, m3], [["El ejemplo", [0.9, 0.7, 0.4]], ["Se deja pronto", [0.4, 0.2, 0.1]], ["Todos hasta los dos años", [0.95, 0.95, 0.9]]]);
  const pinta = () => {
    const W = s.ancho(), H = 160, y0 = 28, x0 = 4, q = (W - 8) / 6, t = v.reduce((a, b) => a + b, 0), D = 6 * t;
    pon(s, W, y0 + H + 66, txt(0, 14, "Sigue tomando, por edad", { w: 600 }) + v.map((p, i) => rec(x0 + i * q, y0, q, H, C.poblacion, filete) + rec(x0 + i * q, y0 + H * (1 - p), q, H * p, C.estimacion) + txt(x0 + i * q + q / 2, y0 + H * (1 - p) - 5 + (p > 0.85 ? 18 : 0), pct(p), { a: "middle", t: 13, w: 600, color: p > 0.85 ? C.poblacion : C.tinta })).join("") + [0, 6, 12, 18, 24, 30].map((e, i) => txt(x0 + i * q, y0 + H + 18, e, { t: 13 })).join("") + txt(W - 4, y0 + H + 18, "36", { a: "end", t: 13 }) + txt(0, y0 + H + 42, `Área azul: ${fijo(D, 1)} meses de cada niño, en promedio.`, { t: 14, w: 600 }) + txt(0, y0 + H + 62, "Edad en meses", { t: 13 }));
    cuenta(c.raiz, `= 6 × (${v.map((x) => fijo(x, 2)).join(" + ")}) = <b>${fijo(D, 1)}</b>`);
    nota.textContent = v.some((x, i) => i > 0 && x > v[i - 1] + 1e-9) ? "La curva sube con la edad. Nadie vuelve a empezar: la costumbre cambió o la muestra es rara." : `Subir 10 puntos un solo grupo suma ${fijo(0.6, 1)} meses al promedio.`;
  };
  c.dibuja(pinta);
};

/** Historias de seis mujeres vistas a una edad. */
export const unionTemprana: Figura = (c) => {
  let e = 22;
  const U = [14, 16, 17, 17.5, 19, 21, 24, 99, 99, 99], s = svg(c.raiz, "Diez historias de unión, vistas a la edad de la encuesta"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Edad el día de la encuesta", min: 13, max: 29, paso: 1, valor: e, alMover: (v) => { e = v; pinta(); } });
  casos([m1], [["A los 22", [22]], ["A los 15", [15]], ["A los 17", [17]]]);
  const pinta = () => {
    const W = s.ancho(), X = (v: number) => ((Math.min(v, 30) - 10) / 20) * W, h = 18, y0 = 30, antes = U.filter((u) => u < 18 && u <= e).length, H = U.length * h;
    pon(s, W, y0 + H + 66, txt(0, 14, "Cada línea es la vida de una mujer", { w: 600 }) + rec(0, y0, X(e), H, C.poblacion, filete) + U.map((u, i) => { const y = y0 + i * h + h / 2; return lin([2, y], [X(e) - 2, y], C.claro, 3) + (u <= e ? lin([X(u), y], [X(e) - 2, y], u < 18 ? C.estimacion : C.muestra, 5) + circ(X(u), y, 5, u < 18 ? C.estimacion : C.muestra) : ""); }).join("") + lin([X(18), y0 - 6], [X(18), y0 + H + 4], C.tinta, 2, 'stroke-dasharray="5 4"') + txt(X(18) + 4, y0 + H + 18, "18 años", { t: 13 }) + txt(0, y0 + H + 18, "10", { t: 13 }) + leyenda(0, y0 + H + 42, C.estimacion, "unida antes de 18") + leyenda(W / 2, y0 + H + 42, C.muestra, "unida después"));
    cuenta(c.raiz, `= ${antes} / 10 = <b>${fijo(antes / 10, 1)}</b>`);
    nota.textContent = e < 18 ? `Se ven ${antes} de las 4 uniones tempranas. A las demás les falta tiempo.` : "Ya pasaron todas los 18. Se ven las 4 uniones tempranas, y el número no cambia más.";
  };
  c.dibuja(pinta);
};

/** Niños que no van y cuántos no tenían la edad. */
export const asistenciaEscolar: Figura = (c) => {
  let no = 90, chicos = 45;
  const N = 1000, s = svg(c.raiz, "Niños que no van a la escuela, con la edad del día y con la del inicio"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "No van, entre 1000", min: 20, max: 200, paso: 5, valor: no, alMover: (v) => { no = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Tenían 5 años en marzo", min: 0, max: 150, paso: 5, valor: chicos, alMover: (v) => { chicos = v; pinta(); } });
  casos([m1, m2], [["Encuesta en octubre", [90, 45]], ["Encuesta en abril", [50, 5]], ["Falta de verdad", [150, 20]]]);
  const pinta = () => {
    const W = s.ancho(), k = Math.min(chicos, no), q = W / 25, filas = Math.ceil(no / 25), a = Math.min(q, 14), y = 26 + filas * a + 20, r1 = no / N, r2 = (no - k) / (N - k);
    pon(s, W, 26 + 8 * 14 + 150, txt(0, 14, `Los ${no} que no van`, { w: 600 }) + Array.from({ length: no }, (_, i) => circ((i % 25) * q + q / 2, 26 + Math.floor(i / 25) * a + a / 2, a / 2 - 1.5, i < no - k ? C.estimacion : C.poblacion, TINTA)).join("") + leyenda(0, y, C.estimacion, `les tocaba, ${no - k}`) + leyenda(W / 2, y, C.poblacion, `tenían 5 años, ${k}`) + barra(W, y + 32, r1, 0.2, "Con la edad del día", pct(r1, 1), C.claro) + barra(W, y + 86, r2, 0.2, "Con la edad en marzo", pct(r2, 1), C.estimacion));
    cuenta(c.raiz, `= 1 − ${N - no} / (${N} − ${k}) = <b>${fijo(r2, 3)}</b>`);
    nota.textContent = k === 0 ? "Con todos en edad, los dos números son iguales." : `${k} de los que "no van" todavía no podían empezar. Aquí no se suman los que ya cumplieron doce.`;
  };
  c.dibuja(pinta);
};

/** Mil jóvenes repartidos entre estudiar y trabajar. */
export const sinEstudioEmpleo: Figura = (c) => {
  let E = 480, T = 420, B = 90;
  const s = svg(c.raiz, "Jóvenes que estudian, trabajan, hacen las dos cosas o ninguna"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Estudian", letra: "E", min: 100, max: 600, paso: 10, valor: E, alMover: (v) => { E = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Trabajan", letra: "T", min: 100, max: 500, paso: 10, valor: T, alMover: (v) => { T = v; pinta(); } });
  const m3 = mando(g, { rotulo: "Las dos cosas", letra: "B", min: 0, max: 200, paso: 10, valor: B, alMover: (v) => { B = v; pinta(); } });
  casos([m1, m2, m3], [["El ejemplo", [480, 420, 90]], ["Muchos hacen ambas", [480, 420, 200]], ["Pocos estudian", [250, 420, 50]]]);
  const pinta = () => {
    const W = s.ancho(), b = Math.min(B, E, T, 200), bb = Math.max(b, E + T - 1000), t = (1000 - (E + T - bb)) / 1000, X = (v: number) => (v / 1000) * W, dos = Math.max(0, (1000 - E - T) / 1000);
    pon(s, W, 262, txt(0, 14, "Mil jóvenes", { w: 600 }) + rec(0, 24, W, 44, C.poblacion, filete) + rec(0, 24, X(E - bb), 44, C.claro) + rec(X(E - bb), 24, X(bb), 44, C.muestra) + rec(X(E), 24, X(T - bb), 44, C.estimacion) + leyenda(0, 88, C.claro, "estudian") + leyenda(W / 2, 88, C.estimacion, "trabajan") + leyenda(0, 110, C.muestra, "las dos cosas") + leyenda(W / 2, 110, C.poblacion, "ninguna") + barra(W, 148, t, 1, "Ni estudian ni trabajan", pct(t), C.estimacion) + barra(W, 202, dos, 1, "Si restas dos veces a quienes hacen ambas", pct(dos), C.claro));
    cuenta(c.raiz, `= (1000 − (${dato(m1, E)} + ${dato(m2, T)} − ${dato(m3, bb)})) / 1000 = <b>${fijo(t, 2)}</b>`);
    nota.textContent = bb === 0 ? "Si nadie hace las dos cosas, basta con restar." : `Olvidar a quienes hacen las dos cosas quita ${fijo(100 * (t - dos), 0)} puntos.`;
  };
  c.dibuja(pinta);
};

/** Hogares y personas con internet. */
export const accesoInternet: Figura = (c) => {
  let si = 60, a = 3, b = 5;
  const s = svg(c.raiz, "Hogares con internet y personas que viven en ellos"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Hogares con internet, de 100", min: 5, max: 95, paso: 5, valor: si, alMover: (v) => { si = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Personas en cada uno", min: 1, max: 8, paso: 1, valor: a, alMover: (v) => { a = v; pinta(); } });
  const m3 = mando(g, { rotulo: "Personas en los otros", min: 1, max: 8, paso: 1, valor: b, alMover: (v) => { b = v; pinta(); } });
  casos([m1, m2, m3], [["El ejemplo", [60, 3, 5]], ["Mismo tamaño", [60, 4, 4]], ["Grandes conectados", [60, 5, 2]]]);
  const pinta = () => {
    const W = s.ancho(), con = si * a, sin = (100 - si) * b, p = con / (con + sin), q = W / 20, k = Math.min(q, 18);
    pon(s, W, 5 * k + 172, txt(0, 14, "Cien hogares", { w: 600 }) + Array.from({ length: 100 }, (_, i) => rec((i % 20) * q + 1, 24 + Math.floor(i / 20) * k, q - 4, k - 4, i < si ? C.estimacion : C.poblacion, TINTA)).join("") + leyenda(0, 5 * k + 44, C.estimacion, `con internet, ${con} personas`) + leyenda(0, 5 * k + 68, C.poblacion, `sin internet, ${sin} personas`) + barra(W, 5 * k + 106, p, 1, "Gente que vive con internet", pct(p), C.estimacion));
    cuenta(c.raiz, `= ${si} × ${a} / (${si} × ${a} + ${100 - si} × ${b}) = <b>${fijo(p, 2)}</b>`);
    nota.textContent = a === b ? "Con hogares del mismo tamaño, los dos porcentajes coinciden." : `El ${si} % de los hogares tiene internet, y el ${pct(p)} de la gente.`;
  };
  c.dibuja(pinta);
};

/** Escalera de cuatro aspectos: manda el más bajo. */
export const nivelesElectricidad: Figura = (c) => {
  let v = [4, 2, 4, 5];
  const NOM = ["Horas al día", "Horas de noche", "Capacidad", "Costo"], s = svg(c.raiz, "Nivel de cada aspecto y nivel del hogar"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const ms = NOM.map((n, i) => mando(g, { rotulo: n, min: 0, max: 5, paso: 1, valor: v[i], alMover: (x) => { v = v.map((y, k) => (k === i ? x : y)); pinta(); } }));
  casos(ms, [["El ejemplo", [4, 2, 4, 5]], ["Más potencia", [4, 2, 5, 5]], ["Luz de noche", [4, 4, 4, 5]]]);
  const pinta = () => {
    const W = s.ancho(), q = W / 4, h = 24, y0 = 26, N = Math.min(...v), y = (n: number) => y0 + (5 - n) * h, freno = NOM.filter((_, i) => v[i] === N);
    pon(s, W, y0 + 5 * h + 62, txt(0, 14, "Nivel de cada aspecto", { w: 600 }) + v.map((n, i) => Array.from({ length: 5 }, (_, k) => rec(i * q + 4, y(k + 1), q - 8, h - 3, k < n ? (n === N ? C.estimacion : C.muestra) : C.poblacion, TINTA)).join("") + txt(i * q + q / 2, y0 + 5 * h + 18, ["Horas", "Noche", "Potencia", "Costo"][i], { a: "middle", t: 14, w: 600 })).join("") + lin([0, y(N) - 2], [W, y(N) - 2], C.tinta, 3) + txt(0, y0 + 5 * h + 50, `Nivel del hogar: ${N}`, { w: 600 }));
    cuenta(c.raiz, `mín(${v.join(", ")}) = <b>${N}</b>`);
    nota.textContent = N === 5 ? "Nada lo frena." : `Lo frena${freno.length > 1 ? "n" : ""}: ${freno.join(" y ").toLowerCase()}. Subir otro aspecto no cambia nada.`;
  };
  c.dibuja(pinta);
};

/** Días de cada estrategia y el índice. */
export const estrategiasComida: Figura = (c) => {
  let d = [5, 3, 2, 1, 2];
  const w = [1, 1, 1, 2, 3], NOM = ["Más barato", "Porción chica", "Menos comidas", "Prestado", "Adultos comen menos"], s = svg(c.raiz, "Días de cada estrategia por su peso"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const ms = NOM.map((n, i) => mando(g, { rotulo: `${n}, días`, letra: `d_${i + 1}`, min: 0, max: 7, paso: 1, valor: d[i], alMover: (x) => { d = d.map((y, k) => (k === i ? x : y)); pinta(); } }));
  casos(ms, [["El ejemplo", [5, 3, 2, 1, 2]], ["Leve", [3, 0, 0, 0, 0]], ["Grave", [7, 7, 6, 5, 5]]]);
  const pinta = () => {
    const W = s.ancho(), T = d.reduce((a, x, i) => a + x * w[i], 0), X = (v: number) => (v / 56) * W;
    let x = 0;
    pon(s, W, 146, txt(0, 14, "Índice del hogar", { w: 600 }) + txt(W, 14, T, { a: "end", w: 600 }) + rec(0, 24, W, 40, C.poblacion, filete) + d.map((v, i) => { const a = v * w[i], r = rec(X(x), 24, X(a), 40, w[i] === 1 ? C.claro : w[i] === 2 ? C.estimacion : C.muestra); x += a; return r; }).join("") + lin([X(3.5), 20], [X(3.5), 72], C.tinta, 2, 'stroke-dasharray="4 3"') + lin([X(18.5), 20], [X(18.5), 72], C.tinta, 3) + txt(X(18.5), 88, "crisis, desde 19", { t: 13, w: 600 }) + leyenda(0, 112, C.claro, "peso 1") + leyenda(W / 3, 112, C.estimacion, "prestado, 2") + leyenda(0, 136, C.muestra, "adultos comen menos, 3"));
    cuenta(c.raiz, `= ${dato(ms[0], d[0])} + ${dato(ms[1], d[1])} + ${dato(ms[2], d[2])} + 2 × ${dato(ms[3], d[3])} + 3 × ${dato(ms[4], d[4])} = <b>${T}</b>`);
    nota.textContent = T <= 3 ? "Sin problema o muy leve." : T <= 18 ? (T >= 16 ? "Presionado, y a un paso de la crisis." : "El hogar está presionado.") : T < 43 ? "Está en crisis." : "Es algo más grave que una crisis.";
  };
  c.dibuja(pinta);
};

/** Cruce entre lo que se gana y lo que se pide. */
export const ingresoMinimo: Figura = (c) => {
  let a = 4.56, b = 0.4;
  const s = svg(c.raiz, "Ingreso del hogar y el mínimo que declara necesitar"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Altura de la recta", letra: "a", min: 3, max: 6, paso: 0.02, valor: a, formato: (v) => fijo(v, 2), alMover: (v) => { a = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Cuánto sube lo que se pide", letra: "b", min: 0.1, max: 0.6, paso: 0.02, valor: b, formato: (v) => fijo(v, 2), alMover: (v) => { b = v; pinta(); } });
  casos([m1, m2], [["El ejemplo", [4.56, 0.4]], ["Piden menos", [4.3, 0.4]], ["Piden según lo que ganan", [3.3, 0.56]]]);
  const pinta = () => {
    const W = s.ancho(), H = 190, y0 = 28, z = Math.exp(a / (1 - b)), max = 5000, x0 = 4, X = (v: number) => x0 + (v / max) * (W - 8), Y = (v: number) => y0 + H - (Math.min(v, max) / max) * H, f = (y: number) => Math.exp(a + b * Math.log(y)), dentro = z < max * 0.98;
    const cur = Array.from({ length: 50 }, (_, i) => 100 + i * 100).filter((v) => f(v) <= max).map((v, i) => `${i ? "L" : "M"}${X(v).toFixed(1)} ${Y(f(v)).toFixed(1)}`).join("");
    pon(s, W, y0 + H + 68, txt(0, 14, "Lo que piden, en soles", { w: 600 }) + rec(x0, y0, W - 8, H, C.poblacion, filete) + (dentro ? rec(x0, y0, X(z) - x0, H, C.claro) : "") + lin([X(0), Y(0)], [X(max), Y(max)], C.tinta, 2, 'stroke-dasharray="6 4"') + (cur ? `<path d="${cur}" fill="none" stroke="${C.estimacion}" stroke-width="4"/>` : "") + (dentro ? circ(X(z), Y(z), 7, C.muestra) : "") + txt(W - 4, y0 + H + 18, "ganan 5000", { a: "end", t: 13 }) + leyenda(0, y0 + H + 40, C.estimacion, "lo que piden") + leyenda(W / 2, y0 + H + 40, C.claro, "sienten que no llegan") + txt(0, y0 + H + 64, "Línea cortada: piden justo lo que ganan.", { t: 13 }));
    cuenta(c.raiz, `= ${dato(m1, fijo(a, 2))} / (1 − ${dato(m2, fijo(b, 2))}) = <b>${fijo(a / (1 - b), 2)}</b>`);
    nota.textContent = dentro ? `La exponencial de ese número da la línea: ${num(Math.round(z))} soles.` : "El cruce queda fuera del dibujo. Con esos datos la línea es poco creíble.";
  };
  c.dibuja(pinta);
};

import { num, suma } from "../comun/numeros";
import { C, casos, circ, dice, elige, el, filete, lin, mando, real, rec, svg, txt, type Figura } from "./kit";
import { conNotas } from "./notas";

const BORDE = 'stroke="#fff" stroke-width="1.5"', serie = (n: number) => [...Array(n)].map((_, i) => i);
const campana = (x: number, m: number, d: number) => Math.exp(-((x - m) ** 2) / (2 * d * d));
/** Reparte un total de casos en 42 días según una forma. */
const reparte = (f: (d: number) => number, total: number) => { const v = serie(42).map(f), s = suma(v); return v.map((x) => Math.round((total * x) / s)); };
const incuba = (d: number) => (d > 3 ? Math.exp(-(Math.log((d - 3) / 9) ** 2) / 0.4) / (d - 3) : 0);
const BROTES = {
  una: reparte((d) => incuba(d - 2), 90),
  sigue: reparte((d) => suma(serie(27).map((i) => incuba(d - 2 - i))), 150),
  contagio: serie(42).map((d) => Math.round(1.2 * campana(d, 4, 1.2) + 3.4 * campana(d, 18, 1.8) + 8.5 * campana(d, 32, 2.2))),
};
/** Tres formas de un brote y el ancho de las barras. */
export const curvaBrote: Figura = (c) => {
  let que: keyof typeof BROTES = "una", ancho: 1 | 3 | 7 = 1;
  const s = svg(c.raiz, "Casos según el día en que empezaron"), nota = dice(c.raiz);
  elige(c.raiz, [["una", "Una comida"], ["sigue", "Un pozo"], ["contagio", "Contagio"]] as const, que, (v) => { que = v; pinta(); }, "Origen");
  elige(c.raiz, [[1, "1 día"], [3, "3 días"], [7, "7 días"]] as const, ancho, (v) => { ancho = v; pinta(); }, "Ancho de la barra");
  const pinta = () => {
    const v = BROTES[que], b = serie(42 / ancho).map((i) => suma(v.slice(i * ancho, (i + 1) * ancho))), M = Math.max(...b), W = s.ancho(), H = 240, w = (W - 8) / b.length;
    const N = conNotas(W, H, rec(0, 8, W, 186, C.poblacion) + b.map((x, i) => rec(4 + w * i + (ancho === 1 ? 0.5 : 1.5), 194 - (x / M) * 164, w - (ancho === 1 ? 1 : 3), (x / M) * 164, C.muestra)).join("") + lin([0, 194], [W, 194], C.tinta, 2) + [1, 14, 28, 42].map((d) => txt(4 + ((W - 8) * (d - 0.5)) / 42, 213, d, { a: "middle", t: 14 })).join("") + txt(0, 235, "día de inicio de los síntomas", { t: 14 }) + txt(8, 26, `la barra más alta: ${M} casos`, { t: 14 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = que === "una" ? "Sube rápido, baja despacio y termina. Todos se expusieron el mismo día." : que === "sigue" ? "Sube y se queda alto mientras la fuente sigue abierta. Baja cuando se cierra." : ancho === 7 ? "Con barras de una semana las olas se ven menos. Conviene probar varios anchos." : "Cada ola sale de la anterior y es más grande.";
  };
  c.dibuja(pinta);
};

/** La razón de momios y la de riesgos al cambiar los controles. */
export const casosControles: Figura = (c) => {
  const s = svg(c.raiz, "Dos razones calculadas con el mismo estudio"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz), m = mando(g, { rotulo: "Controles por caso", min: 1, max: 10, paso: 1, valor: 2, alMover: () => pinta() });
  const pinta = () => {
    const k = m.valor(), b = 28 * k, d = 112 * k, rr = 60 / (60 + b) / (80 / (80 + d)), e = Math.sqrt(1 / 60 + 1 / 80 + 1 / b + 1 / d), lo = 3 * Math.exp(-1.96 * e), hi = 3 * Math.exp(1.96 * e);
    const W = s.ancho(), H = 262, X = (v: number) => 14 + ((v - 1) / 5) * (W - 28), barra = (y: number, r: string, p: number) => txt(0, y - 6, r, { t: 14 }) + rec(0, y, W, 26, C.poblacion, filete) + rec(0, y, W * p, 26, C.muestra);
    const N = conNotas(W, H, barra(22, "140 casos: en negro, usan leña", 60 / 140) + barra(76, `${140 * k} controles: en negro, usan leña`, 0.2) + rec(0, 118, W, 116, C.poblacion) + real([X(3), 118], [X(3), 234])
      + txt(10, 140, "Razón de momios", { t: 14, w: 600, halo: "#fff" }) + lin([X(lo), 156], [X(hi), 156], C.estimacion, 5) + circ(X(3), 156, 9, C.estimacion, BORDE) + txt(10, 194, "Razón de riesgos", { t: 14, w: 600, halo: "#fff" }) + circ(X(rr), 212, 9, C.muestra, BORDE) + [1, 2, 3, 4, 5, 6].map((v) => txt(X(v), 254, v, { a: "middle", t: 14 })).join(""), {});
    s.pon(W, N.H, N.s);
    nota.textContent = `La razón de momios es 3, igual que en la población, con un margen de ${num(lo, 1)} a ${num(hi, 1)}. La de los riesgos sale ${num(rr, 2)} y cambia con los controles.`;
  };
  c.dibuja(pinta);
};

/** Lo que declara cada grupo y la razón que sale. */
export const errorExposicion: Figura = (c) => {
  let efecto: 1 | 3 = 1;
  const s = svg(c.raiz, "Exposición real y declarada en casos y controles"), nota = dice(c.raiz);
  elige(c.raiz, [[1, "Sin efecto"], [3, "Triplica los momios"]] as const, efecto, (v) => { efecto = v; pinta(); }, "En realidad");
  const g = el("div", "mandos", "", c.raiz), f = (v: number) => `${v} %`, a = mando(g, { rotulo: "Casos que lo recuerdan", min: 50, max: 100, paso: 5, valor: 95, formato: f, alMover: () => pinta() }), b = mando(g, { rotulo: "Controles que lo recuerdan", min: 50, max: 100, paso: 5, valor: 70, formato: f, alMover: () => pinta() });
  const pinta = () => {
    const E = efecto === 1 ? [60, 60] : [100, 50], D = [(E[0] * a.valor()) / 100, (E[1] * b.valor()) / 100], or = D[0] / (200 - D[0]) / (D[1] / (200 - D[1])), W = s.ancho(), H = 244, X = (v: number) => 16 + (Math.log2(v / 0.4) / Math.log2(20)) * (W - 32);
    const fila = (y: number, r: string, i: number) => txt(0, y - 6, `${r}: lo declaran ${num(D[i], 0)} de ${E[i]} expuestos`, { t: 14 }) + rec(0, y, W, 28, C.poblacion, filete) + rec(0, y, (W * E[i]) / 200, 28, C.claro) + rec(0, y, (W * D[i]) / 200, 28, C.muestra);
    const N = conNotas(W, H, fila(22, "Casos", 0) + fila(80, "Controles", 1) + txt(0, 136, "Razón de momios: en rojo la real, en azul la que sale", { t: 14 }) + rec(0, 146, W, 66, C.poblacion) + real([X(efecto), 146], [X(efecto), 212]) + circ(X(or), 179, 10, C.estimacion, BORDE) + [0.5, 1, 2, 4, 8].map((v) => txt(X(v), 234, v, { a: "middle", t: 14 })).join(""), {});
    s.pon(W, N.H, N.s);
    const igual = a.valor() === b.valor();
    nota.textContent = `Sale ${num(or, 2)} y la real es ${efecto}. ${igual ? (a.valor() === 100 ? "Todos recuerdan, no hay error." : efecto === 1 ? "Se olvidan igual y no aparece nada." : "Se olvidan igual y el efecto se ve más chico.") : a.valor() > b.valor() ? "Los casos recuerdan más, y eso agranda la relación." : "Los controles recuerdan más, y eso achica la relación."}`;
  };
  c.dibuja(pinta);
};

/** Dos estratos, la tabla junta y la razón común. */
export const mantelHaenszel: Figura = (c) => {
  const s = svg(c.raiz, "Razones de momios por edad, juntas y común"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz), m = mando(g, { rotulo: "Con leña y 60 años o más", min: 5, max: 125, paso: 5, valor: 80, formato: (v) => `${v} de 130`, alMover: () => pinta() });
  casos([m], [["El ejemplo", [80]], ["Edades parecidas", [20]], ["Casi todos mayores", [120]]]);
  const pinta = () => {
    const u = m.valor(), T = [[u * 0.5, u * 0.5, 20, 40], [(130 - u) * 0.12, (130 - u) * 0.88, 20, 360]], or = ([a, b, x, d]: number[]) => (a * d) / (b * x), n = T.map(suma), junta = or(serie(4).map((i) => T[0][i] + T[1][i])), mh = suma(T.map(([a, , , d], i) => (a * d) / n[i])) / suma(T.map(([, b, x], i) => (b * x) / n[i]));
    const W = s.ancho(), H = 262, X = (v: number) => 14 + (Math.log2(v / 0.9) / Math.log2(16 / 0.9)) * (W - 28);
    const F = [["60 años o más", or(T[0]), 0], ["Menos de 60", or(T[1]), 0], ["Todos juntos", junta, 1], ["Razón común", mh, 2]] as const;
    const N = conNotas(W, H, rec(0, 4, W, 232, C.poblacion) + rec(X(2), 4, X(or(T[1])) - X(2), 232, C.claro) + F.map(([r, v, k], i) => txt(W - 8, 24 + 58 * i, `${r}: ${num(v, 2)}`, { a: "end", t: 14, w: 600, halo: "#fff" }) + circ(X(v), 45 + 58 * i, 9, k === 0 ? C.muestra : k === 1 ? C.poblacion : C.estimacion, k === 1 ? 'stroke="#15171b" stroke-width="4"' : BORDE)).join("") + [1, 2, 4, 8, 16].map((v) => txt(X(v), 256, v, { a: "middle", t: 14 })).join(""), {});
    s.pon(W, N.H, N.s);
    nota.textContent = `${num((100 * u) / 130, 0)} % de quienes usan leña tiene 60 o más, contra 14 % de los demás. ${junta > 2.75 ? "La tabla junta suma la edad al efecto." : junta < 1.8 ? "La tabla junta esconde parte del efecto." : "Con edades parecidas, la tabla junta casi no engaña."} La razón común es ${num(mh, 2)}.`;
  };
  c.dibuja(pinta);
};

/** Ancho: a cuántos toca. Alto: el riesgo. En azul, lo que se evitaría. */
export const fraccionAtribuible: Figura = (c) => {
  const s = svg(c.raiz, "Casos de los expuestos y de los demás"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz), p = mando(g, { rotulo: "Personas expuestas", min: 1, max: 100, paso: 1, valor: 30, formato: (v) => `${v} %`, alMover: () => pinta() }), r = mando(g, { rotulo: "Riesgo relativo", min: 1, max: 10, paso: 0.5, valor: 3, alMover: () => pinta() });
  casos([p, r], [["Leña", [30, 3]], ["Rara y fuerte", [1, 10]], ["Común y suave", [60, 1.5]]]);
  const pinta = () => {
    const q = p.valor() / 100, k = r.valor(), fa = (q * (k - 1)) / (1 + q * (k - 1)), W = s.ancho(), H = 262, x0 = 30, L = W - x0, Y = (v: number) => 216 - (v / 10.5) * 206;
    const N = conNotas(W, H, [1, 5, 10].map((v) => txt(24, Y(v) + 5, v, { a: "end", t: 14 })).join("") + rec(x0, 8, L, 208, C.poblacion) + rec(x0, Y(1), L, 216 - Y(1), C.muestra) + rec(x0, Y(k), L * q, Y(1) - Y(k), C.estimacion) + lin([x0, 216], [W, 216], C.tinta, 2) + lin([x0 + L * q, 212], [x0 + L * q, 222], C.tinta, 3) + txt(x0, 238, `ancho: el ${p.valor()} % está expuesto`, { t: 14 }) + txt(x0, 257, "alto: riesgo, 1 es sin exposición", { t: 14 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = k === 1 ? "La exposición no aumenta el riesgo. No evitaría ningún caso quitarla." : `En azul, los casos que agrega la exposición: ${num(100 * fa, 1)} % del total. En negro, los que habría de todos modos.`;
  };
  c.dibuja(pinta);
};

/** La letalidad que se calcula hoy contra la real. */
export const letalidad: Figura = (c) => {
  const s = svg(c.raiz, "Letalidad calculada y letalidad real"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz), D = (v: number) => `${v} días`;
  const t = mando(g, { rotulo: "Del diagnóstico a la muerte", min: 0, max: 28, paso: 1, valor: 21, formato: D, alMover: () => pinta() }), d = mando(g, { rotulo: "Los casos se duplican cada", min: 4, max: 60, paso: 1, valor: 14, formato: D, alMover: () => pinta() }), k = mando(g, { rotulo: "Infectados que se detectan", min: 10, max: 100, paso: 5, valor: 100, formato: (v) => `${v} %`, alMover: () => pinta() });
  casos([t, d, k], [["Brote que crece", [21, 14, 100]], ["Solo los graves", [0, 60, 20]], ["Los dos errores", [21, 14, 35]]]);
  const pinta = () => {
    const falta = 2 ** (t.valor() / d.valor()), sobra = 100 / k.valor(), v = (2 * sobra) / falta, W = s.ancho(), H = 132, X = (x: number) => 8 + (x / 21) * (W - 16);
    const N = conNotas(W, H, txt(0, 16, "en azul, muertes entre casos de hoy; en rojo, la real", { t: 14 }) + rec(0, 26, W, 80, C.poblacion) + rec(X(0), 42, X(v) - X(0), 48, C.estimacion) + lin([X(0), 26], [X(0), 106], C.tinta, 2) + real([X(2), 30], [X(2), 102]) + [0, 5, 10, 15, 20].map((x) => txt(X(x), 126, `${x} %`, { a: x ? "middle" : "start", t: 14 })).join(""), {});
    s.pon(W, N.H, N.s);
    nota.textContent = `Hoy se calcula ${num(v, 1)} % y la real es 2 %. ${falta > 1.02 ? `Las muertes que faltan la dividen entre ${num(falta, 1)}.` : ""}${sobra > 1 ? ` Los casos no detectados la multiplican por ${num(sobra, 1)}.` : ""}`;
  };
  c.dibuja(pinta);
};

/** Casos por generación. */
export const reproduccion: Figura = (c) => {
  const s = svg(c.raiz, "Casos esperados en cada generación"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz), r = mando(g, { rotulo: "Contagios por caso, sin inmunes", min: 0.5, max: 5, paso: 0.1, valor: 3, formato: (v) => num(v, 1), alMover: () => pinta() }), v = mando(g, { rotulo: "Población inmune", min: 0, max: 95, paso: 1, valor: 40, formato: (x) => `${x} %`, alMover: () => pinta() });
  casos([r, v], [["Sin inmunes", [3, 0]], ["Se frena", [3, 40]], ["Se apaga", [3, 75]]]);
  const pinta = () => {
    const R = r.valor() * (1 - v.valor() / 100), W = s.ancho(), H = 262, w = W / 6, paso = 8, cab = Math.max(1, Math.floor((w - 10) / paso)), filas = 23;
    const col = serie(6).map((k) => { const x = 4 * R ** k, n = Math.min(Math.round(x), cab * filas), x0 = w * (k + 0.5) - ((Math.min(cab, Math.max(n, 1)) - 1) * paso) / 2; return serie(n).map((i) => circ(x0 + (i % cab) * paso, 208 - Math.floor(i / cab) * paso, 3.3, C.muestra)).join("") + txt(w * (k + 0.5), 234, x < 9.95 ? num(x, 1) : num(x, 0), { a: "middle", t: 14, w: 600 }); }).join("");
    const N = conNotas(W, H, rec(0, 8, W, 208, C.poblacion) + col + txt(0, 257, 4 * R ** 5 > cab * filas ? "casos esperados; la columna llena sigue hacia arriba" : "casos esperados en cada paso, desde 4", { t: 14 }), {});
    s.pon(W, N.H, N.s);
    const umbral = 100 * (1 - 1 / r.valor());
    nota.textContent = `Cada caso contagia a ${num(R, 2)}. ${R > 1.005 ? "Los casos crecen." : R < 0.995 ? `El brote se apaga, con ${num(4 / (1 - R), 0)} casos en total.` : "Los casos se mantienen."} ${r.valor() > 1 ? `Para frenarlo hace falta más de ${num(umbral, 0)} % de inmunes.` : "Se apagaría sin ningún inmune."}`;
  };
  c.dibuja(pinta);
};

/** Vacunados en la población y entre los enfermos. */
export const efectividadVacuna: Figura = (c) => {
  const s = svg(c.raiz, "Parte vacunada de la población y de los enfermos"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz), f = (v: number) => `${v} %`, p = mando(g, { rotulo: "Población vacunada", min: 5, max: 99, paso: 1, valor: 90, formato: f, alMover: () => pinta() }), e = mando(g, { rotulo: "Efectividad", min: 0, max: 95, paso: 5, valor: 80, formato: f, alMover: () => pinta() });
  casos([p, e], [["El ejemplo", [90, 80]], ["No protege", [90, 0]], ["Pocos vacunados", [30, 80]]]);
  const pinta = () => {
    const a = p.valor() / 100, q = (a * (1 - e.valor() / 100)) / (1 - (a * e.valor()) / 100), casosDe = 100 * (1 - (a * e.valor()) / 100), W = s.ancho(), H = 172, fila = (y: number, r: string, x: number) => txt(0, y - 8, r, { t: 14, w: 600 }) + rec(1, y, W - 2, 44, C.poblacion, filete) + rec(1, y, (W - 2) * x, 44, C.muestra) + (x > 0.16 ? txt(10, y + 28, `${num(100 * x, 0)} %`, { t: 16, w: 600, color: "#fff" }) : txt((W - 2) * x + 10, y + 28, `${num(100 * x, 0)} %`, { t: 16, w: 600 }));
    const N = conNotas(W, H, fila(24, "De toda la población, vacunados", a) + fila(100, "De los enfermos, vacunados", q) + txt(0, 167, "en negro, los vacunados", { t: 14 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = `${num(100 * q, 0)} % de los enfermos está vacunado. ${e.valor() ? `De cada 100 que se habrían enfermado sin vacuna, se enferman ${num(casosDe, 0)}.` : "Es la misma parte que en la población: la vacuna no hace nada."}`;
  };
  c.dibuja(pinta);
};

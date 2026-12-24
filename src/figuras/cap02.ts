import { fijo, media, num, S2, suma } from "../comun/numeros";
import { DISTRITOS, distrito, GASTO, MANZANAS, MU, TODOS } from "./ciudad3d";
import { apunta, boton, C, circ, dice, el, elige, fila, filete, lin, mando, real, rec, svg, txt, type Figura } from "./kit";

const pct = (x: number, d = 0) => `${num(100 * x, d)} %`;
const col = (k: number) => k % 30, fil = (k: number) => Math.floor(k / 30);
const sitio = (c: number) => c + Math.floor(c / 5) * 0.35 + Math.floor(c / 15) * 0.9;
/** Plano de los 900 hogares: cada uno con su color. */
const plano = (x: number, lado: number, color: (k: number) => string, y = 0) => { const u = lado / (sitio(29) + 1); return TODOS.map((k) => rec(x + sitio(col(k)) * u, y + sitio(fil(k)) * u, u * 0.86, u * 0.86, color(k))).join(""); };

/** La tabla y la ciudad: elegir entre quiénes se divide. */
export const tablaCondicional: Figura = (c) => {
  let d = 0, entre: "fila" | "columna" | "todos" = "fila";
  const bajo = (k: number) => GASTO[k] < 16;
  elige(c.raiz, [[0, "Distrito 1"], [1, "Distrito 2"], [2, "Distrito 3"], [3, "Distrito 4"]], d, (v) => { d = v; pinta(); }, "Distrito");
  el("p", "rotulo", "Dividir entre", c.raiz);
  elige(c.raiz, [["fila", "los del distrito"], ["columna", "los que gastan poco"], ["todos", "todos"]], entre, (v) => { entre = v; pinta(); }, "Dividir entre");
  const s = svg(c.raiz, "Plano de La Ciudad con el grupo elegido encendido"), t = el("div", "tabla-viva", "", c.raiz), nota = dice(c.raiz);
  const pinta = () => {
    const W = s.ancho(), L = Math.min(W, 380), T = 58, u = L / (sitio(29) + 1), base = (k: number) => (entre === "fila" ? distrito(k) === d : entre === "columna" ? bajo(k) : true);
    const luz = (l: number[]) => (l.length ? l.reduce((a, k) => (fil(k) * 40 + Math.abs(col(k) - (d % 2) * 15 - 7) < fil(a) * 40 + Math.abs(col(a) - (d % 2) * 15 - 7) ? k : a)) : -1);
    const cuenta = luz(TODOS.filter((k) => distrito(k) === d && bajo(k))), otro = luz(TODOS.filter((k) => base(k) && !(distrito(k) === d && bajo(k)))), en = (k: number): [number, number] => [(sitio(col(k)) + 0.4) * u, T + sitio(fil(k)) * u - 3];
    s.pon(W, L + T, plano(0, L, (k) => (!base(k) ? "rgba(21,23,27,.13)" : distrito(k) === d && bajo(k) ? C.estimacion : C.poblacion), T)
      + (cuenta < 0 ? "" : apunta([2, 16], en(cuenta), ["azul: los", "que cuentas"], { a: "start", curva: d % 2 ? 0.1 : -0.1 })) + (otro < 0 ? "" : apunta([L - 2, 16], en(otro), ["encendidos: entre", "estos divides"], { a: "end", curva: -0.1 })));
    const cab = "<tr><th></th><th>Menos de 16</th><th>16 o más</th><th>Total</th></tr>";
    const filas = DISTRITOS.map((g, i) => { const a = g.filter(bajo).length, on = (q: boolean) => (q ? " class='on'" : ""); return `<tr><th>Distrito ${i + 1}</th><td${i === d ? " class='num'" : on(entre !== "fila" && (entre === "todos" || true))}>${a}</td><td${on(entre === "todos" || (entre === "fila" && i === d))}>${225 - a}</td><td${on(entre === "fila" && i === d)}>225</td></tr>`; }).join("");
    const A = TODOS.filter(bajo).length, x = DISTRITOS[d].filter(bajo).length, D = entre === "fila" ? 225 : entre === "columna" ? A : 900;
    t.innerHTML = `<table>${cab}${filas}<tr><th>Total</th><td${entre === "columna" ? " class='on'" : ""}>${A}</td><td>${900 - A}</td><td${entre === "todos" ? " class='on'" : ""}>900</td></tr></table>`;
    nota.textContent = `${entre === "fila" ? `De los 225 hogares del distrito ${d + 1}, ${x} gastan menos de 16 soles` : entre === "columna" ? `De los ${A} hogares que gastan menos de 16 soles, ${x} viven en el distrito ${d + 1}` : `De los 900 hogares, ${x} viven en el distrito ${d + 1} y gastan menos de 16 soles`}: ${x}/${D} = ${pct(x / D)}. El numerador es el mismo en los tres casos.`;
  };
  c.dibuja(pinta);
};

/** Mil entrevistas y una alerta. */
export const alerta: Figura = (c) => {
  let p = 40, s = 0.9, f = 0.1;
  const g = svg(c.raiz, "Mil entrevistas: malas y buenas, con alerta y sin ella"), nota = dice(c.raiz), m = el("div", "mandos", "", c.raiz);
  mando(m, { rotulo: "Entrevistas con error, de 1000", min: 10, max: 500, paso: 10, valor: p, alMover: (v) => { p = v; pinta(); } });
  mando(m, { rotulo: "Malas detectadas por la alerta", min: 0.5, max: 1, paso: 0.05, valor: s, formato: (v) => pct(v), alMover: (v) => { s = v; pinta(); } });
  mando(m, { rotulo: "Buenas marcadas por error", min: 0, max: 0.3, paso: 0.01, valor: f, formato: (v) => pct(v), alMover: (v) => { f = v; pinta(); } });
  const pinta = () => {
    const W = g.ancho(), cols = 50, u = W / cols, a = Math.round(p * s), b = Math.round((1000 - p) * f);
    // Primero las marcadas; dentro de ellas, las malas.
    const clase = (i: number) => (i < a ? 0 : i < a + b ? 1 : i < b + p ? 2 : 3);
    const q = [...Array(1000).keys()].map((i) => { const x = (i % cols) * u, k = clase(i), y = Math.floor(i / cols) * u + (k > 1 ? 58 + u : 50); return rec(x + 0.8, y, u - 1.6, u - 1.6, k === 0 || k === 2 ? C.muestra : C.poblacion, k > 1 ? 'opacity=".35"' : ""); }).join("");
    const alto = 20 * u + 58 + u, aviso = W < 560 ? "negras: realmente malas" : "de las marcadas, solo las negras son malas", xa = (Math.min(a, cols, Math.floor((W - 32 - aviso.length * 9) / u)) - 0.5) * u;
    g.pon(W, alto, txt(0, 17, `Con alerta: ${a + b}`, { w: 600 }) + q + (xa > 95 ? apunta([xa + 30, 17], [xa, 48], [aviso], { a: "start" }) : ""));
    nota.textContent = a + b === 0 ? "No se encendió ninguna alerta." : `En negro, las malas; en blanco, las buenas. La alerta se encendió en ${a + b}, y ${a} son malas de verdad: ${pct(a / (a + b))}. Antes de la alerta la sospecha era de ${pct(p / 1000)}.`;
  };
  c.dibuja(pinta);
};

/** Un cuadrado de lado 1 partido por B y, dentro de cada parte, por A. */
export const cuadro: Figura = (c) => {
  let b = 0.4, a1 = 0.7, a0 = 0.2;
  const s = svg(c.raiz, "Cuadrado partido según dos sucesos"), nota = dice(c.raiz), m = el("div", "mandos", "", c.raiz);
  mando(m, { rotulo: "P(B)", min: 0.05, max: 0.95, paso: 0.05, valor: b, formato: (v) => num(v), alMover: (v) => { b = v; pinta(); } });
  const m1 = mando(m, { rotulo: "P(A) si pasó B", min: 0, max: 1, paso: 0.05, valor: a1, formato: (v) => num(v), alMover: (v) => { a1 = v; pinta(); } });
  mando(m, { rotulo: "P(A) si no pasó B", min: 0, max: 1, paso: 0.05, valor: a0, formato: (v) => num(v), alMover: (v) => { a0 = v; pinta(); } });
  boton(fila(c.raiz), "Volverlos independientes", () => { a1 = a0; m1.pon(a1); pinta(); });
  const pinta = () => {
    const W = s.ancho(), L = Math.min(340, W - 4), A = b * a1 + (1 - b) * a0, x = 2, y = 72, ax = x + Math.min(L * b - 5, Math.max(66, L * b * 0.6));
    s.pon(W, L + 100, rec(x, y, L, L, C.poblacion) + rec(x, y + L * (1 - a1), L * b, L * a1, C.estimacion) + rec(x + L * b, y + L * (1 - a0), L * (1 - b), L * a0, C.claro) + rec(x, y, L, L, "none", filete) + lin([x + L * b, y], [x + L * b, y + L]) + lin([x, y + L * (1 - A)], [x + L, y + L * (1 - A)], C.tinta, 3, 'stroke-dasharray="8 6"') + txt(x, 62, `B: ${num(b)}`) + txt(x + L, 62, `no B: ${num(1 - b)}`, { a: "end" }) + txt(x, y + L + 22, `Altura punteada: P(A) = ${num(A)}`) + (a1 > 0 ? apunta([x + L * 0.5, 16], [ax, y + L * (1 - a1) + 8], ["aquí pasan las dos cosas"], { curva: 0.1 }) : ""));
    const igual = Math.abs(a1 - a0) < 1e-9;
    nota.textContent = `La parte azul oscura es A y B a la vez: ${num(b * a1, 3)}. El producto P(A) × P(B) es ${num(A * b, 3)}. ${igual ? "Coinciden: saber que pasó B no cambia nada. Son independientes." : a1 > a0 ? "No coinciden: si pasó B, A es más probable." : "No coinciden: si pasó B, A es menos probable."}`;
  };
  c.dibuja(pinta);
};

const MD = DISTRITOS.map((g) => media(g.map((k) => GASTO[k])));
/** Barras con el ancho del peso y el alto del promedio. */
export const promediosPeso: Figura = (c) => {
  let q = [40, 40, 10, 10];
  const s = svg(c.raiz, "Promedio de cada distrito y su peso en la muestra"), nota = dice(c.raiz), m = el("div", "mandos", "", c.raiz);
  const ms = q.map((v, i) => mando(m, { rotulo: `Entrevistas en el distrito ${i + 1}`, min: 0, max: 60, paso: 5, valor: v, alMover: (x) => { q[i] = x; pinta(); } }));
  boton(fila(c.raiz), "Repartir según la población", () => { q = [25, 25, 25, 25]; ms.forEach((x) => x.pon(25)); pinta(); }, true);
  const pinta = () => {
    const W = s.ancho(), H = 330, T = suma(q), y = (v: number) => H - 26 - v * 7.4, e = T ? suma(q.map((n, i) => n * MD[i])) / T : NaN;
    let x = 2;
    const w0 = T ? (q[0] / T) * (W - 4) : 0, w1 = T ? (q[1] / T) * (W - 4) : 0, xm = 2 + w0 + w1 * 0.55;
    s.pon(W, H, q.map((n, i) => { const w = T ? (n / T) * (W - 4) : 0, b = rec(x, y(MD[i]), w, H - 26 - y(MD[i]), C.poblacion, filete) + (w > 44 ? txt(x + w / 2, H - 38, fijo(MD[i], 1), { a: "middle", t: 18, lectura: true }) + txt(x + w / 2, H - 6, i + 1, { a: "middle" }) : ""); x += w; return b; }).join("") + real([0, y(MU)], [W, y(MU)]) + (T ? lin([0, y(e)], [W, y(e)], C.estimacion, 5) : "") + txt(4, y(MU) - 10, `Real: ${fijo(MU, 1)}`, { w: 600, halo: C.escena }) + (T ? txt(e < MU ? 4 : W - 4, y(e) + (e < MU ? 22 : -10), `Tu promedio: ${fijo(e, 1)}`, { a: e < MU ? "start" : "end", w: 600, halo: C.escena, color: C.estimacion }) : "") + (w1 > 44 && (W >= 560 || w0 > 40) ? W < 560 ? apunta([Math.max(122, Math.min(W - 122, xm)), 18], [xm, y(MD[1]) - 6], ["más ancha: más entrevistas"], { curva: 0.05 }) : apunta([4, 18], [xm, y(MD[1]) - 6], ["mientras más ancha, más entrevistas hay ahí"], { a: "start", curva: -0.08 }) : ""));
    nota.textContent = T ? `El ancho de cada barra es su parte de la muestra. Con este reparto esperas ${fijo(e, 1)} soles, y la ciudad gasta ${fijo(MU, 1)}. ${Math.abs(e - MU) < 0.05 ? "Los pesos son los de la población, así que acierta." : "Entrevistar a más gente en las mismas proporciones no lo arregla."}` : "Mueve los mandos para entrevistar a alguien.";
  };
  c.dibuja(pinta);
};

/** Tres aulas: lo que varía entre ellas y dentro de ellas. */
export const entreDentro: Figura = (c) => {
  let sep = 3, disp = 2;
  const s = svg(c.raiz, "Notas de tres aulas, con el promedio de cada una"), b = svg(c.raiz, "Variación total partida en dos"), nota = dice(c.raiz), m = el("div", "mandos", "", c.raiz);
  mando(m, { rotulo: "Distancia entre aulas", min: 0, max: 4, paso: 0.5, valor: sep, alMover: (v) => { sep = v; pinta(); } });
  mando(m, { rotulo: "Distancia dentro del aula", min: 0, max: 4, paso: 0.5, valor: disp, alMover: (v) => { disp = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), H = 290, y = (v: number) => H - 24 - ((v - 6) / 18) * (H - 84), gs = [-1, 0, 1].map((g) => [-1, 0, 1].map((j) => 15 + g * sep + j * disp)), w = W / 3;
    s.pon(W, H, real([0, y(15)], [W, y(15)], 3) + gs.map((a, g) => rec(g * w + 10, y(media(a)) - 3, w - 20, 6, C.estimacion) + a.map((v, j) => circ(g * w + (w * (j + 1)) / 4, y(v), 11, C.poblacion, filete)).join("") + txt(g * w + w / 2, H - 4, `Aula ${g + 1}`, { a: "middle" })).join("") + txt(2, y(15) - 8, "Promedio de todos: 15", { t: 14, w: 600, halo: C.escena })
      + apunta([W - 2, 16], [2 * w + w * 0.37, y(media(gs[2])) - 7], [W < 560 ? "azul: promedio del aula" : "la línea azul es el promedio del aula"], { a: "end", curva: 0.1 }) + (disp ? apunta([w * 0.72, 16], [w * 1.75, y(gs[1][2]) - 14], ["un alumno"], { a: "start", curva: -0.08 }) : ""));
    const den = suma(gs.map((a) => 2 * S2(a))), ent = 3 * suma(gs.map((a) => (media(a) - 15) ** 2)), T = den + ent, u = T ? (W - 4) / T : 0;
    b.pon(W, 74, rec(2, 26, ent * u, 40, C.estimacion, filete) + rec(2 + ent * u, 26, den * u, 40, C.poblacion, filete) + txt(2, 18, `Entre aulas: ${num(ent)}`, { w: 600 }) + txt(W - 2, 18, `Dentro: ${num(den)}`, { a: "end", w: 600 }));
    nota.textContent = T ? `La suma total de cuadrados es ${num(T)}. De eso, ${pct(ent / T)} está entre las aulas. ${ent / T > 0.7 ? "Con saber el aula ya sabes casi todo de la nota." : ent / T < 0.3 ? "Saber el aula dice poco: las aulas se parecen y sus alumnos no." : "Las dos partes pesan."}` : "Todos sacaron 15. No hay nada que repartir.";
  };
  c.dibuja(pinta);
};

/** La misma ciudad, agrupada de tres maneras. */
export const ciudadGrupos: Figura = (c) => {
  let como: "distritos" | "manzanas" | "azar" = "distritos";
  const AZAR = [...Array(36).keys()].map((g) => TODOS.filter((k) => (k * 467) % 900 % 36 === g)), S = { distritos: DISTRITOS, manzanas: MANZANAS, azar: AZAR };
  elige(c.raiz, [["distritos", "4 distritos"], ["manzanas", "36 manzanas"], ["azar", "36 grupos sin relación"]], como, (v) => { como = v; pinta(); }, "Agrupar por");
  const s = svg(c.raiz, "Plano de la ciudad con el promedio de cada grupo"), nota = dice(c.raiz);
  const pinta = () => {
    const W = s.ancho(), chico = W < 640, L = Math.min(chico ? W : W * 0.45, 380), Q = 48, g = S[como], m = new Map<number, number>();
    g.forEach((x) => { const p = media(x.map((k) => GASTO[k])); x.forEach((k) => m.set(k, p)); });
    const ent = media(TODOS.map((k) => (m.get(k)! - MU) ** 2)), T = S2(GASTO, 0), tono = (v: number) => { const t = Math.max(0, Math.min(1, (v - 8) / 28)); return `rgb(${[255 - t * 234, 255 - t * 232, 255 - t * 228].map(Math.round).join(",")})`; };
    const x = chico ? 0 : L + 40, y = Q + (chico ? L + 20 : 40), w = W - x - 4;
    s.pon(W, Q + (chico ? L + 110 : L), plano(0, L, (k) => tono(m.get(k)!), Q) + apunta([2, 16], [96, Q - 3], ["cada hogar, con el color de su grupo"], { a: "start" }) + txt(x, y + 14, `Entre: ${fijo(ent, 1)}`, { w: 600 }) + txt(x + w, y + 14, `Dentro: ${fijo(T - ent, 1)}`, { a: "end", w: 600 }) + rec(x, y + 26, (w * ent) / T, 44, C.muestra, filete) + rec(x + (w * ent) / T, y + 26, w * (1 - ent / T), 44, C.poblacion, filete));
    nota.textContent = `Cada hogar lleva el color del promedio de su grupo: más oscuro, más gasto. La varianza de un hogar es ${fijo(T, 1)} y ${pct(ent / T)} está entre grupos. ${como === "distritos" ? "Los distritos se diferencian mucho." : como === "manzanas" ? "Con grupos más finos, la parte de adentro se achica." : "Si el grupo no tiene que ver con el gasto, casi todo queda adentro."}`;
  };
  c.dibuja(pinta);
};

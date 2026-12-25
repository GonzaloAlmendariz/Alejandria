import { fijo, num } from "../comun/numeros";
import { C, casos, circ, cuenta, dato, dice, el, filete, lin, mando, quebrada, rec, svg, txt, type Figura, type P2 } from "./kit";
import { conNotas } from "./notas";

const CORTADA = 'stroke-dasharray="7 6"', BORDE = 'stroke="#fff" stroke-width="2"';
const pct = (v: number, d = 0) => `${fijo(100 * v, d)} %`;
const suma = (a: number[]) => a.reduce((p, v) => p + v, 0);
type Lienzo = ReturnType<typeof svg>;
const pon = (s: Lienzo, W: number, H: number, d: string, o: Parameters<typeof conNotas>[3]) => { const N = conNotas(W, H, d, o); s.pon(N.W, N.H, N.s); };
const rotulo = (W: number, y: number, t: string, z: string) => txt(0, y - 8, t, { w: 600 }) + txt(W, y - 8, z, { a: "end", w: 600 });
/** Barra de 0 a 1 con su rótulo y su cifra arriba. */
const barra = (W: number, y: number, v: number, t: string, z: string, color: string) => rotulo(W, y, t, z) + rec(0, y, W, 22, C.poblacion, filete) + rec(0, y, W * v, 22, color);

const TALLERES = [1, 1, 2, 2, 3, 3, 4, 8, 16, 40];

/** Diez talleres en fila: el corte los separa y la barra dice cuánta dispersión queda. */
export const limitesEstratos: Figura = (c) => {
  let i = 5;
  const s = svg(c.raiz, "Diez talleres según sus trabajadores, con el corte entre los dos estratos"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Talleres en el estrato de los chicos", min: 1, max: 9, paso: 1, valor: i, alMover: (v) => { i = v; pinta(); } });
  casos([m1], [["Cinco y cinco", [5]], ["Los dos más grandes aparte", [8]], ["El más grande aparte", [9]]]);
  const queda = (a: number[]) => { const m = suma(a) / a.length; return suma(a.map((v) => (v - m) ** 2)); };
  const pinta = () => {
    const a = TALLERES.slice(0, i), b = TALLERES.slice(i), ma = suma(a) / a.length, mb = suma(b) / b.length, k = (ma + mb) / 2, D = queda(a) + queda(b), T = queda(TALLERES);
    const W = s.ancho(), H = 168, u = W / 10, Y = (v: number) => H - (v / 44) * H, mal = TALLERES.filter((v, j) => (j < i ? v > k : v < k)).length;
    const d = rec(0, 0, u * i, H, C.claro) + TALLERES.map((v, j) => rec(j * u + u * 0.2, Y(v), u * 0.6, H - Y(v), C.muestra) + txt((j + 0.5) * u, H + 20, v, { a: "middle", t: 14 })).join("") + lin([0, Y(ma)], [u * i, Y(ma)], C.estimacion, 4) + lin([u * i, Y(mb)], [W, Y(mb)], C.estimacion, 4) + lin([0, Y(k)], [W, Y(k)], C.tinta, 2.2, CORTADA) + lin([0, H], [W, H], C.tinta, 1.5) + txt(W / 2, H + 42, "trabajadores de cada taller", { a: "middle", t: 14 });
    pon(s, W, H + 104, d + barra(W, H + 82, D / T, "Dispersión que queda dentro", pct(D / T), C.estimacion), { arriba: [{ q: [u * 1.6, Y(k)], t: "punto medio" }] });
    cuenta(c.raiz, `= (${fijo(ma, 1)} + ${fijo(mb, 1)}) / 2 = <b>${fijo((+fijo(ma, 1) + +fijo(mb, 1)) / 2, 1)}</b>`);
    nota.textContent = `Las líneas azules son los promedios de los dos estratos. ${mal ? `${mal === 1 ? "Un taller está" : `${mal} talleres están`} más cerca del otro promedio: conviene mover el corte.` : `Cada taller está más cerca de su promedio que del otro. ${i === 9 ? "Es el mejor corte." : "Aun así, otro corte puede dejar menos."}`}`;
  };
  c.dibuja(pinta);
};

/** Tres estratos: el tercero tiene un solo conglomerado, y el error depende de lo que se suponga. */
export const estratoSolo: Figura = (c) => {
  let a = 20, b = 40, o = 1;
  const NOMBRES = ["", "aporta cero", "promedio de los demás", "junto con la sierra"];
  const s = svg(c.raiz, "Totales de cinco conglomerados en tres estratos, y el error según lo que se suponga"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Selva, con un conglomerado", min: 1, max: 3, paso: 1, valor: o, formato: (v) => NOMBRES[v], alMover: (v) => { o = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Diferencia en la costa", min: 0, max: 60, paso: 10, valor: a, alMover: (v) => { a = v; pinta(); } });
  const m3 = mando(g, { rotulo: "Diferencia en la sierra", min: 0, max: 60, paso: 10, valor: b, alMover: (v) => { b = v; pinta(); } });
  casos([m1, m2, m3], [["Cero", [1, 20, 40]], ["El promedio", [2, 20, 40]], ["Juntar estratos", [3, 20, 40]]]);
  const pinta = () => {
    const z = [50 - a / 2, 50 + a / 2, 50 - b / 2, 50 + b / 2, 90], v1 = a * a, v2 = b * b, t = z.slice(2), m = suma(t) / 3, v3 = 1.5 * suma(t.map((q) => (q - m) ** 2));
    const ops = [v1 + v2, (v1 + v2) * 1.5, v1 + v3].map(Math.sqrt), mx = Math.max(...ops, 1), W = s.ancho(), X = (v: number) => 74 + (v / 100) * (W - 84);
    const fila = (y: number, n: string, ps: number[], f: string) => txt(0, y + 5, n, { w: 600 }) + lin([X(0), y], [X(100), y], C.tinta, 1.2) + (ps.length > 1 ? lin([X(Math.min(...ps)), y], [X(Math.max(...ps)), y], C.estimacion, 5) : "") + ps.map((p) => circ(X(p), y, 9, f, BORDE)).join("");
    const y0 = 172, d = (o === 3 ? rec(0, 48, W, 76, C.claro) : "") + fila(24, "Costa", z.slice(0, 2), C.muestra) + fila(66, "Sierra", z.slice(2, 4), C.muestra) + fila(106, "Selva", [90], C.muestra)
      + ["Selva con cero", "Con el promedio de las otras", "Junta con la sierra"].map((n, j) => barra(W, y0 + j * 50, ops[j] / mx, n, fijo(ops[j], 1), j === o - 1 ? C.estimacion : C.claro)).join("");
    pon(s, W, y0 + 122, d, {});
    const x = [`<b></b>${v1} + ${v2} + 0`, `${v1} + ${v2} + (${v1} + ${v2}) / 2`, `${v1} + ${fijo(v3, 0)}`][o - 1].replace("<b></b>", "");
    cuenta(c.raiz, `= √( ${x} ) = <b>${fijo(ops[o - 1], 1)}</b>`);
    nota.textContent = `En costa y sierra se ve cuánto difieren dos conglomerados. En la selva no hay con quién comparar. ${["Con cero, se supone que ese conglomerado iba a entrar siempre.", "Con el promedio, se supone que la selva varía como las otras.", "Junta con la sierra, también cuenta lo que difieren las dos zonas."][o - 1]}`;
  };
  c.dibuja(pinta);
};

/** Cinco casas puestas en fila según su ingreso: el ancho es a cuántas representa. */
export const medianaPesos: Figura = (c) => {
  const Q = [800, 1200, 1500, 2500, 6000];
  let w = [100, 300, 200, 100, 50];
  const s = svg(c.raiz, "Casas ordenadas por ingreso, con un ancho igual a su peso"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const ms = [0, 1, 4].map((j) => mando(g, { rotulo: `Peso de la casa de ${num(Q[j])}`, min: 50, max: 600, paso: 50, valor: w[j], alMover: (v) => { w = w.map((q, i) => (i === j ? v : q)); pinta(); } }));
  casos(ms, [["Caso del ejemplo", [100, 300, 50]], ["Todas pesan parecido", [150, 150, 150]], ["Muchas casas pobres", [600, 200, 50]]]);
  const pinta = () => {
    const T = suma(w), ac = w.map((_, i) => suma(w.slice(0, i + 1))), k = ac.findIndex((v) => 2 * v >= T), W = s.ancho(), H = 196, Y = (v: number) => H - Math.sqrt(v / 6400) * (H - 24);
    const d = Q.map((q, i) => { const x0 = ((ac[i] - w[i]) / T) * W, an = (w[i] / T) * W; return rec(x0 + 1, Y(q), an - 2, H - Y(q), i === k ? C.estimacion : C.poblacion, i === k ? "" : filete) + (an > 34 ? txt(x0 + an / 2, Y(q) - 7, num(q), { a: "middle", t: 14, w: i === k ? 700 : 500 }) : ""); }).join("") + lin([W / 2, 0], [W / 2, H + 6], C.tinta, 2.6, CORTADA) + lin([0, H], [W, H], C.tinta, 1.5) + txt(0, H + 22, "0 %", { t: 14 }) + txt(W, H + 22, "100 %", { t: 14, a: "end" });
    pon(s, W, H + 28, d, { abajo: [{ q: [W / 2, H + 8], t: "la mitad de las casas" }] });
    const nums = w.slice(0, k + 1).map((v, i) => { const j = [0, 1, 4].indexOf(i); return j < 0 ? String(v) : dato(ms[j], v); });
    cuenta(c.raiz, `= (${nums.join(" + ")}) / ${T} = <b>${fijo(ac[k] / T, 2)}</b>`);
    nota.textContent = `El ancho es a cuántas casas representa cada una, y el alto, su ingreso. La línea de la mitad cae en la de ${num(Q[k])}: esa es la mediana.${k === 2 ? " Coincide con la casa del medio de la muestra." : " La casa del medio de la muestra es la de 1500."}`;
  };
  c.dibuja(pinta);
};

/** Dos intervalos y el de su diferencia. */
export const gruposEncuesta: Figura = (c) => {
  let e1 = 4, e2 = 3, r = 0.5, D = 8;
  const s = svg(c.raiz, "Intervalos de mujeres y hombres, y el intervalo de su diferencia"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Correlación entre los dos grupos", letra: "ρ", min: 0, max: 0.9, paso: 0.1, valor: r, formato: (v) => fijo(v, 1), alMover: (v) => { r = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Diferencia, en puntos", min: 0, max: 16, paso: 1, valor: D, alMover: (v) => { D = v; pinta(); } });
  const m3 = mando(g, { rotulo: "Error estándar de las mujeres", min: 1, max: 6, paso: 0.5, valor: e1, formato: (v) => fijo(v, 1), alMover: (v) => { e1 = v; pinta(); } });
  const m4 = mando(g, { rotulo: "Error estándar de los hombres", min: 1, max: 6, paso: 0.5, valor: e2, formato: (v) => fijo(v, 1), alMover: (v) => { e2 = v; pinta(); } });
  casos([m1, m2, m3, m4], [["Caso del ejemplo", [0.5, 8, 4, 3]], ["Nada en común", [0, 8, 4, 3]], ["Casi todo en común", [0.9, 8, 4, 3]]]);
  const pinta = () => {
    const ee = Math.sqrt(e1 * e1 + e2 * e2 - 2 * r * e1 * e2), W = s.ancho(), h = 52, m = h + D, X = (v: number) => ((v - 38) / 44) * W, X2 = (v: number) => ((v + 18) / 54) * W;
    const pal = (f: (v: number) => number, y: number, v: number, e: number, col: string) => lin([f(v - 1.96 * e), y], [f(v + 1.96 * e), y], col, 7) + circ(f(v), y, 9, col, BORDE);
    const a = Math.max(m - 1.96 * e1, h - 1.96 * e2), z = Math.min(m + 1.96 * e1, h + 1.96 * e2), cruza = z > a, clara = D - 1.96 * ee > 0, y2 = 178;
    const d = (cruza ? rec(X(a), 20, X(z) - X(a), 88, C.claro) : "") + txt(0, 14, `Mujeres, ${m} %`, { w: 600 }) + pal(X, 40, m, e1, C.muestra) + txt(0, 74, `Hombres, ${h} %`, { w: 600 }) + pal(X, 98, h, e2, C.muestra)
      + txt(0, y2 - 28, "Diferencia, en puntos", { w: 600 }) + lin([0, y2 + 24], [W, y2 + 24], C.tinta, 1.5) + lin([X2(0), y2 - 16], [X2(0), y2 + 30], C.tinta, 2.4, CORTADA) + pal(X2, y2, D, ee, C.estimacion) + [-10, 0, 10, 20, 30].map((v) => txt(X2(v), y2 + 44, v, { a: "middle", t: 14 })).join("");
    pon(s, W, y2 + 48, d, { arriba: [] });
    cuenta(c.raiz, `= √( ${dato(m3, e1)}<sup>2</sup> + ${dato(m4, e2)}<sup>2</sup> − 2 × ${dato(m1, fijo(r, 1))} × ${e1} × ${e2} ) = <b>${fijo(ee, 1)}</b>`);
    nota.textContent = `Los intervalos de cada grupo ${cruza ? "se cruzan" : "no se cruzan"}. El de la diferencia va de ${fijo(D - 1.96 * ee, 1)} a ${fijo(D + 1.96 * ee, 1)} y ${clara ? "no incluye el cero: la diferencia es clara" : "incluye el cero: no alcanza para afirmarla"}.`;
  };
  c.dibuja(pinta);
};

/** Veinticuatro personas y los bloques que le tocan a cada una. */
export const cuestionarioDividido: Figura = (c) => {
  let n = 1200, m = 2, M = 3;
  const s = svg(c.raiz, "Bloques del cuestionario que contesta cada persona"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Personas entrevistadas", letra: "n", min: 300, max: 3000, paso: 100, valor: n, formato: (v) => num(v), alMover: (v) => { n = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Bloques por persona", letra: "m", min: 1, max: 6, paso: 1, valor: m, alMover: (v) => { m = v; pinta(); } });
  const m3 = mando(g, { rotulo: "Bloques en total", letra: "M", min: 2, max: 6, paso: 1, valor: M, alMover: (v) => { M = v; pinta(); } });
  casos([m1, m2, m3], [["Dos de tres", [1200, 2, 3]], ["Uno de tres", [1200, 1, 3]], ["Tres de seis", [1200, 3, 6]]]);
  const pinta = () => {
    const q = Math.min(m, M), W = s.ancho(), P = 20, u = (W - 24) / P, h = 26;
    if (m > M) { m = M; m2.pon(M); }
    // Las combinaciones se turnan para que todas aparezcan lo mismo.
    const combos = Array.from({ length: 1 << M }, (_, i) => i).filter((i) => i.toString(2).replace(/0/g, "").length === q), paso = combos.length > 7 ? 7 : 1;
    const de = (p: number) => combos[(p * paso) % combos.length];
    const map = Array.from({ length: M }, (_, f) => txt(0, 24 + f * h + 18, "ABCDEF"[f], { w: 700 }) + Array.from({ length: P }, (_, p) => rec(24 + p * u + 1, 24 + f * h + 1, u - 2, h - 2, (de(p) >> f) & 1 ? C.muestra : C.poblacion)).join("")).join("");
    const y = 24 + M * h + 40, preg = (n * q) / M, par = M > 1 ? (n * q * (q - 1)) / (M * (M - 1)) : n;
    pon(s, W, y + 72, txt(0, 14, "Cada columna es una persona", { w: 600 }) + map + barra(W, y, preg / n, "Respuestas por pregunta", num(Math.round(preg)), C.estimacion) + barra(W, y + 50, par / n, "Para cruzar dos bloques", num(Math.round(par)), C.claro), {});
    cuenta(c.raiz, `= ${dato(m1, n)} × ${dato(m2, q)} / ${dato(m3, M)} = <b>${fijo(preg, 0)}</b>`);
    nota.textContent = `${q === M ? "Todas contestan todo: es el cuestionario completo." : `En negro, lo que se le pregunta a cada una. El margen por pregunta pasa de ${fijo(98 / Math.sqrt(n), 1)} a ${fijo(98 / Math.sqrt(preg), 1)} puntos.`}${q === 1 && M > 1 ? " Con un solo bloque por persona no se puede cruzar un bloque con otro." : ""}`;
  };
  c.dibuja(pinta);
};

const NUMEROS = [0.03, 0.11, 0.24, 0.29, 0.38, 0.47, 0.56, 0.68, 0.81, 0.94];

/** Diez empresas con su número y dos muestras que toman un tramo cada una. */
export const muestrasCoordinadas: Figura = (c) => {
  let f = 0.3, d0 = 0.1;
  const s = svg(c.raiz, "Diez empresas ordenadas por su número al azar, y los tramos de dos muestras"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Parte de la lista que toma cada una", letra: "f", min: 0.1, max: 0.5, paso: 0.05, valor: f, formato: (v) => fijo(v, 2), alMover: (v) => { f = v; d0 = Math.min(d0, v); m2.limite(v); m2.pon(d0); pinta(); } });
  const m2 = mando(g, { rotulo: "Inicio de la segunda muestra", letra: "s", min: 0, max: 0.3, paso: 0.05, valor: d0, formato: (v) => fijo(v, 2), alMover: (v) => { d0 = v; pinta(); } });
  casos([m1, m2], [["Renovar una parte", [0.3, 0.1]], ["Las mismas empresas", [0.3, 0]], ["Ninguna en común", [0.3, 0.3]]]);
  const pinta = () => {
    const W = s.ancho(), X = (v: number) => 10 + v * (W - 20), en = (v: number, i: number) => v >= i - 1e-9 && v < i + f - 1e-9, comun = NUMEROS.filter((v) => en(v, 0) && en(v, d0)).length, parte = Math.max(0, f - d0) / f;
    const fila = (y: number, i: number, t: string) => txt(W, y - 22, t, { w: 600, a: "end" }) + rec(X(i), y - 14, X(i + f) - X(i), 28, C.claro) + lin([X(0), y], [X(1), y], C.tinta, 1.5) + NUMEROS.map((v) => circ(X(v), y, 8, en(v, i) ? C.muestra : C.poblacion, `stroke="${C.tinta}" stroke-width="1.5"`)).join("");
    const o = Math.min(d0, f), d = fila(40, 0, "Primera muestra") + fila(112, d0, "Segunda muestra") + (f > d0 ? lin([X(o), 58], [X(o), 126], C.tinta, 2, CORTADA) + lin([X(f), 26], [X(f), 94], C.tinta, 2, CORTADA) : "") + [0, 0.5, 1].map((v) => txt(X(v), 148, v, { a: v === 0 ? "start" : v === 1 ? "end" : "middle", t: 14 })).join("") + txt(X(0.5), 168, "número de cada empresa", { a: "middle", t: 14 });
    pon(s, W, 222, d + barra(W, 200, parte, "En común", pct(parte), C.estimacion), {});
    cuenta(c.raiz, `= (${dato(m1, fijo(f, 2))} − ${dato(m2, fijo(d0, 2))}) / ${fijo(f, 2)} = <b>${fijo(parte, 2)}</b>`);
    nota.textContent = `${d0 >= f - 1e-9 ? "Los tramos no se tocan, y ninguna empresa recibe las dos encuestas." : d0 === 0 ? "Con el mismo inicio salen las mismas empresas." : `Con muchas empresas se repetiría el ${pct(parte)}. Entre estas diez, se repiten ${comun}.`}`;
  };
  c.dibuja(pinta);
};

const METROS = [10, 20, 30, 40], PARES = [[0, 1], [0, 2], [0, 3], [1, 2], [1, 3], [2, 3]];

/** Cuatro almacenes, dos vistos: lo que dice cada camino y lo que hay. */
export const disenoModelo: Figura = (c) => {
  let j = 1, g4 = 79;
  const s = svg(c.raiz, "Toneladas y metros de cuatro almacenes, con la regla aprendida de los dos vistos"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Almacenes sorteados", min: 1, max: 6, paso: 1, valor: j, formato: (v) => PARES[v - 1].map((i) => METROS[i]).join(" y ") + " m", alMover: (v) => { j = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Toneladas en el de 40 metros", min: 5, max: 100, paso: 1, valor: g4, alMover: (v) => { g4 = v; pinta(); } });
  casos([m1, m2], [["Los dos chicos", [1, 79]], ["El chico y el grande", [3, 79]], ["El grande, casi vacío", [1, 5]]]);
  const pinta = () => {
    const y = [22, 38, 61, g4], v = PARES[j - 1], no = [0, 1, 2, 3].filter((i) => !v.includes(i)), sy = suma(v.map((i) => y[i])), sx = suma(v.map((i) => METROS[i])), B = sy / sx, dis = 2 * sy, mod = sy + B * (100 - sx), T = suma(y);
    const W = s.ancho(), H = 190, iz = 34, mx = Math.max(110, 40 * B + 8), X = (q: number) => iz + (q / 44) * (W - iz), Y = (q: number) => H - (q / mx) * H, mb = Math.max(dis, mod, T);
    const d = [0, 50, 100].map((q) => txt(iz - 6, Y(q) + 5, q, { a: "end", t: 14 })).join("") + lin([iz, H], [W, H], C.tinta, 1.5) + quebrada([[X(0), Y(0)], [X(43), Y(43 * B)]] as P2[], C.estimacion, 4) + METROS.map((q, i) => txt(X(q), H + 20, q, { a: "middle", t: 14 }) + (v.includes(i) ? "" : lin([X(q), Y(y[i])], [X(q), Y(q * B)], C.tinta, 1.6, 'stroke-dasharray="3 4"')) + circ(X(q), Y(y[i]), 9, v.includes(i) ? C.muestra : C.poblacion, `stroke="${v.includes(i) ? "#fff" : C.tinta}" stroke-width="2"`)).join("") + txt((iz + W) / 2, H + 42, "metros del almacén", { a: "middle", t: 14 });
    const y0 = H + 82;
    pon(s, W, y0 + 122, d + barra(W, y0, dis / mb, "Por diseño", fijo(dis, 0), C.estimacion) + barra(W, y0 + 50, mod / mb, "Por modelo", fijo(mod, 0), C.estimacion) + barra(W, y0 + 100, T / mb, "Lo que hay", fijo(T, 0), C.real), { ry: "toneladas", izq: iz });
    cuenta(c.raiz, `= ${sy} + ${sy} / ${sx} × ${suma(no.map((i) => METROS[i]))} = <b>${fijo(mod, 0)}</b>`);
    const a = Math.abs(dis - T), b = Math.abs(mod - T);
    nota.textContent = `En negro, los dos almacenes vistos. La línea es la regla que se aprende de ellos, y predice los otros. ${Math.abs(a - b) < 4 ? "Esta vez los dos caminos quedan parecido." : b < a ? "Esta vez el modelo queda más cerca." : "Esta vez el diseño queda más cerca."}${v.includes(3) || g4 > 60 ? "" : " El modelo no vio el almacén casi vacío."}`;
  };
  c.dibuja(pinta);
};

import { fijo, num } from "../comun/numeros";
import { C, casos, circ, cuenta, dato, dice, el, filete, lin, mando, rec, svg, txt, type Figura } from "./kit";
import { conNotas } from "./notas";

const CORTADA = 'stroke-dasharray="7 6"', BORDE = 'stroke="#fff" stroke-width="2"', TINTA = `stroke="${C.tinta}" stroke-width="1.5"`;
const pct = (v: number, d = 0) => `${fijo(100 * v, d)} %`;
/** Un decimal solo cuando hace falta. */
const corto = (v: number) => fijo(v, Math.abs(v - Math.round(v)) < 0.05 ? 0 : 1);
type Lienzo = ReturnType<typeof svg>;
const pon = (s: Lienzo, W: number, H: number, d: string, o: Parameters<typeof conNotas>[3] = {}) => { const N = conNotas(W, H, d, o); s.pon(N.W, N.H, N.s); };
const rotulo = (W: number, y: number, t: string, z: string) => txt(0, y - 8, t, { w: 600 }) + txt(W, y - 8, z, { a: "end", w: 600 });
/** Barra de 0 a `max` con su rótulo y su cifra arriba. */
const barra = (W: number, y: number, v: number, max: number, t: string, z: string, color: string) => rotulo(W, y, t, z) + rec(0, y, W, 22, C.poblacion, filete) + rec(0, y, W * Math.min(1, Math.max(0, v / max)), 22, color);
const redondo = (v: number) => num(Math.round(v));
const leyenda = (X: number, y: number, z: string, t: string) => rec(X, y - 11, 14, 14, z, TINTA) + txt(X + 20, y, t, { t: 14 });

/** Porcentaje sin pesos, con pesos y real cuando los mayores voluntarios no son como los demás. */
export const pesosParticipacion: Figura = (c) => {
  let j = 0.7, m = 20, r = 10;
  const s = svg(c.raiz, "Porcentaje que usa la app: sin pesos, con pesos y en toda la población"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Jóvenes entre los voluntarios", min: 0.1, max: 0.95, paso: 0.05, valor: j, formato: (v) => pct(v), alMover: (v) => { j = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Mayores voluntarios que la usan", min: 0, max: 60, paso: 5, valor: m, formato: (v) => `${v} %`, alMover: (v) => { m = v; pinta(); } });
  const m3 = mando(g, { rotulo: "Todos los mayores que la usan", min: 0, max: 60, paso: 5, valor: r, formato: (v) => `${v} %`, alMover: (v) => { r = v; pinta(); } });
  casos([m1, m2, m3], [["Mayores distintos", [0.7, 20, 10]], ["Mayores iguales", [0.7, 20, 20]], ["Casi solo jóvenes", [0.95, 20, 20]]]);
  const pinta = () => {
    const W = s.ancho(), sin = 60 * j + m * (1 - j), con = 24 + 0.6 * m, real = 24 + 0.6 * r;
    const parte = (y: number, q: number, t: string) => rotulo(W, y, t, `${pct(q)} jóvenes`) + rec(0, y, W * q, 18, C.muestra) + rec(W * q, y, W * (1 - q), 18, C.poblacion, filete);
    pon(s, W, 292, parte(24, j, "Voluntarios") + parte(76, 0.4, "Población") + barra(W, 138, sin, 100, "Sin pesos", `${corto(sin)} %`, C.claro) + barra(W, 198, con, 100, "Con pesos", `${corto(con)} %`, C.estimacion) + barra(W, 258, real, 100, "Valor real", `${corto(real)} %`, C.real));
    cuenta(c.raiz, `= 0.4 × 60 + 0.6 × ${dato(m2, m)} = <b>${corto(con)}</b>`);
    const q = Math.abs(con - real);
    nota.textContent = q < 0.05 ? "Los mayores que contestaron son como los demás mayores, y los pesos aciertan." : `Quedan ${corto(q)} puntos de error. Cambiar la parte de jóvenes no los mueve: vienen de quiénes son los mayores que contestaron.`;
  };
  c.dibuja(pinta);
};

/** Personas objetivo arriba, voluntarios abajo y la línea que une a cada pareja. */
export const muestraEmparejada: Figura = (c) => {
  let n = 60, e = 30;
  const s = svg(c.raiz, "Diez personas objetivo por edad y el voluntario más parecido a cada una"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Voluntarios en el panel", min: 10, max: 200, paso: 10, valor: n, alMover: (v) => { n = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Edad más común en el panel", min: 20, max: 60, paso: 5, valor: e, formato: (v) => `${v} años`, alMover: (v) => { e = v; pinta(); } });
  casos([m1, m2], [["Panel joven", [60, 30]], ["Panel joven y grande", [200, 30]], ["Panel chico", [10, 30]]]);
  const OBJ = [19, 26, 32, 38, 44, 50, 56, 63, 70, 78];
  const pinta = () => {
    // Edades repartidas en campana alrededor de la más común, siempre las mismas para cada posición.
    const vol = Array.from({ length: n }, (_, i) => { const u = (((i * 0.61803398875) % 1) + 0.5 / n) % 1, z = Math.log(Math.max(0.004, u) / Math.max(0.004, 1 - u)); return Math.min(80, Math.max(18, e + 6.5 * z)); });
    const libre = new Set(vol.map((_, i) => i)), par = OBJ.map(() => -1);
    const todas = OBJ.flatMap((o, a) => vol.map((v, i) => [Math.abs(o - v), a, i])).sort((p, q) => p[0] - q[0]);
    for (const [, a, i] of todas) if (par[a] < 0 && libre.has(i)) { par[a] = i; libre.delete(i); }
    const dif = par.map((i, a) => Math.abs(OBJ[a] - vol[i])), peor = Math.max(...dif), W = s.ancho(), X = (v: number) => 10 + ((v - 18) / 62) * (W - 20);
    const d = txt(0, 14, "Personas objetivo", { w: 600 }) + par.map((i, a) => lin([X(OBJ[a]), 40], [X(vol[i]), 150], dif[a] > 5 ? C.real : C.estimacion, dif[a] > 5 ? 2.5 : 1.8)).join("") + OBJ.map((o) => circ(X(o), 40, 8, C.poblacion, TINTA)).join("") + vol.map((v, i) => (libre.has(i) ? circ(X(v), 150, 4, C.claro, TINTA) : "")).join("") + par.map((i) => circ(X(vol[i]), 150, 7, C.estimacion, BORDE)).join("") + txt(0, 186, "Voluntarios", { w: 600 }) + [20, 40, 60, 80].map((v) => txt(X(v), 210, v, { a: v === 80 ? "end" : "middle", t: 14 })).join("") + txt(W / 2, 232, "edad", { a: "middle", t: 14 });
    pon(s, W, 240, d);
    nota.textContent = `Se usan 10 voluntarios y se dejan ${n - 10}. La peor pareja tiene ${corto(peor)} años de diferencia. ${peor > 5 ? "Las líneas rojas unen a personas que no se parecen." : "Todas las parejas se parecen en edad."}`;
  };
  c.dibuja(pinta);
};

/** La recta aprendida en el panel y los dos promedios: el del panel y el de la encuesta. */
export const imputacionMasiva: Figura = (c) => {
  let a = 2, b = 0.5, x = 11;
  const s = svg(c.raiz, "Recta aprendida en el panel y promedios del panel y de la encuesta con sorteo"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Confianza con cero años", min: 0, max: 6, paso: 0.5, valor: a, formato: corto, alMover: (v) => { a = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Sube por cada año", min: 0, max: 0.8, paso: 0.05, valor: b, formato: (v) => fijo(v, 2), alMover: (v) => { b = v; pinta(); } });
  const m3 = mando(g, { rotulo: "Años en la encuesta con sorteo", min: 5, max: 16, paso: 0.5, valor: x, formato: corto, alMover: (v) => { x = v; pinta(); } });
  casos([m1, m2, m3], [["El ejemplo", [2, 0.5, 11]], ["Mismos años que el panel", [2, 0.5, 14]], ["Los años no importan", [8 - 2, 0, 11]]]);
  const pinta = () => {
    const W = s.ancho(), A = 210, iz = 34, max = Math.max(12, a + b * 18), X = (v: number) => iz + (v / 18) * (W - iz - 8), Y = (v: number) => A - (v / max) * (A - 14), f = (v: number) => a + b * v, y = f(x), p = f(14);
    const pts = Array.from({ length: 36 }, (_, i) => { const h = 9.5 + ((i * 0.618) % 1) * 8.4, e = (((i * 0.4142) % 1) - 0.5) * 2.6; return circ(X(h), Y(Math.max(0.1, f(h) + e)), 4, C.claro, TINTA); }).join("");
    const guia = (v: number, h: number, col: string) => lin([X(v), A], [X(v), Y(h)], col, 2, CORTADA) + lin([iz, Y(h)], [X(v), Y(h)], col, 2, CORTADA) + circ(X(v), Y(h), 9, col, BORDE);
    const marcas = max > 13 ? [0, 5, 10, 15] : [0, 4, 8, 12];
    const d = marcas.map((v) => txt(iz - 6, Y(v) + 5, v, { a: "end", t: 14 }) + lin([iz, Y(v)], [W, Y(v)], C.claro, 1)).join("") + pts + lin([X(0), Y(f(0))], [X(9.5), Y(f(9.5))], C.tinta, 2.5, CORTADA) + lin([X(9.5), Y(f(9.5))], [X(18), Y(f(18))], C.tinta, 2.5) + guia(14, p, C.muestra) + guia(x, y, C.estimacion) + lin([iz, A], [W, A], C.tinta, 1.5) + [0, 6, 12, 18].map((v) => txt(X(v), A + 20, v, { a: v === 18 ? "end" : "middle", t: 14 })).join("") + txt((iz + W) / 2, A + 42, "años de estudio", { a: "middle", t: 14 });
    pon(s, W, A + 108, d + circ(8, A + 72, 7, C.muestra, TINTA) + txt(22, A + 77, `Promedio del panel, ${corto(p)}`) + circ(8, A + 98, 7, C.estimacion, TINTA) + txt(22, A + 103, `Con los años de la encuesta, ${corto(y)}`), { ry: "confianza", izq: iz });
    cuenta(c.raiz, `= ${dato(m1, corto(a))} + ${dato(m2, fijo(b, 2))} × ${dato(m3, corto(x))} = <b>${fijo(y, 2)}</b>`);
    nota.textContent = b === 0 ? "Si los años de estudio no importan, el panel y la encuesta dan lo mismo." : x < 9.5 ? "Aquí la recta va cortada: en el panel no hay gente con tan pocos años de estudio." : Math.abs(x - 14) < 0.01 ? "La encuesta tiene los mismos años que el panel, y nada cambia." : `El panel tiene 14 años de estudio en promedio. La encuesta, ${corto(x)}. Por eso la estimación se mueve de ${corto(p)} a ${corto(y)}.`;
  };
  c.dibuja(pinta);
};

/** Tres casillas: lo que dijeron, lo que estima el modelo y la suma. */
export const mrp: Figura = (c) => {
  let n = 2, k = 20;
  const W0 = [0.5, 0.3, 0.2], SI = [40, 60, 100];
  const s = svg(c.raiz, "Tres casillas con lo que respondieron y lo que estima el modelo"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Respuestas en la tercera casilla", min: 1, max: 200, paso: 1, valor: n, alMover: (v) => { n = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Fuerza de las parecidas", min: 0, max: 100, paso: 5, valor: k, alMover: (v) => { k = v; pinta(); } });
  casos([m1, m2], [["El ejemplo", [2, 20]], ["Cada una por su cuenta", [2, 0]], ["Muchas respuestas", [200, 20]]]);
  const pinta = () => {
    const N = [200, 40, n], th = N.map((q, i) => (q * SI[i] + k * 45) / (q + k)), tot = W0.reduce((q, w, i) => q + w * th[i], 0), W = s.ancho(), X = (v: number) => 10 + (v / 100) * (W - 20);
    const d = N.map((q, i) => { const y = 44 + i * 58; return txt(0, y - 20, `Casilla ${i + 1}, ${pct(W0[i])} de la población`, { w: 600 }) + txt(W, y - 20, q === 1 ? "1 respuesta" : `${q} respuestas`, { a: "end", t: 14 }) + lin([10, y], [W - 10, y], C.claro, 2) + lin([X(45), y - 12], [X(45), y + 12], C.tinta, 2.5) + lin([X(SI[i]), y], [X(th[i]), y], C.estimacion, 4) + circ(X(SI[i]), y, 7, C.muestra, BORDE) + circ(X(th[i]), y, 9, C.estimacion, BORDE); }).join("");
    pon(s, W, 290, d + circ(8, 192, 7, C.muestra, TINTA) + txt(22, 197, "lo que dijeron", { t: 14 }) + circ(146, 192, 7, C.estimacion, TINTA) + txt(160, 197, "modelo", { t: 14 }) + txt(0, 220, "Raya vertical: 45 %, lo de las parecidas", { t: 14 }) + barra(W, 262, tot, 100, "Suma con los tamaños reales", `${fijo(tot, 1)} %`, C.estimacion));
    cuenta(c.raiz, `= 0.5 × ${fijo(th[0], 2)} + 0.3 × ${fijo(th[1], 2)} + 0.2 × (${dato(m1, n)} × 100 + ${dato(m2, k)} × 45) / (${n} + ${k}) = <b>${fijo(tot, 1)}</b>`);
    nota.textContent = k === 0 ? `Cada casilla va sola. ${n < 10 ? `En la tercera, ${n === 1 ? "una persona decide" : `${n} personas deciden`} por un quinto de la población.` : "Con tantas respuestas, la tercera casilla se sostiene sola."}` : `Lo que dijeron en la tercera casilla pesa ${pct(n / (n + k))}. El resto viene de las parecidas.`;
  };
  c.dibuja(pinta);
};

/** Nombres que sobran, gente que figura y gente que falta. */
export const coberturaRegistro: Figura = (c) => {
  let L = 52000, b = 0.08, q = 0.9;
  const s = svg(c.raiz, "Nombres del padrón frente a habitantes: los que sobran, los que coinciden y los que faltan"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Nombres en el padrón", letra: "L", min: 10000, max: 80000, paso: 1000, valor: L, formato: num, alMover: (v) => { L = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Sobran", letra: "s", min: 0, max: 0.4, paso: 0.01, valor: b, formato: (v) => pct(v), alMover: (v) => { b = v; pinta(); } });
  const m3 = mando(g, { rotulo: "Habitantes que figuran", letra: "c", min: 0.5, max: 1, paso: 0.01, valor: q, formato: (v) => pct(v), alMover: (v) => { q = v; pinta(); } });
  casos([m1, m2, m3], [["El ejemplo", [52000, 0.08, 0.9]], ["Los errores se tapan", [50000, 0.2, 0.8]], ["Padrón al día", [52000, 0, 1]]]);
  const pinta = () => {
    const N = (L * (1 - b)) / q, ok = L * (1 - b), W = s.ancho(), tot = L * b + N, u = W / tot, x1 = L * b * u, x2 = x1 + ok * u;
    const d = rotulo(W, 24, "Padrón", num(L)) + rec(0, 24, x1, 34, C.claro, filete) + rec(x1, 24, x2 - x1, 34, C.muestra) + rotulo(W, 96, "Habitantes", redondo(N)) + rec(x1, 96, x2 - x1, 34, C.muestra) + rec(x2, 96, W - x2, 34, C.real) + [x1, x2].map((x) => lin([x, 20], [x, 64], C.tinta, 1.4) + lin([x, 90], [x, 134], C.tinta, 1.4)).join("");
    pon(s, W, 222, d + leyenda(0, 164, C.claro, `sobran ${redondo(L * b)}`) + leyenda(0, 190, C.muestra, `figuran y viven ahí, ${redondo(ok)}`) + leyenda(0, 216, C.real, `faltan ${redondo(N - ok)}`));
    cuenta(c.raiz, `= ${dato(m1, L)} × (1 − ${dato(m2, fijo(b, 2))}) / ${dato(m3, fijo(q, 2))} = <b>${fijo(N, 0)}</b>`);
    nota.textContent = b === 0 && q === 1 ? "No sobra ni falta nadie." : Math.abs(N / L - 1) < 0.03 ? "El total casi coincide, y aun así sobran unos nombres y faltan otras personas." : N > L ? "Falta más gente de la que sobra. El padrón se queda corto." : "Sobran más nombres de los que faltan. El padrón exagera.";
  };
  c.dibuja(pinta);
};

/** Mil hogares en cuatro grupos según el registro y la encuesta. */
export const respuestaRegistro: Figura = (c) => {
  let r = 300, o = 0.3, f = 0.02;
  const s = svg(c.raiz, "Mil hogares según si reciben el bono y si lo dicen"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Reciben, de 1000 hogares", min: 50, max: 700, paso: 10, valor: r, alMover: (v) => { r = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Lo omiten", min: 0, max: 0.6, paso: 0.01, valor: o, formato: (v) => pct(v), alMover: (v) => { o = v; pinta(); } });
  const m3 = mando(g, { rotulo: "Dicen que sí sin recibir", min: 0, max: 0.3, paso: 0.01, valor: f, formato: (v) => pct(v), alMover: (v) => { f = v; pinta(); } });
  casos([m1, m2, m3], [["El ejemplo", [300, 0.3, 0.02]], ["Se tapan", [300, 0.35, 0.15]], ["Nadie omite", [300, 0, 0.02]]]);
  const pinta = () => {
    const no = r * o, mas = (1000 - r) * f, si = r - no, ve = si + mas, W = s.ancho(), u = W / 1000, xr = r * u;
    const d = rotulo(W, 24, "Según el registro", `${r} reciben`) + rec(0, 24, xr, 26, C.real) + rec(xr, 24, W - xr, 26, C.poblacion, filete) + txt(0, 80, "Lo que contestaron", { w: 600 }) + rec(0, 88, si * u, 26, C.muestra) + rec(si * u, 88, no * u, 26, C.claro, filete) + rec(xr, 88, mas * u, 26, C.estimacion) + rec(xr + mas * u, 88, W - xr - mas * u, 26, C.poblacion, filete) + lin([xr, 20], [xr, 56], C.tinta, 1.6) + lin([xr, 84], [xr, 118], C.tinta, 1.6);
    pon(s, W, 262, d + leyenda(0, 146, C.muestra, `reciben y lo dicen, ${redondo(si)}`) + leyenda(0, 170, C.claro, `reciben y dicen que no, ${redondo(no)}`) + leyenda(0, 194, C.estimacion, `no reciben y dicen que sí, ${redondo(mas)}`) + barra(W, 234, ve, 1000, "La encuesta da", `${fijo(ve / 10, 1)} %`, C.estimacion));
    cuenta(c.raiz, `= ${dato(m1, r)} × (1 − ${dato(m2, fijo(o, 2))}) + (1000 − ${r}) × ${dato(m3, fijo(f, 2))} = <b>${fijo(ve, 0)}</b>`);
    nota.textContent = Math.abs(ve - r) < 10 ? (no < 10 ? "La encuesta y el registro coinciden." : "El total coincide, y aun así muchas respuestas son equivocadas.") : ve < r ? `Reciben ${corto(r / 10)} % y la encuesta da ${corto(ve / 10)} %. Falta quien no lo dijo.` : `Reciben ${corto(r / 10)} % y la encuesta da ${corto(ve / 10)} %. Sobra quien dijo que sí sin recibir.`;
  };
  c.dibuja(pinta);
};

/** Ingreso de quienes aceptan y de quienes se niegan, y el promedio de todos. */
export const permisoEnlace: Figura = (c) => {
  let q = 0.75, a = 1500, b = 1900;
  const s = svg(c.raiz, "Ingreso medio de quienes dan permiso, de quienes no y de todos"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz), f = (v: number) => `${num(v)} soles`;
  const m1 = mando(g, { rotulo: "Dan permiso", letra: "c", min: 0.3, max: 1, paso: 0.05, valor: q, formato: (v) => pct(v), alMover: (v) => { q = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Ingreso de los que aceptan", min: 800, max: 3000, paso: 50, valor: a, formato: f, alMover: (v) => { a = v; pinta(); } });
  const m3 = mando(g, { rotulo: "Ingreso de los que se niegan", min: 800, max: 3000, paso: 50, valor: b, formato: f, alMover: (v) => { b = v; pinta(); } });
  casos([m1, m2, m3], [["El ejemplo", [0.75, 1500, 1900]], ["Pedido al inicio", [0.9, 1500, 1900]], ["Los dos grupos iguales", [0.75, 1600, 1600]]]);
  const pinta = () => {
    const t = q * a + (1 - q) * b, sg = (1 - q) * (a - b), W = s.ancho(), A = 200, max = 3200, Y = (v: number) => A - (v / max) * (A - 26), x = W * q;
    const d = rec(1, Y(a), Math.max(0, x - 2), A - Y(a), C.muestra) + (q < 1 ? rec(x + 1, Y(b), W - x - 2, A - Y(b), C.claro, filete) : "") + lin([0, Y(t)], [W, Y(t)], "#fff", 7) + lin([0, Y(t)], [W, Y(t)], C.real, 3) + lin([0, A], [W, A], C.tinta, 1.5);
    pon(s, W, A + 92, d + leyenda(0, A + 28, C.muestra, `dan permiso, ${num(a)}`) + leyenda(0, A + 54, C.claro, `se niegan, ${num(b)}`) + lin([0, A + 75], [16, A + 75], C.real, 4) + txt(22, A + 80, `promedio de todos, ${redondo(t)}`, { t: 14 }));
    cuenta(c.raiz, `= (1 − ${dato(m1, fijo(q, 2))}) × (${dato(m2, a)} − ${dato(m3, b)}) = <b>${fijo(sg, 0)}</b>`);
    nota.textContent = Math.abs(sg) < 0.5 ? "No hay sesgo: aceptan todos, o los dos grupos ganan lo mismo." : `Con solo los que aceptan, el ingreso sale ${redondo(Math.abs(sg))} soles por ${sg < 0 ? "debajo" : "encima"} del de todos.`;
  };
  c.dibuja(pinta);
};

/** Asistentes de una feria: los que ve la operadora, los de otras y los que no llevan celular. */
export const huellaDigital: Figura = (c) => {
  let V = 3000, m = 0.3, q = 0.8;
  const s = svg(c.raiz, "Doscientos asistentes según si la operadora los ve"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Celulares vistos", letra: "V", min: 500, max: 10000, paso: 100, valor: V, formato: num, alMover: (v) => { V = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Parte del mercado", letra: "m", min: 0.1, max: 0.6, paso: 0.01, valor: m, formato: (v) => pct(v), alMover: (v) => { m = v; pinta(); } });
  const m3 = mando(g, { rotulo: "Llevan celular", letra: "c", min: 0.4, max: 1, paso: 0.05, valor: q, formato: (v) => pct(v), alMover: (v) => { q = v; pinta(); } });
  casos([m1, m2, m3], [["El ejemplo", [3000, 0.3, 0.8]], ["Público joven", [3000, 0.3, 0.95]], ["Empresa con más clientes", [3000, 0.4, 0.8]]]);
  const pinta = () => {
    const N = V / (m * q), W = s.ancho(), u = W / 25, a = Math.round(200 * m * q), b = Math.round(200 * q), r = Math.min(6, u * 0.36), ley = (y: number, z: string, t: string) => circ(7, y - 5, 7, z, TINTA) + txt(20, y, t, { t: 14 });
    pon(s, W, 256, Array.from({ length: 200 }, (_, i) => circ((Math.floor(i / 8) + 0.5) * u, (i % 8) * 16 + 8, r, i < a ? C.estimacion : i < b ? C.muestra : C.poblacion, TINTA)).join("") + ley(152, C.estimacion, `la operadora los ve, ${pct(m * q, 0)}`) + ley(176, C.muestra, "tienen otra operadora") + ley(200, C.poblacion, "no llevan celular") + txt(0, 246, "Asistentes estimados", { w: 600 }) + txt(W, 246, redondo(N), { a: "end", w: 600, t: 20 }));
    cuenta(c.raiz, `= ${dato(m1, V)} / (${dato(m2, fijo(m, 2))} × ${dato(m3, fijo(q, 2))}) = <b>${fijo(N, 0)}</b>`);
    nota.textContent = `Cada celular visto representa a ${fijo(1 / (m * q), 1)} personas. Si la parte del mercado fuera 5 puntos mayor, serían ${redondo(V / ((m + 0.05) * q))}.`;
  };
  c.dibuja(pinta);
};

/** Pueblos: riqueza en la encuesta y en el mapa, según lo que explica el modelo. */
export const satelite: Figura = (c) => {
  let S = 20, r2 = 0.7;
  const s = svg(c.raiz, "Riqueza real de sesenta pueblos y la que da el mapa"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Desviación entre pueblos", letra: "S", min: 5, max: 25, paso: 1, valor: S, alMover: (v) => { S = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Parte que explica", min: 0.05, max: 1, paso: 0.01, valor: r2, formato: (v) => pct(v), alMover: (v) => { r2 = v; pinta(); } });
  casos([m1, m2], [["Riqueza de un pueblo", [20, 0.7]], ["Cambio en el tiempo", [20, 0.17]], ["Acierto total", [20, 1]]]);
  // Dos columnas de números fijos, con promedio 0, varianza 1 y sin relación entre ellas.
  const n = 60, crudo = [0.61803, 0.41421].map((p) => Array.from({ length: n }, (_, i) => { const u = ((i + 1) * p) % 1; return Math.log(u / (1 - u)); }));
  const norma = (v: number[]) => { const m = v.reduce((a, b) => a + b, 0) / n, d = v.map((q) => q - m), k = Math.sqrt(d.reduce((a, b) => a + b * b, 0) / n); return d.map((q) => q / k); };
  const A0 = norma(crudo[0]), cor = A0.reduce((t, q, i) => t + q * crudo[1][i], 0) / n, B0 = norma(crudo[1].map((q, i) => q - cor * A0[i]));
  const pinta = () => {
    const e = S * Math.sqrt(1 - r2), W = s.ancho(), iz = 34, L = Math.min(W - iz - 6, 300), A = L + 6, P = (v: number) => Math.min(100, Math.max(0, v)) / 100 * L;
    // El mapa es la predicción; la riqueza real le suma lo que no explica.
    const d = [0, 50, 100].map((v) => txt(iz - 6, A - P(v) + (v === 100 ? 10 : 5), v, { a: "end", t: 14 }) + txt(iz + P(v), A + 20, v, { a: v === 100 ? "end" : "middle", t: 14 }) + lin([iz, A - P(v)], [iz + L, A - P(v)], C.claro, 1)).join("") + lin([iz, A], [iz + L, A - L], C.tinta, 1.6, CORTADA) + A0.map((q, i) => { const mapa = 50 + S * Math.sqrt(r2) * q, real = mapa + e * B0[i]; return circ(iz + P(real), A - P(mapa), 5, C.estimacion, BORDE); }).join("") + lin([iz, A], [iz + L, A], C.tinta, 1.5) + txt(iz + L / 2, A + 42, "riqueza real", { a: "middle", t: 14 });
    pon(s, W, A + 50, d, { ry: "riqueza en el mapa", izq: iz });
    cuenta(c.raiz, `= ${dato(m1, S)} × √( 1 − ${dato(m2, fijo(r2, 2))} ) = <b>${fijo(e, 1)}</b>`);
    nota.textContent = r2 === 1 ? "El mapa acierta todo, y los puntos caen en la línea." : `Un pueblo se aleja ${corto(e)} puntos de su valor en el mapa, como error típico. El mapa varía ${corto(S * Math.sqrt(r2))} y los pueblos, ${S}: los extremos se ven menos extremos.`;
  };
  c.dibuja(pinta);
};

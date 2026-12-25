import { fijo, num } from "../comun/numeros";
import { C, casos, circ, cuenta, dato, dice, el, filete, lin, mando, rec, svg, txt, type Figura } from "./kit";
import { conNotas } from "./notas";

const BORDE = 'stroke="#fff" stroke-width="2"', TINTA = `stroke="${C.tinta}" stroke-width="1.5"`;
const pct = (v: number, d = 0) => `${fijo(100 * v, d)} %`;
type Lienzo = ReturnType<typeof svg>;
const pon = (s: Lienzo, W: number, H: number, d: string, o: Parameters<typeof conNotas>[3] = {}) => { const N = conNotas(W, H, d, o); s.pon(N.W, N.H, N.s); };
const rotulo = (W: number, y: number, t: string, z: string) => txt(0, y - 8, t, { w: 600 }) + txt(W, y - 8, z, { a: "end", w: 600 });
/** Barra de 0 a `max` con su rótulo y su cifra arriba. */
const barra = (W: number, y: number, v: number, max: number, t: string, z: string, color: string) => rotulo(W, y, t, z) + rec(0, y, W, 22, C.poblacion, filete) + rec(0, y, W * Math.min(1, Math.max(0, v / max)), 22, color);
const f1 = (v: number) => fijo(v, Math.abs(v - Math.round(v)) < 0.05 ? 0 : 1);
const redondo = (v: number) => num(Math.round(v));

/** Doscientos habitantes y doscientos conocidos: el grupo en cada lado. */
export const redContactos: Figura = (c) => {
  let t = 0.75, q = 0.8;
  const s = svg(c.raiz, "Personas del grupo entre los habitantes y entre los conocidos de la muestra"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Conocidos que saben que es del grupo", min: 0, max: 1, paso: 0.05, valor: t, formato: (v) => pct(v), alMover: (v) => { t = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Gente que conoce el grupo, frente a los demás", min: 0.2, max: 1.5, paso: 0.1, valor: q, formato: (v) => pct(v), alMover: (v) => { q = v; pinta(); } });
  casos([m1, m2], [["Se esconden y viven aislados", [0.75, 0.8]], ["Todo se cumple", [1, 1]], ["Muy conocidos", [1, 1.5]]]);
  const pinta = () => {
    const est = 20 * t * q, W = s.ancho(), hay = Math.round(20 * q), ven = Math.round(est), u = W / 25, r = Math.min(6, u * 0.36);
    // El grupo va repartido: cada persona del grupo ocupa un lugar fijo.
    const orden = Array.from({ length: 200 }, (_, i) => (i * 61 + 11) % 200), lugar = new Map(orden.map((z, i) => [z, i]));
    const bloque = (y: number, col: (i: number) => string) => Array.from({ length: 200 }, (_, i) => circ(((i % 25) + 0.5) * u, y + Math.floor(i / 25) * 16 + 8, r, col(lugar.get(i)!), TINTA)).join("");
    const ley = (X: number, y: number, z: string, w: string) => circ(X + 7, y - 5, 7, z, TINTA) + txt(X + 20, y, w, { t: 14 });
    pon(s, W, 344, rotulo(W, 22, "200 habitantes", "20 del grupo") + bloque(22, (i) => (i < 20 ? C.real : C.poblacion)) + rotulo(W, 192, "200 conocidos", `${ven} mencionados`) + bloque(192, (i) => (i < ven ? C.estimacion : i < hay ? C.claro : C.poblacion)) + ley(0, 338, C.estimacion, "mencionado") + ley(118, 338, C.claro, "nadie lo sabe"));
    cuenta(c.raiz, `= 20 × ${dato(m1, fijo(t, 2))} × ${dato(m2, fijo(q, 1))} = <b>${fijo(est, 1)}</b>`);
    nota.textContent = Math.abs(est - 20) < 0.05 ? (t === 1 ? "La parte del grupo es la misma en los dos lados, y la cifra acierta." : "Los dos errores se compensan, y la cifra acierta por suerte.") : est < 20 ? `El método da ${f1(est)} y son 20. La cifra es un mínimo.` : `El método da ${f1(est)} y son 20. A este grupo lo conoce demasiada gente.`;
  };
  c.dibuja(pinta);
};

/** Lo que cambia el resultado de una persona si conoce a una más o a una menos. */
export const conocidosNombres: Figura = (c) => {
  let y = 5, k = 12000;
  const s = svg(c.raiz, "Conocidos calculados con uno menos, con los que dijo y con uno más"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Conocidos con esos nombres", min: 1, max: 20, paso: 1, valor: y, alMover: (v) => { y = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Habitantes que los llevan", min: 1000, max: 40000, paso: 1000, valor: k, formato: num, alMover: (v) => { k = v; pinta(); } });
  casos([m1, m2], [["Seis nombres", [5, 12000]], ["Un solo nombre", [1, 2000]], ["Muchos nombres", [17, 40000]]]);
  const pinta = () => {
    const W = s.ancho(), f = (v: number) => (1e6 * v) / k, max = f(y + 1);
    pon(s, W, 178, barra(W, 24, f(y - 1), max, "Si recordara a una persona menos", redondo(f(y - 1)), C.claro) + barra(W, 86, f(y), max, "Lo que contestó", redondo(f(y)), C.estimacion) + barra(W, 148, f(y + 1), max, "Si recordara a una más", redondo(f(y + 1)), C.claro));
    cuenta(c.raiz, `= 1000000 × ${dato(m1, y)} / ${dato(m2, k)} = <b>${fijo(f(y), 0)}</b>`);
    nota.textContent = `Una sola persona recordada mueve el resultado en ${redondo(f(1))} conocidos. ${f(1) > 60 ? "Con nombres que lleve más gente, el salto es menor." : "Con tantos nombres, el salto ya es pequeño."}`;
  };
  c.dibuja(pinta);
};

/** Tres casos, los que podían informar de cada uno y lo que vale la mención. */
export const multiplicidad: Figura = (c) => {
  const q = [1, 2, 4], NM = ["Primer caso", "Segundo caso", "Tercer caso"];
  const s = svg(c.raiz, "Tres casos mencionados y cuántas personas podían informar de cada uno"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const ms = NM.map((t, i) => mando(g, { rotulo: `${t}: podían informar`, min: 1, max: 8, paso: 1, valor: q[i], alMover: (v) => { q[i] = v; pinta(); } }));
  casos(ms, [["El ejemplo", [1, 2, 4]], ["Un informante cada uno", [1, 1, 1]], ["Familias grandes", [5, 6, 8]]]);
  const pinta = () => {
    const W = s.ancho(), v = q.reduce((a, b) => a + 1 / b, 0), paso = Math.min(30, (W * 0.62) / 8);
    const d = q.map((n, i) => {
      const y = i * 68, X = W * 0.36;
      return txt(0, y + 14, NM[i], { w: 600 }) + circ(12, y + 38, 10, C.estimacion, TINTA) + lin([24, y + 38], [X + (n - 1) * paso, y + 38], C.tinta, 1.5) + Array.from({ length: n }, (_, j) => circ(X + j * paso, y + 38, 9, j ? C.poblacion : C.muestra, TINTA)).join("") + txt(W, y + 14, n === 1 ? "cuenta 1" : `cuenta 1/${n}`, { a: "end", w: 600 });
    }).join("");
    pon(s, W, 262, d + circ(8, 218, 7, C.estimacion, TINTA) + txt(22, 223, "caso", { t: 14 }) + circ(78, 218, 7, C.muestra, TINTA) + txt(92, 223, "quien informó", { t: 14 }) + circ(8, 246, 7, C.poblacion, TINTA) + txt(22, 251, "otros que también podían", { t: 14 }));
    cuenta(c.raiz, `= 500 × (1 / ${dato(ms[0], q[0])} + 1 / ${dato(ms[1], q[1])} + 1 / ${dato(ms[2], q[2])}) = <b>${fijo(500 * v, 0)}</b>`);
    nota.textContent = v === 3 ? "Cada caso tiene un solo informante y cuenta completo." : `Sin dividir saldrían 1500. Dividiendo son ${redondo(500 * v)}, porque algunos casos tenían más de una entrada.`;
  };
  c.dibuja(pinta);
};

/** Cuatrocientas puertas y el reparto del costo entre buscar y entrevistar. */
export const busquedaGrupo: Figura = (c) => {
  let n = 400, p = 0.08, r = 0.75;
  const s = svg(c.raiz, "Cuatrocientas puertas según si hay alguien del grupo y si contesta"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Entrevistas que se quieren", letra: "n", min: 100, max: 1000, paso: 50, valor: n, alMover: (v) => { n = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Hogares con alguien del grupo", letra: "p", min: 0.01, max: 0.6, paso: 0.01, valor: p, formato: (v) => pct(v), alMover: (v) => { p = v; pinta(); } });
  const m3 = mando(g, { rotulo: "Contestan", letra: "r", min: 0.3, max: 1, paso: 0.05, valor: r, formato: (v) => pct(v), alMover: (v) => { r = v; pinta(); } });
  casos([m1, m2, m3], [["El ejemplo", [400, 0.08, 0.75]], ["Grupo muy raro", [400, 0.02, 0.75]], ["Más de la mitad", [400, 0.55, 0.75]]]);
  const lugar = new Map(Array.from({ length: 400 }, (_, i) => [(i * 153 + 37) % 400, i]));
  const pinta = () => {
    const h = n / (p * r), W = s.ancho(), u = W / 40, si = Math.round(400 * p * r), del = Math.round(400 * p), filtro = (6 * h) / (6 * h + 40 * n), alto = Math.min(u, 14);
    const d = Array.from({ length: 400 }, (_, i) => { const k = lugar.get(i)!; return rec((i % 40) * u + 1, Math.floor(i / 40) * alto + 1, u - 2, alto - 2, k < si ? C.estimacion : k < del ? C.muestra : C.poblacion, k < del ? "" : filete); }).join("");
    const y = 10 * alto, ley = (X: number, Y: number, z: string, t: string) => rec(X, Y - 11, 14, 14, z, TINTA) + txt(X + 20, Y, t, { t: 14 });
    pon(s, W, y + 146, d + ley(0, y + 24, C.estimacion, `${si} entrevistas de 400 puertas`) + ley(0, y + 48, C.muestra, `${del - si} del grupo que no contestan`) + rotulo(W, y + 90, "Buscar", pct(filtro)) + rec(0, y + 90, W, 22, C.estimacion) + rec(0, y + 90, W * filtro, 22, C.claro) + txt(W, y + 134, `Entrevistar, ${pct(1 - filtro)}`, { a: "end", w: 600 }));
    cuenta(c.raiz, `= ${dato(m1, n)} / (${dato(m2, fijo(p, 2))} × ${dato(m3, fijo(r, 2))}) = <b>${fijo(h, 0)}</b>`);
    nota.textContent = `Hay que tocar ${redondo(h)} puertas. Con 6 soles por puerta y 40 por entrevista, buscar se lleva el ${pct(filtro)} del dinero.`;
  };
  c.dibuja(pinta);
};

/** El total con su intervalo, según el registro y la encuesta. */
export const multiplicador: Figura = (c) => {
  let M = 450, P = 0.25, n = 300;
  const s = svg(c.raiz, "Total estimado con un registro y una encuesta, y su intervalo"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Personas en el registro", letra: "M", min: 100, max: 1000, paso: 50, valor: M, alMover: (v) => { M = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Parte del grupo que dice haber ido", letra: "P", min: 0.05, max: 0.9, paso: 0.05, valor: P, formato: (v) => pct(v), alMover: (v) => { P = v; pinta(); } });
  const m3 = mando(g, { rotulo: "Encuestados", min: 100, max: 1000, paso: 50, valor: n, alMover: (v) => { n = v; pinta(); } });
  casos([m1, m2, m3], [["El ejemplo", [450, 0.25, 300]], ["Un servicio que pocos usan", [100, 0.05, 300]], ["Un servicio que usa la mitad", [900, 0.5, 300]]]);
  const pinta = () => {
    const N = M / P, e = Math.sqrt((2 * (1 - P)) / (n * P) + 1 / M), a = Math.max(M, N * (1 - 1.96 * e)), b = N * (1 + 1.96 * e), W = s.ancho(), max = b * 1.08, X = (v: number) => (v / max) * W, xt = Math.min(W - 24, Math.max(24, X(N)));
    const d = rotulo(W, 24, "En el registro", num(M)) + rec(0, 24, W, 26, C.poblacion, filete) + rec(0, 24, X(M), 26, C.muestra) + txt(0, 86, "Total estimado", { w: 600 }) + lin([0, 138], [W, 138], C.claro, 2) + rec(X(a), 131, X(b) - X(a), 14, C.claro) + lin([X(a), 126], [X(a), 150], C.estimacion, 3) + lin([X(b), 126], [X(b), 150], C.estimacion, 3) + circ(X(N), 138, 10, C.estimacion, BORDE) + txt(xt, 116, redondo(N), { a: "middle", w: 600 }) + txt(0, 184, `Intervalo: ${redondo(a)} a ${redondo(b)}`, { w: 600 });
    pon(s, W, 194, d);
    cuenta(c.raiz, `= ${dato(m1, M)} / ${dato(m2, fijo(P, 2))} = <b>${fijo(N, 0)}</b>`);
    nota.textContent = `El error es el ${pct(e)} del total. ${e > 0.25 ? "El intervalo es demasiado ancho para planificar." : P >= 0.5 ? "Un servicio que usa mucha gente da menos error." : "Casi todo viene de la encuesta."}`;
  };
  c.dibuja(pinta);
};

/** Colaboradores contados y lo que dicen de la gente que no se vio. */
export const conteoCalle: Figura = (c) => {
  let h = 210, r = 28;
  const s = svg(c.raiz, "Colaboradores que el equipo contó, y personas contadas frente al total estimado"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Personas contadas", letra: "h", min: 50, max: 400, paso: 10, valor: h, alMover: (v) => { h = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Colaboradores contados, de 40", letra: "r", min: 4, max: 40, paso: 1, valor: r, alMover: (v) => { r = v; pinta(); } });
  casos([m1, m2], [["El ejemplo", [210, 28]], ["Se vio a todos", [210, 40]], ["Se vio a pocos", [210, 8]]]);
  const pinta = () => {
    const H = (h * 40) / r, W = s.ancho(), u = W / 20;
    const d = rotulo(W, 22, "40 colaboradores", `${r} contados`) + Array.from({ length: 40 }, (_, i) => circ(((i % 20) + 0.5) * u, 36 + Math.floor(i / 20) * 24, Math.min(8, u * 0.4), i < r ? C.muestra : C.poblacion, TINTA)).join("");
    pon(s, W, 196, d + barra(W, 112, h, H, "Personas contadas", num(h), C.muestra) + barra(W, 172, H, H, "Total estimado", redondo(H), C.estimacion));
    cuenta(c.raiz, `= ${dato(m1, h)} × 40 / ${dato(m2, r)} = <b>${fijo(H, 0)}</b>`);
    nota.textContent = r === 40 ? "Se vio a todos los colaboradores. No hay señal de que faltara gente." : `Se vio al ${pct(r / 40)} de los colaboradores. Faltarían unas ${redondo(H - h)} personas.${r < 12 ? " Con tan pocos contados, la cifra es muy incierta." : ""}`;
  };
  c.dibuja(pinta);
};

/** La tasa por día con su intervalo, frente al nivel de alarma. */
export const mortalidadEncuesta: Figura = (c) => {
  let m = 18, p = 2500, t = 90;
  const s = svg(c.raiz, "Tasa de mortalidad por día con su intervalo y el nivel de alarma"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Muertes", min: 1, max: 60, paso: 1, valor: m, alMover: (v) => { m = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Personas", min: 1000, max: 8000, paso: 500, valor: p, formato: num, alMover: (v) => { p = v; pinta(); } });
  const m3 = mando(g, { rotulo: "Días", min: 30, max: 360, paso: 30, valor: t, alMover: (v) => { t = v; pinta(); } });
  casos([m1, m2, m3], [["El ejemplo", [18, 2500, 90]], ["El triple de hogares", [54, 7500, 90]], ["Las mismas muertes en un mes", [18, 2500, 30]]]);
  const pinta = () => {
    const pd = p * t, v = (m / pd) * 1e4, e = (Math.sqrt(1.5 * m) / pd) * 1e4, a = Math.max(0, v - 1.96 * e), b = v + 1.96 * e, W = s.ancho(), max = Math.max(3, b * 1.1), X = (q: number) => 10 + (q / max) * (W - 20), y = 92, marcas = max > 12 ? 5 : max > 6 ? 2 : 1;
    const d = rec(X(1), 34, W - 10 - X(1), 82, C.claro) + lin([X(1), 34], [X(1), 116], C.real, 2.5) + txt(X(1), 24, "alarma", { a: "middle", w: 600 }) + lin([X(a), y], [X(b), y], C.estimacion, 5) + lin([X(a), y - 10], [X(a), y + 10], C.estimacion, 3) + lin([X(b), y - 10], [X(b), y + 10], C.estimacion, 3) + circ(X(v), y, 10, C.estimacion, BORDE) + txt(Math.min(W - 24, Math.max(24, X(v))), y - 22, fijo(v, 2), { a: "middle", w: 600 }) + lin([10, 116], [W - 10, 116], C.tinta, 1.5) + Array.from({ length: Math.floor(max / marcas) + 1 }, (_, i) => txt(X(i * marcas), 136, i * marcas, { a: "middle", t: 14 })).join("") + txt(W / 2, 160, "muertes por 10 000 personas al día", { a: "middle", t: 14 });
    pon(s, W, 168, d);
    cuenta(c.raiz, `= ${dato(m1, m)} / (${dato(m2, p)} × ${dato(m3, t)}) × 10000 = <b>${fijo(v, 2)}</b>`);
    nota.textContent = a > 1 ? "Todo el intervalo pasa la alarma." : b < 1 ? "Todo el intervalo está por debajo de la alarma." : "La alarma está dentro del intervalo. No se puede descartar que se haya pasado.";
  };
  c.dibuja(pinta);
};

/** Ochocientas carpas y las que hay que visitar para llegar a los niños. */
export const campamento: Figura = (c) => {
  let n = 380, q = 0.15, f = 0.08;
  const s = svg(c.raiz, "Ochocientas carpas en filas y las que hay que visitar"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Niños que hacen falta", min: 50, max: 500, paso: 10, valor: n, alMover: (v) => { n = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Niños entre los habitantes", letra: "q", min: 0.08, max: 0.3, paso: 0.01, valor: q, formato: (v) => pct(v), alMover: (v) => { q = v; pinta(); } });
  const m3 = mando(g, { rotulo: "Faltarán", letra: "f", min: 0, max: 0.3, paso: 0.01, valor: f, formato: (v) => pct(v), alMover: (v) => { f = v; pinta(); } });
  casos([m1, m2, m3], [["El ejemplo", [380, 0.15, 0.08]], ["Menos niños", [100, 0.15, 0.08]], ["Más niños por hogar", [380, 0.28, 0.08]]]);
  const pinta = () => {
    const h = n / (5 * q * (1 - f)), H = Math.min(800, Math.ceil(h - 1e-9)), W = s.ancho(), u = W / 40, alto = Math.min(u, 13);
    const d = Array.from({ length: 800 }, (_, i) => rec((i % 40) * u + 1, Math.floor(i / 40) * alto + 1, u - 2, alto - 2, Math.floor(((i + 0.5) * H) / 800 + 0.5) > Math.floor(((i - 0.5) * H) / 800 + 0.5) ? C.muestra : C.poblacion, filete)).join(""), y = 20 * alto;
    pon(s, W, y + 40, d + txt(0, y + 30, "Carpas por visitar, de 800", { w: 600 }) + txt(W, y + 30, h > 800 ? "todas" : num(H), { a: "end", w: 600, t: 20 }));
    cuenta(c.raiz, `= ${dato(m1, n)} / (5 × ${dato(m2, fijo(q, 2))} × (1 − ${dato(m3, fijo(f, 2))})) = <b>${fijo(h, 1)}</b>`);
    nota.textContent = h > 800 ? "Hacen falta más carpas de las que hay. Se visitan todas y se acepta más error." : H > 400 ? "Es más de la mitad. Visitar todas cuesta casi lo mismo y evita errores." : `Se toma una de cada ${fijo(800 / H, 1)}, caminando por las filas con inicio al azar. Se cuentan 5 personas por carpa.`;
  };
  c.dibuja(pinta);
};

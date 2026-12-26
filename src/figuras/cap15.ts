import { fijo, media, num } from "../comun/numeros";
import { anima, apunta, boton, C, circ, dice, el, elige, FIGURA, fila, filete, flecha, flechita, lin, mando, NOMBRE, pol, quieto, svg, txt, type Figura, type P2 } from "./kit";
import { AZUL, COL, cruz, det, editor, ejes, espacio3d, hoja, id, largo, mm, menos, mv, pun, ROJO, toma, type Camara, type Matriz, type V3 } from "./espacio";

const halo = { halo: "var(--escena)" };
/** Una nota a mano sobre una cuadrícula: lleva detrás un papel del color de la escena para que se lea. Si el dibujo queda al costado, la flecha sale del costado. */
export function apuntaClaro(p: P2, q: P2, lineas: string[], o: Parameters<typeof apunta>[3] = {}) {
  const w = Math.max(...lineas.map((l) => l.length)) * 8.8 + 14, x = p[0] - (o.a === "start" ? 7 : o.a === "end" ? w - 7 : w / 2), h = lineas.length * 21.25;
  const papel = `<rect x="${x}" y="${p[1] - 18}" width="${w}" height="${h + 4}" fill="var(--escena)" opacity=".92"/>`, lejos = Math.abs(q[1] - p[1]) < 70 && (q[0] < x - 30 || q[0] > x + w + 30);
  if (!lejos) return papel + apunta(p, q, lineas, o);
  const izq = q[0] < x;
  return papel + lineas.map((l, i) => `<text class="mano" x="${p[0]}" y="${p[1] + i * 21.25}" text-anchor="${o.a ?? "middle"}" font-size="17" fill="currentColor">${l}</text>`).join("") + flechita([izq ? x - 3 : x + w + 3, p[1] - 5 + (h - 21.25) / 2], q, o.curva ?? (izq === (q[1] > p[1]) ? 0.14 : -0.14));
}

/** La misma base como tres puntos y como dos flechas. */
export const dosManeras: Figura = (c) => {
  const x = [1, 2, 3], y = [1, 2, 6];
  let cual = 0, centro = "no";
  elige(c.raiz, [["no", "Tal como vienen"], ["si", "Sin el promedio"]], centro, (v) => { centro = v; pinta(); });
  const a = svg(c.raiz, "Tres personas como puntos"), b = espacio3d(c, c.raiz, "Dos variables como flechas, con un eje por persona.", { vistas: [[NOMBRE.vista, { y: -0.7, p: 0.35 }], ["Desde arriba", { y: 0, p: 1.5 }]], centro: [1, 1, 2.4], alcance: 4 }), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  elige(g, [[0, "Persona 1"], [1, "Persona 2"], [2, "Persona 3"]], cual, (v) => { cual = v; m.pon(y[v]); m.rotulo(`Horas de la persona ${v + 1}`); pinta(); });
  const m = mando(g, { rotulo: "Horas de la persona 1", min: 0, max: 7, paso: 1, valor: y[0], alMover: (v) => { y[cual] = v; pinta(); } });
  const pinta = () => {
    const s = centro === "si", u = s ? x.map((v) => v - media(x)) : x, w = s ? y.map((v) => v - media(y)) : y, W = a.ancho(), H = 210, x0 = s ? -2 : 0, y0 = s ? -4.5 : 0, X = (v: number) => 40 + ((v - x0) / 4) * (W - 70), Y = (v: number) => H - 30 - ((v - y0) / 9) * (H - 44);
    a.pon(W, H, lin([X(0), Y(y0)], [X(0), Y(y0 + 9)], C.tinta, 1.6) + lin([X(x0), Y(0)], [X(x0 + 4), Y(0)], C.tinta, 1.6) + txt(W - 4, Y(0) + 22, "hijos", { a: "end" }) + txt(X(0) + 8, 16, "horas de cuidado") + u.map((v, i) => (i === cual ? circ(X(v), Y(w[i]), 14, "none", filete) : "") + circ(X(v), Y(w[i]), 8, C.muestra) + txt(X(v) + 18, Y(w[i]) + 5, i + 1, { w: 600 })).join("") + (x0 ? apunta([W - 4, H - 4], [X(u[cual]) + 13, Y(w[cual]) + 13], ["una persona"], { a: "end", debajo: true, curva: cual ? undefined : -0.1 }) : apunta([W - 4, 18], [X(u[cual]) + (cual === 2 ? 4 : 13), Y(w[cual]) - 17], ["una persona"], { a: "end" })));
    b.pon((V) => {
      const { P } = V, O: V3 = [0, 0, 0], e: V3 = [0, 1, 2].map((k) => (k === cual ? w[k] : 0)) as unknown as V3, eu: V3 = [0, 1, 2].map((k) => (k === cual ? u[k] : 0)) as unknown as V3, fin = (v: number[], t: string, col: string) => flecha(P(O), P(v), col, 6) + txt(P(v)[0] + (P(v)[0] > V.W - 64 ? -14 : 10), P(v)[1] - 8, t, { a: P(v)[0] > V.W - 64 ? "end" : "start", w: 600, color: col, ...halo });
      const otro = [u, w].some((v) => P(v)[0] > V.W - 90 && P(v)[1] < 62); // si un nombre llega a la esquina de arriba, la nota va a la otra
      return ejes(V, s ? 4 : 6.5, ["persona 1", "persona 2", "persona 3"]) + lin(P(w), P(e), C.tinta, 1.6, 'stroke-dasharray="3 6"') + lin(P(u), P(eu), C.tinta, 1.6, 'stroke-dasharray="3 6"') + circ(...P(e), 6, "none", filete) + circ(...P(eu), 6, "none", filete) + fin(u, "hijos", C.muestra) + fin(w, "horas", AZUL) + (largo(w) > 1.5 ? apunta([otro ? 4 : V.W - 4, 20], [P(w.map((v) => v * 0.55))[0] + 8, P(w.map((v) => v * 0.55))[1]], ["una variable", "entera"], { a: otro ? "start" : "end" }) : "");
    }, { centro: s ? [0, 0, 0] : [1, 1, 2.4], alcance: s ? 4.8 : 5.6 });
    nota.textContent = `Arriba, cada persona es un punto. Abajo, cada variable es una flecha y cada persona es un eje. La persona ${cual + 1} tiene ${x[cual]} y ${y[cual]}: un punto arriba, dos marcas en su eje abajo. ${s ? `La flecha de horas mide ${fijo(largo(w), 2)}, y su largo al cuadrado, ${num(pun(w, w))}, es la suma de desvíos al cuadrado.` : `La flecha de horas mide ${fijo(largo(w), 2)}.`}`;
  };
  pinta(); c.dibuja(pinta);
};

/** Cuánto de cada flecha hace falta para llegar a un punto. */
export const combinacion: Figura = (c) => {
  const M: Matriz = [[2, -1], [1, 1]];
  let a = 1, b = 0, misma = "no";
  const meta: P2 = [0.5, 2.5];
  elige(c.raiz, [["no", "Dos direcciones"], ["si", "Una sola recta"]], misma, (v) => { misma = v; M[1][1] = v === "si" ? -0.5 : 1; pinta(); });
  const s = svg(c.raiz, "Dos flechas que se estiran y se suman para llegar a un punto", "corta"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  mando(g, { rotulo: "Cantidad de la roja", min: -1.5, max: 2, paso: 0.25, valor: a, formato: num, alMover: (v) => { a = v; pinta(); } });
  mando(g, { rotulo: "Cantidad de la azul", min: -1.5, max: 2, paso: 0.25, valor: b, formato: num, alMover: (v) => { b = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), H = 330, z = mv(M, [a, b]), llega = Math.hypot(z[0] - meta[0], z[1] - meta[1]) < 0.01;
    s.pon(W, H, hoja(M, W, H, { u: Math.min(W / 7, 58), nombres: ["u", "v"], origen: [W * 0.42, H * 0.62], encima: (P, E) => lin(P(0, 0), P(a, 0), ROJO, 5, 'opacity=".55"') + lin(P(a, 0), P(a, b), AZUL, 5, 'opacity=".55"') + circ(...E(...meta), 13, "#fff", 'stroke="#15171b" stroke-width="3" stroke-dasharray="5 4"') + circ(...P(a, b), 8, C.tinta, 'stroke="#fff" stroke-width="2"') + (([x, y]) => apuntaClaro([W - 8, 24], [x + 17, y - 4], ["llega hasta aquí"], { a: "end" }))(E(...meta)) }).s
      + apuntaClaro([10, H - 12], [W * 0.3, H - 52], [W < 560 ? "la hoja de u y v" : "la hoja que arman las dos flechas"], { a: "start", debajo: true }));
    nota.textContent = `${num(a)} de la roja más ${num(b)} de la azul llega a (${num(z[0])}, ${num(z[1])}). ${llega ? "Es el punto buscado, y esta es la única combinación que llega a él." : misma === "si" ? "La azul es la roja encogida y en sentido contrario: ninguna combinación sale de la recta. El punto queda fuera." : "Lleva el punto negro al círculo punteado."}`;
  };
  c.dibuja(pinta);
};

const PRE: [string, (t: number) => Matriz][] = [["Sin mover", () => id(3)], ["Estirar", (t) => [[1 + 0.5 * t, 0, 0], [0, 1, 0], [0, 0, 1 + 0.5 * t]]], ["Girar", (t) => { const a = (t * Math.PI) / 6; return [[Math.cos(a), -Math.sin(a), 0], [Math.sin(a), Math.cos(a), 0], [0, 0, 1]]; }], ["Inclinar", (t) => [[1, 0, 0.8 * t], [0, 1, 0.4 * t], [0, 0, 1]]], ["Aplastar", (t) => [[1, 0, t], [0, 1, t], [0, 0, 1 - t]]]];
const VISTAS: [string, Camara][] = [[NOMBRE.vista, { y: -0.62, p: 0.42 }], ["De frente", { y: 0, p: 0.05 }], ["Desde arriba", { y: 0, p: 1.5 }]];

/** Cubo movido por una matriz de tres por tres. */
export const matriz: Figura = (c) => {
  const M = PRE[3][1](1);
  let para = () => {}, cual = "Inclinar";
  const op = elige(c.raiz, PRE.map(([n]) => [n, n] as const), cual, (n) => { cual = n; para(); const f = PRE.find((p) => p[0] === n)![1]; if (quieto()) { copia(f(1)); return; } para = anima(FIGURA, (t) => copia(f(t))); }, "Movimientos");
  const e = espacio3d(c, c.raiz, "Cubo movido por la matriz. El punteado es el de partida.", { vistas: VISTAS, centro: [0.6, 0.6, 0.45], alcance: 1.7 });
  const pie = el("div", "", "", c.raiz), ed = editor(pie, M, () => { cual = ""; para(); op.pinta(""); pinta(); }, { lim: 2, colores: COL, nombre: "Matriz de tres por tres, por columnas" }), nota = dice(c.raiz);
  const copia = (N: Matriz) => { N.forEach((r, i) => r.forEach((v, j) => (M[i][j] = v))); ed(); pinta(); };
  const pinta = () => {
    const V8 = [...Array(8).keys()].map((i) => [i & 1, (i >> 1) & 1, (i >> 2) & 1]), al = Math.max(1.7, ...V8.map((v) => largo(menos(mv(M, v), [0.6, 0.6, 0.45])))), d = det(M), plana = Math.abs(d) < 0.02;
    e.pon(({ P, g, W }) => {
      let s = "";
      for (let i = -2; i <= 3; i++) s += lin(P([i, -2, 0]), P([i, 3, 0]), C.tinta, 1.2, 'opacity=".26"') + lin(P([-2, i, 0]), P([3, i, 0]), C.tinta, 1.2, 'opacity=".26"');
      const cg = g(mv(M, [0.5, 0.5, 0.5])), F = [0, 1, 2].flatMap((k) => [0, 1].map((t) => { const a = (k + 1) % 3, b = (k + 2) % 3, q = [[0, 0], [1, 0], [1, 1], [0, 1]].map(([x, y]) => { const p = [0, 0, 0]; p[a] = x; p[b] = y; p[k] = t; return mv(M, p); }), h = q.map(g), m = [0, 1, 2].map((i) => (h[0][i] + h[2][i]) / 2); let n = cruz(menos(h[1], h[0]), menos(h[3], h[0])); if (pun(n, menos(m, cg)) < 0) n = n.map((v) => -v); const L = largo(n) || 1; n = n.map((v) => v / L); return { k, t, q, z: m[2], n, ve: plana || pun(n, menos([0, 0, -4.5 * al], m)) > 0 }; }));
      const luz = (n: number[]) => { const v = Math.round(150 + 105 * Math.min(1, Math.max(0, pun(n, [-0.42, 0.74, -0.52])) * 1.12)); return `rgb(${v},${v},${Math.round(v * 0.97)})`; };
      const E = [0, 1, 2].map((k) => ({ k, p: mv(M, id(3)[k]) })).sort((a, b) => g(b.p)[2] - g(a.p)[2]), del = (k: number) => F.some((f) => f.k !== k && f.t === 0 && f.ve), fl = (x: (typeof E)[number]) => flecha(P([0, 0, 0]), P(x.p), COL[x.k], 7);
      F.filter((f) => !f.ve).forEach((f) => { s += pol(f.q.map(P), "#fff", `fill-opacity=".18" stroke="${C.tinta}" stroke-width="1.2" stroke-opacity=".5"`); });
      E.filter((x) => !del(x.k)).forEach((x) => { s += fl(x); });
      F.filter((f) => f.ve).sort((a, b) => b.z - a.z).forEach((f) => { s += pol(f.q.map(P), plana ? "#fff" : luz(f.n), `fill-opacity="${plana ? 0.55 : 0.8}" stroke="${C.tinta}" stroke-width="2.4" stroke-linejoin="round"`); });
      for (let i = 0; i < 8; i++) for (const b of [1, 2, 4]) if (!(i & b)) s += lin(P(V8[i]), P(V8[i | b]), C.tinta, 2, 'stroke-dasharray="3 6" opacity=".75"');
      E.filter((x) => del(x.k)).forEach((x) => { s += fl(x); });
      const o = P([0, 0, 0]);
      return s + circ(...o, 6, C.tinta) + E.map((x) => { const q = P(x.p), v = [q[0] - o[0], q[1] - o[1]], L = Math.hypot(...v) || 1; return txt(q[0] + (v[0] / L) * 20, q[1] + (v[1] / L) * 20 + 6, "ijk"[x.k], { a: "middle", t: 20, w: 600, lectura: true, color: COL[x.k], halo: "#fff" }); }).join("") + (cual === "Sin mover" ? "" : apunta([6, 22], [P([0, 0, 1])[0] - 4, P([0, 0, 1])[1] - 6], ["así era antes"], { a: "start" }) + apunta([W - 6, 22], [P(mv(M, [1, 1, 1]))[0] + 3, P(mv(M, [1, 1, 1]))[1] - 9], ["así quedó"], { a: "end" }));
    }, { alcance: al });
    nota.textContent = `Columna roja, adónde fue i. Azul, adónde fue j. Negra, k. ${plana ? "El cubo quedó sin volumen: muchos puntos cayeron en el mismo lugar y el movimiento no se puede deshacer." : cual === "Sin mover" ? "Esta es la identidad: deja todo donde estaba." : `El volumen es ${num(Math.abs(d))} ${Math.abs(d) === 1 ? "vez" : "veces"} el de partida${d < 0 ? ", y quedó invertido, como en un espejo" : ""}.`}`;
  };
  pinta();
};

/** Calzar un faro con una silueta. */
const METAS: [Matriz, string][] = [[[[1, 1], [0, 1]], "La inclinaste: la roja no cambió y la azul se desplazó hacia un lado."], [[[0, -1], [1, 0]], "La giraste un cuarto de vuelta. Las dos flechas conservan su largo."], [[[2, 0], [0, 0.5]], "La estiraste a lo ancho y la encogiste a lo alto. El área sigue igual."], [[[-1, 0], [0, 1]], "La reflejaste: la roja apunta al otro lado."], [[[1, -1], [1, 1]], "La giraste 45 grados y además creció."], [[[1.5, 0.5], [-0.5, 1]], "La estiraste y la inclinaste a la vez."]];
export const silueta: Figura = (c) => {
  const M = id(2);
  let k = 0, u = 1, O: P2 = [0, 0], pista = false;
  const s = svg(c.raiz, "Un faro que se mueve con la hoja y una silueta punteada", "corta"), pie = el("div", "", "", c.raiz), ed = editor(pie, M, () => pinta(), { lim: 2, colores: COL }), nota = dice(c.raiz), f = fila(c.raiz);
  const cero = () => { id(2).forEach((r, i) => r.forEach((v, j) => (M[i][j] = v))); pista = false; ed(); pinta(); };
  boton(f, "Otra silueta", () => { k = (k + 1) % METAS.length; cero(); }, true);
  boton(f, "Una pista", () => { pista = true; pinta(); });
  boton(f, "Deshacer los movimientos", cero);
  const pinta = () => {
    const W = s.ancho(), H = 340, h = hoja(M, W, H, { meta: METAS[k][0], faro: true, asas: true, encima: (P) => (JSON.stringify(M) === JSON.stringify(id(2)) ? apuntaClaro([W - 8, H - 24], [P(1, 0)[0] + 6, P(1, 0)[1] + 14], ["arrastra esta punta"], { a: "end", debajo: true }) : ""), u: Math.min(W / 4.4, 100) }), T = METAS[k][0], ok = M.every((r, i) => r.every((v, j) => Math.abs(v - T[i][j]) < 0.06)), j = [0, 1].find((q) => [0, 1].some((i) => Math.abs(M[i][q] - T[i][q]) > 0.06)) ?? 0;
    u = h.u; O = h.O; s.pon(W, H, h.s);
    nota.textContent = ok ? `Coincide. ${METAS[k][1]}` : pista ? `Empieza por la flecha ${j ? "azul" : "roja"}: tiene que terminar en (${num(T[0][j])}, ${num(T[1][j])}).` : "Arrastra las puntas, o escribe los números, hasta que el faro blanco coincida con la silueta.";
  };
  toma(s.s, M, () => ({ u, O }), () => { ed(); pinta(); }, 2);
  c.dibuja(pinta);
};

/** Dos movimientos seguidos, en los dos órdenes. */
export const producto: Figura = (c) => {
  const T: Record<string, [Matriz, string]> = { girar: [[[0, -1], [1, 0]], "girar"], inclinar: [[[1, 1], [0, 1]], "inclinar"], estirar: [[[2, 0], [0, 1]], "estirar"] }, OP = Object.entries(T).map(([k, v]) => [k, v[1][0].toUpperCase() + v[1].slice(1)] as const);
  let b = "inclinar", a = "girar";
  const q = el("div", "mandos", "", c.raiz), uno = el("div", "", '<p class="rotulo">Primero</p>', q), dos = el("div", "", '<p class="rotulo">Después</p>', q);
  elige(uno, OP, b, (v) => { b = v; pinta(); }, "Primer movimiento");
  elige(dos, OP, a, (v) => { a = v; pinta(); }, "Segundo movimiento");
  const s = svg(c.raiz, "El faro después de dos movimientos, en un orden y en el otro"), nota = dice(c.raiz);
  const pinta = () => {
    const W = s.ancho(), w = (W - 12) / 2, H = 312, h = 242, A = T[a][0], B = T[b][0], u = Math.min(w / 4.2, 62), lado = (N: Matriz, x: number, t: string) => `<svg x="${x}" y="28" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${hoja(N, w, h, { u, faro: true, origen: [w * 0.5, 148] }).s}</svg>` + txt(x, 16, t, { w: 600, t: 14 });
    const X = mm(A, B), Y = mm(B, A), f = (M: Matriz) => `(${num(M[0][0])}, ${num(M[1][0])}) y (${num(M[0][1])}, ${num(M[1][1])})`, igual = JSON.stringify(X) === JSON.stringify(Y);
    s.pon(W, H, lado(X, 0, `${T[b][1]}, ${T[a][1]}`) + lado(Y, w + 12, `${T[a][1]}, ${T[b][1]}`) + apunta([W / 2, H - 4], [w * 0.5, h + 32], [igual ? "da lo mismo" : W < 560 ? "no es lo mismo" : "los mismos pasos, otro resultado"], { debajo: true, curva: 0.06 }) + flechita([W / 2 + 8, H - 23], [w * 1.5 + 12, h + 32], -0.06));
    nota.textContent = `A la izquierda, columnas ${f(X)}. A la derecha, ${f(Y)}. ${igual ? "Aquí el orden no cambia nada." : "Los mismos dos movimientos, en el otro orden, dan otro resultado."}`;
  };
  c.dibuja(pinta);
};

/** Área de la hoja movida. */
export const determinante: Figura = (c) => {
  const M: Matriz = [[2, 0.5], [0.5, 1.5]];
  let u = 1, O: P2 = [0, 0];
  const s = svg(c.raiz, "Hoja cuadriculada con el cuadrado unitario convertido en paralelogramo", "corta"), pie = el("div", "", "", c.raiz), ed = editor(pie, M, () => pinta(), { colores: COL }), nota = dice(c.raiz), f = fila(c.raiz);
  const pon = (N: Matriz) => { N.forEach((r, i) => r.forEach((v, j) => (M[i][j] = v))); ed(); pinta(); };
  boton(f, "Aplastar", () => pon([[2, 1], [1, 0.5]])); boton(f, "Invertir", () => pon([[0.5, 2], [1.5, 0.5]]));
  const pinta = () => {
    const W = s.ancho(), H = 330, h = hoja(M, W, H, { asas: true, area: true, u: Math.min(W / 6.4, 68), encima: (P, E) => apuntaClaro([W - 8, 24], P(0.7, 0.7), [`este mide ${num(Math.abs(det(M)))}`], { a: "end" }) + apuntaClaro([10, H - 12], [E(-1.5, -0.5)[0], E(-1.5, -0.5)[1] + 4], [W < 560 ? "este medía 1" : "antes, cada cuadrito medía 1"], { a: "start", debajo: true }) }), d = det(M);
    u = h.u; O = h.O; s.pon(W, H, h.s);
    nota.textContent = `${num(M[0][0])} × ${num(M[1][1])} − ${num(M[0][1])} × ${num(M[1][0])} = ${num(d)}. ${Math.abs(d) < 0.005 ? "La hoja entera cayó en una línea. No se puede deshacer." : `Cualquier dibujo ocupa ${num(Math.abs(d))} ${Math.abs(d) === 1 ? "vez" : "veces"} lo que ocupaba.${d < 0 ? " El signo menos indica que la hoja quedó invertida." : ""}`}`;
  };
  toma(s.s, M, () => ({ u, O }), () => { ed(); pinta(); });
  c.dibuja(pinta);
};

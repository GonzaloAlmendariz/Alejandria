import { num } from "../../comun/numeros";
import { giro, menos, pun, type Camara, type V3 } from "../espacio";
import { apunta, C, circ, el, elige, flecha, lin, pol, quebrada, svg, txt, type Figura, type P2 } from "../kit";
import { entre, fase, recorrido, suave } from "../recorrido";

const Y = [6, 6, 12], X1 = [1, 2, 3], MEJOR = [2, 3], MEDIO = [8, 8, 8];
const PARTIDAS: Record<string, [string, number[]]> = { a: ["4 + 1 × personas", [4, 1]], b: ["10 − 1 × personas", [10, -1]], c: ["0 + 4 × personas", [0, 4]] };
const recta = ([a, b]: number[]) => X1.map((x) => a + b * x), error = (r: number[]) => menos(Y, recta(r));
/** El plano de las rectas posibles, con el promedio en el centro, y la altura sobre él. */
const E1 = [1, 1, 1].map((v) => v / Math.sqrt(3)), E2 = [-Math.SQRT1_2, 0, Math.SQRT1_2], EN = [1, -2, 1].map((v) => v / Math.sqrt(6));
const lugar = (v: number[]): V3 => { const d = menos(v, MEDIO); return [pun(d, E2), pun(d, E1), pun(d, EN)]; };
const LIBRE: Camara = { y: -0.5, p: 0.5 }, CANTO: Camara = { y: 0, p: 0.03 };

export const figura: Figura = (c) => {
  let parte = PARTIDAS.a[1];
  const resto = (r: number[]) => { const e = error(r); return pun(e, e); };
  const R = recorrido(c.raiz, {
    nombre: "Proyección de tres hogares",
    formula: [String.raw`\parte{X}{X'}(\parte{error}{\mathbf y-\parte{plano}{X\mathbf b}})=\parte{X}{\mathbf 0}`, String.raw`\parte{X}{X'X\,\mathbf b=X'\mathbf y}`],
    lee: "lo que falta entre el gasto y la recta queda en ángulo recto con el plano.",
    pasos: [
      { titulo: "Tres gastos en un punto", dice: () => "Tres hogares de 1, 2 y 3 personas gastan 6, 6 y 12 soles. Los tres gastos juntos, (6, 6, 12), son la dirección de un solo punto en el espacio: un número por cada lado. La flecha sale de (8, 8, 8), el promedio." },
      { titulo: "Plano de las rectas posibles", parte: "plano", ms: 1500, dice: () => "Cada recta propone tres gastos, uno por hogar. También es un punto. Todas las rectas posibles forman un plano, y el gasto real no está en él." },
      { titulo: "Error de la recta elegida", parte: "error", ms: 1300, dice: () => `Tu recta falla por ${error(parte).map((v) => num(v)).join(", ")}. Los tres errores forman la línea punteada entre el plano y el gasto real. Su largo al cuadrado es ${num(resto(parte))}.` },
      { titulo: "Error más corto", parte: "error", ms: 1900, dice: () => `Al mover la recta, el punto azul se mueve por el plano. El largo al cuadrado baja hasta 6, y ahí la recta es 2 + 3 × personas.` },
      { titulo: "Ángulo recto con el plano", parte: "X", ms: 1700, dice: () => "Si la línea estuviera inclinada, mover el punto la acortaría. Los errores 1, −2 y 1 suman cero, y multiplicados por las personas también: 1 − 4 + 3 = 0. Al abrir el paréntesis salen las ecuaciones normales: 3a + 6b = 24 y 6a + 14b = 54." },
    ],
    dibuja: (t) => pinta(t),
  });
  const s = svg(R.figura, "Dos vistas de lo mismo: tres hogares con su recta, y en el espacio, el gasto real, el plano de las rectas y el error entre ambos.");
  elige(el("div", "", "<p class='rotulo sep'>Recta inicial</p>", R.mandos), Object.entries(PARTIDAS).map(([k, v]) => [k, v[0]] as const), "a", (v) => { parte = PARTIDAS[v][1]; R.refresca(); if (R.t() < 2) R.corre(2); else if (R.t() > 2) { R.ir(2); R.corre(3); } }, "Recta inicial");

  const pinta = (t: number) => {
    const W = s.ancho(), ancha = W >= 560, w1 = ancha ? W * 0.4 : W, h1 = ancha ? 360 : 216, x2 = ancha ? W * 0.44 : 0, w2 = W - x2, y2 = ancha ? 0 : h1 + 16, h2 = ancha ? 400 : 320, H = y2 + h2;
    const a = suave(fase(t, 0)), b = suave(fase(t, 1)), d = suave(fase(t, 2)), e = suave(fase(t, 3)), r = [entre(parte[0], MEJOR[0], d), entre(parte[1], MEJOR[1], d)], f = recta(r), er = menos(Y, f), q2 = pun(er, er);
    // Los tres hogares y su recta
    const X = (v: number) => 22 + ((v - 0.5) / 3) * (w1 - 40), V = (v: number) => h1 - 30 - (v / 15) * (h1 - 60), raya = (z: number[], col: string, g: number, extra = "") => lin([X(0.6), V(z[0] + z[1] * 0.6)], [X(3.4), V(z[0] + z[1] * 3.4)], col, g, extra);
    let q = txt(X(0.5), 18, "Tres hogares", { w: 600 }) + lin([X(0.5), V(0)], [X(3.5), V(0)], C.tinta, 1.6) + X1.map((x) => txt(X(x), h1 - 8, x === 1 ? "1 persona" : w1 > 380 ? `${x} personas` : x, { a: "middle", t: 14 })).join("");
    if (a > 0 && b < 1) for (const z of [[4, 1], [10, -1], [0, 4], [8, 0], [6, 1], [2, 2]]) q += raya(z, C.estimacion, 1.6, `opacity="${0.45 * a * (1 - b)}"`);
    if (b > 0) q += Y.map((y, i) => lin([X(X1[i]), V(y)], [X(X1[i]), V(entre(y, f[i], b))], C.tinta, 3, 'stroke-dasharray="6 4"')).join("") + raya(r, C.estimacion, 4, `opacity="${b}"`);
    q += Y.map((y, i) => { const tx = X(X1[i]), izq = i === 2; return circ(tx, V(y), 8, C.muestra, 'stroke="#fff" stroke-width="2"') + (b === 1 && (t === 2 || t >= 3) ? txt(tx + (izq ? -10 : 12), V((y + f[i]) / 2) + (Math.abs(y - f[i]) < 1.6 ? (y >= f[i] ? -16 : 22) : 5), num(er[i]), { a: izq ? "end" : "start", t: 17, w: 600, lectura: true, halo: C.escena }) : t < 1 ? txt(tx + (izq ? -14 : 0), V(y) + (izq ? 6 : -16), num(y), { a: izq ? "end" : "middle", t: 17, w: 600, lectura: true }) : ""); }).join("");
    // Lo mismo en el espacio. La vista baja hasta el canto del plano en el último paso.
    const cam: Camara = { y: entre(LIBRE.y, CANTO.y, e), p: entre(LIBRE.p, CANTO.p, e) }, K = (Math.min(w2, h2 * 1.15) * 0.45) / 5.5, D = 9 * 5.5;
    const P = (v: V3): P2 => { const g = giro(menos(v, [1.5, 0, 0.7]), cam), k = D / (D + 2 * g[2]); return [x2 + w2 / 2 + g[0] * k * K, y2 + (ancha ? 224 : 174) - g[1] * k * K]; };
    const y = lugar(Y), z = lugar(f), O: V3 = [0, 0, 0], py = P(y), pz = P(z);
    q += txt(x2 + (ancha ? 0 : X(0.5)), y2 + 18, "Los mismos tres gastos, en un punto", { w: 600 });
    if (a > 0) {
      const mide = (v: number, k: number) => entre(k, v, a), esq = [[-4, -4], [7, -4], [7, 4], [-4, 4]].map(([m, n]) => P([mide(m, 1.5), mide(n, 0), 0]));
      q += pol(esq, "#fff", `opacity="${0.75 * a}" stroke="${C.tinta}" stroke-width="1.5"`);
      if (a === 1) { for (const m of [-2, 0, 2, 4, 6]) q += lin(P([m, -4, 0]), P([m, 4, 0]), C.tinta, 1, 'opacity=".2"'); for (const n of [-2, 0, 2]) q += lin(P([-4, n, 0]), P([7, n, 0]), C.tinta, 1, 'opacity=".2"'); }
      if (b < 1) for (const l of [[4, 1], [10, -1], [0, 4], [8, 0], [6, 1], [2, 2]]) { const p = P(lugar(recta(l))); q += circ(p[0], p[1], 5, C.estimacion, `opacity="${0.7 * a * (1 - b)}"`); }
    }
    q += flecha(P(O), py, C.muestra, 5) + circ(...P(O), 4, C.tinta);
    if (b > 0) {
      // El camino del punto azul por el plano
      if (d > 0 && d <= 1) q += lin(P(lugar(recta(parte))), pz, C.estimacion, 2, 'stroke-dasharray="3 5"') + lin(P(lugar(recta(parte))), py, C.tinta, 1.4, `stroke-dasharray="3 5" opacity="${0.45 * d}"`);
      q += lin(py, [entre(py[0], pz[0], b), entre(py[1], pz[1], b)], C.tinta, 4, 'stroke-dasharray="8 5"') + circ(pz[0], pz[1], 8, C.estimacion, `stroke="#fff" stroke-width="2" opacity="${b}"`);
      if (d === 1) { const l = 0.55, m = (g: number, n: number): P2 => P([z[0] - g, z[1], n]); q += quebrada([m(l, 0), m(l, l), m(0, l)], C.tinta, 2.4); }
      if (b === 1) { const m: P2 = [(py[0] + pz[0]) / 2, (py[1] + pz[1]) / 2], echada = Math.abs(py[1] - pz[1]) < 40, cabe = !echada && m[0] + 84 < W; q += txt(m[0] + (echada ? 10 : cabe ? 12 : -12), m[1] + (echada ? -16 : 6), `largo² = ${num(q2, 1)}`, { a: cabe ? "start" : "end", t: 17, w: 600, lectura: true, halo: a === 1 ? "#fff" : C.escena }); }
    }
    q += circ(py[0], py[1], 8, C.muestra, 'stroke="#fff" stroke-width="2"');
    // Notas
    if (t === 0) q += apunta([x2 + (ancha ? 0 : 20), py[1] - 40], [py[0] - 14, py[1] - 2], ["6, 6 y 12 en", "un solo punto"], { a: "start", curva: 0.05 });
    if (t === 1) q += apunta([W - 4, y2 + h2 - 5], [P(lugar(recta([0, 4])))[0] + 3, P(lugar(recta([0, 4])))[1] + 10], ["cada punto azul es una recta"], { a: "end", debajo: true });
    if (t === 4) q += apunta([x2 + (ancha ? 10 : 20), pz[1] + 62], [P([-2, -4, 0])[0], P([-2, -4, 0])[1] + 5], ["el plano, visto de canto"], { a: "start", debajo: true });
    s.pon(W, H, q);
  };
  c.dibuja(() => R.refresca());
};

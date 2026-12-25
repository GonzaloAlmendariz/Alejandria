import { azar, num, Phi } from "../comun/numeros";
import { C, casos, circ, dice, elige, el, filete, lin, mando, pol, quebrada, real, rec, svg, txt, type Figura, type P2 } from "./kit";
import { conNotas } from "./notas";

const BORDE = 'stroke="#fff" stroke-width="1.5"', CORTADA = 'stroke-dasharray="6 6"', serie = (n: number) => [...Array(n)].map((_, i) => i);

/** Un puntaje real, su error y el corte. */
export const errorCorte: Figura = (c) => {
  const s = svg(c.raiz, "Puntajes que podría sacar una persona y el corte"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz), t = mando(g, { rotulo: "Puntaje real", min: 40, max: 80, paso: 1, valor: 62, alMover: () => pinta() }), e = mando(g, { rotulo: "Error de medición", min: 1, max: 8, paso: 0.5, valor: 4, formato: (v) => `${num(v, 1)} ${v === 1 ? "punto" : "puntos"}`, alMover: () => pinta() });
  casos([t, e], [["Cerca del corte", [62, 4]], ["Lejos", [72, 4]], ["Prueba más larga", [62, 2]]]);
  const pinta = () => {
    const m = t.valor(), d = e.valor(), W = s.ancho(), H = 226, X = (v: number) => 8 + ((v - 34) / 52) * (W - 16), Y = (v: number) => 176 - v * 132, f = (v: number) => Math.exp(-((v - m) ** 2) / (2 * d * d)), sabe = m >= 60, mal = sabe ? Phi((60 - m) / d) : 1 - Phi((60 - m) / d);
    const xs = serie(105).map((i) => 34 + i / 2), lado = xs.filter((x) => (sabe ? x <= 60 : x >= 60));
    const N = conNotas(W, H, rec(0, 4, W, 174, C.poblacion) + (lado.length > 1 ? pol([[X(lado[0]), 176], ...lado.map((x) => [X(x), Y(f(x))] as P2), [X(lado[lado.length - 1]), 176]], C.claro) : "") + quebrada(xs.map((x) => [X(x), Y(f(x))] as P2), C.muestra, 4) + lin([X(60), 26], [X(60), 178], C.estimacion, 4) + txt(X(60), 20, "corte: 60", { a: "middle", t: 14, w: 600, color: C.estimacion }) + real([X(m), 170], [X(m), 184]) + [40, 50, 60, 70, 80].map((v) => txt(X(v), 200, v, { a: "middle", t: 14 })).join("") + txt(0, 222, "en celeste, el lado equivocado", { t: 14 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = `${sabe ? "Debería aprobar y reprueba" : "Debería reprobar y aprueba"} ${mal < 0.001 ? "menos del 0.1 %" : `el ${num(100 * mal, 1)} %`} de las veces.${sabe || mal < 0.001 ? "" : ` Con tres intentos, aprueba al menos una vez el ${num(100 * (1 - (1 - mal) ** 3), 1)} %.`}`;
  };
  c.dibuja(pinta);
};

/** Dos escalas y cómo se corresponden los puntajes. */
export const equiparar: Figura = (c) => {
  let como: "suma" | "equipara" = "equipara";
  const s = svg(c.raiz, "Puntajes de la versión nueva y su equivalente en la antigua"), nota = dice(c.raiz);
  elige(c.raiz, [["equipara", "Equiparar"], ["suma", "Solo sumar"]] as const, como, (v) => { como = v; pinta(); }, "Ajuste");
  const g = el("div", "mandos", "", c.raiz), p = mando(g, { rotulo: "Promedio de la nueva", min: 16, max: 30, paso: 1, valor: 22, alMover: () => pinta() }), d = mando(g, { rotulo: "Desviación de la nueva", min: 4, max: 10, paso: 1, valor: 6, alMover: () => pinta() });
  casos([p, d], [["El ejemplo", [22, 6]], ["Solo más difícil", [22, 8]], ["Separa más", [26, 10]]]);
  const pinta = () => {
    const mx = p.valor(), sx = d.valor(), W = s.ancho(), H = 226, X = (v: number) => 12 + (v / 46) * (W - 24), zs = [-1.5, -1, -0.5, 0, 0.5, 1, 1.5];
    const lleva = (z: number) => (como === "suma" ? z * sx + 26 : 26 + 8 * z);
    const N = conNotas(W, H, txt(0, 16, "Versión nueva", { t: 14, w: 600 }) + rec(0, 24, W, 34, C.poblacion, filete) + rec(0, 160, W, 34, C.poblacion, filete) + zs.map((z) => lin([X(mx + sx * z), 48], [X(lleva(z)), 170], z ? C.muestra : C.estimacion, z ? 2.4 : 5)).join("") + zs.map((z) => circ(X(mx + sx * z), 41, 7, z ? C.muestra : C.estimacion, BORDE) + circ(X(lleva(z)), 177, 7, z ? C.muestra : C.estimacion, BORDE)).join("") + [0, 10, 20, 30, 40].map((v) => txt(X(v), 212, v, { a: "middle", t: 14 })).join("") + txt(W, 16, "en azul, el promedio", { a: "end", t: 14 }), {});
    s.pon(W, N.H, N.s);
    const alto = Math.round(mx + 1.5 * sx), a = como === "suma" ? alto + 26 - mx : 26 + (8 / sx) * (alto - mx), b = 26 + (8 / sx) * (alto - mx);
    nota.textContent = `Abajo, la versión antigua. Un ${alto} en la nueva pasa a ${num(a, 1)}.${como === "suma" ? (Math.abs(a - b) > 0.05 ? ` Equiparando sería ${num(b, 1)}: sumar no corrige que una versión separe más.` : " Las dos versiones varían igual y basta con sumar.") : " Queda a las mismas desviaciones del promedio."}`;
  };
  c.dibuja(pinta);
};

const U = (() => { const a = azar(11); return serie(30).map(() => a()); })();
/** Una prueba que busca el nivel, contra otra igual para todos. */
export const pruebaAdaptativa: Figura = (c) => {
  let que: "adapta" | "fija" = "adapta";
  const s = svg(c.raiz, "Dificultad de cada pregunta y nivel estimado"), nota = dice(c.raiz);
  elige(c.raiz, [["adapta", "Adaptativa"], ["fija", "Igual para todos"]] as const, que, (v) => { que = v; pinta(); }, "Prueba");
  const g = el("div", "mandos", "", c.raiz), t = mando(g, { rotulo: "Nivel real", min: -3, max: 3, paso: 0.5, valor: 1.5, formato: (v) => num(v, 1), alMover: () => pinta() }), n = mando(g, { rotulo: "Preguntas contestadas", min: 1, max: 30, paso: 1, valor: 20, alMover: () => pinta() });
  const pinta = () => {
    const T = t.valor(), M = n.valor(), P = (x: number, b: number) => 1 / (1 + Math.exp(b - x)), B: number[] = [], R: number[] = [], E: number[] = [];
    let th = 0, info = 0;
    // El nivel se estima con una curva previa ancha (desviación 2), para que exista desde la primera respuesta.
    const estima = () => { let x = th; for (let i = 0; i < 40; i++) { let a = -x / 4, h = 1 / 4; B.forEach((b, j) => { const p = P(x, b); a += R[j] - p; h += p * (1 - p); }); x += Math.max(-1, Math.min(1, a / h)); } return x; };
    for (let i = 0; i < M; i++) { const b = que === "adapta" ? Math.max(-3.5, Math.min(3.5, th)) : ((i * 11) % 30) / 29 * 6 - 3; B.push(b); R.push(U[i] < P(T, b) ? 1 : 0); th = estima(); E.push(th); }
    B.forEach((b) => { const p = P(th, b); info += p * (1 - p); });
    const W = s.ancho(), H = 262, X = (i: number) => 34 + ((W - 42) * (i + 0.5)) / 30, Y = (v: number) => 110 - (Math.max(-3.9, Math.min(3.9, v)) / 4) * 100;
    const N = conNotas(W, H, rec(26, 8, W - 26, 204, C.poblacion) + [-3, 0, 3].map((v) => txt(20, Y(v) + 5, v < 0 ? `−${-v}` : v, { a: "end", t: 14 })).join("") + real([26, Y(T)], [W, Y(T)], 3) + quebrada(E.map((v, i) => [X(i), Y(v)] as P2), C.estimacion, 4) + B.map((b, i) => circ(X(i), Y(b), 4.5, R[i] ? C.muestra : C.poblacion, 'stroke="#15171b" stroke-width="2"')).join("") + txt(26, 234, "cada punto es una pregunta, en negro si acertó", { t: 14 }) + txt(26, 256, "en azul, el nivel estimado; en rojo, el real", { t: 14 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = `Después de ${M === 1 ? "una pregunta" : `${M} preguntas`}, el nivel estimado es ${num(th, 1).replace("-", "−")} con un error de ${num(1 / Math.sqrt(info), 2)}. ${que === "adapta" ? "Las preguntas persiguen su nivel." : "Muchas son demasiado fáciles o difíciles para esta persona."}`;
  };
  c.dibuja(pinta);
};

/** Qué parte de la nota viene del trabajo, según cuántos corrigen. */
export const generalizabilidad: Figura = (c) => {
  const s = svg(c.raiz, "Parte de la nota que viene del trabajo, según el número de correctores"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz), m = mando(g, { rotulo: "Correctores por trabajo", letra: "m", min: 1, max: 10, paso: 1, valor: 2, alMover: () => pinta() }), x = mando(g, { rotulo: "Desigual exigencia", min: 0, max: 10, paso: 0.25, valor: 3.75, formato: (v) => num(v, 2), alMover: () => pinta() });
  casos([m, x], [["El ejemplo", [2, 3.75]], ["Pauta común", [2, 0.5]], ["Más correctores", [6, 3.75]]]);
  const pinta = () => {
    const k = m.valor(), sc = x.valor(), o = (n: number) => 9.583 / (9.583 + 1.25 / n), a = (n: number) => 9.583 / (9.583 + (sc + 1.25) / n), W = s.ancho(), H = 240, X = (n: number) => 46 + ((W - 62) * (n - 1)) / 9, Y = (v: number) => 190 - v * 172, ns = serie(10).map((i) => i + 1);
    const N = conNotas(W, H, rec(34, 8, W - 34, 182, C.poblacion) + [0, 0.5, 1].map((v) => txt(28, Y(v) + 5, v, { a: "end", t: 14 })).join("") + lin([34, Y(0.9)], [W, Y(0.9)], C.muestra, 1.5, CORTADA) + quebrada(ns.map((n) => [X(n), Y(o(n))] as P2), C.muestra, 3) + quebrada(ns.map((n) => [X(n), Y(a(n))] as P2), C.estimacion, 4) + circ(X(k), Y(o(k)), 8, C.muestra, BORDE) + circ(X(k), Y(a(k)), 8, C.estimacion, BORDE) + ns.map((n) => txt(X(n), 209, n, { a: "middle", t: 14 })).join("") + txt(34, 234, "negro: para ordenar; azul: contra un mínimo", { t: 14 }), {});
    s.pon(W, N.H, N.s);
    const hacen = serie(60).map((i) => i + 1).find((n) => a(n) >= 0.9)!;
    nota.textContent = `Para ordenar, ${num(o(k), 2)}; contra una nota mínima, ${num(a(k), 2)}. ${a(k) >= 0.9 ? "Las dos pasan de 0.90." : `Para pasar de 0.90 contra un mínimo hacen falta ${hacen} correctores.`}`;
  };
  c.dibuja(pinta);
};

/** El puntaje de un tema contra el total. */
export const subpuntajes: Figura = (c) => {
  const s = svg(c.raiz, "Qué predice mejor lo que se sabe de un tema"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz), r = mando(g, { rotulo: "Fiabilidad de cada tema", min: 0.3, max: 0.95, paso: 0.05, valor: 0.6, formato: (v) => num(v, 2), alMover: () => pinta() }), q = mando(g, { rotulo: "Parecido entre temas", min: 0, max: 1, paso: 0.05, valor: 0.9, formato: (v) => num(v, 2), alMover: () => pinta() });
  casos([r, q], [["Temas cortos", [0.6, 0.9]], ["Largos y distintos", [0.85, 0.7]], ["Sin relación", [0.6, 0]]]);
  const pinta = () => {
    const R = r.valor(), Q = q.valor(), T = (R * (1 + 3 * Q) ** 2) / (4 * (1 + 3 * Q * R)), W = s.ancho(), H = 158, fila = (y: number, t: string, v: number, color: string) => txt(0, y - 7, `${t}: ${num(100 * v, 0)} %`, { t: 14, w: 600 }) + rec(1, y, W - 2, 38, C.poblacion, filete) + rec(1, y, (W - 2) * v, 38, color);
    const N = conNotas(W, H, fila(24, "Lo predice el puntaje del tema", R, C.muestra) + fila(92, "Lo predice el total de cuatro temas", T, C.estimacion) + txt(0, 154, "parte de lo que se sabe del tema", { t: 14 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = Math.abs(T - R) < 0.01 ? "Empatan. El puntaje por tema no agrega nada." : T > R ? "El total predice mejor. No conviene informar por tema." : `El puntaje del tema predice mejor.${T > R - 0.05 ? " Gana por poco." : R < 0.7 ? " Aun así, es poco para hablar de un alumno." : " Vale la pena informarlo."}`;
  };
  c.dibuja(pinta);
};

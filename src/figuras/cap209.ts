import { fijo, num } from "../comun/numeros";
import { C, casos, circ, dice, el, elige, flecha, lin, mando, quebrada, rec, svg, txt, type Figura, type P2 } from "./kit";
import { conNotas } from "./notas";

const BORDE = 'stroke="#fff" stroke-width="1.5"', CORTADA = 'stroke-dasharray="6 6"', serie = (n: number) => [...Array(n)].map((_, i) => i);
/** Una flecha que se detiene antes del círculo de llegada y sale fuera del de partida. */
const une = (p: P2, q: P2, color: string, r = 26) => { const L = Math.hypot(q[0] - p[0], q[1] - p[1]), u = [(q[0] - p[0]) / L, (q[1] - p[1]) / L]; return flecha([p[0] + u[0] * r, p[1] + u[1] * r], [q[0] - u[0] * r, q[1] - u[1] * r], color, 4); };
const signo = (x: number, d: number) => `${x > 0 ? "+" : ""}${num(x, d)}`;

/** Las tres piezas, con la variable del medio libre o fija. En un choque p² + q² no pasa de 1: por eso el tope de 0.7. */
export const caminoAbierto: Figura = (c) => {
  let pieza: "paso" | "causa" | "choque" = "causa", fija: "no" | "si" = "no";
  const s = svg(c.raiz, "Camino entre X e Y a través de Z"), nota = dice(c.raiz);
  elige(c.raiz, [["paso", "Paso"], ["causa", "Causa común"], ["choque", "Choque"]] as const, pieza, (v) => { pieza = v; pinta(); }, "Tipo de camino");
  elige(c.raiz, [["no", "Z libre"], ["si", "Z fija"]] as const, fija, (v) => { fija = v; pinta(); }, "Variable del medio");
  const g = el("div", "mandos", "", c.raiz), a = mando(g, { rotulo: "Flecha entre X y Z", min: 0, max: 0.7, paso: 0.1, valor: 0.6, formato: (v) => num(v, 1), alMover: () => pinta() }), b = mando(g, { rotulo: "Flecha entre Y y Z", min: 0, max: 0.7, paso: 0.1, valor: 0.6, formato: (v) => num(v, 1), alMover: () => pinta() });
  const pinta = () => {
    const p = a.valor(), q = b.valor(), choque = pieza === "choque", abierto = choque === (fija === "si"), r = !abierto ? 0 : choque ? (-p * q) / Math.sqrt((1 - p * p) * (1 - q * q)) : p * q;
    const W = s.ancho(), H = 262, m = W / 2, d = Math.min(150, W / 2 - 34), X: P2 = [m - d, 130], Y: P2 = [m + d, 130], Z: P2 = [m, 44], color = abierto ? C.estimacion : C.muestra, x = (v: number) => 12 + ((v + 1) / 2) * (W - 24);
    const nodo = (o: P2, t: string, f: boolean) => circ(o[0], o[1], 24, f ? C.muestra : C.poblacion, `stroke="${C.muestra}" stroke-width="2"`) + txt(o[0], o[1] + 6, t, { a: "middle", t: 18, w: 600, color: f ? C.poblacion : C.muestra });
    const N = conNotas(W, H, (pieza === "causa" ? une(Z, X, color) : une(X, Z, color)) + (choque ? une(Y, Z, color) : une(Z, Y, color)) + nodo(X, "X", false) + nodo(Y, "Y", false) + nodo(Z, "Z", fija === "si") + txt(m, 136, abierto ? "camino abierto" : "camino cerrado", { a: "middle", t: 15, w: 600 }) + rec(12, 180, W - 24, 26, C.poblacion) + lin([m, 174], [m, 212], C.muestra, 1, CORTADA) + rec(Math.min(m, x(r)), 184, Math.abs(x(r) - m), 18, C.estimacion) + ([[-1, "start"], [0, "middle"], [1, "end"]] as const).map(([v, al]) => txt(x(v), 230, v, { a: al, t: 14 })).join("") + txt(m, 255, "correlación entre X e Y", { a: "middle", t: 14 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = abierto ? `El camino está abierto y la correlación entre X e Y es ${fijo(r, 2)}${pieza === "paso" ? ": X actúa a través de Z" : ", sin que una cause la otra"}.` : choque ? "En Z chocan dos flechas: el camino está cerrado sin fijar nada." : "Al fijar Z el camino se cierra y no queda relación.";
  };
  c.dibuja(pinta);
};

/** La comparación simple contra la de cada zona. */
export const puertaTrasera: Figura = (c) => {
  const s = svg(c.raiz, "Empleo con programa y sin él, por zona y en total"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz), u = mando(g, { rotulo: "Urbanos que se capacitan", min: 10, max: 90, paso: 10, valor: 20, formato: (v) => `${v} %`, alMover: () => pinta() }), r = mando(g, { rotulo: "Rurales que se capacitan", min: 10, max: 90, paso: 10, valor: 70, formato: (v) => `${v} %`, alMover: () => pinta() });
  casos([u, r], [["El ejemplo", [20, 70]], ["Como un sorteo", [50, 50]], ["Más urbanos", [70, 20]]]);
  const pinta = () => {
    const pu = u.valor() / 100, pr = r.valor() / 100, W = s.ancho(), H = 290, x0 = 34, a = x0 + 46, b = W - 46, Y = (v: number) => 214 - ((v - 10) / 60) * 200, t = 0.6 * pu + 0.4 * pr, con = (0.6 * pu * 60 + 0.4 * pr * 30) / t, sin = (0.6 * (1 - pu) * 50 + 0.4 * (1 - pr) * 20) / (1 - t), R = (k: number) => 4 + 22 * Math.sqrt(k), dif = con - sin;
    const zona = (y0: number, y1: number, k0: number, k1: number) => lin([a, Y(y0)], [b, Y(y1)], C.claro, 3) + circ(a, Y(y0), R(k0), C.claro, BORDE) + circ(b, Y(y1), R(k1), C.claro, BORDE);
    const N = conNotas(W, H, rec(x0, 8, W - x0, 212, C.poblacion) + zona(50, 60, 0.6 * (1 - pu), 0.6 * pu) + zona(20, 30, 0.4 * (1 - pr), 0.4 * pr) + lin([a, Y(38)], [b, Y(48)], C.estimacion, 5) + lin([a, Y(sin)], [b, Y(con)], C.muestra, 4) + circ(a, Y(sin), 6, C.muestra, BORDE) + circ(b, Y(con), 6, C.muestra, BORDE) + [20, 30, 40, 50, 60].map((v) => txt(x0 - 6, Y(v) + 5, v, { a: "end", t: 14 })).join("") + txt(a, 240, "sin programa", { a: "middle", t: 14 }) + txt(b, 240, "con programa", { a: "middle", t: 14 }) + txt(0, 262, "a la izquierda, % con empleo; negro: simple", { t: 14 }) + txt(0, 284, "azul: ajustada; círculos: gente de cada zona", { t: 14 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = `La comparación simple da ${signo(Math.round(dif * 10) / 10, 1)} puntos. En cada zona, y en la ajustada, son +10.`;
  };
  c.dibuja(pinta);
};

/** El efecto en dos partes, contra la comparación simple. */
export const puertaDelantera: Figura = (c) => {
  const s = svg(c.raiz, "Efecto verdadero, calculado y comparación simple"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz), a = mando(g, { rotulo: "Asistencia que suman los mensajes", min: 0, max: 90, paso: 10, valor: 60, alMover: () => pinta() }), b = mando(g, { rotulo: "Vacunación que suma asistir", min: 0, max: 40, paso: 5, valor: 40, alMover: () => pinta() }), d = mando(g, { rotulo: "Efecto que no pasa por asistir", min: 0, max: 20, paso: 5, valor: 0, alMover: () => pinta() });
  casos([a, b, d], [["El ejemplo", [60, 40, 0]], ["Hay otro camino", [60, 40, 15]], ["No mueve la asistencia", [0, 40, 0]]]);
  const pinta = () => {
    const frente = (a.valor() * b.valor()) / 100, real = frente + d.valor(), W = s.ancho(), H = 232, x = (v: number) => (v / 80) * W, F = [["Comparación simple", real + 18, C.muestra], ["Puerta delantera", frente, C.estimacion], ["Efecto verdadero", real, C.real]] as const;
    const N = conNotas(W, H, F.map(([t, v, k], i) => { const y = 10 + i * 62; return txt(0, y + 12, t, { t: 15 }) + txt(W, y + 12, `${num(v, 1)} puntos`, { a: "end", t: 15, w: 600 }) + rec(0, y + 20, W, 24, C.poblacion) + rec(0, y + 20, x(v), 24, k); }).join("") + ([[0, "start"], [40, "middle"], [80, "end"]] as const).map(([v, al]) => txt(x(v), 208, v, { a: al, t: 14 })).join("") + txt(W / 2, 227, "puntos de vacunación", { a: "middle", t: 14 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = d.valor() ? `El cálculo no ve los ${d.valor()} puntos que llegan por otro camino.` : `El cálculo acierta: ${num(frente, 1)} puntos. La comparación simple suma 18 por las familias más atentas.`;
  };
  c.dibuja(pinta);
};

/** Dos líneas de error según el tamaño de las flechas. */
export const controlAntes: Figura = (c) => {
  const s = svg(c.raiz, "Error según el tamaño de las flechas"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz), f = mando(g, { rotulo: "Tamaño de cada flecha", min: 0.1, max: 0.7, paso: 0.05, valor: 0.5, formato: (v) => num(v, 2), alMover: () => pinta() });
  casos([f], [["Débiles", [0.3]], ["El ejemplo", [0.5]], ["Muy fuertes", [0.7]]]);
  const eme = (k: number) => k ** 4 / (1 - k ** 4);
  const pinta = () => {
    const k = f.valor(), W = s.ancho(), H = 284, x0 = 36, X = (v: number) => x0 + (v / 0.74) * (W - x0), Y = (v: number) => 190 - (v / 0.55) * 176, xs = serie(71).map((i) => i / 100);
    const N = conNotas(W, H, rec(x0, 8, W - x0, 184, C.poblacion) + quebrada(xs.map((v) => [X(v), Y(v * v)] as P2), C.muestra, 3) + quebrada(xs.map((v) => [X(v), Y(eme(v))] as P2), C.estimacion, 4) + lin([X(k), 8], [X(k), 192], C.muestra, 1, CORTADA) + circ(X(k), Y(k * k), 6, C.muestra, BORDE) + circ(X(k), Y(eme(k)), 7, C.estimacion, BORDE) + [0, 0.25, 0.5].map((v) => txt(x0 - 6, Math.max(18, Y(v) + 5), v, { a: "end", t: 14 })).join("") + [0.2, 0.4, 0.6].map((v) => txt(X(v), 212, v, { a: "middle", t: 14 })).join("") + txt(0, 234, "tamaño de las flechas; a la izquierda, el error", { t: 14 }) + txt(0, 256, "negro: dejar fuera una causa común", { t: 14 }) + txt(0, 278, "azul: controlar el choque previo", { t: 14 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = `Controlar el choque tuerce el resultado en ${fijo(eme(k), 2)}. Dejar fuera una causa común, en ${fijo(k * k, 2)}.`;
  };
  c.dibuja(pinta);
};

/** El sesgo crece con lo que la variable explica de la participación. */
export const controlInstrumento: Figura = (c) => {
  const s = svg(c.raiz, "Sesgo al controlar una variable que solo explica la participación"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz), a = mando(g, { rotulo: "Lo que explica de la participación", min: 0, max: 0.8, paso: 0.05, valor: 0.6, formato: (v) => num(v, 2), alMover: () => pinta() }), e = mando(g, { rotulo: "Sesgo que ya había", min: 0, max: 0.3, paso: 0.05, valor: 0.2, formato: (v) => num(v, 2), alMover: () => pinta() });
  casos([a, e], [["Explica poco", [0.2, 0.2]], ["El ejemplo", [0.6, 0.2]], ["Sin causa común oculta", [0.6, 0]]]);
  const pinta = () => {
    const A = a.valor(), S = e.valor(), v = S / (1 - A * A), W = s.ancho(), H = 262, x0 = 36, X = (t: number) => x0 + (t / 0.84) * (W - x0), Y = (t: number) => 190 - (t / 0.9) * 176;
    const N = conNotas(W, H, rec(x0, 8, W - x0, 184, C.poblacion) + lin([x0, Y(S)], [W, Y(S)], C.muestra, 2, CORTADA) + quebrada(serie(81).map((i) => [X(i / 100), Y(S / (1 - (i / 100) ** 2))] as P2), C.estimacion, 4) + lin([X(A), Y(S)], [X(A), Y(v)], C.muestra, 2) + circ(X(A), Y(v), 8, C.muestra, BORDE) + [0, 0.3, 0.6, 0.9].map((t) => txt(x0 - 6, Y(t) + 5, t, { a: "end", t: 14 })).join("") + [0, 0.2, 0.4, 0.6, 0.8].map((t) => txt(X(t), 212, t, { a: "middle", t: 14 })).join("") + txt(0, 234, "lo que explica; a la izquierda, el sesgo", { t: 14 }) + txt(0, 256, "cortada: sin controlar; azul: al controlar", { t: 14 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = S === 0 ? "Sin una causa común oculta no hay sesgo que agrandar." : `El sesgo pasa de ${fijo(S, 2)} a ${fijo(v, 2)} al controlar la variable.`;
  };
  c.dibuja(pinta);
};

/** El mismo efecto por zona, con la mezcla del piloto y la del país. */
export const trasladarEfecto: Figura = (c) => {
  const s = svg(c.raiz, "Efecto promedio según la parte rural de la población"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz), p = mando(g, { rotulo: "Parte rural en la población nueva", min: 0, max: 100, paso: 5, valor: 60, formato: (v) => `${v} %`, alMover: () => pinta() }), u = mando(g, { rotulo: "Efecto en zona urbana", min: 0, max: 12, paso: 1, valor: 4, alMover: () => pinta() }), r = mando(g, { rotulo: "Efecto en zona rural", min: 0, max: 12, paso: 1, valor: 10, alMover: () => pinta() });
  casos([p, u, r], [["El ejemplo", [60, 4, 10]], ["Todo rural", [100, 4, 10]], ["Mismo efecto", [60, 7, 7]]]);
  const pinta = () => {
    const P = p.valor(), U = u.valor(), R = r.valor(), en = (k: number) => U + ((R - U) * k) / 100, W = s.ancho(), H = 262, x0 = 30, X = (k: number) => x0 + 10 + (k / 100) * (W - x0 - 28), Y = (v: number) => 184 - (v / 12) * 166;
    const N = conNotas(W, H, rec(x0, 8, W - x0, 184, C.poblacion) + lin([X(0), Y(U)], [X(100), Y(R)], C.claro, 5) + lin([X(30), Y(en(30))], [X(30), 192], C.muestra, 1, CORTADA) + lin([X(P), Y(en(P))], [X(P), 192], C.estimacion, 1, CORTADA) + circ(X(30), Y(en(30)), 7, C.muestra, BORDE) + circ(X(P), Y(en(P)), 9, C.estimacion, BORDE) + [0, 4, 8, 12].map((v) => txt(x0 - 6, Y(v) + 5, v, { a: "end", t: 14 })).join("") + ([[0, "middle"], [50, "middle"], [100, "end"]] as const).map(([v, al]) => txt(al === "end" ? W : X(v), 212, `${v} %`, { a: al, t: 14 })).join("") + txt(0, 234, "parte rural; a la izquierda, el efecto", { t: 14 }) + txt(0, 256, "negro: piloto; azul: población nueva", { t: 14 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = `El piloto, con 30 % rural, da ${fijo(en(30), 1)}. En la población nueva se esperan ${fijo(en(P), 1)}.`;
  };
  c.dibuja(pinta);
};

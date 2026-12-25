import { azar, fijo, media, num } from "../comun/numeros";
import { C, casos, circ, dice, el, filete, lin, mando, quebrada, rec, svg, txt, type Figura, type P2 } from "./kit";
import { conNotas } from "./notas";

const BORDE = 'stroke="#fff" stroke-width="1.5"', CORTADA = 'stroke-dasharray="6 6"', serie = (n: number) => [...Array(n)].map((_, i) => i);

/** Cada dato que se conoce deja a más personas solas. */
export const riesgoBase: Figura = (c) => {
  const s = svg(c.raiz, "Sesenta personas de una base y cuáles son únicas"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz), v = mando(g, { rotulo: "Datos que se conocen", min: 1, max: 5, paso: 1, valor: 3, alMover: () => pinta() });
  casos([v], [["Sexo", [1]], ["Y edad en grupos", [2]], ["Y distrito", [3]], ["Y fecha de nacimiento", [5]]]);
  const a = azar(2061), clases = [2, 4, 5, 8, 365], P = serie(60).map(() => clases.map((k) => Math.floor(a() * k)));
  const pinta = () => {
    const V = v.valor(), clave = P.map((p) => p.slice(0, V).join("-")), cuenta = new Map<string, number>();
    clave.forEach((k) => cuenta.set(k, (cuenta.get(k) ?? 0) + 1));
    const orden = [...clave].sort((x, y) => cuenta.get(y)! - cuenta.get(x)! || (x < y ? -1 : 1)), K = cuenta.size, solas = clave.filter((k) => cuenta.get(k) === 1).length, W = s.ancho(), H = 252, an = W / 12;
    const N = conNotas(W, H, rec(0, 6, W, 190, C.poblacion) + orden.map((k, i) => circ((i % 12) * an + an / 2, 26 + Math.floor(i / 12) * 37, 10, cuenta.get(k) === 1 ? C.muestra : C.claro, filete)).join("") + txt(0, 219, "un círculo por persona", { t: 14 }) + txt(0, 243, "negro: nadie más tiene sus mismos datos", { t: 14 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = `Con ${V === 1 ? "un dato" : `${V} datos`} hay ${K} combinaciones y ${solas === 0 ? "nadie queda solo" : solas === 1 ? "una persona queda sola" : `${solas} personas quedan solas`}. El riesgo promedio es ${num((100 * K) / 60, 0)}\u00a0%.`;
  };
  c.dibuja(pinta);
};

/** A qué múltiplos puede ir un conteo. */
export const redondeoAzar: Figura = (c) => {
  const s = svg(c.raiz, "Valores que se pueden publicar para un conteo"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz), x = mando(g, { rotulo: "Conteo verdadero", min: 0, max: 30, paso: 1, valor: 10, alMover: () => pinta() }), b = mando(g, { rotulo: "Base del redondeo", min: 2, max: 10, paso: 1, valor: 3, alMover: () => pinta() });
  casos([x, b], [["El ejemplo", [10, 3]], ["Un solo caso", [1, 3]], ["Base 5", [11, 5]]]);
  const pinta = () => {
    const X0 = x.valor(), B = b.valor(), r = X0 % B, W = s.ancho(), H = 256, x0 = 46, X = (t: number) => x0 + 12 + (t / 40) * (W - x0 - 24), Y = (p: number) => 186 - p * 160, ancho = Math.max(12, (W / 40) * 1.4), sale: P2[] = r ? [[X0 - r, 1 - r / B], [X0 - r + B, r / B]] : [[X0, 1]];
    const N = conNotas(W, H, rec(x0, 8, W - x0, 178, C.poblacion) + sale.map(([t, p]) => rec(X(t) - ancho / 2, Y(p), ancho, 186 - Y(p), C.estimacion)).join("") + lin([X(X0), 14], [X(X0), 186], "#fff", 7) + lin([X(X0), 14], [X(X0), 186], C.real, 3) + [0, 0.5, 1].map((p) => txt(x0 - 6, Y(p) + 5, `${100 * p} %`, { a: "end", t: 14 })).join("") + [0, 10, 20, 30, 40].map((t) => txt(X(t), 206, t, { a: "middle", t: 14 })).join("") + txt(0, 229, "casos; rojo: el conteo verdadero", { t: 14 }) + txt(0, 250, "azul: lo que se puede publicar", { t: 14 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = r ? `Se publica ${sale[0][0]} con probabilidad de ${num(100 * sale[0][1], 0)}\u00a0% y ${sale[1][0]} con ${num(100 * sale[1][1], 0)}\u00a0%. El promedio es ${X0} y la desviación, ${fijo(Math.sqrt(r * (B - r)), 1)}.` : `${X0} ya es múltiplo de ${B}, así que se publica igual.`;
  };
  c.dibuja(pinta);
};

/** El mismo resultado, con la persona y sin ella. */
export const privacidadDiferencial: Figura = (c) => {
  const s = svg(c.raiz, "Resultados posibles con la persona y sin ella"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz), e = mando(g, { rotulo: "Pérdida aceptada", letra: "ε", min: 0.1, max: 3, paso: 0.1, valor: 0.5, formato: (t) => num(t, 1), alMover: () => pinta() });
  casos([e], [["Mucha protección", [0.2]], ["El ejemplo", [0.5]], ["Poca protección", [3]]]);
  const pinta = () => {
    const E = e.valor(), W = s.ancho(), H = 238, X = (t: number) => 8 + ((t - 115) / 30) * (W - 16), Y = (h: number) => 184 - (h / (E / 2)) * 160, ys = serie(301).map((i) => 115 + i / 10), carpa = (m: number) => ys.map((t) => [X(t), Y((E / 2) * Math.exp(-E * Math.abs(t - m)))] as P2);
    const N = conNotas(W, H, rec(0, 8, W, 176, C.poblacion) + quebrada(carpa(129), C.muestra, 3, CORTADA) + quebrada(carpa(130), C.estimacion, 4) + [115, 120, 125, 130, 135, 140, 145].map((t) => txt(X(t), 204, t, { a: t === 115 ? "start" : t === 145 ? "end" : "middle", t: 14 })).join("") + txt(0, 231, "azul: con la persona; cortada: sin ella", { t: 14 }), {});
    s.pon(W, N.H, N.s);
    const q = Math.exp(E), sd = Math.SQRT2 / E;
    nota.textContent = `Ningún resultado es más de ${num(q, q < 10 ? 2 : 0)} veces más probable con la persona. El error tiene una desviación de ${num(sd, 1)}.`;
  };
  c.dibuja(pinta);
};

/** Cambiar cada valor por el promedio de sus vecinos. */
export const mezclarValores: Figura = (c) => {
  const s = svg(c.raiz, "Ingresos originales y entregados"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz), k = mando(g, { rotulo: "Personas por grupo", min: 1, max: 9, paso: 1, valor: 3, alMover: () => pinta() });
  casos([k], [["Sin cambios", [1]], ["Grupos de 3", [3]], ["Todos juntos", [9]]]);
  const I = [900, 1000, 1100, 2000, 2100, 2500, 4000, 5000, 12000], desv = (x: number[]) => Math.sqrt(media(x.map((t) => (t - media(x)) ** 2)));
  const pinta = () => {
    const G = k.valor(), n = Math.floor(9 / G), cual = I.map((_, i) => Math.min(Math.floor(i / G), n - 1)), y = I.map((_, i) => media(I.filter((_, j) => cual[j] === cual[i]))), W = s.ancho(), H = 262, x0 = 58, an = (W - x0) / 9, Y = (t: number) => 200 - t * 0.0145;
    const N = conNotas(W, H, rec(x0, 8, W - x0, 192, C.poblacion) + I.map((t, i) => rec(x0 + i * an + 3, Y(y[i]), an - 6, 200 - Y(y[i]), C.claro) + lin([x0 + i * an + 3, Y(y[i])], [x0 + (i + 1) * an - 3, Y(y[i])], C.estimacion, 4) + circ(x0 + (i + 0.5) * an, Y(t), 7, C.muestra, BORDE)).join("") + [0, 4000, 8000, 12000].map((t) => txt(x0 - 6, Y(t) + 5, num(t), { a: "end", t: 14 })).join("") + txt(x0, 223, "nueve personas, de menor a mayor ingreso", { t: 14 }) + txt(0, 252, "negro: ingreso real; azul: el que se entrega", { t: 14 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = `El promedio sigue en 3400. La desviación ${G === 1 ? "es de 3311, la original" : `queda en ${num(desv(y), 0)}, ${num(100 * (1 - desv(y) / desv(I)), 0)}\u00a0% menos`}.`;
  };
  c.dibuja(pinta);
};

/** Qué tan bien adivina la segunda empresa. */
export const totalDominado: Figura = (c) => {
  const s = svg(c.raiz, "Ventas de un sector según empresa"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz), a = mando(g, { rotulo: "Ventas de la primera", min: 40, max: 95, paso: 5, valor: 70, formato: (t) => `${t} %`, alMover: () => pinta() }), b = mando(g, { rotulo: "Del resto, la segunda", min: 10, max: 100, paso: 5, valor: 85, formato: (t) => `${t} %`, alMover: () => pinta() });
  casos([a, b], [["Cemento", [70, 85]], ["Muebles", [60, 60]], ["Solo dos empresas", [50, 100]]]);
  const pinta = () => {
    const A = a.valor(), B = ((100 - A) * b.valor()) / 100, R = 100 - A - B, err = (100 * R) / A, W = s.ancho(), H = 210, X = (t: number) => (t / 100) * W, barra = (y: number, p: [number, string][]) => { let x = 0; return p.map(([v, col]) => { const o = rec(X(x), y, X(v), 46, col, 'stroke="#fff" stroke-width="2"'); x += v; return o; }).join(""); };
    const N = conNotas(W, H, txt(0, 18, "Lo que vende cada una", { t: 14, w: 600 }) + barra(26, [[A, C.muestra], [B, C.claro], [R, C.poblacion]]) + txt(0, 100, "Lo que calcula la segunda", { t: 14, w: 600 }) + rec(0, 108, W, 46, C.poblacion) + rec(0, 108, X(A + R), 46, C.estimacion) + lin([X(A), 20], [X(A), 160], C.muestra, 2, CORTADA) + txt(0, 179, "negro: primera; celeste: segunda", { t: 14 }) + txt(0, 202, "blanco, arriba: todas las demás", { t: 14 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = `La segunda calcula ${num(A + R, 1)} y la verdad es ${A}. ${R < 0.05 ? "Acierta justo." : `Se equivoca en ${num(err, 0)}\u00a0%.`} Con un límite de 20\u00a0%, el total ${err < 20 ? "no se publica" : "se publica"}.`;
  };
  c.dibuja(pinta);
};

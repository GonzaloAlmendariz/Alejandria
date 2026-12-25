import { azar, fijo, num, suma } from "../comun/numeros";
import { C, casos, circ, dice, el, filete, lin, mando, pol, quebrada, rec, svg, txt, type Figura, type P2 } from "./kit";
import { conNotas } from "./notas";

const BORDE = 'stroke="#fff" stroke-width="1.5"', CORTADA = 'stroke-dasharray="6 6"', serie = (n: number) => [...Array(n)].map((_, i) => i), signo = (t: string) => t.replace("-", "−");

/** Lo que un año hereda del anterior. */
export const arrastre: Figura = (c) => {
  const s = svg(c.raiz, "Ventas de ocho trimestres y promedio de cada año"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz), a = mando(g, { rotulo: "Cambio por trimestre, año 1", min: -4, max: 4, paso: 0.5, valor: 2, formato: (v) => signo(num(v, 1)), alMover: () => pinta() }), b = mando(g, { rotulo: "Cambio por trimestre, año 2", min: -4, max: 4, paso: 0.5, valor: 0, formato: (v) => signo(num(v, 1)), alMover: () => pinta() });
  casos([a, b], [["Subió y se detuvo", [2, 0]], ["Cayó y se recupera", [-4, 1.5]], ["Sigue igual", [2, 2]]]);
  const pinta = () => {
    const u = serie(4).map((i) => 100 + i * a.valor()), v = serie(4).map((i) => u[3] + (i + 1) * b.valor()), x = [...u, ...v], m = [suma(u) / 4, suma(v) / 4], W = s.ancho(), H = 250, x0 = 38, an = (W - x0) / 8, X = (i: number) => x0 + (i + 0.5) * an, Y = (t: number) => 104 - (t - 100) * 2.8;
    const N = conNotas(W, H, rec(x0, 6, W - x0, 192, C.poblacion) + rec(x0, 6, 4 * an, 192, C.claro) + quebrada(x.map((t, i) => [X(i), Y(t)] as P2), C.muestra, 3) + x.map((t, i) => circ(X(i), Y(t), 6, C.muestra, BORDE)).join("") + lin([x0 + 6, Y(m[0])], [x0 + 4 * an - 6, Y(m[0])], C.estimacion, 5) + lin([x0 + 4 * an + 6, Y(m[1])], [W - 6, Y(m[1])], C.estimacion, 5) + [80, 100, 120].map((t) => txt(x0 - 6, Y(t) + 5, t, { a: "end", t: 14 })).join("") + txt(x0 + 2 * an, 217, "año 1", { a: "middle", t: 14, w: 600 }) + txt(x0 + 6 * an, 217, "año 2", { a: "middle", t: 14, w: 600 }) + txt(0, 243, "en azul, el promedio de cada año", { t: 14 }), {});
    s.pon(W, N.H, N.s);
    const crec = 100 * (m[1] / m[0] - 1), hereda = 100 * (u[3] / m[0] - 1);
    const p = (t: number) => signo(num(Math.abs(t) < 0.05 ? 0 : t, 1));
    nota.textContent = `El año 2 ${crec < 0 ? "cae" : "crece"} ${num(Math.abs(crec), 1)}\u00a0%. Heredó ${p(hereda)}\u00a0% del año 1 y ${Math.abs(crec - hereda) < 0.05 ? "no puso nada" : `puso ${p(crec - hereda)} puntos`}.`;
  };
  c.dibuja(pinta);
};

/** Mejorar dentro de un sector o moverse a otro. */
export const productividadSectores: Figura = (c) => {
  const s = svg(c.raiz, "Empleo y productividad de dos sectores, antes y después"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz), d = mando(g, { rotulo: "Mejora de la agricultura", min: -4, max: 15, paso: 1, valor: 2, formato: (v) => signo(num(v)), alMover: () => pinta() }), e = mando(g, { rotulo: "Empleo que se mueve", min: 0, max: 40, paso: 5, valor: 10, formato: (v) => `${v} %`, alMover: () => pinta() });
  casos([d, e], [["El ejemplo", [2, 10]], ["Solo se mueven", [0, 20]], ["Solo mejoran", [10, 0]]]);
  const pinta = () => {
    const D = d.valor(), E = e.valor() / 100, p1 = 10 + D, tot = (0.5 - E) * p1 + (0.5 + E) * 30, W = s.ancho(), H = 300, h = 96, alto = (v: number) => (v / 32) * h;
    const fila = (y: number, t: string, a: number, p: number, m: number) => txt(0, y - 8, `${t}: promedio ${num(m, 1)}`, { t: 14, w: 600 }) + rec(0, y, W, h, C.poblacion) + rec(0, y + h - alto(p), W * a, alto(p), C.muestra, 'stroke="#fff" stroke-width="2"') + rec(W * a, y + h - alto(30), W * (1 - a), alto(30), C.claro, 'stroke="#fff" stroke-width="2"') + lin([0, y + h - alto(m)], [W, y + h - alto(m)], C.estimacion, 4);
    const N = conNotas(W, H, fila(26, "Antes", 0.5, 10, 20) + fila(154, "Después", 0.5 - E, p1, tot) + txt(0, 272, "negro: agricultura; celeste: servicios", { t: 14 }) + txt(0, 295, "ancho: empleo; alto: producción por persona", { t: 14 }), {});
    s.pon(W, N.H, N.s);
    const p = (t: number) => signo(num(t, 1));
    nota.textContent = `El promedio cambia ${p(tot - 20)}: ${p(0.5 * D)} por mejorar, ${p(20 * E)} por moverse${E * D ? ` y ${p(-E * D)} por las dos cosas a la vez` : ""}.`;
  };
  c.dibuja(pinta);
};

/** Las vueltas de una compra. */
export const insumoProducto: Figura = (c) => {
  const s = svg(c.raiz, "Ventas y valor agregado de cada vuelta de compras"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz), a = mando(g, { rotulo: "Compras a otras empresas", min: 0, max: 80, paso: 5, valor: 60, formato: (v) => `${v} %`, alMover: () => pinta() }), i = mando(g, { rotulo: "De eso, importado", min: 0, max: 100, paso: 10, valor: 0, formato: (v) => `${v} %`, alMover: () => pinta() });
  casos([a, i], [["Sin importar", [60, 0]], ["Importa el 30 %", [60, 30]], ["Región pequeña", [60, 80]]]);
  const pinta = () => {
    const A = a.valor() / 100, q = A * (1 - i.valor() / 100), W = s.ancho(), H = 262, x0 = 40, an = (W - x0) / 8, Y = (v: number) => 196 - v * 1.8;
    const N = conNotas(W, H, rec(x0, 8, W - x0, 188, C.poblacion) + serie(8).map((k) => { const v = 100 * q ** k, va = v * (1 - A); return v < 0.3 ? "" : rec(x0 + k * an + 4, Y(v), an - 8, 196 - Y(v), C.claro, filete) + rec(x0 + k * an + 4, Y(va), an - 8, 196 - Y(va), C.estimacion); }).join("") + [0, 50, 100].map((v) => txt(x0 - 6, Y(v) + 5, v, { a: "end", t: 14 })).join("") + serie(8).map((k) => txt(x0 + (k + 0.5) * an, 215, k, { a: "middle", t: 14 })).join("") + txt(0, 236, "vuelta 0: los 100 soles que se gastan", { t: 14 }) + txt(0, 258, "celeste: ventas; azul: valor agregado", { t: 14 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = `Las ventas suman ${num(100 / (1 - q), 0)} soles, ${num(1 / (1 - q), 2)} por cada sol. El valor agregado aquí suma ${num((100 * (1 - A)) / (1 - q), 0)}.${i.valor() ? " El resto se va en importaciones." : " Es lo que se gastó."}`;
  };
  c.dibuja(pinta);
};

/** Lo que queda de un impulso, mes a mes. */
export const rezagos: Figura = (c) => {
  const s = svg(c.raiz, "Efecto de cada mes y efecto acumulado"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz), f = mando(g, { rotulo: "Lo que se conserva", letra: "φ", min: 0, max: 0.9, paso: 0.05, valor: 0.6, formato: (v) => num(v, 2), alMover: () => pinta() }), m = mando(g, { rotulo: "Mes en que se mide", min: 1, max: 12, paso: 1, valor: 1, alMover: () => pinta() });
  casos([f, m], [["Se mide de inmediato", [0.6, 1]], ["A los cinco meses", [0.6, 5]], ["Mucha memoria", [0.9, 5]]]);
  const pinta = () => {
    const F = f.valor(), M = m.valor(), W = s.ancho(), H = 252, x0 = 52, an = (W - x0) / 12, Y = (v: number) => 194 - v * 178, ac = (k: number) => 1 - F ** k, X = (k: number) => x0 + (k - 0.5) * an, ks = serie(12).map((k) => k + 1);
    const N = conNotas(W, H, rec(x0, 8, W - x0, 186, C.poblacion) + ks.map((k) => { const v = (1 - F) * F ** (k - 1); return rec(X(k) - an / 2 + 3, Y(v), an - 6, 194 - Y(v), k <= M ? C.muestra : C.claro); }).join("") + quebrada(ks.map((k) => [X(k), Y(ac(k))] as P2), C.estimacion, 4) + circ(X(M), Y(ac(M)), 9, C.estimacion, BORDE) + [0, 0.5, 1].map((v) => txt(x0 - 6, Y(v) + 5, `${100 * v} %`, { a: "end", t: 14 })).join("") + [1, 3, 6, 9, 12].map((k) => txt(X(k), 213, k, { a: "middle", t: 14 })).join("") + txt(0, 243, "barras: cada mes; azul: lo acumulado", { t: 14 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = `${M === 1 ? "El primer mes muestra" : `En ${M} meses se ve`} el ${num(100 * ac(M), 0)}\u00a0% del efecto. El total es ${num(1 / (1 - F), 1)} ${F === 0 ? "vez" : "veces"} el inmediato.`;
  };
  c.dibuja(pinta);
};

/** Varios paseos al azar y hasta dónde llegan. */
export const paseoAzar: Figura = (c) => {
  const s = svg(c.raiz, "Ocho series que cambian al azar cada día"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz), f = mando(g, { rotulo: "Lo que recuerda", min: 0, max: 1, paso: 0.05, valor: 1, formato: (v) => num(v, 2), alMover: () => pinta() }), n = mando(g, { rotulo: "Sorteo", min: 1, max: 20, paso: 1, valor: 3, alMover: () => pinta() });
  casos([f], [["Paseo al azar", [1]], ["Vuelve despacio", [0.9]], ["Sin memoria", [0]]]);
  const pinta = () => {
    const F = f.valor(), a = azar(400 + n.valor()), W = s.ancho(), H = 248, x0 = 34, D = 100, X = (t: number) => x0 + ((W - x0) * t) / D, Y = (v: number) => 104 - Math.max(-28, Math.min(28, v)) * 3.4, de = (t: number) => Math.sqrt(F === 1 ? t : (1 - F ** (2 * t)) / (1 - F * F));
    const caminos = serie(8).map(() => { let y = 0; const p: P2[] = [[X(0), Y(0)]]; let fin = 0; for (let t = 1; t <= D; t++) { y = F * y + Math.sqrt(-2 * Math.log(1 - a())) * Math.cos(2 * Math.PI * a()); p.push([X(t), Y(y)]); fin = y; } return { p, fin }; });
    const ts = serie(D + 1), N = conNotas(W, H, rec(x0, 8, W - x0, 192, C.poblacion) + pol([...ts.map((t) => [X(t), Y(1.96 * de(t))] as P2), ...ts.slice().reverse().map((t) => [X(t), Y(-1.96 * de(t))] as P2)], C.claro) + lin([x0, Y(0)], [W, Y(0)], C.muestra, 1.2, CORTADA) + caminos.map(({ p }) => quebrada(p, C.muestra, 1.4)).join("") + [-20, 0, 20].map((v) => txt(x0 - 6, Y(v) + 5, signo(num(v)), { a: "end", t: 14 })).join("") + [0, 25, 50, 75, 100].map((t) => txt(X(t), 219, t, { a: t === 100 ? "end" : t ? "middle" : "start", t: 14 })).join("") + txt(0, 244, "días; en celeste, donde está el 95 %", { t: 14 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = `${F === 1 ? "Nada se olvida y las series se alejan." : F === 0 ? "Cada día empieza de nuevo." : "Cada golpe se va olvidando y todas vuelven."} La desviación es ${fijo(de(25), 1)} en el día 25 y ${fijo(de(100), 1)} en el 100.`;
  };
  c.dibuja(pinta);
};

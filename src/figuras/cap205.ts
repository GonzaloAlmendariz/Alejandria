import { num, suma } from "../comun/numeros";
import { C, casos, circ, dice, el, filete, lin, mando, pol, quebrada, rec, svg, txt, type Figura, type P2 } from "./kit";
import { conNotas } from "./notas";

const BORDE = 'stroke="#fff" stroke-width="1.5"', CORTADA = 'stroke-dasharray="6 6"';

/** Lo posible es un polígono y el mejor plan, una esquina. */
export const repartoLineal: Figura = (c) => {
  const s = svg(c.raiz, "Planes posibles con talleres y visitas"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz), a = mando(g, { rotulo: "Personas por taller", min: 5, max: 60, paso: 5, valor: 30, alMover: () => pinta() }), b = mando(g, { rotulo: "Personas por visita", min: 5, max: 60, paso: 5, valor: 20, alMover: () => pinta() });
  casos([a, b], [["El ejemplo", [30, 20]], ["Taller que convoca más", [50, 20]], ["Visita que rinde más", [20, 50]]]);
  const E: P2[] = [[0, 0], [45, 0], [45, 10], [30, 40], [0, 55]];
  const pinta = () => {
    const A = a.valor(), B = b.valor(), T = E.map(([t, v]) => A * t + B * v), M = Math.max(...T), mejores = E.filter((_, i) => T[i] === M), W = s.ancho(), H = 268, x0 = 34, X = (t: number) => x0 + 8 + (t / 60) * (W - x0 - 16), Y = (v: number) => 208 - v * 3.2;
    const corta = ([[M / A, 0], [0, M / B], [60, (M - 60 * A) / B], [(M - 60 * B) / A, 60]] as P2[]).filter(([t, v]) => t >= 0 && t <= 60 && v >= 0 && v <= 60);
    const N = conNotas(W, H, rec(x0, 8, W - x0, 208, C.poblacion) + pol(E.map(([t, v]) => [X(t), Y(v)] as P2), C.claro, filete) + (corta.length > 1 ? lin([X(corta[0][0]), Y(corta[0][1])], [X(corta[1][0]), Y(corta[1][1])], C.estimacion, 2.5, CORTADA) : "") + E.map(([t, v]) => circ(X(t), Y(v), 6, C.muestra, BORDE)).join("") + mejores.map(([t, v]) => circ(X(t), Y(v), 11, C.estimacion, BORDE)).join("") + [0, 20, 40, 60].map((v) => txt(x0 - 6, Y(v) + 5, v, { a: "end", t: 14 })).join("") + [0, 15, 30, 45, 60].map((t) => txt(X(t), 235, t, { a: t === 60 ? "end" : "middle", t: 14 })).join("") + txt(0, 260, "a lo ancho, talleres; a lo alto, visitas", { t: 14 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = mejores.length > 1 ? `Dos esquinas empatan con ${num(M)} personas. Todos los planes del lado que las une también empatan.` : `El mejor plan hace ${mejores[0][0]} talleres y ${mejores[0][1]} visitas, y llega a ${num(M)} personas.`;
  };
  c.dibuja(pinta);
};

/** Cuánto vale una hora más según cuántas hay. */
export const precioSombra: Figura = (c) => {
  const s = svg(c.raiz, "Personas alcanzadas según las horas de capacitador"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz), h = mando(g, { rotulo: "Horas de capacitador", min: 10, max: 160, paso: 5, valor: 100, alMover: () => pinta() });
  casos([h], [["Muy pocas", [30]], ["El ejemplo", [100]], ["Demasiadas", [150]]]);
  const total = (x: number) => (x <= 55 ? 20 * x : x <= 122.5 ? 1100 + (40 / 3) * (x - 55) : 2000);
  const pinta = () => {
    const v = h.valor(), W = s.ancho(), H = 250, x0 = 46, X = (x: number) => x0 + (x / 160) * (W - x0 - 10), Y = (t: number) => 196 - t * 0.082, p = v < 55 ? 20 : v < 122.5 ? 40 / 3 : 0;
    const N = conNotas(W, H, rec(x0, 8, W - x0, 190, C.poblacion) + rec(X(55), 8, X(122.5) - X(55), 190, C.claro) + quebrada([0, 55, 122.5, 160].map((x) => [X(x), Y(total(x))] as P2), C.muestra, 4) + lin([X(v), Y(0)], [X(v), Y(total(v))], C.estimacion, 2.5, CORTADA) + circ(X(v), Y(total(v)), 9, C.estimacion, BORDE) + [0, 1000, 2000].map((t) => txt(x0 - 6, Y(t) + 5, t, { a: "end", t: 14 })).join("") + [0, 40, 80, 120, 160].map((x) => txt(X(x), 217, x, { a: x === 160 ? "end" : "middle", t: 14 })).join("") + txt(0, 243, "horas; en celeste, donde sirve el precio 13.3", { t: 14 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = `Con ${v} horas se llega a ${num(total(v), 0)} personas. Una hora más ${p ? `agrega ${num(p, 1)}` : "no agrega ninguna, porque ya sobran"}.`;
  };
  c.dibuja(pinta);
};

/** De un orden cualquiera al de menor espera, cambiando vecinos. */
export const ordenAtencion: Figura = (c) => {
  const s = svg(c.raiz, "Espera y atención de cuatro trámites"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz), k = mando(g, { rotulo: "Cambios entre vecinos", min: 0, max: 4, paso: 1, valor: 0, alMover: () => pinta() }), l = mando(g, { rotulo: "Trámite más largo", min: 20, max: 60, paso: 5, valor: 30, formato: (v) => `${v} min`, alMover: () => pinta() });
  casos([k], [["Como llegaron", [0]], ["El corto adelante", [1]], ["De menor a mayor", [4]]]);
  const pinta = () => {
    const L = l.valor(), O = [[L, 5, 15, 10], [5, L, 15, 10], [5, 15, L, 10], [5, 15, 10, L], [5, 10, 15, L]], p = O[k.valor()], fin = p.map((_, i) => suma(p.slice(0, i + 1))), W = s.ancho(), H = 268, X = (m: number) => (m / 116) * W, alto = 34;
    const N = conNotas(W, H, rec(0, 4, W, 208, C.poblacion) + p.map((d, i) => { const y = 14 + i * 49, x = X(fin[i] - d), ancho = X(d); return rec(0, y, x, alto, C.claro) + rec(x, y, ancho, alto, C.muestra) + txt(x + ancho + 8, y + 23, `${d} min`, { t: 14 }); }).join("") + [0, 30, 60, 90].map((m) => txt(X(m), 231, m, { a: m ? "middle" : "start", t: 14 })).join("") + txt(0, 258, "minutos; celeste: espera; negro: atención", { t: 14 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = `En promedio se termina en ${num(suma(fin) / 4, 1)} minutos. El último sale siempre a los ${fin[3]}.`;
  };
  c.dibuja(pinta);
};

/** Un centro en una carretera con cinco pueblos. */
export const cubrirZonas: Figura = (c) => {
  const s = svg(c.raiz, "Cinco pueblos sobre una carretera y un centro"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz), a = mando(g, { rotulo: "Lugar del centro", min: 0, max: 80, paso: 5, valor: 20, formato: (v) => `minuto ${v}`, alMover: () => pinta() }), r = mando(g, { rotulo: "Tiempo aceptable", min: 10, max: 60, paso: 5, valor: 30, formato: (v) => `${v} min`, alMover: () => pinta() });
  casos([a, r], [["Más gente cerca", [20, 30]], ["Viaje más corto", [45, 30]], ["En el pueblo A", [0, 30]]]);
  const P: [string, number, number][] = [["A", 0, 10], ["B", 20, 4], ["C", 45, 6], ["D", 60, 3], ["E", 80, 8]];
  const pinta = () => {
    const m = a.valor(), R = r.valor(), W = s.ancho(), H = 232, X = (t: number) => 34 + (t / 80) * (W - 68), y = 104, cerca = (t: number) => Math.abs(t - m) <= R, tope = (x: number) => Math.max(0, Math.min(W, x));
    const N = conNotas(W, H, rec(0, 8, W, 168, C.poblacion) + rec(tope(X(m - R)), 8, tope(X(m + R)) - tope(X(m - R)), 168, C.claro) + lin([X(0), y], [X(80), y], C.muestra, 3) + P.map(([, t, n]) => circ(X(t), y, 7 * Math.sqrt(n), cerca(t) ? C.muestra : C.poblacion, filete)).join("") + pol([[X(m) - 10, 14], [X(m) + 10, 14], [X(m), 34]], C.estimacion) + lin([X(m), 34], [X(m), y - 26], C.estimacion, 2.5) + P.map(([l, t, n]) => txt(X(t), 158, `${l}: ${n}`, { a: "middle", t: 14, w: 600 })).join("") + txt(0, 200, "miles de habitantes por pueblo", { t: 14 }) + txt(0, 223, "negro: queda dentro del tiempo", { t: 14 }), {});
    s.pon(W, N.H, N.s);
    const cub = suma(P.map(([, t, n]) => (cerca(t) ? n : 0))), prom = suma(P.map(([, t, n]) => n * Math.abs(t - m))) / 31, peor = Math.max(...P.map(([, t]) => Math.abs(t - m)));
    nota.textContent = `Quedan cerca ${cub} de 31 mil personas. El viaje promedio es de ${num(prom, 1)} minutos y el más largo, de ${peor}.`;
  };
  c.dibuja(pinta);
};

/** Los planes que otro no supera. */
export const variosObjetivos: Figura = (c) => {
  const s = svg(c.raiz, "Seis planes según las personas urbanas y rurales que alcanzan"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz), w = mando(g, { rotulo: "Peso de una persona rural", min: 0, max: 8, paso: 0.25, valor: 1.5, formato: (v) => num(v, 2), alMover: () => pinta() }), m = mando(g, { rotulo: "Mínimo de rurales", min: 0, max: 500, paso: 50, valor: 0, alMover: () => pinta() });
  casos([w, m], [["Pesan casi igual", [1.5, 0]], ["Solo el total urbano", [0, 0]], ["Al menos 300 rurales", [0, 300]]]);
  const P: [string, number, number][] = [["A", 900, 100], ["B", 850, 250], ["C", 700, 300], ["D", 650, 450], ["E", 400, 500], ["F", 380, 420]];
  const pinta = () => {
    const V = w.valor(), M = m.valor(), vale = P.map(([, u, r]) => (r >= M ? u + V * r : -1)), top = Math.max(...vale), gana = P.filter((_, i) => Math.abs(vale[i] - top) < 1e-9), W = s.ancho(), H = 262, x0 = 40, X = (r: number) => x0 + (r / 560) * (W - x0), Y = (u: number) => 202 - u * 0.19;
    const N = conNotas(W, H, rec(x0, 8, W - x0, 194, C.poblacion) + (M ? rec(X(M), 8, W - X(M), 194, C.claro) : "") + quebrada(P.slice(0, 5).map(([, u, r]) => [X(r), Y(u)] as P2), C.muestra, 1.5, CORTADA) + P.map(([l, u, r]) => { const g1 = gana.some(([q]) => q === l), fuera = l === "F"; return circ(X(r), Y(u), g1 ? 14 : 11, g1 ? C.estimacion : fuera ? C.poblacion : C.muestra, fuera ? filete : BORDE) + txt(X(r), Y(u) + 5, l, { a: "middle", t: 14, w: 700, color: fuera && !g1 ? C.muestra : "#fff" }); }).join("") + [0, 500, 1000].map((u) => txt(x0 - 6, Y(u) + 5, u, { a: "end", t: 14 })).join("") + [0, 200, 400].map((r) => txt(X(r), 221, r, { a: "middle", t: 14 })).join("") + txt(0, 247, "a lo ancho, rurales; a lo alto, urbanas", { t: 14 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = gana.length > 1 ? `Empatan ${gana.map(([l]) => l).join(" y ")}.` : `Gana ${gana[0][0]}: ${gana[0][1]} urbanas y ${gana[0][2]} rurales. ${gana[0][0] === "C" ? "Solo gana cuando se pide un mínimo." : "F nunca gana, porque D lo supera en todo."}`;
  };
  c.dibuja(pinta);
};

/** Lo que cuesta repartir parejo. */
export const repartoJusto: Figura = (c) => {
  const s = svg(c.raiz, "Personas alcanzadas en la ciudad y en el campo"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz), h = mando(g, { rotulo: "Horas en la ciudad, de 100", min: 0, max: 100, paso: 1, valor: 50, alMover: () => pinta() }), f = mando(g, { rotulo: "Personas por hora en el campo", min: 1, max: 6, paso: 0.5, valor: 3, formato: (v) => num(v, 1), alMover: () => pinta() });
  casos([h, f], [["Mayor total", [100, 3]], ["Mismas horas", [50, 3]], ["Mismo alcance", [33, 3]]]);
  const pinta = () => {
    const x = h.valor(), F = f.valor(), a = 6 * x, b = F * (100 - x), W = s.ancho(), H = 232, izq = 66, X = (v: number) => izq + (v / 600) * (W - izq), fila = (y: number, t: string, v: number, col: string) => txt(0, y + 26, t, { t: 14, w: 600 }) + rec(izq, y, W - izq, 40, C.poblacion) + rec(izq, y, X(v) - izq, 40, col);
    const N = conNotas(W, H, fila(8, "Ciudad", a, C.muestra) + fila(62, "Campo", b, C.muestra) + fila(116, "Total", a + b, C.estimacion) + [0, 200, 400, 600].map((v) => txt(X(v), 178, v, { a: v === 600 ? "end" : "middle", t: 14 })).join("") + txt(0, 208, "personas; en la ciudad, 6 por hora", { t: 14 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = `La ciudad recibe ${num(a, 0)} y el campo, ${num(b, 0)}. ${a + b > 599.5 ? "Es el mayor total posible." : `Se llega a ${num(a + b, 0)} personas, ${num(100 * (1 - (a + b) / 600), 0)}\u00a0% menos que el máximo.`}`;
  };
  c.dibuja(pinta);
};

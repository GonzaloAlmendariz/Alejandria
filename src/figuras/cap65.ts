import { azar, num, suma } from "../comun/numeros";
import { C, casos, circ, dice, el, filete, lin, mando, quebrada, rec, svg, txt, type Figura, type P2 } from "./kit";
import { conNotas } from "./notas";

const CORTADA = 'stroke-dasharray="7 6"', BORDE = 'stroke="#fff" stroke-width="1.5"', NEGRO = "#15171b";
const menos = (v: number, d = 0) => (Math.round(v * 10 ** d) < 0 ? `−${num(-v, d)}` : num(Math.abs(v), d));
const momios = (p: number) => p / (1 - p), prob = (o: number) => o / (1 + o);
/** Barra con su rótulo arriba y su número al lado, que entra en la barra si no cabe afuera. */
const barra = (y: number, t: string, v: number, max: number, W: number, color: string, dato: string) => {
  const w = Math.max(3, (v / max) * W), dentro = w > W - 80;
  return txt(0, y, t, { t: 14 }) + rec(0, y + 7, w, 28, color, color === C.poblacion ? filete : "") + txt(dentro ? w - 8 : w + 8, y + 27, dato, { a: dentro ? "end" : "start", t: 16, w: 600, ...(dentro ? { color: color === C.poblacion ? NEGRO : "#fff" } : {}) });
};

/** El mismo coeficiente sobre tres personas con distinto punto de partida. */
export const efectoPromedio: Figura = (c) => {
  const s = svg(c.raiz, "Probabilidad de tres personas sin visita y con visita"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const mb = mando(g, { rotulo: "Coeficiente de la visita", min: 0, max: 2, paso: 0.1, valor: 1, formato: (v) => num(v, 1), alMover: () => pinta() }), md = mando(g, { rotulo: "Distancia a Luis", min: 0, max: 48, paso: 2, valor: 40, formato: (v) => `${v} puntos`, alMover: () => pinta() });
  casos([mb, md], [["El ejemplo", [1, 40]], ["Personas parecidas", [1, 10]], ["Muy distintas", [1, 48]]]);
  const pinta = () => {
    const k = Math.exp(mb.valor()), d = md.valor() / 100, P = [0.5 - d, 0.5, 0.5 + d].map((p) => [p, prob(momios(p) * k)]), W = s.ancho(), H = 296, x0 = 46, a = (W - x0) / 3, Y = (p: number) => 262 - p * 238, ef = P.map(([p, q]) => 100 * (q - p));
    const N = conNotas(W, H, txt(0, 14, "Probabilidad de votar", { t: 14 }) + rec(x0, 24, W - x0, 238, C.poblacion) + [0, 50, 100].map((t) => txt(x0 - 6, Y(t / 100) + 5, `${t} %`, { a: "end", t: 14 })).join("")
      + P.map(([p, q], i) => { const x = x0 + (i + 0.4) * a; return lin([x, Y(p)], [x, Y(q)], C.estimacion, 6) + circ(x, Y(q), 7, C.estimacion, BORDE) + circ(x, Y(p), 7, C.muestra, BORDE) + txt(x + 14, Math.min(254, Math.max(42, Y((p + q) / 2) + 6)), `+${num(ef[i], 0)}`, { t: 17, w: 600, color: NEGRO }) + txt(x0 + (i + 0.5) * a, 284, ["Rosa", "Luis", "Elena"][i], { a: "middle", t: 15 }); }).join(""), {});
    s.pon(W, N.H, N.s);
    nota.textContent = `El coeficiente es el mismo. En promedio sube ${num(suma(ef) / 3, 1)} puntos. A Luis, la persona promedio, le sube ${num(ef[1], 1)}.`;
  };
  c.dibuja(pinta);
};

/** Razón de probabilidades y de momios, con las dos probabilidades. */
export const momiosRiesgo: Figura = (c) => {
  const s = svg(c.raiz, "Dos probabilidades y las dos razones que las comparan"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m0 = mando(g, { rotulo: "Sin programa", min: 2, max: 90, paso: 1, valor: 45, formato: (v) => `${v} %`, alMover: () => pinta() }), m1 = mando(g, { rotulo: "Con programa", min: 2, max: 90, paso: 1, valor: 70, formato: (v) => `${v} %`, alMover: () => pinta() });
  casos([m0, m1], [["El ejemplo", [45, 70]], ["Resultado raro", [2, 3]], ["Resultado común", [75, 90]]]);
  const pinta = () => {
    const a = m0.valor() / 100, b = m1.valor() / 100, rp = b / a, rm = momios(b) / momios(a), W = s.ancho(), H = 262, max = Math.max(3, rp, rm);
    const N = conNotas(W, H, barra(14, "Sin programa", a, 1, W, C.poblacion, `${num(100 * a, 0)} %`) + barra(70, "Con programa", b, 1, W, C.muestra, `${num(100 * b, 0)} %`) + lin([0, 122], [W, 122], C.tinta, 2)
      + barra(148, "Razón de probabilidades", rp, max, W, C.estimacion, num(rp, 2)) + barra(208, "Razón de momios", rm, max, W, C.claro, num(rm, 2)).replace('fill="#fff"', `fill="${NEGRO}"`) + [155, 215].map((y) => lin([W / max, y], [W / max, y + 28], C.escena, 4)).join("") + txt(Math.max(30, Math.min(W - 24, W / max)), 261, "1, iguales", { a: W / max > W - 60 ? "end" : "middle", t: 14 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = a === b ? "Las dos probabilidades son iguales, y las dos razones valen 1." : `La probabilidad se multiplica por ${num(rp, 2)} y los momios, por ${num(rm, 2)}. ${Math.max(rm / rp, rp / rm) < 1.08 ? "Casi coinciden, porque el resultado es raro." : "Leer los momios como probabilidad exagera."}`;
  };
  c.dibuja(pinta);
};

/** Quién gana, según se mida en puntos, en veces o en momios. */
export const interaccionEscala: Figura = (c) => {
  const s = svg(c.raiz, "Efecto en la ciudad y en el campo, en tres medidas"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const ma = mando(g, { rotulo: "Ciudad, con campaña", min: 42, max: 80, paso: 1, valor: 60, formato: (v) => `${v} %`, alMover: () => pinta() }), mb = mando(g, { rotulo: "Campo, con campaña", min: 12, max: 50, paso: 1, valor: 20, formato: (v) => `${v} %`, alMover: () => pinta() });
  casos([ma, mb], [["El ejemplo", [60, 20]], ["Mismos puntos", [55, 25]], ["Mismas veces", [60, 15]]]);
  const pinta = () => {
    const a = ma.valor() / 100, b = mb.valor() / 100, R: [string, number, number, (v: number) => string][] = [["En puntos", 100 * (a - 0.4), 100 * (b - 0.1), (v) => `+${num(v, 0)}`], ["En veces", a / 0.4, b / 0.1, (v) => num(v, 2)], ["En momios", momios(a) / momios(0.4), momios(b) / momios(0.1), (v) => num(v, 2)]], W = s.ancho(), H = 304;
    const N = conNotas(W, H, rec(0, 2, 14, 14, C.estimacion) + txt(20, 14, "ciudad, desde 40 %", { t: 14 }) + rec(170, 2, 14, 14, C.muestra) + txt(190, 14, "campo, desde 10 %", { t: 14 })
      + R.map(([t, p, q, f], i) => { const y = 42 + i * 92, max = Math.max(p, q), una = (v: number, yy: number, col: string) => rec(0, yy, Math.max(3, (v / max) * (W - 66)), 26, col) + txt((v / max) * (W - 66) + 8, yy + 19, f(v), { t: 16, w: 600 }); return txt(0, y, t, { t: 15, w: 600 }) + una(p, y + 8, C.estimacion) + una(q, y + 37, C.muestra); }).join(""), {});
    s.pon(W, N.H, N.s);
    const quien = (p: number, q: number) => (Math.abs(p - q) < 0.005 * Math.max(p, q) ? "empatan" : p > q ? "gana la ciudad" : "gana el campo");
    nota.textContent = `En puntos ${quien(R[0][1], R[0][2])}. En veces ${quien(R[1][1], R[1][2])}. En momios ${quien(R[2][1], R[2][2])}.`;
  };
  c.dibuja(pinta);
};

/** La razón de momios de dos grupos juntos es menor que la de cada uno. */
export const coeficientesLogit: Figura = (c) => {
  const s = svg(c.raiz, "Razón de momios y efecto en puntos, por separado y juntos"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const mr = mando(g, { rotulo: "Razón de momios en cada grupo", min: 1, max: 8, paso: 0.5, valor: 4, formato: (v) => num(v, 1), alMover: () => pinta() }), md = mando(g, { rotulo: "Sin curso, el primer grupo", min: 20, max: 98, paso: 2, valor: 50, formato: (v) => `${v} %`, alMover: () => pinta() });
  casos([mr, md], [["El ejemplo", [4, 50]], ["Grupos iguales", [4, 20]], ["Grupos muy distintos", [4, 98]]]);
  const pinta = () => {
    const r = mr.valor(), p = [md.valor() / 100, 0.2], q = p.map((v) => prob(momios(v) * r)), P = suma(p) / 2, Q = suma(q) / 2, j = momios(Q) / momios(P), W = s.ancho(), H = 290, ef = 100 * (Q - P);
    const N = conNotas(W, H, txt(0, 16, "Razón de momios", { t: 16, w: 600 }) + barra(40, "En cada grupo", r, 8, W, C.muestra, num(r, 2)) + barra(94, "Los dos juntos", j, 8, W, C.estimacion, num(j, 2)) + txt(0, 166, "Efecto en puntos", { t: 16, w: 600 }) + barra(190, "Promedio de los dos grupos", ef, 50, W, C.muestra, num((100 * (q[0] - p[0]) + 100 * (q[1] - p[1])) / 2, 1)) + barra(244, "Los dos juntos", ef, 50, W, C.estimacion, num(ef, 1)), {});
    s.pon(W, N.H, N.s);
    nota.textContent = `Sin curso, los grupos parten de ${num(100 * p[0], 0)} % y 20 %. ${r === 1 ? "El curso no hace nada, y todo coincide." : r - j < 0.01 ? "Como parten de lo mismo, juntarlos no cambia nada." : `Juntos, los momios bajan de ${num(r, 1)} a ${num(j, 2)} sin ningún sesgo. Los puntos no cambian.`}`;
  };
  c.dibuja(pinta);
};

/** La misma pendiente con la variable más o menos dispersa. */
export const coeficienteEstandarizado: Figura = (c) => {
  const r = azar(12), Z = [...Array(90)].map(() => [0, 1].map(() => Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(2 * Math.PI * r())));
  const s = svg(c.raiz, "Nota según horas de clase, con la misma pendiente"), nota = dice(c.raiz), m = mando(c.raiz, { rotulo: "Desviación de las horas", min: 0.4, max: 4, paso: 0.2, valor: 1, formato: (v) => num(v, 1), alMover: () => pinta() });
  casos([m], [["Escuelas parecidas", [1]], ["Escuelas distintas", [3]]]);
  const pinta = () => {
    const d = m.valor(), b = (2 * d) / Math.sqrt(4 * d * d + 64), W = s.ancho(), H = 300, x0 = 36, X = (h: number) => x0 + (h / 24) * (W - x0 - 4), Y = (n: number) => 262 - ((n - 10) / 80) * 238;
    const N = conNotas(W, H, txt(0, 14, "Nota", { t: 14 }) + rec(x0, 24, W - x0, 238, C.poblacion) + [20, 50, 80].map((n) => txt(x0 - 6, Y(n) + 5, n, { a: "end", t: 14 })).join("") + [4, 12, 20].map((h) => txt(X(h), 280, h, { a: "middle", t: 14 })).join("") + txt(W, 297, "horas de clase", { a: "end", t: 14 })
      + Z.map(([u, v]) => [12 + d * u, 50 + 2 * d * u + 8 * v]).filter(([h, n]) => h > 0.4 && h < 23.6 && n > 12 && n < 88).map(([h, n]) => circ(X(h), Y(n), 4, C.muestra, 'stroke="#fff" stroke-width="1"')).join("") + lin([X(12 - 2.2 * d), Y(50 - 4.4 * d)], [X(12 + 2.2 * d), Y(50 + 4.4 * d)], C.estimacion, 5), {});
    s.pon(W, N.H, N.s);
    nota.textContent = `Cada hora suma 2 puntos, siempre. El coeficiente estandarizado es ${num(b, 2)}${d < 0.8 ? ": sale chico porque las horas casi no varían." : d > 2.4 ? ": sale grande porque las horas varían mucho." : "."}`;
  };
  c.dibuja(pinta);
};

/** Lo que explica cada variable según el orden en que entra. */
export const importanciaVariables: Figura = (c) => {
  const s = svg(c.raiz, "Reparto de lo explicado entre atención y precio"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const f = (v: number) => num(v, 2), m1 = mando(g, { rotulo: "Atención con la nota", letra: "r₁", min: 0.3, max: 0.6, paso: 0.05, valor: 0.6, formato: f, alMover: () => pinta() }), m2 = mando(g, { rotulo: "Precio con la nota", letra: "r₂", min: 0.3, max: 0.6, paso: 0.05, valor: 0.5, formato: f, alMover: () => pinta() }), m3 = mando(g, { rotulo: "Atención con precio", letra: "r₁₂", min: 0, max: 0.8, paso: 0.05, valor: 0.5, formato: f, alMover: () => pinta() });
  casos([m1, m2, m3], [["El ejemplo", [0.6, 0.5, 0.5]], ["Sin relación", [0.6, 0.5, 0]], ["Precio sin efecto propio", [0.6, 0.3, 0.5]]]);
  const pinta = () => {
    const a = m1.valor() ** 2, b = m2.valor() ** 2, c3 = m3.valor(), R = (a + b - 2 * m1.valor() * m2.valor() * c3) / (1 - c3 * c3), S = (R + a - b) / 2, W = s.ancho(), H = 262, k = W / Math.max(R, 0.45);
    const fila = (y: number, t: string, u: number, v: number) => txt(0, y, t, { t: 14 }) + rec(0, y + 8, u * k, 36, C.estimacion) + rec(u * k, y + 8, Math.max(0, v) * k, 36, C.muestra) + (u * k > 44 ? txt(8, y + 32, num(u, 2), { t: 15, w: 600, color: "#fff" }) : "") + (v * k > 44 ? txt((u + v) * k - 8, y + 32, num(v, 2), { a: "end", t: 15, w: 600, color: "#fff" }) : "");
    const N = conNotas(W, H, rec(0, 2, 14, 14, C.estimacion) + txt(20, 14, "atención", { t: 14 }) + rec(100, 2, 14, 14, C.muestra) + txt(120, 14, "precio", { t: 14 }) + fila(46, "Si la atención entra primero", a, R - a) + fila(122, "Si el precio entra primero", R - b, b) + fila(204, "Promedio: la parte de cada una", S, R - S) + lin([0, 180], [W, 180], C.tinta, 2), {});
    s.pon(W, N.H, N.s);
    nota.textContent = `Las dos explican ${num(R, 2)}. ${c3 === 0 ? "Como no van juntas, el orden no importa." : R - a < 0.003 ? "Entrando después, el precio no agrega nada. Al promediar, le toca una parte." : `A la atención le toca ${num((100 * S) / R, 0)} % de eso.`}`;
  };
  c.dibuja(pinta);
};

/** Quién gasta y cuánto: el área es el gasto de todos. */
export const muchosCeros: Figura = (c) => {
  const s = svg(c.raiz, "Gasto de todos como área, sin seguro y con seguro"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const mp = mando(g, { rotulo: "Gastan, con seguro", min: 10, max: 100, paso: 5, valor: 50, formato: (v) => `${v} %`, alMover: () => pinta() }), mm = mando(g, { rotulo: "Cuánto gastan, con seguro", min: 20, max: 120, paso: 4, valor: 72, formato: (v) => `${v} soles`, alMover: () => pinta() });
  casos([mp, mm], [["El ejemplo", [50, 72]], ["Más compradores", [60, 80]], ["Mismo total", [80, 40]]]);
  const pinta = () => {
    const p = mp.valor() / 100, m = mm.valor(), W = s.ancho(), H = 250, a = (W - 24) / 2, Y = (v: number) => 206 - (v / 120) * 156;
    const panel = (x: number, t: string, q: number, v: number, col: string) => txt(x, 14, t, { t: 15, w: 600 }) + txt(x, 34, `${num(q * v, 0)} soles en total`, { t: 14 }) + rec(x, 50, a, 156, C.poblacion, filete) + rec(x, Y(v), a * q, 206 - Y(v), col) + (a * q > 34 && v >= 24 ? txt(x + 8, Y(v) + 21, num(v, 0), { t: 16, w: 600, color: "#fff" }) : "") + txt(x, 226, `gasta ${num(100 * q, 0)} %`, { t: 14 }) + (q < 1 ? txt(x + a, 246, `cero: ${num(100 * (1 - q), 0)} %`, { a: "end", t: 14 }) : "");
    const N = conNotas(W, H, panel(0, "Sin seguro", 0.4, 80, C.muestra) + panel(a + 24, "Con seguro", p, m, C.estimacion), {});
    s.pon(W, N.H, N.s);
    const d = p * m - 32;
    nota.textContent = `El ancho es quién gasta y el alto, cuánto. Por hogar, contando a todos, ${Math.abs(d) < 0.5 ? "se gasta lo mismo" : `se gastan ${num(Math.abs(d), 0)} soles ${d > 0 ? "más" : "menos"}`}${(d > 0.5 && m < 80) || (d < -0.5 && m > 80) ? ", al revés de lo que se ve entre los que compran" : ""}.`;
  };
  c.dibuja(pinta);
};

/** El promedio y lo que da deshacer el logaritmo, con dos hogares. */
export const volverLogaritmo: Figura = (c) => {
  const s = svg(c.raiz, "Dos ingresos, su promedio y su media geométrica"), nota = dice(c.raiz), m = mando(c.raiz, { rotulo: "El segundo gana", min: 1, max: 16, paso: 1, valor: 9, formato: (v) => (v === 1 ? "lo mismo" : `${v} veces más`).replace(" más", ""), alMover: () => pinta() });
  casos([m], [["El ejemplo", [9]], ["Parecidos", [2]], ["Muy distintos", [16]]]);
  const pinta = () => {
    const k = m.valor(), b = 100 * k, geo = 100 * Math.sqrt(k), pr = (100 + b) / 2, W = s.ancho(), H = 200, X = (v: number) => 14 + (v / 1700) * (W - 28), y = 96;
    const N = conNotas(W, H, lin([0, y], [W, y], C.tinta, 3) + [0, 500, 1000, 1500].map((v) => lin([X(v), y - 6], [X(v), y + 6], C.tinta, 2) + txt(X(v), y + 26, v, { a: "middle", t: 14 })).join("") + circ(X(100), y, 9, C.poblacion, filete) + circ(X(b), y, 9, C.poblacion, filete)
      + lin([X(geo), y - 44], [X(geo), y], C.estimacion, 4) + circ(X(geo), y, 7, C.estimacion, BORDE) + txt(Math.max(0, X(geo) - 14), y - 74, "sin el logaritmo", { t: 14 }) + txt(Math.max(0, X(geo) - 14), y - 54, num(geo, 0), { t: 17, w: 600 }) + circ(X(pr), y, 7, C.real, BORDE) + lin([X(pr), y + 34], [X(pr), y + 54], C.real, 4) + txt(X(pr) - 14, y + 72, num(pr, 0), { t: 17, w: 600 }) + txt(X(pr) - 14, y + 91, "promedio", { t: 14 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = k === 1 ? "Con dos ingresos iguales, los dos números coinciden." : `Deshacer el logaritmo da ${num(geo, 0)} soles. Para llegar al promedio falta multiplicar por ${num(pr / geo, 2)}.`;
  };
  c.dibuja(pinta);
};

/** Una recta por persona, que se juntan o se abren. */
export const trayectorias: Figura = (c) => {
  const s = svg(c.raiz, "Puntaje de siete alumnas durante cinco años"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const mb = mando(g, { rotulo: "Avance promedio por año", min: 0, max: 7, paso: 0.5, valor: 5, formato: (v) => num(v, 1), alMover: () => pinta() }), mr = mando(g, { rotulo: "Avance de más, empezando abajo", min: -2, max: 4, paso: 0.5, valor: 2, formato: (v) => menos(v, 1), alMover: () => pinta() });
  casos([mb, mr], [["Se juntan", [5, 2]], ["Avanzan igual", [5, 0]], ["Se separan", [5, -2]]]);
  const pinta = () => {
    const b = mb.valor(), q = mr.valor(), W = s.ancho(), H = 300, x0 = 36, X = (t: number) => x0 + 12 + (t / 5) * (W - x0 - 24), Y = (v: number) => 262 - ((v - 30) / 75) * 238, A = [-10, -7, -4, 0, 3, 6, 10];
    const N = conNotas(W, H, txt(0, 14, "Puntaje", { t: 14 }) + rec(x0, 24, W - x0, 238, C.poblacion) + [40, 60, 80, 100].map((v) => txt(x0 - 6, Y(v) + 5, v, { a: "end", t: 14 })).join("") + [0, 1, 2, 3, 4, 5].map((t) => txt(X(t), 280, t, { a: "middle", t: 14 })).join("") + txt(W, 297, "años", { a: "end", t: 14 })
      + A.filter((a) => a !== 0).map((a) => { const y1 = 50 + a, y2 = y1 + 5 * (b - (a / 20) * q); return lin([X(0), Y(y1)], [X(5), Y(y2)], C.muestra, 2) + circ(X(0), Y(y1), 4, C.muestra) + circ(X(5), Y(y2), 4, C.muestra); }).join("") + lin([X(0), Y(50)], [X(5), Y(50 + 5 * b)], C.estimacion, 6), {});
    s.pon(W, N.H, N.s);
    const br = 20 - 5 * q;
    nota.textContent = `La línea azul es el promedio. La brecha entre extremos era de 20 puntos y ${br === 20 ? "sigue igual" : br > 20 ? `sube a ${num(br, 1)}` : br > 0 ? `baja a ${num(br, 1)}` : "se cierra"}.`;
  };
  c.dibuja(pinta);
};

/** Pendiente dentro de cada grupo, entre grupos y la que ignora los grupos. */
export const dentroEntre: Figura = (c) => {
  const U = [-1.5, -0.9, -0.3, 0.3, 0.9, 1.5], E = [0.4, -0.5, 0.2, -0.3, 0.5, -0.3], G = [3, 6, 9];
  const s = svg(c.raiz, "Casas de tres barrios, con la pendiente de cada barrio y la de todas juntas"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz), f = (v: number) => menos(v, 1);
  const md = mando(g, { rotulo: "Efecto dentro", min: -1.6, max: 1.6, paso: 0.2, valor: -1, formato: f, alMover: () => pinta() }), me = mando(g, { rotulo: "Efecto entre", min: -1, max: 1, paso: 0.2, valor: 1, formato: f, alMover: () => pinta() }), mw = mando(g, { rotulo: "Variación dentro", min: 0.5, max: 1.5, paso: 0.1, valor: 1, formato: (v) => num(v, 1), alMover: () => pinta() });
  casos([md, me, mw], [["Signos opuestos", [-1, 1, 1]], ["Mismo efecto", [0.8, 0.8, 1]], ["Todo es de entre", [0, 1, 1]]]);
  const pinta = () => {
    const d = md.valor(), e = me.valor(), w = mw.valor(), Sd = suma(U.map((u) => (u * w) ** 2)) * 3, Se = suma(G.map((x) => (x - 6) ** 2)) * 6, b = (Sd * d + Se * e) / (Sd + Se), W = s.ancho(), H = 300, x0 = 8, X = (x: number) => x0 + (x / 12) * (W - x0 - 8), Y = (y: number) => 142 - (y / 10) * 118;
    const N = conNotas(W, H, txt(0, 14, "Gasto", { t: 14 }) + rec(0, 24, W, 238, C.poblacion) + txt(W, 280, "distancia al mercado", { a: "end", t: 14 })
      + lin([X(0.2), Y(-5.8 * b)], [X(11.8), Y(5.8 * b)], NEGRO, 4, CORTADA) + G.map((x) => { const y = (x - 6) * e; return quebrada([-1.8, 1.8].map((u): P2 => [X(x + u * w * 0.95), Y(y + d * u * w * 0.95)]), C.estimacion, 5) + U.map((u, i) => circ(X(x + u * w), Y(y + d * u * w + E[i]), 5, C.muestra, BORDE)).join(""); }).join(""), {});
    s.pon(W, N.H, N.s);
    nota.textContent = `Dentro de cada barrio, en azul, ${menos(d, 1)}. Entre barrios, ${menos(e, 1)}. La línea de trazos no mira los barrios y da ${menos(b, 1)}.`;
  };
  c.dibuja(pinta);
};

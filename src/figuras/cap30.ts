import { azar, media, normal, num, Phi, suma } from "../comun/numeros";
import { C, casos, circ, dice, el, elige, filete, flecha, lin, mando, pol, quebrada, rec, recuerda, svg, txt, type Figura, type P2 } from "./kit";
import { conNotas } from "./notas";
import { plano } from "./plano";

const CORTADA = 'stroke-dasharray="7 6"', BORDE = 'stroke="#fff" stroke-width="1.5"', RAYA = `stroke="${C.tinta}" stroke-width="1.5"`;
const pct = (p: number, d = 0) => `${num(100 * p, d)}\u00a0%`;

/** Un puntaje en la curva de su grupo de referencia. */
export const puntajes: Figura = (c) => {
  const s = svg(c.raiz, "Curva del grupo de referencia con el puntaje de una persona"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const mx = mando(g, { rotulo: "Aciertos", letra: "x", min: 0, max: 40, paso: 1, valor: 24, alMover: () => pinta() }), mm = mando(g, { rotulo: "Promedio del grupo", min: 12, max: 30, paso: 1, valor: 20, alMover: () => pinta() }), ms = mando(g, { rotulo: "Desviación del grupo", letra: "s", min: 4, max: 10, paso: 1, valor: 10, alMover: () => pinta() });
  casos([mx, mm, ms], [["Todo el país", [24, 20, 10]], ["Colegio exigente", [24, 28, 5]], ["Zona rural", [24, 15, 6]]]);
  const pinta = () => {
    const x = mx.valor(), m = mm.valor(), d = ms.valor(), z = (x - m) / d, W = s.ancho(), H = 240, P = plano(W, H, { x: [0, 40], y: [0, 0.48 / d], xs: [0, 10, 20, 30, 40], izq: 10, der: 10, arr: 10, aba: 46, rx: "aciertos" }), f = (v: number) => Math.exp(-(((v - m) / d) ** 2) / 2) / (d * Math.sqrt(2 * Math.PI)), xs = [...Array(161)].map((_, i) => i / 4);
    const area = (l: number[], color: string) => (l.length < 2 ? "" : pol([[P.X(l[0]), P.Y(0)], ...l.map((v): P2 => [P.X(v), P.Y(f(v))]), [P.X(l[l.length - 1]), P.Y(0)]], color));
    const N = conNotas(W, H, area(xs, C.poblacion) + area(xs.filter((v) => v <= x), C.claro) + P.curva(f, C.tinta, 3) + P.marco + lin([P.X(m), P.Y(0)], [P.X(m), P.Y(f(m))], C.tinta, 2, CORTADA) + lin([P.X(x), P.Y(0)], [P.X(x), P.Y(0.46 / d)], C.estimacion, 5) + circ(P.X(x), P.Y(0), 8, C.estimacion, BORDE), {});
    s.pon(W, N.H, N.s);
    nota.textContent = `${x} aciertos son ${num(500 + 100 * z, 0)} puntos en la escala de 500 y 100. ${z === 0 ? "Está en el promedio de ese grupo." : `Está ${num(Math.abs(z), 1)} ${num(Math.abs(z), 1) === "1" ? "desviación" : "desviaciones"} ${z > 0 ? "arriba" : "debajo"} del promedio`}${z === 0 ? "" : ` y supera ${Phi(z) < 0.005 ? "a casi nadie" : `al ${pct(Phi(z))}`} de ese grupo.`} Con otro grupo de referencia, los mismos aciertos dan otro puntaje.`;
  };
  c.dibuja(pinta);
};

/** Quién elige cada opción, según su puntaje total. */
export const analisisItems: Figura = (c) => {
  const D: Record<string, [number[][], string]> = {
    buena: [[[40, 62, 84], [38, 25, 11], [20, 12, 5], [2, 1, 0]], "La correcta sube con el puntaje y las otras bajan. Una opción casi no la elige nadie."],
    facil: [[[94, 97, 99], [3, 1, 1], [2, 1, 0], [1, 1, 0]], "La aciertan casi todos. No está mal hecha, pero no distingue a nadie."],
    azar: [[[27, 25, 29], [25, 26, 24], [24, 26, 23], [24, 23, 24]], "Todos parecen adivinar, sepan o no. Hay que rehacerla."],
    clave: [[[38, 25, 10], [22, 48, 80], [28, 19, 8], [12, 8, 2]], "Los que más saben eligen otra opción: lo más probable es que la clave esté mal marcada."],
  };
  let que = "buena";
  const s = svg(c.raiz, "Parte que elige cada opción en tres grupos de puntaje"), nota = dice(c.raiz);
  elige(c.raiz, [["buena", "Buena"], ["facil", "Muy fácil"], ["azar", "Al azar"], ["clave", "Clave equivocada"]] as const, que, (v) => { que = v; pinta(); }, "Pregunta de la prueba");
  const pinta = () => {
    const [d, t] = D[que], W = s.ancho(), H = 290, P = plano(W, H, { x: [0.7, 3.3], y: [0, 100], ys: [0, 25, 50, 75, 100], fy: (v) => `${v} %`, izq: 54, der: 8, arr: 26, aba: 48 });
    const linea = (v: number[], color: string, w: number, r: number, borde: string) => quebrada(v.map((u, i): P2 => [P.X(i + 1), P.Y(u)]), color, w) + v.map((u, i) => circ(P.X(i + 1), P.Y(u), r, color === C.tinta ? C.poblacion : color, borde)).join("");
    const N = conNotas(W, H, P.marco + txt(0, 14, "azul: la opción de la clave", { t: 14 }) + ["bajo", "medio", "alto"].map((u, i) => txt(P.X(i + 1), H - 26, u, { a: "middle", t: 14 })).join("") + txt(W - 8, H - 6, "puntaje en toda la prueba", { a: "end", t: 14 }) + d.slice(1).map((v) => linea(v, C.tinta, 2, 5.5, RAYA)).join("") + linea(d[0], "#fff", 9, 0, "") + linea(d[0], C.estimacion, 5, 9, BORDE), {});
    s.pon(W, N.H, N.s);
    nota.textContent = `Dificultad ${num(suma(d[0]) / 300)}, discriminación ${num((d[0][2] - d[0][0]) / 100)}. ${t}`;
  };
  c.dibuja(pinta);
};

/** La curva de una pregunta y cuánto informa. */
export const respuestaItem: Figura = (c) => {
  const s = svg(c.raiz, "Probabilidad de acertar según la habilidad, y la información de la pregunta"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const mb = mando(g, { rotulo: "Dificultad", letra: "b_j", min: -2.5, max: 2.5, paso: 0.5, valor: 0.5, formato: (v) => num(v, 1), alMover: () => pinta() }), ma = mando(g, { rotulo: "Discriminación", letra: "a_j", min: 0.4, max: 2.5, paso: 0.1, valor: 1, formato: (v) => num(v, 1), alMover: () => pinta() }), mc = mando(g, { rotulo: "Aciertos al azar", min: 0, max: 0.35, paso: 0.05, valor: 0, formato: (v) => num(v), alMover: () => pinta() });
  casos([mb, ma, mc], [["Rasch", [0.5, 1, 0]], ["Separa más", [0.5, 2.5, 0]], ["Se puede adivinar", [0.5, 1.5, 0.25]]]);
  const pinta = () => {
    const b = mb.valor(), a = ma.valor(), k = mc.valor(), q = (t: number) => 1 / (1 + Math.exp(-a * (t - b))), p = (t: number) => k + (1 - k) * q(t), I = (t: number) => (a * a * (1 - p(t)) * (p(t) - k) ** 2) / (p(t) * (1 - k) ** 2), W = s.ancho(), H = 330, P = plano(W, 210, { x: [-4, 4], y: [0, 1], ys: [0, 0.5, 1], fy: (v) => pct(v), izq: 54, der: 8, arr: 26, aba: 10 });
    const y0 = 292, alto = 64, Y = (v: number) => y0 - Math.min(1, v / 1.6) * alto, xs = [...Array(161)].map((_, i) => -4 + i / 20), mejor = xs.reduce((m, t) => (I(t) > I(m) + 1e-9 ? t : m), -4);
    const N = conNotas(W, H, txt(0, 14, "probabilidad de acertar", { t: 14 }) + P.marco + lin([P.X(b), P.Y(0)], [P.X(b), P.Y(p(b))], C.tinta, 2, CORTADA) + P.curva((t) => 1 / (1 + Math.exp(-t)), C.tinta, 2, CORTADA) + P.curva(p, "#fff", 9) + P.curva(p, C.estimacion, 5) + circ(P.X(b), P.Y(p(b)), 8, C.estimacion, BORDE) + txt(0, 224, "información", { t: 14 }) + pol([[P.X(-4), y0], ...xs.map((t): P2 => [P.X(t), Y(I(t))]), [P.X(4), y0]], C.claro, filete) + [-4, -2, 0, 2, 4].map((v) => txt(P.X(v), y0 + 18, num(v), { a: v === 4 ? "end" : "middle", t: 14 })).join("") + txt(W - 8, y0 + 36, "habilidad", { a: "end", t: 14 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = `Quien tiene habilidad ${num(b, 1)} acierta con probabilidad ${num(p(b))}. La pregunta informa más cerca de ${num(mejor, 1)}. ${k > 0 ? "Los que no saben también aciertan a veces, y eso quita información." : a > 1.5 ? "Separa muy bien ahí, y casi no dice nada lejos." : a < 0.8 ? "La curva es plana: separa poco en todas partes." : "La línea cortada es una pregunta de dificultad 0."}`;
  };
  c.dibuja(pinta);
};

/** Dos zonas, dos niveles de puntaje y una pregunta. */
export const itemSesgado: Figura = (c) => {
  const s = svg(c.raiz, "Parte que acierta una pregunta en dos zonas, por nivel de puntaje"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const mv = mando(g, { rotulo: "Desventaja rural en la pregunta", min: 0, max: 30, paso: 5, valor: 0, formato: (v) => `${v} puntos`, alMover: () => pinta() }), mr = mando(g, { rotulo: "Alumnos rurales con puntaje bajo", min: 25, max: 90, paso: 5, valor: 75, formato: (v) => `${v} %`, alMover: () => pinta() });
  casos([mv, mr], [["No está sesgada", [0, 75]], ["Está sesgada", [20, 75]], ["Mismo puntaje en las zonas", [20, 25]]]);
  const pinta = () => {
    const d = mv.valor(), r = mr.valor() / 100, u = [45, 85], v = [45 - d, 85 - d], tu = 0.25 * u[0] + 0.75 * u[1], tv = r * v[0] + (1 - r) * v[1], W = s.ancho(), H = 290, P = plano(W, H, { x: [0.6, 3.4], y: [0, 100], ys: [0, 25, 50, 75, 100], fy: (x) => `${x} %`, izq: 54, der: 8, arr: 26, aba: 48 }), R = (q: number) => 7 + 17 * Math.sqrt(q), dx = 0.2;
    const N = conNotas(W, H, P.marco + txt(0, 14, "negro: urbanos. Blanco: rurales", { t: 14 }) + ["puntaje bajo", "puntaje alto", "todos"].map((t, i) => txt(P.X(i + 1), H - 26, t, { a: "middle", w: i === 2 ? 600 : 500, t: 14 })).join("") + lin([P.X(2.5), P.Y(0)], [P.X(2.5), P.Y(100)], C.tinta, 1.6, CORTADA) + [0, 1].map((i) => circ(P.X(i + 1 - dx), P.Y(u[i]), R(i ? 0.75 : 0.25), C.muestra, BORDE) + circ(P.X(i + 1 + dx), P.Y(v[i]), R(i ? 1 - r : r), C.poblacion, RAYA)).join("") + lin([P.X(3 - dx), P.Y(tu)], [P.X(3 + dx), P.Y(tv)], C.estimacion, 5) + circ(P.X(3 - dx), P.Y(tu), 11, C.muestra, BORDE) + circ(P.X(3 + dx), P.Y(tv), 11, C.poblacion, RAYA), {});
    s.pon(W, N.H, N.s);
    nota.textContent = `En total, los urbanos aciertan ${num(tu - tv, 1)} puntos más. Con el mismo puntaje, ${d ? `${d} puntos más: la pregunta mide algo que no es la materia.` : "aciertan lo mismo: la pregunta no perjudica a nadie."}`;
  };
  c.dibuja(pinta);
};

/** Un factor y tres preguntas. */
export const factorial: Figura = (c) => {
  const s = svg(c.raiz, "Un factor, tres preguntas y las correlaciones que produce"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz), nom = ["Municipalidad", "Policía", "Jueces"];
  const M = [0.8, 0.7, 0.6].map((v, i) => mando(g, { rotulo: `Carga: ${nom[i].toLowerCase()}`, letra: "l_j", min: 0, max: 0.95, paso: 0.05, valor: v, formato: (x) => num(x), alMover: () => pinta() }));
  casos(M, [["Confianza", [0.8, 0.7, 0.6]], ["Una sobra", [0.8, 0.7, 0.1]], ["Todas fuertes", [0.9, 0.9, 0.9]]]);
  const pinta = () => {
    const l = M.map((m) => m.valor()), W = s.ancho(), H = 236, ang = W < 480, x0 = 44, xb = ang ? 138 : 190, wb = W - xb - 2, y = (i: number) => 34 + i * 74;
    const N = conNotas(W, H, l.map((v, i) => (v > 0 ? flecha([x0 + 36, y(1) + 16 + (i - 1) * 10], [xb - 6, y(i) + 22], C.estimacion, 2 + 8 * v) : lin([x0 + 36, y(1) + 16 + (i - 1) * 10], [xb - 6, y(i) + 22], C.tinta, 1.5, CORTADA))).join("") + circ(x0, y(1) + 16, 38, C.estimacion) + txt(x0, y(1) + 21, "factor", { a: "middle", w: 600, color: "#fff" }) + l.map((v, i) => txt(xb, y(i) - 4, nom[i], { w: 600 }) + rec(xb, y(i) + 4, wb, 34, C.poblacion, filete) + rec(xb, y(i) + 4, wb * v * v, 34, C.estimacion, v ? filete : "") + (v * v > 0.3 ? txt(xb + 8, y(i) + 26, pct(v * v), { w: 600, color: "#fff" }) : txt(xb + wb - 8, y(i) + 26, `propio ${pct(1 - v * v)}`, { a: "end", w: 600 }))).join(""), {});
    s.pon(W, N.H, N.s);
    nota.textContent = `Correlaciones que produce: ${num(l[0] * l[1])}, ${num(l[0] * l[2])} y ${num(l[1] * l[2])}. En promedio, el factor explica el ${pct(media(l.map((v) => v * v)))} de lo que varían. ${l.filter((v) => v < 0.32).length > 1 ? "Varias preguntas casi no dependen de él: no hay un factor." : Math.min(...l) < 0.32 ? "Una pregunta casi no depende de él: se revisa o se quita." : "Lo blanco es propio de cada pregunta."}`;
  };
  c.dibuja(pinta);
};

/** K medias paso a paso, con grupos y sin ellos. */
export const kMedias: Figura = (c) => {
  const r = azar(9), nube = (m: P2[], d: number) => [...Array(60)].map((_, i): P2 => [m[i % m.length][0] + d * normal(r), m[i % m.length][1] + d * normal(r)]);
  const datos: Record<string, P2[]> = { grupos: nube([[2.4, 7.4], [7.4, 7], [5, 2.4]], 0.85), nada: [...Array(60)].map((): P2 => [0.7 + 8.6 * r(), 0.7 + 8.6 * r()]) }, d2 = (a: P2, b: P2) => (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2, guarda = recuerda<P2[][]>();
  const corre = (cual: string, k: number) => guarda(`${cual}${k}`, () => { const X = datos[cual], pasos = [X.slice(0, k).map((_, i) => X[(i * 3 + 1) % 60])]; for (let v = 0; v < 12; v++) { const cen = pasos[v], de = X.map((p) => cen.reduce((m, q, j) => (d2(p, q) < d2(p, cen[m]) ? j : m), 0)); pasos.push(cen.map((q, j) => { const l = X.filter((_, i) => de[i] === j); return l.length ? [media(l.map((p) => p[0])), media(l.map((p) => p[1]))] as P2 : q; })); } return pasos; });
  let que = "grupos";
  const s = svg(c.raiz, "Puntos unidos al centro de su grupo"), nota = dice(c.raiz);
  elige(c.raiz, [["grupos", "Con tres grupos"], ["nada", "Sin grupos"]] as const, que, (v) => { que = v; pinta(); }, "Datos");
  const g = el("div", "mandos", "", c.raiz), mk = mando(g, { rotulo: "Grupos pedidos", letra: "k", min: 1, max: 6, paso: 1, valor: 3, alMover: () => pinta() }), mv = mando(g, { rotulo: "Vueltas", min: 0, max: 12, paso: 1, valor: 12, alMover: () => pinta() });
  casos([mv], [["Al comenzar", [0]], ["Una vuelta", [1]], ["Al terminar", [12]]]);
  const pinta = () => {
    const X = datos[que], k = mk.valor(), P = corre(que, k), cen = P[mv.valor()], W = s.ancho(), H = Math.min(W, 340), L = plano(W, H, { x: [0, 10], y: [0, 10], izq: 6, der: 6, arr: 6, aba: 6 }), de = X.map((p) => cen.reduce((m, q, j) => (d2(p, q) < d2(p, cen[m]) ? j : m), 0));
    const cm: P2 = [media(X.map((p) => p[0])), media(X.map((p) => p[1]))], T = suma(X.map((p) => d2(p, cm))), w = suma(X.map((p, i) => d2(p, cen[de[i]])));
    const N = conNotas(W, H, L.marco + X.map((p, i) => lin([L.X(p[0]), L.Y(p[1])], [L.X(cen[de[i]][0]), L.Y(cen[de[i]][1])], C.estimacion, 1.6)).join("") + X.map((p) => circ(L.X(p[0]), L.Y(p[1]), 5, C.muestra, BORDE)).join("") + cen.map((q) => circ(L.X(q[0]), L.Y(q[1]), 12, C.estimacion, 'stroke="#fff" stroke-width="3"')).join(""), {});
    s.pon(W, N.H, N.s);
    const listo = P[mv.valor()].every((q, j) => d2(q, P[12][j]) < 1e-9);
    nota.textContent = `${listo ? "Ya nadie cambia de grupo." : "Todavía se están moviendo los centros."} ${k === 1 ? "Con un solo grupo no se explica nada." : `Los grupos explican el ${pct(Math.max(0, 1 - w / T))} de la variación.`} ${que === "nada" ? (k > 1 ? "Y estos datos no tienen ningún grupo." : "") : k > 3 ? "Al pedir de más, parte un grupo que era uno solo." : k === 2 ? "Al pedir de menos, junta dos." : ""}`.trim();
  };
  c.dibuja(pinta);
};

/** Un árbol que divide el plano, con su error en los datos usados y en otros. */
export const arboles: Figura = (c) => {
  type Caso = [number, number, number]; type Hoja = { d: Caso[]; z: [number, number, number, number]; p: number };
  const r = azar(21), hace = (n: number): Caso[] => [...Array(n)].map(() => { const x = 14 + 11 * r(), y = 10 * r(), p = x > 17.5 && y > 5 ? 0.85 : 0.15; return [x, y, r() < p ? 1 : 0]; }), usa = hace(90), otros = hace(500);
  const imp = (d: Caso[]) => { const p = d.length ? media(d.map((q) => q[2])) : 0; return 2 * p * (1 - p) * d.length; }, hoja = (d: Caso[], z: Hoja["z"], antes = 0): Hoja => ({ d, z, p: d.length ? media(d.map((q) => q[2])) : antes });
  const niveles: Hoja[][] = [[hoja(usa, [14, 25, 0, 10])]];
  while (niveles.length < 13) {
    const H = niveles[niveles.length - 1]; let m: { g: number; i: number; e: 0 | 1; v: number } | null = null;
    H.forEach((h, i) => ([0, 1] as const).forEach((e) => { const o = [...h.d].sort((a, b) => a[e] - b[e]); for (let j = 1; j < o.length; j++) { if (o[j][e] === o[j - 1][e]) continue; const v = (o[j][e] + o[j - 1][e]) / 2, g = imp(h.d) - imp(o.slice(0, j)) - imp(o.slice(j)); if (g > 1e-9 && (!m || g > m.g)) m = { g, i, e, v }; } }));
    if (!m) break;
    const { i, e, v } = m as { i: number; e: 0 | 1; v: number }, h = H[i], a = [...h.z] as Hoja["z"], b = [...h.z] as Hoja["z"];
    a[e * 2 + 1] = v; b[e * 2] = v;
    niveles.push([...H.slice(0, i), hoja(h.d.filter((q) => q[e] <= v), a, h.p), hoja(h.d.filter((q) => q[e] > v), b, h.p), ...H.slice(i + 1)]);
  }
  const fallas = (D: Caso[], H: Hoja[]) => media(D.map(([x, y, q]) => { const h = H.find(({ z }) => x >= z[0] && x <= z[1] && y >= z[2] && y <= z[3])!; return (h.p > 0.5 ? 1 : 0) === q ? 0 : 1; }));
  const s = svg(c.raiz, "Jóvenes según edad y distancia, con las divisiones del árbol"), nota = dice(c.raiz), m = mando(c.raiz, { rotulo: "Divisiones", min: 0, max: niveles.length - 1, paso: 1, valor: 2, alMover: () => pinta() });
  casos([m], [["Ninguna", [0]], ["Dos", [2]], ["Demasiadas", [niveles.length - 1]]]);
  const pinta = () => {
    const H = niveles[m.valor()], W = s.ancho(), A = 320, P = plano(W, A, { x: [14, 25], y: [0, 10], xs: [14, 16, 18, 20, 22, 24], ys: [0, 5, 10], izq: 30, der: 8, arr: 26, aba: 46, rx: "edad" });
    const N = conNotas(W, A, H.map(({ z, p }) => rec(P.X(z[0]), P.Y(z[3]), P.X(z[1]) - P.X(z[0]), P.Y(z[2]) - P.Y(z[3]), p > 0.5 ? C.claro : "none", filete)).join("") + usa.map(([x, y, q]) => circ(P.X(x), P.Y(y), 5, q ? C.muestra : C.poblacion, RAYA)).join("") + P.marco + txt(0, 14, "distancia en km. Negro: dejó el programa", { t: 14 }), {});
    s.pon(W, N.H, N.s);
    const k = m.valor(), a = fallas(usa, H), b = fallas(otros, H);
    nota.textContent = `Se equivoca en el ${pct(a)} de estos jóvenes y en el ${pct(b)} de otros 500. ${k === 0 ? "Sin divisiones dice que nadie lo deja." : k < 2 ? "Falta una pregunta más." : b - a > 0.09 ? "Las divisiones nuevas siguen a unos pocos casos y no sirven para otros." : "En lo celeste predice que lo dejan."}`;
  };
  c.dibuja(pinta);
};

/** El mapa de una tabla de tres por tres, a escala fija o agrandado. */
export const correspondencias: Figura = (c) => {
  const F: [string, number, number][] = [["Costa", -0.521, 0.13], ["Sierra", -0.006, -0.255], ["Selva", 0.527, 0.125]], K: [string, number, number][] = [["Redes", -0.304, 0.18], ["Televisión", -0.329, -0.28], ["Radio", 0.583, -0.006]]; let ajusta = "si";
  const s = svg(c.raiz, "Mapa de tres regiones y tres medios"), nota = dice(c.raiz);
  elige(c.raiz, [["si", "Escala ajustada"], ["no", "Escala fija"]] as const, ajusta, (v) => { ajusta = v; pinta(); }, "Escala del mapa");
  const m = mando(c.raiz, { rotulo: "Fuerza de la relación", min: 10, max: 100, paso: 10, valor: 100, formato: (v) => `${v} %`, alMover: () => pinta() });
  casos([m], [["Fuerte", [100]], ["Débil", [20]]]);
  const pinta = () => {
    const f = m.valor() / 100, t = ajusta === "si" ? 1 : f, W = s.ancho(), H = Math.min(360, W * 0.72), e = (W - 110) / 1.3, x0 = W * 0.47, y0 = H * 0.5, Q = (a: number, b: number): P2 => [x0 + a * t * e, y0 - b * t * e];
    const N = conNotas(W, H, lin([0, y0], [W, y0], C.tinta, 1.6, CORTADA) + lin([x0, 0], [x0, H], C.tinta, 1.6, CORTADA) + [...K.map((q) => [q, 0] as const), ...F.map((q) => [q, 1] as const)].map(([[n, a, b], fila]) => { const [x, y] = Q(a, b), abajo = b < 0, lado = n === "Sierra" ? 12 : n === "Costa" ? -12 : 0; return (fila ? rec(x - 7, y - 7, 14, 14, C.muestra, BORDE) : circ(x, y, 7.5, C.poblacion, filete)) + (t > 0.45 ? txt(x + lado, y + (lado ? 5 : abajo ? 26 : -14), n, { a: lado > 0 ? "start" : lado ? "end" : "middle", w: fila ? 600 : 500, halo: "var(--escena)" }) : ""); }).join(""), {});
    s.pon(W, N.H, N.s);
    const p = (b: number, q: number) => pct(b + (q - b) * f);
    nota.textContent = `En la costa usan redes ${p(0.4, 0.6)}; en la selva, radio ${p(0.35, 0.6)}. Los promedios son ${pct(0.4)} y ${pct(0.35)}. Inercia ${num(0.2157 * f * f, 3)}. ${f < 0.5 ? (ajusta === "si" ? "El mapa se ve igual que con una relación fuerte: hay que mirar la inercia." : "A escala fija se ve lo poco que se apartan del centro.") : "Cuadros: regiones. Círculos: medios."}`;
  };
  c.dibuja(pinta);
};

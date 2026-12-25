import { azar, normal, num, S2, suma, Sxy } from "../comun/numeros";
import { C, casos, circ, dice, elige, el, filete, lin, mando, quebrada, rec, svg, txt, type Figura, type P2 } from "./kit";
import { conNotas } from "./notas";
import { plano } from "./plano";

const CORTADA = 'stroke-dasharray="7 6"', BORDE = 'stroke="#fff" stroke-width="1.5"', suelo = (m: string) => m.replace(/(<line[^>]*>)<line[^>]*>/, "$1");
const gauss = (semilla: number, n: number) => { const r = azar(semilla); return Array.from({ length: n }, () => normal(r)); };
const media = (a: number[]) => suma(a) / a.length, cor = (a: number[], b: number[]) => { const v = S2(a) * S2(b); return v > 1e-12 ? Sxy(a, b) / Math.sqrt(v) : 0; };
/** Un azul más fuerte mientras mayor es u, de 0 a 1, sobre blanco. */
const tono = (x: number, y: number, w: number, h: number, u: number) => rec(x, y, w, h, C.poblacion) + rec(x, y, w, h, C.estimacion, `fill-opacity="${(0.06 + 0.94 * u).toFixed(2)}"`);

/** Los mismos treinta distritos con otros cortes de color. */
export const mapasCoropletas: Figura = (c) => {
  const X = gauss(17, 30).map((z, i) => { const f = Math.floor(i / 6), k = i % 6; return i === 21 ? 62 : Math.round(1 + Math.exp(1.6 + 0.45 * z + 0.12 * f + 0.05 * k)); }), O = [...X].sort((a, b) => a - b);
  let que = "iguales";
  const s = svg(c.raiz, "Mapa inventado de treinta distritos, pintado según su tasa"), nota = dice(c.raiz);
  elige(c.raiz, [["iguales", "Iguales"], ["cuantiles", "Cuantiles"], ["meta", "Según la meta"]] as const, que, (v) => { que = v; pinta(); }, "Cortes");
  const m = mando(c.raiz, { rotulo: "Colores", min: 3, max: 6, paso: 1, valor: 4, alMover: () => pinta() });
  const pinta = () => {
    const k = m.valor(), cortes = [...Array(k - 1)].map((_, i) => que === "iguales" ? O[0] + ((O[29] - O[0]) * (i + 1)) / k : que === "cuantiles" ? O[Math.floor((30 * (i + 1)) / k) - 1] + 0.5 : 5 * (i + 1) + 0.5), clase = (v: number) => cortes.filter((q) => v > q).length, cuenta = [...Array(k)].map((_, j) => X.filter((v) => clase(v) === j).length);
    const W = s.ancho(), a = Math.min(66, (W - 4) / 6), H = 5 * 44 + 92, w = Math.min(70, (W - 4) / k);
    const N = conNotas(W, H, X.map((v, i) => { const x = 2 + (i % 6) * a, y = 4 + Math.floor(i / 6) * 44, u = clase(v) / (k - 1); return tono(x, y, a - 3, 41, u) + txt(x + (a - 3) / 2, y + 26, v, { a: "middle", t: 14, color: u > 0.72 ? "#fff" : "#15171b" }); }).join("") + cuenta.map((n, j) => tono(2 + j * w, 252, w - 3, 16, j / (k - 1)) + txt(2 + j * w + (w - 3) / 2, 288, n, { a: "middle", t: 15, w: 600 })).join("") + txt(2, 242, "Distritos de cada color", { t: 14 }), {});
    s.pon(W, N.H, N.s);
    const vacios = cuenta.filter((n) => !n).length;
    nota.textContent = que === "iguales" ? `Un solo distrito, con 62 %, estira los cortes. ${cuenta[0]} de los 30 quedan en el color más claro${vacios ? ` y ${vacios === 1 ? "un color no se usa" : `${vacios} colores no se usan`}` : ""}.` : que === "cuantiles" ? `Cada color tiene unos ${num(30 / k, 0)} distritos. El de 62 % se ve igual que uno de ${O[30 - cuenta[k - 1]]} %.` : `Los cortes van de 5 en 5 puntos, desde la meta de 5 %. ${cuenta[0] === 0 ? "Ningún distrito la cumple." : cuenta[0] === 1 ? "Un distrito la cumple." : `${cuenta[0]} distritos la cumplen.`} Sirve para comparar años.`;
  };
  c.dibuja(pinta);
};

/** Las mismas manzanas agrupadas de varias formas. */
export const zonasTrazadas: Figura = (c) => {
  const Z = gauss(8, 32), X = Z.map((z, i) => Math.max(2, Math.min(78, Math.round(12 + 17 * Math.floor(i / 8) + 5 * z)))), GRUPO: Record<string, (f: number, k: number) => number> = { manzana: (f, k) => f * 8 + k, vertical: (_, k) => Math.floor(k / 2), horizontal: (f) => f, bloque: (f, k) => Math.floor(f / 2) * 2 + Math.floor(k / 4) };
  let que = "vertical";
  const s = svg(c.raiz, "Treinta y dos manzanas y las zonas que las agrupan"), nota = dice(c.raiz);
  elige(c.raiz, [["manzana", "Sin agrupar"], ["vertical", "De norte a sur"], ["horizontal", "De este a oeste"], ["bloque", "En bloques"]] as const, que, (v) => { que = v; pinta(); }, "Trazado de las zonas");
  const pinta = () => {
    const g = GRUPO[que], de = X.map((_, i) => g(Math.floor(i / 8), i % 8)), P = [...new Set(de)].map((z) => ({ z, i: X.map((_, i) => i).filter((i) => de[i] === z) })), prom = new Map(P.map(({ z, i }) => [z, media(i.map((j) => X[j]))])), W = s.ancho(), a = (W - 6) / 8, h = 54, H = 4 * h + 10;
    const N = conNotas(W, H, X.map((_, i) => { const x = 3 + (i % 8) * a, y = 4 + Math.floor(i / 8) * h; return tono(x, y, a, h, (prom.get(de[i])! - 5) / 70); }).join("") + P.map(({ z, i }) => { const f = i.map((j) => Math.floor(j / 8)), k = i.map((j) => j % 8), x0 = 3 + Math.min(...k) * a, y0 = 4 + Math.min(...f) * h, x1 = 3 + (Math.max(...k) + 1) * a, y1 = 4 + (Math.max(...f) + 1) * h, v = prom.get(z)!; return rec(x0, y0, x1 - x0, y1 - y0, "none", `stroke="${C.tinta}" stroke-width="${que === "manzana" ? 1.2 : 3}"`) + txt((x0 + x1) / 2, (y0 + y1) / 2 + 6, num(v, 0), { a: "middle", t: que === "manzana" ? 14 : 20, w: 600, color: (v - 5) / 70 > 0.72 ? "#fff" : "#15171b" }); }).join(""), {});
    s.pon(W, N.H, N.s);
    const m = [...prom.values()], total = S2(X) * 31, entre = suma(P.map(({ z, i }) => i.length * (prom.get(z)! - media(X)) ** 2));
    nota.textContent = `Promedio de la ciudad: ${num(media(X), 0)} % de hogares sin agua. Entre la zona mayor y la menor hay ${num(Math.max(...m) - Math.min(...m), 0)} puntos. ${que === "manzana" ? "Así está repartido de verdad: mejor en el norte, peor en el sur." : `El mapa deja ver ${num((100 * entre) / total, 0)} % de la variación entre manzanas.`}`;
  };
  c.dibuja(pinta);
};

/** Relación entre distritos y relación dentro de ellos. */
export const falaciaEcologica: Figura = (c) => {
  const Zx = gauss(2, 36), Ze = gauss(33, 36);
  const s = svg(c.raiz, "Personas de tres distritos y el promedio de cada distrito"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const md = mando(g, { rotulo: "Relación entre personas", min: -1, max: 1, paso: 0.1, valor: -0.8, formato: (v) => num(v, 1), alMover: () => pinta() }), me = mando(g, { rotulo: "Diferencia entre distritos", min: 0, max: 3, paso: 0.25, valor: 2, formato: (v) => num(v, 2), alMover: () => pinta() });
  casos([md, me], [["Signos contrarios", [-0.8, 2]], ["Igual signo", [0.8, 2]], ["Distritos iguales", [0.8, 0]]]);
  const pinta = () => {
    const b = md.valor(), d = me.valor(), D = [-1, 0, 1].map((k) => { const i = [...Array(12)].map((_, j) => (k + 1) * 12 + j), mx = media(i.map((j) => Zx[j])), xe = i.map((j) => Zx[j] - mx), e = i.map((j) => Ze[j]), me_ = media(e), y = xe.map((x, j) => b * x + 0.35 * (e[j] - me_)); return { mx: 5 + k * d, my: 5 + k * d, x: xe.map((x) => 5 + k * d + 0.8 * x), y: y.map((v) => 5 + k * d + 0.8 * v) }; });
    const W = s.ancho(), H = 320, P = plano(W, H, { x: [-0.5, 10.5], y: [-0.5, 10.5], izq: 14, der: 10, arr: 30, aba: 30, rx: "" }), corta = (v: number) => Math.max(-0.3, Math.min(10.3, v));
    const N = conNotas(W, H, txt(0, 14, "Negro: personas. Azul: promedio del distrito", { t: 14 }) + P.marco + txt(W - 10, H - 8, "años de estudio", { a: "end", t: 14 }) + txt(22, 44, "satisfacción", { t: 14 }) + D.map((q) => q.x.map((x, j) => circ(P.X(corta(x)), P.Y(corta(q.y[j])), 4.5, C.muestra)).join("") + lin([P.X(corta(q.mx - 1.3)), P.Y(corta(q.my - 1.3 * b))], [P.X(corta(q.mx + 1.3)), P.Y(corta(q.my + 1.3 * b))], C.tinta, 2.5)).join("") + (d ? quebrada(D.map((q): P2 => [P.X(q.mx), P.Y(q.my)]), C.estimacion, 4, CORTADA) : "") + D.map((q) => circ(P.X(q.mx), P.Y(q.my), 11, C.estimacion, BORDE)).join(""), {});
    s.pon(W, N.H, N.s);
    const todas = cor(D.flatMap((q) => q.x), D.flatMap((q) => q.y)), dentro = media(D.map((q) => cor(q.x, q.y)));
    nota.textContent = `Correlación entre distritos: ${d ? "1" : "no hay, son iguales"}. Dentro de cada uno: ${num(dentro, 2)}. Con todas las personas: ${num(todas, 2)}. ${!d ? "" : b < -0.05 ? "El mapa de distritos dice lo contrario de lo que pasa entre vecinos." : b > 0.05 ? "Aquí coinciden en el signo, y el mapa exagera la fuerza." : "Entre vecinos no hay relación, y el mapa muestra una perfecta."}`.trim();
  };
  c.dibuja(pinta);
};

/** Un mapa que se ordena poco a poco, y su índice frente a los que da el azar. */
export const moran: Figura = (c) => {
  const n = 64, V = [...Array(n)].map((_, i) => { const f = Math.floor(i / 8), k = i % 8; return [f > 0 ? i - 8 : -1, f < 7 ? i + 8 : -1, k > 0 ? i - 1 : -1, k < 7 ? i + 1 : -1].filter((j) => j >= 0); }), R = gauss(3, n), LISO = R.map((_, i) => { const f = Math.floor(i / 8), k = i % 8; return 2.6 * Math.exp(-((f - 5.2) ** 2 + (k - 2.2) ** 2) / 9) + 1.7 * Math.exp(-((f - 1) ** 2 + (k - 6.5) ** 2) / 5) - 0.9; });
  const I = (x: number[]) => { const m = media(x), z = x.map((v) => v - m); return suma(z.map((v, i) => v * media(V[i].map((j) => z[j])))) / suma(z.map((v) => v * v)); };
  const AZAR = (() => { const r = azar(77); return [...Array(400)].map(() => { const p = [...R]; for (let i = n - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [p[i], p[j]] = [p[j], p[i]]; } return I(p); }); })();
  const s = svg(c.raiz, "Mapa de sesenta y cuatro zonas y su índice de Moran"), nota = dice(c.raiz), m = mando(c.raiz, { rotulo: "Orden en el mapa", min: 0, max: 100, paso: 5, valor: 60, formato: (v) => `${v} %`, alMover: () => pinta() });
  casos([m], [["Al azar", [0]], ["Se nota poco", [35]], ["Se nota mucho", [100]]]);
  const pinta = () => {
    const u = m.valor() / 100, x = R.map((r, i) => (1 - u) * r + u * LISO[i]), o = [...x].sort((a, b) => a - b), W = s.ancho(), a = Math.min(34, (W - 4) / 8), x0 = (W - 8 * a) / 2, alto = 8 * a, H = alto + 150, P = plano(W, H, { x: [-0.5, 1], y: [0, 95], xs: [-0.5, 0, 0.5, 1], izq: 16, der: 14, arr: alto + 34, aba: 30 }), B = 45, h = Array(B).fill(0) as number[], v = I(x);
    AZAR.forEach((q) => { h[Math.floor(((q + 0.5) / 1.5) * B)]++; });
    const w = P.X(1.5 / B) - P.X(0);
    const N = conNotas(W, H, x.map((q, i) => tono(x0 + (i % 8) * a, 2 + Math.floor(i / 8) * a, a - 2, a - 2, o.indexOf(q) / (n - 1))).join("") + txt(0, alto + 24, "Blanco: índice en 400 mapas al azar. Azul: en este", { t: 14 }) + h.map((q, i) => (q ? rec(P.X(-0.5 + (1.5 * i) / B), P.Y(q), w, P.Y(0) - P.Y(q), C.poblacion, `stroke="${C.tinta}" stroke-width="1"`) : "")).join("") + suelo(P.marco) + lin([P.X(v), P.Y(0)], [P.X(v), P.Y(80)], C.estimacion, 4) + circ(P.X(v), P.Y(80), 8, C.estimacion, BORDE), {});
    s.pon(W, N.H, N.s);
    const p = AZAR.filter((q) => q >= v).length;
    nota.textContent = `El índice de este mapa es ${num(v, 2)}. Al barajar, ${p === 0 ? "ninguno de los 400 mapas llega" : p === 1 ? "uno de los 400 mapas llega" : `${p} de los 400 mapas llegan`} a tanto. ${p > 20 ? "Lo que el ojo ve aquí puede ser casualidad." : "Las zonas vecinas se parecen más de lo que da el azar."}`;
  };
  c.dibuja(pinta);
};

/** Un recorrido con cinco estaciones y el valor estimado en medio. */
export const interpolar: Figura = (c) => {
  const E: P2[] = [[8, 30], [24, 55], [37, 48], [66, 90], [90, 40]];
  const s = svg(c.raiz, "Lluvia estimada a lo largo de un camino con cinco estaciones"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const mp = mando(g, { rotulo: "Peso de lo cercano", letra: "p", min: 0, max: 6, paso: 0.5, valor: 2, formato: (v) => num(v, 1), alMover: () => pinta() }), mx = mando(g, { rotulo: "Lugar del caserío", min: 0, max: 100, paso: 1, valor: 50, formato: (v) => `km ${v}`, alMover: () => pinta() });
  casos([mp, mx], [["Todas igual", [0, 50]], ["El ejemplo", [2, 50]], ["Manda la más cercana", [6, 50]]]);
  const pinta = () => {
    const p = mp.valor(), f = (x: number) => { const t = E.find(([q]) => Math.abs(q - x) < 1e-9); if (t) return t[1]; const w = E.map(([q]) => Math.abs(q - x) ** -p); return suma(w.map((v, i) => v * E[i][1])) / suma(w); }, x = mx.valor(), W = s.ancho(), H = 290, P = plano(W, H, { x: [0, 100], y: [0, 108], xs: [0, 25, 50, 75, 100], ys: [0, 50, 100], izq: 36, der: 14, arr: 30, aba: 46, rx: "kilómetros" }), cerca = E.reduce((a, e) => (Math.abs(e[0] - x) < Math.abs(a[0] - x) ? e : a), E[0]);
    const N = conNotas(W, H, txt(0, 14, "Negro: estaciones, en mm. Azul: lo estimado", { t: 14 }) + P.marco + quebrada([...Array(401)].map((_, i): P2 => [P.X(i / 4), P.Y(f(i / 4))]), C.estimacion, 4) + lin([P.X(x), P.Y(0)], [P.X(x), P.Y(f(x))], C.estimacion, 2, CORTADA) + E.map(([a, b]) => circ(P.X(a), P.Y(b), 7, C.muestra, BORDE)).join("") + circ(P.X(x), P.Y(f(x)), 9, C.poblacion, filete), {});
    s.pon(W, N.H, N.s);
    const d = Math.abs(cerca[0] - x);
    nota.textContent = d === 0 ? `Aquí hay una estación: se usa su medida, ${cerca[1]} mm.` : `En el km ${x} se estiman ${num(f(x), 0)} mm. La estación más cercana está a ${d} km y midió ${cerca[1]}. ${p === 0 ? "Con cero, la distancia no cuenta y todo da el promedio." : p >= 5 ? "El mapa queda en escalones: cada lugar copia a su estación." : "Entre estaciones, el valor vuelve hacia el promedio."}`;
  };
  c.dibuja(pinta);
};

/** Caseríos, una posta y el lugar de la segunda. */
export const accesoServicios: Figura = (c) => {
  const K: [number, number, number][] = [[2, 3, 900], [3.4, 2, 450], [1.4, 5, 300], [4.6, 4, 350], [7.4, 2, 500], [8.6, 3.2, 650], [9.6, 1.6, 250], [6.4, 6.6, 150], [9.2, 7.4, 120], [12.6, 5.4, 200], [13.4, 6.8, 180], [12, 7.6, 110]], total = suma(K.map((k) => k[2])), OTRA: Record<string, P2 | null> = { no: null, centro: [8.6, 2.6], lejos: [12.7, 6.6] };
  let que = "no";
  const s = svg(c.raiz, "Caseríos según su población y tiempo a pie hasta una posta"), nota = dice(c.raiz);
  elige(c.raiz, [["no", "Una posta"], ["centro", "Otra donde hay más gente"], ["lejos", "Otra en lo más lejano"]] as const, que, (v) => { que = v; pinta(); }, "Postas");
  const m = mando(c.raiz, { rotulo: "Tiempo máximo a pie", min: 30, max: 180, paso: 15, valor: 60, formato: (v) => `${v} min`, alMover: () => pinta() });
  const pinta = () => {
    const S: P2[] = [[2.6, 3.4], ...(OTRA[que] ? [OTRA[que]!] : [])], t = K.map(([x, y]) => (Math.min(...S.map((q) => Math.hypot(x - q[0], y - q[1]))) * 1.4 * 60) / 4), ok = t.map((v) => v <= m.valor()), W = s.ancho(), e = (W - 24) / 14.5, H = 9 * e + 40, X = (x: number) => 12 + x * e, Y = (y: number) => 30 + y * e;
    const N = conNotas(W, H, txt(0, 14, "Azul: llegan a tiempo. Blanco: no", { t: 14 }) + rec(1, 24, W - 2, H - 28, "none", `stroke="${C.tinta}" stroke-width="1.5"`) + K.map(([x, y, g], i) => circ(X(x), Y(y), Math.sqrt(g) * 0.62 * Math.min(1.3, e / 24), ok[i] ? C.estimacion : C.poblacion, ok[i] ? BORDE : filete)).join("") + S.map(([x, y]) => rec(X(x) - 10, Y(y) - 10, 20, 20, C.tinta, BORDE) + lin([X(x) - 6, Y(y)], [X(x) + 6, Y(y)], "#fff", 3.5) + lin([X(x), Y(y) - 6], [X(x), Y(y) + 6], "#fff", 3.5)).join(""), {});
    s.pon(W, N.H, N.s);
    const g = suma(K.filter((_, i) => ok[i]).map((k) => k[2])), peor = Math.max(...t);
    nota.textContent = `Llega a tiempo el ${num((100 * g) / total, 0)} % de la gente: ${g} de ${total} personas, en ${ok.filter(Boolean).length} de 12 caseríos. El que está peor camina ${num(peor / 60, 1)} horas. ${que === "centro" ? "Es la que acerca a más gente." : que === "lejos" ? "Es la que acerca a quienes estaban peor." : ""}`.trim();
  };
  c.dibuja(pinta);
};

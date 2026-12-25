import { azar, normal, num, suma } from "../comun/numeros";
import { C, casos, circ, dice, elige, el, filete, lin, mando, quebrada, real, rec, svg, txt, type Figura, type P2 } from "./kit";
import { conNotas } from "./notas";
import { plano } from "./plano";

const suelo = (m: string) => m.replace(/(<line[^>]*>)<line[^>]*>/, "$1"), BORDE = 'stroke="#fff" stroke-width="1.5"';
const TINTAS = [C.poblacion, C.claro, "#5f80ba", C.estimacion];

/** Cuatro hogares: una fila por hogar o una por persona. */
export const formatoLargo: Figura = (c) => {
  let que = "ancho";
  const s = svg(c.raiz, "Tabla de cuatro hogares y su tamaño promedio"), nota = dice(c.raiz);
  elige(c.raiz, [["ancho", "Una fila por hogar"], ["largo", "Una fila por persona"]] as const, que, (v) => { que = v; pinta(); }, "Formato");
  const m = mando(c.raiz, { rotulo: "Personas en el hogar más grande", min: 4, max: 12, paso: 1, valor: 8, alMover: () => pinta() });
  const pinta = () => {
    const T = [1, 3, 4, m.valor()], W = s.ancho(), filas = que === "ancho" ? T.map((_, i) => i) : T.flatMap((t, i) => Array(t).fill(i) as number[]), a = Math.min(17, 300 / filas.length), alto = que === "ancho" ? 30 : a, x0 = 74, w = W - x0 - 8, prom = suma(filas.map((i) => T[i])) / filas.length, H = 26 + filas.length * alto + 62, X = (v: number) => x0 + (v / 12) * w, y1 = 26 + filas.length * alto;
    const N = conNotas(W, H, txt(0, 14, "Fila", { t: 14 }) + txt(x0, 14, "Tamaño del hogar", { t: 14 }) + filas.map((i, k) => { const y = 24 + k * alto, primera = k === 0 || filas[k - 1] !== i; return (primera ? txt(0, y + Math.min(alto, 18) - 3, `hogar ${"ABCD"[i]}`, { t: 14 }) : "") + rec(x0, y, X(T[i]) - x0, Math.max(3, alto - 3), TINTAS[i], `stroke="${C.tinta}" stroke-width="1"`); }).join("") + lin([X(prom), 20], [X(prom), y1 + 10], "#fff", 7) + lin([X(prom), 20], [X(prom), y1 + 10], C.estimacion, 4) + txt(Math.max(x0 + 40, Math.min(W - 70, X(prom))), y1 + 30, `promedio ${num(prom, 2)}`, { a: "middle", t: 16, w: 600 }), {});
    s.pon(W, N.H, N.s);
    const h = suma(T) / 4, p = suma(T.map((t) => t * t)) / suma(T);
    nota.textContent = que === "ancho" ? `Son 4 filas. El hogar promedio tiene ${num(h, 2)} personas.` : `Son ${filas.length} filas. El hogar más grande cuenta ${T[3]} veces, y el promedio sube de ${num(h, 2)} a ${num(p, 2)}: es el tamaño visto desde las personas.`;
  };
  c.dibuja(pinta);
};

/** Dos tablas pequeñas y las filas que salen al unirlas. */
export const unirBases: Figura = (c) => {
  const s = svg(c.raiz, "Dos tablas unidas por distrito y las filas que resultan"), nota = dice(c.raiz), E: [string, number][] = [["Ate", 10], ["Ate", 20], ["Lince", 30], ["Surco", 40]];
  let que = "todas";
  elige(c.raiz, [["todas", "Conservar las encuestas"], ["dos", "Solo las que coinciden"]] as const, que, (v) => { que = v; pinta(); }, "Clase de unión");
  const g = el("div", "mandos", "", c.raiz), ma = mando(g, { rotulo: "Veces que está Ate", min: 0, max: 3, paso: 1, valor: 1, alMover: () => pinta() }), ml = mando(g, { rotulo: "Veces que está Lince", min: 0, max: 3, paso: 1, valor: 1, alMover: () => pinta() });
  casos([ma, ml], [["Todo en orden", [1, 1]], ["Ate repetido", [2, 1]], ["Falta Ate", [0, 1]], ["Falta uno y se repite otro", [0, 3]]]);
  const pinta = () => {
    const B: Record<string, number> = { Ate: ma.valor(), Lince: ml.valor(), Surco: 1 }, D = Object.entries(B).flatMap(([k, n]) => Array(n).fill(k) as string[]);
    const S = E.flatMap(([k, v]) => B[k] ? (Array(B[k]).fill([k, v, true]) as [string, number, boolean][]) : que === "todas" ? [[k, v, false] as [string, number, boolean]] : []), W = s.ancho(), h = 27, col = Math.min(128, (W - 60) / 2), x2 = W - col - 2, y0 = 26, alto = Math.max(E.length, D.length) * h, H = y0 + alto + 40 + Math.max(4, Math.ceil(S.length / 2)) * h + 8, tinta = (k: string) => ({ Ate: "#fff", Lince: C.claro, Surco: C.estimacion })[k]!, letra = (k: string) => (k === "Surco" ? "#fff" : C.tinta);
    const y3 = y0 + alto + 38, w3 = (W - 12) / 2;
    const fila = (x: number, y: number, w: number, k: string, b: string) => rec(x, y, w, h - 4, tinta(k), `stroke="${C.tinta}" stroke-width="1"`) + txt(x + 8, y + 17, k, { t: 14, color: letra(k) }) + (b ? txt(x + w - 8, y + 17, b, { a: "end", t: 14, color: letra(k) }) : "");
    const nd: Record<string, number> = {};
    const N = conNotas(W, H, txt(0, 15, "Encuestas y gasto", { t: 14 }) + txt(x2, 15, "Distritos", { t: 14 }) + E.flatMap(([k], i) => D.map((q, j) => (q === k ? lin([col + 2, y0 + i * h + 11], [x2 - 2, y0 + j * h + 11], C.tinta, 2) : ""))).join("") + E.map(([k, v], i) => fila(1, y0 + i * h, col, k, String(v))).join("") + D.map((k, j) => fila(x2, y0 + j * h, col, k, "")).join("") + txt(0, y3 - 10, "Resultado", { t: 14, w: 600 }) + S.map(([k, v, hay], i) => { const id = `${k}${v}`; nd[id] = (nd[id] ?? 0) + 1; return fila(1 + (i % 2) * (w3 + 10), y3 + Math.floor(i / 2) * h, w3, k + (hay ? (nd[id] > 1 ? " (repetida)" : "") : " (sin datos)"), String(v)); }).join(""), {});
    s.pon(W, N.H, N.s);
    const t = suma(S.map((q) => q[1])), dist = new Set(S.map((q) => q[1])).size, falta = E.filter(([k]) => !B[k]).length;
    nota.textContent = `Había 4 encuestas y ahora ${S.length === 1 ? "queda 1 fila" : `hay ${S.length} filas`}. El gasto total era 100 y ahora suma ${t}. ${S.length === 4 && dist < 4 ? "El número de filas es el mismo, y no las mismas: dos encuestas se perdieron y otra se repitió." : S.length > 4 && dist < 4 ? "Unas se repiten y otras se perdieron." : S.length > 4 ? "Las encuestas se repiten porque su distrito está más de una vez." : falta && que === "todas" ? `${falta === 1 ? "Una quedó" : `${falta} quedaron`} sin datos del distrito.` : S.length < 4 ? "Las que no encontraron su distrito desaparecieron." : "Cada encuesta encontró un solo distrito."}`;
  };
  c.dibuja(pinta);
};

/** Parejas que coinciden por azar, según el tamaño de la base. */
export const duplicados: Figura = (c) => {
  const D: Record<string, [number, string]> = { sexo: [43800, "sexo y fecha de nacimiento"], distrito: [43800 * 40, "sexo, fecha y distrito"], apellido: [43800 * 40 * 200, "sexo, fecha, distrito y apellido"] };
  let que = "sexo";
  const s = svg(c.raiz, "Parejas iguales por azar según las personas en la base"), nota = dice(c.raiz);
  elige(c.raiz, [["sexo", "Sexo y fecha"], ["distrito", "Más el distrito"], ["apellido", "Más el apellido"]] as const, que, (v) => { que = v; pinta(); }, "Datos que se comparan");
  const m = mando(c.raiz, { rotulo: "Personas en la base", min: 100, max: 5000, paso: 100, valor: 2000, alMover: () => pinta() });
  const pinta = () => {
    const [d, cuales] = D[que], f = (n: number) => (n * (n - 1)) / 2 / d, n = m.valor(), W = s.ancho(), H = 290, P = plano(W, H, { x: [0, 5000], y: [0, 300], xs: [0, 2500, 5000], ys: [0, 100, 200, 300], izq: 42, der: 18, arr: 30, aba: 46, rx: "personas en la base" }), v = f(n);
    const N = conNotas(W, H, txt(0, 14, "Parejas iguales sin que nadie esté repetido", { t: 14 }) + P.marco + quebrada([...Array(101)].map((_, i): P2 => [P.X(50 * i), P.Y(f(50 * i))]), C.estimacion, 4) + lin([P.X(n), P.Y(0)], [P.X(n), P.Y(v)], C.tinta, 2, 'stroke-dasharray="7 6"') + circ(P.X(n), P.Y(v), 9, C.estimacion, BORDE), {});
    s.pon(W, N.H, N.s);
    nota.textContent = `Entre ${n} personas distintas, comparando ${cuales}, se esperan ${v < 0.1 ? "casi cero" : num(v, v < 10 ? 1 : 0)} parejas iguales. ${v >= 1 ? "Borrarlas quitaría a personas reales." : "Si aparece una, vale la pena mirarla."}`;
  };
  c.dibuja(pinta);
};

/** Peso de cada dato en el enlace de dos registros. */
export const enlazarRegistros: Figura = (c) => {
  const D = [["Apellido", 0.95, 0.01], ["Año de nacimiento", 0.96, 0.02], ["Sexo", 0.99, 0.5], ["Distrito", 0.9, 0.05]] as const, si = [true, true, true, false];
  const s = svg(c.raiz, "Pesos a favor y en contra de que dos registros sean la misma persona"), nota = dice(c.raiz), g = el("div", "fila", "", c.raiz);
  g.setAttribute("role", "group"); g.setAttribute("aria-label", "Datos que coinciden");
  D.forEach(([n], i) => { const b = el("button", "boton", n, g); b.type = "button"; const pon = () => b.setAttribute("aria-pressed", String(si[i])); pon(); b.addEventListener("click", () => { si[i] = !si[i]; pon(); pinta(); }); });
  const m = mando(c.raiz, { rotulo: "Personas en el padrón", min: 0, max: 4, paso: 1, valor: 1, formato: (v) => String([100, 1000, 10000, 100000, 1000000][v]).replace(/(\d)(?=(\d{3})+$)/g, "$1 "), alMover: () => pinta() });
  const pinta = () => {
    const R = 100 * 10 ** m.valor(), pesos = [-Math.log2(R - 1), ...D.map(([, a, b], i) => Math.log2(si[i] ? a / b : (1 - a) / (1 - b)))], total = suma(pesos), p = 1 / (1 + 2 ** -total), W = s.ancho(), y0 = 34, h = 46, H = y0 + 5 * h + 84, X = (v: number) => W / 2 + (v / 34) * (W / 2 - 8);
    let x = 0;
    const barras = pesos.map((v, i) => { const a = x; x += v; const y = y0 + i * h + 18; return txt(0, y - 4, i ? `${D[i - 1][0]}: ${si[i - 1] ? "coincide" : "no coincide"}` : "Antes de comparar", { t: 14 }) + rec(X(Math.min(a, x)), y + 2, Math.max(2, Math.abs(X(x) - X(a))), 17, v > 0 ? C.estimacion : C.tinta); }).join("");
    const yb = y0 + 5 * h + 30;
    const N = conNotas(W, H, txt(0, 14, "En contra", { t: 14 }) + txt(W, 14, "A favor", { a: "end", t: 14 }) + lin([X(0), 22], [X(0), y0 + 5 * h], C.tinta, 1.5) + barras + txt(0, yb - 8, "Probabilidad de ser la misma persona", { t: 14 }) + rec(1, yb, W - 2, 24, C.poblacion, filete) + rec(1, yb, (W - 2) * p, 24, C.estimacion, filete), {});
    s.pon(W, N.H, N.s);
    nota.textContent = `Probabilidad: ${p > 0.9995 ? "más de 99.9" : p < 0.0005 ? "menos de 0.1" : num(100 * p, 1)} %. ${p > 0.95 ? "Se acepta como la misma persona." : p > 0.2 ? "Es una pareja dudosa y se revisa a mano." : "Con esto no alcanza: se toman como distintas."}`;
  };
  c.dibuja(pinta);
};

/** Un código de no respuesta que entra al promedio. */
export const codigosEspeciales: Figura = (c) => {
  const r = azar(12), X = [...Array(200)].map(() => Math.round(Math.max(18, Math.min(75, 40 + 11 * normal(r))))), bien = suma(X) / 200;
  let K = 99;
  const s = svg(c.raiz, "Edades de una encuesta y el promedio con un código mezclado"), nota = dice(c.raiz);
  elige(c.raiz, [["99", "Código 99"], ["999", "Código 999"], ["-1", "Código −1"]] as const, "99", (v) => { K = +v; pinta(); }, "Código de no sabe");
  const m = mando(c.raiz, { rotulo: "Personas que no dicen su edad", min: 0, max: 10, paso: 1, valor: 5, formato: (v) => `${v} %`, alMover: () => pinta() });
  const pinta = () => {
    const q = m.valor() / 100, mal = (1 - q) * bien + q * K, W = s.ancho(), H = 280, B = 5, h = Array(21).fill(0) as number[], P = plano(W, H, { x: [-5, 140], y: [0, 48], xs: [0, 50, 100], izq: 10, der: 10, arr: 54, aba: 46, rx: "edad en la base" });
    X.forEach((v) => { h[Math.floor(v / B)]++; });
    const ancho = P.X(B) - P.X(0) - 1, xk = K === 999 ? 128 : K;
    const N = conNotas(W, H, txt(0, 14, "Rojo: promedio real. Azul: el que calcula el programa", { t: 14 }) + suelo(P.marco) + h.map((n, i) => (n ? rec(P.X(i * B), P.Y(n), ancho, P.Y(0) - P.Y(n), C.poblacion, `stroke="${C.tinta}" stroke-width="1"`) : "")).join("") + (q ? rec(P.X(xk) - 5, P.Y(200 * q), 10, P.Y(0) - P.Y(200 * q), C.muestra) + txt(P.X(xk), P.Y(200 * q) - 7, K === -1 ? "−1" : K, { a: K === -1 ? "start" : "middle", t: 14, w: 600 }) : "") + real([P.X(bien), P.Y(0)], [P.X(bien), 34]) + (q ? lin([P.X(mal), P.Y(0)], [P.X(mal), 34], "#fff", 7) + lin([P.X(mal), P.Y(0)], [P.X(mal), 34], C.estimacion, 4) : ""), {});
    s.pon(W, N.H, N.s);
    const d = Math.abs(mal - bien);
    nota.textContent = !q ? `El promedio es ${num(bien, 1)} años y no hay nada que limpiar.` : `El promedio real es ${num(bien, 1)} y el programa calcula ${num(mal, 1)}. ${d > 12 ? "Un número tan raro se descubre enseguida." : "La diferencia es pequeña y nadie la va a notar en el informe."}`;
  };
  c.dibuja(pinta);
};

/** Cien cuestionarios y los que llevan algún error. */
export const digitacion: Figura = (c) => {
  const s = svg(c.raiz, "Cien cuestionarios digitados, según sus errores"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const me = mando(g, { rotulo: "Errores por 10 000 datos", min: 0, max: 200, paso: 1, valor: 29, alMover: () => pinta() }), mm = mando(g, { rotulo: "Datos por cuestionario", min: 10, max: 300, paso: 10, valor: 80, alMover: () => pinta() });
  casos([me, mm], [["Una digitación", [29, 80]], ["Dos digitaciones", [14, 80]], ["1 % por dato", [100, 100]]]);
  const U = (() => { const r = azar(21); return [...Array(100)].map(() => r()); })();
  const pinta = () => {
    const e = me.valor() / 1e4, n = mm.valor(), cuantos = (u: number) => { let k = 0, p = (1 - e) ** n, t = p; while (u > t && k < 12) { k++; p *= (e / (1 - e)) * ((n - k + 1) / k); t += p; } return k; }, K = U.map(cuantos), W = s.ancho(), a = Math.min(34, (W - 4) / 10), x0 = (W - 10 * a) / 2, alto = Math.min(a, 30), H = 28 + 10 * alto + 6;
    const N = conNotas(W, H, txt(0, 14, "Blanco: sin error. Negro: errores que lleva", { t: 14 }) + K.map((k, i) => { const x = x0 + (i % 10) * a, y = 26 + Math.floor(i / 10) * alto; return rec(x + 1, y, a - 4, alto - 4, k ? C.muestra : C.poblacion, `stroke="${C.tinta}" stroke-width="1"`) + (k ? txt(x + a / 2 - 1, y + alto / 2 + 3, k, { a: "middle", t: 14, w: 600, color: "#fff" }) : ""); }).join(""), {});
    s.pon(W, N.H, N.s);
    const p = 1 - (1 - e) ** n;
    nota.textContent = e ? `Se espera que ${num(100 * p, 1)} % de los cuestionarios lleve algún error. En estos 100 hay ${K.filter(Boolean).length}, con ${suma(K)} datos mal escritos de ${100 * n}.` : "Sin errores por dato, todos los cuestionarios están bien. Con personas digitando no ocurre.";
  };
  c.dibuja(pinta);
};

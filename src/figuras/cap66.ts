import { azar, num, suma } from "../comun/numeros";
import { C, casos, circ, dice, elige, el, filete, lin, mando, pol, quebrada, rec, svg, txt, type Figura, type P2 } from "./kit";
import { conNotas } from "./notas";

const CORTADA = 'stroke-dasharray="7 6"', BORDE = 'stroke="#fff" stroke-width="1.5"', NEGRO = "#15171b";
const momios = (p: number) => p / (1 - p), prob = (o: number) => o / (1 + o), prom = (v: number[]) => suma(v) / v.length;
const normal = (r: () => number) => Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(2 * Math.PI * r());
/** Barra con su rótulo arriba y su número al final, por dentro si no cabe fuera. */
const barra = (y: number, t: string, v: number, max: number, W: number, color: string, dato: string) => {
  const w = Math.max(3, (v / max) * W), dentro = w > W - 80;
  return txt(0, y, t, { t: 14 }) + rec(0, y + 7, w, 28, color, color === C.poblacion ? filete : "") + txt(dentro ? w - 8 : w + 8, y + 27, dato, { a: dentro ? "end" : "start", t: 16, w: 600, ...(dentro ? { color: color === C.poblacion || color === C.claro ? NEGRO : "#fff" } : {}) });
};

/** El error de cuatro modelos, contra decir el promedio y contra la regresión. */
export const compararSimple: Figura = (c) => {
  const s = svg(c.raiz, "Error de tres modelos con datos que no vieron"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const ms = mando(g, { rotulo: "Error de la regresión", min: 40, max: 100, paso: 1, valor: 64, alMover: () => pinta() }), mc = mando(g, { rotulo: "Error del modelo complejo", min: 30, max: 100, paso: 1, valor: 61, alMover: () => pinta() });
  casos([ms, mc], [["El ejemplo", [64, 61]], ["Ventaja grande", [80, 45]], ["Pierde el complejo", [64, 72]]]);
  const pinta = () => {
    const a = ms.valor(), b = mc.valor(), W = s.ancho(), H = 172;
    const N = conNotas(W, H, barra(14, "Decir siempre el promedio", 100, 100, W, C.poblacion, "100") + barra(72, "Regresión con cinco variables", a, 100, W, C.muestra, num(a)) + barra(130, "Modelo complejo, con 200 variables", b, 100, W, C.estimacion, num(b)), {});
    s.pon(W, N.H, N.s);
    nota.textContent = `El modelo complejo quita ${num(100 - b, 0)} % del error frente a decir el promedio. Frente a la regresión, ${b < a ? `quita solo ${num(100 * (1 - b / a), 0)} %`.replace("solo ", a - b > 15 ? "" : "solo ") : b === a ? "nada" : "se equivoca más"}.`;
  };
  c.dibuja(pinta);
};

/** Varianza del promedio según cuántos árboles y cuánto se parecen. */
export const bosque: Figura = (c) => {
  const s = svg(c.raiz, "Varianza del bosque según el número de árboles"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const mr = mando(g, { rotulo: "Parecido entre árboles", letra: "ρ", min: 0, max: 0.9, paso: 0.05, valor: 0.6, formato: (v) => num(v, 2), alMover: () => pinta() }), mb = mando(g, { rotulo: "Árboles", letra: "B", min: 1, max: 50, paso: 1, valor: 10, alMover: () => pinta() });
  casos([mr, mb], [["Todas las variables", [0.6, 10]], ["Pocas al azar", [0.2, 10]], ["Más árboles", [0.6, 50]]]);
  const pinta = () => {
    const r = mr.valor(), B = mb.valor(), v = (b: number) => 100 * (r + (1 - r) / b), W = s.ancho(), H = 296, x0 = 48, X = (b: number) => x0 + 10 + ((b - 1) / 49) * (W - x0 - 20), Y = (t: number) => 254 - t * 2.2;
    const N = conNotas(W, H, txt(0, 14, "Varianza, en % de la de un árbol", { t: 14 }) + rec(x0, 24, W - x0, 230, C.poblacion) + [0, 50, 100].map((t) => txt(x0 - 6, Y(t) + 5, `${t} %`, { a: "end", t: 14 })).join("") + [1, 10, 20, 30, 40, 50].map((b) => txt(X(b), 272, b, { a: "middle", t: 14 })).join("") + txt(W, 291, "árboles", { a: "end", t: 14 })
      + lin([x0, Y(100 * r)], [W, Y(100 * r)], NEGRO, 3, CORTADA) + quebrada([...Array(99)].map((_, i): P2 => [X(1 + i / 2), Y(v(1 + i / 2))]), C.estimacion, 4) + circ(X(B), Y(v(B)), 8, C.estimacion, BORDE), {});
    s.pon(W, N.H, N.s);
    nota.textContent = `Con ${B} ${B === 1 ? "árbol queda toda la varianza" : `árboles queda el ${num(v(B), 0)} %`}. La línea de trazos es lo mínimo posible: ${num(100 * r, 0)} %, lo que los árboles comparten.`;
  };
  c.dibuja(pinta);
};

/** Árboles de una pregunta, uno detrás de otro, con puntos usados y apartados. */
export const impulso: Figura = (c) => {
  const r = azar(21), real = (x: number) => 25 + 45 / (1 + Math.exp(-(x - 5) * 1.6)), P = [...Array(44)].map((_, i) => { const x = 0.3 + (9.4 * i) / 43; return { x, y: real(x) + 9 * normal(r), usa: i % 2 === 0 }; }), U = P.filter((p) => p.usa), A = P.filter((p) => !p.usa);
  const s = svg(c.raiz, "Puntaje según horas, con la predicción de los árboles sumados"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const mt = mando(g, { rotulo: "Tasa de aprendizaje", letra: "η", min: 0.1, max: 1, paso: 0.1, valor: 0.5, formato: (v) => num(v, 1), alMover: () => pinta() }), mn = mando(g, { rotulo: "Árboles", min: 0, max: 60, paso: 1, valor: 2, alMover: () => pinta() });
  casos([mt, mn], [["Dos árboles", [0.5, 2]], ["Ocho árboles", [0.5, 8]], ["Demasiados", [1, 60]]]);
  const pinta = () => {
    const eta = mt.valor(), n = mn.valor(), base = prom(U.map((u) => u.y)), T: [number, number, number][] = [];
    const f = (x: number) => base + suma(T.map(([k, a, b]) => eta * (x < k ? a : b)));
    for (let t = 0; t < n; t++) {
      const R = U.map((u) => u.y - f(u.x)); let mejor: [number, number, number, number] = [Infinity, 0, 0, 0];
      for (let k = 1; k < U.length; k++) { const a = prom(R.slice(0, k)), b = prom(R.slice(k)), e = suma(R.map((v, i) => (v - (i < k ? a : b)) ** 2)); if (e < mejor[0]) mejor = [e, (U[k - 1].x + U[k].x) / 2, a, b]; }
      T.push([mejor[1], mejor[2], mejor[3]]);
    }
    const err = (q: typeof P) => Math.sqrt(prom(q.map((p) => (p.y - f(p.x)) ** 2))), W = s.ancho(), H = 312, X = (x: number) => (x / 10) * W, Y = (y: number) => 262 - (y / 100) * 230;
    const linea = [...Array(201)].map((_, i): P2 => [X(i / 20), Y(f(i / 20))]);
    const N = conNotas(W, H, circ(7, 9, 5, C.muestra) + txt(18, 14, "usados", { t: 14 }) + circ(91, 9, 5, C.poblacion, filete) + txt(102, 14, "apartados", { t: 14 }) + rec(0, 32, W, 230, C.poblacion) + quebrada(linea, C.estimacion, 4) + P.map((p) => circ(X(p.x), Y(p.y), 5, p.usa ? C.muestra : C.poblacion, p.usa ? BORDE : filete)).join("") + txt(W, 280, "horas de estudio", { a: "end", t: 14 }) + txt(0, 306, `Error: ${num(err(U), 1)} usados, ${num(err(A), 1)} apartados`, { t: 15, w: 600 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = n === 0 ? "Sin árboles, la predicción es el promedio para todos." : err(A) - err(U) > 4 ? "La escalera ya persigue cada punto que usó. Con los apartados se equivoca mucho más." : `Cada árbol agrega un escalón. Con los puntos apartados, el error es ${num(err(A), 1)}.`;
  };
  c.dibuja(pinta);
};

/** Lo que dice un modelo hecho con una base balanceada. */
export const resultadoRaro: Figura = (c) => {
  const s = svg(c.raiz, "Probabilidad real y la que dice un modelo balanceado"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const mb = mando(g, { rotulo: "Casos con fraude", min: 1, max: 50, paso: 1, valor: 2, formato: (v) => `${v} %`, alMover: () => pinta() }), mp = mando(g, { rotulo: "Probabilidad de este reclamo", min: 1, max: 90, paso: 1, valor: 10, formato: (v) => `${v} %`, alMover: () => pinta() });
  casos([mb, mp], [["El ejemplo", [2, 10]], ["Un reclamo común", [2, 2]], ["No es raro", [40, 50]]]);
  const pinta = () => {
    const b = mb.valor() / 100, p = mp.valor() / 100, k = (1 - b) / b, q = prob(momios(p) * k), W = s.ancho(), H = 278, x0 = 48, L = W - x0, X = (v: number) => x0 + v * L, Y = (v: number) => 236 - v * 210;
    const N = conNotas(W, H, txt(0, 14, "Lo que dice el modelo balanceado", { t: 14 }) + rec(x0, 26, L, 210, C.poblacion) + [0, 0.5, 1].map((v) => txt(x0 - 6, Y(v) + 5, `${100 * v} %`, { a: "end", t: 14 }) + txt(X(v), 254, `${100 * v} %`, { a: v === 1 ? "end" : v ? "middle" : "start", t: 14 })).join("") + txt(W, 273, "probabilidad real", { a: "end", t: 14 })
      + lin([X(0), Y(0)], [X(1), Y(1)], NEGRO, 2, CORTADA) + quebrada([...Array(101)].map((_, i): P2 => { const u = (i / 100) ** 2; return [X(u), Y(u === 1 ? 1 : prob(momios(u) * k))]; }), C.estimacion, 4) + lin([X(p), Y(p)], [X(p), Y(q)], C.real, 4) + circ(X(p), Y(p), 7, C.muestra, BORDE) + circ(X(p), Y(q), 8, C.estimacion, BORDE), {});
    s.pon(W, N.H, N.s);
    nota.textContent = `La probabilidad real es ${num(100 * p, 0)} % y el modelo balanceado dice ${num(100 * q, 0)} %. ${b === 0.5 ? "Con mitad y mitad no hay nada que inflar." : `Su corte de 50 % equivale a ${num(100 * b, 0)} % de verdad.`}`;
  };
  c.dibuja(pinta);
};

/** Lo predicho contra lo ocurrido, y un número que lo corrige. */
export const calibrarModelo: Figura = (c) => {
  const s = svg(c.raiz, "Lo que ocurrió según lo que dijo el modelo, por grupos"), nota = dice(c.raiz), m = mando(c.raiz, { rotulo: "Corrección de los momios", min: 0.2, max: 2, paso: 0.05, valor: 1, formato: (v) => num(v, 2), alMover: () => pinta() }), G = [0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9];
  casos([m], [["Sin corregir", [1]], ["Corregido", [0.5]], ["Se pasó", [0.25]]]);
  const pinta = () => {
    const k = m.valor(), W = Math.min(s.ancho(), 440), H = 312, x0 = 48, L = W - x0, X = (v: number) => x0 + v * L, Y = (v: number) => 268 - v * 240, P = G.map((p) => [prob(momios(p) * k), prob(momios(p) * 0.5)]), e = prom(P.map(([a]) => a)), o = prom(P.map(([, b]) => b));
    const N = conNotas(W, H, txt(0, 14, "Ocurrió", { t: 14 }) + rec(x0, 28, L, 240, C.poblacion) + [0, 0.5, 1].map((v) => txt(x0 - 6, Y(v) + 5, `${100 * v} %`, { a: "end", t: 14 }) + txt(X(v), 286, `${100 * v} %`, { a: v === 1 ? "end" : v ? "middle" : "start", t: 14 })).join("") + txt(W, 306, "dijo el modelo", { a: "end", t: 14 }) + lin([X(0), Y(0)], [X(1), Y(1)], NEGRO, 3, CORTADA) + quebrada(P.map(([a, b]): P2 => [X(a), Y(b)]), C.estimacion, 3) + P.map(([a, b]) => circ(X(a), Y(b), 7, C.estimacion, BORDE)).join(""), {});
    s.pon(W, N.H, N.s);
    nota.textContent = `El modelo esperaba ${num(100 * e, 0)} de cada 100 y ocurrieron ${num(100 * o, 0)}. ${Math.abs(k - 0.5) < 0.03 ? "Los puntos caen sobre la diagonal: está calibrado." : k > 0.5 ? "Los puntos quedan debajo de la diagonal: exagera." : "Quedan encima de la diagonal: se queda corto."}`;
  };
  c.dibuja(pinta);
};

/** Importancia de variables por separado y juntas, según cuánto se parecen. */
export const importanciaDesordenar: Figura = (c) => {
  const s = svg(c.raiz, "Cuánto sube el error al desordenar cada variable"), nota = dice(c.raiz), m = mando(c.raiz, { rotulo: "Parecido entre ingreso y gasto", min: 0, max: 1, paso: 0.05, valor: 0.9, formato: (v) => num(v, 2), alMover: () => pinta() });
  casos([m], [["Casi iguales", [0.9]], ["Algo parecidas", [0.4]], ["Sin relación", [0]]]);
  const pinta = () => {
    const r = m.valor(), j = 64 * (1 + r), W = s.ancho(), H = 236;
    const N = conNotas(W, H, barra(14, "Edad", 72, 130, W, C.muestra, "72") + barra(72, "Ingreso", 32, 130, W, C.estimacion, "32") + barra(130, "Gasto", 32, 130, W, C.estimacion, "32") + barra(194, "Ingreso y gasto, juntos", j, 130, W, C.estimacion, num(j, 0)), {});
    s.pon(W, N.H, N.s);
    nota.textContent = `Por separado gana la edad. Juntos, el ingreso y el gasto suman ${num(j, 0)}: ${j > 74 ? "pesan más que la edad, y la lista de una en una no lo muestra." : j > 70 ? "casi lo mismo que la edad." : "menos que la edad."}`;
  };
  c.dibuja(pinta);
};

/** Líneas de dos tipos de alumno y su promedio. */
export const efectoEnModelo: Figura = (c) => {
  const s = svg(c.raiz, "Probabilidad de faltar según la distancia, por alumno y en promedio"), nota = dice(c.raiz), r = azar(5), D = [...Array(10)].map(() => (r() - 0.5) * 9);
  let que: "todas" | "prom" = "prom";
  const m = mando(c.raiz, { rotulo: "Van a pie", min: 0, max: 100, paso: 10, valor: 50, formato: (v) => `${v} %`, alMover: () => pinta() });
  elige(c.raiz, [["prom", "Solo el promedio"], ["todas", "Cada alumno"]] as const, que, (v) => { que = v; pinta(); }, "Líneas");
  const pinta = () => {
    const n = m.valor() / 10, W = s.ancho(), H = 290, x0 = 48, X = (d: number) => x0 + 14 + ((d - 1) / 4) * (W - x0 - 28), Y = (v: number) => 248 - (v / 36) * 222, b = (i: number) => (i < n ? 5 : -5), dd = D.map((d) => d - prom(D)), med = (d: number) => 15 + prom(D.map((_, i) => b(i))) * (d - 3);
    const N = conNotas(W, H, txt(0, 14, "Probabilidad de faltar", { t: 14 }) + rec(x0, 26, W - x0, 222, C.poblacion) + [0, 10, 20, 30].map((v) => txt(x0 - 6, Y(v) + 5, `${v} %`, { a: "end", t: 14 })).join("") + [1, 2, 3, 4, 5].map((d) => txt(X(d), 266, d, { a: "middle", t: 14 })).join("") + txt(W, 285, "kilómetros al colegio", { a: "end", t: 14 })
      + (que === "todas" ? D.map((_, i) => lin([X(1), Y(15 + dd[i] - 2 * b(i))], [X(5), Y(15 + dd[i] + 2 * b(i))], C.muestra, 2, i < n ? "" : CORTADA)).join("") : "") + lin([X(1), Y(med(1))], [X(5), Y(med(5))], C.estimacion, 6), {});
    s.pon(W, N.H, N.s);
    const p = med(5) - med(1);
    nota.textContent = `El promedio ${Math.abs(p) < 0.5 ? "sale plano, como si la distancia no importara" : `${p > 0 ? "sube" : "baja"} ${num(Math.abs(p), 0)} puntos`}. ${que === "prom" ? "Mira qué hace cada alumno." : "Con línea llena, a pie. Con trazos, en bus."}`;
  };
  c.dibuja(pinta);
};

/** Reparto de una predicción según el orden en que se conocen los datos. */
export const explicarCaso: Figura = (c) => {
  let que: "zona" | "tam" | "prom" = "prom";
  const s = svg(c.raiz, "De la predicción promedio a la de este departamento"), nota = dice(c.raiz);
  elige(c.raiz, [["prom", "Promedio"], ["zona", "Zona primero"], ["tam", "Tamaño primero"]] as const, que, (v) => { que = v; pinta(); }, "Orden");
  const g = el("div", "mandos", "", c.raiz), f = (v: number) => `${v} soles`, mz = mando(g, { rotulo: "Solo con la zona", min: 300, max: 500, paso: 10, valor: 400, formato: f, alMover: () => pinta() }), mt = mando(g, { rotulo: "Solo con el tamaño", min: 300, max: 500, paso: 10, valor: 350, formato: f, alMover: () => pinta() }), ma = mando(g, { rotulo: "Con los dos", min: 300, max: 600, paso: 10, valor: 500, formato: f, alMover: () => pinta() });
  casos([mz, mt, ma], [["El ejemplo", [400, 350, 500]], ["El tamaño no agrega", [420, 300, 420]], ["Dicen lo mismo", [450, 450, 450]]]);
  const pinta = () => {
    const z = mz.valor(), t = mt.valor(), a = ma.valor(), Z1 = z - 300, Z2 = a - t, zona = que === "zona" ? Z1 : que === "tam" ? Z2 : (Z1 + Z2) / 2, tam = a - 300 - zona, W = s.ancho(), H = 208, X = (v: number) => ((v - 60) / 720) * W;
    const fila = (y: number, r: string, de: number, d: number, col: string) => { const x1 = X(Math.min(de, de + d)), w = Math.max(3, (Math.abs(d) / 720) * W); return txt(0, y, r, { t: 14 }) + rec(x1, y + 7, w, 26, col) + txt(x1 + w + 8, y + 26, `${d < 0 ? "−" : "+"}${num(Math.abs(d), 0)}`, { t: 16, w: 600 }); };
    const orden: [string, number, string][] = que === "tam" ? [["Tamaño", tam, C.muestra], ["Zona", zona, C.estimacion]] : [["Zona", zona, C.estimacion], ["Tamaño", tam, C.muestra]];
    const N = conNotas(W, H, txt(0, 14, "Alquiler promedio: 300 soles", { t: 14 }) + lin([X(300), 24], [X(300), 156], C.tinta, 2, CORTADA) + fila(44, orden[0][0], 300, orden[0][1], orden[0][2]) + fila(104, orden[1][0], 300 + orden[0][1], orden[1][1], orden[1][2]) + lin([X(a), 134], [X(a), 164], C.tinta, 3) + txt(Math.min(W - 60, Math.max(60, X(a))), 184, `Este: ${num(a, 0)} soles`, { a: "middle", t: 15, w: 600 }), {});
    s.pon(W, N.H, N.s);
    const p = (v: number) => (v < 0 ? `quita ${num(-v, 0)}` : `agrega ${num(v, 0)}`);
    nota.textContent = `La zona ${p(zona)} y el tamaño ${p(tam)}. ${que === "prom" ? "Es el promedio de los dos órdenes." : "Cambia el orden y verás otro reparto."}`;
  };
  c.dibuja(pinta);
};

/** Errores apartados, en orden, y el que sirve de margen. */
export const intervaloConforme: Figura = (c) => {
  const r = azar(33), E = [...Array(99)].map(() => Math.min(29, -7 * Math.log(1 - r())));
  const s = svg(c.raiz, "Errores del modelo en casos apartados, y el margen"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const mn = mando(g, { rotulo: "Casos apartados", letra: "n", min: 4, max: 99, paso: 1, valor: 99, alMover: () => pinta() }), mc = mando(g, { rotulo: "Confianza", min: 50, max: 99, paso: 1, valor: 90, formato: (v) => `${v} %`, alMover: () => pinta() });
  casos([mn, mc], [["99 casos", [99, 90]], ["Cuatro casos", [4, 80]], ["No alcanza", [4, 90]]]);
  const pinta = () => {
    const n = mn.valor(), cf = mc.valor(), O = E.slice(0, n).sort((a, b) => a - b), k = Math.ceil(Number(((cf / 100) * (n + 1)).toFixed(6))), hay = k <= n, q = hay ? O[k - 1] : 30, W = s.ancho(), H = 196, X = (v: number) => 8 + (v / 30) * (W - 16), alto = new Map<number, number>();
    const pts = O.map((v, i) => { const c0 = Math.round(X(v) / 11), h = alto.get(c0) ?? 0; alto.set(c0, h + 1); return circ(c0 * 11, 142 - h * 11, 5, i < k ? C.estimacion : C.muestra, 'stroke="#fff" stroke-width="1"'); }).join("");
    const N = conNotas(W, H, rec(0, 0, W, 150, C.poblacion) + (hay ? rec(0, 0, X(q) + 5, 150, C.claro, 'fill-opacity="0.35"') + lin([X(q) + 5, 0], [X(q) + 5, 150], C.estimacion, 3) : "") + pts + [0, 10, 20, 30].map((v) => txt(X(v), 170, v, { a: v === 30 ? "end" : v ? "middle" : "start", t: 14 })).join("") + txt(W, 190, "error sin signo, en puntos", { a: "end", t: 14 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = hay ? `El margen es el error número ${k} de ${n}: ${num(q, 1)} puntos. Cubre al caso siguiente el ${num((100 * k) / (n + 1), 0)} % de las veces.` : `Con ${n} casos no alcanza. Para ${cf} % hacen falta ${num(Math.ceil(Number((cf / (100 - cf)).toFixed(6))))}.`;
  };
  c.dibuja(pinta);
};

/** El mismo puntaje en dos barrios con distinta pobreza. */
export const equidadModelo: Figura = (c) => {
  const s = svg(c.raiz, "Casas elegidas en dos barrios, pobres y no pobres"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz), pc = (v: number) => `${v} %`;
  const ma = mando(g, { rotulo: "Pobres en el norte", min: 5, max: 90, paso: 5, valor: 60, formato: pc, alMover: () => pinta() }), mb = mando(g, { rotulo: "Pobres en el sur", min: 5, max: 90, paso: 5, valor: 20, formato: pc, alMover: () => pinta() }), mf = mando(g, { rotulo: "No pobres elegidos por error", min: 0, max: 50, paso: 5, valor: 25, formato: pc, alMover: () => pinta() });
  casos([ma, mb, mf], [["El ejemplo", [60, 20, 25]], ["Misma pobreza", [40, 40, 25]], ["Sin errores", [60, 20, 0]]]);
  const pinta = () => {
    const f = mf.valor() / 100, B: [string, number][] = [["Norte", ma.valor()], ["Sur", mb.valor()]], W = s.ancho(), H = 196, k = W / 82, V: number[] = [];
    const filas = B.map(([n, p], i) => { const y = 44 + i * 80, si = 0.75 * p, no = f * (100 - p), v = si / (si + no); V.push(v); return txt(0, y, `${n}: ${num(100 * v, 0)} % de los elegidos es pobre`, { t: 15, w: 600 }) + rec(0, y + 9, si * k, 38, C.estimacion) + rec(si * k, y + 9, no * k, 38, C.poblacion, no ? filete : "") + (si * k > 34 ? txt(8, y + 34, num(si, 0), { t: 16, w: 600, color: "#fff" }) : "") + (no * k > 34 ? txt((si + no) * k - 8, y + 34, num(no, 0), { a: "end", t: 16, w: 600, color: NEGRO }) : ""); }).join("");
    const N = conNotas(W, H, rec(0, 2, 14, 14, C.estimacion) + txt(20, 14, "pobres", { t: 14 }) + rec(90, 2, 14, 14, C.poblacion, filete) + txt(110, 14, "no pobres, por cada 100 casas", { t: 14 }) + filas, {});
    s.pon(W, N.H, N.s);
    nota.textContent = `El puntaje encuentra al 75 % de los pobres en los dos. ${Math.abs(V[0] - V[1]) < 0.005 ? "Aquí acierta igual con los que elige." : `Entre los elegidos acierta más en el ${V[0] > V[1] ? "norte" : "sur"}, porque hay más pobres.`}`;
  };
  c.dibuja(pinta);
};

/** Casos esperados y ocurridos, mes a mes. */
export const modeloEnvejece: Figura = (c) => {
  const r = azar(8), Z = [...Array(12)].map(() => Math.max(-1.6, Math.min(1.6, normal(r))));
  const s = svg(c.raiz, "Casos ocurridos cada mes y los que esperaba el modelo"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const mt = mando(g, { rotulo: "Tasa después del cambio", min: 10, max: 35, paso: 1, valor: 30, formato: (v) => `${v} %`, alMover: () => pinta() }), mm = mando(g, { rotulo: "Mes del cambio", min: 2, max: 12, paso: 1, valor: 7, alMover: () => pinta() });
  casos([mt, mm], [["Cambio grande", [30, 7]], ["Cambio chico", [22, 7]], ["Sin cambio", [20, 7]]]);
  const pinta = () => {
    const t = mt.valor() / 100, m = mm.valor(), n = 400, ee = Math.sqrt(n * 0.2 * 0.8), O = Z.map((z, i) => { const p = i + 1 < m ? 0.2 : t; return Math.round(n * p + z * Math.sqrt(n * p * (1 - p))); }), W = s.ancho(), H = 292, x0 = 42, X = (i: number) => x0 + ((i + 0.5) / 12) * (W - x0), Y = (v: number) => 250 - (v / 170) * 224, fuera = O.findIndex((o) => Math.abs(o - 80) > 3 * ee), lo = 80 - 3 * ee, hi = 80 + 3 * ee;
    const N = conNotas(W, H, txt(0, 14, "Casos en el mes", { t: 14 }) + rec(x0, 26, W - x0, 224, C.poblacion) + pol([[x0, Y(lo)], [W, Y(lo)], [W, Y(hi)], [x0, Y(hi)]], C.claro, 'fill-opacity="0.45"') + lin([x0, Y(80)], [W, Y(80)], C.estimacion, 4) + [0, 80, 160].map((v) => txt(x0 - 6, Y(v) + 5, v, { a: "end", t: 14 })).join("") + quebrada(O.map((o, i): P2 => [X(i), Y(o)]), C.muestra, 2) + O.map((o, i) => circ(X(i), Y(o), i === fuera ? 9 : 6, i === fuera ? C.real : C.muestra, BORDE)).join("") + [1, 3, 5, 7, 9, 11].map((k) => txt(X(k - 1), 268, k, { a: "middle", t: 14 })).join("") + txt(W, 287, "mes", { a: "end", t: 14 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = `El modelo espera 80 casos al mes. ${fuera < 0 ? (t === 0.2 ? "Todos los meses caen en la franja del azar." : "Hubo un cambio y ningún mes solo lo delata: hay que mirar varios juntos.") : `El mes ${fuera + 1} sale de la franja del azar${fuera + 1 > m ? `, ${fuera + 1 - m} después del cambio` : ""}.`}`;
  };
  c.dibuja(pinta);
};

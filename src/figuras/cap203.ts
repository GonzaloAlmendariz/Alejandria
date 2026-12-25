import { azar, fijo, num, Phi } from "../comun/numeros";
import { C, casos, circ, dice, elige, el, lin, mando, pol, quebrada, rec, svg, txt, type Figura, type P2 } from "./kit";
import { conNotas } from "./notas";

const BORDE = 'stroke="#fff" stroke-width="1.5"', CORTADA = 'stroke-dasharray="6 6"', serie = (n: number) => [...Array(n)].map((_, i) => i);
const ruido = (semilla: number, n: number) => { const a = azar(semilla), z = serie(n).map(() => Math.sqrt(-2 * Math.log(1 - a())) * Math.cos(2 * Math.PI * a())), m = z.reduce((x, y) => x + y, 0) / n, d = Math.sqrt(z.reduce((x, y) => x + (y - m) ** 2, 0) / n); return z.map((v) => (v - m) / d); };

/** Doce meses con distinto número de casos y sus límites. */
export const graficoPorcentaje: Figura = (c) => {
  let como: "mes" | "igual" = "mes";
  const s = svg(c.raiz, "Porcentaje con errores en doce meses y sus límites"), nota = dice(c.raiz), casosMes = [120, 90, 150, 110, 80, 140, 40, 130, 100, 160, 90, 120], pc = [0.18, 0.22, 0.19, 0.24, 0.16, 0.21, 0.35, 0.17, 0.2, 0.23, 0.19, 0.18];
  elige(c.raiz, [["mes", "Límites de cada mes"], ["igual", "Iguales para todos"]] as const, como, (v) => { como = v; pinta(); }, "Límites");
  const j = mando(c.raiz, { rotulo: "Casos en julio", min: 15, max: 300, paso: 5, valor: 40, alMover: () => pinta() });
  casos([j], [["Mes chico", [40]], ["Mes normal", [120]], ["Mes grande", [300]]]);
  const pinta = () => {
    const n = casosMes.map((v, i) => (i === 6 ? j.valor() : v)), nm = n.reduce((a, b) => a + b, 0) / 12, p = 0.2, L = n.map((v) => 3 * Math.sqrt((p * (1 - p)) / (como === "mes" ? v : nm))), W = s.ancho(), H = 252, x0 = 44, an = (W - x0) / 12, Y = (v: number) => 204 - (v / 0.55) * 196;
    const N = conNotas(W, H, rec(x0, 8, W - x0, 196, C.poblacion) + L.map((l, i) => rec(x0 + i * an, Y(p + l), an, Y(Math.max(0, p - l)) - Y(p + l), C.claro)).join("") + lin([x0, Y(p)], [W, Y(p)], C.estimacion, 2.5) + quebrada(pc.map((v, i) => [x0 + (i + 0.5) * an, Y(v)] as P2), C.muestra, 2) + pc.map((v, i) => circ(x0 + (i + 0.5) * an, Y(v), Math.abs(v - p) > L[i] ? 8 : 5, Math.abs(v - p) > L[i] ? C.estimacion : C.muestra, BORDE)).join("") + [0, 0.2, 0.4].map((v) => txt(x0 - 6, Y(v) + 5, `${num(100 * v)} %`, { a: "end", t: 14 })).join("") + ["ene", "abr", "jul", "oct"].map((t, i) => txt(x0 + (3 * i + 0.5) * an, 223, t, { a: i ? "middle" : "start", t: 14 })).join("") + txt(0, 247, "en celeste, lo que explica el azar", { t: 14 }), {});
    s.pon(W, N.H, N.s);
    const fuera = 0.15 > L[6], bien = 0.15 > 3 * Math.sqrt((p * (1 - p)) / n[6]);
    nota.textContent = `Julio tuvo 35 % de errores en ${n[6]} casos y queda ${fuera ? "fuera" : "dentro"}.${como === "igual" && fuera !== bien ? ` Con sus propios límites quedaría ${bien ? "fuera" : "dentro"}.` : fuera ? " Hay que buscar la causa." : " Con tan pocos casos, puede ser azar."}`;
  };
  c.dibuja(pinta);
};

/** Cuánto tarda en sonar una alarma, falsa o verdadera. */
export const esperaAlarma: Figura = (c) => {
  const s = svg(c.raiz, "Probabilidad de que la alarma ya haya sonado, según los meses que pasan"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz), d = mando(g, { rotulo: "Cambio, en desviaciones", letra: "δ", min: 0.5, max: 3, paso: 0.1, valor: 1, formato: (v) => num(v, 1), alMover: () => pinta() }), l = mando(g, { rotulo: "Límites, en desviaciones", min: 2, max: 3.5, paso: 0.1, valor: 3, formato: (v) => num(v, 1), alMover: () => pinta() });
  casos([d, l], [["Cambio pequeño", [1, 3]], ["Cambio grande", [2.5, 3]], ["Límites angostos", [1, 2]]]);
  const pinta = () => {
    const D = d.valor(), K = l.valor(), p = (x: number) => Phi(x - K) + Phi(-x - K), W = s.ancho(), H = 246, M = 48, X = (m: number) => 48 + (m / M) * (W - 58), Y = (v: number) => 190 - v * 176, ms = serie(M + 1), cu = (q: number) => ms.map((m) => [X(m), Y(1 - (1 - q) ** m)] as P2);
    const N = conNotas(W, H, rec(48, 8, W - 48, 182, C.poblacion) + quebrada(cu(p(0)), C.muestra, 3) + quebrada(cu(p(D)), C.estimacion, 4) + [0, 0.5, 1].map((v) => txt(42, Y(v) + 5, `${100 * v} %`, { a: "end", t: 14 })).join("") + [0, 12, 24, 36, 48].map((m) => txt(X(m), 209, m, { a: m === 48 ? "end" : "middle", t: 14 })).join("") + txt(0, 238, "azul: hubo cambio; negro: falsa alarma", { t: 14 }), {});
    s.pon(W, N.H, N.s);
    const e = (q: number) => { const v = 1 / q; return v < 10 ? num(v, 1) : num(v, 0); };
    nota.textContent = `El cambio tarda ${e(p(D))} meses en sonar, en promedio. Una falsa alarma llega cada ${e(p(0))} meses.`;
  };
  c.dibuja(pinta);
};

const Z24 = ruido(5, 24);
/** Los mismos datos en un gráfico de control y en una suma acumulada. */
export const sumaAcumulada: Figura = (c) => {
  const s = svg(c.raiz, "Espera semanal con sus límites y suma acumulada de los mismos datos"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz), d = mando(g, { rotulo: "Cambio desde la semana 9", min: 0, max: 14, paso: 1, valor: 4, formato: (v) => `${v} ${v === 1 ? "minuto" : "minutos"}`, alMover: () => pinta() }), k = mando(g, { rotulo: "Descuento", letra: "k", min: 0, max: 1.5, paso: 0.1, valor: 0.5, formato: (v) => num(v, 1), alMover: () => pinta() });
  casos([d, k], [["Sin cambio", [0, 0.5]], ["Cambio pequeño", [4, 0.5]], ["Sin descuento", [0, 0]]]);
  const pinta = () => {
    const x = Z24.map((z, i) => z * 0.95 + (i >= 8 ? d.valor() / 4 : 0)), Cs: number[] = [];
    x.forEach((z, i) => Cs.push(Math.max(0, (i ? Cs[i - 1] : 0) + z - k.valor())));
    const a = x.findIndex((z) => Math.abs(z) > 3), b = Cs.findIndex((v) => v > 4), tope = Cs.findIndex((v) => v >= 9.2), W = s.ancho(), H = 334, x0 = 34, X = (i: number) => x0 + ((W - x0) * (i + 0.5)) / 24, Y = (z: number) => 100 - Math.max(-4, Math.min(6, z)) * 12, V = (v: number) => 286 - Math.min(9.2, v) * 11.5;
    const N = conNotas(W, H, txt(0, 14, "Minutos de espera", { t: 14, w: 600 }) + rec(x0, 22, W - x0, 128, C.poblacion) + rec(x0, Y(3), W - x0, 72, C.claro) + lin([x0, Y(0)], [W, Y(0)], C.muestra, 1.5) + quebrada(x.map((z, i) => [X(i), Y(z)] as P2), C.muestra, 2) + x.map((z, i) => circ(X(i), Y(z), i === a ? 8 : 4, i === a ? C.estimacion : C.muestra, BORDE)).join("") + [18, 30, 42].map((v) => txt(x0 - 6, Y((v - 30) / 4) + 5, v, { a: "end", t: 14 })).join("") + txt(0, 172, "Suma acumulada", { t: 14, w: 600 }) + rec(x0, 180, W - x0, 106, C.poblacion) + lin([x0, V(4)], [W, V(4)], C.muestra, 2, CORTADA) + quebrada(Cs.slice(0, tope < 0 ? 24 : tope + 1).map((v, i) => [X(i), V(v)] as P2), C.estimacion, 4) + (b >= 0 ? circ(X(b), V(Cs[b]), 8, C.estimacion, BORDE) : "") + [0, 4, 8].map((v) => txt(x0 - 6, V(v) + 5, v, { a: "end", t: 14 })).join("") + [1, 9, 16, 24].map((w) => txt(w === 24 ? W : X(w - 1), 305, w, { a: w === 24 ? "end" : "middle", t: 14 })).join("") + txt(0, 329, "semanas; línea cortada: suena al pasarla", { t: 14 }), {});
    s.pon(W, N.H, N.s);
    const D = d.valor(), falsa = b >= 0 && (D === 0 || b < 8);
    nota.textContent = `La suma ${b < 0 ? "no suena" : `suena en la semana ${b + 1}${falsa ? ", y es una falsa alarma" : ""}`}. El gráfico de control ${a < 0 ? "no avisa" : `avisa en la ${a + 1}`}.`;
  };
  c.dibuja(pinta);
};

const Z36 = ruido(17, 36);
/** La meta contra los límites del servicio. */
export const metaLimites: Figura = (c) => {
  const s = svg(c.raiz, "Citas cumplidas en 36 meses, con los límites del servicio y la meta"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz), m = mando(g, { rotulo: "Promedio", min: 65, max: 92, paso: 1, valor: 78, formato: (v) => `${v} %`, alMover: () => pinta() }), d = mando(g, { rotulo: "Desviación entre meses", min: 1, max: 6, paso: 0.5, valor: 4, formato: (v) => num(v, 1), alMover: () => pinta() });
  casos([m, d], [["El ejemplo", [78, 4]], ["Más parejo", [86, 2]], ["Muy lejos", [66, 4]]]);
  const pinta = () => {
    const M = m.valor(), D = d.valor(), x = Z36.map((z) => Math.min(100, M + z * D)), W = s.ancho(), H = 244, x0 = 46, X = (i: number) => x0 + ((W - x0) * (i + 0.5)) / 36, Y = (v: number) => 208 - ((v - 45) / 57) * 200, si = x.filter((v) => v >= 80).length, a = M - 3 * D, b = Math.min(100, M + 3 * D);
    const N = conNotas(W, H, rec(x0, 8, W - x0, 200, C.poblacion) + rec(x0, Y(b), W - x0, Y(a) - Y(b), C.claro) + lin([x0, Y(80)], [W, Y(80)], C.estimacion, 4) + x.map((v, i) => circ(X(i), Y(v), 5, v >= 80 ? C.muestra : C.poblacion, 'stroke="#15171b" stroke-width="2"')).join("") + [50, 60, 70, 80, 90, 100].map((v) => txt(x0 - 6, Y(v) + 5, `${v} %`, { a: "end", t: 14, w: v === 80 ? 600 : 400, color: v === 80 ? C.estimacion : undefined })).join("") + txt(0, 234, "en azul, la meta; en negro, los meses que la cumplen", { t: 14 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = `${a >= 80 ? "La meta se cumple siempre." : b < 80 ? "Así no se cumplirá nunca." : `A la larga se cumple el ${num(100 * Phi((M - 80) / D), 0)} % de los meses.`} En estos 36, ${si === 1 ? "la cumplió uno" : si === 0 ? "ninguno la cumplió" : si === 36 ? "todos la cumplieron" : `la cumplieron ${si}`}, y el servicio no cambió.`;
  };
  c.dibuja(pinta);
};

const E60 = ruido(23, 60);
/** Corregir cada diferencia agrega variación. */
export const ajustarDeMas: Figura = (c) => {
  const s = svg(c.raiz, "Peso de sesenta raciones, corrigiendo o no cada diferencia"), nota = dice(c.raiz), a = mando(c.raiz, { rotulo: "Parte que se corrige", min: 0, max: 100, paso: 5, valor: 100, formato: (v) => `${v} %`, alMover: () => pinta() });
  casos([a], [["No tocar", [0]], ["Una quinta parte", [20]], ["Corregir todo", [100]]]);
  const pinta = () => {
    const A = a.valor() / 100, x: number[] = []; let aj = 0;
    E60.forEach((e) => { const v = aj + 10 * e; x.push(v); aj -= A * v; });
    const W = s.ancho(), H = 244, x0 = 38, X = (i: number) => x0 + ((W - x0) * (i + 0.5)) / 60, Y = (v: number) => 106 - Math.max(-44, Math.min(44, v)) * 2.2, mal = x.filter((v) => Math.abs(v) > 20).length;
    const N = conNotas(W, H, rec(x0, 6, W - x0, 200, C.poblacion) + rec(x0, Y(20), W - x0, 88, C.claro) + quebrada(x.map((v, i) => [X(i), Y(v)] as P2), C.muestra, 1.5) + x.map((v, i) => circ(X(i), Y(v), Math.abs(v) > 20 ? 6 : 3.5, Math.abs(v) > 20 ? C.estimacion : C.muestra, BORDE)).join("") + [260, 280, 300, 320, 340].map((v) => txt(x0 - 6, Y(v - 300) + 5, v, { a: "end", t: 14 })).join("") + txt(0, 234, "en celeste, lo aceptado; en azul, lo que sale mal", { t: 14 }), {});
    s.pon(W, N.H, N.s);
    const D = 10 * Math.sqrt(2 / (2 - A));
    nota.textContent = `${mal === 0 ? "Ninguna sale" : mal === 1 ? "Una de 60 sale" : `${mal} de 60 salen`} mal. A la larga la desviación es ${fijo(D, 1)} gramos y sale mal el ${num(200 * Phi(-20 / D), 1)} %.`;
  };
  c.dibuja(pinta);
};

/** Lo que varía el proceso contra lo permitido. */
export const capacidadProceso: Figura = (c) => {
  const s = svg(c.raiz, "Temperatura de una refrigeradora y lo permitido, entre 2 y 8 grados"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz), m = mando(g, { rotulo: "Promedio", min: 2, max: 8, paso: 0.1, valor: 6, formato: (v) => `${num(v, 1)} °C`, alMover: () => pinta() }), d = mando(g, { rotulo: "Desviación", min: 0.3, max: 2, paso: 0.1, valor: 0.8, formato: (v) => `${num(v, 1)} °C`, alMover: () => pinta() });
  casos([m, d], [["El ejemplo", [6, 0.8]], ["Centrada", [5, 0.8]], ["Centrada y dispareja", [5, 1.8]]]);
  const pinta = () => {
    const M = m.valor(), D = d.valor(), W = s.ancho(), H = 238, X = (v: number) => ((v + 2) / 14) * W, f = (v: number) => Math.exp(-((v - M) ** 2) / (2 * D * D)) * Math.min(1, 0.8 / D), Y = (v: number) => 186 - v * 150, xs = serie(281).map((i) => -2 + i / 20);
    const cola = (q: number[]) => (q.length > 1 ? pol([[X(q[0]), 186], ...q.map((v) => [X(v), Y(f(v))] as P2), [X(q[q.length - 1]), 186]], C.estimacion) : "");
    const N = conNotas(W, H, rec(0, 26, W, 160, C.poblacion) + rec(X(2), 26, X(8) - X(2), 160, C.claro) + cola(xs.filter((v) => v <= 2)) + cola(xs.filter((v) => v >= 8)) + quebrada(xs.map((v) => [X(v), Y(f(v))] as P2), C.muestra, 4) + [2, 8].map((v) => lin([X(v), 26], [X(v), 186], C.muestra, 2.5)).join("") + txt(X(5), 18, "permitido: 2 a 8 °C", { a: "middle", t: 14, w: 600 }) + [0, 2, 5, 8, 10].map((v) => txt(X(v), 206, v, { a: "middle", t: 14 })).join("") + txt(0, 232, "en azul, el tiempo fuera de lo permitido", { t: 14 }), {});
    s.pon(W, N.H, N.s);
    const fuera = Phi((2 - M) / D) + Phi((M - 8) / D), cp = 1 / D, cpk = Math.min(8 - M, M - 2) / (3 * D);
    nota.textContent = `Cp es ${fijo(cp, 2)} y Cpk, ${fijo(cpk, 2)}. Queda fuera ${fuera < 0.0001 ? "menos del 0.01 %" : `el ${num(100 * fuera, fuera < 0.01 ? 2 : 1)}\u00a0%`} del tiempo.${cp - cpk > 0.15 && cp >= 1 ? " Con centrarla alcanza." : cp < 1 ? " Ni centrada cabe." : ""}`;
  };
  c.dibuja(pinta);
};

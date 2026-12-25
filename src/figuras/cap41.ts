import { azar, normal, num, suma } from "../comun/numeros";
import { C, casos, circ, dice, elige, el, filete, lin, mando, pol, quebrada, rec, svg, txt, type Figura, type P2 } from "./kit";
import { conNotas } from "./notas";
import { plano } from "./plano";

const CORTADA = 'stroke-dasharray="7 6"', BORDE = 'stroke="#fff" stroke-width="1.5"', suelo = (m: string) => m.replace(/(<line[^>]*>)<line[^>]*>/, "$1");
const pct = (p: number, d = 1) => `${num(p, d)}\u00a0%`, blanca = (p: P2[], w = 3.5) => quebrada(p, C.tinta, w + 3) + quebrada(p, C.poblacion, w);
const gauss = (semilla: number, n: number) => { const r = azar(semilla); return Array.from({ length: n }, () => normal(r)); };

/** La misma alza con la canasta de antes y con la de ahora. */
export const numerosIndice: Figura = (c) => {
  const s = svg(c.raiz, "Costo de dos canastas, con los precios de antes y con los de ahora"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const mp = mando(g, { rotulo: "Alza del arroz", min: 0, max: 100, paso: 5, valor: 50, formato: (v) => `${v} %`, alMover: () => pinta() }), mq = mando(g, { rotulo: "Arroz que se compra ahora", min: 0, max: 15, paso: 1, valor: 5, formato: (v) => `${v} kilos`, alMover: () => pinta() });
  casos([mp, mq], [["El ejemplo", [50, 5]], ["Misma proporción", [50, 13]], ["Suben igual", [10, 5]]]);
  const pinta = () => {
    const p = 4 * (1 + mp.valor() / 100), q = mq.valor(), F = [["Canasta de antes", 100, p * 10 + 66], ["Canasta de ahora", 4 * q + 80, p * q + 88]] as const, W = s.ancho(), H = 236, k = (W - 60) / 215;
    const N = conNotas(W, H, txt(0, 14, "Blanco: a precios de antes. Azul: de ahora", { t: 14 }) + F.map(([t, a, b], i) => { const y = 34 + i * 104; return txt(0, y + 12, t, { w: 600 }) + rec(0, y + 22, a * k, 26, C.poblacion, filete) + txt(a * k + 8, y + 41, num(a, 0), { t: 15 }) + rec(0, y + 54, b * k, 26, C.estimacion) + txt(b * k + 8, y + 73, num(b, 0), { t: 15, w: 600 }); }).join(""), {});
    s.pon(W, N.H, N.s);
    const [L, P] = F.map(([, a, b]) => 100 * (b / a - 1));
    nota.textContent = `Con la canasta de antes, el alza es ${pct(L)}. Con la de ahora, ${pct(P)}. ${Math.abs(L - P) < 0.15 ? "Dan casi lo mismo: o los dos precios suben igual, o las compras guardan la misma proporción." : L > P ? "La de antes sale mayor porque tiene más de lo que más subió." : "La de ahora sale mayor: se compra más de lo que más subió."}`;
  };
  c.dibuja(pinta);
};

/** Un sueldo en los soles de cada año y en los del último. */
export const deflactar: Figura = (c) => {
  const s = svg(c.raiz, "Un sueldo durante diez años, nominal y en soles de hoy"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const ms = mando(g, { rotulo: "Aumento del sueldo por año", min: 0, max: 10, paso: 0.5, valor: 3, formato: (v) => `${num(v, 1)} %`, alMover: () => pinta() }), mp = mando(g, { rotulo: "Aumento de los precios por año", min: 0, max: 10, paso: 0.5, valor: 4, formato: (v) => `${num(v, 1)} %`, alMover: () => pinta() });
  casos([ms, mp], [["Pierde", [3, 4]], ["Empata", [4, 4]], ["Gana", [6, 3]]]);
  const pinta = () => {
    const a = 1 + ms.valor() / 100, b = 1 + mp.valor() / 100, xs = [...Array(11)].map((_, i) => i), nom = xs.map((i) => 1500 * a ** i), real = xs.map((i) => nom[i] * b ** (10 - i)), W = s.ancho(), H = 290, P = plano(W, H, { x: [0, 10], y: [0, 4300], xs: [0, 2, 4, 6, 8, 10], ys: [0, 1000, 2000, 3000, 4000], izq: 46, der: 14, arr: 30, aba: 46, rx: "años", fy: (v) => num(v, 0) }), p = (d: number[]) => d.map((v, i): P2 => [P.X(i), P.Y(v)]);
    const N = conNotas(W, H, txt(0, 14, "Blanco: lo que se pagó. Azul: en soles de hoy", { t: 14 }) + P.marco + blanca(p(nom)) + quebrada(p(real), C.estimacion, 5) + circ(P.X(0), P.Y(real[0]), 7, C.estimacion, BORDE) + circ(P.X(10), P.Y(real[10]), 7, C.estimacion, BORDE), {});
    s.pon(W, N.H, N.s);
    const r = 100 * (real[10] / real[0] - 1);
    nota.textContent = `El sueldo pasa de 1500 a ${num(nom[10], 0)} soles. El primero equivale a ${num(real[0], 0)} soles de hoy. ${Math.abs(r) < 0.5 ? "Compra lo mismo que hace diez años." : r < 0 ? `Compra ${pct(-r, 0)} menos que hace diez años.` : `Compra ${pct(r, 0)} más que hace diez años.`}`;
  };
  c.dibuja(pinta);
};

/** Un mes comparado con tres fechas distintas. */
export const variaciones: Figura = (c) => {
  const MES = ["diciembre", "enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "setiembre", "octubre", "noviembre"];
  const s = svg(c.raiz, "Un índice de precios y las fechas con que se compara un mes"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const mt = mando(g, { rotulo: "Mes del segundo año", min: 1, max: 12, paso: 1, valor: 3, formato: (v) => MES[v % 12], alMover: () => pinta() }), mj = mando(g, { rotulo: "Salto en marzo pasado", min: 0, max: 8, paso: 1, valor: 5, formato: (v) => `${v} %`, alMover: () => pinta() });
  casos([mt, mj], [["Febrero", [2, 5]], ["Marzo", [3, 5]], ["Sin salto", [3, 0]]]);
  const pinta = () => {
    const I = [100]; for (let i = 1; i <= 24; i++) I.push(I[i - 1] * (1.003 + (i === 3 ? mj.valor() / 100 : 0)));
    const t = 12 + mt.valor(), W = s.ancho(), H = 300, P = plano(W, H, { x: [0, 24], y: [98, 118], izq: 10, der: 14, arr: 30, aba: 34 }), D = [["mes anterior", t - 1], ["diciembre", 12], ["un año antes", t - 12]] as const, usa = [...new Map(D.map(([n, i]) => [i, n])).entries()];
    const N = conNotas(W, H, txt(0, 14, "Azul: el mes elegido. Blancos: con qué se compara", { t: 14 }) + suelo(P.marco) + [0, 6, 12, 18, 24].map((i) => txt(P.X(i), H - 12, MES[i % 12], { a: i === 0 ? "start" : i === 24 ? "end" : "middle", t: 14 })).join("") + lin([P.X(12), P.Y(98)], [P.X(12), P.Y(117)], C.tinta, 1, CORTADA) + quebrada(I.map((v, i): P2 => [P.X(i), P.Y(v)]), C.tinta, 3) + usa.map(([i]) => lin([P.X(i), P.Y(I[i])], [P.X(i), P.Y(I[t])], C.estimacion, 3)).join("") + lin([P.X(Math.min(...usa.map(([i]) => i))), P.Y(I[t])], [P.X(t), P.Y(I[t])], C.estimacion, 2, CORTADA) + usa.map(([i]) => circ(P.X(i), P.Y(I[i]), 7, C.poblacion, filete)).join("") + circ(P.X(t), P.Y(I[t]), 9, C.estimacion, BORDE), {});
    s.pon(W, N.H, N.s);
    const v = (i: number) => pct(100 * (I[t] / I[i] - 1));
    nota.textContent = `En ${MES[t % 12]}: ${v(t - 1)} en el mes, ${v(12)} desde diciembre y ${v(t - 12)} en un año. ${mj.valor() === 0 ? "Sin saltos, la cifra anual casi no se mueve." : t < 15 ? "El año todavía incluye el salto de marzo." : "El salto de marzo pasado ya no entra en el año y la cifra anual baja, aunque los precios siguen igual."}`;
  };
  c.dibuja(pinta);
};

/** Dato, tendencia y serie sin la estación, calculadas con medias móviles. */
export const descomposicionSerie: Figura = (c) => {
  const FORMA = [-6, -8, 2, 1, 0, 3, 5, -1, -2, 0, 1, 5], Z = gauss(5, 48).map((v) => v * 1.1);
  let ve = "dato";
  const s = svg(c.raiz, "Cuatro años de una serie mensual y sus partes"), nota = dice(c.raiz);
  elige(c.raiz, [["dato", "Dato y tendencia"], ["sin", "Sin la estación"]] as const, ve, (v) => { ve = v; pinta(); }, "Qué se dibuja");
  const g = el("div", "mandos", "", c.raiz), ma = mando(g, { rotulo: "Fuerza de la estación", min: 0, max: 2, paso: 0.25, valor: 1, formato: (v) => ["sin estación", "", "", "", "normal", "", "", "", "doble"][v * 4] || `${num(v, 2)} veces`, alMover: () => pinta() }), mc = mando(g, { rotulo: "Caída real al final", min: 0, max: 15, paso: 1, valor: 0, alMover: () => pinta() });
  casos([ma, mc], [["Todo normal", [1, 0]], ["Caída escondida", [1, 8]]]);
  const pinta = () => {
    // El último dato es de enero: los meses se cuentan desde febrero.
    const y = Z.map((z, t) => 40 + 0.4 * t + ma.valor() * FORMA[(t + 1) % 12] + z - (t >= 45 ? mc.valor() : 0)), n = 48;
    const T = y.map((_, t) => (t < 6 || t > n - 7 ? NaN : (y[t - 6] / 2 + suma(y.slice(t - 5, t + 6)) + y[t + 6] / 2) / 12)), E = [...Array(12)].map((_, m) => { const d = y.map((v, t) => v - T[t]).filter((v, t) => t % 12 === m && isFinite(v)); return suma(d) / d.length; }), media = suma(E) / 12, a = y.map((v, t) => v - E[t % 12] + media);
    const W = s.ancho(), H = 300, P = plano(W, H, { x: [0, 47], y: [10, 82], izq: 10, der: 14, arr: 30, aba: 34 }), p = (d: number[]) => d.flatMap((v, t): P2[] => (isFinite(v) ? [[P.X(t), P.Y(v)]] : []));
    const N = conNotas(W, H, txt(0, 14, ve === "dato" ? "Negro: el dato. Azul: la tendencia" : "Azul: el dato sin la estación", { t: 14 }) + suelo(P.marco) + [11, 23, 35, 47].map((t, i) => lin([P.X(t), P.Y(10)], [P.X(t), P.Y(76)], C.tinta, 1, CORTADA) + txt(P.X(t), H - 12, `ene. ${i + 1}`, { a: i === 3 ? "end" : "middle", t: 14 })).join("") + (ve === "dato" ? quebrada(p(y), C.muestra, 2.5) + quebrada(p(T), C.estimacion, 5) + circ(P.X(47), P.Y(y[47]), 7, C.muestra, BORDE) : quebrada(p(a), C.estimacion, 3.5) + circ(P.X(47), P.Y(a[47]), 7, C.estimacion, BORDE)), {});
    s.pon(W, N.H, N.s);
    const d = y[47] - y[46], e = a[47] - a[44];
    nota.textContent = ve === "dato" ? `De diciembre a enero el dato ${d < 0 ? "baja" : "sube"} ${num(Math.abs(d), 1)}. ${ma.valor() ? "Así solo no se sabe si es la época del año." : "Sin estación, el dato se puede leer directamente."}` : `Sin la estación, enero está ${num(Math.abs(e), 1)} ${e < 0 ? "por debajo" : "por encima"} de octubre. ${e < -3.5 ? "Hay una caída que la época del año no explica." : "No hay señal de una caída."}`;
  };
  c.dibuja(pinta);
};

/** Cuatro reglas sin modelo, con su margen. */
export const pronosticoSimple: Figura = (c) => {
  const E = [-4, 2, -2, 4], Z = gauss(9, 24), SERIE = Z.map((z, t) => 20 + 2 * t + 1.6 * E[t % 4] + 1.3 * z), y = SERIE.slice(0, 16), n = 16, prom = suma(y) / n, paso = (y[n - 1] - y[0]) / (n - 1), desv = (d: number[]) => Math.sqrt(suma(d.map((v) => v * v)) / d.length), dif = y.slice(1).map((v, i) => v - y[i]), difA = y.slice(4).map((v, i) => v - y[i]);
  const R: Record<string, [(h: number) => number, (h: number) => number, string]> = {
    promedio: [() => prom, () => desv(y.map((v) => v - prom)), "Una serie que crece deja atrás a su promedio."],
    ultimo: [() => y[n - 1], (h) => desv(dif) * Math.sqrt(h), "Parte de un trimestre alto y no sabe que el siguiente siempre baja."],
    anio: [(h) => y[n - 4 + ((h - 1) % 4)], (h) => desv(difA) * Math.sqrt(Math.ceil(h / 4)), "Copia bien la forma del año y se queda corto, porque la serie crece."],
    deriva: [(h) => y[n - 1] + h * paso, (h) => desv(dif.map((v) => v - paso)) * Math.sqrt(h * (1 + h / n)), "Sigue el crecimiento y no ve las épocas del año."],
  };
  let que = "ultimo", ver = "no";
  const s = svg(c.raiz, "Dieciséis trimestres y el pronóstico de ocho más"), nota = dice(c.raiz);
  elige(c.raiz, [["promedio", "Promedio"], ["ultimo", "Último dato"], ["anio", "Año pasado"], ["deriva", "Deriva"]] as const, que, (v) => { que = v; pinta(); }, "Regla");
  elige(c.raiz, [["no", "Sin ver lo que pasó"], ["si", "Lo que pasó"]] as const, ver, (v) => { ver = v; pinta(); }, "Datos posteriores");
  const pinta = () => {
    const [f, d, frase] = R[que], hs = [1, 2, 3, 4, 5, 6, 7, 8], W = s.ancho(), H = 300, P = plano(W, H, { x: [0, 23], y: [0, 118], izq: 10, der: 12, arr: 30, aba: 24 }), X = (h: number) => P.X(n - 1 + h), Yc = (v: number) => P.Y(Math.max(0, Math.min(116, v)));
    const N = conNotas(W, H, txt(0, 14, "Negro: datos. Azul: pronóstico y su margen al 95 %", { t: 14 }) + suelo(P.marco) + pol([[P.X(n - 1), P.Y(y[n - 1])], ...hs.map((h): P2 => [X(h), Yc(f(h) + 1.96 * d(h))]), ...[...hs].reverse().map((h): P2 => [X(h), Yc(f(h) - 1.96 * d(h))])], C.claro) + quebrada(y.map((v, t): P2 => [P.X(t), P.Y(v)]), C.muestra, 3) + quebrada(hs.map((h): P2 => [X(h), P.Y(f(h))]), C.estimacion, 4.5) + (ver === "si" ? hs.map((h) => circ(X(h), P.Y(SERIE[n - 1 + h]), 6, C.real, BORDE)).join("") : "") + txt(P.X(0), H - 6, "año 1", { t: 14 }) + txt(P.X(23), H - 6, "año 6", { a: "end", t: 14 }), {});
    s.pon(W, N.H, N.s);
    const mae = suma(hs.map((h) => Math.abs(SERIE[n - 1 + h] - f(h)))) / 8;
    nota.textContent = `Para el próximo trimestre dice ${num(f(1), 0)}, con un margen de ${num(1.96 * d(1), 0)}. ${frase}${ver === "si" ? ` En los ocho trimestres (rojo) falló en ${num(mae, 0)} en promedio.` : ""}`;
  };
  c.dibuja(pinta);
};

/** El nivel que persigue a los datos, según alfa. */
export const suavizamiento: Figura = (c) => {
  const Z = gauss(21, 40), base = Z.map((z, t) => 50 + 5 * z + (t >= 22 ? 14 : 0));
  const s = svg(c.raiz, "Cuarenta días, el nivel suavizado y el pronóstico"), nota = dice(c.raiz), m = mando(c.raiz, { rotulo: "Cuánto se corrige", letra: "α", min: 0.05, max: 1, paso: 0.05, valor: 0.3, formato: (v) => num(v, 2), alMover: () => pinta() });
  casos([m], [["Casi no se mueve", [0.05]], ["El ejemplo", [0.3]], ["Solo el último", [1]]]);
  const sigue = (a: number) => { const L = [base[0]], e: number[] = []; for (let t = 1; t < 40; t++) { e.push(base[t] - L[t - 1]); L.push(L[t - 1] + a * e[t - 1]); } return { L, s: Math.sqrt(suma(e.map((v) => v * v)) / 39) }; }, mejor = [...Array(20)].map((_, i) => 0.05 * (i + 1)).reduce((x, a) => (sigue(a).s < sigue(x).s ? a : x), 1);
  const pinta = () => {
    const a = m.valor(), { L, s: d } = sigue(a), W = s.ancho(), H = 300, P = plano(W, H, { x: [0, 52], y: [20, 100], izq: 10, der: 12, arr: 30, aba: 24 }), hs = [...Array(12)].map((_, i) => i + 1), sd = (h: number) => 1.96 * d * Math.sqrt(1 + (h - 1) * a * a), Yc = (v: number) => P.Y(Math.max(20, Math.min(99, v)));
    const N = conNotas(W, H, txt(0, 14, "Negro: cada día. Azul: el nivel y el pronóstico", { t: 14 }) + suelo(P.marco) + pol([...hs.map((h): P2 => [P.X(39 + h), Yc(L[39] + sd(h))]), ...[...hs].reverse().map((h): P2 => [P.X(39 + h), Yc(L[39] - sd(h))])], C.claro) + base.map((v, t) => circ(P.X(t), P.Y(v), 4, C.muestra)).join("") + quebrada([...L.map((v, t): P2 => [P.X(t), P.Y(v)]), [P.X(51), P.Y(L[39])]], C.estimacion, 4) + txt(P.X(0), H - 6, "día 1", { t: 14 }) + txt(P.X(39), H - 6, "hoy", { a: "middle", t: 14 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = `Pronostica ${num(L[39], 0)} para mañana. Al avanzar día por día falló en ${num(d, 1)}, en desviación estándar. ${a < 0.12 ? "Tarda semanas en notar que la serie subió." : a > 0.7 ? "Persigue cada salto, también los que no significan nada." : `El que menos falla aquí es ${num(mejor, 2)}.`}`;
  };
  c.dibuja(pinta);
};

/** Un golpe que se olvida, o que se queda, según fi. */
export const arima: Figura = (c) => {
  const Z = [3, 7, 12, 31].map((k) => gauss(k, 18));
  const s = svg(c.raiz, "Futuros posibles de una serie después de un mes muy alto"), nota = dice(c.raiz), m = mando(c.raiz, { rotulo: "Cuánto queda del mes", letra: "φ", min: 0, max: 1, paso: 0.05, valor: 0.7, formato: (v) => num(v, 2), alMover: () => pinta() });
  casos([m], [["No queda nada", [0]], ["El ejemplo", [0.7]], ["Se queda todo", [1]]]);
  const pinta = () => {
    const f = m.valor(), hs = [...Array(18)].map((_, i) => i + 1), F = (h: number) => 40 + f ** h * 20, sd = (h: number) => 4 * Math.sqrt(f === 1 ? h : (1 - f ** (2 * h)) / (1 - f * f)), W = s.ancho(), H = 300, P = plano(W, H, { x: [-1, 18], y: [18, 100], izq: 10, der: 12, arr: 30, aba: 46, xs: [0, 3, 6, 9, 12, 15, 18], rx: "meses adelante" }), Yc = (v: number) => P.Y(Math.max(18, Math.min(99, v)));
    const N = conNotas(W, H, txt(0, 14, "Azul: pronóstico y margen. Finas: futuros posibles", { t: 14 }) + suelo(P.marco) + pol([[P.X(0), P.Y(60)], ...hs.map((h): P2 => [P.X(h), Yc(F(h) + 1.96 * sd(h))]), ...[...hs].reverse().map((h): P2 => [P.X(h), Yc(F(h) - 1.96 * sd(h))])], C.claro) + lin([P.X(-1), P.Y(40)], [P.X(18), P.Y(40)], C.tinta, 2, CORTADA) + Z.map((z) => { let v = 20; return quebrada([[P.X(0), P.Y(60)], ...z.map((e, i): P2 => { v = f * v + 4 * e; return [P.X(i + 1), Yc(40 + v)]; })], C.tinta, 1.4); }).join("") + quebrada([[P.X(0), P.Y(60)], ...hs.map((h): P2 => [P.X(h), P.Y(F(h))])], C.estimacion, 5) + circ(P.X(0), P.Y(60), 8, C.muestra, BORDE), {});
    s.pon(W, N.H, N.s);
    nota.textContent = `Hoy está en 60 y su nivel es 40 (línea cortada). En tres meses se esperan ${num(F(3), 1)}. ${f === 1 ? "Con 1 no hay nivel al cual volver: el golpe se queda y el margen crece sin parar." : f === 0 ? "El mes alto no deja rastro." : `El margen crece al comienzo y se detiene cerca de ${num(1.96 * 4 / Math.sqrt(1 - f * f), 0)}.`}`;
  };
  c.dibuja(pinta);
};

/** El margen del total acumulado, según cuánto van juntos los meses. */
export const abanico: Figura = (c) => {
  const s = svg(c.raiz, "Ventas acumuladas en doce meses y su rango de 80 %"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const mr = mando(g, { rotulo: "Relación entre meses", letra: "ρ", min: 0, max: 1, paso: 0.05, valor: 0.2, formato: (v) => num(v, 2), alMover: () => pinta() }), ms = mando(g, { rotulo: "Desviación de un mes", min: 5, max: 30, paso: 1, valor: 15, formato: (v) => `${v} cajas`, alMover: () => pinta() });
  casos([mr, ms], [["Cada mes por su lado", [0, 15]], ["Algo en común", [0.2, 15]], ["Todos juntos", [1, 15]]]);
  const pinta = () => {
    const r = mr.valor(), d = ms.valor(), sd = (m: number, q: number) => 1.2816 * d * Math.sqrt(m + m * (m - 1) * q), W = s.ancho(), H = 300, P = plano(W, H, { x: [0, 12], y: [0, 1700], xs: [0, 3, 6, 9, 12], ys: [0, 400, 800, 1200, 1600], fy: (v) => num(v, 0), izq: 46, der: 14, arr: 30, aba: 46, rx: "meses" }), ms_ = [...Array(12)].map((_, i) => i + 1), borde = (q: number, k: number) => [[P.X(0), P.Y(0)] as P2, ...ms_.map((m): P2 => [P.X(m), P.Y(100 * m + k * sd(m, q))])];
    const N = conNotas(W, H, txt(0, 14, "Azul: total y su rango. Cortadas: si van juntos", { t: 14 }) + P.marco + pol([...borde(r, 1), ...borde(r, -1).slice(1).reverse()], C.claro) + quebrada(borde(1, 1), C.tinta, 1.8, CORTADA) + quebrada(borde(1, -1), C.tinta, 1.8, CORTADA) + quebrada(borde(0, 0), C.estimacion, 4.5), {});
    s.pon(W, N.H, N.s);
    const e = sd(12, r);
    nota.textContent = `El total del año estará entre ${num(1200 - e, 0)} y ${num(1200 + e, 0)} cajas 8 de cada 10 veces. ${r === 0 ? "Los meses malos se compensan con los buenos." : r === 1 ? "Si un mes falla, fallan todos hacia el mismo lado." : `Sin nada en común, el margen sería ${num(sd(12, 0), 0)} en lugar de ${num(e, 0)}.`}`;
  };
  c.dibuja(pinta);
};

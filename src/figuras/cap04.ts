import { azar, combina, cuantil, fijo, media, normal, num, Phi, S2, suma, tCuantil, tFuera } from "../comun/numeros";
import { GASTO } from "./ciudad3d";
import { anima, apunta, boton, C, CAMBIO, casos, circ, cuenta, dato, dice, el, elige, FIGURA, fila, filete, flechita, lin, mando, montana, pol, quebrada, real, rec, svg, txt, type Figura, type P2 } from "./kit";

const punteado = 'stroke-dasharray="7 6"', pct = (v: number) => `${Math.round(v * 100)} %`, eje = (X: (v: number) => number, vs: number[], y: number, f: (v: number) => string = num) => vs.map((v) => txt(X(v), y, f(v), { a: "middle" })).join("");
const campana = (z: number) => Math.exp((-z * z) / 2);
/** Área bajo una campana entre a y b, en las unidades del dibujo. */
const area = (X: (v: number) => number, Y: (v: number) => number, f: (v: number) => number, a: number, b: number, color: string, extra = "") => { const p: P2[] = [[X(a), Y(0)]]; for (let i = 0; i <= 60; i++) { const v = a + ((b - a) * i) / 60; p.push([X(v), Y(f(v))]); } p.push([X(b), Y(0)]); return pol(p, color, extra); };
const curva = (X: (v: number) => number, Y: (v: number) => number, f: (v: number) => number, a: number, b: number, color: string, w = 3, extra = "") => quebrada([...Array(121).keys()].map((i) => { const v = a + ((b - a) * i) / 120; return [X(v), Y(f(v))] as P2; }), color, w, extra);

/** Baja un dibujo para dejar sitio arriba a la nota. */
const baja = (q: number, dentro: string) => `<g transform="translate(0 ${q})">${dentro}</g>`;
/** Una nota al costado de lo que va de `a` a `b`, del lado donde entra. */
const costado = (W: number, a: number, b: number, y: number, t: string) => { const largo = t.length * 9 + 42, der = b + largo < W; return !der && a < largo ? "" : `<text class="mano" x="${der ? b + 40 : a - 40}" y="${y + 5}" text-anchor="${der ? "start" : "end"}" font-size="17" fill="currentColor">${t}</text>` + flechita([der ? b + 36 : a - 36, y], [der ? b + 6 : a - 6, y], 0.12); };

/** Ocho hogares: las etiquetas se barajan. */
export const baraja: Figura = (c) => {
  let y15 = 15, vistas: number[] = [], ahora: number[] | null = null, para = () => {};
  const base = () => [10, 12, 13, 17, y15, 18, 19, 20], SI = [4, 5, 6, 7], TODAS = combina([0, 1, 2, 3, 4, 5, 6, 7], 4), r = azar(41);
  const dif = (m: number[]) => { const v = base(); return suma(m.map((i) => v[i])) / 4 - suma(v.filter((_, i) => !m.includes(i))) / 4; };
  const s = svg(c.raiz, "Ocho hogares y la diferencia de cada barajada"), nota = dice(c.raiz), f = fila(c.raiz);
  // Primero viajan las etiquetas y después cae la diferencia. Desde la cuarta barajada, el viaje es corto.
  boton(f, "Barajar", () => {
    para();
    if (vistas.length >= 70) vistas = [];
    const de = ahora ?? SI, a = TODAS[Math.floor(r() * 70)];
    ahora = a;
    const viaja = (u: number) => {
      if (u < 1) return pinta(1, de, u);
      vistas.push(dif(a));
      para = anima(CAMBIO, (v) => pinta(v));
    };
    para = vistas.length < 3 ? anima(FIGURA, viaja) : anima(CAMBIO, viaja);
  }, true);
  boton(f, "Ver las 70", () => { para(); ahora = null; vistas = TODAS.map(dif); pinta(); });
  mando(c.raiz, { rotulo: "Gasto del quinto hogar", min: 11, max: 20, paso: 1, valor: 15, alMover: (v) => { para(); y15 = v; ahora = null; if (vistas.length) vistas = TODAS.map(dif); pinta(); } });
  const pinta = (cae = 1, de?: number[], u = 1) => {
    const W = s.ancho(), H = 424, v = base(), m = ahora ?? SI, obs = dif(SI), w = W / 8, X = (d: number) => W / 2 + (d / 8) * (W / 2 - 12), pie = H - 28, cuantas: Record<string, number> = {}, extremo = (d: number) => Math.abs(d) >= Math.abs(obs) - 1e-9;
    const casas = v.map((g, i) => rec(i * w + w * 0.16, 150 - g * 6, w * 0.68, g * 6, m.includes(i) && (!de || de.includes(i)) ? C.muestra : C.poblacion, filete) + txt(i * w + w / 2, 142 - g * 6, g, { a: "middle", t: 17, lectura: true })).join("");
    const ficha = (x: number, y: number) => rec(x - 17, y - 11, 34, 22, C.muestra) + txt(x, y + 5, "con", { a: "middle", t: 14, w: 600, color: C.poblacion }), cx = (i: number) => i * w + w / 2, van = de?.filter((i) => !m.includes(i)) ?? [], llegan = de ? m.filter((i) => !de.includes(i)) : [];
    const etiquetas = m.filter((i) => !llegan.includes(i)).map((i) => ficha(cx(i), 168)).join("") + van.map((i, k) => ficha(cx(i) + (cx(llegan[k]) - cx(i)) * u, 168 + Math.sin(Math.PI * u) * (12 + 8 * k))).join("");
    const e = Math.min(20, 150 / 9), a = Math.max(7, (W - 24) / 34);
    const pila = vistas.map((d, i) => { const k = d.toFixed(2), n = (cuantas[k] = (cuantas[k] ?? 0) + 1); return rec(X(d) - a / 2, pie - n * e - (i === vistas.length - 1 ? (1 - cae) * 180 : 0), a - 1.5, e - 1.5, extremo(d) ? C.estimacion : C.poblacion, `stroke="${C.tinta}" stroke-width="1.2"`); }).join("");
    s.pon(W, H, casas + lin([0, 150], [W, 150]) + txt(0, 206, 'En negro, los que llevan la etiqueta "con programa"', { w: 600, t: W < 420 ? 14 : 15 }) + lin([X(0), 220], [X(0), pie], C.tinta, 2, punteado) + [obs, -obs].map((d) => lin([X(d), 220], [X(d), pie], C.estimacion, 2)).join("") + pila + lin([0, pie], [W, pie]) + eje(X, [-6, -3, 0, 3, 6], H - 8) + etiquetas + apunta([W - 2, 242], [X(Math.abs(obs)) + 4, 286], ["lo que viste"], { a: "end", curva: 0.14 }));
    const n = vistas.filter(extremo).length;
    nota.textContent = !vistas.length ? `Los cuatro con programa gastan ${num(obs)} soles más. Si el programa no tuvo efecto, cada hogar habría gastado lo mismo con la otra etiqueta. Por eso las etiquetas se pueden barajar.` : vistas.length === 70 && !ahora ? `De las 70 maneras de repartir las etiquetas, ${n} dan una diferencia de ${num(Math.abs(obs))} o más hacia algún lado. p = ${n}/70 = ${fijo(n / 70, 3)}.` : `Esta barajada da ${num(vistas.at(-1)!)}. Llevas ${vistas.length} y ${n} ${n === 1 ? "llegó" : "llegaron"} tan lejos como la diferencia observada.`;
  };
  c.dibuja(() => pinta());
};

/** La curva de valores p y el corte que forma el intervalo. */
export const listaValores: Figura = (c) => {
  let sup = 0.5, alfa = 0.05, n = 600;
  const s = svg(c.raiz, "Valor p de cada porcentaje supuesto"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  mando(g, { rotulo: "Porcentaje supuesto", min: 0.4, max: 0.64, paso: 0.005, valor: sup, formato: (v) => `${num(v * 100, 1)} %`, alMover: (v) => { sup = v; pinta(); } });
  mando(g, { rotulo: "Nivel de significancia", min: 0.01, max: 0.3, paso: 0.01, valor: alfa, formato: num, alMover: (v) => { alfa = v; pinta(); } });
  elige(c.raiz, [[600, "600 casos"], [2400, "2400 casos"]], n, (v) => { n = v; pinta(); });
  const pinta = () => {
    const W = s.ancho(), H = 300, pie = H - 28, m = 0.52, ee = Math.sqrt((m * (1 - m)) / n), p = (t: number) => 2 * Phi(-Math.abs(m - t) / ee), X = (t: number) => ((t - 0.4) / 0.24) * W, Y = (v: number) => pie - v * (pie - 34), z = cuantil(1 - alfa / 2), a = m - z * ee, b = m + z * ee, ps = p(sup);
    s.pon(W, H + 34, baja(34, rec(X(a), Y(1), X(b) - X(a), pie - Y(1), C.poblacion, 'opacity=".5"') + curva(X, Y, p, 0.4, 0.64, C.estimacion, 4) + lin([0, Y(alfa)], [W, Y(alfa)], C.tinta, 2, punteado) + txt(4, Y(alfa) - 8, `corte: ${num(alfa)}`, { w: 600 }) + lin([X(a), pie - 5], [X(b), pie - 5], C.estimacion, 10) + lin([X(sup), pie], [X(sup), Y(ps)], C.tinta, 2) + circ(X(sup), Y(ps), 9, ps < alfa ? C.poblacion : C.muestra, filete) + txt(X(m), 22, "encuesta: 52 %", { a: "middle", w: 600 }) + lin([0, pie], [W, pie]) + eje(X, W < 420 ? [0.45, 0.5, 0.55, 0.6] : [0.42, 0.44, 0.46, 0.48, 0.5, 0.52, 0.54, 0.56, 0.58, 0.6, 0.62], H - 8, (v) => String(Math.round(v * 100)))) + (X(a) > 60 ? apunta([2, 17], [X(a) + 12, pie + 20], [W < 560 ? "gris claro: no se descarta" : "esta franja no se descarta: es el intervalo"], { a: "start", curva: 0.1 }) : ""));
    nota.textContent = `Si el porcentaje real fuera ${num(sup * 100, 1)} %, un resultado tan lejano como el observado saldría en ${num(ps * 100, 1)} de cada 100 encuestas. ${ps < alfa ? "Se descarta." : "No se descarta."} Los que no se descartan van de ${fijo(a * 100, 1)} a ${fijo(b * 100, 1)} %: ese es el intervalo del ${Math.round((1 - alfa) * 100)} %.`;
  };
  c.dibuja(pinta);
};

/** Dos montañas de promedios: se acercan al valor real y toman forma de campana. */
export const grandes: Figura = (c) => {
  let que = "ciudad", n = 2;
  const r0 = azar(12), POBL: Record<string, number[]> = { ciudad: GASTO, desigual: [...Array(900)].map(() => -Math.log(1 - r0()) * 20), dos: [...Array(900)].map((_, i) => (i < 180 ? 60 : 0)) };
  elige(c.raiz, [["ciudad", "Gasto en la Ciudad"], ["desigual", "Muy desigual"], ["dos", "Solo dos valores"]], que, (v) => { que = v; pinta(); }, "Población");
  const s = svg(c.raiz, "La población y la montaña de promedios"), nota = dice(c.raiz);
  mando(c.raiz, { rotulo: "Hogares en cada muestra", min: 0, max: 7, paso: 1, valor: 1, formato: (v) => String([1, 2, 5, 10, 20, 40, 80, 160][v]), alMover: (v) => { n = [1, 2, 5, 10, 20, 40, 80, 160][v]; pinta(); } });
  const pinta = () => {
    const v = POBL[que], mu = media(v), sd = Math.sqrt(S2(v)), W = s.ancho(), h = 150, H = 2 * h + 60, hi = 70, X = (x: number) => (x / hi) * W, r = azar(n * 7 + 1), prom = [...Array(1500)].map(() => { let t = 0; for (let i = 0; i < n; i++) t += v[Math.floor(r() * 900)]; return t / n; }), cas = Math.round(W / 7), g = (l: number[], color: string) => montana(l, { w: W, h, lo: 0, hi, casillas: cas, color, pie: 4 });
    const ee = sd / Math.sqrt(n), lejos = prom.filter((x) => Math.abs(x - mu) >= 5).length / 1500;
    s.pon(W, H + 4, txt(0, 18, "Los hogares", { w: 600 }) + `<g>${g(v, C.poblacion)}</g>` + lin([0, h - 4], [W, h - 4]) + `<g transform="translate(0 ${h + 24})">${txt(0, 18, "Los promedios de 1500 muestras", { w: 600 })}${g(prom, C.estimacion)}${lin([0, h - 4], [W, h - 4])}</g>` + real([X(mu), 28], [X(mu), h - 4], 3) + real([X(mu), h + 50], [X(mu), 2 * h + 20], 3) + txt(X(mu) + 8, 18, "promedio real", { w: 600 }) + eje(X, [10, 20, 30, 40, 50, 60], H - 8) + apunta([W - 2, h + 66], [X(mu + 1.6 * Math.min(ee, 9)), 2 * h - 4], W < 560 ? ["cada muestra da", "un promedio"] : ["cada muestra da un promedio:", "aquí caen los 1500"], { a: "end", curva: -0.1 }));
    nota.textContent = `El error estándar es ${num(ee)}. El ${pct(lejos)} de las muestras se aleja 5 soles o más del valor real. ${n < 10 ? "La montaña todavía se parece a la población." : n < 40 ? "Ya va tomando forma de campana." : "Es una campana angosta, aunque los hogares no lo sean."}`;
  };
  c.dibuja(pinta);
};

const poderDe = (k: number, z = 1.959964) => Phi(k - z) + Phi(-k - z);
/** Cuánto exagera, en promedio, un resultado que pasó el corte. */
const exagera = (k: number, z = 1.959964) => { const f = (x: number) => Math.exp((-x * x) / 2) / Math.sqrt(2 * Math.PI); return (k * Phi(k - z) + f(z - k) - k * Phi(-k - z) + f(z + k)) / poderDe(k, z) / k; };

/** Dos montañas: sin efecto y con él. */
export const poder: Figura = (c) => {
  let n = 40, d = 3;
  const s = svg(c.raiz, "Resultados posibles sin efecto y con efecto"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Hogares por grupo", min: 20, max: 400, paso: 10, valor: n, alMover: (v) => { n = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Efecto real, en soles", min: 0, max: 6, paso: 0.5, valor: d, formato: num, alMover: (v) => { d = v; pinta(); } });
  casos([m1, m2], [["Estudio chico", [40, 3]], ["Estudio bien planeado", [150, 3]], ["Sin efecto real", [40, 0]]]);
  const pinta = () => {
    const ee = 9 * Math.sqrt(2 / n), W = s.ancho(), H = 330, L = 10, X = (v: number) => ((v + L) / (2 * L)) * W, alto = 0.9 * Math.min(1, 1.2 / ee), f = (m: number) => (v: number) => campana((v - m) / ee) * alto, u = 1.959964 * ee, P = poderDe(d / ee), y1 = 140, y2 = H - 28, Y = (y: number) => (v: number) => y - v * 100;
    const mont = (y: number, m: number, color: string) => area(X, Y(y), f(m), -L, L, C.poblacion, filete) + (u < L ? area(X, Y(y), f(m), u, L, color) + area(X, Y(y), f(m), -L, -u, color) : "") + lin([0, y], [W, y]);
    s.pon(W, H + 34, baja(34, mont(y1, 0, C.muestra) + mont(y2, d, C.estimacion) + [u, -u].map((v) => lin([X(v), 26], [X(v), y2], C.tinta, 2, punteado)).join("") + real([X(d), y2 - 112], [X(d), y2], 3) + txt(0, 18, "Si no hay efecto", { w: 600 }) + txt(0, y1 + 28, `Si el efecto es ${num(d)}`, { w: 600, halo: C.escena }) + eje(X, [-8, -4, 0, 4, 8], H - 8)) + (u < 8.5 ? apunta([W - 2, 17], [X(u) + 3, 62], [W < 560 ? "el corte" : "de este corte en adelante se anuncia"], { a: "end", curva: 0.12 }) : "") + (d > 0 && X(Math.max(u, d) + ee * 0.6) < W - 40 ? apunta([W - 2, y1 + 62], [X(Math.max(u, d) + ee * 0.5), y2 - 12], ["se detecta"], { a: "end", curva: 0.12 }) : ""));
    nota.textContent = d === 0 ? "No hay efecto y las dos montañas son la misma. Pasa el corte el 5 %: son falsas alarmas." : `Pasa el corte el ${pct(P)} de los estudios: ese es el poder. ${P > 0.995 ? "Casi ningún estudio se pierde el efecto." : `Los demás, ${pct(1 - P)}, no lo detectan aunque existe.`} Los que lo detectan estiman, en promedio, ${num(exagera(d / ee), 1)} veces el efecto real.`;
  };
  c.dibuja(pinta);
};

/** Superficie de poder: entrevistas, efecto y altura. */
export const cerro: Figura = (c) => {
  let giro = 35, corte = true;
  const s = svg(c.raiz, "Superficie: el poder según entrevistas por grupo y efecto"), nota = dice(c.raiz);
  mando(c.raiz, { rotulo: "Girar", min: 0, max: 90, paso: 1, valor: giro, formato: (v) => `${v}°`, alMover: (v) => { giro = v; pinta(); } });
  const b = boton(fila(c.raiz), "Mostrar solo poder de 80 % o más", () => { corte = !corte; b.setAttribute("aria-pressed", String(corte)); pinta(); }, true);
  b.setAttribute("aria-pressed", "true");
  const K = 26, pd = (i: number, j: number) => poderDe((0.5 + (5.5 * j) / K) / (9 * Math.sqrt(2 / (20 + (380 * i) / K))));
  const pinta = () => {
    const W = s.ancho(), H = Math.min(480, W * 0.84 + 50), e = Math.min(W * 0.62, 480), a = (giro * Math.PI) / 180, co = Math.cos(a), si = Math.sin(a), P = (i: number, j: number, z: number): P2 => { const x = 0.5 - i / K, y = 0.5 - j / K, u = x * co - y * si, v = x * si + y * co; return [W / 2 + u * e, H * 0.68 + v * e * 0.42 - z * e * 0.4]; }, hondo = (i: number, j: number) => (0.5 - i / K) * si + (0.5 - j / K) * co;
    const celdas: { q: P2[]; h: number; p: number }[] = [];
    for (let i = 0; i < K; i++) for (let j = 0; j < K; j++) { const p = pd(i + 0.5, j + 0.5); celdas.push({ q: [[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]].map(([m, n]) => P(m, n, pd(m, n))), h: hondo(i + 0.5, j + 0.5), p }); }
    const suelo = pol([P(0, 0, 0), P(K, 0, 0), P(K, K, 0), P(0, K, 0)], "none", `${filete}`), pared = (i: number, j: number, m: number, n: number) => pol([P(i, j, 0), ...[...Array(K + 1).keys()].map((t) => { const x = i + ((m - i) * t) / K, y = j + ((n - j) * t) / K; return P(x, y, pd(x, y)); }), P(m, n, 0)], "#b8a67c", `stroke="${C.tinta}" stroke-width="1"`);
    const letra = (p: P2, t: string) => { const x = Math.min(W - 4, Math.max(4, p[0] + (p[0] > W * 0.5 ? 26 : -16))); return txt(x, p[1] + 44, t, { a: x < W * 0.35 ? "start" : x > W * 0.65 ? "end" : "middle", w: 600 }); };
    const azul = celdas.filter((k) => k.p >= 0.8).flatMap((k) => k.q).reduce((m, q) => (q[0] < m[0] ? q : m));
    s.pon(W, H + 40, baja(40, suelo + celdas.sort((x, y) => x.h - y.h).map((k) => pol(k.q, corte && k.p >= 0.8 ? C.estimacion : `hsl(42 ${20 + 25 * (1 - k.p)}% ${62 + 36 * k.p}%)`, `stroke="${corte && k.p >= 0.8 ? "#8fa9d6" : C.tinta}" stroke-width=".6"`)).join("") + pared(0, 0, K, 0) + pared(0, 0, 0, K) + letra(P(K * 0.6, 0, 0), "más entrevistas") + letra(P(0, K * 0.6, 0), "más efecto")) + apunta([2, 17], [azul[0] - 5, azul[1] + 36], [W < 560 ? "alto: se detecta casi siempre" : "mientras más alto, más seguido se detecta"], { a: "start", curva: 0.1 }));
    nota.textContent = "La altura es el poder. En azul, lo que llega a 80 %. El borde de lo azul baja en curva: con la mitad del efecto hacen falta cuatro veces más entrevistas.";
  };
  c.dibuja(pinta);
};

/** Tres usos de las mismas entrevistas. */
export const tamano: Figura = (c) => {
  let modo: "estimar" | "comparar" | "grupos" = "estimar", n = 1200, deff = 1, k = 4;
  elige(c.raiz, [["estimar", "Total"], ["comparar", "Dos mitades"], ["grupos", "Por grupos"]], modo, (v) => { modo = v; pinta(); }, "Uso de la muestra");
  const s = svg(c.raiz, "Entrevistas y margen de error"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  mando(g, { rotulo: "Entrevistas", min: 200, max: 4800, paso: 100, valor: n, alMover: (v) => { n = v; pinta(); } });
  mando(g, { rotulo: "Efecto de diseño", min: 1, max: 4, paso: 0.1, valor: deff, formato: (v) => num(v, 1), alMover: (v) => { deff = v; pinta(); } });
  const mk = mando(g, { rotulo: "Grupos", min: 2, max: 8, paso: 1, valor: k, alMover: (v) => { k = v; pinta(); } });
  const pinta = () => {
    mk.caja.style.display = modo === "grupos" ? "" : "none";
    const W = s.ancho(), ne = n / deff, partes = modo === "estimar" ? 1 : modo === "comparar" ? 2 : k, mar = 98 * Math.sqrt(1 / (ne / partes)), dif = mar * Math.SQRT2, tot = (n / 4800) * W, X = (v: number) => W / 2 + (v / 24) * (W / 2 - 8), alto = 34, y0 = 128, H = y0 + (modo === "comparar" ? 3 : partes) * alto + 44;
    const barra = rec(0, 30, tot, 34, C.poblacion, `${filete} stroke-dasharray="5 4"`) + [...Array(partes).keys()].map((i) => rec((tot * i) / partes, 30, tot / partes / deff, 34, C.muestra, partes > 1 ? 'stroke="#fff" stroke-width="2"' : "")).join("") + txt(0, 20, `${n} entrevistas, que equivalen a ${Math.round(ne)}`, { w: 600 });
    const franja = (i: number, m: number, t: string) => { const y = y0 + i * alto; return rec(X(-m), y, X(m) - X(-m), 20, C.estimacion) + txt(X(0), y + 15, `±${num(m, 1)}`, { a: "middle", color: "#fff", w: 600 }) + (W > 480 ? txt(0, y + 15, t, { t: 14, halo: C.escena }) : ""); };
    s.pon(W, H, barra + txt(0, 108, "Margen en puntos, con 95 % de confianza", { w: 600 }) + (modo === "comparar" ? franja(0, mar, "un grupo") + franja(1, mar, "el otro") + franja(2, dif, "la diferencia") : [...Array(partes).keys()].map((i) => franja(i, mar, modo === "estimar" ? "el total" : `grupo ${i + 1}`)).join("")) + lin([0, H - 30], [W, H - 30]) + eje(X, [-20, -10, 0, 10, 20], H - 8) + costado(W, 0, tot, 47, deff > 1.05 ? "lo hueco no agrega" : modo === "estimar" ? "todas cuentan" : `partidas en ${partes}`));
    nota.textContent = (modo === "estimar" ? `Para el total, ±${num(mar, 1)} puntos.` : modo === "comparar" ? `Cada mitad tiene ±${num(mar, 1)} y su diferencia, ±${num(dif, 1)}: el doble del margen del total. Con poder de 80 %, la menor diferencia detectable es de ${num((dif * 2.801585) / 1.959964, 1)} puntos.` : `Cada uno de los ${k} grupos tiene ±${num(mar, 1)}, aunque el total tenga ±${num(98 / Math.sqrt(ne), 1)}.`) + (deff > 1 ? " La parte hueca de la barra son entrevistas que no agregan información." : "");
  };
  c.dibuja(pinta);
};

/** Lo más chico que tu estudio puede ver. */
export const emd: Figura = (c) => {
  let n = 450, P = 0.5, deff = 1;
  const s = svg(c.raiz, "Efecto mínimo detectable según la muestra"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Hogares en el estudio", letra: "n", min: 100, max: 2000, paso: 50, valor: n, alMover: (v) => { n = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Reciben el programa", letra: "P", min: 0.1, max: 0.9, paso: 0.05, valor: P, formato: pct, alMover: (v) => { P = v; pinta(); } });
  const m3 = mando(g, { rotulo: "Efecto de diseño", min: 1, max: 8, paso: 0.5, valor: deff, formato: num, alMover: (v) => { deff = v; pinta(); } });
  casos([m1, m2, m3], [["Muestra chica", [200, 0.5, 1]], ["Muestra grande", [1800, 0.5, 1]], ["Pocos con programa", [450, 0.1, 1]]]);
  const pinta = () => {
    const f = (m: number) => 2.801585 * 9.02 * Math.sqrt(deff / (P * (1 - P) * m)), W = s.ancho(), H = 280, pie = H - 28, X = (m: number) => ((m - 100) / 1900) * (W - 20) + 10, Y = (v: number) => pie - (Math.min(v, 14) / 14) * (pie - 30), e = f(n);
    s.pon(W, H, pol([[X(100), Y(14)], ...[...Array(61).keys()].map((i) => { const m = 100 + (1900 * i) / 60; return [X(m), Y(f(m))] as P2; }), [X(2000), Y(14)]], C.poblacion, 'opacity=".55"') + apunta([X(n) > W * 0.6 ? X(n) - 20 : X(n) + 20, 60], [X(n) + 2, Y(e) - 12], ["tu estudio"], { a: X(n) > W * 0.6 ? "end" : "start", curva: 0.1 }) + curva(X, Y, f, 100, 2000, C.estimacion, 4) + real([0, Y(3)], [W, Y(3)], 3) + txt(X(n) > Math.max(W - 230, 200) ? X(n) - 16 : W - 24, Y(3) - 12, "el programa da 3 soles", { a: "end", w: 600 }) + circ(X(n), Y(e), 9, C.muestra) + txt(W - 4, 22, "efecto mínimo detectable", { a: "end", w: 600 }) + lin([0, pie], [W, pie]) + eje(X, [500, 1000, 1500], H - 8));
    cuenta(c.raiz, `≈ 2.8 × √( 9.02<sup>2</sup>${deff > 1 ? ` × ${dato(m3, num(deff))}` : ""} / (${dato(m2, fijo(P, 2))} × (1 − ${dato(m2, fijo(P, 2))}) × ${dato(m1, n)}) ) = <b>${num(e, 1)}</b>`);
    nota.textContent = `Este diseño detecta efectos de ${num(e, 1)} soles o más, con poder de 80 %. ${e <= 3 ? "Alcanza para un programa que da 3." : "Un programa que da 3 pasaría inadvertido demasiadas veces."}`;
  };
  c.dibuja(pinta);
};

/** Intervalo contra la franja de lo que no importa. */
export const noEsNo: Figura = (c) => {
  let m = 1, ee = 1.2, lim = 3;
  const s = svg(c.raiz, "El intervalo y la franja de efectos sin importancia"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  mando(g, { rotulo: "Diferencia observada", min: -5, max: 7, paso: 0.5, valor: m, formato: num, alMover: (v) => { m = v; pinta(); } });
  mando(g, { rotulo: "Error estándar", min: 0.3, max: 4, paso: 0.1, valor: ee, formato: num, alMover: (v) => { ee = v; pinta(); } });
  mando(g, { rotulo: "Menor diferencia que importa", min: 1, max: 6, paso: 0.5, valor: lim, formato: num, alMover: (v) => { lim = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), H = 220, X = (v: number) => W / 2 + (Math.max(-12, Math.min(12, v)) / 12) * (W / 2 - 6), a = m - 1.96 * ee, b = m + 1.96 * ee, a9 = m - 1.645 * ee, b9 = m + 1.645 * ee, sig = a > 0 || b < 0, chico = a9 > -lim && b9 < lim;
    s.pon(W, H, rec(X(-lim), 34, X(lim) - X(-lim), H - 62, C.poblacion, 'opacity=".6"') + txt(X(0), 22, "aquí no cambia la decisión", { a: "middle", w: 600 }) + lin([X(0), 34], [X(0), 120], C.tinta, 2, punteado) + lin([X(0), 148], [X(0), H - 28], C.tinta, 2, punteado) + lin([X(a), 100], [X(b), 100], C.estimacion, 5) + rec(X(a9), 90, X(b9) - X(a9), 20, C.estimacion) + circ(X(m), 100, 6, "#fff") + txt(Math.max(92, Math.min(W - 92, X(m))), 138, "grueso, 90 %; delgado, 95 %", { a: "middle", t: 14 }) + lin([0, H - 28], [W, H - 28]) + eje(X, [-10, -5, 0, 5, 10], H - 8) + costado(W, X(a), X(b), 100, "los datos"));
    nota.textContent = sig && chico ? "Hay una diferencia y es demasiado pequeña para importar. Las dos conclusiones son compatibles." : sig ? "El intervalo del 95 % no incluye el cero: hay evidencia de una diferencia." : chico ? `El intervalo del 90 % cabe entero en la franja. Si hay una diferencia, es menor que ${num(lim)}.` : "No se puede afirmar que hay diferencia ni que no la hay. El intervalo incluye el cero y también valores que importarían.";
  };
  c.dibuja(pinta);
};

/** Veinte cruces sin ninguna diferencia real. */
export const muchas: Figura = (c) => {
  let sem = 3, cor = "nada", veces = 0, conAlguna = 0;
  elige(c.raiz, [["nada", "Sin corregir"], ["bonf", "Bonferroni"], ["bh", "Benjamini-Hochberg"]], cor, (v) => { cor = v; veces = conAlguna = 0; pinta(); }, "Corrección");
  const s = svg(c.raiz, "Veinte valores p de cruces donde no hay diferencia"), nota = dice(c.raiz);
  const f = fila(c.raiz);
  const uno = () => { const r = azar(sem * 131); return [...Array(20)].map(() => r()); }, pasan = (p: number[]) => { if (cor === "nada") return p.map((x) => x < 0.05); if (cor === "bonf") return p.map((x) => x < 0.05 / 20); const o = [...p].sort((a, b) => a - b), k = o.findLastIndex((x, i) => x <= (0.05 * (i + 1)) / 20); return p.map((x) => k >= 0 && x <= o[k]); };
  boton(f, "Otra encuesta", () => { sem++; anota(); pinta(); }, true);
  boton(f, "Cien encuestas más", () => { for (let i = 0; i < 100; i++) { sem++; anota(); } pinta(); });
  const anota = () => { veces++; if (pasan(uno()).some(Boolean)) conAlguna++; };
  const pinta = () => {
    const p = uno(), ok = pasan(p), W = s.ancho(), col = W < 460 ? 4 : 5, w = W / col, h = 52, H = h * (20 / col);
    s.pon(W, H, p.map((x, i) => rec((i % col) * w + 2, Math.floor(i / col) * h + 2, w - 5, h - 6, ok[i] ? C.estimacion : C.poblacion) + txt((i % col) * w + w / 2, Math.floor(i / col) * h + (ok[i] ? 21 : 31), `p = ${fijo(x, 3)}`, { a: "middle", w: 600, color: ok[i] ? "#fff" : C.tinta, t: w < 80 ? 14 : 15 }) + (ok[i] ? `<text class="mano" x="${(i % col) * w + w / 2}" y="${Math.floor(i / col) * h + 39}" text-anchor="middle" font-size="15" fill="#fff">${w < 100 ? "falsa" : "falsa alarma"}</text>` : "")).join(""));
    const k = ok.filter(Boolean).length;
    nota.textContent = `Se cruzaron 20 preguntas con el sexo y ninguna tiene relación. En esta encuesta ${k === 0 ? "no salió ninguna" : k === 1 ? "salió una" : `salieron ${k}`}.${veces ? ` En ${conAlguna} de ${veces} encuestas (${pct(conAlguna / veces)}) habrías anunciado al menos un hallazgo falso.` : ""}`;
  };
  c.dibuja(pinta);
};

/** La t tiene más gente lejos del centro. */
export const tNoZ: Figura = (c) => {
  let n = 5;
  const s = svg(c.raiz, "Campana normal y campana t"), nota = dice(c.raiz);
  mando(c.raiz, { rotulo: "Casos en la muestra", min: 3, max: 60, paso: 1, valor: n, alMover: (v) => { n = v; pinta(); } });
  const pinta = () => {
    const v = n - 1, f = (t: number) => (1 + (t * t) / v) ** (-(v + 1) / 2), W = s.ancho(), H = 290, pie = H - 28, X = (t: number) => W / 2 + (t / 5) * (W / 2), k = Math.exp(lgam((v + 1) / 2) - lgam(v / 2)) * Math.sqrt(2 / v), g = (t: number) => f(t) * k, Y = (h: number) => pie - h * (pie - 34), q = tCuantil(0.975, v), fuera = tFuera(1.959964, v);
    s.pon(W, H + 34, baja(34, area(X, Y, g, -5, 5, C.poblacion) + area(X, Y, g, 1.96, 5, C.estimacion) + area(X, Y, g, -5, -1.96, C.estimacion) + curva(X, Y, g, -5, 5, C.estimacion, 4) + curva(X, Y, campana, -5, 5, C.tinta, 2.4, punteado) + [q, -q].map((t) => (Math.abs(t) < 5 ? lin([X(t), Y(0.3)], [X(t), pie], C.tinta, 3) : "")).join("") + txt(4, 20, "punteada, la normal; azul, la t", { w: 600 }) + lin([0, pie], [W, pie]) + eje(X, [-4, -2, 0, 2, 4], H - 8)) + apunta([W - 2, 96], [X(2.35), Y(g(2.35)) + 28], W < 560 ? ["las que se", "escapan"] : ["aquí el 1.96 no llega:", "son las que no cubre"], { a: "end", curva: 0.12 }));
    nota.textContent = `Con ${n} casos, un intervalo hecho con 1.96 contiene el valor real ${fijo(100 * (1 - fuera), 1)} de cada 100 veces, no 95. En azul, las veces que no lo contiene. Para cubrir 95 hay que multiplicar por ${fijo(q, 2)}, que son las líneas negras.`;
  };
  c.dibuja(pinta);
};
const lgam = (x: number): number => (x < 7 ? lgam(x + 1) - Math.log(x) : (x - 0.5) * Math.log(x) - x + 0.918938533 + 1 / (12 * x) - 1 / (360 * x ** 3));

/** Remuestrear hogares o remuestrear manzanas. */
export const bootNo: Figura = (c) => {
  let que = "hogares";
  const r = azar(77), M: number[][] = [...Array(30)].map(() => { const a = normal(r); return [...Array(10)].map(() => 20 + 9 * (Math.sqrt(0.1) * a + Math.sqrt(0.9) * normal(r))); }), plano = M.flat(), pm = M.map(media);
  elige(c.raiz, [["hogares", "Remuestrear hogares"], ["manzanas", "Remuestrear manzanas"]], que, (v) => { que = v; pinta(); });
  const s = svg(c.raiz, "Promedios de 1000 remuestreos"), nota = dice(c.raiz);
  const pinta = () => {
    const a = azar(5), v = [...Array(1000)].map(() => { let t = 0; if (que === "hogares") { for (let i = 0; i < 300; i++) t += plano[Math.floor(a() * 300)]; return t / 300; } for (let i = 0; i < 30; i++) t += pm[Math.floor(a() * 30)]; return t / 30; }), W = s.ancho(), H = 260, m = media(plano), lo = m - 3, hi = m + 3, X = (x: number) => ((x - lo) / 6) * W, ee = Math.sqrt(S2(v)), justo = 9 * Math.sqrt(1.9 / 300);
    s.pon(W, H + 34, baja(34, montana(v, { w: W, h: H, lo, hi, casillas: Math.round(W / 9), minimo: 150 }) + lin([0, H - 28], [W, H - 28]) + real([X(20), 34], [X(20), H - 28], 3) + txt(X(20), 22, "promedio real", { a: "middle", w: 600 }) + lin([X(m - 1.96 * justo), H - 34], [X(m + 1.96 * justo), H - 34], C.tinta, 6) + eje(X, [17, 18, 19, 20, 21, 22].filter((x) => x > lo + 0.2 && x < hi - 0.2), H - 8)) + apunta([2, 17], [X(m - 1.75 * justo), H - 8], [W < 560 ? "lo ancho que debería ser" : "así de ancha debería ser la montaña"], { a: "start", curva: -0.1 }));
    nota.textContent = `El bootstrap dice que el error estándar es ${num(ee)}. El correcto, para 30 manzanas de 10 hogares con correlación 0.10, es ${num(justo)}: la barra negra marca el intervalo correspondiente. ${que === "hogares" ? "Al tratar a los vecinos como si fueran independientes, la montaña sale demasiado angosta." : "Al remuestrear como se sorteó, la montaña se acerca al ancho correcto."}`;
  };
  c.dibuja(pinta);
};

/** Tabla de 2 por 2: lo observado contra lo esperado. */
export const ji: Figura = (c) => {
  let a = 120;
  const s = svg(c.raiz, "Lo observado y lo esperado en cada casilla"), nota = dice(c.raiz);
  mando(c.raiz, { rotulo: "Mujeres que responden sí, de 200", min: 60, max: 160, paso: 1, valor: a, alMover: (v) => { a = v; pinta(); } });
  const pinta = () => {
    const O = [[a, 200 - a], [100, 100]], si = (a + 100) / 2, Esp = [si, 200 - si], W = s.ancho(), H = 300, w = (W - 80) / 2, x2 = suma(O.flatMap((f) => f.map((o, j) => (o - Esp[j]) ** 2 / Esp[j]))), p = 2 * Phi(-Math.sqrt(x2)), k = Math.min(1, w / 210) * 0.62;
    s.pon(W, H + 34, baja(34, ["Sí", "No"].map((t, j) => txt(80 + w * j + w / 2, 18, t, { a: "middle", w: 600 })).join("") + O.map((f, i) => txt(0, 90 + i * 136, ["Mujeres", "Hombres"][i], { w: 600 }) + f.map((o, j) => { const cx = 80 + w * j + w / 2, cy = 88 + i * 136, L = Math.sqrt(o) * 13 * k, M = Math.sqrt(Esp[j]) * 13 * k; return rec(cx - L / 2, cy - L / 2, L, L, C.muestra) + rec(cx - M / 2, cy - M / 2, M, M, "none", `stroke="${C.estimacion}" stroke-width="4"`) + txt(cx, cy + 5, o, { a: "middle", color: "#fff", w: 600, t: 17 }) + txt(cx, cy + 64, `esperado ${num(Esp[j])}`, { a: "middle", t: 14 }); }).join("")).join(""))
      + apunta([2, 17], [80 + w * 0.5 - Math.sqrt(a) * 13 * k * 0.3, 119 - Math.sqrt(a) * 6.5 * k], [W < 560 ? "negro: observado" : "negro: lo observado"], { a: "start", curva: -0.1 }) + apunta([W - 2, 17], [80 + w * 1.5 + Math.max(20, Math.sqrt(Esp[1]) * 13 * k * 0.3), 116 - Math.sqrt(Esp[1]) * 6.5 * k], [W < 560 ? "azul: esperado" : "azul: lo esperado"], { a: "end", curva: 0.1 }));
    nota.textContent = `En negro, lo observado. En azul, lo esperado si la respuesta no dependiera del sexo. La distancia total es χ² = ${fijo(x2, 2)} y su valor p, ${p < 0.001 ? "menos de 0.001" : fijo(p, 3)}.`;
  };
  c.dibuja(pinta);
};

/** Qué tan bien explica cada porcentaje lo que viste. */
export const verosimilitud: Figura = (c) => {
  let n = 10, p = 0.5;
  elige(c.raiz, [[10, "7 de 10"], [40, "28 de 40"], [100, "70 de 100"], [400, "280 de 400"]], n, (v) => { n = v; pinta(); }, "Datos");
  const s = svg(c.raiz, "Verosimilitud de cada porcentaje"), nota = dice(c.raiz);
  mando(c.raiz, { rotulo: "Porcentaje supuesto", min: 0.02, max: 0.98, paso: 0.01, valor: p, formato: pct, alMover: (v) => { p = v; pinta(); } });
  const pinta = () => {
    const k = 0.7 * n, l = (q: number) => k * Math.log(q / 0.7) + (n - k) * Math.log((1 - q) / 0.3), f = (q: number) => Math.exp(l(q)), W = s.ancho(), H = 290, pie = H - 28, X = (q: number) => q * W, Y = (v: number) => pie - v * (pie - 34), pts: P2[] = [];
    for (let i = 1; i < 400; i++) pts.push([X(i / 400), Y(f(i / 400))]);
    const v = f(p), veces = 1 / v;
    const q = 0.7 - 0.6 * Math.sqrt(0.21 / n);
    s.pon(W, H + 34, baja(34, pol([[0, pie], ...pts, [W, pie]], C.poblacion) + quebrada(pts, C.estimacion, 4) + lin([X(0.7), 30], [X(0.7), pie], C.estimacion, 2, punteado) + txt(X(0.7), 20, "70 %", { a: "middle", w: 600 }) + lin([X(p), pie], [X(p), Y(v)], C.tinta, 3) + circ(X(p), Y(v), 9, C.muestra) + lin([0, pie], [W, pie]) + eje(X, [0.2, 0.4, 0.6, 0.8], H - 8, (q) => String(Math.round(q * 100)))) + apunta([2, 17], [X(q) - 5, 34 + Y(f(q)) - 4], [W < 560 ? "más alto: explica mejor" : "más alto: explica mejor los datos"], { a: "start", curva: -0.08 }));
    nota.textContent = Math.abs(p - 0.7) < 0.001 ? "Estás en la cumbre: ningún otro porcentaje explica mejor los datos." : `Un 70 % explica los datos ${veces >= 1e6 ? "más de un millón de" : veces >= 100 ? Math.round(veces).toLocaleString("en-US").replace(/,/g, " ") : num(veces, 1)} veces mejor que un ${pct(p)}.`;
  };
  c.dibuja(pinta);
};

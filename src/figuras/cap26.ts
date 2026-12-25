import { azar, cuantil, fijo, lnGamma, media, normal as gauss, num, Phi, S2 } from "../comun/numeros";
import { boton, C, casos, circ, dice, el, elige, fila, filete, lin, mando, pol, rec, svg, txt, type Figura, type P2 } from "./kit";
import { conNotas } from "./notas";
import { plano } from "./plano";

const CORTADA = 'stroke-dasharray="7 6"';
const lnC = (n: number, k: number) => lnGamma(n + 1) - lnGamma(k + 1) - lnGamma(n - k + 1);
const bin = (n: number, p: number, k: number) => (k > n ? 0 : Math.exp(lnC(n, k) + k * Math.log(p) + (n - k) * Math.log(1 - p)));
const poi = (l: number, k: number) => Math.exp(k * Math.log(l) - l - lnGamma(k + 1));
const hasta = (n: number) => [...Array(n + 1).keys()];
const pct = (p: number) => (p > 0 && p < 0.001 ? "menos de 0.1\u00a0%" : `${num(100 * p, 1)}\u00a0%`);
/** Números del eje sin que se toquen. */
const marcas = (tope: number, W: number) => { const paso = [1, 2, 5, 10, 20, 50].find((s) => (tope / s) * 30 < W)!; return hasta(Math.floor(tope / paso)).map((i) => i * paso); };

/** Barras con la probabilidad de cada conteo; las que cumplen `marca` van llenas. */
export const binomial: Figura = (c) => {
  const s = svg(c.raiz, "Probabilidad de cada número de síes"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const mn = mando(g, { rotulo: "Hogares visitados", letra: "n", min: 1, max: 50, paso: 1, valor: 10, alMover: () => pinta() }), mp = mando(g, { rotulo: "Probabilidad de sí", letra: "p", min: 0.05, max: 0.95, paso: 0.05, valor: 0.3, formato: (v) => fijo(v, 2), alMover: () => pinta() }), mk = mando(g, { rotulo: "Hogares con sí", letra: "k", min: 0, max: 50, paso: 1, valor: 1, alMover: () => pinta() });
  casos([mn, mp, mk], [["1 de 10", [10, 0.3, 1]], ["5 de 50", [50, 0.3, 5]]]);
  const pinta = () => {
    const n = mn.valor(), p = mp.valor(), k = Math.min(n, mk.valor()), P = hasta(n).map((j) => bin(n, p, j)), W = s.ancho(), H = 260, pie = H - 40, mx = Math.max(...P), w = (W - 16) / (n + 1), alto = (v: number) => (v / mx) * (pie - 14), X = (j: number) => 8 + (j + 0.5) * w, cola = P.slice(0, k + 1).reduce((a, b) => a + b, 0);
    const N = conNotas(W, H, P.map((v, j) => rec(8 + j * w + w * 0.1, pie - alto(v), w * 0.8, alto(v), j <= k ? C.estimacion : C.poblacion, `stroke="${C.tinta}" stroke-width="1.2"`)).join("") + lin([0, pie], [W, pie]) + marcas(n, W).map((j) => txt(X(j), H - 9, j, { a: "middle", t: 14 })).join("") + pol([[X(n * p), pie + 1], [X(n * p) + 7, pie + 11], [X(n * p) - 7, pie + 11]], C.tinta), { arriba: [{ q: [X(k), pie - alto(P[k])], t: k === 0 ? "ninguno" : `${k} o menos: ${pct(cola)}` }] });
    s.pon(W, N.H, N.s);
    nota.textContent = `Se esperan ${num(n * p)} hogares con sí, donde está el triángulo. ${k ? `Encontrar ${k} o menos` : "No encontrar ninguno"} pasa en ${pct(cola)} de las muestras de ${n}.`;
  };
  c.dibuja(pinta);
};

/** La misma muestra, con reposición y sin ella. */
export const hipergeometrica: Figura = (c) => {
  const s = svg(c.raiz, "Conteo de errores con reposición y sin ella"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const mN = mando(g, { rotulo: "Expedientes en la lista", letra: "N", min: 20, max: 400, paso: 20, valor: 20, alMover: () => pinta() }), mn = mando(g, { rotulo: "Expedientes revisados", letra: "n", min: 1, max: 20, paso: 1, valor: 8, alMover: () => pinta() });
  casos([mN, mn], [["Lista corta", [20, 8]], ["Lista larga", [400, 8]], ["Se revisa todo", [20, 20]]]);
  const pinta = () => {
    const n = mn.valor(), N0 = mN.valor(), K = N0 / 4, h = hasta(n).map((k) => (k > K || n - k > N0 - K ? 0 : Math.exp(lnC(K, k) + lnC(N0 - K, n - k) - lnC(N0, n)))), b = hasta(n).map((k) => bin(n, 0.25, k)), tope = Math.max(4, Math.min(n, 12)), W = s.ancho(), H = 250, pie = H - 30, mx = Math.max(...h, ...b), w = W / (tope + 1), Y = (v: number) => pie - (v / mx) * (pie - 14), X = (j: number) => (j + 0.5) * w, k0 = h.indexOf(Math.max(...h));
    const N = conNotas(W, H, hasta(tope).map((k) => rec(k * w + w * 0.12, Y(h[k] ?? 0), w * 0.76, pie - Y(h[k] ?? 0), C.estimacion) + rec(k * w + w * 0.12, Y(b[k] ?? 0), w * 0.76, pie - Y(b[k] ?? 0), "none", filete) + txt(X(k), H - 9, k, { a: "middle", t: 14 })).join("") + lin([0, pie], [W, pie]), { arriba: [{ q: [X(k0), Y(h[k0])], t: "en azul, sin reposición" }, { q: [X(Math.min(tope, k0 + 2)), Y(b[Math.min(tope, k0 + 2)] ?? 0)], x: W - 80, t: "el borde: la binomial" }] });
    s.pon(W, N.H, N.s);
    nota.textContent = n === N0 ? `Se revisan los ${N0} y siempre aparecen los ${K} errores. La binomial no lo sabe.` : `Uno de cada cuatro expedientes tiene error. La varianza sin reposición es ${fijo((N0 - n) / (N0 - 1), 2)} veces la de la binomial. No encontrar ninguno: ${pct(h[0])}, y con la binomial, ${pct(b[0])}.`;
  };
  c.dibuja(pinta);
};

/** El día partido en ratos: la binomial llega a la Poisson. */
export const poisson: Figura = (c) => {
  const s = svg(c.raiz, "Reclamos por día según la Poisson y según el día partido en ratos"), nota = dice(c.raiz), R = [5, 10, 20, 50, 1000], g = el("div", "mandos", "", c.raiz);
  const ml = mando(g, { rotulo: "Reclamos por día, en promedio", letra: "λ", min: 0.5, max: 10, paso: 0.5, valor: 2, alMover: () => pinta() }), mm = mando(g, { rotulo: "Ratos en que se parte el día", min: 0, max: 4, paso: 1, valor: 1, formato: (v) => String(R[v]), alMover: () => pinta() });
  const pinta = () => {
    const l = ml.valor(), m = R[mm.valor()], imposible = l > m, tope = Math.max(6, Math.ceil(l + 3.2 * Math.sqrt(l))), W = s.ancho(), H = 250, pie = H - 30, p = hasta(tope).map((k) => poi(l, k)), b = hasta(tope).map((k) => (imposible ? 0 : l === m ? Number(k === m) : bin(m, l / m, k))), mx = Math.max(...p) * 1.45, w = W / (tope + 1), Y = (v: number) => pie - (Math.min(v, mx) / mx) * (pie - 8), X = (j: number) => (j + 0.5) * w, k0 = Math.floor(l), k1 = Math.min(tope, k0 + 2);
    const N = conNotas(W, H, hasta(tope).map((k) => rec(k * w + w * 0.12, Y(b[k]), w * 0.76, pie - Y(b[k]), C.poblacion, `stroke="${C.tinta}" stroke-width="1.2"`) + (w > 20 || k % 2 === 0 ? txt(X(k), H - 9, k, { a: "middle", t: 14 }) : "")).join("") + lin([0, pie], [W, pie]) + hasta(tope).map((k) => circ(X(k), Y(p[k]), 6, C.estimacion, 'stroke="#fff" stroke-width="1.5"')).join(""), { arriba: [!imposible && { q: [X(Math.max(0, k0 - 1)), Y(b[Math.max(0, k0 - 1)])], x: 70, t: "las barras: la binomial" }, { q: [X(k1), Y(p[k1]) - 8], x: W - 80, t: "los puntos: la Poisson" }] });
    s.pon(W, N.H, N.s);
    const lejos = Math.max(...p.map((v, k) => Math.abs(v - b[k]))), cinco = 1 - hasta(4).reduce((a, k) => a + poi(l, k), 0);
    nota.textContent = imposible ? `En ${m} ratos no caben ${num(l)} reclamos. Hay que partir el día en ratos más cortos.` : `${lejos < 0.004 ? `Con ${m} ratos ya no se nota la diferencia.` : `Con ${m} ratos la mayor diferencia es de ${num(100 * lejos, 1)} puntos.`} Días con 5 reclamos o más: ${pct(cinco)}.`;
  };
  c.dibuja(pinta);
};

/** La misma media, con personas cada vez más distintas. */
export const binomialNegativa: Figura = (c) => {
  const s = svg(c.raiz, "Visitas a la posta con la misma media y distinta dispersión"), nota = dice(c.raiz), R = [0.3, 0.5, 1, 2, 5, 20, 100], mu = 2;
  const m = mando(c.raiz, { rotulo: "Parecido entre personas", letra: "r", min: 0, max: 6, paso: 1, valor: 2, formato: (v) => num(R[v]), alMover: () => pinta() });
  casos([m], [["Muy distintas", [0]], ["Distintas", [2]], ["Casi iguales", [6]]]);
  const pinta = () => {
    const r = R[m.valor()], nb = hasta(12).map((k) => Math.exp(lnGamma(k + r) - lnGamma(r) - lnGamma(k + 1) + r * Math.log(r / (r + mu)) + k * Math.log(mu / (r + mu)))), p = hasta(12).map((k) => poi(mu, k)), W = s.ancho(), H = 260, pie = H - 30, mx = Math.max(0.36, nb[0]), w = W / 13, Y = (v: number) => pie - (v / mx) * (pie - 10), X = (j: number) => (j + 0.5) * w;
    const N = conNotas(W, H, nb.map((v, k) => rec(k * w + w * 0.12, Y(v), w * 0.76, pie - Y(v), C.poblacion, `stroke="${C.tinta}" stroke-width="1.2"`) + txt(X(k), H - 9, k, { a: "middle", t: 14 })).join("") + lin([0, pie], [W, pie]) + p.map((v, k) => circ(X(k), Y(v), 6, C.estimacion, 'stroke="#fff" stroke-width="1.5"')).join(""), { arriba: [{ q: [X(0) + 4, Y(nb[0])], x: 78, t: "los que no van nunca" }, { q: [X(4), Y(p[4]) - 8], x: W * 0.7, t: "los puntos: la Poisson" }] });
    s.pon(W, N.H, N.s);
    const cola = 1 - nb.slice(0, 8).reduce((a, b) => a + b, 0);
    nota.textContent = `Media 2 y varianza ${num(mu + (mu * mu) / r)}. De 500 personas, ${Math.round(500 * nb[0])} no van nunca y ${Math.round(500 * cola)} van 8 veces o más. Con la Poisson serían 68 y 1.`;
  };
  c.dibuja(pinta);
};

/** Un corte fijo en −2 y una población que se mueve. */
export const normal: Figura = (c) => {
  const s = svg(c.raiz, "Puntajes z de talla y parte por debajo de menos dos"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const mm = mando(g, { rotulo: "Media de la población", letra: "μ", min: -2, max: 1, paso: 0.1, valor: -1, formato: (v) => num(v, 1), alMover: () => pinta() }), ms = mando(g, { rotulo: "Desviación", letra: "σ", min: 0.6, max: 1.5, paso: 0.1, valor: 1, formato: (v) => num(v, 1), alMover: () => pinta() });
  casos([mm, ms], [["Referencia", [0, 1]], ["Provincia", [-1, 1]]]);
  const pinta = () => {
    const m = mm.valor(), d = ms.valor(), W = s.ancho(), H = 260, P = plano(W, H, { x: [-5.5, 4], y: [0, 0.7], xs: [-4, -2, 0, 2], izq: 4, der: 4, arr: 8, aba: 30 }), f = (x: number) => Math.exp(-(((x - m) / d) ** 2) / 2) / (d * Math.sqrt(2 * Math.PI)), area: P2[] = [];
    for (let x = -5.5; x <= -1.999; x += 0.05) area.push([P.X(x), P.Y(f(x))]);
    const bajo = Phi((-2 - m) / d), lejos = num(Math.abs(2 + m) / d), N = conNotas(W, H, pol([[P.X(-5.5), P.Y(0)], ...area, [P.X(-2), P.Y(f(-2))], [P.X(-2), P.Y(0)]], C.estimacion) + P.curva((x) => Math.exp((-x * x) / 2) / Math.sqrt(2 * Math.PI), C.tinta, 2, CORTADA) + P.curva(f, C.tinta, 4) + P.marco + lin([P.X(-2), P.Y(0.62)], [P.X(-2), P.Y(0)], C.tinta, 3) + [-1, 1].map((k) => circ(P.X(m + k * d), P.Y(f(m + k * d)), 6, C.poblacion, filete)).join(""), { arriba: [{ q: [P.X(-2), P.Y(0.62)], x: P.X(-3.4), t: `bajo el corte: ${pct(bajo)}` }, { q: [P.X(m + d) + 7, P.Y(f(m + d)) - 5], x: W - 70, t: "a una desviación, donde más cae" }] });
    s.pon(W, N.H, N.s);
    nota.textContent = `${lejos === "0" ? "El corte coincide con la media." : `El corte está ${lejos} ${lejos === "1" ? "desviación" : "desviaciones"} por debajo de esta media.`} Por debajo queda el ${pct(bajo)}; en la referencia, punteada, el 2.3 %.`;
  };
  c.dibuja(pinta);
};

/** Los mismos ingresos en soles y en logaritmos. */
export const lognormal: Figura = (c) => {
  let ver = "soles";
  elige(c.raiz, [["soles", "En soles"], ["log", "En logaritmos"]], ver, (v) => { ver = v; pinta(); }, "Escala");
  const s = svg(c.raiz, "Distribución del ingreso, con su mediana y su media"), nota = dice(c.raiz);
  const m = mando(c.raiz, { rotulo: "Desviación del logaritmo", letra: "s", min: 0.1, max: 1.2, paso: 0.1, valor: 0.7, formato: (v) => num(v, 1), alMover: () => pinta() });
  casos([m], [["Parejos", [0.2]], ["Ciudad", [0.7]], ["Muy desiguales", [1.2]]]);
  const pinta = () => {
    const d = m.valor(), me = 1200, mu = me * Math.exp((d * d) / 2), W = s.ancho(), H = 250, enLog = ver === "log", f = (x: number) => (x <= 0 ? 0 : Math.exp(-(((Math.log(x / me)) / d) ** 2) / 2) / (enLog ? 1 : x / me)), x0 = enLog ? Math.log(40) : 0, x1 = enLog ? Math.log(36000) : 6000, F = (v: number) => (enLog ? f(Math.exp(v)) : f(v)), T = (v: number) => (enLog ? Math.log(v) : v);
    let mx = 0; for (let i = 1; i < 300; i++) mx = Math.max(mx, F(x0 + ((x1 - x0) * i) / 300));
    const P = plano(W, H, { x: [x0, x1], y: [0, mx * 1.04], xs: enLog ? [100, 1000, 10000].map(Math.log) : W > 500 ? [0, 1000, 2000, 3000, 4000, 5000] : [0, 2000, 4000], fx: (v) => num(enLog ? Math.round(Math.exp(v)) : v), izq: 14, der: 14, arr: 6, aba: 48, rx: enLog ? "soles, cada marca es 10 veces la anterior" : "soles" }), area: P2[] = [];
    for (let i = 0; i <= 240; i++) { const x = x0 + ((x1 - x0) * i) / 240; area.push([P.X(x), P.Y(F(x))]); }
    const N = conNotas(W, H, pol([...area, [P.X(x1), P.Y(0)], [P.X(x0), P.Y(0)]], C.poblacion, filete) + P.marco + lin([P.X(T(me)), P.Y(mx * 1.04)], [P.X(T(me)), P.Y(0)], C.tinta, 3, CORTADA) + lin([P.X(T(mu)), P.Y(mx * 1.04)], [P.X(T(mu)), P.Y(0)], C.estimacion, 4), { arriba: [{ q: [P.X(T(me)), 6], x: P.X(T(me)) - 60, t: "la mediana" }, { q: [P.X(T(mu)), 6], x: P.X(T(mu)) + 70, t: "la media" }] });
    s.pon(W, N.H, N.s);
    nota.textContent = `Mediana 1200 y media ${Math.round(mu)} soles. El 95 % central va de ${Math.round(me * Math.exp(-1.96 * d))} a ${Math.round(me * Math.exp(1.96 * d))}. ${enLog ? "En logaritmos, la misma gente forma una campana." : "En soles hay una cola a la derecha."}`;
  };
  c.dibuja(pinta);
};

/** Lo que ya se esperó no cambia lo que falta. */
export const exponencial: Figura = (c) => {
  const s = svg(c.raiz, "Parte de las esperas que sigue después de cada minuto"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const ms = mando(g, { rotulo: "Minutos ya esperados", min: 0, max: 15, paso: 1, valor: 0, alMover: () => pinta() }), mt = mando(g, { rotulo: "Minutos adicionales", letra: "t", min: 1, max: 10, paso: 1, valor: 5, alMover: () => pinta() });
  casos([ms, mt], [["Al llegar", [0, 5]], ["Tras 10 minutos", [10, 5]]]);
  const pinta = () => {
    const a = ms.valor(), t = mt.valor(), W = s.ancho(), H = 260, S = (x: number) => Math.exp(-x / 5), P = plano(W, H, { x: [0, 26], y: [0, 1.03], xs: [0, 5, 10, 15, 20, 25], ys: [0, 0.5, 1], arr: 10, izq: 34, rx: "minutos" }), bajo = (de: number, color: string) => { const p: P2[] = []; for (let x = de; x <= 26.01; x += 0.25) p.push([P.X(Math.min(26, x)), P.Y(S(x))]); return pol([[P.X(de), P.Y(0)], ...p, [P.X(26), P.Y(0)]], color); };
    const barra = (x: number, color: string) => lin([P.X(x), P.Y(0)], [P.X(x), P.Y(S(x))], color, 6);
    const N = conNotas(W, H, bajo(a, C.claro) + P.marco + P.curva(S, C.tinta, 4) + barra(a, C.tinta) + barra(a + t, C.estimacion), { arriba: [{ q: [P.X(a), P.Y(S(a))], x: P.X(a) + 60, t: `siguen a los ${a} minutos: ${pct(S(a))}` }, { q: [P.X(a + t), P.Y(S(a + t))], x: Math.min(W - 60, P.X(a + t) + 90), t: `y a los ${a + t}: ${pct(S(a + t))}` }] });
    s.pon(W, N.H, N.s);
    nota.textContent = `De quienes ya esperaron ${a} minutos, el ${pct(S(t))} espera más de ${t} adicionales. El porcentaje es el mismo con cualquier espera previa.`;
  };
  c.dibuja(pinta);
};

/** Las tres curvas que salen de la normal. */
export const jiTF: Figura = (c) => {
  let que = "ji";
  elige(c.raiz, [["ji", "Chi cuadrado"], ["t", "t"], ["f", "F"]], que, (v) => { que = v; pinta(); }, "Distribución");
  const s = svg(c.raiz, "Curva de la distribución elegida"), nota = dice(c.raiz), m = mando(c.raiz, { rotulo: "Grados de libertad", min: 1, max: 40, paso: 1, valor: 4, alMover: () => pinta() });
  casos([m], [["Pocos", [2]], ["Medio", [10]], ["Muchos", [40]]]);
  const densidad: Record<string, (x: number, v: number) => number> = {
    ji: (x, v) => (x <= 0 ? 0 : Math.exp((v / 2 - 1) * Math.log(x) - x / 2 - (v / 2) * Math.LN2 - lnGamma(v / 2))),
    t: (x, v) => Math.exp(lnGamma((v + 1) / 2) - lnGamma(v / 2) - 0.5 * Math.log(v * Math.PI) - ((v + 1) / 2) * Math.log(1 + (x * x) / v)),
    f: (x, v) => { const a = 3; return x <= 0 ? 0 : Math.exp((a / 2) * Math.log(a / v) + (a / 2 - 1) * Math.log(x) - ((a + v) / 2) * Math.log(1 + (a * x) / v) - lnGamma(a / 2) - lnGamma(v / 2) + lnGamma((a + v) / 2)); },
  };
  const pinta = () => {
    const v = m.valor(), f = (x: number) => densidad[que](x, v), W = s.ancho(), H = 260, r = que === "ji" ? [0, v < 7 ? 20 : v < 17 ? 40 : 70] : que === "t" ? [-5, 5] : [0, 6], n = 260; let area = 0, corte = r[1];
    // El 5 % más alejado, sumando la curva desde cero. Con x = u² la suma no se pierde junto al cero, donde la curva puede ser infinita. En la t van las dos colas.
    const paso = 0.004, meta = que === "t" ? 0.475 : 0.95;
    for (let u = 0; u < 30; u += paso) { const w = u + paso / 2, mas = f(w * w) * 2 * w * paso; if (area + mas >= meta) { corte = (u + (paso * (meta - area)) / mas) ** 2; break; } area += mas; }
    const tope = que === "t" ? 0.42 : que === "f" ? 0.8 : v <= 2 ? 0.55 : Math.max(...hasta(n).map((i) => f((r[1] * i) / n))) * 1.1, P = plano(W, H, { x: [r[0], r[1]], y: [0, tope], xs: que === "ji" ? hasta(r[1] / 10).map((i) => 10 * i) : que === "t" ? [-4, -2, 0, 2, 4] : [0, 1, 2, 3, 4, 5, 6], izq: 6, der: 8, arr: 8, aba: 30 }), g = (x: number) => Math.min(tope, f(x));
    const cola = (de: number, a: number) => { const p: P2[] = []; for (let i = 0; i <= 60; i++) { const x = de + ((a - de) * i) / 60; p.push([P.X(x), P.Y(g(x))]); } return de >= a ? "" : pol([[P.X(de), P.Y(0)], ...p, [P.X(a), P.Y(0)]], C.estimacion); };
    const centro = que === "ji" ? v : que === "f" ? 1 : 0;
    const N = conNotas(W, H, cola(corte, r[1]) + (que === "t" ? cola(r[0], -corte) + P.curva((x) => Math.exp((-x * x) / 2) / Math.sqrt(2 * Math.PI), C.tinta, 2, CORTADA) : "") + P.curva(f, C.tinta, 4, "", que === "t" ? r[0] : r[1] / 900) + P.marco + (que === "t" ? "" : lin([P.X(centro), P.Y(0)], [P.X(centro), P.Y(g(centro))], C.tinta, 2.4, CORTADA)), { arriba: [que === "t" ? { q: [P.X(-0.4), P.Y(0.37)], x: P.X(-2.6), t: "punteada, la normal" } : { q: [P.X(centro), P.Y(g(centro))], x: P.X(centro) + (que === "ji" && v > 30 ? -60 : 70), t: que === "ji" ? "la media: los grados de libertad" : "1: las dos varianzas iguales" }, corte < r[1] && { q: [P.X(corte), P.Y(g(corte))], x: Math.min(W - 60, P.X(corte) + 60), t: `5 % desde ${num(corte)}` }] });
    s.pon(W, N.H, N.s);
    nota.textContent = que === "ji" ? `Con ${v} ${v === 1 ? "grado" : "grados"} de libertad, la media es ${v}. Solo el 5 % de las veces pasa de ${num(corte)}.` : que === "t" ? `Con ${v} ${v === 1 ? "grado" : "grados"} de libertad, el 95 % central llega a ${num(corte)}. En la normal llega a 1.96.` : `Con 3 grados arriba y ${v} abajo, la F pasa de ${num(corte)} solo el 5 % de las veces.`;
  };
  c.dibuja(pinta);
};

/** Datos ordenados contra los cuantiles de la normal. */
export const ajusteDistribucion: Figura = (c) => {
  let que = "derecha", k = 0;
  elige(c.raiz, [["normal", "Normal"], ["derecha", "Cola a la derecha"], ["colas", "Dos colas largas"], ["escalones", "Redondeados"]], que, (v) => { que = v; pinta(); }, "Datos");
  const s = svg(c.raiz, "Gráfico de cuantiles de los datos contra una normal"), nota = dice(c.raiz), m = mando(c.raiz, { rotulo: "Casos", letra: "n", min: 10, max: 200, paso: 10, valor: 100, alMover: () => pinta() });
  casos([m], [["Pocos", [20]], ["Muchos", [200]]]);
  boton(fila(c.raiz), "Otra muestra", () => { k++; pinta(); });
  const pinta = () => {
    const r = azar(40 + k), n = m.valor(), v = hasta(n - 1).map(() => { const z = gauss(r); return que === "derecha" ? Math.exp(0.7 * z) : que === "colas" ? z / Math.sqrt(Math.max(0.12, (gauss(r) ** 2 + gauss(r) ** 2 + gauss(r) ** 2) / 3)) : que === "escalones" ? Math.round(z * 1.1) : z; }).sort((a, z) => a - z), mu = media(v), d = Math.sqrt(S2(v)), y = v.map((x) => (x - mu) / d), W = s.ancho(), H = 320, lado = Math.min(W, 520), P = plano(lado, H, { x: [-3, 3], y: [-3.4, 5], xs: [-2, 0, 2], ys: [-2, 0, 2, 4], izq: 34, arr: 8, rx: "cuantil de la normal" }), T = (q: number) => Math.min(5, Math.max(-3.4, q)), z = y.map((_, i) => cuantil((i + 0.5) / n));
    // La recta pasa por los dos cuartiles, como qqline en R.
    const q = (p: number) => { const h = (n - 1) * p, i = Math.floor(h); return y[i] + (h - i) * ((y[i + 1] ?? y[i]) - y[i]); }, pend = (q(0.75) - q(0.25)) / (2 * 0.6745) || 1, corte = (q(0.75) + q(0.25)) / 2, u = n - 1;
    const N = conNotas(W, H, P.marco + P.curva((x) => corte + pend * x, C.estimacion, 4) + y.map((w, i) => circ(P.X(z[i]), P.Y(T(w)), 4.5, C.muestra, 'stroke="#fff" stroke-width=".7"')).join(""), { ry: "cada dato, en desviaciones", arriba: [{ q: [P.X(z[u]), P.Y(T(y[u])) - 5], x: P.X(z[u]) - 90, t: "el dato más alto" }] });
    s.pon(W, N.H, N.s);
    nota.textContent = que === "normal" ? "Los datos salen de una normal. Los extremos se apartan un poco de la recta por azar, y más con pocos casos." : que === "derecha" ? "Los valores altos quedan por encima de la recta: están más lejos de lo que estarían en una normal." : que === "colas" ? "Los dos extremos se apartan: hay más valores lejanos que en una normal, hacia los dos lados." : "Los puntos forman escalones porque las respuestas se redondearon. La forma general sigue la recta.";
  };
  c.dibuja(pinta);
};

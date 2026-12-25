import { azar, Phi, num, suma } from "../comun/numeros";
import { C, casos, circ, dice, elige, el, filete, lin, mando, pol, quebrada, rec, recuerda, svg, txt, type Figura, type P2 } from "./kit";
import { conNotas } from "./notas";
import { plano } from "./plano";

const CORTADA = 'stroke-dasharray="7 6"', BORDE = 'stroke="#fff" stroke-width="1.5"', RAYA = `stroke="${C.tinta}" stroke-width="1.5"`;
const pct = (p: number, d = 0) => `${num(100 * p, d)}\u00a0%`;
/** Densidad de una beta en 400 puntos, normalizada con una suma. */
const beta = (a: number, b: number, M = 400) => { const l = [...Array(M)].map((_, i) => (a - 1) * Math.log((i + 0.5) / M) + (b - 1) * Math.log(1 - (i + 0.5) / M)), x = l.reduce((p, v) => Math.max(p, v), -Infinity), d = l.map((v) => Math.exp(v - x)), T = suma(d) / M; return d.map((v) => v / T); };
const normal01 = (x: number, m: number, s: number) => Math.exp(-(((x - m) / s) ** 2) / 2) / (s * Math.sqrt(2 * Math.PI));

/** Tres previas distintas y lo que queda de su desacuerdo al llegar los datos. */
export const elegirPrevia: Figura = (c) => {
  const L = [["Plana", 1, 1], ["Cerca de la mitad", 10, 10], ["Cerca del 10 %", 2, 18]] as const, N0 = [0, 5, 10, 20, 50, 100, 200, 500, 1000, 2000];
  const s = svg(c.raiz, "Tres curvas, una por previa, después de los mismos datos"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const mn = mando(g, { rotulo: "Entrevistas", letra: "n", min: 0, max: N0.length - 1, paso: 1, valor: 3, formato: (v) => String(N0[v]), alMover: () => pinta() }), mp = mando(g, { rotulo: "Dicen que sí", min: 10, max: 90, paso: 10, valor: 60, formato: (v) => `${v} %`, alMover: () => pinta() });
  casos([mn, mp], [["Antes de preguntar", [0, 60]], ["20 entrevistas", [3, 60]], ["2000 entrevistas", [9, 60]]]);
  const pinta = () => {
    const n = N0[mn.valor()], k = (n * mp.valor()) / 100, W = s.ancho(), alto = 78, H = 3 * alto + 44, X = (v: number) => 8 + v * (W - 22), m = L.map(([, a, b]) => (a + k) / (a + b + n));
    const N = conNotas(W, H, L.map(([t, a, b], i) => { const d = beta(a + k, b + n - k, 800), y0 = 26 + i * alto + 46, mx = Math.max(...d, 2.2), p = d.map((v, j): P2 => [X((j + 0.5) / 800), y0 - (v / mx) * 42]); return txt(8, y0 - 50, t, { w: 600, t: 14 }) + pol([[X(0), y0], ...p, [X(1), y0]], C.claro) + quebrada(p, C.estimacion, 3) + lin([X(0), y0], [X(1), y0], C.tinta, 1.6); }).join("") + (n ? lin([X(mp.valor() / 100), 30], [X(mp.valor() / 100), H - 40], C.tinta, 2, CORTADA) : "") + m.map((v, i) => circ(X(v), 26 + i * alto + 46, 7, C.estimacion, BORDE)).join("") + [0, 0.25, 0.5, 0.75, 1].map((v) => txt(X(v), H - 12, pct(v), { a: v === 0 ? "start" : v === 1 ? "end" : "middle", t: 14 })).join(""), {});
    s.pon(W, N.H, N.s);
    const d = Math.max(...m) - Math.min(...m);
    nota.textContent = `${n ? `Con ${n} entrevistas, los tres` : "Sin entrevistas, los tres"} promedios son ${m.map((v) => pct(v, 1)).join(", ")}. ${n === 0 ? "Solo hablan las previas." : d > 0.05 ? "Todavía manda bastante lo que cada quien creía." : "Ya casi no importa de cuál se partió."}`;
  };
  c.dibuja(pinta);
};

/** Lo que se sabía, lo que se midió y la mezcla. */
export const mediaBayes: Figura = (c) => {
  const s = svg(c.raiz, "Tres curvas: lo que sabías, lo que mediste y el resultado"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const ms = mando(g, { rotulo: "Error de lo que sabías", min: 4, max: 40, paso: 1, valor: 10, formato: (v) => `${v} soles`, alMover: () => pinta() }), my = mando(g, { rotulo: "Lo que mediste", min: 100, max: 180, paso: 5, valor: 150, formato: (v) => `${v} soles`, alMover: () => pinta() }), me = mando(g, { rotulo: "Error de tu encuesta", min: 4, max: 40, paso: 1, valor: 20, formato: (v) => `${v} soles`, alMover: () => pinta() });
  casos([ms, my, me], [["El ejemplo", [10, 150, 20]], ["Encuesta grande", [10, 150, 5]], ["Se contradicen", [6, 180, 6]]]);
  const pinta = () => {
    const s0 = ms.valor(), y = my.valor(), e = me.valor(), a = 1 / s0 ** 2, b = 1 / e ** 2, m = (120 * a + y * b) / (a + b), d = 1 / Math.sqrt(a + b), W = s.ancho(), H = 300, P = plano(W, H, { x: [70, 210], y: [0, normal01(0, 0, d) * 1.12], xs: [80, 100, 120, 140, 160, 180, 200], izq: 8, der: 8, arr: 26, aba: 46, rx: "soles al mes" }), xs = [...Array(141)].map((_, i) => 70 + i);
    const N = conNotas(W, H, txt(0, 14, "blanco: sabías. Negro: mediste. Azul: resultado", { t: 14 }) + pol([[P.X(70), P.Y(0)], ...xs.map((x): P2 => [P.X(x), P.Y(normal01(x, m, d))]), [P.X(210), P.Y(0)]], C.claro) + P.curva((x) => normal01(x, 120, s0), C.tinta, 6.5) + P.curva((x) => normal01(x, 120, s0), C.poblacion, 3.5) + P.curva((x) => normal01(x, y, e), C.muestra, 3.5) + P.curva((x) => normal01(x, m, d), C.estimacion, 5) + lin([P.X(70), P.Y(0)], [P.X(210), P.Y(0)], C.tinta, 1.6) + P.marco.replace(/<line[^>]*>/, ""), {});
    s.pon(W, N.H, N.s);
    const lejos = Math.abs(120 - y) / Math.hypot(s0, e);
    nota.textContent = `Resultado: ${num(m, 0)} soles, con un error de ${num(d, 1)}. Lo que sabías (120) pesa ${pct(a / (a + b))}. ${lejos > 2.5 ? "Las dos fuentes se contradicen: el resultado cae donde ninguna de las dos apunta." : `La probabilidad de que pase de 110 es ${num(Phi((m - 110) / d))}.`}`;
  };
  c.dibuja(pinta);
};

/** Cuánto se acerca a cero cada coeficiente según su error. */
export const regresionBayes: Figura = (c) => {
  const D = [["Costa", 4, 1], ["Sierra", 5, 3], ["Selva", 12, 6]] as const;
  const s = svg(c.raiz, "Efecto por región, sin previa y con previa"), nota = dice(c.raiz), m = mando(c.raiz, { rotulo: "Desviación de la previa", letra: "τ", min: 0.5, max: 20, paso: 0.5, valor: 3, formato: (v) => `${num(v, 1)} puntos`, alMover: () => pinta() });
  casos([m], [["Muy escéptica", [1]], ["El ejemplo", [3]], ["Casi sin previa", [20]]]);
  const pinta = () => {
    const t = m.valor(), W = s.ancho(), H = 264, P = plano(W, H, { x: [-6, 25], y: [0, 3], xs: [0, 5, 10, 15, 20, 25], izq: 8, der: 14, arr: 24, aba: 46, rx: "puntos en la nota" }), q = D.map(([, b, e]) => { const w = t ** 2 / (t ** 2 + e ** 2); return [b * w, Math.sqrt(w) * e] as const; });
    const barra = (v: number, e: number, y: number, color: string) => lin([P.X(Math.max(-6, v - 1.96 * e)), y], [P.X(Math.min(25, v + 1.96 * e)), y], color, 3);
    const N = conNotas(W, H, txt(0, 14, "negro: sin previa. Azul: con previa", { t: 14 }) + lin([P.X(0), 24], [P.X(0), P.Y(0)], C.tinta, 2, CORTADA) + D.map(([n, b, e], i) => { const y = 44 + i * 62; return txt(P.X(25), y - 4, n, { a: "end", w: 600 }) + barra(b, e, y + 12, C.muestra) + circ(P.X(b), y + 12, 7, C.muestra, BORDE) + barra(q[i][0], q[i][1], y + 30, C.estimacion) + circ(P.X(q[i][0]), y + 30, 8, C.estimacion, BORDE); }).join("") + P.marco.replace(/<line[^>]*><line[^>]*>/, lin([8, P.Y(0)], [W - 14, P.Y(0)], C.tinta, 1.6)), {});
    s.pon(W, N.H, N.s);
    const alto = q.reduce((a, v, i) => (v[0] > q[a][0] ? i : a), 0);
    nota.textContent = `Con previa quedan en ${q.map((v) => num(v[0], 1)).join(", ")} puntos. ${t <= 1 ? "Una previa tan estrecha casi no deja ver ningún efecto." : `El mayor es el de la ${D[alto][0].toLowerCase()}.`} ${alto === 2 ? "Con una previa ancha, el dato más impreciso vuelve a parecer el mejor." : "El de la selva, el más impreciso, es el que más baja."}`;
  };
  c.dibuja(pinta);
};

/** Dos curvas y la parte en que una supera a la otra. */
export const compararBayes: Figura = (c) => {
  const s = svg(c.raiz, "Lo que se sabe de la tasa de dos mensajes"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const mb = mando(g, { rotulo: "Inscritos con el mensaje B", min: 10, max: 40, paso: 1, valor: 28, formato: (v) => `${v} %`, alMover: () => pinta() }), mn = mando(g, { rotulo: "Personas con cada mensaje", letra: "n", min: 50, max: 1000, paso: 50, valor: 200, alMover: () => pinta() });
  casos([mb, mn], [["El ejemplo", [28, 200]], ["Poca gente", [28, 50]], ["Casi iguales", [21, 1000]]]);
  const pinta = () => {
    const n = mn.valor(), a = Math.round(0.2 * n), b = Math.round((mb.valor() / 100) * n), M = 1000, A = beta(a + 1, n - a + 1, M), B = beta(b + 1, n - b + 1, M), W = s.ancho(), H = 290, mx = Math.max(...A, ...B) * 1.08, P = plano(W, H, { x: [0, 0.55], y: [0, mx], xs: [0, 0.1, 0.2, 0.3, 0.4, 0.5], fx: (v) => pct(v), izq: 14, der: 8, arr: 26, aba: 46, rx: "se inscriben" });
    const l = (d: number[]) => d.slice(0, 550).map((v, i): P2 => [P.X((i + 0.5) / M), P.Y(v)]);
    let ac = 0, gana = 0, pierde = 0;
    B.forEach((v, i) => { gana += (v * (ac + A[i] / 2)) / M ** 2; ac += A[i]; });
    let sA = 0, sAx = 0; for (let i = M - 1; i >= 0; i--) { const x = (i + 0.5) / M; pierde += (B[i] / M) * (sAx - x * sA); sA += A[i] / M; sAx += (A[i] * x) / M; }
    const N = conNotas(W, H, txt(0, 14, "blanco: mensaje A. Azul: mensaje B", { t: 14 }) + quebrada(l(A), C.tinta, 6.5) + quebrada(l(A), C.poblacion, 3.5) + quebrada(l(B), C.estimacion, 5) + P.marco.replace(/(<line[^>]*>)<line[^>]*>/, "$1"), {});
    s.pon(W, N.H, N.s);
    nota.textContent = `B es mejor con probabilidad ${num(Math.min(gana, 1)) === "1" ? "de casi 1" : num(gana)}. Si se elige B y era A, se pierden en promedio ${num(100 * pierde, 2)} puntos. ${gana > 0.4 && gana < 0.8 ? "Los datos no permiten elegir con tranquilidad." : gana <= 0.4 ? "Lo que hay apunta a A." : 100 * pierde < 0.1 ? "Equivocarse costaría muy poco." : "Todavía hay un riesgo que medir."}`;
  };
  c.dibuja(pinta);
};

/** Lo que puede salir en la próxima encuesta, con y sin la duda sobre el valor real. */
export const predecirBayes: Figura = (c) => {
  const s = svg(c.raiz, "Síes que puede dar una encuesta nueva de 100 personas"), nota = dice(c.raiz), m = mando(c.raiz, { rotulo: "Lo que sabes, en entrevistas", letra: "A", min: 10, max: 1000, paso: 10, valor: 200, alMover: () => pinta() });
  casos([m], [["Sabes poco", [20]], ["El ejemplo", [200]], ["Sabes mucho", [1000]]]);
  const pasa = (a: number, b: number) => { let p = [1]; for (let t = 0; t < 100; t++) { const q = Array(t + 2).fill(0) as number[]; p.forEach((u, k) => { const x = (a + k) / (a + b + t); q[k + 1] += u * x; q[k] += u * (1 - x); }); p = q; } return p; };
  const rango = (p: number[]) => { let a = 0, lo = -1, hi = 100; p.forEach((u, k) => { a += u; if (lo < 0 && a >= 0.025) lo = k; if (a >= 0.975 && hi === 100) hi = k; }); return [lo, hi]; }, exacta = pasa(0.375e9, 0.625e9);
  const pinta = () => {
    const A = m.valor(), p = pasa(0.375 * A, 0.625 * A), [lo, hi] = rango(p), [l0, h0] = rango(exacta), W = s.ancho(), H = 290, P = plano(W, H, { x: [0, 85], y: [0, 0.088], xs: [0, 20, 40, 60, 80], izq: 8, der: 8, arr: 26, aba: 46, rx: "síes entre 100" }), w = P.X(1) - P.X(0);
    const N = conNotas(W, H, txt(0, 14, "azul: predicción. Línea: como si 37.5 % fuera exacto", { t: 14 }) + p.slice(0, 85).map((u, k) => rec(P.X(k) - w / 2 + 0.4, P.Y(u), w - 0.8, P.Y(0) - P.Y(u), k >= lo && k <= hi ? C.estimacion : C.claro)).join("") + quebrada(exacta.slice(0, 85).map((u, k): P2 => [P.X(k), P.Y(u)]), C.tinta, 2.5) + P.marco.replace(/(<line[^>]*>)<line[^>]*>/, "$1"), {});
    s.pon(W, N.H, N.s);
    nota.textContent = `En 95 de cada 100 encuestas nuevas saldrían entre ${lo} y ${hi} síes. Si el 37.5 % fuera exacto, entre ${l0} y ${h0}. ${A <= 50 ? "Casi toda la duda viene de no conocer el valor real." : A >= 700 ? "Con tanta información, lo que queda es el azar de la encuesta nueva." : "La diferencia es la duda sobre el valor real."}`;
  };
  c.dibuja(pinta);
};

/** Qué tan probable era lo observado con cada hipótesis. */
export const factorBayes: Figura = (c) => {
  const N0 = [20, 50, 100, 200, 500, 1000, 2000], s = svg(c.raiz, "Probabilidad de cada resultado según dos hipótesis"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const mn = mando(g, { rotulo: "Personas", letra: "n", min: 0, max: 6, paso: 1, valor: 2, formato: (v) => String(N0[v]), alMover: () => pinta() }), mp = mando(g, { rotulo: "Prefieren el nuevo", min: 50, max: 80, paso: 1, valor: 60, formato: (v) => `${v} %`, alMover: () => pinta() });
  casos([mn, mp], [["El ejemplo", [2, 60]], ["Mitad y mitad", [2, 50]], ["Mucha gente, poca diferencia", [6, 52]]]);
  const pinta = () => {
    const n = N0[mn.valor()], k = Math.round((n * mp.valor()) / 100), l = [0]; for (let i = 1; i <= n; i++) l.push(l[i - 1] + Math.log(n - i + 1) - Math.log(i));
    const f = (j: number) => Math.exp(l[j] - n * Math.LN2) * (n + 1), W = s.ancho(), H = 290, mx = f(Math.floor(n / 2)) * 1.1, P = plano(W, H, { x: [0, 1], y: [0, mx], xs: [0, 0.25, 0.5, 0.75, 1], fx: (v) => pct(v), izq: 14, der: 26, arr: 26, aba: 46, rx: "prefieren el nuevo" }), paso = Math.max(1, Math.floor(n / 400)), js = [...Array(Math.floor(n / paso) + 1)].map((_, i) => i * paso), h0 = f(k), ln = l[k] - n * Math.LN2 + Math.log(n + 1), bf = Math.exp(Math.abs(ln));
    let cola = 0; for (let j = k; j <= n; j++) cola += Math.exp(l[j] - n * Math.LN2); const p = Math.min(1, 2 * cola);
    const N = conNotas(W, H, txt(0, 14, "negro: da igual. Blanco: cualquier valor", { t: 14 }) + lin([P.X(0), P.Y(1)], [P.X(1), P.Y(1)], C.tinta, 6.5) + lin([P.X(0), P.Y(1)], [P.X(1), P.Y(1)], C.poblacion, 3.5) + quebrada(js.map((j): P2 => [P.X(j / n), P.Y(f(j))]), C.muestra, 3.5) + lin([P.X(k / n), P.Y(0)], [P.X(k / n), P.Y(Math.max(h0, 1))], C.estimacion, 4) + circ(P.X(k / n), P.Y(h0), 8, C.muestra, BORDE) + circ(P.X(k / n), P.Y(1), 8, C.poblacion, filete) + P.marco.replace(/(<line[^>]*>)<line[^>]*>/, "$1"), {});
    s.pon(W, N.H, N.s);
    nota.textContent = `Lo observado es ${bf >= 1000 ? "más de mil" : num(bf, 1)} veces más probable si ${ln > 0 ? "da igual" : "hay preferencia"}. El valor p es ${p < 0.001 ? "menor que 0.001" : num(p, 3)}. ${bf < 3 ? "Los datos casi no distinguen." : ln > 0 && p < 0.1 ? "Uno habla de rareza y el otro compara: no tienen por qué coincidir." : ln > 0 ? "Hay evidencia a favor de que da igual." : "La alternativa predijo mejor."}`;
  };
  c.dibuja(pinta);
};

/** Un paseo sobre una curva, con pasos cortos o largos. */
export const cadenas: Figura = (c) => {
  const guarda = recuerda<{ x: number[]; si: number; ef: number }>(), alturas = (x: number) => Math.exp(-x * x / 2), PASOS = [0.1, 0.3, 1, 2.4, 6, 15, 40];
  const corre = (w: number) => guarda(`${w}`, () => {
    const r = azar(12), x = [-3.5]; let si = 0;
    for (let i = 1; i < 3000; i++) { const a = x[i - 1], b = a + w * (2 * r() - 1); if (r() < alturas(b) / alturas(a)) { x.push(b); si++; } else x.push(a); }
    const m = suma(x) / 3000, d = x.map((v) => v - m), v = suma(d.map((q) => q * q)); let h = 0;
    for (let k = 1; k < 1500; k++) { let a = 0; for (let i = 0; i + k < 3000; i++) a += d[i] * d[i + k]; if (a / v < 0.03) break; h += a / v; }
    return { x, si: si / 2999, ef: 3000 / (1 + 2 * h) };
  });
  const s = svg(c.raiz, "Recorrido de una cadena y lo que lleva visitado"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const mw = mando(g, { rotulo: "Largo del paso", min: 0, max: 6, paso: 1, valor: 3, formato: (v) => ["muy corto", "corto", "algo corto", "mediano", "algo largo", "largo", "muy largo"][v], alMover: () => pinta() }), mt = mando(g, { rotulo: "Pasos dados", min: 100, max: 3000, paso: 100, valor: 3000, alMover: () => pinta() });
  casos([mw, mt], [["Muy corto", [0, 3000]], ["Mediano", [3, 3000]], ["Muy largo", [6, 3000]]]);
  const pinta = () => {
    const R = corre(PASOS[mw.valor()]), t = mt.valor(), x = R.x.slice(0, t), W = s.ancho(), H = 330, Y = (v: number) => 26 + ((4 - v) / 8) * 130, X = (i: number) => 4 + (i / 3000) * (W - 8), P = plano(W, H, { x: [-4, 4], y: [0, 0.52], xs: [-4, -2, 0, 2, 4], izq: 8, der: 8, arr: 196, aba: 30 }), B = 32, h = Array(B).fill(0) as number[];
    x.forEach((v) => { const b = Math.floor((v + 4) / (8 / B)); if (b >= 0 && b < B) h[b]++; });
    const w = P.X(-4 + 8 / B) - P.X(-4), salto = 3;
    const N = conNotas(W, H, txt(0, 14, "dónde estuvo en cada paso", { t: 14 }) + rec(4, 26, W - 8, 130, "none", RAYA) + quebrada(x.filter((_, i) => i % salto === 0).map((v, i): P2 => [X(i * salto), Y(Math.max(-4, Math.min(4, v)))]), C.estimacion, 1.4) + txt(0, 184, "cuánto estuvo en cada lugar, y lo que debía", { t: 14 }) + h.map((n, i) => rec(P.X(-4 + (i * 8) / B) + 0.5, P.Y(Math.min(0.51, n / t / (8 / B))), w - 1, P.Y(0) - P.Y(Math.min(0.51, n / t / (8 / B))), C.estimacion)).join("") + P.curva((v) => normal01(v, 0, 1), "#fff", 7) + P.curva((v) => normal01(v, 0, 1), C.real, 3.5) + P.marco.replace(/(<line[^>]*>)<line[^>]*>/, "$1"), {});
    s.pon(W, N.H, N.s);
    nota.textContent = `Acepta el ${pct(R.si)} de los pasos. ${t === 3000 ? `Los 3000 pasos valen como ${num(R.ef, 0)} sorteos independientes.` : ""} ${mw.valor() < 2 ? "Avanza tan poco que no alcanza a recorrer la curva." : mw.valor() > 4 ? "Propone lugares imposibles y se queda pegado: son los tramos planos." : "La franja de arriba es pareja y las barras siguen a la curva."}`.replace("  ", " ");
  };
  c.dibuja(pinta);
};

/** Ceros de las bases simuladas con dos modelos, y los de la base real. */
export const comprobarModelo: Figura = (c) => {
  let que = "poisson";
  const s = svg(c.raiz, "Hogares sin visitas en las bases simuladas y en la real"), nota = dice(c.raiz);
  elige(c.raiz, [["poisson", "Poisson"], ["nb", "Binomial negativa"]] as const, que, (v) => { que = v; pinta(); }, "Modelo");
  const m = mando(c.raiz, { rotulo: "Hogares sin visitas en la base real", min: 5, max: 50, paso: 1, valor: 33, alMover: () => pinta() });
  casos([m], [["El ejemplo", [33]], ["Como dice Poisson", [14]]]);
  const pinta = () => {
    const y = m.valor(), q = que === "poisson" ? Math.exp(-2) : 1 / 3, d = [Math.pow(1 - q, 100)]; for (let k = 1; k <= 60; k++) d.push((d[k - 1] * (100 - k + 1) * q) / (k * (1 - q)));
    const W = s.ancho(), H = 280, P = plano(W, H, { x: [0, 56], y: [0, 0.13], xs: [0, 10, 20, 30, 40, 50], izq: 8, der: 8, arr: 26, aba: 46, rx: "hogares sin visitas, de 100" }), w = P.X(1) - P.X(0), arriba = suma(d.slice(y)), abajo = suma(d.slice(0, y + 1));
    const N = conNotas(W, H, txt(0, 14, "azul: bases simuladas. Negro: la real", { t: 14 }) + d.slice(0, 56).map((u, k) => rec(P.X(k) - w / 2 + 0.7, P.Y(u), w - 1.4, P.Y(0) - P.Y(u), C.estimacion)).join("") + lin([P.X(y), P.Y(0)], [P.X(y), P.Y(0.125)], "#fff", 8) + lin([P.X(y), P.Y(0)], [P.X(y), P.Y(0.125)], C.muestra, 4) + P.marco.replace(/(<line[^>]*>)<line[^>]*>/, "$1"), {});
    s.pon(W, N.H, N.s);
    const p = Math.min(arriba, abajo);
    nota.textContent = `El modelo espera ${num(100 * q, 0)} hogares sin visitas y en la base real hay ${y}. ${p < 0.001 ? "En mil bases simuladas no saldría una así: el modelo no entiende los ceros." : p < 0.025 ? `Solo el ${pct(p, 1)} de las simuladas llega tan lejos: hay que revisar.` : "Está dentro de lo que el modelo produce."}`;
  };
  c.dibuja(pinta);
};

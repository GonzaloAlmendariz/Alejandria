import { azar, fijo, media, normal, num, Phi, S2, suma } from "../comun/numeros";
import { C, casos, circ, dice, el, elige, filete, lin, mando, pol, quebrada, rec, recuerda, svg, txt, type Figura, type P2 } from "./kit";
import { conNotas } from "./notas";
import { plano } from "./plano";

const CORTADA = 'stroke-dasharray="7 6"', BORDE = 'stroke="#fff" stroke-width="1.5"';
const pct = (p: number, d = 0) => `${num(100 * p, d)}\u00a0%`;
const crudo = (semilla: number, n: number) => { const r = azar(semilla), v = [...Array(n)].map(() => normal(r)), m = media(v), d = Math.sqrt(S2(v)); return v.map((z) => (z - m) / d); };

/** La razón de tasas con el margen de la Poisson y con el corregido. */
export const regresionConteos: Figura = (c) => {
  const s = svg(c.raiz, "Razón de tasas con dos intervalos"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const my = mando(g, { rotulo: "Accidentes con programa", letra: "y_1", min: 60, max: 260, paso: 10, valor: 120, alMover: () => pinta() }), mt = mando(g, { rotulo: "Miles de personas con programa", letra: "T_1", min: 30, max: 120, paso: 10, valor: 60, alMover: () => pinta() }), mf = mando(g, { rotulo: "Dispersión", letra: "φ", min: 1, max: 6, paso: 0.5, valor: 4, formato: (v) => num(v, 1), alMover: () => pinta() });
  casos([my, mt, mf], [["Sin dispersión extra", [120, 60, 1]], ["Con dispersión", [120, 60, 4]], ["El doble de gente", [120, 120, 4]]]);
  const pinta = () => {
    const y = my.valor(), t = mt.valor(), f = mf.valor(), R = y / t / 3, e = Math.sqrt(1 / y + 1 / 180), W = s.ancho(), H = 226, X = (v: number) => 12 + ((Math.log2(Math.min(8, Math.max(0.125, v))) + 3) / 6) * (W - 24);
    const fila = (yy: number, r: string, k: number) => txt(0, yy, r, { w: 600 }) + lin([X(R * Math.exp(-1.96 * k * e)), yy + 22], [X(R * Math.exp(1.96 * k * e)), yy + 22], C.estimacion, 10) + circ(X(R), yy + 22, 9, C.estimacion, BORDE);
    const N = conNotas(W, H, lin([X(1), 26], [X(1), 190], C.tinta, 2.4, CORTADA) + txt(X(1), 16, "misma tasa", { a: "middle", t: 14 }) + fila(54, "Poisson simple", 1) + fila(124, "Con la dispersión", Math.sqrt(f)) + lin([12, 190], [W - 12, 190], C.tinta, 1.6) + [0.125, 0.25, 0.5, 1, 2, 4, 8].map((v) => lin([X(v), 190], [X(v), 195], C.tinta, 1.6) + txt(X(v), 210, v < 0.2 ? "1/8" : num(v), { a: v < 0.2 ? "start" : v > 7 ? "end" : "middle", t: 14 })).join(""), {});
    s.pon(W, N.H, N.s);
    const a = R * Math.exp(-1.96 * Math.sqrt(f) * e), b = R * Math.exp(1.96 * Math.sqrt(f) * e), toca = a < 1 && b > 1, tocaP = R * Math.exp(-1.96 * e) < 1 && R * Math.exp(1.96 * e) > 1;
    nota.textContent = `Tasa de ${num(y / t, 1)} por mil contra 3 sin programa: razón ${num(R)}. Con la dispersión, de ${num(a)} a ${num(b)}. ${toca && !tocaP ? "La Poisson simple veía una diferencia que ya no se sostiene." : toca ? "No se descarta que las tasas sean iguales." : "La diferencia se sostiene."}`;
  };
  c.dibuja(pinta);
};

/** Las tres probabilidades apiladas según el ingreso. */
export const multinomial: Figura = (c) => {
  const s = svg(c.raiz, "Probabilidad de ir en bus, en auto o a pie según el ingreso"), nota = dice(c.raiz), m = mando(c.raiz, { rotulo: "Ingreso en miles de soles", letra: "x", min: 0, max: 6, paso: 0.5, valor: 2, formato: (v) => num(v, 1), alMover: () => pinta() });
  const p = (x: number) => { const v = [1, Math.exp(-1 + 0.5 * x), Math.exp(-0.5 - 0.4 * x)], t = suma(v); return v.map((u) => u / t); }, xs = [...Array(61)].map((_, i) => i / 10);
  casos([m], [["Sin ingreso", [0]], ["2000 soles", [2]], ["5000 soles", [5]]]);
  const pinta = () => {
    const W = s.ancho(), H = 300, x = m.valor(), P = plano(W, H, { x: [0, 6], y: [0, 1], xs: [0, 1, 2, 3, 4, 5, 6], ys: [0, 0.5, 1], fy: (v) => pct(v), izq: 54, der: 8, arr: 8, aba: 74, rx: "ingreso en miles de soles" }), q = p(x);
    const zona = (a: (x: number) => number, b: (x: number) => number, color: string) => pol([...xs.map((v): P2 => [P.X(v), P.Y(a(v))]), ...[...xs].reverse().map((v): P2 => [P.X(v), P.Y(b(v))])], color, filete);
    const ley = [["bus", C.poblacion], ["auto", C.estimacion], ["a pie", C.muestra]].map(([t, k], i) => rec(54 + i * 82, H - 22, 16, 16, k, filete) + txt(76 + i * 82, H - 9, t, { t: 14 })).join("");
    const N = conNotas(W, H, zona(() => 0, (v) => p(v)[0], C.poblacion) + zona((v) => p(v)[0], (v) => p(v)[0] + p(v)[1], C.estimacion) + zona((v) => 1 - p(v)[2], () => 1, C.muestra) + P.marco.replace(/ingreso en miles de soles/, "") + txt(W - 8, H - 34, "ingreso en miles de soles", { a: "end", t: 14 }) + ley + lin([P.X(x), P.Y(0)], [P.X(x), P.Y(1)], "#fff", 9) + lin([P.X(x), P.Y(0)], [P.X(x), P.Y(1)], C.tinta, 5), {});
    s.pon(W, N.H, N.s);
    nota.textContent = `Con ${num(x * 1000, 0)} soles: bus ${pct(q[0])}, auto ${pct(q[1])}, a pie ${pct(q[2])}. ${x < 2 ? "La mayor parte de lo que gana el auto viene de ir a pie." : "Desde aquí, el auto también le quita gente al bus."}`;
  };
  c.dibuja(pinta);
};

/** La recta que menos castigo tiene, entre todas las que pasan por dos puntos. */
export const cuantilica: Figura = (c) => {
  const n = 60, x = [...Array(n)].map((_, i) => 0.5 + (3 * i) / (n - 1)), z = crudo(31, n), y = x.map((v, i) => 150 + 400 * v + (40 + 150 * v) * Math.max(-2, Math.min(2.2, z[i]))), guarda = recuerda<P2>();
  const halla = (t: number) => guarda(String(t), () => { let mejor: P2 = [0, 0], v = Infinity; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) { const b = (y[j] - y[i]) / (x[j] - x[i]), a = y[i] - b * x[i]; let k = 0; for (let h = 0; h < n && k < v; h++) { const e = y[h] - a - b * x[h]; k += e >= 0 ? t * e : (t - 1) * e; } if (k < v) { v = k; mejor = [a, b]; } } return mejor; });
  const s = svg(c.raiz, "Gasto según el ingreso con la recta de un percentil"), nota = dice(c.raiz), m = mando(c.raiz, { rotulo: "Percentil", letra: "τ", min: 10, max: 90, paso: 10, valor: 90, alMover: () => pinta() });
  casos([m], [["10", [10]], ["Mediana", [50]], ["90", [90]]]);
  const pinta = () => {
    const t = m.valor(), [a, b] = halla(t / 100), W = s.ancho(), H = 300, P = plano(W, H, { x: [0.3, 3.7], y: [0, 2800], xs: [1, 2, 3], ys: [0, 1000, 2000], izq: 48, der: 8, arr: 26, aba: 46, rx: "ingreso en miles de soles", ry: "" });
    const L = (k: number, color: string, w: number, ex = "") => { const [p, q] = halla(k); return P.curva((v) => p + q * v, color, w, ex, 0.5, 3.5); };
    const N = conNotas(W, H, P.marco + txt(0, 14, "gasto en alimentos, soles", { t: 14 }) + x.map((v, i) => circ(P.X(v), P.Y(y[i]), 5, y[i] < a + b * v - 1e-6 ? C.muestra : C.poblacion, `stroke="${C.tinta}" stroke-width="1.5"`)).join("") + [0.1, 0.5, 0.9].filter((k) => k !== t / 100).map((k) => L(k, C.tinta, 2, CORTADA)).join("") + L(t / 100, "#fff", 8) + L(t / 100, C.estimacion, 5), {});
    s.pon(W, N.H, N.s);
    const d = y.filter((v, i) => v < a + b * x[i] - 1e-6).length;
    nota.textContent = `Percentil ${t}: quedan ${d} de 60 hogares debajo, en negro. Por cada sol más de ingreso, esta recta sube ${num(b / 1000)}. ${t < 40 ? "Entre los que menos gastan, el ingreso cuenta poco." : t > 60 ? "Entre los que más gastan, cuenta mucho más." : "Es la recta del hogar del medio."}`;
  };
  c.dibuja(pinta);
};

/** Diez personas, y la curva que baja solo cuando ocurre un hecho. */
export const supervivencia: Figura = (c) => {
  const D: [number, 0 | 1][] = [[2, 1], [3, 1], [3, 0], [5, 1], [6, 0], [8, 1], [8, 1], [10, 0], [12, 0], [12, 0]];
  const s = svg(c.raiz, "Tiempo observado de diez personas y su curva de Kaplan-Meier"), nota = dice(c.raiz), m = mando(c.raiz, { rotulo: "Mes", letra: "t", min: 0, max: 12, paso: 1, valor: 8, alMover: () => pinta() });
  casos([m], [["Mes 2", [2]], ["Mes 5", [5]], ["Mes 8", [8]], ["Mes 12", [12]]]);
  const pinta = () => {
    const t = m.valor(), W = s.ancho(), fila = 15, y0 = 24, base = y0 + 10 * fila + 12, H = base + 190, P = plano(W, H, { x: [0, 12.4], y: [0, 1], xs: [0, 2, 4, 6, 8, 10, 12], ys: [0, 0.5, 1], fy: (v) => pct(v), izq: 54, der: 10, arr: base + 10, aba: 44, rx: "meses" });
    let S = 1, dib: P2[] = [[P.X(0), P.Y(1)]], cruz = "", antes = 1, dn: [number, number] = [0, 0];
    for (let k = 1; k <= t; k++) {
      const n = D.filter(([a]) => a >= k).length, d = D.filter(([a, e]) => a === k && e).length;
      dib.push([P.X(k), P.Y(S)]);
      if (d) { antes = S; S *= 1 - d / n; dn = [d, n]; dib.push([P.X(k), P.Y(S)]); }
      if (D.some(([a, e]) => a === k && !e)) cruz += lin([P.X(k), P.Y(S) - 8], [P.X(k), P.Y(S) + 8], C.tinta, 3);
    }
    const personas = D.map(([a, e], i) => { const y = y0 + 8 + i * fila, h = Math.min(a, t); return lin([P.X(0), y], [P.X(a), y], C.claro, 3) + (h ? lin([P.X(0), y], [P.X(h), y], C.tinta, 4) : "") + (a <= t ? circ(P.X(a), y, 6, e ? C.muestra : C.poblacion, `stroke="${C.tinta}" stroke-width="2"`) : ""); }).join("");
    const N = conNotas(W, H, txt(0, 14, "negro: lo dejó. Blanco: ya no se observa", { t: 14 }) + personas + P.marco + lin([P.X(t), y0], [P.X(t), P.Y(0)], C.tinta, 3) + quebrada(dib, "#fff", 9) + quebrada(dib, C.estimacion, 5) + cruz, {});
    s.pon(W, N.H, N.s);
    const hoy = D.filter(([a, e]) => a === t && e).length, cens = D.filter(([a, e]) => a === t && !e).length;
    nota.textContent = t === 0 ? "Al comienzo están las diez personas: 100 %." : hoy ? `Mes ${t}: de ${dn[1]} en observación, ${dn[0] === 1 ? "una lo deja" : "dos lo dejan"}. La curva pasa de ${num(antes)} a ${num(S)}.` : cens ? `Mes ${t}: se deja de observar a ${cens === 1 ? "una" : "dos"}. La curva no baja, sigue en ${num(S)}.` : `Mes ${t}: nadie lo deja. La curva sigue en ${num(S)}.`;
  };
  c.dibuja(pinta);
};

/** Dos curvas unidas por una razón de ritmos. */
export const cox: Figura = (c) => {
  const forma: Record<string, [number, number]> = { parejo: [1, 0.6], pronto: [0.5, 0.6], tarde: [2.5, 0.6] }; let que = "parejo";
  const s = svg(c.raiz, "Parte que sigue en dos grupos"), nota = dice(c.raiz);
  elige(c.raiz, [["parejo", "Ritmo parejo"], ["pronto", "Más al comienzo"], ["tarde", "Más al final"]] as const, que, (v) => { que = v; pinta(); }, "Forma del ritmo base");
  const m = mando(c.raiz, { rotulo: "Razón de ritmos", letra: "e^β", min: 0.2, max: 2.5, paso: 0.1, valor: 0.5, formato: (v) => num(v, 1), alMover: () => pinta() });
  casos([m], [["La mitad", [0.5]], ["Igual", [1]], ["El doble", [2]]]);
  const pinta = () => {
    const [k, fin] = forma[que], h = m.valor(), S0 = (t: number) => fin ** ((t / 12) ** k), S1 = (t: number) => S0(t) ** h, W = s.ancho(), H = 280, P = plano(W, H, { x: [0, 24], y: [0, 1], xs: [0, 6, 12, 18, 24], ys: [0, 0.5, 1], fy: (v) => pct(v), izq: 54, der: 10, arr: 26, aba: 46, rx: "meses" });
    const N = conNotas(W, H, P.marco + txt(0, 14, "azul: con programa. Negro: sin programa", { t: 14 }) + lin([P.X(12), P.Y(0)], [P.X(12), P.Y(1)], C.tinta, 2, CORTADA) + P.curva(S0, C.tinta, 4) + P.curva(S1, "#fff", 8) + P.curva(S1, C.estimacion, 5) + circ(P.X(12), P.Y(S0(12)), 8, C.muestra, BORDE) + circ(P.X(12), P.Y(S1(12)), 8, C.estimacion, BORDE), {});
    s.pon(W, N.H, N.s);
    nota.textContent = `A los 12 meses sigue el ${pct(S1(12))} con programa y el ${pct(S0(12))} sin él. ${h === 1 ? "El ritmo es el mismo y las curvas se enciman." : `El ritmo de abandono es ${h < 1 ? `${pct(1 - h)} menor` : `${num(h, 1)} veces el del otro grupo`} en todo momento, sea cual sea la forma de la curva.`}`;
  };
  c.dibuja(pinta);
};

/** Quiénes responden en dos zonas, y el promedio que queda. */
export const faltantes: Figura = (c) => {
  const zu = crudo(3, 60), zr = crudo(4, 40), r = azar(15), orden = [...Array(100)].map(() => r());
  const s = svg(c.raiz, "Ingreso de cien personas en dos zonas, con quienes respondieron"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const mu = mando(g, { rotulo: "Responde en zona urbana", min: 10, max: 100, paso: 10, valor: 50, formato: (v) => `${v} %`, alMover: () => pinta() }), mr = mando(g, { rotulo: "Responde en zona rural", min: 10, max: 100, paso: 10, valor: 90, formato: (v) => `${v} %`, alMover: () => pinta() });
  casos([mu, mr], [["Igual en las dos", [60, 60]], ["Menos en la urbana", [50, 90]], ["Menos en la rural", [90, 30]]]);
  const pinta = () => {
    const u = mu.valor() / 100, q = mr.valor() / 100, prom = (0.6 * u * 1500 + 0.4 * q * 900) / (0.6 * u + 0.4 * q), W = s.ancho(), H = 300, P = plano(W, H, { x: [0, 100], y: [200, 2400], ys: [500, 1000, 1500, 2000], izq: 48, der: 8, arr: 26, aba: 30 });
    const zona = (z: number[], de: number, m: number, d: number, p: number) => { const pos = z.map((_, i) => i).sort((a, b) => orden[de + a] - orden[de + b]), si = new Set(pos.slice(0, Math.round(p * z.length))); return z.map((v, i) => circ(P.X(de + (((i * 7) % z.length) + 0.5) * 0.94 + 1.5), P.Y(m + d * v), 5.5, si.has(i) ? C.muestra : C.poblacion, `stroke="${C.tinta}" stroke-width="1.5"`)).join(""); };
    const N = conNotas(W, H, P.marco + txt(0, 14, "ingreso en soles", { t: 14 }) + lin([P.X(60), P.Y(200)], [P.X(60), P.Y(2400)], C.tinta, 1.6) + txt(P.X(30), H - 8, "zona urbana", { a: "middle", w: 600 }) + txt(P.X(80), H - 8, "zona rural", { a: "middle", w: 600 }) + zona(zu, 0, 1500, 320, u) + zona(zr, 60, 900, 230, q) + lin([P.X(0), P.Y(1260)], [P.X(100), P.Y(1260)], "#fff", 8) + lin([P.X(0), P.Y(1260)], [P.X(100), P.Y(1260)], C.real, 4) + lin([P.X(0), P.Y(prom)], [P.X(100), P.Y(prom)], C.estimacion, 4), {});
    s.pon(W, N.H, N.s);
    const d = prom - 1260;
    nota.textContent = `Los que responden, en negro, dan ${num(prom, 0)} soles. El real es 1260. ${Math.abs(d) < 0.5 ? "Falta la misma parte en las dos zonas: se pierde precisión y no hay sesgo." : `${d < 0 ? "Faltan más urbanos, que ganan más" : "Faltan más rurales, que ganan menos"}: la diferencia es de ${num(Math.abs(d), 0)}.`}`;
  };
  c.dibuja(pinta);
};

/** Un intervalo por base y el que los junta. */
export const imputacionMultiple: Figura = (c) => {
  const z = crudo(19, 20);
  const s = svg(c.raiz, "Efecto en cada base imputada y el resultado conjunto"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const mm = mando(g, { rotulo: "Bases", letra: "m", min: 2, max: 20, paso: 1, valor: 5, alMover: () => pinta() }), mf = mando(g, { rotulo: "Diferencias entre bases", letra: "B", min: 0, max: 2, paso: 0.1, valor: 0.5, formato: (v) => num(v, 1), alMover: () => pinta() });
  casos([mm, mf], [["Faltan pocos datos", [5, 0.1]], ["Faltan muchos", [5, 1.5]], ["Más bases", [20, 1.5]]]);
  const pinta = () => {
    const m = mm.valor(), B = mf.valor(), v = z.slice(0, m), d = Math.sqrt(S2(v)), q = v.map((u) => 5 + ((u - media(v)) / d) * Math.sqrt(B)), T = 1 + (1 + 1 / m) * B, W = s.ancho(), paso = Math.min(22, 188 / m), H = 26 + 200 + 74, X = (x: number) => 8 + (x / 10) * (W - 16), yF = 262;
    const lim = (x: number) => X(Math.min(10, Math.max(0, x)));
    const N = conNotas(W, H, txt(0, 14, "una línea por base, con su intervalo", { t: 14 }) + q.map((u, i) => { const y = 34 + i * paso; return lin([lim(u - 1.96), y], [lim(u + 1.96), y], C.tinta, 2.4) + circ(X(u), y, 5.5, C.muestra, BORDE); }).join("") + txt(0, yF - 18, "resultado conjunto", { w: 600 }) + lin([lim(5 - 1.96), yF], [lim(5 + 1.96), yF], C.tinta, 2.4) + lin([lim(5 - 1.96 * Math.sqrt(T)), yF], [lim(5 + 1.96 * Math.sqrt(T)), yF], C.estimacion, 10) + circ(X(5), yF, 9, C.estimacion, BORDE) + lin([8, 276], [W - 8, 276], C.tinta, 1.6) + [0, 2, 4, 6, 8, 10].map((x) => txt(X(x), 294, x, { a: x === 0 ? "start" : x === 10 ? "end" : "middle", t: 14 })).join(""), {});
    s.pon(W, N.H, N.s);
    nota.textContent = `Cada base cree que su error es 1. Juntas dan ${num(Math.sqrt(T))}. ${B === 0 ? "Todas dicen lo mismo: no falta información." : `Los vacíos aportan el ${pct(1 - 1 / T)} de la varianza.`}${B > 1 ? " Una sola base habría dado un intervalo demasiado angosto." : ""}`;
  };
  c.dibuja(pinta);
};

/** Dos grupos, un puntaje y el corte. */
export const clasificacion: Figura = (c) => {
  const s = svg(c.raiz, "Puntaje de los hogares pobres y no pobres, con el corte"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const mc = mando(g, { rotulo: "Corte del puntaje", min: 20, max: 80, paso: 1, valor: 53, alMover: () => pinta() }), mp = mando(g, { rotulo: "Hogares pobres", letra: "p", min: 5, max: 50, paso: 5, valor: 20, formato: (v) => `${v} %`, alMover: () => pinta() });
  casos([mc, mp], [["Corte bajo", [45, 20]], ["Corte alto", [62, 20]], ["Pocos pobres", [53, 5]]]);
  // Con el corte en 53 quedan una sensibilidad de 0.80 y una especificidad de 0.90.
  const mN = 40, d = 10.15, mP = 61.55;
  const pinta = () => {
    const k = mc.valor(), p = mp.valor() / 100, se = 1 - Phi((k - mP) / d), sp = Phi((k - mN) / d), a = se * p, b = (1 - sp) * (1 - p), W = s.ancho(), H = 316, P = plano(W, 226, { x: [8, 95], y: [0, 0.042], xs: [20, 40, 60, 80], izq: 8, der: 8, arr: 26, aba: 26 });
    const f = (x: number, m: number, q: number) => (q * Math.exp(-(((x - m) / d) ** 2) / 2)) / (d * Math.sqrt(2 * Math.PI)), xs = [...Array(88)].map((_, i) => 8 + i), area = (g: (x: number) => number, color: string, de = 8) => pol([[P.X(de), P.Y(0)], ...xs.filter((x) => x >= de).map((x): P2 => [P.X(x), P.Y(g(x))]), [P.X(95), P.Y(0)]], color, filete);
    const w = W * (a / (a + b)), v = a / (a + b);
    const N = conNotas(W, H, area((x) => f(x, mN, 1 - p), C.poblacion) + area((x) => f(x, mP, p), C.muestra) + P.marco + lin([P.X(k), 22], [P.X(k), P.Y(0)], "#fff", 9) + lin([P.X(k), 22], [P.X(k), P.Y(0)], C.tinta, 5) + txt(P.X(k), 14, "elegidos a la derecha", { a: k > 60 ? "end" : k < 34 ? "start" : "middle", t: 14 }) + txt(0, 256, "Entre los elegidos", { w: 600 }) + rec(0, 266, W, 36, C.poblacion, filete) + rec(0, 266, w, 36, C.muestra, filete) + (v > 0.35 ? txt(10, 290, `pobres ${pct(v)}`, { w: 600, color: "#fff" }) : txt(W - 10, 290, `no pobres ${pct(1 - v)}`, { a: "end", w: 600 })), {});
    s.pon(W, N.H, N.s);
    nota.textContent = `Llega al ${pct(se)} de los pobres, en negro. De los elegidos, ${pct(v)} es pobre. ${se < 0.6 ? "Quedan muchos pobres fuera." : v < 0.4 ? "Hay tantos no pobres que la mayoría de los elegidos es un error." : "Mover el corte mejora un dato y empeora el otro."}`;
  };
  c.dibuja(pinta);
};

/** Una serie con más o menos memoria, y el margen de su promedio. */
export const autocorrelacion: Figura = (c) => {
  const n = 60, z = azar(27), e = [...Array(n)].map(() => normal(z));
  const s = svg(c.raiz, "Serie de sesenta meses con el margen de su promedio"), nota = dice(c.raiz), m = mando(c.raiz, { rotulo: "Parecido con el mes anterior", letra: "r_1", min: 0, max: 0.9, paso: 0.1, valor: 0.6, formato: (v) => num(v, 1), alMover: () => pinta() });
  casos([m], [["Ninguno", [0]], ["0.6", [0.6]], ["0.9", [0.9]]]);
  const pinta = () => {
    const r = m.valor(), y: number[] = []; e.forEach((v, i) => y.push(i ? r * y[i - 1] + Math.sqrt(1 - r * r) * v : v));
    const prom = 100 + 20 * media(y), ef = (n * (1 - r)) / (1 + r), a = (1.96 * 20) / Math.sqrt(n), b = (1.96 * 20) / Math.sqrt(ef), W = s.ancho(), H = 290, P = plano(W, H, { x: [0, 61], y: [40, 160], xs: [12, 24, 36, 48, 60], ys: [50, 100, 150], izq: 38, der: 8, arr: 26, aba: 46, rx: "meses" }), lim = (v: number) => P.Y(Math.min(160, Math.max(40, v)));
    const N = conNotas(W, H, rec(P.X(0), lim(prom + b), P.X(61) - P.X(0), lim(prom - b) - lim(prom + b), C.claro) + P.marco + txt(0, 14, "denuncias por mes", { t: 14 }) + lin([P.X(0), P.Y(100)], [P.X(61), P.Y(100)], "#fff", 7) + lin([P.X(0), P.Y(100)], [P.X(61), P.Y(100)], C.real, 3) + quebrada(y.map((v, i): P2 => [P.X(i + 1), lim(100 + 20 * v)]), C.muestra, 2) + y.map((v, i) => circ(P.X(i + 1), lim(100 + 20 * v), 3.5, C.muestra)).join("") + lin([P.X(0), P.Y(prom)], [P.X(61), P.Y(prom)], C.estimacion, 4), {});
    s.pon(W, N.H, N.s);
    nota.textContent = `Los 60 meses valen como ${num(ef, 0)}. El margen real del promedio es ±${fijo(b, 0)}, y la fórmula usual dice ±${fijo(a, 0)}. ${r === 0 ? "Cada mes es información nueva." : r > 0.7 ? "La serie se queda largo rato de un lado, y su promedio puede caer lejos del real, en rojo." : "Un mes alto trae otro alto."}`;
  };
  c.dibuja(pinta);
};

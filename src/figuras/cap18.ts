import { fijo, num, Phi, suma } from "../comun/numeros";
import { anima, boton, C, circ, dice, el, elige, FIGURA, fila, filete, lin, mando, NOMBRE, pol, quebrada, real, rec, svg, txt, type Figura, type P2 } from "./kit";
import { espacio3d, type V3 } from "./espacio";
import { conNotas, encima } from "./notas";
import { plano } from "./plano";

const CORTADA = 'stroke-dasharray="7 6"', una = (v: number) => num(v, 1);
type Plano = ReturnType<typeof plano>;
/** El área bajo f entre a y b, como polígono. */
const area = (p: Plano, f: (x: number) => number, a: number, b: number, color: string, extra = "", n = 80) => pol([[p.X(a), p.Y(0)], ...[...Array(n + 1)].map((_, i) => { const x = a + ((b - a) * i) / n; return [p.X(x), p.Y(f(x))] as P2; }), [p.X(b), p.Y(0)]], color, extra);

/** Encuestas de una jornada, sumadas por tramos. */
export const pedacitos: Figura = (c) => {
  let n = 4, modo = "ini", para = () => {};
  const f = (x: number) => 12 * x - 3 * x * x;
  elige(c.raiz, [["ini", "Ritmo al empezar"], ["med", "Ritmo al medio"]], modo, (v) => { modo = v; pinta(); }, "Altura de cada tramo");
  const s = svg(c.raiz, "Curva del ritmo de trabajo con barras debajo"), nota = dice(c.raiz), m = mando(c.raiz, { rotulo: "Tramos", min: 1, max: 60, paso: 1, valor: n, alMover: (v) => { para(); n = v; pinta(); } });
  boton(fila(c.raiz), "Reducir los tramos", () => { para(); para = anima(FIGURA, (t) => { n = Math.round(1 + 59 * t * t); m.pon(n); pinta(); }); }, true);
  const pinta = () => {
    const W = s.ancho(), H = 320, p = plano(W, H, { x: [0, 4], y: [0, 14], xs: [0, 1, 2, 3, 4], ys: [0, 6, 12], rx: "horas" }), d = 4 / n, A = [...Array(n)].map((_, i) => f((i + (modo === "med" ? 0.5 : 0)) * d));
    const med = modo === "med", falta = n === 1 ? (med ? 2 : 2) : med ? d * 0.85 : (Math.max(1, Math.floor(n / 2) - 1) + 0.7) * d, sobra = med ? (n === 1 ? 0.2 : 0.1 * d) : n - 0.15 > 0 ? (n - 0.2) * d : 4, barra = A[med ? 0 : n - 1];
    const N = conNotas(W, H, area(p, f, 0, 4, "#fff") + A.map((a, i) => rec(p.X(i * d), p.Y(a), p.X(d) - p.X(0), p.Y(0) - p.Y(a), C.estimacion, `opacity=".82" stroke="#fff" stroke-width="${n > 30 ? 0.4 : 1.2}"`)).join("") + p.curva(f, C.tinta, 5) + p.marco, { ry: "entrevistas por hora", arriba: n > 24 ? [{ q: [p.X(2), p.Y(12)], t: "de tan finas, las barras ya son la curva" }] : [!(med && n === 1) && { q: [p.X(falta), p.Y(f(falta) - (n === 1 ? 6 : 0.6))], t: n === 1 ? "sin barra: no cuenta nada" : "en blanco, lo que falta contar" }, !(n === 1 && !med) && { q: [p.X(sobra), p.Y(barra)], t: "aquí la barra cuenta de más" }] });
    s.pon(W, N.H, N.s);
    const t = suma(A) * d;
    nota.textContent = `${n} ${n === 1 ? "tramo" : "tramos"} de ${d >= 1 ? `${num(d)} ${d === 1 ? "hora" : "horas"}` : `${num(d * 60)} minutos`}. Las barras suman ${num(t)} entrevistas. Fueron 32. ${Math.abs(t - 32) < 0.05 ? "La diferencia ya es mínima." : ""}`;
  };
  c.dibuja(pinta);
};

/** El mismo rectángulo en minutos y en horas. */
export const alturaProb: Figura = (c) => {
  let a = 25, b = 30, u = 0, para = () => {};
  elige(c.raiz, [[0, "En minutos"], [1, "En horas"]] as const, 0, (v) => { para(); const de = u; para = anima(FIGURA, (t) => { u = de + (v - de) * t; pinta(); }); });
  const s = svg(c.raiz, "Un rectángulo de área 1 con un tramo pintado"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const ma = mando(g, { rotulo: "Desde, en minutos", min: 20, max: 40, paso: 1, valor: a, alMover: (v) => { a = v; if (b < a) { b = a; mb.pon(b); } pinta(); } });
  const mb = mando(g, { rotulo: "Hasta, en minutos", min: 20, max: 40, paso: 1, valor: b, alMover: (v) => { b = v; if (a > b) { a = b; ma.pon(a); } pinta(); } });
  const pinta = () => {
    // El ancho y la altura del dibujo cambian juntos: el área pintada no.
    const W = s.ancho(), H = 330, base = H - 48, w0 = W * 0.86, k = 1 + u * 1.9, w = w0 / k, h = 78 * k, x0 = (W - w) / 2, X = (v: number) => x0 + ((v - 20) / 20) * w, hs = u > 0.5, r = (v: number) => (hs ? fijo(v / 60, 2) : String(v));
    const N = conNotas(W, H, rec(x0, base - h, w, h, "#fff", filete) + rec(X(a), base - h, X(b) - X(a), h, C.estimacion) + lin([0, base], [W, base], C.tinta, 2) + txt(X(20), base + 20, r(20), { a: "middle" }) + txt(X(40), base + 20, r(40), { a: "middle" }) + txt(W, H - 6, hs ? "horas" : "minutos", { a: "end", t: 14 }) + txt(W / 2, base - h - 10, hs ? "altura: 3 por hora" : "altura: 0.05 por minuto", { a: "middle", w: 600 }), { arriba: [{ q: [W / 2, base - h - 26], t: hs ? "3 no es una probabilidad: es la altura" : "la altura sola no es una probabilidad" }], abajo: [b > a && { q: [X((a + b) / 2), base], x: X((a + b) / 2) + (a < 30 ? 60 : -60), t: "ancho por altura: eso sí es la probabilidad" }] });
    s.pon(W, N.H, N.s);
    const P = (b - a) / 20;
    nota.textContent = a === b ? `Un tramo sin ancho: la probabilidad de que dure exactamente ${a} minutos es 0.` : hs ? `Entre ${fijo(a / 60, 3)} y ${fijo(b / 60, 3)} horas: ${fijo((b - a) / 60, 3)} de ancho por 3 de altura. La probabilidad es ${fijo(P, 2)}, la misma que en minutos.` : `Entre ${a} y ${b} minutos: ${b - a} de ancho por 0.05 de altura. La probabilidad es ${fijo(P, 2)}.`;
  };
  c.dibuja(pinta);
};

/** Densidad arriba y acumulada abajo. */
export const densidad: Figura = (c) => {
  const T = {
    crece: { n: "Crece", f: (x: number) => 2 * x, F: (x: number) => x * x, x: [0, 1], y: 2.2, xs: [0, 0.5, 1], ys: [0, 1, 2], v: 0.5, p: 0.01, u: "" },
    espera: { n: "Esperas", f: (x: number) => Math.exp(-x / 10) / 10, F: (x: number) => 1 - Math.exp(-x / 10), x: [0, 40], y: 0.11, xs: [0, 10, 20, 30, 40], ys: [0, 0.05, 0.1], v: 7, p: 0.5, u: "minutos" },
    normal: { n: "Normal", f: (x: number) => Math.exp(-((x - 20) ** 2) / 128) / (8 * Math.sqrt(2 * Math.PI)), F: (x: number) => Phi((x - 20) / 8), x: [-4, 44], y: 0.055, xs: [0, 10, 20, 30, 40], ys: [0, 0.02, 0.04], v: 14, p: 0.5, u: "soles" },
  } as const;
  let k: keyof typeof T = "crece", x: number = T.crece.v;
  elige(c.raiz, (Object.keys(T) as (keyof typeof T)[]).map((v) => [v, T[v].n] as const), k, (v) => { k = v; x = T[v].v; haz(); pinta(); });
  const s = svg(c.raiz, "Una densidad y, debajo, su acumulada"), nota = dice(c.raiz), g = el("div", "", "", c.raiz);
  const haz = () => { g.innerHTML = ""; const t = T[k]; mando(g, { rotulo: "Valor", min: t.x[0], max: t.x[1], paso: t.p, valor: x, formato: (v) => fijo(v, t.p < 0.1 ? 2 : 1), alMover: (v) => { x = v; pinta(); } }); };
  const pinta = () => {
    const t = T[k], W = s.ancho(), p = plano(W, 180, { x: t.x, y: [0, t.y], xs: [], ys: [...t.ys], aba: 12 }), q = plano(W, 200, { x: t.x, y: [0, 1.05], xs: [...t.xs], ys: [0, 0.5, 1], rx: t.u }), l = (t.x[1] - t.x[0]) * 0.13, F = t.F(x), f = t.f(x), u = Math.max(t.x[0], x - l), v = Math.min(t.x[1], x + l);
    const xa = Math.max(t.x[0], x - (x - t.x[0]) * 0.25), hay = F > 0.01;
    const A = conNotas(W, 180, area(p, t.f, t.x[0], t.x[1], "#fff") + area(p, t.f, t.x[0], x, C.estimacion) + p.curva(t.f, C.tinta, 4) + p.marco, { ry: "densidad", arriba: [hay && { q: [p.X(xa), p.Y(t.f(xa))], t: "lo pintado de azul es un área" }] });
    const B = conNotas(W, 200, q.marco + q.curva(t.F, C.tinta, 4) + lin([q.X(u), q.Y(F + f * (u - x))], [q.X(v), q.Y(F + f * (v - x))], C.estimacion, 5) + lin([q.X(t.x[0]), q.Y(F)], [q.X(x), q.Y(F)], C.tinta, 1.6, CORTADA) + circ(q.X(x), q.Y(F), 8, C.tinta, 'stroke="#fff" stroke-width="2"'), { ry: "acumulada", evita: q.X(x), arriba: [hay && { q: [q.X(x), q.Y(F)], t: "esta altura es el área de arriba" }] });
    s.pon(W, A.H + 12 + B.H, `${A.s}${lin([p.X(x), A.dy + p.Y(0)], [p.X(x), A.H + 12 + B.dy + q.Y(F)], C.tinta, 1.6, CORTADA)}<g transform="translate(0 ${A.H + 12})">${B.s}</g>`);
    nota.textContent = `Por debajo de ${fijo(x, t.p < 0.1 ? 2 : 1)} queda ${fijo(100 * F, 0)} % del área: es la altura de la curva de abajo. Su pendiente ahí es ${fijo(f, t.y < 1 ? 3 : 2)}, la altura de la de arriba.`;
  };
  haz(); c.dibuja(pinta);
};

/** Curva de Lorenz de diez hogares que se pueden mover. */
export const gini: Figura = (c) => {
  let al = 1.5, bono = 0;
  const s = svg(c.raiz, "Diez hogares ordenados por ingreso y su curva de Lorenz"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz), f = fila(c.raiz);
  let top = 0.1, k = 1;
  mando(g, { rotulo: "Desigualdad", min: 0, max: 10, paso: 1, valor: 6, alMover: (v) => { al = v === 0 ? Infinity : 0.95 + 3.3 / v; pinta(); } }); al = 0.95 + 3.3 / 6;
  mando(g, { rotulo: "Mira al más rico", min: 0.1, max: 0.9, paso: 0.1, valor: top, formato: (v) => `${fijo(v * 100, 0)} %`, alMover: (v) => { top = Math.round(v * 10) / 10; pinta(); } });
  const mb = mando(g, { rotulo: "Bono igual para todos, en soles", min: 0, max: 2000, paso: 100, valor: 0, alMover: (v) => { bono = v; pinta(); } });
  const bd = boton(f, "Duplicar todos los ingresos", () => { k = k === 1 ? 2 : 1; pinta(); }); boton(f, "Quitar el bono", () => { bono = 0; mb.pon(0); pinta(); });
  const pinta = () => {
    // Promedio de 2000 soles antes del bono; cada hogar es un décimo de una población con ley de Pareto.
    const L0 = (p: number) => (al === Infinity ? p : 1 - (1 - p) ** (1 - 1 / al)), X = [...Array(10)].map((_, i) => (2000 * 10 * (L0((i + 1) / 10) - L0(i / 10)) + bono) * k), T = suma(X), L = [0]; X.forEach((x) => L.push(L[L.length - 1] + x / T));
    const G = suma(X.flatMap((a) => X.map((b) => Math.abs(a - b)))) / (2 * 100 * (T / 10)), W = s.ancho(), an = W > 520, w = an ? (W - 24) * 0.44 : W, z = Math.min(an ? W - w - 36 : W, 330), ricos = Math.round(top * 10), hb = an ? 300 : 150, mx = Math.max(...X, 4000 * k), u = w / 10;
    const p = plano(z, z, { x: [0, 1], y: [0, 1], xs: [0, 0.5, 1], ys: [0.5, 1], izq: 46, fx: (v) => `${v * 100} %`, fy: (v) => `${v * 100} %`, rx: "hogares, del más pobre al más rico" }), pts = L.map((v, i) => [p.X(i / 10), p.Y(v)] as P2);
    const I = conNotas(w, hb + 30, X.map((x, i) => { const h = Math.min(hb - 22, (x / mx) * (hb - 22)); return rec(i * u + u * 0.1, hb - h, u * 0.8, h, i >= 10 - ricos ? C.muestra : C.poblacion, filete); }).join("") + lin([0, hb], [W * (w / W), hb], C.tinta, 2) + txt(0, hb + 20, `promedio: ${num(T / 10)} soles`, { t: 14 }), { alto: an ? 88 : 0, arriba: [{ q: [(10 - ricos / 2) * u, hb - Math.min(hb - 22, (X[ricos > 1 ? 10 - Math.ceil(ricos / 2) : 9] / mx) * (hb - 22))], t: "en negro, los más ricos" }] });
    const D = conNotas(z, z, `${pol([[p.X(0), p.Y(0)], ...pts], "#fff")}${lin([p.X(0), p.Y(0)], [p.X(1), p.Y(1)], C.tinta, 2, CORTADA)}${quebrada(pts, C.tinta, 5)}${p.marco}${lin([p.X(1 - top), p.Y(L[10 - ricos])], [p.X(1), p.Y(L[10 - ricos])], C.muestra, 2, CORTADA)}${lin([p.X(1) - 2, p.Y(L[10 - ricos])], [p.X(1) - 2, p.Y(1)], C.muestra, 7)}${circ(p.X(1 - top), p.Y(L[10 - ricos]), 7, C.muestra, 'stroke="#fff" stroke-width="2"')}`, { ry: "parte del ingreso", izq: 46, alto: an ? 88 : 0, arriba: [{ q: [p.X(0.36), p.Y(0.36)], t: "todos ganan igual" }, G > 0.08 && { q: [p.X(0.72), p.Y(0.5 * 0.72 + 0.5 * (0.7 * L[7] + 0.3 * L[8]))], t: "más blanco, más desigual" }] }), oy = an ? 0 : I.H + 14;
    s.pon(W, an ? Math.max(I.H, D.H) : oy + D.H, `${I.s}<g transform="translate(${an ? w + 24 : 0} ${oy})">${D.s}</g>`);
    bd.textContent = k === 1 ? "Duplicar todos los ingresos" : "Volver a los ingresos de antes";
    nota.textContent = `Gini: ${fijo(G, 2)}. El ${ricos * 10} % más rico tiene ${fijo(100 * (1 - L[10 - ricos]), 0)} % del ingreso. ${k === 2 ? "Con todo duplicado, la curva es la misma." : bono ? "El bono es igual en soles, pero pesa más en los que tienen menos." : G < 0.005 ? "Todos iguales: la curva es la diagonal." : "El área blanca, por dos, es el Gini."}`;
  };
  c.dibuja(pinta);
};

/** Una densidad que se equilibra en su promedio. */
export const esperanzaCont: Figura = (c) => {
  let k = 2, x = 0.5;
  const s = svg(c.raiz, "Una densidad sobre una tabla con un punto de apoyo"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  mando(g, { rotulo: "Forma, k", min: 0.5, max: 6, paso: 0.5, valor: k, formato: una, alMover: (v) => { k = v; pinta(); } });
  mando(g, { rotulo: "Punto de apoyo", min: 0, max: 1, paso: 0.01, valor: x, formato: (v) => fijo(v, 2), alMover: (v) => { x = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), H = 320, m = k / (k + 1), V = k / ((k + 1) ** 2 * (k + 2)), med = 0.5 ** (1 / k), izq = 26, w = W - 52, base = 226, h = 170 / Math.max(2, k), X = (v: number) => izq + v * w, f = (v: number) => Math.min(170 / h, k * v ** (k - 1)), giro = Math.max(-9, Math.min(9, (m - x) * 60));
    const pts: P2[] = [[X(0), base], ...[...Array(81)].map((_, i) => { const v = Math.max(0.0005, i / 80); return [X(i / 80), base - f(v) * h] as P2; }), [X(1), base]];
    const gr = (giro * Math.PI) / 180, gira = (q: P2): P2 => { const e = q[0] - X(x), g = q[1] - base - 6; return [X(x) + e * Math.cos(gr) - g * Math.sin(gr), base + 6 + e * Math.sin(gr) + g * Math.cos(gr)]; }, eq = Math.abs(giro) < 0.35;
    // La flecha del apoyo llega de costado, para no pasar sobre los números de la regla.
    const lado = x < 0.5 ? 1 : -1, N = conNotas(W, H, `<g transform="rotate(${giro.toFixed(2)} ${X(x).toFixed(1)} ${base + 6})">${pol(pts, "#fff", filete)}${lin([X(0) - 12, base + 3], [X(1) + 12, base + 3], C.tinta, 7)}${lin([X(med), base], [X(med), base - f(med) * h], C.tinta, 2, CORTADA)}</g>` + pol([[X(x), base + 8], [X(x) - 17, base + 42], [X(x) + 17, base + 42]], Math.abs(giro) < 0.35 ? C.real : C.tinta) + lin([0, base + 42], [W, base + 42], C.tinta, 2) + [0, 0.5, 1].map((v) => txt(X(v), base + 64, v, { a: "middle" })).join(""), { arriba: [{ q: gira([X(med), base - f(med) * h]), t: "la mitad del área a cada lado" }, { q: [X(x) + lado * 11, base + 24], x: X(x) + lado * 110, t: eq ? "en equilibrio: este es el promedio" : "el apoyo: muévelo hasta que quede plano" }] });
    s.pon(W, N.H, N.s);
    nota.textContent = `Densidad: ${num(k)} por x elevado a ${num(k - 1)}. Promedio ${fijo(m, 3)}, desviación ${fijo(Math.sqrt(V), 3)}, mediana ${fijo(med, 3)} en la línea cortada. ${Math.abs(giro) < 0.35 ? "Se equilibra: el apoyo está en el promedio." : giro > 0 ? "Se inclina hacia la derecha: el apoyo debe ir hacia ese lado." : "Se inclina hacia la izquierda: el apoyo debe ir hacia ese lado."}`;
  };
  c.dibuja(pinta);
};

/** Ingresos y su logaritmo, tramo por tramo. */
export const cambio: Figura = (c) => {
  let i = 3, sd = 0.8;
  const s = svg(c.raiz, "La misma gente en dos escalas: soles y logaritmo"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  mando(g, { rotulo: "Grupo de la población, de diez", min: 1, max: 10, paso: 1, valor: i + 1, alMover: (v) => { i = v - 1; pinta(); } });
  mando(g, { rotulo: "Desviación del logaritmo", min: 0.4, max: 1.1, paso: 0.1, valor: sd, formato: una, alMover: (v) => { sd = v; pinta(); } });
  const q = (p: number) => { let a = -4, b = 4; for (let j = 0; j < 50; j++) { const m = (a + b) / 2; if (Phi(m) < p) a = m; else b = m; } return (a + b) / 2; }, Q = [...Array(11)].map((_, j) => (j === 0 ? -3.2 : j === 10 ? 3.2 : q(j / 10)));
  const pinta = () => {
    const W = s.ancho(), tope = 6000, Y = (z: number) => 7 + sd * z, fy = (y: number) => Math.exp(-((y - 7) ** 2) / (2 * sd * sd)) / (sd * Math.sqrt(2 * Math.PI)), fx = (x: number) => (x <= 0 ? 0 : fy(Math.log(x)) / x), moda = Math.exp(7 - sd * sd);
    const p = plano(W, 190, { x: [0, tope], y: [0, fx(moda) * 1.08], xs: [0, 1000, 2000, 4000, 6000], izq: 8, der: 24, rx: "soles" }), r = plano(W, 190, { x: [3.6, 10.4], y: [0, fy(7) * 1.08], xs: [4, 5, 6, 7, 8, 9, 10], izq: 8, der: 24, rx: "logaritmo" });
    const cortes = Q.map(Y), tx = (j: number, col: string) => area(p, fx, Math.min(tope, Math.exp(cortes[j])), Math.min(tope, Math.exp(cortes[j + 1])), col, `stroke="${C.tinta}" stroke-width="1"`), ty = (j: number, col: string) => area(r, fy, Math.max(3.6, cortes[j]), Math.min(10.4, cortes[j + 1]), col, `stroke="${C.tinta}" stroke-width="1"`);
    const E = Math.exp(7 + (sd * sd) / 2), lg = Math.log(E);
    const todos = (t: typeof tx) => Q.slice(1).map((_, j) => t(j, j === i ? C.muestra : C.poblacion)).join(""), my = (cortes[i] + cortes[i + 1]) / 2, mx = i === 9 ? tope * 0.8 : Math.exp(my);
    const U = conNotas(W, 190, todos(tx) + p.curva(fx, C.tinta, 4) + p.marco + real([p.X(E), p.Y(0)], [p.X(E), p.Y(fx(E))], 3), { ry: "densidad del ingreso", izq: 8, arriba: [{ q: [p.X(mx), p.Y(fx(mx))], t: "en negro, una de cada diez personas" }, i < 9 && { q: [p.X(E), p.Y(fx(E))], t: "el promedio, desplazado por la cola" }] });
    const V = conNotas(W, 190, todos(ty) + r.curva(fy, C.tinta, 4) + r.marco + real([r.X(lg), r.Y(0)], [r.X(lg), r.Y(fy(lg))], 3), { ry: "densidad de su logaritmo", izq: 8, arriba: [{ q: [r.X(Math.max(4, Math.min(10, my))), r.Y(fy(Math.max(4, Math.min(10, my))))], t: "las mismas personas, con otro ancho" }] });
    s.pon(W, U.H + 10 + V.H, `${U.s}<g transform="translate(0 ${U.H + 10})">${V.s}</g>`);
    const a = Math.exp(cortes[i]), b = Math.exp(cortes[i + 1]);
    nota.textContent = `El grupo ${i + 1} es el 10 % de la gente en los dos gráficos. ${i === 0 ? `Gana hasta ${num(Math.round(b))} soles.` : i === 9 ? `Gana más de ${num(Math.round(a))} soles, y en soles se sale del dibujo.` : `Va de ${num(Math.round(a))} a ${num(Math.round(b))} soles: ${num(Math.round(b - a))} de ancho en soles y ${fijo(cortes[i + 1] - cortes[i], 2)} en logaritmo.`} La línea roja es el ingreso promedio, ${num(Math.round(E))}, y en logaritmo ya no está al centro.`;
  };
  c.dibuja(pinta);
};

/** Un cerro de dos variables, su sombra y un corte. */
export const conjunta: Figura = (c) => {
  let r = 0.6, x = 1;
  const e = espacio3d(c, c.raiz, "Cerro de densidad de dos variables con un corte y sus sombras en las paredes.", { vistas: [[NOMBRE.vista, { y: -0.7, p: 0.5 }], ["Desde arriba", { y: 0, p: 1.45 }], ["Mirar el corte de frente", { y: -1.5, p: 0.15 }]], centro: [0, 0, 0.55], alcance: 3.4, H: 380 }), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  mando(g, { rotulo: "Correlación", min: -0.9, max: 0.9, paso: 0.1, valor: r, formato: una, alMover: (v) => { r = v; pinta(); } });
  mando(g, { rotulo: "Corte en x", min: -2, max: 2, paso: 0.1, valor: x, formato: una, alMover: (v) => { x = v; pinta(); } });
  const pinta = () => {
    const q = 1 - r * r, f = (a: number, b: number) => Math.exp(-(a * a - 2 * r * a * b + b * b) / (2 * q)) / (2 * Math.PI * Math.sqrt(q)), z = 11 * Math.min(1, 0.16 / f(0, 0)), L = 2.6, mg = (v: number) => (Math.exp((-v * v) / 2) / Math.sqrt(2 * Math.PI)) * 3.4;
    e.pon(({ P, g: G, W }) => {
      const poli = (v: V3[], col: string, ex = "") => pol(v.map((w) => P(w)), col, ex), T = [...Array(53)].map((_, i) => -L + (i / 52) * 2 * L);
      let h = poli([[-L, -L, 0], [L, -L, 0], [L, L, 0], [-L, L, 0]], "rgba(255,255,255,.35)", `stroke="${C.tinta}" stroke-width="1.5"`);
      h += poli([[-L, L, 0], ...T.map((v) => [v, L, mg(v)] as V3), [L, L, 0]], "rgba(255,255,255,.75)", `stroke="${C.tinta}" stroke-width="2"`);
      // Perfiles del cerro, del más lejano al más cercano; el corte va en su lugar.
      const N = 22, cs = [...Array(N + 1)].map((_, i) => -L + (i / N) * 2 * L).map((v) => ({ v, corte: false })); cs.push({ v: x, corte: true });
      cs.sort((a, b) => G([b.v, 0, 0])[1] - G([a.v, 0, 0])[1]);
      let delante = false;
      for (const { v, corte } of cs) { if (corte) delante = true; const pts = T.map((b) => [v, b, z * f(v, b)] as V3); h += corte ? poli([[v, -L, 0], ...pts, [v, L, 0]], C.estimacion, `opacity=".85" stroke="${C.estimacion}" stroke-width="2"`) : poli([[v, -L, 0], ...pts, [v, L, 0]], delante ? "rgba(255,255,255,.1)" : "rgba(255,255,255,.5)") + quebrada(pts.map((w) => P(w)), C.tinta, 1.3); }
      const y0 = Math.max(-L, Math.min(L, r * x)), [a, b] = [P([x, y0, 0]), P([x, y0, z * f(x, y0)])];
      const l1 = P([L * 0.6, -L * 1.13, 0]), l2 = P([L * 1.15, L * 0.55, 0]);
      return h + real(a, b, 3) + txt(l1[0], l1[1] + 8, "x", { a: "middle" }) + txt(l2[0], l2[1] + 6, "y", { a: "middle" }) + encima(W, [{ q: P([-0.5, L, mg(-0.5)]), t: "la sombra del cerro en la pared" }, { q: b, t: "el corte: solo quienes tienen esta x" }]);
    });
    nota.textContent = `En el corte x = ${una(x)}, y promedia ${fijo(r * x, 2)} con desviación ${fijo(Math.sqrt(q), 2)}. ${Math.abs(r) < 0.05 ? "Sin correlación, todos los cortes tienen la misma forma: son independientes." : "Mueve el corte y el promedio se mueve con él: esa es la recta de regresión."} En la pared, la marginal de x no cambia nunca.`;
  };
  pinta();
};

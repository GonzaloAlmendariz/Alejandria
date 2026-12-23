import { azar, fijo, normal, num, Phi } from "../comun/numeros";
import { anima, boton, C, circ, dice, el, elige, fila, filete, flechita, lin, mando, pol, quebrada, quieto, real, rec, svg, txt, type Figura, type P2 } from "./kit";
import { conNotas } from "./notas";
import { plano } from "./plano";

const CORTADA = 'stroke-dasharray="7 6"', pc = (v: number) => `${fijo(100 * v, 0)} %`;
/** Logaritmo de la verosimilitud de k síes de n, medido desde su cumbre. */
const ele = (k: number, n: number) => { const f = (p: number) => (k ? k * Math.log(p) : 0) + (n - k ? (n - k) * Math.log(1 - p) : 0), m = k === 0 || k === n ? 0 : f(k / n); return (p: number) => f(p) - m; };
/** Logaritmo del número de combinaciones. */
const LF = [0]; for (let i = 1; i <= 400; i++) LF.push(LF[i - 1] + Math.log(i));
const binom = (n: number, k: number, p: number) => Math.exp(LF[n] - LF[k] - LF[n - k] + (k ? k * Math.log(p) : 0) + (n - k ? (n - k) * Math.log(1 - p) : 0));

/** Subir a la cumbre con pasos de Newton, en la escala del logit. */
export const maximoCurva: Figura = (c) => {
  let k = 7, t = -0.8, cam = [-0.8], para = () => {};
  const n = 10, L = (x: number) => k * x - n * Math.log(1 + Math.exp(x)), p = (x: number) => 1 / (1 + Math.exp(-x)), d = (x: number) => k - n * p(x), d2 = (x: number) => -n * p(x) * (1 - p(x));
  const s = svg(c.raiz, "Curva del logaritmo de la verosimilitud con su pendiente y la parábola del siguiente paso"), nota = dice(c.raiz), f = fila(c.raiz);
  boton(f, "Dar un paso", () => { para(); const a = t, b = Math.max(-4, Math.min(4, t - d(t) / d2(t))); cam = [...cam, b]; para = anima(quieto() ? 1 : 600, (u) => { t = a + (b - a) * u; pinta(); }); }, true);
  boton(f, "Empezar de nuevo", () => { para(); t = -0.8; cam = [t]; pinta(); });
  const g = el("div", "mandos", "", c.raiz);
  mando(g, { rotulo: "Síes, de diez", min: 1, max: 10, paso: 1, valor: k, alMover: (v) => { para(); k = v; t = -0.8; cam = [t]; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), H = 320, cu = k === n ? 0 : L(Math.log(k / (n - k))), q = plano(W, H, { x: [-4, 4], y: [cu - 11, cu + 3], xs: [-4, -2, 0, 2, 4], ys: [], izq: 12, fx: (v) => String(v).replace("-", "−"), rx: "logit" }), a = d(t), b = d2(t);
    const cx = k < n ? Math.log(k / (n - k)) : 4, N = conNotas(W, H, q.curva((x) => L(t) + a * (x - t) + (b * (x - t) ** 2) / 2, C.estimacion, 3, CORTADA) + q.curva(L, C.tinta, 5) + q.curva((x) => L(t) + a * (x - t), C.estimacion, 4, "", Math.max(-4, t - 1), Math.min(4, t + 1)) + q.marco + cam.map((x) => circ(q.X(x), q.Y(q.dentro(x, L(x)) ? L(x) : cu - 11), 4, C.estimacion)).join("") + (k < n ? circ(q.X(Math.log(k / (n - k))), q.Y(cu), 6, C.real, 'stroke="#fff" stroke-width="2"') : "") + (q.dentro(t, L(t)) ? circ(q.X(t), q.Y(L(t)), 9, C.estimacion, 'stroke="#fff" stroke-width="2"') : ""), { ry: "logaritmo de la verosimilitud", izq: 12, arriba: [{ q: [q.X(cx), q.Y(k < n ? cu : L(4))], t: k < n ? "la cumbre: aquí la pendiente es cero" : "sube sin parar: no hay cumbre" }, Math.abs(t - cx) > 0.35 && q.dentro(t, L(t)) && { q: [q.X(t), q.Y(L(t))], t: "estás aquí" }] });
    s.pon(W, N.H, N.s);
    nota.textContent = `Paso ${cam.length - 1}. Estás en p = ${fijo(p(t), 3)}, con pendiente ${fijo(a, 3)}. ${k === n ? "Todos dijeron que sí: la curva sube sin parar y no hay cumbre. Es lo que pasa cuando R no converge." : Math.abs(a) < 0.005 ? `Pendiente cero: llegaste a ${fijo(k / n, 1)}.` : "La cima de la parábola cortada es el siguiente valor."}`;
  };
  c.dibuja(pinta);
};

/** El cerro, su parábola y el error estándar. */
export const curvatura: Figura = (c) => {
  let n = 20, q = 0.6;
  const s = svg(c.raiz, "Cerro de la verosimilitud con la parábola que lo imita y el error estándar"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz), N = [10, 20, 50, 100, 200, 400];
  mando(g, { rotulo: "Encuestas", min: 0, max: 5, paso: 1, valor: 1, formato: (v) => String(N[v]), alMover: (v) => { n = N[v]; pinta(); } });
  mando(g, { rotulo: "Proporción de síes", min: 0.1, max: 0.9, paso: 0.1, valor: q, formato: (v) => fijo(v, 1), alMover: (v) => { q = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), H = 320, k = Math.round(n * q), l = ele(k, n), J = n / (q * (1 - q)), e = 1 / Math.sqrt(J), P = plano(W, H, { x: [0, 1], y: [0, 1.12], xs: [0, 0.25, 0.5, 0.75, 1], ys: [], izq: 12, rx: "proporción" }), a = Math.max(0, q - 1.96 * e), b = Math.min(1, q + 1.96 * e), L = (x: number) => (x <= 0 || x >= 1 ? 0 : Math.exp(l(x)));
    const N = conNotas(W, H, pol([[P.X(0), P.Y(0)], ...[...Array(161)].map((_, i) => [P.X(i / 160), P.Y(L(i / 160))] as P2), [P.X(1), P.Y(0)]], "#fff") + P.curva(L, C.tinta, 5) + P.curva((x) => Math.exp((-J * (x - q) ** 2) / 2), C.estimacion, 3, CORTADA) + P.marco + lin([P.X(a), P.Y(0) - 8], [P.X(b), P.Y(0) - 8], C.estimacion, 8) + lin([P.X(q), P.Y(0)], [P.X(q), P.Y(1)], C.tinta, 1.6, CORTADA), { ry: "verosimilitud, comparada con la cumbre", izq: 12, arriba: [{ q: [P.X(q), P.Y(1)], t: "el valor más creíble" }, { q: [P.X(q > 0.5 ? a : b), P.Y(0) - 11], x: q > 0.5 ? 100 : W - 100, t: "lo que el error estándar deja abierto" }] });
    s.pon(W, N.H, N.s);
    const t = Math.abs(l(Math.max(0.001, a)) + 1.92) + Math.abs(l(Math.min(0.999, b)) + 1.92);
    nota.textContent = `${k} síes de ${n}. Curvatura: ${fijo(J, 0)}. Error estándar: 1 entre su raíz, ${fijo(e, 3)}. La barra azul va de ${fijo(q - 1.96 * e, 2)} a ${fijo(q + 1.96 * e, 2)}. ${q - 1.96 * e < 0 || q + 1.96 * e > 1 ? "Se sale de lo posible: aquí la parábola no imita bien al cerro." : t > 0.5 ? "El cerro es algo asimétrico, y la curva cortada no lo sigue del todo." : "La curva cortada casi no se distingue del cerro."}`;
  };
  c.dibuja(pinta);
};

/** Cuatro recetas para el mismo centro. */
export const buenEstimador: Figura = (c) => {
  let pob = "normal", i = 2; const NN = [5, 10, 25, 50, 100], R = 1200;
  elige(c.raiz, [["normal", "Datos normales"], ["colas", "Colas largas"]], pob, (v) => { pob = v; pinta(); });
  const s = svg(c.raiz, "Cuatro montañas de estimaciones alrededor del valor real"), nota = dice(c.raiz);
  mando(c.raiz, { rotulo: "Tamaño de la muestra", min: 0, max: 4, paso: 1, valor: i, formato: (v) => String(NN[v]), alMover: (v) => { i = v; pinta(); } });
  const mem: Record<string, number[][]> = {}, saca = () => (mem[pob + i] ??= (() => {
    const r = azar(200 + i), n = NN[i], S: number[][] = [[], [], [], []], y = new Float64Array(n);
    for (let k = 0; k < R; k++) { let t = 0; for (let q = 0; q < n; q++) { const z = normal(r); y[q] = pob === "normal" ? 20 + 6 * z : 20 + (6 * z) / Math.sqrt(-Math.log(1 - r())); t += y[q]; } S[0].push(y[0]); const o = y.sort(), m = t / n; S[1].push(m); S[2].push(n % 2 ? o[(n - 1) / 2] : (o[n / 2 - 1] + o[n / 2]) / 2); S[3].push(m * 0.85); }
    return S;
  })());
  const pinta = () => {
    const cuenta = (v: number[]) => { const B = Array(80).fill(0) as number[]; v.forEach((x) => { const b = Math.floor(x * 2); if (b >= 0 && b < 80) B[b]++; }); return B; };
    const S = saca(), tope = Math.max(...S.flatMap(cuenta)), W = s.ancho(), h = 84, X = (v: number) => (v / 40) * W, nom = ["La primera persona", "El promedio", "La mediana", "El promedio, menos 15 %"];
    const mano = (y: number, l: string[]) => l.map((t, i) => txt(W - 4, y + i * 21, t, { a: "end", t: 17 }).replace("<text", '<text class="mano"')).join(""), N = conNotas(W, h * 4 + 26, S.map((v, j) => `<g transform="translate(0 ${j * h})">${cuenta(v).map((q, b) => rec((b / 80) * W + 0.4, h - (q / tope) * (h - 22), W / 80 - 0.8, (q / tope) * (h - 22), C.estimacion)).join("")}${lin([0, h], [W, h], C.tinta, 1.4)}${txt(0, 18, nom[j], { t: 14, w: 600, halo: "var(--escena)" })}</g>`).join("") + real([X(20), 4], [X(20), h * 4], 3) + [0, 10, 20, 30, 40].map((v) => txt(X(v), h * 4 + 20, v, { a: v === 0 ? "start" : v === 40 ? "end" : "middle", t: 14 })).join("") + mano(h + 28, ["más angosta:", "menos error"]) + flechita([W - 108, h + 46], [X(20 + (i ? 20 : 26) / Math.sqrt(NN[i] + 2)), h * 2 - 8], -0.12) + mano(h * 3 + 28, ["siempre corrida", "a la izquierda"]) + flechita([W - 132, h * 3 + 40], [X(20) + 6, h * 4 - 14], -0.12), { arriba: [{ q: [X(20), 4], t: "el valor real, desconocido" }] });
    s.pon(W, N.H, N.s);
    const falla = (v: number[]) => { const o = v.map((x) => Math.abs(x - 20)).sort((a, b) => a - b); return o[Math.floor(R / 2)]; }, F = S.map(falla);
    nota.textContent = `Con ${NN[i]} datos, el error usual es de ${num(F[0])}, ${num(F[1])}, ${num(F[2])} y ${num(F[3])}. ${pob === "normal" ? "El promedio es más preciso que la mediana. El último estimador varía poco y siempre tiene sesgo." : "Con colas largas la mediana es más precisa: unos pocos valores enormes mueven el promedio."} ${i === 4 ? "La primera persona no mejora con más datos." : ""}`;
  };
  c.dibuja(pinta);
};

/** El piso de la varianza y lo que gasta cada receta. */
export const cramer: Figura = (c) => {
  let n = 50, sd = 9;
  const s = svg(c.raiz, "Varianza de varios estimadores comparada con el piso de Cramér-Rao"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  mando(g, { rotulo: "Encuestas", min: 20, max: 200, paso: 10, valor: n, alMover: (v) => { n = v; pinta(); } });
  mando(g, { rotulo: "Desviación de los datos", min: 3, max: 12, paso: 1, valor: sd, alMover: (v) => { sd = v; pinta(); } });
  const pinta = () => {
    const p = (sd * sd) / n, V: [string, number][] = [["Promedio de todas", p], ["Mediana", (Math.PI / 2) * p], ["Promedio de la mitad", 2 * p], ["Pesos al azar, de 1 a 3", (13 / 12) * p]], W = s.ancho(), H = 290, mx = 2.3 * p, x0 = 0, w = W - 60, X = (v: number) => x0 + (v / mx) * w;
    const N = conNotas(W, H, rec(0, 0, X(p), H - 30, "#fff", 'opacity=".5"') + V.map(([t, v], i) => txt(4, 24 + i * 62, t, { t: 15, w: 600 }) + rec(0, 32 + i * 62, X(v), 24, C.estimacion) + txt(X(v) + 8, 50 + i * 62, fijo(v, 2), { t: 15 })).join("") + real([X(p), 6], [X(p), H - 30], 4) + txt(X(p), H - 10, `piso: ${fijo(p, 2)}`, { a: "middle", w: 600 }), { arriba: [{ q: [X(p), 6], t: "el piso: ningún estimador insesgado baja de aquí" }], abajo: [{ q: [X((13 / 12) * p), 32 + 3 * 62 + 24], x: X(p) + 130, curva: 0.05, t: "los pesos innecesarios también cuestan" }] });
    s.pon(W, N.H, N.s);
    nota.textContent = `Datos normales. La información es ${n} entre ${sd * sd}, ${fijo(n / (sd * sd), 2)}, y el piso es uno entre ella. El promedio lo toca. La mediana aprovecha 64 % de lo que traen los datos, y usar solo la mitad de las encuestas, 50 %.`;
  };
  c.dibuja(pinta);
};

/** Tres maneras de medir qué tan lejos está una hipótesis. */
export const tresPruebas: Figura = (c) => {
  let n = 20, k = 14, p0 = 0.5, que = "w";
  elige(c.raiz, [["w", "Wald"], ["u", "Puntaje"], ["r", "Razón"]], que, (v) => { que = v; pinta(); });
  const s = svg(c.raiz, "Curva del logaritmo de la verosimilitud con la hipótesis y la cumbre"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const mk = mando(g, { rotulo: "Síes", min: 0, max: 100, paso: 1, valor: k, alMover: (v) => { k = Math.min(v, n); if (k !== v) mk.pon(k); pinta(); } });
  mando(g, { rotulo: "Encuestas", min: 10, max: 100, paso: 10, valor: n, alMover: (v) => { k = Math.round((k / n) * v); n = v; mk.pon(k); pinta(); } });
  mando(g, { rotulo: "Hipótesis", min: 0.05, max: 0.95, paso: 0.05, valor: p0, formato: (v) => fijo(v, 2), alMover: (v) => { p0 = v; pinta(); } });
  const pinta = () => {
    const l = ele(k, n), h = k / n, w = (h - p0) ** 2 / ((h * (1 - h)) / n), u = (h - p0) ** 2 / ((p0 * (1 - p0)) / n), r = Math.max(0, -2 * l(p0)), W = s.ancho(), H = 320, bajo = Math.max(6, Math.min(40, 1.5 * r / 2 + 3)), P = plano(W, H, { x: [0, 1], y: [-bajo, bajo * 0.12], xs: [0, 0.25, 0.5, 0.75, 1], ys: [], izq: 12, rx: "proporción" }), y0 = Math.max(-bajo, l(p0)), pd = k / p0 - (n - k) / (1 - p0), a = Math.max(0, p0 - 0.14), b = Math.min(1, p0 + 0.14), base = P.Y(-bajo);
    const F = (x: number) => (x <= 0 ? (k === 0 ? 0 : -1e9) : x >= 1 ? (k === n ? 0 : -1e9) : l(x));
    const lejos = Math.abs(h - p0) > 0.04, N = conNotas(W, H, P.curva(F, C.tinta, 5) + P.marco + lin([P.X(p0), base], [P.X(p0), P.Y(y0)], C.tinta, 1.8, CORTADA) + lin([P.X(h), base], [P.X(h), P.Y(0)], C.tinta, 1.8, CORTADA) + (que === "w" ? lin([P.X(p0), base - 8], [P.X(h), base - 8], C.estimacion, 8) : que === "u" ? P.curva((x) => l(p0) + pd * (x - p0), C.estimacion, 6, "", a, b) : lin([P.X(h), P.Y(0)], [P.X(p0), P.Y(0)], C.tinta, 1.6, CORTADA) + lin([P.X(p0), P.Y(0)], [P.X(p0), P.Y(y0)], C.estimacion, 8)) + circ(P.X(p0), P.Y(y0), 8, "#fff", filete) + circ(P.X(h), P.Y(0), 8, C.tinta), { ry: "logaritmo de la verosimilitud", izq: 12, arriba: [{ q: [P.X(h), P.Y(0)], t: "la cumbre: lo que dicen los datos" }, lejos && (que === "w" ? { q: [P.X((p0 + h) / 2), base - 12], t: "la distancia en el suelo" } : que === "r" ? { q: [P.X(p0), P.Y(0)], t: "cuánto baja la curva" } : { q: [P.X(p0), P.Y(y0)], t: "la inclinación en la hipótesis" })] });
    s.pon(W, N.H, N.s);
    const t = (v: number) => (isFinite(v) ? fijo(v, 2) : "imposible, divide entre cero");
    nota.textContent = `${k} de ${n} contra ${fijo(p0, 2)}. Wald: ${h === p0 ? "0.00" : t(w)}. Puntaje: ${t(u)}. Razón: ${t(r)}. El corte de 5 % es 3.84. ${que === "w" ? "Wald mide la distancia en el suelo." : que === "u" ? "El puntaje mide la pendiente en la hipótesis." : "La razón mide cuánto baja la curva, por dos."}`;
  };
  c.dibuja(pinta);
};

/** Elegir con qué resultados se rechaza. */
export const np: Figura = (c) => {
  let p1 = 0.7; const R = new Set<number>([8, 9, 10]), n = 10;
  const s = svg(c.raiz, "Probabilidad de cada número de síes según las dos hipótesis"), g = el("div", "fila", "", c.raiz), nota = dice(c.raiz);
  const B = [...Array(n + 1)].map((_, k) => { const b = boton(g, String(k), () => { if (R.has(k)) R.delete(k); else R.add(k); pinta(); }); b.classList.add("chico"); return b; });
  const f = fila(c.raiz);
  boton(f, "Regla del lema", () => { R.clear(); const o = [...Array(n + 1).keys()].sort((a, b) => rz(b) - rz(a)); let q = 0; for (const k of o) { q += binom(n, k, 0.5); if (q > 0.0548) break; R.add(k); } pinta(); }, true); boton(f, "Vaciar", () => { R.clear(); pinta(); });
  mando(c.raiz, { rotulo: "La otra hipótesis", min: 0.1, max: 0.9, paso: 0.1, valor: p1, formato: pc, alMover: (v) => { p1 = v; pinta(); } });
  const rz = (k: number) => binom(n, k, p1) / binom(n, k, 0.5);
  const pinta = () => {
    const W = s.ancho(), h = 130, w = W / (n + 1), mx = Math.max(0.27, ...[...Array(n + 1)].map((_, k) => binom(n, k, p1))), fil = (p: number) => [...Array(n + 1)].map((_, k) => { const v = (binom(n, k, p) / mx) * (h - 30); return rec(k * w + 3, h - v, w - 6, v, R.has(k) ? C.estimacion : "#fff", filete); }).join("") + lin([0, h], [W, h], C.tinta, 2);
    const alta = (p: number) => { const k = [...R].reduce((a, b) => (binom(n, b, p) > binom(n, a, p) ? b : a), [...R][0]); return [k * w + w / 2, h - (binom(n, k, p) / mx) * (h - 30)] as P2; };
    const U = conNotas(W, h + 6, fil(0.5), { ry: "Si es 50 %: falsas alarmas", izq: 7, arriba: [R.size > 0 && { q: alta(0.5), t: "azul: rechazos equivocados" }] }), V = conNotas(W, h + 28, fil(p1) + [...Array(n + 1)].map((_, k) => txt(k * w + w / 2, h + 20, k, { a: "middle", t: 14 })).join(""), { ry: `Si es ${pc(p1)}: poder`, izq: 7, arriba: [R.size > 0 && { q: alta(p1), t: "azul: rechazos correctos" }] });
    s.pon(W, U.H + 8 + V.H, `${U.s}<g transform="translate(0 ${U.H + 8})">${V.s}</g>`);
    B.forEach((b, k) => { b.setAttribute("aria-pressed", String(R.has(k))); b.setAttribute("aria-label", `Rechazar con ${k} síes`); });
    const a = [...R].reduce((q, k) => q + binom(n, k, 0.5), 0), po = [...R].reduce((q, k) => q + binom(n, k, p1), 0);
    nota.textContent = R.size ? `Se rechaza con ${[...R].sort((x, y) => x - y).join(", ")}. Falsas alarmas: ${fijo(100 * a, 1)} %. Poder: ${fijo(100 * po, 1)} %. ${Math.abs(p1 - 0.5) < 0.01 ? "Las dos hipótesis son la misma: no hay nada que detectar." : a > 0.0548 ? "Las falsas alarmas superan el límite de 5.5 %." : "Toca los números para armar otra regla con las mismas falsas alarmas."}` : "Toca los números de síes con los que se rechaza.";
  };
  c.dibuja(pinta);
};

/** Cambiar los datos por normales, de uno en uno. */
export const tclDemo: Figura = (c) => {
  let n = 8, j = 0, q = 0.2, para = () => {};
  const s = svg(c.raiz, "Distribución de una suma mientras sus términos se cambian por normales"), nota = dice(c.raiz), f = fila(c.raiz);
  boton(f, "Cambiarlos uno por uno", () => { para(); para = anima(quieto() ? 1 : 2400, (t) => { j = Math.round(t * n); mj.pon(j); pinta(); }); }, true);
  const g = el("div", "mandos", "", c.raiz), mj = mando(g, { rotulo: "Términos ya cambiados", min: 0, max: 60, paso: 1, valor: j, alMover: (v) => { para(); j = Math.min(v, n); if (j !== v) mj.pon(j); pinta(); } });
  mando(g, { rotulo: "Términos en la suma", min: 2, max: 60, paso: 1, valor: n, alMover: (v) => { para(); n = v; if (j > n) { j = n; mj.pon(j); } pinta(); } });
  mando(g, { rotulo: "Probabilidad de sí en cada uno", min: 0.1, max: 0.5, paso: 0.1, valor: q, formato: (v) => fijo(v, 1), alMover: (v) => { q = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), H = 310, m = n - j, e = Math.sqrt(q * (1 - q)), pas = 1 / (e * Math.sqrt(n)), sd = Math.sqrt(j / n), x = (k: number) => (k - m * q) * pas, w = [...Array(m + 1)].map((_, k) => binom(m, k, q)), fi = (z: number) => Math.exp((-z * z) / 2) / Math.sqrt(2 * Math.PI), D = (z: number) => w.reduce((a, p, k) => a + (p * fi((z - x(k)) / sd)) / sd, 0), P = plano(W, H, { x: [-3.6, 3.6], y: [0, 0.66], xs: [-3, -2, -1, 0, 1, 2, 3], ys: [], izq: 8, aba: 30, fx: (v) => String(v).replace("-", "−") });
    const cub = (a: number, b: number) => [Math.max(P.X(-3.6), P.X(a)), Math.min(P.X(3.6), P.X(b))];
    let dib = "";
    if (j === 0) dib = w.map((p, k) => { const [a, b] = cub(x(k) - pas / 2, x(k) + pas / 2), t = Math.min(0.66, p / pas); return b > a ? rec(a, P.Y(t), b - a, P.Y(0) - P.Y(t), C.muestra, 'stroke="#fff" stroke-width="1"') : ""; }).join("");
    else dib = pol([[P.X(-3.6), P.Y(0)], ...[...Array(241)].map((_, i) => { const z = -3.6 + i * 0.03; return [P.X(z), P.Y(Math.min(0.66, D(z)))] as P2; }), [P.X(3.6), P.Y(0)]], C.muestra);
    const kb = Math.max(0, Math.min(m, Math.round(m * q - 0.8 / pas))), zb = j === 0 ? x(kb) : -0.8, yb = j === 0 ? w[kb] / pas : D(zb), N = conNotas(W, H, dib + P.curva(fi, C.real, 4) + P.marco, { arriba: [{ q: [P.X(zb), P.Y(Math.min(0.66, Math.max(yb, fi(zb))))], t: j === 0 ? "escalones: solo hay síes y noes" : j < n ? "cada cambio la alisa" : "ya es la normal" }, { q: [P.X(1.3), P.Y(fi(1.3))], t: "roja: la normal, la meta" }] });
    s.pon(W, N.H, N.s);
    const z = 1, ac = j === 0 ? w.reduce((a, p, k) => a + (x(k) <= z + 1e-9 ? p : 0), 0) : w.reduce((a, p, k) => a + p * Phi((z - x(k)) / sd), 0);
    nota.textContent = `${j} de ${n} términos ya son normales. Hasta 1 queda ${fijo(100 * ac, 1)} % del área. En la curva roja, ${fijo(100 * Phi(1), 1)} %. ${j === n ? "Con todos cambiados, es exactamente la normal." : "Cada cambio mueve un poco la figura. Con más términos, cada uno la mueve menos."}`;
  };
  c.dibuja(pinta);
};

/** Lo que creías, lo que viste y lo que queda. */
export const conjugados: Figura = (c) => {
  let m = 0.3, v = 50, n = 150, h = 0.4;
  const s = svg(c.raiz, "Tres curvas: la creencia previa, los datos y la combinación"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  mando(g, { rotulo: "Creencia previa", min: 0.1, max: 0.9, paso: 0.05, valor: m, formato: pc, alMover: (x) => { m = x; pinta(); } });
  mando(g, { rotulo: "Peso de la creencia, en encuestas", min: 2, max: 200, paso: 2, valor: v, alMover: (x) => { v = x; pinta(); } });
  mando(g, { rotulo: "Encuestas nuevas", min: 0, max: 300, paso: 10, valor: n, alMover: (x) => { n = x; pinta(); } });
  mando(g, { rotulo: "Síes en las nuevas", min: 0, max: 1, paso: 0.05, valor: h, formato: pc, alMover: (x) => { h = x; pinta(); } });
  // Rejilla fina: la densidad se normaliza sumando, sin la función gamma.
  const M = 2000, beta = (a: number, b: number) => { const l = [...Array(M)].map((_, i) => { const p = (i + 0.5) / M; return (a - 1) * Math.log(p) + (b - 1) * Math.log(1 - p); }), x = l.reduce((q, z) => Math.max(q, z), -Infinity), d = l.map((z) => Math.exp(z - x)), T = d.reduce((q, z) => q + z, 0) / M; return d.map((z) => z / T); };
  const pinta = () => {
    const k = Math.round(n * h), a = m * v, b = (1 - m) * v, A = beta(a, b), D = beta(a + k, b + n - k), L = n ? beta(k + 1, n - k + 1) : null, W = s.ancho(), H = 320, mx = Math.max(...D.slice(8, -8), ...(L ? L.slice(8, -8) : [0])) * 1.1, P = plano(W, H, { x: [0, 1], y: [0, mx], xs: [0, 0.25, 0.5, 0.75, 1], ys: [], izq: 10, der: 26, fx: pc }), cu = (d: number[], col: string, w: number, ex = "") => quebrada(d.filter((_, i) => i % 8 === 4).map((z, i) => [P.X((i * 8 + 4.5) / M), P.Y(Math.min(mx, z))] as P2), col, w, ex);
    let ac = 0, lo = 0, hi = 1; D.forEach((z, i) => { const x = ac; ac += z / M; if (x < 0.025 && ac >= 0.025) lo = (i + 0.5) / M; if (x < 0.975 && ac >= 0.975) hi = (i + 0.5) / M; });
    const cima = (d: number[]): P2 => { const i = d.reduce((a, z, k) => (z > d[a] ? k : a), 0); return [P.X((i + 0.5) / M), P.Y(Math.min(mx, d[i]))]; }, N = conNotas(W, H, cu(A, "#fff", 4) + (L ? cu(L, C.tinta, 3, CORTADA) : "") + pol([[P.X(0), P.Y(0)], ...D.filter((_, i) => i % 8 === 4).map((z, i) => [P.X((i * 8 + 4.5) / M), P.Y(Math.min(mx, z))] as P2), [P.X(1), P.Y(0)]], "#fff", 'opacity=".45"') + cu(D, C.estimacion, 5) + P.marco + lin([P.X(lo), P.Y(0) - 6], [P.X(hi), P.Y(0) - 6], C.estimacion, 7), { arriba: [{ q: cima(A), t: "lo que creías" }, L !== null && { q: cima(L), t: "lo que viste" }, L !== null && { q: cima(D), t: "la mezcla" }] });
    s.pon(W, N.H, N.s);
    nota.textContent = `En blanco, la creencia previa. Cortada, lo que dicen ${k} síes de ${n}. En azul, las dos juntas: promedio de ${fijo((100 * (a + k)) / (v + n), 1)} % e intervalo de ${fijo(100 * lo, 1)} a ${fijo(100 * hi, 1)}. La creencia previa pesa ${fijo((100 * v) / (v + n), 0)} %.`;
  };
  c.dibuja(pinta);
};

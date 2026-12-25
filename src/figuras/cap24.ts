import { azar, fijo, media, normal, num, S2, sortea } from "../comun/numeros";
import { boton, C, casos, circ, cuenta, dato, dice, el, elige, filete, lin, mando, montana, quebrada, real, rec, recuerda, svg, txt, viajes, type Figura, type P2 } from "./kit";
import { conNotas } from "./notas";

/** Mil sorteos simples y mil por estratos, con la misma gente. */
export const sorteoEstratos: Figura = (c) => {
  let r2 = 70;
  const s = svg(c.raiz, "Resultados de mil sorteos de cada tipo"), nota = dice(c.raiz), guarda = recuerda<number[][]>();
  const m = mando(c.raiz, { rotulo: "Diferencia que explican los estratos", letra: "R²", min: 0, max: 95, paso: 5, valor: r2, formato: (v) => `${v} %`, alMover: (v) => { r2 = v; pinta(); } });
  const sale = (k: number) => guarda(String(k), () => {
    const r = azar(24), R = k / 100, y = [...Array(40)].map((_, i) => 20 + (Math.floor(i / 10) - 1.5) * 0.894 * 6 * Math.sqrt(R) + normal(r) * 6 * Math.sqrt(1 - R));
    const dif = (con: Set<number>) => media(y.filter((_, i) => con.has(i))) + 3 - media(y.filter((_, i) => !con.has(i))), todos = [...y.keys()];
    return [[...Array(1000)].map(() => dif(new Set(sortea(todos, 20, r)))), [...Array(1000)].map(() => dif(new Set([0, 1, 2, 3].flatMap((g) => sortea(todos.slice(g * 10, g * 10 + 10), 5, r)))))];
  });
  const pinta = () => {
    const [a, b] = sale(r2), W = s.ancho(), h = 150, lo = -5, hi = 11, X = (v: number) => ((v - lo) / (hi - lo)) * W, tope = 330, casillas = 48;
    const una = (v: number[], y: number, t: string, color: string) => `<g transform="translate(0 ${y})">${montana(v, { w: W, h, lo, hi, casillas, color, pie: 4, minimo: tope })}${lin([0, h - 4], [W, h - 4])}${txt(0, 20, t, { w: 600 })}</g>`;
    const N = conNotas(W, 2 * h + 30, una(a, 0, "Sorteo simple", C.claro) + una(b, h, "Sorteo por estratos", C.estimacion) + real([X(3), 26], [X(3), 2 * h - 4], 3) + [-3, 0, 3, 6, 9].map((v) => txt(X(v), 2 * h + 18, num(v), { a: "middle" })).join(""), { arriba: [{ q: [X(3), 26], t: "el efecto real: 3" }] });
    s.pon(N.W, N.H, N.s);
    const [ea, eb] = [Math.sqrt(S2(a)), Math.sqrt(S2(b))];
    nota.textContent = `Son 40 personas y mil sorteos de cada tipo. Los dos aciertan en promedio. Con sorteo simple el resultado varía ${num(ea, 1)} y por estratos, ${num(eb, 1)}. ${r2 < 10 ? "Los estratos no explican casi nada y no se gana precisión." : `Equivale a tener ${num((ea / eb) ** 2, 1)} veces más gente.`}`;
  };
  casos([m], [["Estratos sin relación", [0]], ["Por región", [35]], ["Por la nota inicial", [80]]]);
  c.dibuja(pinta);
};

/** Doce variables iniciales en un sorteo bien hecho. */
export const balance: Figura = (c) => {
  let n = 100, sem = 3;
  const V = ["edad", "estudios", "hijos", "ingreso", "habitaciones", "tierra", "animales", "deudas", "distancia", "sexo", "lengua", "ahorro"], s = svg(c.raiz, "Diferencias iniciales de doce variables"), nota = dice(c.raiz);
  mando(c.raiz, { rotulo: "Personas en cada grupo", min: 30, max: 1000, paso: 10, valor: n, alMover: (v) => { n = v; pinta(); } });
  boton(c.raiz, "Otro sorteo", () => { sem++; pinta(); });
  const pinta = () => {
    const r = azar(sem * 97), z = V.map(() => normal(r)), d = z.map((v) => v * Math.sqrt(2 / n)), W = s.ancho(), izq = 104, A = 24, H = V.length * A, k = (W - izq - 16) / 1.2, X = (v: number) => izq + 8 + (Math.max(-0.6, Math.min(0.6, v)) + 0.6) * k, lim = 1.96 * Math.sqrt(2 / n), fuera = z.filter((v) => Math.abs(v) > 1.96).length;
    const N = conNotas(W, H + 26, rec(X(-lim), 0, X(lim) - X(-lim), H, C.poblacion, 'stroke="#15171b" stroke-width="1.2"') + lin([X(0), 0], [X(0), H], C.tinta, 1.6) + V.map((t, i) => { const y = (i + 0.5) * A, raro = Math.abs(z[i]) > 1.96; return txt(0, y + 5, t, { w: raro ? 600 : 500 }) + lin([X(0), y], [X(d[i]), y], C.tinta, 1.4) + circ(X(d[i]), y, 7, raro ? C.muestra : C.poblacion, filete); }).join("") + [-0.5, -0.25, 0, 0.25, 0.5].map((v) => txt(X(v), H + 20, num(v), { a: "middle", t: 14 })).join(""), { arriba: [{ q: [X(Math.min(0.55, lim) * 0.7), 2], t: "la franja del azar" }] });
    s.pon(N.W, N.H, N.s);
    nota.textContent = `Todos los puntos salen de un sorteo bien hecho. ${fuera ? `${fuera === 1 ? "Una variable cae" : `${fuera} variables caen`} fuera de la franja y ${fuera === 1 ? "sería" : "serían"} "significativa${fuera > 1 ? "s" : ""}".` : "Ninguna cae fuera de la franja."} La mayor diferencia es de ${num(Math.max(...d.map(Math.abs)))} desviaciones estándar. Con más gente la franja se angosta, y también se achican las diferencias.`;
  };
  c.dibuja(pinta);
};

/** La varianza es una parábola en lo que se descuenta. */
export const ancova: Figura = (c) => {
  let p = 0.4, b = 1;
  const s = svg(c.raiz, "Varianza del efecto según cuánto se descuenta de la medición inicial"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz), v = viajes(c);
  const m1 = mando(g, { rotulo: "Correlación entre inicio y final", letra: "ρ", min: 0, max: 0.95, paso: 0.05, valor: p, formato: (x) => fijo(x), alMover: (x) => { p = x; v.corta(); pinta(); } });
  const m2 = mando(g, { rotulo: "Parte del inicio que se descuenta", letra: "b", min: 0, max: 1, paso: 0.05, valor: b, formato: (x) => fijo(x), alMover: (x) => { b = x; v.corta(); pinta(); } });
  const pinta = () => {
    const W = s.ancho(), H = 280, x0 = 40, X = (x: number) => x0 + x * (W - x0 - 26), Y = (y: number) => H - 34 - (y / 2.05) * (H - 50), f = (x: number) => 1 - 2 * x * p + x * x, pts = [...Array(41)].map((_, i): P2 => [X(i / 40), Y(f(i / 40))]);
    const N = conNotas(W, H, lin([x0, Y(1)], [W - 10, Y(1)], C.tinta, 1.4, 'stroke-dasharray="3 6"') + lin([x0, H - 34], [W - 10, H - 34]) + [0, 1, 2].map((y) => txt(x0 - 8, Y(y) + 5, y, { a: "end" })).join("") + txt(X(0), H - 12, "finales", { a: "start" }) + txt(X(1) + 16, H - 12, "cambios", { a: "end" }) + quebrada(pts, C.estimacion, 5) + circ(X(p), Y(f(p)), 8, C.poblacion, filete) + circ(X(b), Y(f(b)), 9, C.muestra), { arriba: [{ q: [X(b), Y(f(b)) - 8], t: "lo que elegiste" }], abajo: [Math.abs(b - p) > 0.12 && { q: [X(p), Y(f(p)) + 8], t: "el punto más bajo" }], ry: "varianza, si comparar finales vale 1" });
    s.pon(N.W, N.H, N.s);
    cuenta(c.raiz, `= 1 − 2 × ${dato(m2, fijo(b))} × ${dato(m1, fijo(p))} + ${dato(m2, fijo(b))}<sup>2</sup> = <b>${fijo(f(b), 4)}</b>`);
    nota.textContent = `Descontando ${fijo(b)} del valor inicial, la varianza es ${fijo(f(b))} veces la de comparar los finales. ${Math.abs(b - p) < 0.026 ? "Es lo mínimo que se puede lograr." : `Con ${fijo(p)}, igual a la correlación, bajaría a ${fijo(1 - p * p)}.`}${f(b) > 1.001 ? " Así se pierde precisión." : ""}`;
  };
  casos([m1, m2], [["Gasto semanal, cambios", [0.2, 1]], ["Notas escolares, cambios", [0.8, 1]], ["Notas, el mejor descuento", [0.8, 0.8]]]);
  c.dibuja(pinta);
};

/** Mil doscientas personas entre un control y k versiones. */
export const variasVersiones: Figura = (c) => {
  let k = 4, como = "raiz";
  elige(c.raiz, [["igual", "Grupos iguales"], ["raiz", "Control más grande"]], como, (v) => { como = v; pinta(); }, "Reparto");
  const s = svg(c.raiz, "Personas en el control y en cada versión"), nota = dice(c.raiz);
  const m = mando(c.raiz, { rotulo: "Versiones del programa", letra: "k", min: 1, max: 8, paso: 1, valor: k, alMover: (v) => { k = v; pinta(); } });
  const pinta = () => {
    const n = 1200, q = como === "raiz" ? Math.sqrt(k) : 1, n1 = n / (k + q), n0 = q * n1, igual = 1200 / (k + 1), W = s.ancho(), H = 230, w = W / (k + 1), Y = (v: number) => H - 30 - (v / 600) * (H - 60);
    const ee = (a: number, b: number) => 20 * Math.sqrt(1 / a + 1 / b), corto = w < 74;
    const N = conNotas(W, H, [n0, ...Array(k).fill(n1)].map((v, i) => rec(i * w + w * 0.12, Y(v), w * 0.76, H - 30 - Y(v), i ? C.muestra : C.poblacion, filete) + txt(i * w + w / 2, Y(v) - 8, Math.round(v), { a: "middle", t: corto ? 14 : 18, lectura: true }) + txt(i * w + w / 2, H - 9, i ? (corto ? "ABCDEFGH"[i - 1] : `Versión ${"ABCDEFGH"[i - 1]}`) : corto ? "Nada" : "Control", { a: "middle", t: 14 })).join("") + lin([0, H - 30], [W, H - 30]), { arriba: [{ q: [w / 2, Y(n0) - 28], t: "entra en todas las comparaciones" }] });
    s.pon(N.W, N.H, N.s);
    nota.textContent = `Cada versión se compara con el control con un error estándar de ${fijo(ee(n0, n1))} puntos, y con otra versión, de ${k > 1 ? fijo(ee(n1, n1)) : "ninguno, porque hay una sola"}. ${k === 1 ? "Con una versión, lo mejor es mitad y mitad." : como === "raiz" ? `Con grupos iguales, contra el control sería ${fijo(ee(igual, igual))}.` : "Un control más grande mejora la comparación con nada y empeora la que hay entre versiones."}`;
  };
  c.dibuja(pinta);
  casos([m], [["Una versión", [1]], ["Dos versiones", [2]], ["Cinco versiones", [5]]]);
};

/** Dos efectos con su intervalo, y el de la diferencia. */
export const efectosGrupo: Figura = (c) => {
  let a = 6, b = 3, e = 2.5;
  const s = svg(c.raiz, "Efecto en dos grupos y diferencia entre ellos, con sus intervalos"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Efecto en mujeres", min: -2, max: 10, paso: 0.5, valor: a, formato: (v) => num(v), alMover: (v) => { a = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Efecto en hombres", min: -2, max: 10, paso: 0.5, valor: b, formato: (v) => num(v), alMover: (v) => { b = v; pinta(); } });
  const m3 = mando(g, { rotulo: "Error estándar de cada uno", min: 0.5, max: 3.5, paso: 0.5, valor: e, formato: (v) => num(v), alMover: (v) => { e = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), A = 62, H = 3 * A + 26, X = (v: number) => 10 + ((Math.max(-14, Math.min(22, v)) + 14) / 36) * (W - 20), d = a - b, ed = e * Math.SQRT2, F: [string, number, number][] = [["Mujeres", a, e], ["Hombres", b, e], ["Diferencia", d, ed]], sig = F.map(([, v, x]) => Math.abs(v) > 1.96 * x);
    const N = conNotas(W, H, lin([X(0), 0], [X(0), H - 24], C.tinta, 2) + F.map(([t, v, x], i) => { const y = i * A + 42; return txt(0, y - 22, `${t}: ${num(v)}`, { w: 600 }) + lin([X(v - 1.96 * x), y], [X(v + 1.96 * x), y], i === 2 ? C.estimacion : C.muestra, 7) + circ(X(v), y, 8, i === 2 ? C.estimacion : C.muestra, 'stroke="#fff" stroke-width="2"'); }).join("") + [-10, 0, 10, 20].map((v) => txt(X(v), H - 4, num(v), { a: "middle" })).join(""), { abajo: [{ q: [X(d + 1.96 * ed * 0.8), 2 * A + 48], t: "el intervalo que decide" }] });
    s.pon(N.W, N.H, N.s);
    nota.textContent = `En mujeres el efecto ${sig[0] ? "es" : "no es"} estadísticamente significativo y en hombres ${sig[1] ? "sí lo es" : "no lo es"}. La diferencia es de ${num(d)} puntos, con z de ${fijo(d / ed)}: ${sig[2] ? "los efectos son distintos." : "no se puede decir que sean distintos."}`.replace("y en hombres sí lo es", sig[0] ? "y en hombres también" : "y en hombres sí lo es").replace("y en hombres no lo es", sig[0] ? "y en hombres no" : "y en hombres tampoco");
  };
  casos([m1, m2, m3], [["Uno sí y otro no", [6, 3, 2.5]], ["Efectos distintos", [9, 0, 2.5]], ["Más gente", [6, 3, 1]]]);
  c.dibuja(pinta);
};

/** Diez respuestas de un lado y ocho del otro: qué dos se quitan. */
export const cotasLee: Figura = (c) => {
  const A = [4, 5, 6, 6, 7, 7, 8, 9, 10, 12], B = [5, 5, 6, 6, 6, 7, 7, 8];
  let q = "nada";
  elige(c.raiz, [["nada", "Sin recorte"], ["alto", "Sin los más altos"], ["bajo", "Sin los más bajos"]], q, (v) => { q = v; pinta(); }, "Recorte");
  const s = svg(c.raiz, "Horas de trabajo de quienes respondieron, por grupo"), nota = dice(c.raiz);
  const pinta = () => {
    const W = s.ancho(), H = 262, X = (v: number) => 16 + ((v - 3) / 10) * (W - 32), u = Math.min(11, (W - 32) / 24), cae = (i: number) => (q === "alto" ? i > 7 : q === "bajo" ? i < 2 : false), usa = A.filter((_, i) => !cae(i)), ma = media(usa), mb = media(B);
    const fila = (v: number[], y: number, f: (i: number) => string) => { const n: Record<number, number> = {}; return v.map((x, i) => { n[x] = (n[x] ?? 0) + 1; return circ(X(x), y - (n[x] - 0.5) * 2.15 * u, u, f(i), filete) + (v === A && cae(i) ? lin([X(x) - u, y - 0.4 * u - u * 1.7], [X(x) + u, y - u * 0.1], C.tinta, 2.4) : ""); }).join(""); };
    const N = conNotas(W, H, txt(q === "bajo" ? W : 0, 18, "Con programa: 10 de 12", { w: 600, a: q === "bajo" ? "end" : "start" }) + fila(A, 104, (i) => (cae(i) ? "none" : C.muestra)) + lin([0, 104], [W, 104]) + lin([X(ma), 70], [X(ma), 122], C.estimacion, 5) + txt(0, 142, "Sin programa: 8 de 12", { w: 600 }) + fila(B, 234, () => C.poblacion) + lin([0, 234], [W, 234]) + lin([X(mb), 200], [X(mb), 252], C.estimacion, 5) + [4, 6, 8, 10, 12].map((v) => txt(X(v), 257, v, { a: "middle", t: 14, halo: C.escena })).join(""), { arriba: [{ q: [X(q === "alto" ? 11 : q === "bajo" ? 4.5 : 9.5), 76], t: q === "nada" ? "aquí hay dos de más" : "los dos que se quitan" }] });
    s.pon(N.W, N.H, N.s);
    nota.textContent = q === "nada" ? `Los promedios son ${fijo(ma)} y ${fijo(mb)}, y la diferencia, ${fijo(ma - mb)}. Con programa respondieron dos personas más, y no se sabe cuáles se habrían ido.` : `Si las dos de más son las ${q === "alto" ? "que más trabajan" : "que menos trabajan"}, el promedio queda en ${fijo(ma)} y el efecto en ${fijo(ma - mb)}. Es la cota ${q === "alto" ? "inferior" : "superior"}.`;
  };
  c.dibuja(pinta);
};

/** Cada cuadro es un análisis razonable de un programa sin efecto. */
export const planAnalisis: Figura = (c) => {
  const v = [3, 2, 2]; let sem = 1;
  const s = svg(c.raiz, "Análisis posibles de un programa sin efecto"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const ms = ["Definiciones del resultado", "Plazos de medición", "Grupos de personas"].map((t, i) => mando(g, { rotulo: t, min: 1, max: i ? 4 : 5, paso: 1, valor: v[i], alMover: (x) => { v[i] = x; pinta(); } }));
  boton(c.raiz, "Otro estudio", () => { sem++; pinta(); });
  const pinta = () => {
    const k = v[0] * v[1] * v[2], r = azar(sem * 131), x = [...Array(80)].map(() => r() < 0.05).slice(0, k), W = s.ancho(), col = v[1] * v[2], u = Math.min(44, (W - 8) / col), alto = Math.min(44, Math.max(u, 24)), H = Math.max(70, v[0] * alto + 6), si = x.filter(Boolean).length, p = 1 - 0.95 ** k;
    const primera = x.indexOf(true), N = conNotas(W, H, x.map((b, i) => rec((i % col) * u + 3, Math.floor(i / col) * alto + 3, u - 5, alto - 5, b ? C.muestra : C.poblacion, filete)).join(""), { abajo: [primera >= 0 && { q: [((primera % col) + 0.5) * u, Math.floor(primera / col) * alto + alto + 2], t: "una alarma falsa" }] });
    s.pon(N.W, N.H, N.s);
    nota.textContent = `Hay ${k} ${k === 1 ? "análisis posible" : "análisis posibles"}. En este estudio ${si === 0 ? "ninguno sale significativo" : si === 1 ? "uno sale significativo, en negro," : `${si} salen significativos, en negro,`}${si ? " aunque el programa no sirve" : ""}. Si fueran independientes, al menos uno saldría así en ${num(100 * p, 0)} de cada 100 estudios.`;
  };
  casos(ms, [["Con plan", [1, 1, 1]], ["Doce análisis", [3, 2, 2]], ["Todo lo posible", [5, 4, 4]]]);
  c.dibuja(pinta);
};

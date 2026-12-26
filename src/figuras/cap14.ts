import { azar, fijo, media, normal, num, S2, suma, Sxy, type Azar } from "../comun/numeros";
import { apunta, boton, C, circ, dice, el, elige, entre, fila, filete, flecha, lin, mando, montana, quebrada, real, rec, recuerda, svg, txt, viajes, type Figura } from "./kit";

const FINO = 'stroke="rgba(22,25,31,.6)" stroke-width="1"', CORTADA = 'stroke-dasharray="8 7"';

/** Cinco métodos: a quién compara cada uno y qué hay que creer. */
export const metodos: Figura = (c) => {
  const T = [
    ["sorteo", "Sorteo", "Compara a todos los que ganaron con todos los que perdieron. El sorteo hace que el sesgo sea cero en promedio. Supone que el sorteo se respetó."],
    ["did", "Doble resta", "Compara cambios. Resta el sesgo que ya había antes. Supone que los dos grupos habrían cambiado igual."],
    ["rd", "Discontinuidad", "Compara a los que quedaron muy cerca del corte. Ahí el sesgo es cero. Supone que nadie manipuló su puntaje."],
    ["iv", "Instrumento", "Compara a quienes recibieron el instrumento con quienes no, y divide. Supone que el instrumento influye en el resultado solo a través de la participación."],
    ["pond", "Emparejar", "Compara dentro de cada grupo de parecidos. Supone que se midió todo lo que decidió quién participó. Es el supuesto más exigente."],
  ] as const;
  let q: string = "sorteo";
  elige(c.raiz, T.map((t) => [t[0] as string, t[1]] as const), q, (v) => { q = v; pinta(); }, "Método");
  const s = svg(c.raiz, "Esquema de la comparación de cada método"), nota = dice(c.raiz);
  const pinta = () => {
    const W = s.ancho(), corta = W < 560, H = 274, r = azar(8), abajo = (x: number, a: [number, number], l: string, o: "start" | "middle" | "end" = "middle") => apunta([x, 260], a, [l], { a: o, debajo: true }); let g = "";
    if (q === "sorteo") { const col = Math.floor(W / 28), t = [...Array(col * 6)].map(() => r() < 0.5); g = t.map((b, i) => circ(14 + (i % col) * 28, 34 + Math.floor(i / col) * 32, 9, b ? C.muestra : C.poblacion, b ? "" : filete)).join(""); }
    if (q === "did") g = lin([W * 0.6, 14], [W * 0.6, 206], C.tinta, 2, 'stroke-dasharray="3 6"') + quebrada([[14, 90], [W * 0.6, 66], [W - 14, 46]], C.tinta, 3) + quebrada([[14, 176], [W * 0.6, 152], [W - 14, 80]], C.muestra, 5) + lin([W * 0.6, 152], [W - 14, 132], C.estimacion, 3, CORTADA) + real([W - 14, 80], [W - 14, 132], 5) + txt(W * 0.6 + 8, 206, "programa");
    if (q === "rd") { for (let i = 0; i < 130; i++) { const x = r(), y = 170 - x * 70 - (x > 0.5 ? 46 : 0) + normal(r) * 11, cer = Math.abs(x - 0.5) < 0.13; g += circ(10 + x * (W - 20), y, cer ? 6 : 3.5, x > 0.5 ? C.muestra : C.poblacion, `${cer ? filete : FINO} opacity="${cer ? 1 : 0.35}"`); } g = rec(10 + 0.37 * (W - 20), 6, 0.26 * (W - 20), 204, "rgba(255,255,255,.4)") + g + lin([W / 2, 6], [W / 2, 210], C.tinta, 3) + txt(10, 224, "puntaje"); }
    if (q === "iv") { const X = [W * 0.13, W * 0.48, W * 0.83], n = (x: number, y: number, t: string, f: string, k: string) => circ(x, y, 34, f, filete) + txt(x, y + 5, t, { a: "middle", w: 600, color: k, t: 14 }); g = flecha([X[0] + 38, 150], [X[1] - 40, 150], C.estimacion, 7) + flecha([X[1] + 38, 150], [X[2] - 40, 150], C.tinta, 7) + flecha([W * 0.62, 66], [X[1] + 22, 118], C.tinta, 3) + flecha([W * 0.7, 66], [X[2] - 12, 114], C.tinta, 3) + n(X[0], 150, "vale", C.estimacion, "#fff") + n(X[1], 150, "ir", C.muestra, "#fff") + n(X[2], 150, "ingreso", "#fff", C.tinta) + txt(W * 0.66, 48, "lo que no se midió", { a: "middle" }); }
    if (q === "pond") [0, 1, 2].forEach((k) => { const a = k * (W / 3), w = W / 3 - 10, si = [3, 6, 9][k], cols = 4; g += rec(a, 12, w, 196, "rgba(255,255,255,.4)"); for (let i = 0; i < 12; i++) g += circ(a + ((i % cols) + 0.5) * (w / cols), 46 + Math.floor(i / cols) * 62, Math.min(10, w / 9), i < si ? C.muestra : C.poblacion, i < si ? "" : filete); });
    if (q === "sorteo") g += abajo(W * 0.3, [14 + 28 * 3, 206], "el color lo decidió el azar");
    if (q === "did") g += apunta([W * 0.24, 236], [W * 0.3, 172], corta ? ["iban a la par"] : ["antes iban a la par"], { debajo: true }) + apunta([W - 4, 186], [W - 18, 134], ["el efecto"], { a: "end", debajo: true });
    if (q === "rd") g += abajo(W * 0.62, [W * 0.55, 214], corta ? "solo estos se comparan" : "solo se comparan los de esta franja");
    if (q === "iv") g += abajo(W * 0.3, [W * 0.3, 164], "el instrumento") + abajo(W * 0.68, [W * 0.655, 164], "lo que buscas");
    if (q === "pond") g += abajo(W / 2, [W / 2, 212], "se compara dentro de cada caja");
    s.pon(W, H, g); nota.textContent = T.find((t) => t[0] === q)![2];
  };
  c.dibuja(pinta);
};

type Punto = [number, number];
const borde = (p: Punto[], x0: number) => { const x = p.map((q) => q[0]), y = p.map((q) => q[1]), b = Sxy(x, y) / S2(x), a = media(y) + b * (x0 - media(x)), e = y.map((v, i) => v - (a + b * (x[i] - x0))), v = suma(e.map((q) => q * q)) / (e.length - 2); return { a, b, v: v * (1 / x.length + (x0 - media(x)) ** 2 / (S2(x) * (x.length - 1))) }; };

/** Escalón en el corte, con ventana y puntajes acomodados. */
export const rd: Figura = (c) => {
  let h = 6, aco = "no", como = "rectas";
  const r = azar(6), base = [...Array(700)].map(() => ({ x: Math.max(6, Math.min(20, 13.4 + normal(r) * 3)), e: normal(r) * 130 }));
  elige(c.raiz, [["rectas", "Dos rectas"], ["prom", "Dos promedios"]], como, (v) => { como = v; pinta(); });
  const s = svg(c.raiz, "Ingreso futuro según la nota, con el corte en 14"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  mando(g, { rotulo: "Ventana, en puntos", min: 0.5, max: 6, paso: 0.5, valor: h, formato: (v) => num(v, 1), alMover: (v) => { h = v; pinta(); } });
  elige(c.raiz, [["no", "Sin manipulación"], ["si", "Con manipulación"]], aco, (v) => { aco = v; pinta(); });
  const pinta = () => {
    const D = base.map(({ x, e }) => { const sube = aco === "si" && x > 13 && x < 14 && e > -20, z = sube ? 14 + (x - 13) * 0.35 : x; return [z, 1000 + 42 * (x - 14) - 3.2 * (x - 14) ** 2 + (z >= 14 ? 200 : 0) + e] as Punto; });
    const V = D.filter((p) => Math.abs(p[0] - 14) <= h), A = V.filter((p) => p[0] >= 14), B = V.filter((p) => p[0] < 14), W = s.ancho(), corta = W < 560, H = 364, X = (v: number) => 8 + ((v - 6) / 14) * (W - 16), Y = (v: number) => 260 - ((v - 350) / 1300) * 220;
    const bA = borde(A, 14), bB = borde(B, 14), mA = media(A.map((p) => p[1])), mB = media(B.map((p) => p[1])), pr = como === "prom", ef = pr ? mA - mB : bA.a - bB.a, ee = Math.sqrt(pr ? S2(A.map((p) => p[1])) / A.length + S2(B.map((p) => p[1])) / B.length : bA.v + bB.v);
    const cu = [...Array(28)].map((_, i) => D.filter((p) => p[0] >= 6 + i / 2 && p[0] < 6.5 + i / 2).length), mx = Math.max(...cu);
    const L = (a: number, b: number, de: number, a2: number) => lin([X(de), Y(a + b * (de - 14))], [X(a2), Y(a + b * (a2 - 14))], C.estimacion, 5), yA = pr ? mA : bA.a, yB = pr ? mB : bB.a;
    s.pon(W, H, rec(X(14 - h), 38, X(14 + h) - X(14 - h), 224, "rgba(255,255,255,.4)") + D.map((p) => circ(X(p[0]), Y(p[1]), 3, p[0] >= 14 ? C.muestra : C.poblacion, `${FINO} opacity="${Math.abs(p[0] - 14) <= h ? 1 : 0.35}"`)).join("") + lin([X(14), 38], [X(14), H - 24], C.tinta, 2) + L(yB, pr ? 0 : bB.b, 14 - h, 14) + L(yA, pr ? 0 : bA.b, 14, Math.min(20, 14 + h)) + real([X(14), Y(yB)], [X(14), Y(yA)], 5) + cu.map((n, i) => rec(X(6 + i / 2) + 1, H - 24 - (n / mx) * 62, (W - 16) / 28 - 2, (n / mx) * 62, i >= 16 ? C.muestra : C.poblacion)).join("") + [6, 10, 14, 18].map((v) => txt(X(v), H - 6, v, { a: v === 6 ? "start" : "middle" })).join("")
      + apunta([X(11.4), 20], [X(14) - 7, (Y(yA) + Y(yB)) / 2], corta ? ["el salto"] : ["el salto es el efecto"], { curva: -0.1 }) + apunta([aco === "si" ? X(10.5) : 4, H - 84], aco === "si" ? [X(14) - 4, H - 78] : [X(9.6), H - 24 - (cu[7] / mx) * 62 - 6], aco === "si" ? ["sospechoso"] : corta ? ["cuántos hay"] : ["cuántos hay en cada nota"], { a: "start", curva: 0.2 }));
    nota.textContent = `Efecto real: 200. Con ventana de ${num(h, 1)} y ${V.length} casos, el salto es ${fijo(ef, 0)}, con error de ${fijo(ee, 0)}. ${aco === "si" ? "En las barras de abajo faltan casos antes de 14 y sobran justo después. El salto ya no es confiable." : pr ? "Los promedios incluyen el aumento del ingreso con la nota." : h <= 1 ? "Muy cerca del corte quedan pocos casos y el error crece." : "Abajo, cuántos casos hay por cada medio punto: no hay acumulación."}`;
  };
  c.dibuja(pinta);
};

/** Dos saltos y su cociente. */
export const filtraciones: Figura = (c) => {
  let a = 15, b = 65, y = 40;
  const s = svg(c.raiz, "Participación e ingreso a cada lado del corte"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  mando(g, { rotulo: "Participan bajo el corte", min: 0, max: 50, paso: 5, valor: a, formato: (v) => `${v} %`, alMover: (v) => { a = v; pinta(); } });
  mando(g, { rotulo: "Participan sobre el corte", min: 55, max: 100, paso: 5, valor: b, formato: (v) => `${v} %`, alMover: (v) => { b = v; pinta(); } });
  mando(g, { rotulo: "Salto en el ingreso", min: 0, max: 80, paso: 5, valor: y, formato: (v) => `${v} soles`, alMover: (v) => { y = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), H = 220, w = (W - 30) / 2, p = (x0: number, t: string, u: number, v: number, m: number, ri: number, r2: string, r1: string, de: string[]) => { const Y = (q: number) => 186 - (q / m) * 140, k = x0 + w / 2; return txt(x0, 16, t, { w: 600 }) + lin([x0, 186], [x0 + w, 186]) + lin([k, 30], [k, 186], C.tinta, 2, 'stroke-dasharray="3 6"') + lin([x0, Y(u) + ri], [k, Y(u)], C.tinta, 5) + lin([k, Y(v)], [x0 + w, Y(v) - ri], C.tinta, 5) + (v > u ? real([k, Y(u)], [k, Y(v)], 5) : "") + txt(x0, 206, r1, { t: 14 }) + txt(x0 + w, 206, r2, { a: "end", t: 14 }) + (v - u < m * 0.12 ? "" : apunta([k + 12, 150], [k + 6, (Y(u) + Y(v)) / 2 - 4], de, { a: "start", debajo: true, curva: -0.3 })); };
    s.pon(W, H, p(0, "Participa", a, b, 100, 4, `${b} %`, `${a} %`, ["va abajo"]) + p(w + 30, "Ingreso", 40, 40 + y, 130, 12, `+${y}`, "0", ["va arriba"]));
    nota.textContent = `El corte mueve la participación en ${b - a} puntos y el ingreso en ${y} soles. Participar vale ${y} / ${fijo((b - a) / 100, 2)} = ${fijo((100 * y) / (b - a), 0)} soles, para quienes participaron por superar el corte.`;
  };
  c.dibuja(pinta);
};

/** Instrumento con una segunda vía. */
export const iv: Figura = (c) => {
  let pi = 0.4, ga = 0;
  const s = svg(c.raiz, "El vale, la participación y el ingreso, con una posible segunda vía"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  mando(g, { rotulo: "Aumento de la participación por el vale", min: 0.05, max: 1, paso: 0.05, valor: pi, formato: (v) => fijo(v, 2), alMover: (v) => { pi = v; pinta(); } });
  mando(g, { rotulo: "Efecto por otra vía, en soles", min: 0, max: 40, paso: 5, valor: ga, alMover: (v) => { ga = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), H = 300, X = [44, W / 2, W - 50], y = 70, n = (x: number, t: string, f: string, k: string) => circ(x, y, 36, f, filete) + txt(x, y + 5, t, { a: "middle", w: 600, color: k, t: 14 }), est = 150 + ga / pi, B = (v: number) => Math.min(W, (v / 450) * W), cx = W / 2;
    s.pon(W, H, flecha([X[0] + 40, y], [X[1] - 42, y], C.estimacion, 2 + pi * 12) + flecha([X[1] + 40, y], [X[2] - 42, y], C.tinta, 8) + (ga ? `<path d="M${X[0]},${y + 38} Q${cx},${y + 116} ${X[2] - 8},${y + 48}" fill="none" stroke="${C.real}" stroke-width="${2 + ga / 6}"/>` + flecha([X[2] - 22, y + 56], [X[2] - 4, y + 40], C.real, 2 + ga / 6) : "") + n(X[0], "vale", C.estimacion, "#fff") + n(X[1], "ir", C.muestra, "#fff") + n(X[2], "ingreso", "#fff", C.tinta) + txt(0, 192, "efecto real, 150", { w: 600 }) + rec(0, 200, B(150), 16, C.real, 'stroke="#fff" stroke-width="2"') + txt(0, 244, `el cociente, ${fijo(est, 0)}`, { w: 600 }) + rec(0, 252, B(est), 16, C.estimacion) + apunta([(X[0] + X[1]) / 2, 18], [(X[0] + X[1]) / 2, y - 12], ["anima a ir"], { curva: 0 }) + apunta([(X[1] + X[2]) / 2, 18], [(X[1] + X[2]) / 2, y - 14], ["el efecto"], { curva: 0 }) + (ga ? apunta([W, 186], [cx + W * 0.2, 143], ["la otra vía"], { a: "end", debajo: true, curva: 0.15 }) : ""));
    nota.textContent = `El vale sube el ingreso en ${num(150 * pi + ga, 1)} soles y la participación en ${fijo(pi, 2)}. ${ga ? `La segunda vía suma ${ga} soles, y el cociente se equivoca en ${fijo(ga / pi, 0)}. Mientras más débil es el instrumento, mayor es ese error.` : "Sin otra vía, el cociente da el efecto real con cualquier aumento de la participación."}`;
  };
  c.dibuja(pinta);
};

/** Distribución del cociente según la fuerza del instrumento. */
export const debil: Figura = (c) => {
  let f = 10;
  const FF = [2, 5, 10, 25, 50, 100, 250], s = svg(c.raiz, "Distribución de 4000 estimaciones con el instrumento"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz), r = azar(77), Z = [...Array(4000)].map(() => { const a = normal(r), b = normal(r); return [a, 0.8 * a + 0.6 * b]; });
  mando(g, { rotulo: "F de la primera etapa", min: 0, max: FF.length - 1, paso: 1, valor: 2, formato: (v) => String(FF[v]), alMover: (v) => { f = FF[v]; pinta(); } });
  const pinta = () => {
    // Efecto real 1; el error de la forma reducida y el de la primera etapa van juntos (0.8), que es el sesgo de la regresión común.
    const mu = Math.sqrt(f), V = Z.map(([a, b]) => 1 + b / (mu + a)), W = s.ancho(), H = 252, lo = -1, hi = 3, X = (v: number) => ((v - lo) / (hi - lo)) * W, den = V.filter((v) => v > lo && v < hi), o = [...V].sort((a, b) => a - b), fuera = 1 - den.length / V.length, falla = Z.filter(([a, b]) => { const p = mu + a, t = b / p, se = Math.sqrt(1 - 1.6 * t + t * t) / Math.abs(p); return Math.abs(t) > 1.96 * se; }).length / Z.length;
    s.pon(W, H, montana(den, { w: W, h: H - 6, lo, hi, casillas: Math.round(W / 8), minimo: 230 }) + lin([0, H - 34], [W, H - 34]) + real([X(1), 14], [X(1), H - 34], 3) + [-1, 0, 1, 2, 3].map((v) => txt(X(v), H - 10, String(v).replace("-", "−"), { a: v === -1 ? "start" : v === 3 ? "end" : "middle" })).join("")
      + apunta([X(0.1), 24], [X(1) - 6, 40], ["el efecto real"], { curva: 0.1 }) + apunta([X(-0.95), H - 100], [X(-0.45), H - 40 - (o[1] < 0 ? 6 : 0)], f < 50 ? ["algunas salen", "lejísimos"] : ["ya casi ninguna", "sale lejos"], { a: "start" }));
    nota.textContent = `Efecto real: 1. Con F esperado cerca de ${f + 1}, la mitad de las estimaciones cae entre ${fijo(o[1000], 2)} y ${fijo(o[3000], 2)}. ${fuera > 0.005 ? `El ${Math.round(fuera * 100)} % se sale del dibujo. ` : ""}El intervalo de 1.96 falla el ${fijo(falla * 100, 0)} % de las veces, y debería fallar el 5 %.`;
  };
  c.dibuja(pinta);
};

/** Ponderar por la probabilidad de participar. */
export const emparejar: Figura = (c) => {
  let w = "no", u = 0, z = 0;
  const viaje = viajes(c);
  const E = [0.1, 0.3, 0.5, 0.7, 0.9], n = 30, r: Azar = azar(19), P = E.flatMap((e, k) => [...Array(n)].map((_, i) => ({ k, d: i < Math.round(e * n) ? 1 : 0, y: 20 - 2.6 * k + normal(r) * 1.1, e: Math.round(e * n) / n, x: r() })));
  // Se quita el ruido promedio de cada casillero para que sin sesgo oculto el resultado sea exactamente 3.
  for (let k = 0; k < 5; k++) for (const d of [0, 1]) { const g = P.filter((p) => p.k === k && p.d === d), m = media(g.map((p) => p.y)) - (20 - 2.6 * k); g.forEach((p) => (p.y -= m)); }
  elige(c.raiz, [["no", "Sin ponderar"], ["si", "Ponderar"]], w, (v) => { w = v; const de = z; viaje.va((t) => { z = entre(de, v === "si" ? 1 : 0, t); pinta(); }); });
  const s = svg(c.raiz, "Ingreso de participantes y no participantes en cinco grupos de edad"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  mando(g, { rotulo: "Algo que no mediste, a favor de quienes participan", min: 0, max: 5, paso: 0.5, valor: 0, formato: (v) => num(v, 1), alMover: (v) => { u = v; pinta(); } });
  const pinta = () => {
    const Q = P.map((p) => ({ ...p, y: p.y + p.d * (3 + u), q: p.d ? 1 / p.e : 1 / (1 - p.e) })).map((p) => ({ ...p, w: entre(1, p.q, z), f: w === "si" ? p.q : 1 })), W = s.ancho(), corta = W < 560, H = 340, Y = (v: number) => H - 30 - ((v - 6) / 24) * (H - 70), a = W / 5, prom = (d: number, k: "w" | "f") => { const l = Q.filter((p) => p.d === d); return suma(l.map((p) => p[k] * p.y)) / suma(l.map((p) => p[k])); }, m = [prom(0, "w"), prom(1, "w")];
    s.pon(W, H, [1, 2, 3, 4].map((k) => lin([k * a, 36], [k * a, H - 26], "rgba(22,25,31,.25)", 1)).join("") + Q.map((p) => circ(p.k * a + 10 + p.x * (a - 20), Y(p.y), entre(4, 2.6 * Math.sqrt(p.q), z), p.d ? C.muestra : C.poblacion, FINO)).join("") + lin([0, Y(m[0])], [W, Y(m[0])], "#fff", 8) + lin([0, Y(m[0])], [W, Y(m[0])], C.tinta, 3, CORTADA) + lin([0, Y(m[1])], [W, Y(m[1])], "#fff", 8) + lin([0, Y(m[1])], [W, Y(m[1])], C.muestra, 5) + E.map((e, k) => txt((k + 0.5) * a, H - 8, `${e * 100} %`, { a: "middle" })).join("")
      + apunta([2, 18], [a * 0.5, Y(26.5)], corta ? ["gente parecida"] : ["en cada columna, gente parecida"], { a: "start" }) + apunta([W - 2, 18], [a * 4.5, Y(18)], corta ? ["casi todos van"] : ["aquí casi todos participan"], { a: "end" }));
    nota.textContent = `Abajo, qué parte participa en cada grupo. Línea llena, promedio de participantes; cortada, de los demás. Diferencia: ${fijo(prom(1, "f") - prom(0, "f"), 1)}, y el efecto real es 3. ${w === "no" ? "Participan más los grupos de menor ingreso, y el programa parece peor de lo que es." : u ? "Los grupos coinciden en todo lo medido, y el resultado igual tiene sesgo." : "Con pesos, los dos grupos se parecen y sale el efecto real."}`;
  };
  c.dibuja(pinta);
};

/** Un mapa con patrón espacial y una frontera sin efecto. */
export const mita: Figura = (c) => {
  let suav = 3, sem = 1;
  const F = 14, K = 20, s = svg(c.raiz, "Mapa de 280 pueblos con una frontera vertical en el medio"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  // Se repite 150 veces por cada posición del mando: va con listas de números fijas y sin copias.
  const M = F * K, vecinos = Array.from({ length: M }, (_, i) => [i, i - K, i + K, i % K ? i - 1 : -1, i % K < K - 1 ? i + 1 : -1].filter((q) => q >= 0 && q < M));
  const mapa = (r: Azar) => {
    let z = new Float64Array(M), w = new Float64Array(M), m = 0, d = 0;
    for (let i = 0; i < M; i++) z[i] = normal(r);
    for (let v = 0; v < suav; v++) { for (let i = 0; i < M; i++) { const l = vecinos[i]; let a = 0; for (let q = 0; q < l.length; q++) a += z[l[q]]; w[i] = a / l.length; } [z, w] = [w, z]; }
    for (const v of z) m += v / M;
    for (const v of z) d += (v - m) ** 2 / (M - 1);
    return z.map((v) => (v - m) / Math.sqrt(d));
  };
  const t = (z: Float64Array) => {
    const m = [0, 0], d = [0, 0], n = M / 2, lado = (i: number) => (i % K < K / 2 ? 0 : 1);
    for (let i = 0; i < M; i++) m[lado(i)] += z[i] / n;
    for (let i = 0; i < M; i++) d[lado(i)] += (z[i] - m[lado(i)]) ** 2 / (n - 1);
    return (m[0] - m[1]) / Math.sqrt(d[0] / n + d[1] / n);
  };
  let falsa = 0;
  const falsas = recuerda<number>(), cuenta = () => { falsa = falsas(String(suav), () => { const r = azar(500 + suav); return [...Array(150)].filter(() => Math.abs(t(mapa(r))) > 1.96).length / 150; }); };
  mando(g, { rotulo: "Cuánto se parecen los vecinos", min: 0, max: 6, paso: 1, valor: suav, alMover: (v) => { suav = v; cuenta(); pinta(); } });
  boton(fila(c.raiz), "Otro mapa", () => { sem++; pinta(); }, true);
  const T = ["#ffffff", "#cfd1d4", "#94989f", "#565b64", C.muestra];
  const pinta = () => {
    const z = mapa(azar(sem * 13 + 1)), W = s.ancho(), u = W / K, H = u * F + 40, q = t(z);
    s.pon(W, H, [...z].map((v, i) => rec((i % K) * u + 0.5, Math.floor(i / K) * u + 37, u - 1, u - 1, T[Math.max(0, Math.min(4, Math.floor(v / 0.8 + 2.5)))])).join("") + lin([W / 2, 34], [W / 2, H], "#fff", 7) + lin([W / 2, 34], [W / 2, H], C.tinta, 3, 'stroke-dasharray="9 7"') + apunta([W / 2 - 24, 16], [W / 2 - 6, 30], W < 560 ? ["sin efecto"] : ["esta frontera no tuvo efecto"], { a: "end", curva: 0.04 }));
    nota.textContent = `Más oscuro, más consumo. La frontera no tuvo ningún efecto. En este mapa el cociente t es ${fijo(Math.abs(q), 1)}: ${Math.abs(q) > 1.96 ? "parece un efecto claro." : "no llama la atención."} De 150 mapas así, el ${Math.round(falsa * 100)} % "encuentra" un efecto con el error común.`;
  };
  cuenta(); c.dibuja(pinta);
};

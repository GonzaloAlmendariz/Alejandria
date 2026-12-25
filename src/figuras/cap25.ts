import { azar, fijo, media, normal, num, S2, suma, Sxy } from "../comun/numeros";
import { boton, C, casos, circ, dice, el, elige, fila, filete, lin, mando, pol, rec, svg, txt, type Figura } from "./kit";
import { conNotas } from "./notas";
import { plano } from "./plano";

const CORTADA = 'stroke-dasharray="7 6"';
const mediana = (v: number[]) => { const o = [...v].sort((a, b) => a - b), k = o.length / 2; return o.length % 2 ? o[Math.floor(k)] : (o[k - 1] + o[k]) / 2; };
const NUM = ["Ninguno", "Uno", "Dos", "Tres", "Cuatro", "Cinco", "Seis", "Siete", "Ocho"];
/** Los puntos negros llevan un borde claro: así se cuentan aunque se toquen. */
const PUNTO = 'stroke="#fff" stroke-width="1.5"';
/** El cuantil que usa R si no se le pide otro. */
const enParte = (v: number[], p: number) => { const o = [...v].sort((a, b) => a - b), h = (o.length - 1) * p, i = Math.floor(h); return o[i] + (h - i) * ((o[i + 1] ?? o[i]) - o[i]); };
const eje = (X: (v: number) => number, vs: number[], y: number) => vs.map((v) => txt(X(v), y, num(v), { a: "middle", t: 14 })).join("");

/** Los códigos cambian y la media también, aunque nadie se haya mudado. */
export const tiposVariable: Figura = (c) => {
  const REG = ["Costa", "Sierra", "Selva"], n = [50, 30, 20], CODIGOS = [[1, 2, 3], [3, 1, 2], [2, 3, 1], [10, 20, 30]];
  let k = 0;
  const s = svg(c.raiz, "Porcentaje de hogares por región y media de los códigos"), nota = dice(c.raiz), f = fila(c.raiz);
  boton(f, "Otra numeración", () => { k = (k + 1) % CODIGOS.length; pinta(); }, true);
  const pinta = () => {
    const W = s.ancho(), H = 232, m = suma(n.map((x, i) => x * CODIGOS[k][i])) / 100, w = W - 190;
    const N = conNotas(W, H, REG.map((r, i) => { const y = 8 + i * 58; return rec(0, y, 46, 40, C.poblacion, filete) + txt(23, y + 27, CODIGOS[k][i], { a: "middle", t: 19, w: 600 }) + txt(58, y + 26, r, { w: 600 }) + rec(120, y, (n[i] / 50) * w, 40, C.estimacion) + txt(128 + (n[i] / 50) * w, y + 26, `${n[i]} %`, { w: 600 }); }).join("") + txt(0, 212, `Media de los códigos: ${num(m)}`, { t: 19, w: 600, lectura: true }), { arriba: [{ q: [23, 8], t: "el código: una etiqueta" }, { q: [120 + w * 0.6, 8], t: "esto no depende del código" }] });
    s.pon(W, N.H, N.s);
    nota.textContent = `Con los códigos ${CODIGOS[k].join(", ")}, la media de la columna es ${num(m)}. Los porcentajes son los mismos con cualquier numeración, y son los que describen a los hogares.`;
  };
  c.dibuja(pinta);
};

/** Un sueldo se aleja: la balanza de la media lo sigue y la mediana se queda. */
export const centro: Figura = (c) => {
  const fijos = [9, 10, 11, 12, 13, 15];
  let x = 70;
  const s = svg(c.raiz, "Siete sueldos en una recta, con su media y su mediana"), nota = dice(c.raiz);
  const m = mando(c.raiz, { rotulo: "Sueldo más alto, en cientos de soles", min: 15, max: 100, paso: 1, valor: x, alMover: (v) => { x = v; pinta(); } });
  casos([m], [["Parejos", [16]], ["Uno muy alto", [70]]]);
  const pinta = () => {
    const v = [...fijos, x], mu = media(v), W = s.ancho(), H = 206, X = (t: number) => 14 + (t / 104) * (W - 28), base = 120;
    // Dos puntos que se tocarían van uno encima del otro.
    const sitios: [number, number][] = [], puntos = v.map((t) => { let q = 0; while (sitios.some(([x2, q2]) => q2 === q && Math.abs(x2 - X(t)) < 15)) q++; sitios.push([X(t), q]); return circ(X(t), base - 10 - q * 15, 7, C.muestra, PUNTO); }).join("");
    const N = conNotas(W, H, lin([0, base], [W, base], C.tinta, 4) + pol([[X(mu), base + 3], [X(mu) + 20, base + 38], [X(mu) - 20, base + 38]], C.estimacion) + lin([X(12), base - 98], [X(12), base], C.tinta, 2, CORTADA) + puntos + eje(X, [0, 20, 40, 60, 80, 100], H - 6), { arriba: [{ q: [X(12), base - 100], t: "la mediana: tres a cada lado" }, x > 45 && { q: [X(x), base - 24], t: "el sueldo que se aleja" }], abajo: [{ q: [X(mu), base + 42], x: X(mu) + 70, t: "la media: donde la recta queda en equilibrio" }] });
    s.pon(W, N.H, N.s);
    const menos = v.filter((t) => t < mu).length;
    nota.textContent = `La media es ${num(mu, 1)} y la mediana, ${num(mediana(v))}. ${NUM[menos]} de los siete ganan menos que la media.`;
  };
  c.dibuja(pinta);
};

/** Cualquier cuantil de ocho gastos, y la caja que forman tres de ellos. */
export const cuantiles: Figura = (c) => {
  const v = [4, 6, 7, 9, 10, 12, 15, 30];
  let p = 0.5;
  const s = svg(c.raiz, "Ocho gastos ordenados, el cuantil elegido y su diagrama de caja"), nota = dice(c.raiz);
  const m = mando(c.raiz, { rotulo: "Parte de los datos por debajo", min: 0, max: 1, paso: 0.05, valor: p, formato: (x) => `${Math.round(100 * x)} %`, alMover: (x) => { p = x; pinta(); } });
  casos([m], [["Primer cuartil", [0.25]], ["Mediana", [0.5]], ["Tercer cuartil", [0.75]]]);
  const pinta = () => {
    const q = enParte(v, p), [a, me, b] = [0.25, 0.5, 0.75].map((t) => enParte(v, t)), W = s.ancho(), H = 214, X = (t: number) => 12 + (t / 32) * (W - 24), y = 40, z = 112, alto = 44, tope = b + 1.5 * (b - a), bigote = Math.max(...v.filter((t) => t <= tope));
    const caja = lin([X(4), z + alto / 2], [X(a), z + alto / 2]) + lin([X(b), z + alto / 2], [X(bigote), z + alto / 2]) + [4, bigote].map((t) => lin([X(t), z + 10], [X(t), z + alto - 10])).join("") + rec(X(a), z, X(b) - X(a), alto, C.poblacion, filete) + lin([X(me), z], [X(me), z + alto], C.tinta, 5) + circ(X(30), z + alto / 2, 7, C.poblacion, filete);
    const N = conNotas(W, H, rec(0, y - 16, X(q), 32, C.claro) + v.map((t) => circ(X(t), y, 9, t < q ? C.muestra : C.poblacion, filete)).join("") + lin([X(q), y - 24], [X(q), z + alto + 14], C.estimacion, 3) + caja + lin([0, H - 28], [W, H - 28]) + eje(X, [0, 5, 10, 15, 20, 25, 30], H - 8), { arriba: [{ q: [X(q), y - 24], t: `el cuantil: ${num(q)} soles` }], abajo: [{ q: [X((a + b) / 2), z + alto], x: X(9), t: "la caja: la mitad central" }, { q: [X(30), z + alto / 2 + 9], t: "muy lejos: va aparte" }] });
    s.pon(W, N.H, N.s);
    const bajo = v.filter((t) => t < q).length;
    nota.textContent = `El cuantil ${fijo(p, 2)} es ${num(q)} soles. ${bajo === 0 ? "Ningún hogar gasta" : bajo === 1 ? "Un hogar de los ocho gasta" : `${NUM[bajo]} de los ocho hogares gastan`} menos.`;
  };
  c.dibuja(pinta);
};

/** Tres formas, con la media y la mediana de cada una. */
export const formaDatos: Figura = (c) => {
  const r = azar(25), n = 1200, F: Record<string, number[]> = {
    pareja: [...Array(n)].map(() => 30 + 9 * normal(r)),
    derecha: [...Array(n)].map(() => Math.exp(2.9 + 0.46 * normal(r))),
    izquierda: [...Array(n)].map(() => 62 - Math.exp(2.5 + 0.6 * normal(r))),
    dos: [...Array(n)].map((_, i) => (i % 2 ? 14 : 48) + 5 * normal(r)),
  };
  let que = "derecha", ancho = 3;
  elige(c.raiz, [["pareja", "Simétrica"], ["derecha", "Cola a la derecha"], ["izquierda", "Cola a la izquierda"], ["dos", "Dos cimas"]], que, (v) => { que = v; pinta(); }, "Forma");
  const s = svg(c.raiz, "Histograma con la media y la mediana"), nota = dice(c.raiz);
  mando(c.raiz, { rotulo: "Ancho de las barras", min: 1, max: 20, paso: 1, valor: ancho, alMover: (v) => { ancho = v; pinta(); } });
  const pinta = () => {
    const v = F[que], mu = media(v), me = mediana(v), sd = Math.sqrt(S2(v, 0)), g = suma(v.map((x) => (x - mu) ** 3)) / n / sd ** 3, W = s.ancho(), H = 260, pie = H - 28, X = (t: number) => (t / 80) * W, k = Math.ceil(80 / ancho), B = Array<number>(k).fill(0);
    for (const x of v) B[Math.min(k - 1, Math.max(0, Math.floor(x / ancho)))]++;
    const mx = Math.max(...B), cerca = Math.abs(X(mu) - X(me)) < 5;
    const N = conNotas(W, H, B.map((b, i) => rec(X(i * ancho), pie - (b / mx) * (pie - 16), Math.min(X(ancho), W - X(i * ancho)) - 1, (b / mx) * (pie - 16), C.poblacion, `stroke="${C.tinta}" stroke-width="1"`)).join("") + lin([X(me), 4], [X(me), pie], C.tinta, 3, CORTADA) + lin([X(mu), 4], [X(mu), pie], C.estimacion, 4) + lin([0, pie], [W, pie]) + eje(X, [10, 20, 30, 40, 50, 60, 70], H - 8), { arriba: cerca ? [{ q: [X(mu), 4], t: "media y mediana, casi juntas" }] : [{ q: [X(me), 4], t: "la mediana" }, { q: [X(mu), 4], t: "la media" }] });
    s.pon(W, N.H, N.s);
    nota.textContent = `Media ${fijo(mu, 1)}, mediana ${fijo(me, 1)}, asimetría ${fijo(g, 1)}. ${que === "dos" ? (ancho > 14 ? "Con barras tan anchas no se ven bien los dos grupos." : "Son dos grupos, y la media cae donde casi no hay casos.") : que === "pareja" ? "Los dos lados se compensan." : que === "derecha" ? "Los valores altos llevan la media hacia la derecha." : "Los valores bajos llevan la media hacia la izquierda."}`;
  };
  c.dibuja(pinta);
};

/** Un dato se aleja: una regla no lo ve nunca y la otra sí. */
export const atipicos: Figura = (c) => {
  const otros = [18, 20, 21, 22, 23, 24, 25, 26, 27];
  let x = 95;
  const s = svg(c.raiz, "Diez duraciones y lo que dicen dos reglas sobre la más larga"), nota = dice(c.raiz);
  const m = mando(c.raiz, { rotulo: "Duración de la décima entrevista, en minutos", min: 28, max: 200, paso: 1, valor: x, alMover: (v) => { x = v; pinta(); } });
  casos([m], [["Cercana", [30]], ["Lejana", [95]], ["Muy lejana", [200]]]);
  const pinta = () => {
    const v = [...otros, x], z = (x - media(v)) / Math.sqrt(S2(v)), me = mediana(v), M = (0.6745 * (x - me)) / mediana(v.map((t) => Math.abs(t - me))), W = s.ancho(), H = 236, X = (t: number) => 12 + (t / 206) * (W - 24), L = (t: number) => (Math.min(t, 8) / 8) * (W - 6);
    const regla = (y: number, t: string, valor: number, corte: number) => txt(0, y, `${t}: ${fijo(valor, 1)}`, { w: 600 }) + rec(0, y + 8, W, 20, "#fff", 'opacity=".45"') + rec(0, y + 8, L(valor), 20, C.estimacion) + lin([L(corte), y + 2], [L(corte), y + 34], C.tinta, 3) + txt(L(corte) + 7, y + 48, `corte: ${num(corte, 1)}`, { t: 14 });
    const N = conNotas(W, H, lin([0, 40], [W, 40]) + v.map((t, i) => circ(X(t), 28, 7, i === 9 ? C.estimacion : C.muestra)).join("") + eje(X, [0, 50, 100, 150, 200], 60) + regla(100, "Desviaciones hasta la media (máximo 2.85)", z, 3) + regla(176, "z modificada", M, 3.5), { arriba: [{ q: [X(x), 19], t: "la entrevista que se revisa" }] });
    s.pon(W, N.H, N.s);
    nota.textContent = `Con ${x} minutos, la primera regla da ${fijo(z, 2)} y ${z > 3 ? "la marca" : "no la marca"}. La z modificada da ${fijo(M, 1)} y ${M > 3.5 ? "la marca" : "no la marca"}.${M > 8 ? " Su barra se corta en 8." : ""}`;
  };
  c.dibuja(pinta);
};

/** El mismo conteo dividido entre dos totales. */
export const tablaCruzada: Figura = (c) => {
  let por = "fila", rural = 100, usoR = 60;
  elige(c.raiz, [["fila", "100 % en cada zona"], ["columna", "100 % en cada respuesta"]], por, (v) => { por = v; pinta(); }, "Porcentaje");
  const s = svg(c.raiz, "Barras de uso de la posta según zona"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  mando(g, { rotulo: "Hogares rurales entrevistados", min: 50, max: 300, paso: 10, valor: rural, alMover: (v) => { rural = v; pinta(); } });
  mando(g, { rotulo: "Uso entre los rurales", min: 20, max: 90, paso: 5, valor: usoR, formato: (v) => `${v} %`, alMover: (v) => { usoR = v; pinta(); } });
  const pinta = () => {
    const u = [180, 120], r = [(rural * usoR) / 100, (rural * (100 - usoR)) / 100], T = por === "fila" ? [["Urbana", u[0], u[1], 300], ["Rural", r[0], r[1], rural]] as const : [["Usa", u[0], r[0], u[0] + r[0]], ["No usa", u[1], r[1], u[1] + r[1]]] as const, W = s.ancho(), H = 176, w = W - 82, nom = por === "fila" ? ["usa", "no usa"] : ["urbana", "rural"];
    const N = conNotas(W, H, T.map(([t, a, b, tot], i) => { const y = 6 + i * 84, x = (a / tot) * w; return txt(0, y + 34, t, { w: 600 }) + rec(82, y, x, 56, C.muestra, filete) + rec(82 + x, y, w - x, 56, C.poblacion, filete) + txt(92, y + 34, `${fijo((100 * a) / tot, 0)} %`, { color: "#fff", w: 600, t: 17 }) + (b / tot > 0.12 ? txt(W - 10, y + 34, `${fijo((100 * b) / tot, 0)} %`, { a: "end", w: 600, t: 17 }) : ""); }).join(""), { arriba: [{ q: [82 + w * 0.2, 6], t: `en negro, ${nom[0]}` }, { q: [W - 24, 6], t: `en blanco, ${nom[1]}` }] });
    s.pon(W, N.H, N.s);
    const d = usoR - 60, urb = (100 * u[0]) / (u[0] + r[0]);
    nota.textContent = por === "fila" ? `La usa el 60 % de los urbanos y el ${usoR} % de los rurales: ${d ? `${num(Math.abs(d))} puntos de diferencia` : "ninguna diferencia"}. Cambiar cuántos rurales se entrevistan no mueve estos porcentajes.` : `El ${fijo(urb, 0)} % de quienes la usan es urbano. Ese número cambia con la cantidad de rurales entrevistados, aunque el uso de cada zona no cambie.`;
  };
  c.dibuja(pinta);
};

/** Dos variables con la correlación que se elija exactamente. */
export const correlacion: Figura = (c) => {
  const n = 60, rz = azar(9), a = [...Array(n)].map(() => normal(rz)), b = [...Array(n)].map(() => normal(rz));
  const pon = (v: number[]) => { const m = media(v), d = Math.sqrt(S2(v)); return v.map((x) => (x - m) / d); }, x = pon(a), k = Sxy(x, b), e = pon(b.map((v, i) => v - k * x[i]));
  let r = 0.6, forma = "recta";
  elige(c.raiz, [["recta", "En línea recta"], ["curva", "En forma de U"]], forma, (v) => { forma = v; pinta(); }, "Relación");
  const s = svg(c.raiz, "Nube de 60 alumnos con su recta"), nota = dice(c.raiz);
  const m = mando(c.raiz, { rotulo: "Correlación", letra: "r", min: -1, max: 1, paso: 0.05, valor: r, formato: (v) => num(v), alMover: (v) => { r = v; if (forma !== "recta") forma = "recta"; pinta(); } });
  casos([m], [["Débil", [0.2]], ["Media", [0.6]], ["Fuerte", [0.9]]]);
  const pinta = () => {
    const y = forma === "recta" ? x.map((v, i) => r * v + Math.sqrt(1 - r * r) * e[i]) : pon(x.map((v, i) => v * v + 0.25 * e[i])), real = Sxy(x, y) / Math.sqrt(S2(x) * S2(y)), W = s.ancho(), H = 330, lado = Math.min(W, 520), P = plano(lado, H, { x: [-3, 3], y: [-3.2, forma === "recta" ? 3.2 : 4], xs: [-2, 0, 2], ys: [-2, 0, 2], izq: 40, rx: "horas de estudio, en desviaciones" });
    const pts = x.map((v, i) => circ(P.X(v), P.Y(Math.min(3.9, y[i])), 5, C.muestra, PUNTO)).join(""), N = conNotas(W, H, P.marco + pts + lin([P.X(-3), P.Y(-3 * real)], [P.X(3), P.Y(3 * real)], C.estimacion, 4), { ry: "nota, en desviaciones", arriba: [{ q: [P.X(2), P.Y(2 * real)], t: forma === "curva" ? "la recta no ve la curva" : Math.abs(real) < 1e-9 ? "ni sube ni baja" : `${real > 0 ? "sube" : "baja"} ${num(Math.abs(real))} por cada desviación` }] });
    s.pon(W, N.H, N.s);
    nota.textContent = forma === "curva" ? `Las notas altas están en los dos extremos. La relación es fuerte y la correlación, ${num(real)}. Por eso se dibuja antes de calcular.` : `Con r = ${num(real)}, el ${fijo(100 * real * real, 0)} % de la variación de las notas va con las horas. ${Math.abs(r) === 1 ? "Todos los puntos están en la recta." : `El otro ${fijo(100 - 100 * real * real, 0)} % está en la distancia de los puntos a la recta.`}`;
  };
  c.dibuja(pinta);
};

/** Los mismos seis puntos con sus valores y con sus lugares. */
export const rangos: Figura = (c) => {
  let u = 40;
  const p = [2, 4, 3, 7, 9, 8], rp = [1, 3, 2, 4, 6, 5], s = svg(c.raiz, "Seis comunidades según sus valores y según sus rangos"), nota = dice(c.raiz);
  const m = mando(c.raiz, { rotulo: "Horas de la sexta comunidad", min: 15, max: 100, paso: 1, valor: u, alMover: (v) => { u = v; pinta(); } });
  casos([m], [["Cerca", [16]], ["Lejos", [40]], ["Muy lejos", [100]]]);
  const cor = (a: number[], b: number[]) => Sxy(a, b) / Math.sqrt(S2(a) * S2(b));
  const pinta = () => {
    const h = [3, 5, 8, 10, 14, u], W = s.ancho(), dos = W > 560, w = dos ? (W - 28) / 2 : W, H = 250, rh = [1, 2, 3, 4, 5, 6];
    const una = (a: number[], b: number[], tx: number, ty: number, xs: number[], ys: number[], t: string, r: number) => { const P = plano(w, H, { x: [0, tx], y: [0, ty], xs, ys, izq: 30, rx: `${t}: ${fijo(r, 2)}` }); return P.marco + a.map((x, i) => circ(P.X(x), P.Y(b[i]), 8, i === 5 ? C.estimacion : C.muestra, PUNTO)).join(""); };
    const A = una(h, p, 104, 10.5, [0, 50, 100], [0, 5, 10], "Con los valores", cor(h, p)), B = una(rh, rp, 7, 7, rh, [2, 4, 6], "Con los rangos", cor(rh, rp));
    const N = conNotas(W, dos ? H : 2 * H + 16, A + `<g transform="translate(${dos ? w + 28 : 0} ${dos ? 0 : H + 16})">${B}</g>`, { arriba: [{ q: [30 + (u / 104) * (w - 40), H - 28 - (8 / 10.5) * (H - 40) - 8], x: Math.min(w - 50, 120 + (u / 104) * w), t: "esta se aleja" }, dos && { q: [w + 28 + 30 + (6 / 7) * (w - 40), H - 28 - (5 / 7) * (H - 40) - 10], t: "aquí sigue en el lugar 6" }] });
    s.pon(W, N.H, N.s);
    nota.textContent = `Con ${u} horas, la correlación de Pearson es ${fijo(cor(h, p), 2)}. La de Spearman es ${fijo(cor(rh, rp), 2)} en todos los casos, porque el orden no cambia.`;
  };
  c.dibuja(pinta);
};

/** Dos barras y el lugar donde empieza su eje. */
export const grafico: Figura = (c) => {
  let base = 45, que = "barras";
  elige(c.raiz, [["barras", "Barras"], ["puntos", "Puntos con su intervalo"]], que, (v) => { que = v; pinta(); }, "Gráfico");
  const s = svg(c.raiz, "Aprobación de 50 y 55 %, con el eje en distintos lugares"), nota = dice(c.raiz);
  const m = mando(c.raiz, { rotulo: "Donde empieza el eje", min: 0, max: 45, paso: 5, valor: base, formato: (v) => `${v} %`, alMover: (v) => { base = v; pinta(); } });
  casos([m], [["Desde cero", [0]], ["Desde 45 %", [45]]]);
  const pinta = () => {
    const W = s.ancho(), H = 270, pie = H - 30, Y = (v: number) => pie - ((v - base) / (62 - base)) * (pie - 6), x = [0.34, 0.72].map((t) => t * W), v = [50, 55], ticks = [0, 10, 20, 30, 40, 45, 50, 55, 60].filter((t) => t >= base && (base >= 30 || t % 10 === 0)), w = Math.min(110, W * 0.24);
    const cuerpo = que === "barras" ? v.map((t, i) => rec(x[i] - w / 2, Y(t), w, pie - Y(t), C.estimacion) + txt(x[i], Y(t) + 24, `${t} %`, { a: "middle", w: 600, color: "#fff", t: 17 })).join("") : v.map((t, i) => { const a = Math.max(t - 4, base); return lin([x[i], Y(a)], [x[i], Y(t + 4)], C.estimacion, 4) + circ(x[i], Y(t), 10, C.estimacion) + txt(x[i] + 18, Y(t) + 6, `${t} %`, { w: 600, t: 17 }); }).join(""), veces = (55 - base) / (50 - base);
    const N = conNotas(W, H, ticks.map((t) => lin([34, Y(t)], [W, Y(t)], C.tinta, 1, 'opacity=".25"') + txt(28, Y(t) + 5, t, { a: "end", t: 14 })).join("") + cuerpo + lin([34, pie], [W, pie]) + txt(x[0], H - 8, "Marzo", { a: "middle" }) + txt(x[1], H - 8, "Junio", { a: "middle" }), { arriba: [{ q: [x[1], Y(que === "barras" ? 55 : 59)], t: que === "barras" ? `mide ${num(veces)} veces la otra` : "4 puntos hacia cada lado" }] });
    s.pon(W, N.H, N.s);
    nota.textContent = que === "barras" ? `Con el eje desde ${base} %, la segunda barra mide ${num(veces)} veces la primera. En los datos es 1.1 veces.` : "Un punto se lee por su posición y el eje puede acercarse. Los dos intervalos comparten valores: con esa muestra, el cambio puede deberse al sorteo.";
  };
  c.dibuja(pinta);
};

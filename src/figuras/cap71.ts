import { azar, fijo, media, normal, num } from "../comun/numeros";
import { C, casos, circ, cuenta, dato, dice, el, elige, filete, lin, mando, quebrada, real, rec, svg, txt, type Figura, type P2 } from "./kit";

const pc = (v: number) => `${Math.round(v * 100)} %`;
const uno = (v: number) => Math.round(v * 10) / 10;
const dos = (v: number) => Math.round(v * 100) / 100;
const signo = (v: number, d = 1) => (v < 0 ? "−" : "") + num(Math.abs(v), d);
/** Un número que se va a sumar o multiplicar: entre paréntesis si es negativo. */
const con = (html: string, v: number) => (v < 0 ? `(${html})` : html);

/** El lugar tratado entre los cambios de los demás. */
export const pocosTratados: Figura = (c) => {
  // Los 19 del ejemplo, en un orden que deja mezclas parecidas al usar solo los primeros.
  const D = [1, -2, 4, 0, -1, 3, 2, -4, 10, 1, -3, 0, 2, -2, 4, 1, -1, 3, 1];
  let x = 9, n = 19;
  const s = svg(c.raiz, "Cambio de cada lugar, con el tratado en azul"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const mx = mando(g, { rotulo: "Cambio del lugar con programa", min: -4, max: 12, paso: 1, valor: x, formato: (v) => signo(v, 0), alMover: (v) => { x = v; pinta(); } });
  const mn = mando(g, { rotulo: "Lugares sin programa", min: 4, max: 19, paso: 1, valor: n, alMover: (v) => { n = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), A = D.slice(0, n), k = A.filter((v) => v >= x).length, p = (1 + k) / (n + 1), z = (W - 8) / 17, X = (v: number) => 4 + (v + 4.5) * z, r = Math.min(z * 0.38, 13), H = 5 * (2 * r + 3) + 10, alto = new Map<number, number>();
    const pon = (v: number, col: string) => { const h = alto.get(v) ?? 0; alto.set(v, h + 1); return circ(X(v), H - r - 3 - h * (2 * r + 3), r, col, filete); };
    s.pon(W, H + 40, A.map((v) => pon(v, v >= x ? C.muestra : C.poblacion)).join("") + pon(x, C.estimacion) + lin([4, H], [W - 4, H], C.tinta, 1.8) + [-4, 0, 4, 8, 12].map((v) => txt(X(v), H + 18, signo(v, 0), { a: "middle", t: 14 })).join("") + txt(W / 2, H + 36, "cambio, en puntos", { a: "middle", t: 14 }));
    cuenta(c.raiz, `= (1 + ${k}) / (${dato(mn, n)} + 1) = <b>${fijo(p)}</b>`);
    nota.textContent = `En azul, el lugar con programa. ${k === 0 ? "Ninguno cambió tanto" : k === 1 ? "En negro, uno que cambió tanto o más sin programa" : `En negro, ${k} que cambiaron tanto o más sin programa`}. ${k === 0 && p > 0.05 ? `Aun así, con ${n} lugares de comparación el valor p no baja de ${fijo(1 / (n + 1))}.` : p <= 0.05 ? "Es poco probable que pase por azar." : ""}`;
  };
  casos([mx, mn], [["El ejemplo", [9, 19]], ["Un cambio mayor", [12, 19]], ["Pocos lugares", [12, 8]]]);
  c.dibuja(pinta);
};

/** Los tres grupos y el lugar entero. */
export const sorteoDosNiveles: Figura = (c) => {
  let p = 0.5, d = 6, q = -3;
  const s = svg(c.raiz, "Empleo de los participantes, sus vecinos, la ciudad y las ciudades sin curso"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const mp = mando(g, { rotulo: "Parte que lo recibe", letra: "π", min: 0.1, max: 0.9, paso: 0.05, valor: p, formato: pc, alMover: (v) => { p = dos(v); pinta(); } });
  const md = mando(g, { rotulo: "Cambio en quien lo recibe", letra: "d", min: 0, max: 12, paso: 1, valor: d, alMover: (v) => { d = v; pinta(); } });
  const mq = mando(g, { rotulo: "Cambio en el vecino", letra: "q", min: -6, max: 6, paso: 1, valor: q, formato: (v) => signo(v, 0), alMover: (v) => { q = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), t = p * d + (1 - p) * q, X = (v: number) => 4 + ((v - 30) / 24) * (W - 64), F: [string, number, string][] = [["Tomaron el curso", 40 + d, C.muestra], ["Vecinos sin curso", 40 + q, C.poblacion], ["La ciudad entera", 40 + t, C.estimacion], ["Ciudades sin curso", 40, C.poblacion]];
    s.pon(W, 4 * 50 + 24, F.map(([n, v, col], i) => txt(2, i * 50 + 17, n, { w: 600 }) + rec(4, i * 50 + 23, X(v) - 4, 22, col, filete) + txt(X(v) + 9, i * 50 + 40, `${num(uno(v), 1)} %`, { w: 700 })).join("") + F.map(([, v], i) => (X(40) > X(v) + 2 && X(40) < X(v) + 62 ? "" : lin([X(40), i * 50 + 20], [X(40), i * 50 + 48], v > 40 ? "#fff" : C.tinta, 2, 'stroke-dasharray="5 5"'))).join("") + txt(2, 220, "Las barras empiezan en 30 %", { t: 14 }));
    cuenta(c.raiz, `= ${dato(mp, fijo(p))} × ${dato(md, d)} + (1 − ${fijo(p)}) × ${con(dato(mq, signo(q, 0)), q)} = <b>${fijo(t)}</b>`);
    nota.textContent = `Dentro de la ciudad la diferencia es ${d - q} ${Math.abs(d - q) === 1 ? "punto" : "puntos"}, y la ciudad cambió ${signo(uno(t), 1)}. ${q < 0 ? (t <= 0 ? "Lo que ganan unos lo pierden otros." : "Parte de lo que ganan unos lo pierden sus vecinos.") : q > 0 ? "Los vecinos también mejoran, y comparar adentro se queda corto." : "Sin derrame, comparar adentro acierta con los participantes."}`;
  };
  casos([mp, md, mq], [["El ejemplo", [0.5, 6, -3]], ["Se quitan los puestos", [0.3, 6, -3]], ["El vecino también gana", [0.4, 6, 3]]]);
  c.dibuja(pinta);
};

/** Vacuna y riesgo antes, durante y después de la gripe (Jackson 2006). */
export const controlNegativo: Figura = (c) => {
  const D: [string, [string, number, number, number][], string][] = [
    ["Muertes", [["Antes de la gripe", 0.39, 0.33, 0.47], ["En temporada", 0.56, 0.52, 0.61], ["Después", 0.74, 0.67, 0.8]], "La mayor ventaja aparece cuando no había gripe de qué protegerse. Los vacunados ya estaban más sanos."],
    ["Hospitalizaciones por neumonía", [["Antes de la gripe", 0.72, 0.59, 0.89], ["En temporada", 0.82, 0.75, 0.89], ["Después", 0.95, 0.85, 1.07]], "Otra vez la ventaja es mayor antes de la gripe. Una parte no puede venir de la vacuna."],
  ];
  let k = 0;
  elige(c.raiz, D.map(([t], i) => [i, t] as const), k, (v) => { k = v; pinta(); }, "Resultado");
  const s = svg(c.raiz, "Riesgo de los vacunados frente a los no vacunados en tres periodos"), nota = dice(c.raiz);
  const pinta = () => {
    const W = s.ancho(), X = (v: number) => 8 + ((v - 0.2) / 1) * (W - 24);
    s.pon(W, 214, D[k][1].map(([t, v, a, b], i) => txt(4, i * 56 + 17, `${t}: ${fijo(v)} veces`, { w: 600 }) + lin([X(a), i * 56 + 36], [X(b), i * 56 + 36], C.tinta, 4) + circ(X(v), i * 56 + 36, 9, i === 1 ? C.estimacion : C.poblacion, filete)).join("") + lin([X(1), 24], [X(1), 172], C.tinta, 2, 'stroke-dasharray="5 5"') + lin([X(0.2), 174], [X(1.2), 174], C.tinta, 1.8) + [0.2, 0.6, 1].map((v) => txt(X(v), 192, v, { a: v === 0.2 ? "start" : "middle", t: 14 })).join("") + txt(X(1), 210, "igual riesgo", { a: "middle", t: 14 }));
    nota.textContent = `Riesgo de los vacunados frente a los demás, con su intervalo al 95 %. ${D[k][2]}`;
  };
  c.dibuja(pinta);
};

/** El beneficio deja de crecer y el resultado se dobla en el mismo punto. */
export const regresionQuiebre: Figura = (c) => {
  let a = 0.6, b = 0.1;
  const s = svg(c.raiz, "Beneficio y semanas sin empleo según el sueldo anterior, con un quiebre en mil soles"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const ma = mando(g, { rotulo: "Pendiente antes del tope", min: 0, max: 1, paso: 0.1, valor: a, formato: (v) => fijo(v, 1), alMover: (v) => { a = uno(v); pinta(); } });
  const mb = mando(g, { rotulo: "Pendiente después", min: 0, max: 1, paso: 0.1, valor: b, formato: (v) => fijo(v, 1), alMover: (v) => { b = uno(v); pinta(); } });
  const pinta = () => {
    const W = s.ancho(), X = (v: number) => 12 + ((v - 500) / 1000) * (W - 28), P = 96, B = (v: number) => 24 + P * (1 - (v - 200) / 340), R = (v: number) => 158 + P * (1 - (v - 5) / 11), y0 = 10;
    const antes = R(y0 - a * 5), despues = R(y0 + b * 5);
    s.pon(W, 290, txt(4, 14, "Beneficio", { w: 600 }) + quebrada([[X(500), B(250)], [X(1000), B(500)], [X(1500), B(500)]], C.tinta, 4) + txt(4, 148, "Semanas sin empleo", { w: 600 }) + lin([X(1000), R(y0)], [X(1500), R(y0 + a * 5)], C.tinta, 2, 'stroke-dasharray="4 6"') + quebrada([[X(500), antes], [X(1000), R(y0)], [X(1500), despues]], C.estimacion, 5) + lin([X(1000), 20], [X(1000), 258], C.tinta, 2, 'stroke-dasharray="5 5"') + lin([X(500), 260], [X(1500), 260], C.tinta, 1.8) + [500, 1000, 1500].map((v) => txt(X(v), 280, v, { a: v === 500 ? "start" : v === 1500 ? "end" : "middle", t: 14 })).join(""));
    const e = (b - a) / (0 - 50);
    cuenta(c.raiz, `= (${dato(mb, fijo(b, 1))} − ${dato(ma, fijo(a, 1))}) / (0 − 50) = <b>${fijo(e, 3)}</b>`);
    nota.textContent = `Sueldo anterior, en soles, y pendientes por cada 100. ${a === b ? "El tiempo sin empleo no se dobla: no hay señal de que el beneficio influya." : `Cien soles más de beneficio ${e > 0 ? "alargan" : "acortan"} la búsqueda ${num(uno(Math.abs(e) * 100), 1)} ${Math.abs(uno(e * 100)) === 1 ? "semana" : "semanas"}.`} La línea punteada es cómo seguiría sin el tope.`;
  };
  casos([ma, mb], [["El ejemplo", [0.6, 0.1]], ["No influye", [0.4, 0.4]], ["Influye mucho", [1, 0]]]);
  c.dibuja(pinta);
};

/** Lo que aporta cada actividad a la exposición de una provincia. */
export const exposicionChoque: Figura = (c) => {
  let w = 0.3, g2 = -20;
  const s = svg(c.raiz, "Aporte de cada actividad a la exposición de la provincia"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const mw = mando(g, { rotulo: "Peso de los textiles", min: 0, max: 0.8, paso: 0.05, valor: w, formato: (v) => fijo(v), alMover: (v) => { w = dos(v); pinta(); } });
  const mg = mando(g, { rotulo: "Cambio de los textiles en el país", min: -40, max: 40, paso: 5, valor: g2, formato: (v) => `${signo(v, 0)} %`, alMover: (v) => { g2 = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), ag = dos(0.8 - w), z = ag * 10 + w * g2, X = (v: number) => W / 2 + (v / 32) * (W / 2 - 52), F: [string, number, string][] = [[`Agricultura: ${pc(ag)} del trabajo`, ag * 10, C.poblacion], [`Textiles: ${pc(w)}`, w * g2, C.muestra], ["Exposición de la provincia", z, C.estimacion]];
    s.pon(W, 3 * 54 + 6, F.map(([n, v, col], i) => txt(2, i * 54 + 17, n, { w: 600 }) + rec(Math.min(X(0), X(v)), i * 54 + 24, Math.max(2, Math.abs(X(v) - X(0))), 24, col, filete) + txt(v < 0 ? X(v) - 9 : X(v) + 9, i * 54 + 42, `${signo(uno(v), 1)} %`, { w: 700, a: v < 0 ? "end" : "start" })).join("") + F.map((_, i) => lin([X(0), i * 54 + 21], [X(0), i * 54 + 51], C.tinta, 2.4)).join(""));
    cuenta(c.raiz, `= ${fijo(ag)} × 10 + ${dato(mw, fijo(w))} × ${con(dato(mg, signo(g2, 0)), g2)} = <b>${fijo(z, 1)}</b>`);
    nota.textContent = `La agricultura sube 10 % en todo el país. Otras actividades, que pesan 20 %, no cambian. ${Math.abs(z) < 0.05 ? "Aquí un choque compensa al otro." : z < 0 ? "A esta provincia el choque la golpea." : "Esta provincia sale ganando."} ${w === 0 ? "Sin textiles, la caída no la toca directamente." : ""}`;
  };
  casos([mw, mg], [["El ejemplo", [0.3, -20]], ["Provincia textil", [0.7, -20]], ["Casi sin textiles", [0.05, -20]]]);
  c.dibuja(pinta);
};

/** Dos rondas: el ancho es cuánta gente hay de cada grupo y el alto, su nota. */
export const cambioComposicion: Figura = (c) => {
  let w = 0.25, a = 10;
  const s = svg(c.raiz, "Notas de dos grupos en dos rondas, con el ancho según cuánta gente hay"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const mw = mando(g, { rotulo: "Alumnos del campo después", letra: "w", min: 0.05, max: 0.95, paso: 0.05, valor: w, formato: pc, alMover: (v) => { w = dos(v); pinta(); } });
  const ma = mando(g, { rotulo: "Su nota después", min: 8, max: 16, paso: 0.5, valor: a, formato: (v) => num(v, 1), alMover: (v) => { a = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), L = (W - 34) / 2, H = 176, Y = (v: number) => H - (v / 18) * (H - 26), m = w * a + (1 - w) * 14, fija = 0.5 * a + 7;
    const ronda = (x: number, p: number, n: number, t: string, mm: number) => txt(x, 14, t, { w: 700 }) + rec(x, Y(n), p * L, H - Y(n), C.muestra, filete) + rec(x + p * L, Y(14), (1 - p) * L, H - Y(14), C.poblacion, filete) + lin([x, Y(mm)], [x + L, Y(mm)], "#fff", 8) + lin([x, Y(mm)], [x + L, Y(mm)], C.estimacion, 4) + txt(x, H + 20, `promedio ${num(uno(mm), 1)}`, { w: 600 });
    s.pon(W, H + 26, ronda(2, 0.5, 10, "Antes", 12) + ronda(L + 32, w, a, "Después", m));
    cuenta(c.raiz, `= ${dato(mw, fijo(w))} × ${dato(ma, num(a, 1))} + (1 − ${fijo(w)}) × 14 = <b>${fijo(m)}</b>`);
    nota.textContent = `En negro, los alumnos del campo; en blanco, los de la ciudad. El promedio pasó de 12 a ${num(uno(m), 1)}. Con la mezcla de antes sería ${num(dos(fija), 2)}: ${a === 10 ? "nadie aprendió más." : a > 10 ? "esa es la mejora." : "les fue peor."}`;
  };
  casos([mw, ma], [["El ejemplo", [0.25, 10]], ["Mejoran y se quedan", [0.7, 11]], ["Misma gente", [0.5, 12]]]);
  c.dibuja(pinta);
};

/** Lo que sobra de la participación y del resultado, según cómo se predigan. */
export const aprendizajeControles: Figura = (c) => {
  // Datos simulados: el tamaño x influye en los dos con una curva. El efecto verdadero es 1.
  const r = azar(71), N = 90, x = [...Array(N)].map((_, i) => -1 + (2 * i + 1) / N), eD = x.map(() => 0.35 * normal(r)), eY = x.map(() => 0.35 * normal(r)), Dd = x.map((v, i) => 1.5 * v * v + eD[i]), Yy = Dd.map((v, i) => v + 2 * x[i] * x[i] + eY[i]);
  const quita = (v: number[], f: (x: number) => number[]) => { // regresión por ecuaciones normales de una sola variable
    const h = x.map((t) => f(t)[0]), mh = media(h), mv = media(v), sh = h.reduce((a, t) => a + (t - mh) ** 2, 0), b = sh ? h.reduce((a, t, i) => a + (t - mh) * (v[i] - mv), 0) / sh : 0;
    return v.map((t, i) => t - mv - b * (h[i] - mh));
  };
  const M: [string, (x: number) => number[], string][] = [["Sin controles", () => [0], "Los negocios más grandes y los más chicos participan más y además venden más. La pendiente carga con eso."], ["Con una recta", (t) => [t], "La relación con el tamaño es una curva en U. Una recta no la ve y no quita casi nada."], ["Con un modelo flexible", (t) => [t * t], "Quitada la curva, lo que sobra de participar no depende del tamaño."]];
  let k = 0;
  elige(c.raiz, M.map(([t], i) => [i, t] as const), k, (v) => { k = v; pinta(); }, "Predicción");
  const s = svg(c.raiz, "Lo que sobra del resultado frente a lo que sobra de la participación"), nota = dice(c.raiz);
  const pinta = () => {
    const W = s.ancho(), H = 230, [, f, t] = M[k], a = quita(Dd, f), b = quita(Yy, f), e = a.reduce((q, v, i) => q + v * b[i], 0) / a.reduce((q, v) => q + v * v, 0), X = (v: number) => W / 2 + (v / 2) * (W / 2 - 8), Y = (v: number) => 112 - (v / 4.4) * 100, recta = (m: number): [P2, P2] => { const v = Math.min(1.9, 4.2 / m); return [[X(-v), Y(-m * v)], [X(v), Y(m * v)]]; };
    s.pon(W, H, lin([4, Y(0)], [W - 4, Y(0)], C.tinta, 1) + lin([X(0), 6], [X(0), 216], C.tinta, 1) + a.map((v, i) => circ(X(v), Y(b[i]), 4, C.muestra)).join("") + real(...recta(1)) + lin(...recta(e), C.estimacion, 5) + txt(4, 14, "sobra de ventas", { t: 14, w: 600 }) + txt(W - 4, H - 6, "sobra de participación", { a: "end", t: 14, w: 600 }));
    nota.textContent = `Datos simulados. El efecto verdadero es 1, en rojo. Con los puntos sale ${fijo(e)}, en azul. ${t}`;
  };
  c.dibuja(pinta);
};

/** Lo que queda del efecto año por año. */
export const duracionEfecto: Figura = (c) => {
  let e = 1000, r = 0.6, t = 2;
  const s = svg(c.raiz, "Efecto de cada año después del programa"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const mr = mando(g, { rotulo: "Parte que queda cada año", min: 0, max: 1, paso: 0.05, valor: r, formato: pc, alMover: (v) => { r = dos(v); pinta(); } });
  const mt = mando(g, { rotulo: "Años que pasaron", min: 0, max: 9, paso: 1, valor: t, alMover: (v) => { t = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), H = 170, z = (W - 4) / 10, h = (v: number) => (v / 1000) * (H - 30), E = [...Array(10)].map((_, i) => e * r ** i), sum = E.slice(0, t + 1).reduce((a, v) => a + v, 0);
    s.pon(W, H + 40, E.map((v, i) => rec(2 + i * z + 2, H - Math.max(1, h(v)), z - 4, Math.max(1, h(v)), i === t ? C.estimacion : i < t ? C.muestra : C.poblacion, filete) + txt(2 + (i + 0.5) * z, H + 18, i, { a: "middle", t: 14 })).join("") + txt(Math.max(2 + (t + 0.5) * z, 26), H - h(E[t]) - 8, Math.round(E[t]), { a: "middle", w: 700 }) + txt(W / 2, H + 36, "años después de terminar", { a: "middle", t: 14 }));
    cuenta(c.raiz, `= 1000 × ${dato(mr, fijo(r))}<sup>${dato(mt, t)}</sup> = <b>${num(uno(E[t]), 1)}</b>`);
    nota.textContent = `${t === 0 ? "Al terminar, el efecto es de 1000 soles." : `${t === 1 ? "Un año" : `${t} años`} después quedan ${Math.round(E[t])} soles por año.`} Sumando lo azul y lo negro, el programa ya dio ${Math.round(sum)} soles. ${r === 1 ? "Un efecto que no se apaga es raro. Conviene comprobarlo." : ""}`;
  };
  casos([mr, mt], [["El ejemplo", [0.6, 2]], ["Se apaga rápido", [0.25, 2]], ["Dura mucho", [0.95, 9]]]);
  c.dibuja(pinta);
};

/** El cambio según la cobertura, y lo que habría sin programa. */
export const programaUniversal: Figura = (c) => {
  let a = 6, b = 4, q = 0.5;
  const s = svg(c.raiz, "Cambio en la asistencia según la cobertura de los distritos"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const ma = mando(g, { rotulo: "Cambio con 90 % de cobertura", min: 0, max: 10, paso: 0.5, valor: a, formato: (v) => num(v, 1), alMover: (v) => { a = v; pinta(); } });
  const mb = mando(g, { rotulo: "Cambio donde hay menos", min: 0, max: 10, paso: 0.5, valor: b, formato: (v) => num(v, 1), alMover: (v) => { b = v; pinta(); } });
  const mq = mando(g, { rotulo: "Cobertura donde hay menos", min: 0.1, max: 0.8, paso: 0.05, valor: q, formato: pc, alMover: (v) => { q = dos(v); pinta(); } });
  const pinta = () => {
    const W = s.ancho(), H = 210, e = (a - b) / (0.9 - q), cero = b - q * e, X = (v: number) => 34 + v * (W - 52), Y = (v: number) => H - 30 - ((Math.max(-4, Math.min(14, v)) + 4) / 18) * (H - 52);
    const corta = (v: number) => cero + v * e, V = [...Array(101)].map((_, i) => i / 100).filter((v) => corta(v) >= -4 && corta(v) <= 14);
    s.pon(W, H, [0, 5, 10].map((v) => lin([X(0), Y(v)], [X(1), Y(v)], C.tinta, v ? 0.8 : 1.8, v ? 'stroke-dasharray="3 6"' : "") + txt(X(0) - 8, Y(v) + 5, v, { a: "end", t: 14 })).join("") + quebrada(V.map((v): P2 => [X(v), Y(corta(v))]), C.estimacion, 4) + circ(X(0.9), Y(a), 10, C.muestra, filete) + circ(X(q), Y(b), 10, C.poblacion, filete) + txt(4, 14, "cambio, en puntos", { t: 14, w: 600 }) + [0, 0.5, 1].map((v) => txt(X(v), H - 6, pc(v), { a: v === 1 ? "end" : "middle", t: 14 })).join(""));
    cuenta(c.raiz, `= (${dato(ma, num(a, 1))} − ${dato(mb, num(b, 1))}) / (0.90 − ${dato(mq, fijo(q))}) = <b>${fijo(e, 1)}</b>`);
    nota.textContent = `${e === 0 ? "Cambiaron igual con más y con menos cobertura: no hay señal de efecto." : `De 0 a 100 % de cobertura, ${signo(uno(e), 1)} puntos.`} La línea llega a cero cobertura en ${signo(uno(cero), 1)}: lo que habría cambiado de todos modos, si el efecto es parejo. ${0.9 - q < 0.2 ? "Con coberturas tan parecidas, un error chico cambia mucho el resultado." : ""}`;
  };
  casos([ma, mb, mq], [["El ejemplo", [6, 4, 0.5]], ["Todo subió igual", [6, 6, 0.5]], ["Coberturas parecidas", [6, 5, 0.8]]]);
  c.dibuja(pinta);
};

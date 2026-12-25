import { azar, fijo, media, normal, num } from "../comun/numeros";
import { C, casos, circ, cuenta, dato, dice, el, elige, filete, lin, mando, pol, quebrada, rec, recuerda, svg, txt, type Figura, type P2 } from "./kit";
import { conNotas } from "./notas";

/** Doscientos colegios medidos dos veces, sin programa: los de menos de 400 suben. */
export const regresionMedia: Figura = (c) => {
  let p = 0.6;
  const s = svg(c.raiz, "Notas de doscientos colegios en dos años seguidos"), nota = dice(c.raiz), guarda = recuerda<P2[]>();
  const m = mando(c.raiz, { rotulo: "Parecido entre un año y otro", letra: "ρ", min: 0, max: 1, paso: 0.05, valor: p, formato: (x) => fijo(x), alMover: (x) => { p = x; pinta(); } });
  const datos = (k: number) => guarda(String(k), () => { const r = azar(31); return [...Array(200)].map((): P2 => { const a = normal(r), b = normal(r); return [500 + 100 * a, 500 + 100 * (k * a + Math.sqrt(1 - k * k) * b)]; }); });
  const pinta = () => {
    const d = datos(p), W = s.ancho(), H = 300, x1 = 60, x2 = W - 60, Y = (v: number) => H - ((v - 200) / 600) * H, van = d.filter((q) => q[0] < 400), a = Math.round(media(van.map((q) => q[0]))), b = media(van.map((q) => q[1])), cae = (v: number) => Math.max(6, Math.min(H - 6, Y(v)));
    const N = conNotas(W, H, lin([x1, 0], [x1, H], C.tinta, 1.6) + lin([x2, 0], [x2, H], C.tinta, 1.6) + lin([x1, Y(500)], [x2, Y(500)], C.tinta, 1.6, 'stroke-dasharray="3 6"') + van.map((q) => lin([x1, cae(q[0])], [x2, cae(q[1])], C.claro, 1.4)).join("") + d.map((q) => { const dentro = q[0] < 400; return circ(x1, cae(q[0]), 4.5, dentro ? C.muestra : C.poblacion, 'stroke="#15171b" stroke-width="1"') + circ(x2, cae(q[1]), 4.5, dentro ? C.muestra : C.poblacion, 'stroke="#15171b" stroke-width="1"'); }).join("") + lin([x1, Y(a)], [x2, Y(b)], C.estimacion, 6) + txt(x1 - 12, Y(a) + 5, a, { a: "end", w: 600 }) + txt(x2 + 12, Y(b) + 5, Math.round(b), { w: 600 }) + txt(x1, H + 22, "primer año", { a: "middle", t: 14 }) + txt(x2, H + 22, "segundo año", { a: "middle", t: 14 }), { arriba: [{ q: [W / 2, Y(500) - 4], t: "promedio de todos: 500" }] });
    s.pon(N.W, N.H + 26, N.s);
    cuenta(c.raiz, `= (1 − ${dato(m, fijo(p))}) × (500 − ${a}) = <b>${fijo((1 - p) * (500 - a), 1)}</b>`);
    nota.textContent = `Los ${van.length} colegios que sacaron menos de 400 promediaron ${a}. Al año siguiente, ${Math.round(b)}. ${p > 0.97 ? "Las dos mediciones son iguales y nadie se mueve." : `Se esperaba una subida de unos ${Math.round((1 - p) * (500 - a))} puntos, sin ningún programa.`}`;
  };
  casos([m], [["Notas de colegio", [0.7]], ["Gasto de un mes", [0.3]], ["Estatura", [1]]]);
  c.dibuja(pinta);
};

/** Cuarenta y ocho meses con una medida en el 25. */
export const seriesInterrumpidas: Figura = (c) => {
  let b2 = -8, b3 = -0.5, k = 12;
  const s = svg(c.raiz, "Serie mensual con una medida a la mitad"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz), r = azar(12), ruido = [...Array(48)].map(() => normal(r) * 2.2);
  const m2 = mando(g, { rotulo: "Salto al empezar", letra: "β_2", min: -20, max: 10, paso: 1, valor: b2, alMover: (v) => { b2 = v; pinta(); } });
  const m3 = mando(g, { rotulo: "Cambio de pendiente por mes", letra: "β_3", min: -1, max: 1, paso: 0.1, valor: b3, formato: (v) => num(v, 1), alMover: (v) => { b3 = Math.round(v * 10) / 10; pinta(); } });
  const mk = mando(g, { rotulo: "Meses desde que empezó", letra: "k", min: 0, max: 23, paso: 1, valor: k, alMover: (v) => { k = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), H = 270, x0 = 34, X = (t: number) => x0 + (t / 48) * (W - x0 - 10), Y = (v: number) => H - 6 - ((v - 20) / 95) * (H - 12), base = (t: number) => 90 - 0.5 * t, con = (t: number) => base(t) + b2 + b3 * (t - 25), ef = b2 + b3 * k, t = 25 + k;
    const N = conNotas(W, H, [40, 60, 80, 100].map((v) => txt(x0 - 8, Y(v) + 5, v, { a: "end", t: 14 })).join("") + lin([x0, H - 6], [W - 6, H - 6], C.tinta, 1.6) + lin([X(24.5), 0], [X(24.5), H - 6], C.tinta, 1.6) + [...Array(48)].map((_, i) => circ(X(i + 1), Y((i < 24 ? base(i + 1) : con(i + 1)) + ruido[i]), 4.5, C.muestra)).join("") + lin([X(1), Y(base(1))], [X(24), Y(base(24))], C.estimacion, 4) + lin([X(25), Y(base(25))], [X(48), Y(base(48))], C.estimacion, 3, 'stroke-dasharray="9 7"') + lin([X(25), Y(con(25))], [X(48), Y(con(48))], C.estimacion, 4) + (Math.abs(ef) > 0.4 ? rec(X(t) - 4, Math.min(Y(base(t)), Y(con(t))), 8, Math.abs(Y(base(t)) - Y(con(t))), C.poblacion, filete) : "") + txt(X(12), H + 16, "antes", { a: "middle", t: 14 }) + txt(X(36), H + 16, "con la medida", { a: "middle", t: 14 }), { arriba: [{ q: [X(38), Y(base(38)) - 5], t: "lo que habría seguido", x: X(36) }] });
    s.pon(N.W, N.H + 22, N.s);
    cuenta(c.raiz, `= ${dato(m2, num(b2))} + (${dato(m3, num(b3, 1))}) × ${dato(mk, k)} = <b>${num(ef, 1)}</b>`);
    const antes = media([...Array(24)].map((_, i) => base(i + 1))), luego = media([...Array(24)].map((_, i) => con(i + 25)));
    nota.textContent = `A los ${k} meses la serie está ${Math.abs(ef) < 0.05 ? "igual que" : `${num(Math.abs(ef), 1)} ${ef < 0 ? "por debajo de" : "por encima de"}`} la tendencia previa. Restar el promedio de antes al de después daría ${num(luego - antes, 1)}${b2 === 0 && b3 === 0 ? ", aunque la medida no hizo nada" : ""}.`;
  };
  casos([m2, m3, mk], [["Efecto inmediato", [-12, 0, 12]], ["Efecto gradual", [0, -0.8, 20]], ["Sin efecto", [0, 0, 12]]]);
  c.dibuja(pinta);
};

/** Dos dobles restas en barras. */
export const tripleDiferencia: Figura = (c) => {
  let a = 50, b = 30;
  const s = svg(c.raiz, "Doble resta en los mayores y en el grupo de 55 a 64 años"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const ma = mando(g, { rotulo: "Doble resta en mayores de 65, en soles", letra: "DD_A", min: 0, max: 80, paso: 5, valor: a, alMover: (v) => { a = v; pinta(); } });
  const mb = mando(g, { rotulo: "Doble resta de 55 a 64, en soles", letra: "DD_B", min: 0, max: 80, paso: 5, valor: b, alMover: (v) => { b = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), A = 66, H = 3 * A, k = (W - 110) / 80, d = a - b, x0 = 2;
    const barra = (i: number, t: string, x: number, w: number, color: string, v: string) => txt(x0, i * A + 16, t, { w: 600 }) + rec(x, i * A + 25, w, 28, color, filete) + txt(x + w + 10, i * A + 45, v, { lectura: true });
    const N = conNotas(W, H, barra(0, "Mayores de 65: pensión y cosecha", x0, a * k, C.muestra, String(a)) + barra(1, "De 55 a 64: solo cosecha", x0, b * k, C.poblacion, String(b)) + barra(2, "Lo que queda para la pensión", x0 + Math.min(a, b) * k, Math.abs(d) * k, C.estimacion, num(d)) + lin([x0 + b * k, A + 53], [x0 + b * k, 2 * A + 53], C.tinta, 1.4, 'stroke-dasharray="3 5"'), { abajo: [d !== 0 && { q: [x0 + ((a + b) / 2) * k, H - 11], t: d > 0 ? "la diferencia entre las dos barras" : "negativo: subió más quien no la recibe" }] });
    s.pon(N.W, N.H, N.s);
    cuenta(c.raiz, `= ${dato(ma, a)} − ${dato(mb, b)} = <b>${num(d)}</b>`);
    nota.textContent = b === 0 ? "En el otro grupo no cambió nada: la doble resta ya bastaba." : `La región cambió ${b} soles también para quienes no reciben la pensión. ${d === 0 ? "No queda nada que atribuirle." : `Al descontarlos queda ${num(d)}, si ese cambio fue igual en los dos grupos.`}`;
  };
  casos([ma, mb], [["Buena cosecha", [50, 30]], ["Sin otro cambio", [50, 0]], ["Todo fue la cosecha", [40, 40]]]);
  c.dibuja(pinta);
};

/** El sesgo es un rectángulo: error de un modelo por error del otro. */
export const dobleRobustez: Figura = (c) => {
  let e = 0.4, m = 50;
  const s = svg(c.raiz, "Sesgo como área de un rectángulo"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const me = mando(g, { rotulo: "Participación según tu modelo", letra: "e", min: 0.3, max: 0.7, paso: 0.05, valor: e, formato: (v) => fijo(v), alMover: (v) => { e = Math.round(v * 100) / 100; pinta(); } });
  const mm = mando(g, { rotulo: "Resultado según tu modelo", letra: "m", min: 40, max: 80, paso: 1, valor: m, alMover: (v) => { m = v; pinta(); } });
  const pinta = () => {
    const a = (0.5 - e) / e, b = 60 - m, z = a * b, W = s.ancho(), H = 260, kx = (W / 2 - 20) / 0.7, ky = (H / 2 - 10) / 22, ox = W * 0.42, oy = H / 2, w = a * kx, h = -b * ky, nulo = Math.abs(z) < 0.005;
    const N = conNotas(W, H, lin([8, oy], [W - 8, oy], C.tinta, 1.4) + lin([ox, 6], [ox, H - 6], C.tinta, 1.4) + pol([[ox, oy], [ox + w, oy], [ox + w, oy + h], [ox, oy + h]], z > 0 ? C.estimacion : C.muestra, filete) + circ(ox, oy, 7, C.poblacion, filete) + txt(W - 8, oy + 20, "error de participación", { a: "end", t: 14 }) + txt(ox + 8, H - 6, "error de predicción", { t: 14 }) + (nulo ? "" : txt(ox + w + (w > 0 ? 12 : -12), oy + h + (h > 0 ? -4 : 14), num(z, 1), { a: w > 0 ? "start" : "end", t: 20, lectura: true })), { arriba: [{ q: [ox + (nulo ? 0 : w / 2), nulo ? oy - 8 : Math.min(oy, oy + h)], t: nulo ? "sin área, sin sesgo" : "el área es el sesgo" }] });
    s.pon(N.W, N.H, N.s);
    cuenta(c.raiz, `= (0.50 − ${dato(me, fijo(e))}) / ${dato(me, fijo(e))} × (60 − ${dato(mm, m)}) = <b>${num(z)}</b>`);
    nota.textContent = `De verdad participa la mitad y el promedio con programa es 60. Solo con pesos el error sería ${num(a * 60, 1)}; solo con la predicción, ${num(m - 60)}. Con los dos juntos es ${num(z, 1)}.${nulo ? " Basta un modelo correcto." : ""}`;
  };
  casos([me, mm], [["Fallan los dos", [0.4, 50]], ["Participación correcta", [0.5, 45]], ["Predicción correcta", [0.35, 60]]]);
  c.dibuja(pinta);
};

/** Pares de fuerzas que alcanzan para explicar un riesgo relativo. */
export const noMedido: Figura = (c) => {
  let R = 2;
  const s = svg(c.raiz, "Fuerza que tendría que tener un factor no medido"), nota = dice(c.raiz);
  const m = mando(c.raiz, { rotulo: "Riesgo relativo observado", letra: "RR", min: 1.1, max: 4, paso: 0.1, valor: R, formato: (v) => fijo(v, 1), alMover: (v) => { R = Math.round(v * 10) / 10; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), H = 290, x0 = 40, T = 10, X = (v: number) => x0 + ((v - 1) / (T - 1)) * (W - x0 - 10), Y = (v: number) => H - 26 - ((v - 1) / (T - 1)) * (H - 34), E = R + Math.sqrt(R * (R - 1)), otro = (a: number) => (R * (a - 1)) / (a - R), a0 = otro(T), pts = [...Array(60)].map((_, i): P2 => { const a = a0 * (T / a0) ** (i / 59); return [X(a), Y(otro(a))]; });
    const N = conNotas(W, H, rec(X(1), Y(T), X(T) - X(1), Y(1) - Y(T), C.poblacion) + pol([...pts, [X(T), Y(T)]], C.claro) + quebrada(pts, C.estimacion, 4) + lin([X(1), Y(1)], [X(T), Y(1)]) + lin([X(1), Y(1)], [X(1), Y(T)]) + lin([X(E), Y(1)], [X(E), Y(E)], C.tinta, 1.4, 'stroke-dasharray="3 5"') + lin([X(1), Y(E)], [X(E), Y(E)], C.tinta, 1.4, 'stroke-dasharray="3 5"') + circ(X(E), Y(E), 9, C.muestra) + [1, 4, 7, 10].map((v) => txt(X(v), H - 6, v, { a: "middle", t: 14 }) + (v > 1 ? txt(x0 - 8, Y(v) + 5, v, { a: "end", t: 14 }) : "")).join("") + txt(X(T) - 8, Y(T) + 22, "alcanza", { a: "end", w: 600 }) + txt(X(1) + 10, Y(1) - 10, "no alcanza", { w: 600, halo: C.poblacion }) + txt(X(T), H + 14, "fuerza sobre participar", { a: "end", t: 14 }), { ry: "fuerza sobre el resultado", izq: 5, arriba: [{ q: [X(E), Y(E) - 9], t: "el valor E: las dos iguales" }] });
    s.pon(N.W, N.H + 18, N.s);
    cuenta(c.raiz, `= ${dato(m, fijo(R, 1))} + √(${dato(m, fijo(R, 1))} × (${dato(m, fijo(R, 1))} − 1)) = <b>${fijo(E)}</b>`);
    nota.textContent = `Para explicar por sí solo un riesgo ${fijo(R, 1)} veces mayor, un factor no medido tendría que multiplicar por ${fijo(E)} los dos lados. Si uno es más débil, el otro tiene que ser más fuerte, como muestra la curva.`;
  };
  casos([m], [["Diferencia chica", [1.2]], ["El doble", [2]], ["El triple", [3]]]);
  c.dibuja(pinta);
};

/** El efecto repartido entre dos caminos, con y sin motivación que falta medir. */
export const mediacion: Figura = (c) => {
  let a = 6, b = 0.5, d = 5, como: string = "bien";
  elige(c.raiz, [["bien", "Reparto verdadero"], ["mal", "Sin medir la motivación"]], como, (v) => { como = v; pinta(); }, "Estimación");
  const s = svg(c.raiz, "Efecto directo e indirecto de un programa"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const ma = mando(g, { rotulo: "Días de clase que agrega", letra: "a", min: 0, max: 10, paso: 1, valor: a, alMover: (v) => { a = v; pinta(); } });
  const mb = mando(g, { rotulo: "Puntos por día de clase", letra: "b", min: 0, max: 1, paso: 0.1, valor: b, formato: (v) => fijo(v, 1), alMover: (v) => { b = Math.round(v * 10) / 10; pinta(); } });
  const md = mando(g, { rotulo: "Puntos por otros caminos", letra: "c", min: 0, max: 10, paso: 1, valor: d, alMover: (v) => { d = v; pinta(); } });
  const pinta = () => {
    const mal = como === "mal", B = mal ? b + 0.4 : b, ind = a * B, dir = d + a * b - ind, W = s.ancho(), an = Math.min(132, W * 0.31), H = 224, izq = an / 2 + 2, der = W - an / 2 - 2, med = W / 2, gr = (v: number) => 2 + Math.min(14, Math.abs(v)) * 0.9;
    const caja = (x: number, y: number, t: string, f: string, l: string) => rec(x - an / 2, y, an, 40, f, filete) + txt(x, y + 25, t, { a: "middle", w: 600, color: l, t: an < 120 ? 14 : 15 });
    const punta = (p: P2, q: P2, w: number, color: string) => { const L = Math.hypot(q[0] - p[0], q[1] - p[1]), u: P2 = [(q[0] - p[0]) / L, (q[1] - p[1]) / L], h = 9 + w * 0.7, z: P2 = [q[0] - u[0] * h, q[1] - u[1] * h]; return lin(p, z, color, w) + pol([q, [z[0] - u[1] * (w / 2 + 6), z[1] + u[0] * (w / 2 + 6)], [z[0] + u[1] * (w / 2 + 6), z[1] - u[0] * (w / 2 + 6)]], color); };
    const wi = gr(ind), wd = gr(dir), t = W < 460 ? 14 : 15;
    s.pon(W, H, punta([izq, 150], [med - an / 2 + 10, 54], wi, C.estimacion) + punta([med + an / 2 - 10, 54], [der, 150], wi, C.estimacion) + punta([izq + an / 2, 171], [der - an / 2, 171], wd, C.muestra) + caja(izq, 151, "Tutoría", C.muestra, "#fff") + caja(med, 13, "Asistencia", C.poblacion, C.tinta) + caja(der, 151, "Nota", C.poblacion, C.tinta) + txt(izq, 92, `${a} días`, { a: "middle", t, w: 600, halo: C.escena }) + txt(der, 92, `${fijo(B, 1)} por día`, { a: "middle", t, w: 600, halo: C.escena }) + txt(med, 108, `indirecto: ${num(ind, 1)}`, { a: "middle", w: 600, halo: C.escena }) + txt(med, 212, `directo: ${num(dir, 1)}`, { a: "middle", w: 600 }));
    cuenta(c.raiz, `= ${dato(md, d)} + ${dato(ma, a)} × ${dato(mb, fijo(b, 1))} = <b>${fijo(d + a * b, 1)}</b>`);
    nota.textContent = `El programa sube la nota ${num(d + a * b, 1)} puntos en total. ${mal ? `Los alumnos motivados asisten más y sacan mejor nota: cada día parece valer 0.4 de más. ${a ? `Al camino de la asistencia se le atribuyen ${num(ind, 1)} puntos y no ${num(a * b, 1)}.` : "Como el programa no cambia la asistencia, el reparto no se altera."}` : `Por la asistencia llegan ${num(a * b, 1)} y por otros caminos, ${num(d)}.`}`;
  };
  casos([ma, mb, md], [["Los dos caminos", [6, 0.5, 5]], ["Todo por la asistencia", [8, 1, 0]], ["Nada por la asistencia", [0, 0.5, 6]]]);
  c.dibuja(pinta);
};

/** Cuatro condiciones para afirmar una contribución. */
export const contribucion: Figura = (c) => {
  const T = ["Teoría del cambio razonable", "Actividades hechas", "Evidencia de cada paso", "Otras explicaciones revisadas"];
  const K: Record<string, [string, number[], string]> = {
    todo: ["Las cuatro", [1, 1, 1, 1], "Es razonable decir que el proyecto contribuyó. Todavía no se sabe cuánto."],
    paso: ["Falta un paso", [1, 1, 0, 1], "Los talleres se hicieron y el cambio ocurrió, pero nadie comprobó que se aplicara lo aprendido. No se puede unir una cosa con la otra."],
    otra: ["Falta mirar otras causas", [1, 1, 1, 0], "Todo coincide con lo previsto. También coincidiría si el cambio se debiera a otra cosa que nadie revisó."],
    hecho: ["No se hizo", [1, 0, 0, 1], "El cambio ocurrió, pero las actividades no. El proyecto no pudo contribuir por ese camino."],
  };
  let q = "todo";
  elige(c.raiz, Object.entries(K).map(([k, v]) => [k, v[0]] as [string, string]), q, (v) => { q = v; pinta(); }, "Caso");
  const s = svg(c.raiz, "Condiciones del análisis de contribución"), nota = dice(c.raiz);
  const pinta = () => {
    const W = s.ancho(), A = 46, v = K[q][1], si = v.every(Boolean);
    s.pon(W, 5 * A + 14, T.map((t, i) => rec(1, i * A + 1, W - 2, A - 8, v[i] ? C.muestra : C.poblacion, filete) + txt(14, i * A + 25, t, { w: 600, color: v[i] ? "#fff" : C.tinta }) + txt(W - 14, i * A + 25, v[i] ? "sí" : "falta", { a: "end", color: v[i] ? "#fff" : C.tinta })).join("") + rec(1, 4 * A + 11, W - 2, A - 6, si ? C.estimacion : C.escena, filete) + txt(14, 4 * A + 36, si ? "Se puede afirmar la contribución" : "Todavía no se puede afirmar", { w: 600, color: si ? "#fff" : C.tinta }));
    nota.textContent = K[q][2];
  };
  c.dibuja(pinta);
};

/** Una pista mueve la probabilidad según s y q. */
export const rastreoProcesos: Figura = (c) => {
  let p = 0.5, a = 0.95, b = 0.6;
  const s = svg(c.raiz, "Probabilidad de la explicación, si la pista aparece y si no"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz), f = (v: number) => fijo(v);
  const mp = mando(g, { rotulo: "Lo que creías antes", letra: "p", min: 0.1, max: 0.9, paso: 0.05, valor: p, formato: f, alMover: (v) => { p = v; pinta(); } });
  const ms = mando(g, { rotulo: "Hallar la pista si es cierta", letra: "s", min: 0.01, max: 0.99, paso: 0.01, valor: a, formato: f, alMover: (v) => { a = v; pinta(); } });
  const mq = mando(g, { rotulo: "Hallar la pista si es falsa", letra: "q", min: 0.01, max: 0.99, paso: 0.01, valor: b, formato: f, alMover: (v) => { b = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), A = 66, H = 3 * A, k = W - 70, si = (p * a) / (p * a + (1 - p) * b), no = (p * (1 - a)) / (p * (1 - a) + (1 - p) * (1 - b));
    const barra = (i: number, t: string, v: number, color: string) => txt(1, i * A + 16, t, { w: 600 }) + rec(1, i * A + 25, k, 28, C.poblacion, filete) + rec(1, i * A + 25, v * k, 28, color) + txt(k + 12, i * A + 45, fijo(v), { lectura: true });
    s.pon(W, H, barra(0, "Antes de buscar", p, C.muestra) + barra(1, "Si la pista aparece", si, C.estimacion) + barra(2, "Si no aparece", no, C.estimacion) + lin([1 + p * k, 20], [1 + p * k, H - 8], C.tinta, 2, 'stroke-dasharray="3 5"'));
    cuenta(c.raiz, `= ${dato(mp, f(p))} × ${dato(ms, f(a))} / (${dato(mp, f(p))} × ${dato(ms, f(a))} + (1 − ${dato(mp, f(p))}) × ${dato(mq, f(b))}) = <b>${fijo(si)}</b>`);
    const sube = si - p, baja = p - no;
    nota.textContent = Math.abs(a - b) < 0.03 ? "La pista aparecería casi igual en los dos casos. No sirve para decidir." : a < b ? "La pista es más probable si la explicación es falsa: encontrarla cuenta en contra." : sube > 0.3 && baja > 0.3 ? "Doblemente decisiva: aparezca o no, cambia lo que se cree." : sube > 0.3 ? "Pistola humeante: encontrarla casi confirma. No encontrarla dice poco." : baja > 0.3 ? "Prueba del aro: encontrarla dice poco. Si falta, la explicación casi se descarta." : "Paja al viento: mueve un poco la opinión hacia un lado o hacia el otro.";
  };
  casos([mp, ms, mq], [["Aro", [0.5, 0.95, 0.6]], ["Pistola humeante", [0.5, 0.3, 0.03]], ["Doblemente decisiva", [0.5, 0.95, 0.05]], ["Paja al viento", [0.5, 0.6, 0.45]]]);
  c.dibuja(pinta);
};

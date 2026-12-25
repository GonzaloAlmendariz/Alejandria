import { azar, fijo, num } from "../comun/numeros";
import { boton, C, casos, circ, cuenta, dato, dice, elige, el, fila, filete, lin, mando, quebrada, real, rec, svg, txt, type Figura, type P2 } from "./kit";
import { conNotas } from "./notas";

const CORTADA = 'stroke-dasharray="7 6"';
const pct = (v: number, d = 0) => `${fijo(100 * v, d)} %`;
type Lienzo = ReturnType<typeof svg>;
const pon = (s: Lienzo, W: number, H: number, d: string, o: Parameters<typeof conNotas>[3]) => { const N = conNotas(W, H, d, o); s.pon(N.W, N.H, N.s); };

/** Doscientas respuestas pasan por los cuatro pasos. */
export const respuestaPasos: Figura = (c) => {
  const p = [0.95, 0.8, 0.95, 0.9], N = ["Comprende", "Recuerda", "Juzga", "Responde"], s = svg(c.raiz, "Respuestas que siguen siendo útiles después de cada paso"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const ms = N.map((t, k) => mando(g, { rotulo: t, min: 0.5, max: 1, paso: 0.05, valor: p[k], formato: (v) => fijo(v, 2), alMover: (v) => { p[k] = v; pinta(); } }));
  casos(ms, [["Caso del ejemplo", [0.95, 0.8, 0.95, 0.9]], ["Período más corto", [0.95, 0.95, 0.95, 0.9]], ["Palabra ambigua", [0.6, 0.8, 0.95, 0.9]]]);
  const pinta = () => {
    const v = [1]; p.forEach((x) => v.push(v.at(-1)! * x));
    const W = s.ancho(), H = 214, w = W / 5, alto = 170, peor = p.indexOf(Math.min(...p));
    const d = v.map((x, k) => rec(k * w + 4, 10, w - 8, alto, C.poblacion, filete) + rec(k * w + 4, 10 + alto * (1 - x), w - 8, alto * x, k === 4 ? C.estimacion : C.muestra) + txt((k + 0.5) * w, 10 + alto - 10, pct(x), { a: "middle", w: 600, color: "#fff" })).join("") + ["200", ...N].map((t, k) => txt((k + 0.5) * w, H - 8, k ? (W < 480 ? t.slice(0, 5) + "." : t) : "Todas", { a: "middle", t: 14 })).join("");
    pon(s, W, H, d, { arriba: [{ q: [(peor + 1.5) * w, 10 + (alto * (1 - v[peor + 1])) / 2], t: "aquí se pierde más" }] });
    nota.textContent = `De 200 respuestas sirven ${Math.round(200 * v[4])}. El paso más débil es "${N[peor].toLowerCase()}", con ${fijo(p[peor], 2)}. ${Math.min(...p) === 1 ? "Los cuatro pasos salen bien siempre, algo que no ocurre en una encuesta real." : `Llevarlo a 1 dejaría el total en ${pct(v[4] / p[peor])}.`}`;
  };
  c.dibuja(pinta);
};

/** Doscientos usuarios, dos opiniones y una sola pregunta. */
export const redaccion: Figura = (c) => {
  let que = "doble", si = 0.5;
  const s = svg(c.raiz, "Doscientos usuarios según su opinión del trato y de la rapidez"), nota = dice(c.raiz);
  elige(c.raiz, [["doble", "Una pregunta doble"], ["dos", "Dos preguntas"]], que, (v) => { que = v; pinta(); });
  mando(el("div", "mandos", "", c.raiz), { rotulo: "Conformes con una sola cosa que dicen que sí", min: 0, max: 1, paso: 0.1, valor: si, formato: (v) => pct(v), alMover: (v) => { si = v; pinta(); } });
  const G: [number, string][] = [[80, "las dos cosas"], [70, "solo el trato"], [10, "solo la rapidez"], [40, "ninguna"]];
  const pinta = () => {
    const W = s.ancho(), col = 40, u = W / col, H = 5 * u + 104; let i = 0, x0 = 0;
    const cen: number[] = [];
    // Cada grupo ocupa columnas completas de cinco personas.
    const d = G.map(([n], k) => { const cols = n / 5, y = Array.from({ length: n }, (_, j) => { const cx = (x0 + Math.floor(j / 5) + 0.5) * u, cy = ((j % 5) + 0.5) * u, dudoso = k === 1 || k === 2, marca = que === "doble" ? k === 0 || (dudoso && (j * 7) % n < si * n) : k < 2; i++; return circ(cx, cy, u * 0.38, marca ? C.muestra : C.poblacion, `stroke="${C.tinta}" stroke-width="1.4"`); }).join(""); cen.push((x0 + cols / 2) * u); x0 += cols; return y; }).join("");
    const t = 0.75, r = 0.45, doble = (80 + 80 * si) / 200, yb = 5 * u + 34, barra = (y: number, v: number, n: string) => rec(0, y, W, 22, C.poblacion, filete) + rec(0, y, W * v, 22, C.estimacion) + txt(8, y + 16, `${n}: ${pct(v)}`, { color: "#fff", w: 600 });
    pon(s, W, que === "doble" ? H - 36 : H, d + (que === "doble" ? barra(yb, doble, "Conformes") : barra(yb, t, "Trato") + barra(yb + 34, r, "Rapidez")), { arriba: [{ q: [cen[0], 0], t: "conformes con las dos" }, { q: [cen[1], 0], t: que === "doble" ? "no saben qué contestar" : "solo con el trato" }, { q: [cen[3], 0], t: "con ninguna" }] });
    nota.textContent = que === "doble" ? `En negro, quienes dicen que sí. Hay 80 personas conformes con una sola cosa, y según cómo resuelvan la duda el resultado va de 40 a 80 %. Ahora da ${pct(doble)} y no dice qué falla.` : `En negro, los conformes con el trato. Con dos preguntas se ve el problema: el trato satisface a ${pct(t)} y la rapidez, a ${pct(r)}.`;
  };
  c.dibuja(pinta);
};

/** Una línea de opiniones partida en casilleros. */
export const escalas: Figura = (c) => {
  let k = 5;
  const r = azar(21), X0 = [...Array(60).keys()].map((i) => (i + r()) / 60), s = svg(c.raiz, "Sesenta opiniones y la opción que elige cada una"), nota = dice(c.raiz);
  const m = mando(el("div", "mandos", "", c.raiz), { rotulo: "Opciones de la escala", letra: "k", min: 2, max: 11, paso: 1, valor: k, alMover: (v) => { k = v; pinta(); } });
  casos([m], [["Sí o no", [2]], ["Cinco opciones", [5]], ["De 0 a 10", [11]]]);
  const pinta = () => {
    const W = s.ancho(), H = 250, X = (v: number) => 12 + v * (W - 24), cae = (v: number) => (Math.min(k - 1, Math.floor(v * k)) + 0.5) / k, r2 = 1 - 1 / k ** 2, ancho = (W - 24) / k, cols = (W - 24) / 10;
    const d = X0.map((v) => lin([X(v), 20], [X(cae(v)), 104], "rgba(22,25,31,.3)", 1)).join("") + lin([12, 14], [W - 12, 14], C.tinta, 1.5) + X0.map((v) => circ(X(v), 14, 5, C.poblacion, `stroke="${C.tinta}" stroke-width="1.6"`)).join("")
      + Array.from({ length: k }, (_, i) => rec(12 + i * ancho + 2, 104, ancho - 4, 30, C.muestra) + txt(12 + (i + 0.5) * ancho, 125, i + 1, { a: "middle", color: "#fff", w: 600 })).join("")
      + Array.from({ length: 10 }, (_, i) => { const kk = i + 2, a = 1 - 1 / kk ** 2, y = 238, h = 70 * a; return rec(12 + i * cols + 3, y - 14 - h, cols - 6, h, kk === k ? C.estimacion : C.poblacion, filete) + txt(12 + (i + 0.5) * cols, y + 6, kk, { a: "middle", t: 14, w: kk === k ? 600 : 500 }); }).join("");
    pon(s, W, H, d, { arriba: [{ q: [X(X0[8]), 10], t: "lo que piensa cada persona" }], abajo: [{ q: [12 + (k - 1.5) * cols, 246], t: "parte de las diferencias que se conserva" }] });
    cuenta(c.raiz, `= 1 − 1/${dato(m, k)}<sup>2</sup> = <b>${fijo(r2, 3)}</b>`);
    nota.textContent = `Con ${k} opciones se conserva el ${fijo(100 * r2, 1)} % de las diferencias. ${k < 11 ? `Una más agregaría ${fijo(100 * (1 / k ** 2 - 1 / (k + 1) ** 2), 1)} puntos.` : "Con cinco ya se conservaba el 96 %."} ${k === 2 ? "Dos personas casi iguales, a cada lado del centro, dan respuestas contrarias." : k > 7 ? "La ganancia es mínima, y la gente duda más entre una opción y la siguiente." : ""}`;
  };
  c.dibuja(pinta);
};

/** Dos versiones contrarias y la gente que dice que sí a las dos. */
export const aquiescencia: Figura = (c) => {
  let a = 0.16, t = 0.57;
  const s = svg(c.raiz, "Porcentaje de acuerdo en cada versión de la frase"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Dicen que sí a todo", min: 0, max: 0.5, paso: 0.01, valor: a, formato: (v) => pct(v), alMover: (v) => { a = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Opinión favorable entre los demás", min: 0, max: 1, paso: 0.01, valor: t, formato: (v) => pct(v), alMover: (v) => { t = v; pinta(); } });
  casos([m1, m2], [["Nadie asiente por costumbre", [0, 0.57]], ["Caso del ejemplo", [0.16, 0.57]], ["Pregunta difícil", [0.35, 0.57]]]);
  const pinta = () => {
    const W = s.ancho(), H = 176, P = a + (1 - a) * t, M = a + (1 - a) * (1 - t), X = (v: number) => v * W, fil = (y: number, v: number, n: string) => txt(0, y - 8, n, { w: 600 }) + rec(0, y, W, 34, C.poblacion, filete) + rec(0, y, X(v), 34, C.muestra) + rec(0, y, X(a), 34, C.estimacion) + txt(Math.max(X(v) - 8, 60), y + 23, pct(v), { a: "end", color: "#fff", w: 600 });
    pon(s, W, H, fil(26, P, '"Atiende bien"') + fil(104, M, '"Atiende mal"') + real([X(t), 18], [X(t), 64], 3) + txt(0, 166, "personas de acuerdo", { t: 14 }), { arriba: [{ q: [X(t), 18], t: "lo que piensa quien sí decide" }], abajo: a > 0.02 ? [{ q: [X(a / 2), 138], t: "en azul, dicen que sí a las dos" }] : undefined });
    nota.textContent = `Los dos porcentajes suman ${pct(P + M)}. ${a > 0 ? `Lo que pasa de 100 es la gente que asiente a todo: ${pct(a)}.` : "Nadie asiente por costumbre, y los dos porcentajes suman 100."} Con una sola versión se publicaría ${pct(P)}, y entre quienes deciden es ${pct(t)}.`;
  };
  c.dibuja(pinta);
};

/** La misma pregunta en dos órdenes, con personas sorteadas. */
export const ordenPreguntas: Figura = (c) => {
  let n = 500, e = 10, sem = 3;
  const NN = [100, 200, 300, 500, 1000, 2000], s = svg(c.raiz, "Resultado de cada versión y diferencia con su intervalo"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  mando(g, { rotulo: "Personas por versión", min: 0, max: 5, paso: 1, valor: 3, formato: (v) => String(NN[v]), alMover: (v) => { n = NN[v]; pinta(); } });
  mando(g, { rotulo: "Efecto real del orden, en puntos", min: 0, max: 20, paso: 1, valor: e, alMover: (v) => { e = v; pinta(); } });
  boton(fila(c.raiz), "Otra encuesta", () => { sem++; pinta(); }, true);
  const pinta = () => {
    const r = azar(sem * 31), saca = (p: number) => { let k = 0; for (let i = 0; i < n; i++) if (r() < p) k++; return k / n; }, p1 = saca(0.48), p2 = saca(0.48 - e / 100), d = 100 * (p1 - p2), mg = 196 * Math.sqrt((p1 * (1 - p1) + p2 * (1 - p2)) / n), W = s.ancho(), H = 200;
    const X = (v: number) => (v / 100) * W, Z = (v: number) => W / 2 + (Math.max(-40, Math.min(40, v)) / 40) * (W / 2 - 6), fil = (y: number, v: number, t: string) => rec(0, y, W, 28, C.poblacion, filete) + rec(0, y, X(100 * v), 28, C.muestra) + txt(8, y + 20, `${t}: ${pct(v)}`, { color: "#fff", w: 600 });
    pon(s, W, H, fil(4, p1, W < 480 ? "Alcalde 1.º" : "Alcalde primero") + fil(42, p2, W < 480 ? "Robos 1.º" : "Robos primero") + txt(0, 100, "Diferencia, en puntos", { w: 600 }) + lin([0, 150], [W, 150], C.tinta, 1.5) + lin([Z(0), 116], [Z(0), 164], C.tinta, 2, CORTADA) + rec(Z(d - mg), 124, Z(d + mg) - Z(d - mg), 18, C.estimacion) + real([Z(e), 118], [Z(e), 148], 3) + [-20, 0, 20].map((v) => txt(Z(v), 184, num(v), { a: "middle" })).join(""), { abajo: [{ q: [Z(e), 150], t: "el efecto real" }, { q: [Z(-18), 150], t: "si el azul toca el cero, no se distingue" }] });
    nota.textContent = `La diferencia observada es ${num(d, 1)} puntos, con un margen de ±${fijo(mg, 1)}. ${Math.abs(d) > mg ? (e ? "El orden influye." : "El orden no influye y esta muestra dice que sí: le pasa a una de cada veinte.") : e ? "Con esta muestra no se distingue del azar, aunque el efecto existe." : "No se distingue del azar, y es lo correcto: aquí el orden no influye."}`;
  };
  c.dibuja(pinta);
};

/** Lo que se cuela y lo que se olvida según el período. */
export const recuerdo: Figura = (c) => {
  let d = 7, t = 1, o = 0.02;
  const s = svg(c.raiz, "Sesgo del resultado según el período de recuerdo"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Período, en días", letra: "d", min: 3, max: 30, paso: 1, valor: d, alMover: (v) => { d = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Días que se cuelan de antes", letra: "τ", min: 0, max: 2, paso: 0.1, valor: t, formato: (v) => fijo(v, 1), alMover: (v) => { t = v; pinta(); } });
  const m3 = mando(g, { rotulo: "Olvido por cada día", letra: "δ", min: 0, max: 0.03, paso: 0.005, valor: o, formato: (v) => `${num(100 * v, 1)} %`, alMover: (v) => { o = v; pinta(); } });
  casos([m1, m2, m3], [["Una semana", [7, 1, 0.02]], ["Diez días", [10, 1, 0.02]], ["Un mes", [30, 1, 0.02]]]);
  const pinta = () => {
    const W = s.ancho(), H = 270, izq = 44, f = (x: number) => t / x - (o * x) / 2, X = (x: number) => izq + ((x - 3) / 27) * (W - izq - 8), Y = (v: number) => 118 - Math.max(-0.5, Math.min(0.7, v)) * 160, b = f(d), xs = [...Array(82).keys()].map((i) => 3 + i / 3), cero = t && o ? Math.sqrt((2 * t) / o) : 0;
    const dib = [-0.4, -0.2, 0, 0.2, 0.4, 0.6].map((v) => lin([izq, Y(v)], [W - 8, Y(v)], v ? "rgba(22,25,31,.2)" : C.real, v ? 1 : 3) + txt(izq - 6, Y(v) + 5, `${v > 0 ? "+" : ""}${num(100 * v)}`, { a: "end", t: 14 })).join("") + quebrada(xs.map((x) => [X(x), Y(t / x)] as P2), C.tinta, 2, CORTADA) + quebrada(xs.map((x) => [X(x), Y((-o * x) / 2)] as P2), C.tinta, 2, CORTADA) + quebrada(xs.map((x) => [X(x), Y(f(x))] as P2), C.estimacion, 5) + lin([X(d), Y(0)], [X(d), Y(b)], C.muestra, 3) + circ(X(d), Y(b), 8, C.muestra, 'stroke="#fff" stroke-width="2"') + [3, 7, 14, 21, 30].map((v) => txt(X(v), H - 32, v, { a: v === 30 ? "end" : "middle" })).join("") + txt((izq + W) / 2, H - 10, "días por los que se pregunta", { a: "middle", t: 14 });
    pon(s, W, H, dib, { ry: "error, en % del valor real", izq, arriba: [t > 0.3 && { q: [X(5), Y(t / 5)], t: "lo que se cuela" }, cero > 3 && cero < 30 && { q: [X(cero), Y(0)], t: "aquí se compensan" }], abajo: [o > 0.004 && { q: [X(24), Y(-o * 12)], t: "lo que se olvida" }] });
    cuenta(c.raiz, `= ${dato(m2, fijo(t, 1))}/${dato(m1, d)} − ${dato(m3, num(o, 3))} × ${dato(m1, d)}/2 = <b>${fijo(b, 3)}</b>`);
    nota.textContent = `Con ${d} días se cuela ${fijo((100 * t) / d, 1)} % y se olvida ${fijo(50 * o * d, 1)} %. ${Math.abs(b) < 0.0005 ? "Los dos errores se compensan." : `Por cada 100 soles reales, la encuesta dice ${fijo(100 * (1 + b), 0)}.`} ${cero ? `El período que los compensa es de ${num(cero, 1)} días.` : "Falta uno de los dos errores, así que nada lo compensa."}`;
  };
  c.dibuja(pinta);
};

/** Probabilidad de ver una falla según cuántas entrevistas se hacen. */
export const cognitiva: Figura = (c) => {
  let n = 15, p = 0.2, q = 0.5;
  const s = svg(c.raiz, "Probabilidad de ver la falla según el número de entrevistas"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Entrevistas", letra: "n", min: 1, max: 60, paso: 1, valor: n, alMover: (v) => { n = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Personas a las que les ocurre", letra: "p", min: 0.02, max: 0.5, paso: 0.01, valor: p, formato: (v) => pct(v), alMover: (v) => { p = v; pinta(); } });
  const m3 = mando(g, { rotulo: "Veces que la notas cuando ocurre", letra: "d", min: 0.1, max: 1, paso: 0.1, valor: q, formato: (v) => pct(v), alMover: (v) => { q = v; pinta(); } });
  casos([m1, m2, m3], [["Falla frecuente", [15, 0.4, 0.5]], ["Caso del ejemplo", [15, 0.2, 0.5]], ["Falla rara", [15, 0.05, 0.5]]]);
  const pinta = () => {
    const W = s.ancho(), H = 250, izq = 46, f = (x: number) => 1 - (1 - p * q) ** x, X = (x: number) => izq + (x / 60) * (W - izq - 10), Y = (v: number) => 200 - v * 185, v = f(n);
    const dib = [0, 0.25, 0.5, 0.75, 1].map((a) => lin([izq, Y(a)], [W - 10, Y(a)], a ? "rgba(22,25,31,.2)" : C.tinta, a ? 1 : 2) + txt(izq - 6, Y(a) + 5, num(100 * a), { a: "end", t: 14 })).join("") + quebrada([...Array(61).keys()].map((x) => [X(x), Y(f(x))] as P2), C.estimacion, 5) + lin([X(n), Y(0)], [X(n), Y(v)], C.tinta, 2, CORTADA) + circ(X(n), Y(v), 8, C.muestra, 'stroke="#fff" stroke-width="2"') + [0, 15, 30, 45, 60].map((x) => txt(X(x), 220, x, { a: x === 60 ? "end" : "middle" })).join("") + txt((izq + W) / 2, 242, "entrevistas", { a: "middle", t: 14 });
    pon(s, W, H, dib, { ry: "% de veces que la ves", izq, arriba: [{ q: [X(n), Y(v)], t: "con estas entrevistas" }] });
    cuenta(c.raiz, `= 1 − (1 − ${dato(m3, fijo(q, 1))} × ${dato(m2, fijo(p, 2))})<sup>${dato(m1, n)}</sup> = <b>${fijo(v, 3)}</b>`);
    const hace = Math.ceil(Math.log(0.2) / Math.log(1 - p * q) - 1e-9);
    nota.textContent = `Una falla que le ocurre al ${pct(p)} de la gente aparece alguna vez con probabilidad ${fijo(v, 2)}. Para verla 8 de cada 10 veces hacen falta ${hace} ${hace === 1 ? "entrevista" : "entrevistas"}. ${hace > 30 ? "Son más de las que se suelen hacer: conviene buscar a las personas con quienes puede fallar." : ""}`;
  };
  c.dibuja(pinta);
};

/** Hasta dónde puede llegar un problema que no apareció. */
export const pruebaPiloto: Figura = (c) => {
  let n = 40;
  const s = svg(c.raiz, "Probabilidad de no ver un problema según a cuánta gente le ocurre"), nota = dice(c.raiz);
  const m = mando(el("div", "mandos", "", c.raiz), { rotulo: "Casos del piloto, todos sin el problema", letra: "n", min: 10, max: 150, paso: 5, valor: n, alMover: (v) => { n = v; pinta(); } });
  casos([m], [["Piloto corto", [10]], ["Caso del ejemplo", [40]], ["Piloto largo", [100]]]);
  const pinta = () => {
    const W = s.ancho(), H = 250, izq = 46, lim = 1 - 0.05 ** (1 / n), X = (p: number) => izq + (p / 0.3) * (W - izq - 10), Y = (v: number) => 200 - v * 185, ps = [...Array(121).keys()].map((i) => (i / 120) * 0.3);
    const dib = rec(izq, 15, X(lim) - izq, 185, C.poblacion) + [0, 0.5, 1].map((a) => lin([izq, Y(a)], [W - 10, Y(a)], a ? "rgba(22,25,31,.2)" : C.tinta, a ? 1 : 2) + txt(izq - 6, Y(a) + 5, num(100 * a), { a: "end", t: 14 })).join("") + lin([izq, Y(0.05)], [W - 10, Y(0.05)], C.tinta, 1.5, CORTADA) + quebrada(ps.map((p) => [X(p), Y((1 - p) ** n)] as P2), C.estimacion, 5) + circ(X(lim), Y(0.05), 8, C.muestra, 'stroke="#fff" stroke-width="2"') + [0, 0.1, 0.2, 0.3].map((p) => txt(X(p), 220, pct(p), { a: p === 0.3 ? "end" : "middle" })).join("") + txt((izq + W) / 2, 242, "gente que tiene el problema", { a: "middle", t: 14 });
    pon(s, W, H, dib, { ry: "% de veces que no aparece", izq, arriba: [{ q: [X(lim * 0.5), Y(0.75)], t: "en blanco, lo que no se puede descartar" }, { q: [Math.max(X(lim), X(0.2)), Y(0.05)], t: "línea del 5 %" }] });
    cuenta(c.raiz, `≈ 3/${dato(m, n)} = <b>${fijo(3 / n, 3)}</b>`);
    nota.textContent = `En ${n} casos nadie tuvo el problema. Todavía podría tenerlo hasta el ${fijo(100 * lim, 1)} % de la gente. La regla del tres da ${fijo(300 / n, 1)} %.`;
  };
  c.dibuja(pinta);
};

/** Acuerdo observado, acuerdo por azar y lo que queda. */
export const kappa: Figura = (c) => {
  let p = 0.25, po = 0.86;
  const s = svg(c.raiz, "Cien respuestas clasificadas por dos personas"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Respuestas que cada quien marca \"sí\"", min: 0.05, max: 0.5, paso: 0.05, valor: p, formato: (v) => pct(v), alMover: (v) => { p = v; pinta(); } });
  const m2 = mando(g, { rotulo: "En cuántas coinciden", min: 0.5, max: 1, paso: 0.02, valor: po, formato: (v) => pct(Math.max(v, 1 - 2 * p)), alMover: (v) => { po = v; pinta(); } });
  casos([m1, m2], [["Mitad y mitad", [0.5, 0.9]], ["Un cuarto de sí", [0.25, 0.86]], ["Categoría rara", [0.05, 0.9]]]);
  const pinta = () => {
    // Si casi nadie marca "sí", tampoco pueden discrepar mucho.
    const o = Math.max(po, 1 - 2 * p), pe = p * p + (1 - p) ** 2, k = (o - pe) / (1 - pe), si = Math.round(100 * (p - (1 - o) / 2)), des = Math.round(100 * (1 - o)), W = s.ancho(), u = Math.min(W / 25, 26), H = 4 * u + 124, X = (v: number) => v * W;
    const d = [...Array(100).keys()].map((i) => { const x = Math.floor(i / 4) * u, y = (i % 4) * u, t = i < si ? 0 : i < si + des ? 1 : 2; return rec(x + 1.5, y + 1.5, u - 3, u - 3, t === 0 ? C.muestra : t === 1 ? C.estimacion : C.poblacion, `stroke="${C.tinta}" stroke-width="1.4"`); }).join("") + txt(0, 4 * u + 34, "Acuerdo", { w: 600 }) + rec(0, 4 * u + 44, W, 30, C.poblacion, filete) + rec(0, 4 * u + 44, X(o), 30, C.muestra) + rec(0, 4 * u + 44, X(pe), 30, C.claro, filete) + txt(8, 4 * u + 65, `por azar ${pct(pe)}`, { w: 600 }) + txt(W, 4 * u + 34, `observado ${pct(o)}`, { a: "end", w: 600 }) + txt(W, 4 * u + 100, "100 %", { a: "end", t: 14 });
    pon(s, W, H, d, { arriba: [{ q: [Math.max(0.5, si / 8) * u, 0], t: si ? "los dos dicen sí" : "ningún sí en común" }, des > 0 && { q: [((si + des / 2) / 4) * u, 0], t: "no coinciden" }, { q: [22 * u, 0], t: "los dos dicen no" }], abajo: [{ q: [X((pe + o) / 2), 4 * u + 76], t: "lo que mejoraron al azar" }] });
    nota.textContent = `Coinciden en ${pct(o)} y por azar coincidirían en ${pct(pe)}. Kappa es ${fijo(k, 2)}. ${p <= 0.1 ? "Con una categoría rara, casi todo el acuerdo sale solo." : k < 0.05 ? "Trabajan igual que dos monedas." : o === 1 ? "No hay ningún desacuerdo." : "Baja la parte de \"sí\" sin tocar el acuerdo y mira cómo cae kappa."}`;
  };
  c.dibuja(pinta);
};

/** El índice y su margen, según el reparto. */
export const nps: Figura = (c) => {
  let p = 0.5, d = 0.2, i = 2;
  const NN = [100, 200, 400, 900, 1600, 3000], s = svg(c.raiz, "Reparto de las respuestas e índice con su intervalo"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Promotores", min: 0.05, max: 0.95, paso: 0.05, valor: p, formato: (v) => pct(v), alMover: (v) => { p = v; if (p + d > 1) { d = Math.round((1 - p) * 100) / 100; m2.pon(d); } pinta(); } });
  const m2 = mando(g, { rotulo: "Detractores", min: 0.05, max: 0.95, paso: 0.05, valor: d, formato: (v) => pct(v), alMover: (v) => { d = v; if (p + d > 1) { p = Math.round((1 - d) * 100) / 100; m1.pon(p); } pinta(); } });
  const m3 = mando(g, { rotulo: "Encuestas", min: 0, max: 5, paso: 1, valor: i, formato: (v) => String(NN[v]), alMover: (v) => { i = v; pinta(); } });
  casos([m1, m2, m3], [["Caso del ejemplo", [0.5, 0.2, 2]], ["Muchos pasivos", [0.35, 0.05, 2]], ["Todos en los extremos", [0.65, 0.35, 2]]]);
  const pinta = () => {
    const n = NN[i], x = 100 * (p - d), v = p + d - (p - d) ** 2, mg = 196 * Math.sqrt(v / n), m0 = 196 * Math.sqrt((p * (1 - p)) / n), W = s.ancho(), X = (a: number) => W / 2 + (Math.max(-100, Math.min(100, a)) / 100) * (W / 2 - 4);
    const dib = rec(0, 4, W * d, 40, C.muestra) + rec(W * d, 4, W * (1 - p - d), 40, C.poblacion) + rec(W * (1 - p), 4, W * p, 40, C.estimacion) + rec(0, 4, W, 40, "none", filete) + txt(8, 30, pct(d), { color: "#fff", w: 600 }) + txt(W - 8, 30, pct(p), { color: "#fff", w: 600, a: "end" }) + (1 - p - d > 0.12 ? txt(W * (d + (1 - p - d) / 2), 30, pct(1 - p - d), { a: "middle", w: 600 }) : "")
      + txt(0, 82, `Índice ${num(x)}, margen ±${fijo(mg, 1)}`, { w: 600 }) + lin([0, 134], [W, 134], C.tinta, 1.5) + rec(X(x - mg), 100, X(x + mg) - X(x - mg), 24, C.estimacion) + lin([X(x), 94], [X(x), 132], C.muestra, 3) + lin([X(x - m0), 96], [X(x - m0), 128], C.tinta, 2) + lin([X(x + m0), 96], [X(x + m0), 128], C.tinta, 2) + [-100, -50, 0, 50, 100].map((a) => txt(X(a), 156, num(a), { a: a === -100 ? "start" : a === 100 ? "end" : "middle" })).join("");
    pon(s, W, 164, dib, { arriba: [{ q: [(W * d) / 2, 2], t: "detractores" }, { q: [W * (1 - p / 2), 2], t: "promotores" }], abajo: [{ q: [X(x + m0), 134], t: "entre marcas, el margen de un solo porcentaje" }] });
    nota.textContent = `Índice de ${num(x)} con ${n} encuestas: el intervalo va de ${num(Math.max(-100, x - mg))} a ${num(Math.min(100, x + mg))}. El porcentaje de promotores tiene un margen de ±${fijo(m0, 1)}, y el índice, ±${fijo(mg, 1)}. ${p + d > 0.95 ? "Sin pasivos, el índice varía más." : p + d < 0.45 ? "Con muchos pasivos varía menos." : ""}`;
  };
  c.dibuja(pinta);
};

/** Efectos de cuatro atributos en una muestra de elecciones. */
export const conjunto: Figura = (c) => {
  let i = 3, sem = 5;
  const NN = [50, 100, 300, 600, 1500], N = ["A 10 minutos", "Medicinas siempre", "Espera corta", "Trato amable"], B = [0.86, 1.3, 1.01, 0.56], s = svg(c.raiz, "Efecto estimado de cada característica, con su intervalo"), nota = dice(c.raiz);
  mando(el("div", "mandos", "", c.raiz), { rotulo: "Personas, con cinco elecciones cada una", min: 0, max: 4, paso: 1, valor: i, formato: (v) => String(NN[v]), alMover: (v) => { i = v; pinta(); } });
  boton(fila(c.raiz), "Otra encuesta", () => { sem++; pinta(); }, true);
  const prob = (z: number) => 1 / (1 + Math.exp(-z));
  /** El efecto real, recorriendo todas las parejas posibles de opciones. */
  const R = B.map((b, k) => { let a = 0; for (let j = 0; j < 128; j++) { let z = 0, q = 0; B.forEach((x, h) => { if (h !== k) { z += ((j >> q++) & 1) * x; z -= ((j >> q++) & 1) * x; } }); z -= ((j >> q) & 1) * b; a += prob(z + b) - prob(z); } return a / 128; });
  const pinta = () => {
    const n = NN[i], r = azar(sem * 47), si = [0, 0, 0, 0], hay = [0, 0, 0, 0]; let tot = 0;
    const D: number[][] = B.map(() => []);
    for (let q = 0; q < n; q++) { const propio = B.map(() => [0, 0, 0, 0]); for (let e = 0; e < 5; e++) { const P = [0, 1].map(() => B.map(() => (r() < 0.5 ? 1 : 0))), z = B.reduce((a, b, k) => a + b * (P[0][k] - P[1][k]), 0), g = r() < prob(z) ? 0 : 1; P.forEach((f, j) => { tot++; f.forEach((x, k) => { const y = g === j ? 1 : 0; if (x) { hay[k]++; si[k] += y; } propio[k][x ? 0 : 1] += y; propio[k][x ? 2 : 3]++; }); }); } B.forEach((_, k) => D[k].push(...propio[k])); }
    const f = B.map((_, k) => { const a = si[k] / hay[k], b = (tot / 2 - si[k]) / (tot - hay[k]); let v = 0; for (let q = 0; q < n; q++) { const [y1, y0, n1, n0] = D[k].slice(4 * q, 4 * q + 4), u = (y1 - a * n1) / hay[k] - (y0 - b * n0) / (tot - hay[k]); v += u * u; } return [100 * (a - b), 196 * Math.sqrt(v)]; });
    const W = s.ancho(), an = W < 520, izq = an ? 6 : 160, X = (v: number) => izq + ((Math.max(-10, Math.min(50, v)) + 10) / 60) * (W - izq - 8), alto = an ? 62 : 46, H = 4 * alto + 30, Y = (k: number) => k * alto + (an ? 38 : 22);
    s.pon(W, H, lin([X(0), 0], [X(0), H - 28], C.tinta, 2, CORTADA) + f.map(([e, mg], k) => txt(an ? 6 : 0, an ? Y(k) - 18 : Y(k) + 5, N[k], { w: 600, halo: C.escena }) + rec(X(e - mg), Y(k) - 8, X(e + mg) - X(e - mg), 16, C.claro, filete) + real([X(100 * R[k]), Y(k) - 13], [X(100 * R[k]), Y(k) + 13], 3) + circ(X(e), Y(k), 7, C.estimacion, 'stroke="#fff" stroke-width="2"')).join("") + [0, 10, 20, 30, 40].map((v) => txt(X(v), H - 6, v ? `+${v}` : 0, { a: "middle" })).join(""));
    const g = f.map(([e]) => e).indexOf(Math.max(...f.map(([e]) => e)));
    nota.textContent = `Puntos que cada característica agrega a la elección, en ${tot} opciones mostradas. En rojo, el efecto real. La que más pesa en esta encuesta es "${N[g].toLowerCase()}", con ${fijo(f[g][0], 0)} puntos y un margen de ±${fijo(f[g][1], 1)}. ${n < 200 ? "Con tan pocas personas el orden puede cambiar de una encuesta a otra." : "Los intervalos ya separan las que pesan más de las que pesan menos."}`;
  };
  c.dibuja(pinta);
};

/** Diferencia entre dos lenguas: opinión y versión. */
export const traduccion: Figura = (c) => {
  let v = 9, o = 6;
  const s = svg(c.raiz, "Diferencia entre dos poblaciones, separada en opinión y versión"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Puntos que cambia la versión", min: 0, max: 20, paso: 1, valor: v, alMover: (x) => { v = x; pinta(); } });
  const m2 = mando(g, { rotulo: "Diferencia real de opinión", min: 0, max: 20, paso: 1, valor: o, alMover: (x) => { o = x; pinta(); } });
  casos([m1, m2], [["Caso del ejemplo", [9, 6]], ["Buena traducción", [1, 6]], ["Solo la traducción", [15, 0]]]);
  const pinta = () => {
    const W = s.ancho(), H = 136, X = (x: number) => (x / 100) * W, q = 60 - o - v, fil = (y: number, a: number, n: string) => txt(0, y - 8, n, { w: 600 }) + rec(0, y, W, 34, C.poblacion, filete) + rec(0, y, X(a), 34, C.muestra) + txt(10, y + 23, `${a} %`, { color: "#fff", w: 600 });
    pon(s, W, H, fil(26, 60, "En castellano") + fil(94, q, "En quechua") + rec(X(q), 94, X(v), 34, C.estimacion) + rec(X(q + v), 94, X(o), 34, C.claro, filete), { abajo: [v > 0 && { q: [X(q + v / 2), 130], t: "la versión" }, o > 0 && { q: [X(q + v + o / 2), 130], t: "la opinión" }] });
    nota.textContent = `La encuesta muestra ${v + o} puntos de diferencia. ${v + o === 0 ? "No hay nada que explicar." : `La versión produce ${v} y la opinión, ${o}. ${v > o ? "La mayor parte de la diferencia viene del cuestionario." : "La mayor parte es una diferencia real."}`} Sin sortear la versión entre personas bilingües, solo se ve la suma.`;
  };
  c.dibuja(pinta);
};

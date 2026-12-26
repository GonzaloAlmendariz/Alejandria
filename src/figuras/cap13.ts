import { azar, fijo, media, normal, num, suma } from "../comun/numeros";
import { apunta, boton, C, casos, circ, dice, el, elige, fila, filete, flechita, lin, mando, quebrada, real, rec, svg, txt, type Figura, type P2 } from "./kit";

const BORDE = 'stroke="#fff" stroke-width="2"', CORTADA = 'stroke-dasharray="8 7"';

/** Cuatro promedios y el contrafactual. */
export const did: Figura = (c) => {
  let c0 = 2, c1 = 5;
  const s = svg(c.raiz, "Dos grupos antes y después, con el camino que habría seguido el grupo con programa"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Cambio sin programa", min: -3, max: 6, paso: 1, valor: c0, alMover: (v) => { c0 = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Cambio con programa", min: -3, max: 9, paso: 1, valor: c1, alMover: (v) => { c1 = v; pinta(); } });
  casos([m1, m2], [["Con efecto", [2, 5]], ["Mismo cambio, sin efecto", [4, 4]], ["Los dos bajan", [-3, -1]]]);
  const pinta = () => {
    const W = s.ancho(), corta = W < 560, H = 320, x0 = 46, x1 = W - 82, Y = (v: number) => H - 78 - ((v - 6) / 14.5) * (H - 94), cf = 10 + c0, f = 10 + c1, z = 12 + c0;
    const sep = (v: number, o: number) => (Math.abs(v - o) < 1.2 ? (v >= o ? -9 : 11) : 0);
    s.pon(W, H, [x0, x1].map((x) => lin([x, 8], [x, H - 30], "rgba(22,25,31,.3)", 1.5)).join("") + lin([x0, Y(10)], [x1, Y(cf)], C.tinta, 3, CORTADA) + quebrada([[x0, Y(12)], [x1, Y(z)]], C.tinta, 3) + quebrada([[x0, Y(10)], [x1, Y(f)]], C.muestra, 5) + (f !== cf ? real([x1, Y(cf)], [x1, Y(f)], 5) : "") + circ(x0, Y(12), 8, C.poblacion, filete) + circ(x1, Y(z), 8, C.poblacion, filete) + circ(x0, Y(10), 8, C.muestra, BORDE) + circ(x1, Y(f), 8, C.muestra, BORDE) + txt(8, Y(12) + 5, 12) + txt(8, Y(10) + 5, 10) + txt(x1 + 16, Y(f) + 5 + sep(f, z), `${f} con`, { w: 600 }) + (f === z ? "" : txt(x1 + 16, Y(z) + 5 + sep(z, f), `${z} sin`)) + txt(x0, H - 10, "antes", { a: "middle" }) + txt(x1, H - 10, "después", { a: "middle" })
      + apunta([x0 + (x1 - x0) * 0.42, H - 48], [x0 + (x1 - x0) * 0.6, Y(10 + c0 * 0.6) + 7], corta ? ["lo que habría pasado"] : ["por aquí habría seguido sin programa"], { debajo: true }) + (f === cf ? "" : apunta([x1 + 38, H - 48], [x1 + 5, Y(Math.min(cf, f)) + (f < cf ? 14 : 4)], ["el efecto"], { debajo: true, curva: 0.2 })));
    nota.textContent = `Negro, el grupo con programa: cambia ${num(c1)}. Blanco, el otro: cambia ${num(c0)}. El efecto es ${num(c1)} − ${c0 < 0 ? `(${num(c0)})` : num(c0)} = ${num(c1 - c0)}.`;
  };
  c.dibuja(pinta);
};

/** Cada persona comparada consigo misma. */
export const panel: Figura = (c) => {
  let t = 0;
  const r = azar(31), P = [...Array(8)].map((_, i) => { const a = 2 + i * 1.7, b = 6 + a * 1.35; return [...Array(4)].map(() => { const d = (r() - 0.5) * 4; return [a + d, b - d * 1 + normal(r) * 0.35]; }); }), T = P.flat(), mx = media(T.map((p) => p[0])), my = media(T.map((p) => p[1])), M = P.map((p) => [media(p.map((q) => q[0])), media(p.map((q) => q[1]))]);
  const s = svg(c.raiz, "Ocho personas medidas cuatro veces: horas de trabajo y ánimo"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  mando(g, { rotulo: "Restar el promedio de cada persona", min: 0, max: 100, paso: 1, valor: 0, formato: (v) => `${v} %`, alMover: (v) => { t = v / 100; pinta(); } });
  const pinta = () => {
    const Q = P.map((p, i) => p.map(([x, y]) => [x - t * (M[i][0] - mx), y - t * (M[i][1] - my)])), F = Q.flat(), b = suma(F.map(([x, y]) => (x - mx) * (y - my))) / suma(F.map(([x]) => (x - mx) ** 2)), W = s.ancho(), corta = W < 560, H = 330, xz = mx + 5 - 2.5 * t, uno = [...Q[2]].sort((a, q) => a[0] - q[0])[0], X = (v: number) => 12 + ((v + 1) / 18) * (W - 24), Y = (v: number) => H - 28 - ((v - 5) / 21) * (H - 78);
    s.pon(W, H, lin([0, H - 26], [W, H - 26]) + Q.map((p) => quebrada([...p].sort((a, q) => a[0] - q[0]).map((q) => [X(q[0]), Y(q[1])] as P2), "rgba(22,25,31,.6)", 2)).join("") + F.map(([x, y]) => circ(X(x), Y(y), 6, C.muestra, BORDE)).join("") + lin([X(mx - (7 - 4 * t)), Y(my - b * (7 - 4 * t))], [X(mx + (7 - 4 * t)), Y(my + b * (7 - 4 * t))], C.estimacion, 5) + txt(W, H - 7, "más horas de trabajo", { a: "end" }) + txt(0, 14, "más ánimo")
      + apunta([4, 52], [X(uno[0]) - 4, Y(uno[1]) - 11], corta ? ["una persona,", "cuatro veces"] : ["una misma persona,", "medida cuatro veces"], { a: "start" }) + apunta([W - 4, H - (corta ? 66 : 74)], [X(xz), Y(my + b * (xz - mx)) + 8], corta ? ["la recta de", "todos juntos"] : ["la recta que sale", "al juntar a todos"], { a: "end", debajo: true, curva: 0.12 }));
    nota.textContent = `Cada línea une las cuatro medidas de una persona. Pendiente azul: ${fijo(b, 2)}. ${t < 0.02 ? "Entre personas, quien trabaja más tiene mejor ánimo. Sin embargo, cada línea baja." : t > 0.98 ? "Cada persona se compara solo consigo misma: cuando trabaja más, su ánimo baja." : "Las líneas se van juntando en un mismo centro."}`;
  };
  c.dibuja(pinta);
};

/** Sesgo cuando las tendencias no son paralelas, en soles o en porcentaje. */
export const paralelas: Figura = (c) => {
  let d = 0, esc = "soles";
  elige(c.raiz, [["soles", "Paralelas en soles"], ["porc", "En porcentaje"]], esc, (v) => { esc = v; pinta(); }, "Supuesto");
  const s = svg(c.raiz, "Ingreso de dos grupos en seis años, con el programa después del cuarto"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  mando(g, { rotulo: "Crecimiento adicional del grupo por año", min: -30, max: 30, paso: 5, valor: d, formato: (v) => `${v < 0 ? "−" : ""}${Math.abs(v)} soles`, alMover: (v) => { d = v; pinta(); } });
  const pinta = () => {
    const N0 = [900, 950, 1000, 1050, 1100, 1150], V = N0.map((v, i) => v - 450 + d * (i - 3)), T = V.map((v, i) => v + (i > 3 ? 60 : 0)), CF = N0.map((v) => (esc === "soles" ? T[3] + v - N0[3] : (T[3] * v) / N0[3])), W = s.ancho(), corta = W < 560, H = 340, X = (i: number) => 14 + (i / 5) * (W - 28), Y = (v: number) => H - 62 - ((v - 430) / 760) * (H - 78), L = (a: number[], de = 0) => a.slice(de).map((v, i) => [X(i + de), Y(v)] as P2);
    const est = T[5] - CF[5], sesgo = est - 60;
    s.pon(W, H, lin([X(3.5), 6], [X(3.5), H - 26], C.tinta, 2, 'stroke-dasharray="3 6"') + txt(X(3.5) - 6, H - 34, "programa", { a: "end" }) + quebrada(L(N0), C.tinta, 3) + L(N0).map((p) => circ(...p, 5, C.poblacion, filete)).join("") + quebrada(L(V, 3), "#fff", 13) + quebrada(L(V, 3), C.real, 10) + quebrada(L(CF, 3), "#fff", 5) + quebrada(L(CF, 3), C.estimacion, 4, CORTADA) + quebrada(L(T), C.muestra, 5) + L(T).map((p) => circ(...p, 6, C.muestra, BORDE)).join("") + ["−4", "−3", "−2", "−1", "0", "1"].map((t, i) => txt(X(i), H - 6, t, { a: i === 0 ? "start" : i === 5 ? "end" : "middle" })).join("")
      + apunta([X(1), Y(800)], [X(1.25), Y((N0[1] * 3 + N0[2]) / 4) + 9], d ? ["antes ya no iban igual"] : ["antes subían igual"], { debajo: true, a: corta ? "start" : "middle", curva: 0.1 }) + flechita([X(1.1) + (corta ? 40 : 0), Y(800) + 8], [X(1.5), Y((V[1] + V[2]) / 2) - 10], -0.1)
      + apunta([W - 4, H - 38], [X(4.6), Y(V[4] * 0.4 + V[5] * 0.6) + 8], corta ? ["sin programa"] : ["el camino sin programa"], { a: "end", debajo: true }));
    nota.textContent = `Rojo, lo que habría pasado de verdad; azul cortado, lo que se supone. El efecto real es 60 y el estimado, ${fijo(est, 0)}. ${Math.abs(sesgo) < 1 ? "El supuesto se cumple y las dos líneas coinciden." : `El sesgo es ${fijo(sesgo, 0)}${esc === "soles" ? ", y ya se veía antes: los dos grupos no iban paralelos." : ". Al pasar a porcentaje cambia el camino supuesto."}`}`;
  };
  c.dibuja(pinta);
};

/** Estudio de eventos con encuestas repetidas. */
export const eventos: Figura = (c) => {
  let pend = 0, sem = 3;
  const EF = [0, 0, 0, 0, 3, 4, 5], K = [-4, -3, -2, -1, 0, 1, 2], s = svg(c.raiz, "Estudio de eventos: siete períodos con sus intervalos"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  mando(g, { rotulo: "Tendencia previa", min: -1.5, max: 1.5, paso: 0.25, valor: 0, formato: (v) => num(v, 2), alMover: (v) => { pend = v; pinta(); } });
  boton(fila(c.raiz), "Otra encuesta", () => { sem++; pinta(); }, true);
  const pinta = () => {
    const r = azar(sem * 71), D = K.map((k, i) => EF[i] + pend * (k + 1) + normal(r) * 0.8), th = D.map((v) => v - D[3]), ee = 1.96 * 0.8 * Math.SQRT2, W = s.ancho(), corta = W < 680, H = 330, X = (i: number) => 40 + (i / 6) * (W - 58), Y = (v: number) => H - 34 - ((v + 8) / 20) * (H - 86), pre = th.slice(0, 3);
    s.pon(W, H, [-5, 0, 5, 10].map((v) => lin([32, Y(v)], [W, Y(v)], C.tinta, v ? 0.8 : 2.4, v ? 'stroke-dasharray="3 6"' : "") + txt(0, Y(v) + 5, String(v).replace("-", "−"))).join("") + lin([X(3.5), 40], [X(3.5), H - 32], C.tinta, 2, 'stroke-dasharray="3 6"') + th.map((v, i) => (i === 3 ? "" : lin([X(i), Y(Math.max(-7.9, v - ee))], [X(i), Y(Math.min(11.9, v + ee))], C.estimacion, 4)) + real([X(i) - 17, Y(EF[i] + pend * K[i] + pend)], [X(i) + 17, Y(EF[i] + pend * K[i] + pend)], 3) + circ(X(i), Y(v), 7, i === 3 ? "#fff" : C.estimacion, i === 3 ? filete : BORDE)).join("") + K.map((k, i) => txt(X(i), H - 8, String(k).replace("-", "−"), { a: "middle" })).join("")
      + apunta([X(2.45), 18], [X(3) - 4, Y(0) - 11], corta ? ["referencia"] : ["la referencia, siempre en cero"], { curva: 0.06 }) + apunta([W - 2, 18], [X(5), Y(Math.min(11.9, th[5] + ee)) - 5], corta ? ["margen de error"] : ["la línea es el margen de error"], { a: "end" }));
    nota.textContent = `Rojo, el valor real de cada período. ${pend ? "La pendiente ya estaba antes del programa y sigue después. No es parte del efecto." : pre.every((v) => v > 0.4) ? "Los tres previos salieron arriba, juntos: fue la referencia, que salió baja." : pre.every((v) => v < -0.4) ? "Los tres previos salieron abajo, juntos: fue la referencia, que salió alta." : "Antes, alrededor de cero. Después, un efecto que crece."}`;
  };
  c.dibuja(pinta);
};

/** Dos manzanas en tres años: comparación permitida y prohibida. */
export const prohibidas: Figura = (c) => {
  let b = 6, que = "si";
  elige(c.raiz, [["si", "Permitida"], ["no", "Prohibida"]], que, (v) => { que = v; pinta(); }, "Comparación");
  const s = svg(c.raiz, "Dos manzanas en tres años"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  mando(g, { rotulo: "Efecto en la temprana, segundo año", min: 0, max: 12, paso: 1, valor: b, alMover: (v) => { b = v; pinta(); } });
  const pinta = () => {
    const E = [10, 13, 12 + b], L = [10, 11, 14], W = s.ancho(), corta = W < 560, H = 340, X = (i: number) => 24 + (i / 2) * (W - 108), Y = (v: number) => H - 74 - ((v - 9) / 15.5) * (H - 90), p = que === "si" ? 0 : 1, prohi = 2 - (b - 2), tot = (2 + prohi) / 2, P = (a: number[]) => a.map((v, i) => [X(i), Y(v)] as P2), sep = Math.abs(E[2] - L[2]) < 1.6 ? (E[2] >= L[2] ? -9 : 10) : 0;
    s.pon(W, H, rec(X(p) - 14, 4, X(1) - X(0) + 28, H - 34, "rgba(255,255,255,.35)") + quebrada(P([10, 11, 12]), C.tinta, 2, CORTADA) + quebrada(P(E), "rgba(22,25,31,.35)", 3) + quebrada(P(L), "rgba(22,25,31,.35)", 3) + lin([X(p), Y(E[p])], [X(p + 1), Y(E[p + 1])], C.muestra, 6) + lin([X(p), Y(L[p])], [X(p + 1), Y(L[p + 1])], C.estimacion, 6) + E.map((v, i) => circ(X(i), Y(v), 8, i ? C.muestra : C.poblacion, i ? BORDE : filete)).join("") + L.map((v, i) => circ(X(i), Y(v), i ? 8 : 5, i === 2 ? C.estimacion : C.poblacion, i === 2 ? BORDE : filete)).join("") + txt(X(2) + 14, Y(E[2]) + 5 + sep, "temprana", { w: 600 }) + txt(X(2) + 14, Y(L[2]) + 5 - sep, "tardía", { w: 600, color: C.estimacion }) + ["año 1", "año 2", "año 3"].map((t, i) => txt(X(i), H - 8, t, { a: i ? "middle" : "start" })).join("")
      + apunta([X(0) - 6, 28], [X(p + 0.5), Y((E[p] + E[p + 1]) / 2) - 9], p ? (corta ? ["ya recibía"] : ["esta ya recibía:", "no sirve de control"]) : ["esta recibe"], { a: "start" }) + apunta([X(p + 0.5) - (p ? 30 : 0), H - 38], [X(p + 0.5), Y((L[p] + L[p + 1]) / 2) + 9], p ? ["esta recién recibe"] : ["esta todavía no"], { debajo: true, curva: 0.08 }));
    const cE = E[p + 1] - E[p], cL = L[p + 1] - L[p];
    nota.textContent = `Los círculos llenos ya tienen programa. ${que === "si" ? `La temprana sube ${cE} y la tardía, sin programa, ${cL}. Da 2, el efecto correcto.` : `La tardía sube ${cL}. Se compara con la temprana, que ya recibió y cambia ${num(cE)}. Da ${num(prohi)}, y el efecto real es 2.`} La regresión promedia las dos: ${num(tot)}. Los efectos reales son 2, ${b} y 2.`;
  };
  c.dibuja(pinta);
};

/** Pesos sobre tres donantes para copiar el pasado. */
export const sintetico: Figura = (c) => {
  const R = [20, 22, 25, 24, 23], D = [[10, 14, 20, 22, 26], [30, 30, 30, 32, 32], [12, 13, 13, 14, 14]], w = [1, 1, 1];
  const s = svg(c.raiz, "La región, tres donantes y la región sintética"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const M = ["A", "B", "C"].map((n, j) => mando(g, { rotulo: `Donante ${n}`, min: 0, max: 10, paso: 1, valor: w[j], alMover: (v) => { w[j] = v; pinta(); } }));
  boton(fila(c.raiz), "Usar los mejores pesos", () => { [5, 5, 0].forEach((v, j) => { w[j] = v; M[j].pon(v); }); pinta(); });
  const pinta = () => {
    const t = suma(w), q = t ? w.map((v) => v / t) : [0, 0, 0], S = R.map((_, i) => suma(q.map((v, j) => v * D[j][i]))), W = s.ancho(), corta = W < 560, H = 320, X = (i: number) => 26 + (i / 4) * (W - 52), Y = (v: number) => H - 28 - ((v - 6) / 28) * (H - 40), P = (a: number[]) => a.map((v, i) => [X(i), Y(v)] as P2), err = Math.sqrt(media(R.slice(0, 3).map((v, i) => (v - S[i]) ** 2)));
    s.pon(W, H, lin([X(2.5), 6], [X(2.5), H - 26], C.tinta, 2, 'stroke-dasharray="3 6"') + D.map((d, j) => quebrada(P(d), C.poblacion, 1 + 5 * q[j]) + txt(4, Y(d[0]) + (j === 0 ? 14 : j === 2 ? -4 : 5), "ABC"[j], { w: 600 })).join("") + (t ? quebrada(P(S), C.estimacion, 5, CORTADA) : "") + quebrada(P(R), C.muestra, 5) + P(R).map((p) => circ(...p, 6, C.muestra, BORDE)).join("") + [1, 2, 3, 4, 5].map((v, i) => txt(X(i), H - 6, `año ${v}`, { a: i === 0 ? "start" : i === 4 ? "end" : "middle" })).join("")
      + apunta([X(1) - (corta ? 10 : 0), Y(27.6)], [X(1), Y(R[1]) - 10], corta ? ["aquí, juntas"] : ["aquí las dos deben ir juntas"], { curva: 0.05 }) + (err < 0.3 ? apunta([X(4), Y(17.4)], [X(4) - 4, Y((R[4] + S[4]) / 2) + 4], corta ? ["la brecha"] : ["la brecha: el efecto"], { a: "end", debajo: true }) : ""));
    nota.textContent = !t ? "Asigna peso al menos a un donante." : `Negro, la región con la política; azul, la sintética. Pesos: ${q.map((v) => fijo(v, 2)).join(", ")}. Antes de la política se aparta ${fijo(err, 1)} en promedio. ${err < 0.3 ? `Reproduce bien el pasado. Las brechas posteriores son ${fijo(R[3] - S[3], 1)} y ${fijo(R[4] - S[4], 1)}.` : "Todavía no reproduce el pasado: la brecha posterior no se puede interpretar."}`;
  };
  c.dibuja(pinta);
};

/** El intervalo que crece con el desvío permitido. */
export const aguanta: Figura = (c) => {
  let ef = 5, sal = 2, m = 1;
  const s = svg(c.raiz, "Intervalo del efecto según el desvío de la tendencia"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  mando(g, { rotulo: "Desvío, en veces el mayor salto previo", min: 0, max: 3, paso: 0.1, valor: m, formato: (v) => fijo(v, 1), alMover: (v) => { m = v; pinta(); } });
  mando(g, { rotulo: "Efecto estimado", min: 1, max: 9, paso: 0.5, valor: ef, formato: (v) => num(v, 1), alMover: (v) => { ef = v; pinta(); } });
  mando(g, { rotulo: "Mayor salto previo", min: 0.5, max: 4, paso: 0.5, valor: sal, formato: (v) => num(v, 1), alMover: (v) => { sal = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), corta = W < 560, H = 310, X = (v: number) => 34 + (v / 3) * (W - 48), Y = (v: number) => H - 30 - ((v + 12) / 36) * (H - 38), k = (x: number) => 1.96 + x * sal, q = (ef - 1.96) / sal, lo = ef - k(m), hi = ef + k(m);
    s.pon(W, H, `<polygon points="${[[X(0), Y(ef - k(0))], [X(3), Y(ef - k(3))], [X(3), Y(ef + k(3))], [X(0), Y(ef + k(0))]].map((p) => p.map((v) => Math.round(v * 10) / 10).join(",")).join(" ")}" fill="rgba(255,255,255,.4)"/>` + lin([34, Y(0)], [W, Y(0)], C.tinta, 2.4) + [-10, 0, 10, 20].map((v) => txt(0, Y(v) + 5, String(v).replace("-", "−"))).join("") + (q > 0 && q < 3 ? circ(X(q), Y(0), 9, C.muestra, BORDE) : "") + lin([X(m), Y(lo)], [X(m), Y(hi)], C.estimacion, 6) + circ(X(m), Y(ef), 8, C.estimacion, BORDE) + [0, 1, 2, 3].map((v) => txt(X(v), H - 6, v, { a: v === 3 ? "end" : "middle" })).join("")
      + apunta([X(1.75), Y(21)], [X(2.2), Y(ef + k(2.2)) - 4], corta ? ["más desvío, más ancho"] : ["mientras más se desvía, más ancho"]) + (q > 0 && q < 3 ? apunta([Math.max(X(q) - 40, corta ? 110 : 160), Y(-9.5)], [X(q) - 2, Y(0) + 13], corta ? ["aquí toca el cero"] : ["el quiebre: aquí toca el cero"], { debajo: true, curva: 0.1 }) : ""));
    nota.textContent = `Si la tendencia se desvió hasta ${fijo(m, 1)} veces el mayor salto previo, el efecto está entre ${fijo(lo, 1)} y ${fijo(hi, 1)}. ${q > 0 ? `Incluye el cero desde ${fijo(q, 2)}: ese es el valor de quiebre.` : "Ni siquiera sin desvío se distingue de cero."}`;
  };
  c.dibuja(pinta);
};

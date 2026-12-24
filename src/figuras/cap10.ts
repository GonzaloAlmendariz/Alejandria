import { azar, fijo, media, normal, num, sortea, suma, type Azar } from "../comun/numeros";
import { ciudad3d, DISTRITOS, MU, PARADAS } from "./ciudad3d";
import { apunta, boton, C, casos, circ, dice, el, elige, fila, filete, lin, mando, montana, quebrada, real, rec, svg, txt, type Figura, type P2 } from "./kit";

/** Deja sitio arriba para las notas a mano. */
const baja = (alto: number, d: string) => `<g transform="translate(0 ${alto})">${d}</g>`;
const miles = (v: number) => String(Math.round(v)).replace(/\B(?=(\d{3})+$)/g, " ");

/** Error y margen publicado de una encuesta voluntaria. */
export const malElegidos: Figura = (c) => {
  let i = 3, r = 0.005;
  const NN = [1000, 2500, 5000, 10000, 25000, 100000, 500000, 2000000, 5000000, 10000000], N = 25e6, s = svg(c.raiz, "Resultado de la encuesta voluntaria y valor real"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Respuestas", min: 0, max: NN.length - 1, paso: 1, valor: i, formato: (v) => miles(NN[v]), alMover: (v) => { i = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Relación entre participar y opinar", min: 0, max: 0.02, paso: 0.001, valor: r, formato: (v) => fijo(v, 3), alMover: (v) => { r = v; pinta(); } });
  casos([m1, m2], [["Selección al azar", [3, 0]], ["Participan más los de una opinión", [3, 0.005]], ["Diez millones y casi sin sesgo", [9, 0.001]]]);
  const pinta = () => {
    const n = NN[i], f = n / N, d = r * Math.sqrt((1 - f) / f) * 50, est = Math.min(100, 50 + d), m = 98 / Math.sqrt(n), ne = r ? f / (1 - f) / r ** 2 : Infinity, W = s.ancho(), H = 200, X = (v: number) => 14 + ((v - 40) / 60) * (W - 28), u = Math.min(9, W / 60), nq = Math.min(300, Math.round(ne));
    const cuadros = ne < 301 ? [...Array(nq).keys()].map((k) => rec((k % 50) * u, 116 + Math.floor(k / 50) * u, u - 1.5, u - 1.5, C.muestra)).join("") : txt(0, 134, ne > n ? "igual que un sorteo del mismo tamaño" : `${miles(ne)} personas sorteadas`, { w: 600 });
    s.pon(W, H + 24, baja(24, lin([0, 50], [W, 50]) + rec(X(Math.max(40, est - m)), 38, Math.max(3, X(Math.min(100, est + m)) - X(Math.max(40, est - m))), 24, C.estimacion) + real([X(50), 24], [X(50), 74], 3) + [40, 50, 60, 70, 80, 90, 100].map((v) => txt(X(v), 90, v, { a: v === 40 ? "start" : v === 100 ? "end" : "middle" })).join("") + cuadros + (ne < 301 ? txt(0, 190, nq === 1 ? "equivale a una persona sorteada" : `equivalen a ${nq} personas sorteadas`, { w: 600 }) : ""))
      + apunta([2, 16], [X(50) - 2, 44], ["el valor real"], { a: "start" }) + apunta([Math.max(Math.min(W - 86, X(est) + 70), 236), 16], [X(est) + (X(est) > W - 100 ? -3 : 3), 58], ["lo que se publicaría,", "con su margen"], { curva: X(est) + 70 > 236 ? -0.1 : 0.1 }));
    nota.textContent = `El valor real es 50 %. Con ${miles(n)} respuestas sale ${fijo(est, 1)} %, y el margen de la fórmula sería ±${num(m, 1)}. ${r === 0 ? "Sin ninguna relación, el resultado acierta. Solo una muestra aleatoria lo garantiza por diseño." : d > m ? "El intervalo publicado no contiene el valor real." : "El error todavía cabe en el margen."} La población es de 25 millones.`;
  };
  c.dibuja(pinta);
};

/** Cuotas por distrito: sorteo contra comodidad. */
export const cuotas: Figura = (c) => {
  let que = "cuota", sem = 1;
  const Y = PARADAS.mezclados, F: Record<string, (r: Azar) => number[]> = {
    sorteo: (r) => DISTRITOS.flatMap((d) => sortea(d, 25, r)),
    // Quien busca a mano prueba tres puertas y se queda con el hogar de menor gasto, que está más en casa.
    cuota: (r) => DISTRITOS.flatMap((d) => { const z = sortea(d, 75, r); return [...Array(25).keys()].map((k) => z.slice(3 * k, 3 * k + 3).reduce((a, b) => (r() < 0.5 ? a : Y[b] < Y[a] ? b : a))); }),
  };
  elige(c.raiz, [["cuota", "Cuotas: los que están en casa"], ["sorteo", "Sorteo en cada distrito"]], que, (v) => { que = v; pinta(); });
  const ciudad = ciudad3d(c, "En negro, los hogares entrevistados, 25 en cada distrito."), s = svg(c.raiz, "Promedios de 500 encuestas"), nota = dice(c.raiz);
  boton(fila(c.raiz), "Otra encuesta", () => { sem++; pinta(); }, true);
  const pinta = () => {
    const r = azar(15), v = [...Array(500)].map(() => media(F[que](r).map((k) => Y[k]))), z = F[que](azar(sem * 23)), W = s.ancho(), H = 170, lo = 14, hi = 27, X = (x: number) => ((x - lo) / (hi - lo)) * W;
    ciudad.pon(z, Y);
    const m5 = media(v);
    s.pon(W, H + 40, baja(40, montana(v, { w: W, h: H, lo, hi, casillas: Math.round(W / 7), minimo: 60 }) + lin([0, H - 28], [W, H - 28]) + real([X(MU), 18], [X(MU), H - 28], 3) + [15, 20, 25].map((x) => txt(X(x), H - 6, x, { a: "middle" })).join(""))
      + apunta([2, 16], [X(m5) - (que === "sorteo" ? 14 : 0), 62], ["500 encuestas así"], { a: "start", curva: que === "sorteo" ? 0.06 : -0.12 }) + apunta([W - 2, 16], [X(MU) + 6, 66], ["el valor real"], { a: "end", curva: -0.08 }));
    nota.textContent = `Son 25 hogares por distrito en los dos planes. Esta encuesta da ${fijo(media(z.map((k) => Y[k])), 1)}; en promedio dan ${fijo(media(v), 1)}, y el real es ${fijo(MU, 1)}. ${que === "cuota" ? "La muestra coincide por distrito y se equivoca igual. Quien más gasta pasa menos tiempo en casa, y nadie lo nota en la tabla de cuotas." : "Dentro de cada distrito eligió el azar, y los promedios rodean al valor real."}`;
  };
  c.dibuja(pinta);
};

/** Error de la mezcla según el peso del panel. */
export const combinar: Figura = (c) => {
  let l = 0.96, b = 4;
  const s = svg(c.raiz, "Error total según el peso del panel"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const ml = mando(g, { rotulo: "Peso del panel", min: 0, max: 1, paso: 0.01, valor: l, formato: (v) => fijo(v, 2), alMover: (v) => { l = v; pinta(); } });
  mando(g, { rotulo: "Sesgo del panel, en puntos", min: 0, max: 8, paso: 0.5, valor: b, formato: (v) => num(v, 1), alMover: (v) => { b = v; pinta(); } });
  const mejor = () => 6.25 / (6.25 + 0.25 + b * b);
  boton(fila(c.raiz), "Ir al mejor peso", () => { l = Math.round(mejor() * 100) / 100; ml.pon(l); pinta(); });
  const pinta = () => {
    const f = (x: number) => Math.sqrt((1 - x) ** 2 * 6.25 + x * x * (0.25 + b * b)), W = s.ancho(), H = 240, pie = H - 30, my = Math.max(3, f(1)) * 1.08, X = (x: number) => 10 + x * (W - 20), Y = (v: number) => pie - (v / my) * (pie - 34);
    const me = mejor(), fy = Y(f(me)), abajo = pie - fy > 64, tx = Math.max(100, Math.min(W - 100, X(me) + 50));
    s.pon(W, H + 40, baja(40, lin([X(0), Y(2.5)], [X(1), Y(2.5)], C.tinta, 1.5, 'stroke-dasharray="7 6"') + quebrada([...Array(101).keys()].map((k) => [X(k / 100), Y(f(k / 100))] as P2), C.estimacion, 5) + circ(X(l), Y(f(l)), 9, C.muestra, 'stroke="#fff" stroke-width="2"') + lin([0, pie], [W, pie]) + txt(X(0), H - 8, "solo la sorteada") + txt(X(1), H - 8, "solo el panel", { a: "end" }) + txt(0, 18, "error total (raíz del ECM)", { w: 600 })
      + apunta([tx, abajo ? pie - 12 : fy - 62], [X(me), fy + (abajo ? 9 : -9)], ["aquí se equivoca menos"], { debajo: abajo }))
      + (me < 0.7 ? apunta([W - 2, 16], [X(0.96), Y(f(0.96)) + 26], ["juntar todo sin más"], { a: "end" }) : ""));
    nota.textContent = `400 sorteados, con error estándar de 2.5, y un panel de 10 000 con error de 0.5. Dándole al panel ${Math.round(l * 100)} % del peso, el error total es ${fijo(f(l), 2)}. El mejor peso es ${fijo(mejor(), 2)} y da ${fijo(f(mejor()), 2)}. ${Math.abs(l - 0.96) < 0.011 ? "Juntar las dos bases y promediar equivale a este peso." : f(l) > 2.5 ? "Es peor que usar solo la muestra sorteada." : "Es mejor que usar solo la muestra sorteada."}`;
  };
  c.dibuja(pinta);
};

/** Una cadena de referidos que camina por una red. */
export const referidos: Figura = (c) => {
  const r0 = azar(87), n = 64, P = [...Array(n)].map((_, i) => ({ x: ((i % 8) + 0.5 + (r0() - 0.5) * 0.7) / 8, y: (Math.floor(i / 8) + 0.5 + (r0() - 0.5) * 0.7) / 8, g: Math.exp(0.5 * normal(r0)) })), V: Set<number>[] = P.map(() => new Set());
  for (let i = 0; i < n; i++) for (let j = 0; j < i; j++) { const d = Math.hypot(P[i].x - P[j].x, P[i].y - P[j].y); if (d < 0.13 * (P[i].g + P[j].g) / 1.6) { V[i].add(j); V[j].add(i); } }
  for (let i = 0; i < n; i++) if (V[i].size < 2) { const o = [...P.keys()].filter((j) => j !== i).sort((a, b) => Math.hypot(P[i].x - P[a].x, P[i].y - P[a].y) - Math.hypot(P[i].x - P[b].x, P[i].y - P[b].y)); for (const j of o.slice(0, 2)) { V[i].add(j); V[j].add(i); } }
  const gr = V.map((v) => v.size), med = [...gr].sort((a, b) => a - b)[n / 2], y = gr.map((d) => (r0() < (d < med ? 0.75 : 0.25) ? 1 : 0)), re = media(y);
  let cad = [27];
  const r = azar(9), s = svg(c.raiz, "Red de 64 personas; el camino negro es la cadena de referidos"), nota = dice(c.raiz), f = fila(c.raiz);
  const anda = (k: number) => { while (k--) { const v = [...V[cad.at(-1)!]]; cad.push(v[Math.floor(r() * v.length)]); } pinta(); };
  boton(f, "Traer a uno más", () => anda(1), true); boton(f, "Traer a 25", () => anda(25)); boton(f, "Otra cadena", () => { cad = [Math.floor(r() * n)]; pinta(); });
  const pinta = () => {
    const W = s.ancho(), H = Math.min(360, W * 0.95), X = (i: number): P2 => [10 + P[i].x * (W - 20), 10 + P[i].y * (H - 20)], vis = new Map<number, number>(); cad.forEach((i) => vis.set(i, (vis.get(i) ?? 0) + 1));
    const mas = gr.indexOf(Math.max(...gr)), semi = X(cad[0]), G = X(mas);
    s.pon(W, H + 80, baja(38, V.map((v, i) => [...v].filter((j) => j < i).map((j) => lin(X(i), X(j), "rgba(22,25,31,.22)", 1.2)).join("")).join("") + quebrada(cad.slice(-26).map(X), C.muestra, 3) + P.map((_, i) => (vis.has(i) ? circ(...X(i), 8 + gr[i] * 0.55, C.escena, `stroke="${C.tinta}" stroke-width="2.5"`) : "") + circ(...X(i), 4 + gr[i] * 0.55, y[i] ? C.muestra : C.poblacion, filete)).join(""))
      + apunta([2, 16], [semi[0] - 4, semi[1] + 28], ["la semilla"], { a: "start" }) + apunta([W - 2, H + 72], [G[0] + 3, G[1] + 40 + 4 + gr[mas] * 0.55], ["conoce a muchos: sale más"], { a: "end", debajo: true }));
    const cr = media(cad.map((i) => y[i])), po = suma(cad.map((i) => y[i] / gr[i])) / suma(cad.map((i) => 1 / gr[i]));
    nota.textContent = `En negro, quienes dicen que sí; más grande es quien conoce a más gente. El aro marca a los entrevistados. ${cad.length === 1 ? "Una entrevista, la semilla" : `${cad.length} entrevistas, con ${vis.size} personas distintas`}. Crudo: ${fijo(cr * 100, 0)} %. Con peso inverso a los contactos: ${fijo(po * 100, 0)} %. Real: ${fijo(re * 100, 0)} %. ${cad.length < 20 ? "La cadena todavía habla de la zona donde empezó." : cad.length < 80 ? "Ya recorrió parte de la red, y aún salta bastante." : "Con una cadena larga, el corregido se acerca y el crudo se queda corrido."}`;
  };
  c.dibuja(pinta);
};

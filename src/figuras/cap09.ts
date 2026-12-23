import { azar, fijo, media, normal, num, Phi, S2, suma, Sxy } from "../comun/numeros";
import { boton, C, circ, dice, el, elige, fila, filete, lin, mando, pol, real, rec, svg, txt, type Figura } from "./kit";

const signo = (v: number, d = 1) => `${v > 0 ? "+" : ""}${num(v, d)}`;

/** Sesgo y error estándar como catetos. */
export const trianguloEcm: Figura = (c) => {
  let i = 1, b = 5;
  const NN = [300, 600, 1200, 2400, 5000, 10000], s = svg(c.raiz, "Triángulo: el sesgo es un lado, el error estándar el otro y el error total el más largo"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  mando(g, { rotulo: "Encuestas", min: 0, max: 5, paso: 1, valor: i, formato: (v) => String(NN[v]), alMover: (v) => { i = v; pinta(); } });
  mando(g, { rotulo: "Sesgo, en puntos", min: 0, max: 6, paso: 0.5, valor: b, formato: (v) => num(v, 1), alMover: (v) => { b = v; pinta(); } });
  const pinta = () => {
    const se = 50 / Math.sqrt(NN[i]), t = Math.hypot(se, b), W = s.ancho(), u = Math.min(70, (W - 40) / 6.4), H = 3 * u + 76, x0 = 14, y0 = H - 40, x1 = x0 + b * u, y1 = y0 - se * u, k = b ? b / se : 0, cob = Phi(1.96 - k) - Phi(-1.96 - k);
    s.pon(W, H, (b ? pol([[x0, y0], [x1, y0], [x1, y1]], "rgba(255,255,255,.5)") : "") + lin([x0, y0], [x1, y0], C.muestra, 6) + lin([x1, y0], [x1, y1], C.poblacion, 6) + lin([x0, y0], [x1, y1], C.estimacion, 6) + txt(x0, y0 + 26, `sesgo ${num(b, 1)}`, { w: 600 }) + txt(Math.min(x1 + 8, W - 4), y1 - 12, `error estándar ${fijo(se, 2)}`, { a: x1 > W * 0.6 ? "end" : "start", w: 600 }) + txt(x0, 20, `error total típico ${fijo(t, 2)}`, { w: 600 }));
    nota.textContent = `Con ${NN[i]} encuestas, el lado largo mide ${fijo(t, 2)}. El intervalo del 95 % atrapa el valor real el ${num(cob * 100, 1)} % de las veces. ${b === 0 ? "Sin sesgo, todo el error se encoge con la muestra." : k > 3 ? "El intervalo quedó angosto alrededor de un valor equivocado." : "Más encuestas achican un solo lado."}`;
  };
  c.dibuja(pinta);
};

/** El recorrido del valor real al resultado. */
export const errorTotal: Figura = (c) => {
  const e = [2, -1, -4, -3, 3], N = ["Lista", "Sorteo", "No contestan", "Respuesta", "Pesos"], s = svg(c.raiz, "Cómo cambia el número en cada paso, desde el valor real hasta el informe"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  N.forEach((t, k) => mando(g, { rotulo: t, min: -6, max: 6, paso: 1, valor: e[k], formato: (v) => signo(v), alMover: (v) => { e[k] = v; pinta(); } }));
  const pinta = () => {
    const W = s.ancho(), H = 260, w = W / 6, v = [60]; e.forEach((x) => v.push(v.at(-1)! + x));
    const lo = Math.min(50, ...v) - 3, hi = Math.max(70, ...v) + 3, Y = (x: number) => 20 + ((hi - x) / (hi - lo)) * (H - 66);
    s.pon(W, H, real([0, Y(60)], [W, Y(60)], 3) + v.map((x, k) => (k ? lin([(k - 0.5) * w, Y(v[k - 1])], [(k + 0.5) * w, Y(x)], C.tinta, 2) : "")).join("") + v.map((x, k) => circ((k + 0.5) * w, Y(x), k === 5 ? 11 : 8, k === 0 ? C.real : k === 5 ? C.estimacion : C.poblacion, filete) + txt((k + 0.5) * w, Y(x) + (k && x < v[k - 1] ? 28 : -16), num(x), { a: "middle", w: 600, halo: C.escena })).join("") + ["real", "lista", "sorteo", W > 460 ? "contestan" : "contest.", W > 460 ? "respuesta" : "resp.", "pesos"].map((t, k) => txt((k + 0.5) * w, H - 8, t, { a: "middle", t: 14 })).join(""));
    const t = suma(e), abs = suma(e.map(Math.abs));
    nota.textContent = `El informe dice ${num(v[5])} % y el valor real es 60 %. Los pasos suman ${e.map((x) => signo(x)).join(", ")}: ${signo(t)}. ${t === 0 && abs > 0 ? "Salió exacto por casualidad: los errores se taparon entre sí." : abs > Math.abs(t) ? `En el camino se movió ${num(abs)} puntos, y una parte se tapó.` : abs ? "Todos empujan hacia el mismo lado." : "Una encuesta sin errores. No existe."}`;
  };
  c.dibuja(pinta);
};

/** Una nube medida con ruido. */
export const fiabilidad: Figura = (c) => {
  let r = 0.5, k = 1;
  const q = azar(52), P = [...Array(240)].map(() => { const a = normal(q), b = 0.6 * a + 0.8 * normal(q); return { a, b, ea: [...Array(8)].map(() => normal(q)), eb: [...Array(8)].map(() => normal(q)) }; });
  const s = svg(c.raiz, "240 personas según dos medidas"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  mando(g, { rotulo: "Fiabilidad de cada pregunta", min: 0.1, max: 1, paso: 0.05, valor: r, formato: (v) => fijo(v, 2), alMover: (v) => { r = v; pinta(); } });
  mando(g, { rotulo: "Preguntas que promedias", min: 1, max: 8, paso: 1, valor: k, alMover: (v) => { k = v; pinta(); } });
  const pinta = () => {
    const sd = Math.sqrt((1 - r) / r), X = P.map((p) => p.a + sd * media(p.ea.slice(0, k))), Y = P.map((p) => p.b + sd * media(p.eb.slice(0, k))), rk = (k * r) / (1 + (k - 1) * r), cor = Sxy(X, Y) / Math.sqrt(S2(X) * S2(Y)), W = s.ancho(), H = Math.min(320, W * 0.8), esc = Math.min(W, H) / 9 , x = (v: number) => W / 2 + Math.max(-W / 2 + 6, Math.min(W / 2 - 6, v * esc)), y = (v: number) => H / 2 - Math.max(-H / 2 + 6, Math.min(H / 2 - 6, v * esc));
    s.pon(W, H, lin([0, H / 2], [W, H / 2], C.tinta, 1) + lin([W / 2, 0], [W / 2, H], C.tinta, 1) + P.map((p, i) => lin([x(p.a), y(p.b)], [x(X[i]), y(Y[i])], "rgba(22,25,31,.16)", 1)).join("") + P.map((_, i) => circ(x(X[i]), y(Y[i]), 4, C.muestra)).join(""));
    nota.textContent = `La correlación verdadera es 0.60. Con ${k === 1 ? "una pregunta" : `${k} preguntas`} por tema, la fiabilidad es ${fijo(rk, 2)} y se espera ver ${fijo(0.6 * rk, 2)}. En estas 240 personas sale ${fijo(cor, 2)}. ${r === 1 ? "Sin ruido se ve la relación entera." : "Cada raya muestra cuánto movió el ruido a una persona."}`;
  };
  c.dibuja(pinta);
};

/** Tiros al blanco: sesgo y dispersión por separado. */
export const validez: Figura = (c) => {
  let b = 2.4, d = 0.5;
  const q = azar(33), Z = [...Array(40)].map(() => [normal(q), normal(q)]), s = svg(c.raiz, "Cuarenta mediciones alrededor de un blanco"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  mando(g, { rotulo: "Cuánto mide otra cosa", min: 0, max: 3, paso: 0.2, valor: b, formato: (v) => (v ? num(v, 1) : "nada"), alMover: (v) => { b = v; pinta(); } });
  mando(g, { rotulo: "Ruido de cada medición", min: 0.1, max: 1.6, paso: 0.1, valor: d, formato: (v) => num(v, 1), alMover: (v) => { d = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), H = Math.min(320, W * 0.9), u = H / 8.4, x0 = W / 2, y0 = H / 2, mx = b * 0.8 * u, my = -b * 0.6 * u;
    s.pon(W, H, [4, 3, 2, 1].map((r) => circ(x0, y0, r * u, r % 2 ? C.escena : C.poblacion, `stroke="${C.tinta}" stroke-width="1.5"`)).join("") + circ(x0, y0, 9, C.real, 'stroke="#fff" stroke-width="3"') + Z.map(([a, e]) => circ(x0 + mx + a * d * u, y0 + my + e * d * u, 4.5, C.muestra)).join("") + circ(x0 + mx, y0 + my, 8, C.estimacion, 'stroke="#fff" stroke-width="2"'));
    nota.textContent = `En rojo, lo que querías medir. En azul, el promedio de muchas mediciones. ${b < 0.5 ? (d < 0.7 ? "Fiable y válida." : "Apunta bien y tiembla. Promediar varias preguntas ayuda.") : d < 0.7 ? "Muy fiable y poco válida: siempre da lo mismo, en otro sitio. Promediar más no la mueve." : "Ni fiable ni válida. Conviene arreglar primero qué mide."}`;
  };
  c.dibuja(pinta);
};

/** Doce encuestadores con sus promedios. */
export const modo: Figura = (c) => {
  let rho = 0.03, m = 40;
  const q = azar(71), U = [...Array(12)].map(() => normal(q)), E = [...Array(12)].map(() => normal(q)), s = svg(c.raiz, "Promedio de lo que recogió cada encuestador"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  mando(g, { rotulo: "Parecido entre las respuestas de uno mismo", min: 0, max: 0.15, paso: 0.005, valor: rho, formato: (v) => fijo(v, 3), alMover: (v) => { rho = v; pinta(); } });
  mando(g, { rotulo: "Entrevistas de cada uno", min: 5, max: 150, paso: 5, valor: m, alMover: (v) => { m = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), H = 220, w = W / 12, y = (v: number) => H / 2 - 6 - v * 20, val = U.map((u, i) => 50 + 10 * (u * Math.sqrt(rho) + E[i] * Math.sqrt((1 - rho) / m))), d = 1 + (m - 1) * rho, azarSolo = 10 * Math.sqrt(1 / m);
    s.pon(W, H, rec(0, y(1.96 * azarSolo), W, y(-1.96 * azarSolo) - y(1.96 * azarSolo), "rgba(255,255,255,.55)") + lin([0, y(0)], [W, y(0)]) + val.map((v, i) => lin([(i + 0.5) * w, y(0)], [(i + 0.5) * w, y(Math.max(-4.6, Math.min(4.6, v - 50)))], C.muestra, Math.min(16, w * 0.5))).join("") + U.map((_, i) => txt((i + 0.5) * w, H - 4, i + 1, { a: "middle", t: 14 })).join(""));
    nota.textContent = `Cada barra es cuánto se aparta un encuestador del promedio real. La banda blanca es lo que se esperaría solo por azar, 95 de cada 100 veces. ${val.filter((v) => Math.abs(v - 50) > 1.96 * azarSolo).length} se salen. Efecto de diseño: ${fijo(d, 2)}. Las ${12 * m} entrevistas valen por ${Math.round((12 * m) / d)}.`;
  };
  c.dibuja(pinta);
};

/** Respuesta aleatorizada con monedas. */
export const sensible: Figura = (c) => {
  let p = 0.18, ver = false, sem = 1;
  const s = svg(c.raiz, "Cuatrocientas personas; en negro, quienes contestaron que sí"), nota = dice(c.raiz);
  elige(c.raiz, [["no", "Lo que ves"], ["si", "Lo que nadie puede ver"]], "no", (v) => { ver = v === "si"; pinta(); });
  mando(c.raiz, { rotulo: "Porcentaje real", min: 0, max: 0.6, paso: 0.02, valor: p, formato: (v) => `${Math.round(v * 100)} %`, alMover: (v) => { p = v; pinta(); } });
  boton(fila(c.raiz), "Otra encuesta", () => { sem++; pinta(); }, true);
  const pinta = () => {
    const r = azar(sem * 17), G = [...Array(400)].map(() => { const t = r() < p, cara = r() < 0.5, dos = r() < 0.5; return { t, cara, si: cara ? t : dos }; }), W = s.ancho(), col = W > 520 ? 40 : 25, u = W / col, f = 400 / col, ph = media(G.map((g) => (g.si ? 1 : 0))), est = 2 * (ph - 0.25), se = 2 * Math.sqrt((ph * (1 - ph)) / 400);
    s.pon(W, f * u, G.map((g, i) => rec((i % col) * u + 1, Math.floor(i / col) * u + 1, u - 2, u - 2, g.si ? C.muestra : C.poblacion) + (ver && g.t ? circ((i % col) * u + u / 2, Math.floor(i / col) * u + u / 2, u * 0.24, C.real, 'stroke="#fff" stroke-width="1.5"') : "")).join(""));
    nota.textContent = `Oyes ${fijo(ph * 100, 0)} % de síes. Estimas 2 × (${fijo(ph, 3)} − 0.25) = ${fijo(est * 100, 0)} %, con un error de ${fijo(se * 100, 0)} puntos. El real es ${Math.round(p * 100)} %. ${ver ? `Los puntos rojos son a quienes de verdad les pasó. Hay cuadrados negros sin punto y puntos en cuadrados blancos: un sí o un no ya no delatan a nadie.` : "Mirando un cuadrado negro no sabes si dijo la verdad o si le tocó decir que sí."}`;
  };
  c.dibuja(pinta);
};

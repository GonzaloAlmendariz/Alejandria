import { azar, fijo, media, normal, num, Phi, S2, suma, Sxy } from "../comun/numeros";
import { apunta, boton, C, circ, cuenta, dato, dice, el, elige, fila, filete, lin, mando, NOMBRE, pol, real, rec, svg, txt, type Figura, type P2 } from "./kit";

/** Deja sitio arriba para las notas a mano. */
const baja = (alto: number, d: string) => `<g transform="translate(0 ${alto})">${d}</g>`;
const signo = (v: number, d = 1) => `${v > 0 ? "+" : ""}${num(v, d)}`;

/** Sesgo y error estándar como catetos. */
export const trianguloEcm: Figura = (c) => {
  let i = 1, b = 5;
  const NN = [300, 600, 1200, 2400, 5000, 10000], s = svg(c.raiz, "Triángulo: el sesgo es un lado, el error estándar el otro y el error total el más largo"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  mando(g, { rotulo: "Entrevistas", min: 0, max: 5, paso: 1, valor: i, formato: (v) => String(NN[v]), alMover: (v) => { i = v; pinta(); } });
  mando(g, { rotulo: "Sesgo, en puntos", min: 0, max: 6, paso: 0.5, valor: b, formato: (v) => num(v, 1), alMover: (v) => { b = v; pinta(); } });
  const pinta = () => {
    const se = 50 / Math.sqrt(NN[i]), t = Math.hypot(se, b), W = s.ancho(), u = Math.min(70, (W - 40) / 6.4), H = 3 * u + 150, x0 = 14, y0 = H - 96, x1 = x0 + b * u, y1 = y0 - se * u, k = b ? b / se : 0, cob = Phi(1.96 - k) - Phi(-1.96 - k);
    s.pon(W, H, (b ? pol([[x0, y0], [x1, y0], [x1, y1]], "rgba(255,255,255,.5)") : "") + lin([x0, y0], [x1, y0], C.muestra, 6) + lin([x1, y0], [x1, y1], C.poblacion, 6) + lin([x0, y0], [x1, y1], C.estimacion, 6) + txt(x0, y0 + 26, `sesgo ${num(b, 1)}`, { w: 600 }) + txt(Math.min(x1 + 8, W - 4), y1 - 12, `error estándar ${fijo(se, 2)}`, { a: x1 > W * 0.6 ? "end" : "start", w: 600 }) + txt(x0, 20, `error total (raíz del ECM) ${fijo(t, 2)}`, { w: 600 })
      + (b ? apunta([x0, y0 + 66], [x0 + Math.max(16, b * u * 0.42), y0 + 6], ["este lado", "no cambia"], { a: "start", debajo: true, curva: 0.12 }) : "") + apunta([Math.min(W - 4, Math.max(x1 + 150, 270)), y0 + 66], [x1 + 6, (y0 + y1) / 2], ["este se encoge", "con más entrevistas"], { a: "end", debajo: true, curva: -0.2 }));
    nota.textContent = `Con ${NN[i]} entrevistas, el lado largo mide ${fijo(t, 2)}. El intervalo del 95 % contiene el valor real el ${num(cob * 100, 1)} % de las veces. ${b === 0 ? "Sin sesgo, todo el error se encoge con la muestra." : k > 3 ? "El intervalo quedó angosto alrededor de un valor equivocado." : "Más entrevistas reducen un solo lado."}`;
  };
  c.dibuja(pinta);
};

/** El recorrido del valor real al resultado. */
export const errorTotal: Figura = (c) => {
  const e = [2, -1, -4, -3, 3], N = ["Lista", "Sorteo", "No contestan", "Respuesta", "Pesos"], s = svg(c.raiz, "Cambio del resultado en cada paso, desde el valor real hasta el informe"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  N.forEach((t, k) => mando(g, { rotulo: t, min: -6, max: 6, paso: 1, valor: e[k], formato: (v) => signo(v), alMover: (v) => { e[k] = v; pinta(); } }));
  const pinta = () => {
    const W = s.ancho(), H = 334, w = W / 6, v = [60]; e.forEach((x) => v.push(v.at(-1)! + x));
    const lo = Math.min(50, ...v) - 3, hi = Math.max(70, ...v) + 3, Y = (x: number) => 54 + ((hi - x) / (hi - lo)) * 190, sube = v[5] >= v[4];
    s.pon(W, H, real([0, Y(60)], [W, Y(60)], 3) + v.map((x, k) => (k ? lin([(k - 0.5) * w, Y(v[k - 1])], [(k + 0.5) * w, Y(x)], C.tinta, 2) : "")).join("") + v.map((x, k) => circ((k + 0.5) * w, Y(x), k === 5 ? 11 : 8, k === 0 ? C.real : k === 5 ? C.estimacion : C.poblacion, filete) + txt((k + 0.5) * w, Y(x) + (k && x < v[k - 1] ? 28 : -16), num(x), { a: "middle", w: 600, halo: C.escena })).join("") + ["real", "lista", "sorteo", W > 460 ? "contestan" : "contest.", W > 460 ? "respuesta" : "resp.", "pesos"].map((t, k) => txt((k + 0.5) * w, H - 8, t, { a: "middle", t: 14 })).join("")
      + apunta([2, H - 38], [0.5 * w, Y(60) + 14], ["valor real"], { a: "start", debajo: true, curva: 0.1 }) + apunta([W - 2, sube ? H - 38 : 16], [5.5 * w, Y(v[5]) + (sube ? 17 : -17)], ["valor publicado"], { a: "end", debajo: sube, curva: sube ? -0.12 : 0.12 }));
    const t = suma(e), abs = suma(e.map(Math.abs));
    nota.textContent = `El informe dice ${num(v[5])} % y el valor real es 60 %. Los pasos suman ${e.map((x) => signo(x)).join(", ")}: ${signo(t)}. ${t === 0 && abs > 0 ? "El resultado es exacto por casualidad: los errores se compensaron." : abs > Math.abs(t) ? `En el camino se movió ${num(abs)} puntos, y una parte se compensó.` : abs ? "Todos los errores van en la misma dirección." : "Una encuesta sin errores, que en la práctica no existe."}`;
  };
  c.dibuja(pinta);
};

/** Una nube medida con ruido. */
export const fiabilidad: Figura = (c) => {
  let r = 0.5, k = 1;
  const q = azar(52), P = [...Array(240)].map(() => { const a = normal(q), b = 0.6 * a + 0.8 * normal(q); return { a, b, ea: [...Array(8)].map(() => normal(q)), eb: [...Array(8)].map(() => normal(q)) }; });
  const s = svg(c.raiz, "240 personas según dos medidas"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  mando(g, { rotulo: "Fiabilidad de cada pregunta", min: 0.1, max: 1, paso: 0.05, valor: r, formato: (v) => fijo(v, 2), alMover: (v) => { r = v; pinta(); } });
  mando(g, { rotulo: "Preguntas promediadas", min: 1, max: 8, paso: 1, valor: k, alMover: (v) => { k = v; pinta(); } });
  const pinta = () => {
    const sd = Math.sqrt((1 - r) / r), X = P.map((p) => p.a + sd * media(p.ea.slice(0, k))), Y = P.map((p) => p.b + sd * media(p.eb.slice(0, k))), rk = (k * r) / (1 + (k - 1) * r), cor = Sxy(X, Y) / Math.sqrt(S2(X) * S2(Y)), W = s.ancho(), H = Math.min(320, W * 0.8), esc = Math.min(W, H) / 9 , x = (v: number) => W / 2 + Math.max(-W / 2 + 6, Math.min(W / 2 - 6, v * esc)), y = (v: number) => H / 2 - Math.max(-H / 2 + 6, Math.min(H / 2 - 6, v * esc));
    const Q = P.map((_, i): P2 => [x(X[i]), y(Y[i])]), dentro = Q.filter((q) => q[0] > 70 && q[0] < W - 70 && q[1] > 36 && q[1] < H - 36), izq = dentro.reduce((a, q) => (q[0] + q[1] < a[0] + a[1] ? q : a)), der = dentro.reduce((a, q) => (q[0] + q[1] > a[0] + a[1] ? q : a)), corta = W < 560;
    s.pon(W, H + 92, baja(46, lin([0, H / 2], [W, H / 2], C.tinta, 1) + lin([W / 2, 0], [W / 2, H], C.tinta, 1) + P.map((p, i) => lin([x(p.a), y(p.b)], [x(X[i]), y(Y[i])], "rgba(22,25,31,.16)", 1)).join("") + Q.map((q) => circ(...q, 4, C.muestra)).join(""))
      + apunta([2, 16], [izq[0] - 3, izq[1] + 40], corta ? ["una persona, lejos de", "donde debía estar"] : ["una persona, lejos de donde debía estar"], { a: "start" }) + apunta([W - 2, corta ? H + 62 : H + 84], [der[0] + 3, der[1] + 53], ["mientras más se abre, menos se ve la relación"].flatMap((t) => (corta ? ["mientras más se abre,", "menos relación se ve"] : [t])).map((t) => t), { a: "end", debajo: true }));
    nota.textContent = `La correlación verdadera es 0.60. Con ${k === 1 ? "una pregunta" : `${k} preguntas`} por tema, la fiabilidad es ${fijo(rk, 2)} y se espera ver ${fijo(0.6 * rk, 2)}. En estas 240 personas sale ${fijo(cor, 2)}. ${r === 1 ? "Sin ruido se observa la relación completa." : "Cada línea muestra cuánto desplazó el ruido a una persona."}`;
  };
  c.dibuja(pinta);
};

/** Tiros al blanco: sesgo y dispersión por separado. */
export const validez: Figura = (c) => {
  let b = 2.4, d = 0.5;
  const q = azar(33), Z = [...Array(40)].map(() => [normal(q), normal(q)]), s = svg(c.raiz, "Cuarenta mediciones alrededor de un blanco"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  mando(g, { rotulo: "Desvío de lo que mide", min: 0, max: 3, paso: 0.2, valor: b, formato: (v) => (v ? num(v, 1) : "nada"), alMover: (v) => { b = v; pinta(); } });
  mando(g, { rotulo: "Ruido de cada medición", min: 0.1, max: 1.6, paso: 0.1, valor: d, formato: (v) => num(v, 1), alMover: (v) => { d = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), H = Math.min(320, W * 0.9), u = H / 8.4, x0 = W / 2, y0 = H / 2, mx = b * 0.8 * u, my = -b * 0.6 * u;
    s.pon(W, H + 84, baja(40, [4, 3, 2, 1].map((r) => circ(x0, y0, r * u, r % 2 ? C.escena : C.poblacion, `stroke="${C.tinta}" stroke-width="1.5"`)).join("") + circ(x0, y0, 9, C.real, 'stroke="#fff" stroke-width="3"') + Z.map(([a, e]) => circ(x0 + mx + a * d * u, y0 + my + e * d * u, 4.5, C.muestra)).join("") + circ(x0 + mx, y0 + my, 8, C.estimacion, 'stroke="#fff" stroke-width="2"'))
      + apunta([W - 2, 16], [x0 + mx + 5, y0 + my + 28], ["lo que sale, en promedio"], { a: "end", curva: 0.14 }) + apunta([2, H + 74], [x0 - 7, y0 + 52], ["lo que se quería medir"], { a: "start", debajo: true, curva: 0.16 }));
    nota.textContent = `En rojo, lo que se quería medir. En azul, el promedio de muchas mediciones. ${b < 0.5 ? (d < 0.7 ? "Fiable y válida." : "Válida y poco fiable: acierta en promedio y varía mucho. Promediar varias preguntas ayuda.") : d < 0.7 ? "Muy fiable y poco válida: da siempre casi lo mismo, lejos del valor buscado. Promediar más no lo corrige." : "Ni fiable ni válida. Conviene arreglar primero qué mide."}`;
  };
  c.dibuja(pinta);
};

/** Doce encuestadores con sus promedios. */
export const modo: Figura = (c) => {
  let rho = 0.03, m = 40;
  const q = azar(71), U = [...Array(12)].map(() => normal(q)), E = [...Array(12)].map(() => normal(q)), s = svg(c.raiz, "Promedio de lo que recogió cada encuestador"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: NOMBRE.icc("entrevistas de un encuestador"), letra: "ρ_e", min: 0, max: 0.15, paso: 0.005, valor: rho, formato: (v) => fijo(v, 3), alMover: (v) => { rho = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Entrevistas por encuestador", letra: "m", min: 5, max: 150, paso: 5, valor: m, alMover: (v) => { m = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), H = 220, w = W / 12, y = (v: number) => H / 2 - 6 - v * 20, val = U.map((u, i) => 50 + 10 * (u * Math.sqrt(rho) + E[i] * Math.sqrt((1 - rho) / m))), d = 1 + (m - 1) * rho, azarSolo = 10 * Math.sqrt(1 / m);
    const peor = val.reduce((a, v, i) => (Math.abs(v - 50) > Math.abs(val[a] - 50) ? i : a), 0), dif = val[peor] - 50, sale = Math.abs(dif) > 1.96 * azarSolo, punta = y(Math.max(-4.6, Math.min(4.6, dif))) + 40;
    s.pon(W, H + 94, baja(40, rec(0, y(1.96 * azarSolo), W, y(-1.96 * azarSolo) - y(1.96 * azarSolo), "rgba(255,255,255,.55)") + lin([0, y(0)], [W, y(0)]) + val.map((v, i) => lin([(i + 0.5) * w, y(0)], [(i + 0.5) * w, y(Math.max(-4.6, Math.min(4.6, v - 50)))], C.muestra, Math.min(16, w * 0.5))).join("") + U.map((_, i) => txt((i + 0.5) * w, H + 50, i + 1, { a: "middle", t: 14 })).join(""))
      + (y(1.96 * azarSolo) > 6 ? apunta([2, 16], [w, y(1.96 * azarSolo) + 38], ["hasta aquí llega el azar"], { a: "start" }) : "") + (sale ? (dif < 0 ? apunta([Math.max(80, Math.min(W - 80, (peor + 0.5) * w - 60)), H + 62], [(peor + 0.5) * w, punta + 6], ["este se pasa de largo"], { debajo: true }) : apunta([W - 2, 16], [(peor + 0.5) * w + 4, punta - 6], ["este se pasa"], { a: "end" })) : ""));
    cuenta(c.raiz, `= 1 + (${dato(m2, m)} − 1) × ${dato(m1, fijo(rho, 3))} = <b>${fijo(d, 2)}</b>`);
    nota.textContent = `Cada barra es cuánto se aparta un encuestador del promedio real. La banda blanca es lo que se esperaría solo por azar, 95 de cada 100 veces. ${val.filter((v) => Math.abs(v - 50) > 1.96 * azarSolo).length} se salen. Efecto de diseño: ${fijo(d, 2)}. Las ${12 * m} entrevistas equivalen a ${Math.round((12 * m) / d)}.`;
  };
  c.dibuja(pinta);
};

/** Respuesta aleatorizada con monedas. */
export const sensible: Figura = (c) => {
  let p = 0.18, ver = false, sem = 1;
  const s = svg(c.raiz, "Cuatrocientas personas; en negro, quienes contestaron que sí"), nota = dice(c.raiz);
  elige(c.raiz, [["no", "Datos observados"], ["si", "Datos reales"]], "no", (v) => { ver = v === "si"; pinta(); });
  mando(c.raiz, { rotulo: "Porcentaje real", min: 0, max: 0.6, paso: 0.02, valor: p, formato: (v) => `${Math.round(v * 100)} %`, alMover: (v) => { p = v; pinta(); } });
  boton(fila(c.raiz), "Otra encuesta", () => { sem++; pinta(); }, true);
  const pinta = () => {
    const r = azar(sem * 17), G = [...Array(400)].map(() => { const t = r() < p, cara = r() < 0.5, dos = r() < 0.5; return { t, cara, si: cara ? t : dos }; }), W = s.ancho(), col = W > 520 ? 40 : 25, u = W / col, f = 400 / col, ph = media(G.map((g) => (g.si ? 1 : 0))), est = 2 * (ph - 0.25), se = 2 * Math.sqrt((ph * (1 - ph)) / 400);
    const busca = (q: (g: (typeof G)[0]) => boolean) => G.findIndex((g, i) => i < col && i > 1 && q(g)), uno = busca((g) => g.si), calla = busca((g) => g.t && !g.si), otro = calla >= 0 ? calla : busca((g) => g.t && g.si), cel = (i: number): P2 => [(i + 0.5) * u, 36];
    s.pon(W, f * u + 40, baja(40, G.map((g, i) => rec((i % col) * u + 1, Math.floor(i / col) * u + 1, u - 2, u - 2, g.si ? C.muestra : C.poblacion) + (ver && g.t ? circ((i % col) * u + u / 2, Math.floor(i / col) * u + u / 2, u * 0.24, C.real, 'stroke="#fff" stroke-width="1.5"') : "")).join(""))
      + (ver ? (otro >= 0 ? apunta([otro > col / 2 ? W - 2 : 2, 16], cel(otro), [calla >= 0 ? "le pasó, y dijo que no" : "le pasó, y dijo que sí"], { a: otro > col / 2 ? "end" : "start" }) : "") : uno >= 0 ? apunta([uno > col / 2 ? W - 2 : 2, 16], cel(uno), ["dijo que sí, y no sabes por qué"], { a: uno > col / 2 ? "end" : "start" }) : ""));
    nota.textContent = `Responde que sí el ${fijo(ph * 100, 0)} %. La estimación es 2 × (${fijo(ph, 3)} − 0.25) = ${fijo(est * 100, 0)} %, con un error de ${fijo(se * 100, 0)} puntos. El real es ${Math.round(p * 100)} %. ${ver ? `Los puntos rojos son a quienes de verdad les pasó. Hay cuadrados negros sin punto y puntos en cuadrados blancos: un sí o un no ya no delatan a nadie.` : "En un cuadrado negro no se sabe si la persona dijo la verdad o si el sorteo le indicó decir que sí."}`;
  };
  c.dibuja(pinta);
};

import { azar, combina, fijo, media, num, S2, sortea, suma } from "../comun/numeros";
import { ciudad3d, GASTO, TODOS } from "./ciudad3d";
import { apunta, boton, C, circ, dice, el, elige, fila, filete, flecha, flechita, lin, mando, montana, pol, real, rec, svg, txt, type Figura } from "./kit";

const SIN = [2, 4, 6, 8], CON = [5, 6, 7, 8], LETRAS = "ABCD", PARES = combina([0, 1, 2, 3], 2);
const nombres = (p: number[]) => p.map((i) => LETRAS[i]).join(" y ");
const contra = (p: number[]) => { const r = p.map((i) => CON[i]), n = [0, 1, 2, 3].filter((i) => !p.includes(i)), s = n.map((i) => SIN[i]); return { dif: media(r) - media(s), efecto: media(p.map((i) => CON[i] - SIN[i])), antes: media(p.map((i) => SIN[i])) - media(s) }; };
const punteado = 'stroke-dasharray="7 6"';

/** Baja un dibujo para dejar sitio arriba a la nota. */
const baja = (q: number, dentro: string) => `<g transform="translate(0 ${q})">${dentro}</g>`;
/** Una nota al costado de una barra: `x` es donde empieza la letra y `q` a dónde llega la flecha. */
const costado = (x: number, q: number, y: number, t: string) => `<text class="mano" x="${x}" y="${y + 5}" text-anchor="${x > q ? "start" : "end"}" font-size="17" fill="currentColor">${t}</text>` + flechita([x > q ? x - 5 : x + 5, y], [q, y], 0.12);

/** Una nota arriba, a la derecha de lo que señala, o pegada al borde si no entra. */
const encima = (W: number, x: number, y: number, t: string) => { const largo = t.length * 9, entra = x + 30 + largo < W; return apunta([entra ? x + 30 : W - 2, 17], [x, y], [t], { a: entra ? "start" : "end", curva: 0.12 }); };

/** Cuatro casas con sus dos gastos posibles. */
export const contrafactual: Figura = (c) => {
  let p = [0, 1], ve = false;
  elige(c.raiz, PARES.map((q, i) => [i, nombres(q)] as const), 0, (i) => { p = PARES[i]; pinta(); }, "Quiénes reciben el programa");
  const s = svg(c.raiz, "Gasto de cada casa con programa y sin él"), nota = dice(c.raiz), f = fila(c.raiz);
  const b = boton(f, "Mostrar los resultados no observados", () => { ve = !ve; b.setAttribute("aria-pressed", String(ve)); pinta(); }, true);
  b.setAttribute("aria-pressed", "false");
  const pinta = () => {
    const W = s.ancho(), H = 330, w = W / 4, a = Math.min(52, w * 0.36), base = H - 48, u = 24, centro = (i: number, ocurrio: boolean): [number, number] => { const k = p.includes(i) === ocurrio ? 1 : 0; return [i * w + w / 2 - 4 - a / 2 + k * (a + 8), base - (k ? CON : SIN)[i] * u - 28]; };
    s.pon(W, H, [0, 1, 2, 3].map((i) => { const x = i * w + w / 2 - a - 4, t = p.includes(i), barra = (k: number, v: number, esReal: boolean) => { const X = x + k * (a + 8); return esReal ? rec(X, base - v * u, a, v * u, t ? C.muestra : C.poblacion, filete) + txt(X + a / 2, base - v * u - 8, v, { a: "middle", t: 19, lectura: true }) : rec(X, base - v * u, a, v * u, "none", `${filete} ${punteado} opacity="${ve ? 1 : 0.3}"`) + txt(X + a / 2, base - v * u - 8, ve ? v : "?", { a: "middle", t: 19, lectura: true }); }; return barra(0, SIN[i], !t) + barra(1, CON[i], t) + txt(i * w + w / 2, H - 26, `Casa ${LETRAS[i]}`, { a: "middle", w: 600 }) + txt(i * w + w / 2, H - 7, t ? "con programa" : "sin programa", { a: "middle", t: W < 400 ? 12 : 14 }); }).join("") + lin([0, base], [W, base]) + (ve ? "" : apunta([2, 17], centro(0, false), [W < 560 ? "punteada: no ocurrió" : "punteada: lo que no ocurrió"], { a: "start", curva: 0.08 }) + apunta([W - 2, 17], centro(3, true), [W < 560 ? "llena: ocurrió" : "llena: lo que ocurrió"], { a: "end", curva: -0.08 })));
    const k = contra(p);
    nota.textContent = ve ? `Barra izquierda, sin programa; derecha, con programa. El efecto en ${nombres(p)} es ${num(k.efecto)}. El de las cuatro casas es 1.5.` : `Las barras llenas son lo que ocurrió. Comparas ${num(media(p.map((i) => CON[i])))} con ${num(media([0, 1, 2, 3].filter((i) => !p.includes(i)).map((i) => SIN[i])))}: una diferencia de ${num(k.dif)}. ¿Es el efecto del programa?`;
  };
  c.dibuja(pinta);
};

/** La Ciudad con un programa de 3 soles: según a quién se le da. */
export const sesgo: Figura = (c) => {
  let k = 1, sem = 1;
  const ciudad = ciudad3d(c, "La Ciudad. Los negros recibieron el programa."), s = svg(c.raiz, "La diferencia observada partida en efecto y sesgo"), nota = dice(c.raiz);
  mando(c.raiz, { rotulo: "Peso de la pobreza en la elección", min: 0, max: 1, paso: 0.05, valor: k, formato: (v) => (v === 0 ? "ninguno, es un sorteo" : v === 1 ? "todo" : num(v)), alMover: (v) => { k = v; pinta(); } });
  boton(fila(c.raiz), "Repartir otra vez", () => { sem++; pinta(); });
  const pinta = () => {
    const r = azar(sem * 71), z = TODOS.map((i) => [i, k * GASTO[i] + (1 - k) * 60 * r()] as const).sort((a, b) => a[1] - b[1]).map((x) => x[0]), si = z.slice(0, 450), no = z.slice(450);
    const antes = media(si.map((i) => GASTO[i])) - media(no.map((i) => GASTO[i])), dif = antes + 3;
    ciudad.pon(si);
    const W = s.ancho(), H = 178, letra = W < 560 ? "lo que logró" : "lo único que logró", X = (v: number) => 20 + ((v + 17) / 22) * (W - 40), f = (y: number, a: number, b: number, col: string, t: string) => rec(Math.min(X(a), X(b)), y, Math.abs(X(b) - X(a)), 26, col, filete) + txt(4, y - 7, t, { w: 600, halo: C.escena });
    s.pon(W, H, f(24, 0, antes, C.poblacion, `Diferencia previa: ${fijo(antes, 1)}`) + f(80, antes, antes + 3, C.estimacion, "Efecto del programa: 3.0") + f(136, 0, dif, C.muestra, `Diferencia observada: ${fijo(dif, 1)}`) + lin([X(0), 8], [X(0), H], C.tinta, 2, punteado) + (X(antes) > letra.length * 9 + 50 ? costado(X(antes) - 38, X(antes) - 5, 93, letra) : costado(X(antes + 3) + 38, X(antes + 3) + 5, 93, letra)));
    nota.textContent = k === 0 ? `Es un sorteo: la diferencia previa es ${fijo(antes, 1)}. Con otro reparto será distinta, a veces a favor y a veces en contra, y en promedio es cero.` : dif < 0 ? "El programa le sumó 3 soles a cada hogar que lo recibió. Aun así, quienes lo recibieron gastan menos: ya gastaban mucho menos antes." : "El programa sumó 3 soles. La diferencia observada incluye además la que ya había antes.";
  };
  c.dibuja(pinta);
};

/** Los seis sorteos posibles. */
export const seisSorteos: Figura = (c) => {
  let k = -1;
  const s = svg(c.raiz, "Las seis diferencias posibles y su promedio"), nota = dice(c.raiz), f = fila(c.raiz);
  boton(f, "Hacer el sorteo", () => { k = (k + 1 + Math.floor(Math.random() * 5)) % 6; pinta(); }, true);
  boton(f, "Ver los seis", () => { k = -1; pinta(); });
  const pinta = () => {
    const W = s.ancho(), H = 250, X = (v: number) => 24 + ((v + 2.5) / 8) * (W - 48), pila: Record<number, number> = {};
    s.pon(W, H, real([X(1.5), 34], [X(1.5), H - 30]) + txt(X(1.5) + 10, 24, "Efecto real: 1.5", { w: 600 }) + lin([0, H - 30], [W, H - 30]) + PARES.map((p, i) => { const d = contra(p).dif, n = (pila[d] = (pila[d] ?? 0) + 1), y = H - 54 - (n - 1) * 52, on = k < 0 || k === i; return circ(X(d), y, 22, on ? C.estimacion : "none", on ? "" : filete) + txt(X(d), y + 5, p.map((j) => LETRAS[j]).join(""), { a: "middle", w: 600, color: on ? "#fff" : C.tinta }); }).join("") + [-2, -1, 0, 1, 2, 3, 4, 5].map((v) => txt(X(v), H - 8, num(v), { a: "middle" })).join("") + apunta([4, 112], [X(-1.5), H - 80], ["reciben A y B"], { a: "start", curva: 0.1 }));
    const d = k >= 0 ? contra(PARES[k]) : null;
    nota.textContent = d ? `Salieron ${nombres(PARES[k])}. La diferencia observada es ${num(d.dif)} y el efecto real, 1.5. Este sorteo ${d.dif === 1.5 ? "acertó" : `falló por ${num(Math.abs(d.dif - 1.5))}`}.` : "Cada círculo es un sorteo posible, con las dos casas que recibirían el programa. Las seis diferencias promedian 1.5.";
  };
  c.dibuja(pinta);
};

/** Dos preguntas distintas: a quién encuestas y quién recibe. */
export const dosSorteos: Figura = (c) => {
  let m = 1, a = 1;
  const g = el("div", "mandos", "", c.raiz), g1 = el("div", "", "<p class='rotulo'>¿Quiénes entran al estudio?</p>", g), g2 = el("div", "", "<p class='rotulo'>¿Quiénes reciben el programa?</p>", g);
  elige(g1, [[1, "Por sorteo"], [0, "Voluntarios"]], m, (v) => { m = v; pinta(true); });
  elige(g2, [[1, "Por sorteo"], [0, "Los más pobres"]], a, (v) => { a = v; pinta(true); });
  const s = svg(c.raiz, "Resultado de 300 estudios repetidos"), nota = dice(c.raiz);
  // El programa ayuda más a quien menos gasta. Voluntarios participar gastan más.
  const ef = GASTO.map((v) => Math.max(0, 6 - v / 6)), real1 = media(ef), dispuestos = TODOS.filter((i) => GASTO[i] > 18);
  const pinta = (cae = false) => {
    const r = azar(9), res: number[] = [];
    for (let t = 0; t < 300; t++) {
      const e = sortea(m ? TODOS : dispuestos, 200, r), o = a ? e : [...e].sort((x, y) => GASTO[x] - GASTO[y]), si = o.slice(0, 100), no = o.slice(100);
      res.push(media(si.map((i) => GASTO[i] + ef[i])) - media(no.map((i) => GASTO[i])));
    }
    const W = s.ancho(), H = 230, lo = -14, hi = 8, X = (v: number) => ((v - lo) / (hi - lo)) * W, e = media(res);
    s.pon(W, H + 34, baja(34, real([X(real1), 30], [X(real1), H - 26]) + montana(res.map((v) => Math.max(lo + 0.1, v)), { w: W, h: H, lo, hi, casillas: Math.round(W / 11), puntos: false, cae }) + lin([0, H - 26], [W, H - 26]) + txt(X(real1), 20, `Efecto real: ${fijo(real1, 1)}`, { a: "middle", w: 600 }) + [-12, -8, -4, 0, 4, 8].map((v) => txt(Math.min(W - 8, X(v)), H - 6, num(v), { a: "middle" })).join("")) + apunta([2, 17], [X(e) - W * 0.055, 130], [W < 560 ? "más alto: salió más veces" : "más alto: más estudios dieron ese número"], { a: "start", curva: -0.08 }));
    nota.textContent = `Los estudios dan ${fijo(e, 1)} en promedio. ${m && a ? "Con los dos sorteos aciertan: el efecto es de verdad y vale para toda la ciudad." : a ? "El efecto que miden es de verdad, pero solo para la gente que quiso entrar, y a ellos el programa les ayuda menos." : m ? "La muestra representa a la ciudad, pero comparas a los más pobres con los demás. No mides un efecto." : "Ni representa a la ciudad ni mide un efecto."}`;
  };
  c.dibuja(() => pinta());
};

/** Tres dibujos de tres variables, con datos al lado. */
export const causas: Figura = (c) => {
  let que: "confusor" | "mediador" | "colisionador" = "confusor", con = false;
  elige(c.raiz, [["confusor", "Causa común"], ["mediador", "Camino intermedio"], ["colisionador", "Efecto común"]], que, (v) => { que = v; pinta(); });
  const d = el("div", "dos-lados", "", c.raiz), g = svg(el("div", "", "", d), "Diagrama de tres variables unidas por flechas"), n = svg(el("div", "", "", d), "Nube de puntos del programa y el resultado"), nota = dice(c.raiz);
  const b = boton(fila(c.raiz), "Quedarse con un solo valor de X", () => { con = !con; b.setAttribute("aria-pressed", String(con)); pinta(); }, true);
  b.setAttribute("aria-pressed", "false");
  const r = azar(5), ruido = [...Array(360)].map(() => [r() - 0.5, r() - 0.5, r() - 0.5].map((x) => x * 5));
  const pinta = () => {
    const T = [70, 170], Y = [370, 170], X = [220, que === "mediador" ? 170 : 50], nodo = (p: number[], t: string, on = false) => circ(p[0], p[1], 34, on ? C.muestra : C.poblacion, filete) + txt(p[0], p[1] + 6, t, { a: "middle", t: 19, lectura: true, color: on ? "#fff" : C.tinta }), une = (p: number[], q: number[]) => { const L = Math.hypot(q[0] - p[0], q[1] - p[1]), u = [(q[0] - p[0]) / L, (q[1] - p[1]) / L]; return flecha([p[0] + u[0] * 40, p[1] + u[1] * 40], [q[0] - u[0] * 40, q[1] - u[1] * 40], C.tinta, 4); };
    g.pon(440, 260, (que === "confusor" ? une(X, T) + une(X, Y) : que === "mediador" ? une(T, X) + une(X, Y) : une(T, X) + une(Y, X)) + apunta([4, 24], que === "confusor" ? [96, 128] : que === "mediador" ? [170, 158] : [176, 94], ["la punta señala", "el efecto"], { a: "start", t: Math.min(23, (17 * 440) / g.ancho()), curva: que === "confusor" ? 0.12 : -0.12 }) + nodo(T, "T") + nodo(Y, "Y") + nodo(X, "X", con) + txt(220, 236, { confusor: "X causa a los dos", mediador: "T actúa a través de X", colisionador: "Los dos causan a X" }[que], { a: "middle", t: 16 }));
    const p = ruido.map(([a, e, f]) => { if (que === "confusor") return { x: a * 1.2, t: a * 1.2 + e * 0.6, y: a * 1.2 + f * 0.6 }; if (que === "mediador") { const x = a + e * 0.5; return { t: a, x, y: x + f * 0.5 }; } return { t: a, y: e, x: a + e + f * 0.2 }; });
    const v = con ? p.filter((q) => Math.abs(q.x) < 0.35) : p, W = n.ancho(), H = 290, m = 5, SX = (t: number) => W / 2 + (t / m) * (W / 2 - 12), SY = (y: number) => H / 2 - 10 - (y / m) * (H / 2 - 16), mt = media(v.map((q) => q.t)), my = media(v.map((q) => q.y)), pend = suma(v.map((q) => (q.t - mt) * (q.y - my))) / suma(v.map((q) => (q.t - mt) ** 2)), rr = pend * Math.sqrt(S2(v.map((q) => q.t)) / S2(v.map((q) => q.y)));
    const t0 = Math.min(...v.map((q) => q.t)), t1 = Math.max(...v.map((q) => q.t));
    n.pon(W, H, (con ? p.map((q) => circ(SX(q.t), SY(q.y), 3, C.tinta, 'opacity=".12"')).join("") : "") + v.map((q) => circ(SX(q.t), SY(q.y), 4.5, C.muestra, 'opacity=".75"')).join("") + lin([SX(t0), SY(my + pend * (t0 - mt))], [SX(t1), SY(my + pend * (t1 - mt))], C.estimacion, 6) + lin([0, H - 22], [W, H - 22]) + txt(W, H - 4, "T", { a: "end" }) + txt(2, 16, "Y"));
    nota.textContent = `${con ? "Se comparan solo personas con casi el mismo X. " : ""}La correlación entre T e Y es ${num(rr)}. ${que === "confusor" ? (con ? "Al fijar la causa común, la relación desaparece: T nunca tuvo efecto." : "T no tiene efecto en Y. Varían juntas porque X influye en las dos. Aquí conviene controlar X.") : que === "mediador" ? (con ? "Al fijar X se bloquea el camino por el que T actúa. Parece que no hay efecto, y sí lo hay." : "El efecto es real y pasa por X. Para estimar el efecto completo no se controla X.") : con ? "Aparece una relación que no existe. La produce el control de un efecto común." : "T e Y no están relacionadas, y así se observa. No conviene controlar X."}`;
  };
  c.dibuja(pinta);
};

/** El efecto de ofrecer y el de recibir. */
export const ofrecido: Figura = (c) => {
  let p1 = 0.6, p0 = 0;
  const s = svg(c.raiz, "Efecto de ofrecer y efecto de recibir"), nota = dice(c.raiz), m = el("div", "mandos", "", c.raiz);
  mando(m, { rotulo: "Participan, con oferta", min: 0.1, max: 1, paso: 0.05, valor: p1, formato: (v) => `${Math.round(v * 100)} %`, alMover: (v) => { p1 = v; pinta(); } });
  mando(m, { rotulo: "Participan sin oferta", min: 0, max: 0.6, paso: 0.05, valor: p0, formato: (v) => `${Math.round(v * 100)} %`, alMover: (v) => { p0 = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), H = 322, col = 20, u = Math.min(30, (W - 30) / 20), gente = (y: number, p: number, t: string) => txt(0, y - 10, t, { w: 600 }) + [...Array(40).keys()].map((i) => rec((i % col) * u, y + Math.floor(i / col) * u, u - 4, u - 4, ((i % col) * 2 + Math.floor(i / col)) < p * 40 ? C.muestra : C.poblacion, filete)).join("");
    const d = p1 - p0, itt = 3 * d, k = (W - 10) / 4;
    const negras = Math.ceil(p1 * 20 - 0.001), xn = (negras - 0.6) * u, xb = itt * k;
    s.pon(W, H + 34, baja(34, gente(26, p1, "Con oferta") + gente(26 + u * 2 + 34, p0, "Sin oferta") + txt(0, 212, `Efecto de ofrecer: ${num(itt)}`, { w: 600 }) + rec(0, 220, Math.max(0, itt) * k, 28, C.estimacion) + txt(0, 276, `Efecto de recibir: 3`, { w: 600 }) + rec(0, 284, 3 * k, 28, C.estimacion) + (xb > 0 && xb + 145 < W ? costado(xb + 42, xb + 5, 234, "entre todos") : "")) + (xn > 100 ? encima(W, xn, 56, "negro: participa") : ""));
    nota.textContent = d > 0.001 ? `En negro, los que participan. El programa les suma 3 soles. La oferta cambió la participación de ${Math.round(100 * d)} de cada 100, así que ofrecer sumó ${num(itt)} en promedio. ${num(itt)} ÷ ${num(d)} = 3.` : "La oferta no aumentó la participación. No se puede dividir entre cero, y el estudio no permite saber si el programa funciona.";
  };
  c.dibuja(pinta);
};

/** El control también mejora. */
export const derrames: Figura = (c) => {
  let q = 0.3;
  const s = svg(c.raiz, "Gasto de los tres grupos"), nota = dice(c.raiz);
  mando(c.raiz, { rotulo: "Parte del beneficio que llega a los vecinos", min: 0, max: 1, paso: 0.05, valor: q, formato: (v) => `${Math.round(v * 100)} %`, alMover: (v) => { q = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), H = 260, v = [20 + 4, 20 + 4 * q, 20], w = W / 3, y = (x: number) => H - 48 - (x - 14) * 18;
    s.pon(W, H + 40, baja(40, v.map((x, i) => rec(i * w + w * 0.2, y(x), w * 0.6, H - 48 - y(x), i ? C.poblacion : C.muestra, filete) + txt(i * w + w / 2, y(x) - 9, num(x, 1), { a: "middle", t: 20, lectura: true }) + ["Con programa", "Sus vecinos", "Otro pueblo"][i].split(" ").reduce((z, t, j) => z + txt(i * w + w / 2, H - 26 + j * 18, t, { a: "middle" }), "")).join("") + real([0, y(20)], [W, y(20)], 3) + lin([0, H - 48], [W, H - 48])) + (q > 0 ? apunta([W / 2, 17], [W / 2, y(v[1]) + 12], ["mejoran sin recibir nada"], { curva: 0.04 }) : ""));
    nota.textContent = `La comparación con los vecinos da ${num(4 - 4 * q, 1)}. La comparación con otro pueblo da 4, que es el efecto real. ${q > 0 ? `Los vecinos ya mejoraron ${num(4 * q, 1)}, y esa mejora se resta del efecto.` : "Sin derrames, las dos comparaciones coinciden."}`;
  };
  c.dibuja(pinta);
};

/** Los que se fueron, y quiénes eran. */
export const perdidos: Figura = (c) => {
  let f = 0.3, quien = "malos";
  elige(c.raiz, [["azar", "Al azar"], ["malos", "Los de peor nota"]], quien, (v) => { quien = v; pinta(); }, "Abandono");
  const s = svg(c.raiz, "Notas del grupo con programa y del grupo de control"), nota = dice(c.raiz);
  mando(c.raiz, { rotulo: "Abandonan el grupo con programa", min: 0, max: 0.6, paso: 0.05, valor: f, formato: (v) => `${Math.round(v * 100)} %`, alMover: (v) => { f = v; pinta(); } });
  const notas = [...Array(20).keys()].map((i) => 6 + i * 0.6), orden = sortea([...notas.keys()], 20, azar(6));
  const pinta = () => {
    const W = s.ancho(), H = 220, n = Math.round(20 * f), fuera = new Set(quien === "malos" ? [...Array(n).keys()] : orden.slice(0, n)), X = (v: number) => 20 + ((v - 5) / 14) * (W - 40), qs = notas.filter((_, i) => !fuera.has(i)), a = media(qs), b = media(notas);
    const linea = (y: number, t: string, z: Set<number>, m: number) => txt(0, y - 32, t, { w: 600 }) + notas.map((v, i) => circ(X(v), y, Math.min(9, W / 60), z.has(i) ? "none" : C.muestra, z.has(i) ? `${filete} stroke-dasharray="3 3"` : "")).join("") + pol([[X(m), y + 14], [X(m) - 9, y + 30], [X(m) + 9, y + 30]], C.estimacion) + txt(X(m) + 14, y + 30, num(m), { w: 600, color: C.estimacion });
    const xf = X(notas[Math.max(0, ...fuera)]);
    s.pon(W, H + 30, baja(30, linea(52, "Con programa", fuera, a) + linea(160, "Control", new Set(), b)) + (xf > 112 ? encima(W, xf + 4, 68, "punteados: se fueron") : ""));
    nota.textContent = `El programa no tiene efecto y los dos grupos empezaron iguales. Aun así, se observa una diferencia de ${num(a - b)}. ${quien === "malos" ? "Abandonaron los de peor nota, y el promedio de los que quedan subió sin que nadie mejorara." : "Si abandonan al azar, la diferencia se debe solo al azar y puede tener cualquier signo."}`;
  };
  c.dibuja(pinta);
};

/** El mismo efecto por grupo, otra mezcla de gente. */
export const otroLugar: Figura = (c) => {
  let q = 0.2;
  const s = svg(c.raiz, "Efecto promedio según la mezcla de hogares"), nota = dice(c.raiz);
  mando(c.raiz, { rotulo: "Hogares pobres en el lugar nuevo", min: 0, max: 1, paso: 0.05, valor: q, formato: (v) => `${Math.round(v * 100)} %`, alMover: (v) => { q = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), H = 230, y = (v: number) => H - 26 - v * 30, e = 6 * q + (1 - q);
    s.pon(W, H + 34, baja(34, rec(2, y(6), (W - 4) * q, 180, C.poblacion, filete) + rec(2 + (W - 4) * q, y(1), (W - 4) * (1 - q), 30, C.poblacion, filete) + lin([0, y(e)], [W, y(e)], C.estimacion, 5) + txt(W - 4, y(e) - 10, `Efecto promedio: ${num(e)}`, { a: "end", w: 600, halo: C.escena, color: C.estimacion }) + (q > 0.15 ? txt(12, y(6) + 24, (W - 4) * q > 92 ? "pobres: 6" : "6") : "") + (q < 0.85 ? txt(W - 12, H - 36, "los demás: 1", { a: "end" }) : "") + lin([0, H - 26], [W, H - 26])) + (q > 0 ? apunta([2, 17], [2 + Math.min(110, (W - 4) * q * 0.7), y(6) + 28], [W < 560 ? "ancho: cuánta gente" : "ancho: cuánta gente hay. alto: cuánto la beneficia"], { a: "start", curva: -0.1 }) : ""));
    nota.textContent = `El estudio se hizo donde el 70 % era pobre y dio 4.5. En el lugar nuevo, con el ${Math.round(q * 100)} %, el mismo programa daría ${num(e)}. El efecto en cada grupo es el mismo: cambió la proporción de hogares pobres.`;
  };
  c.dibuja(pinta);
};

/** Preguntas para decidir si un sorteo es razonable. */
export const sePuedeSortear: Figura = (c) => {
  const P = [["¿Alcanza para todos desde el inicio?", "Si alcanza para todos y ya se sabe que funciona, negarlo para medir no se justifica. Se puede sortear el orden de entrada o comparar dos versiones."], ["¿Hay alguien que lo necesita con urgencia?", "Esas personas van primero, fuera del sorteo. Se sortea entre las demás."], ["¿Dejaría a alguien peor de lo que está?", "No se sortea un daño. Hay que cambiar el diseño."], ["¿La gente sabe que participa y puede negarse?", "Sin consentimiento informado y sin revisión ética, no se empieza."]] as const, mal = [true, true, true, false], v: (boolean | null)[] = P.map(() => null);
  P.forEach(([q], i) => { el("p", "rotulo", q, c.raiz); elige(c.raiz, [["si", "Sí"], ["no", "No"]], "", (x) => { v[i] = x === "si"; di(); }, q); });
  const nota = dice(c.raiz);
  const di = () => { const m = P.filter((_, i) => v[i] !== null && v[i] === mal[i]).map((p) => p[1]); nota.textContent = m.length ? m.join(" ") : v.includes(null) ? "Responde las cuatro preguntas para un programa concreto." : "No hay cupo para todos, no hay urgencias, nadie queda peor y la gente consiente. Un sorteo es una forma justa de repartir los cupos, y además permite medir."; };
  di();
};

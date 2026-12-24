import { azar, combina, cuantil, fijo, media, num, S2, sortea, Sxy, type Azar } from "../comun/numeros";
import { ciudad3d, EE, GASTO, MU, N, S2C, SC, TODOS } from "./ciudad3d";
import { anima, apunta, arrastra, boton, C, casos, circ, cuenta, dato, dice, el, elige, FIGURA, fila, filete, flechita, lin, mando, montana, NOMBRE, pol, punto, quebrada, real, rec, sitios, svg, txt, type Figura } from "./kit";

const CASAS = [2, 4, 6, 8], PARES = combina([0, 1, 2, 3], 2), LETRAS = "ABCD";
const nombres = (p: number[]) => p.map((i) => LETRAS[i]).join(" y ");
const casa = (x: number, base: number, v: number, u: number, fondo: string, ancho = 74) =>
  rec(x, base - v * u, ancho, v * u, fondo, filete) + pol([[x - 7, base - v * u], [x + ancho / 2, base - v * u - 24], [x + ancho + 7, base - v * u]], C.tinta);
const promedio = (l: number[]) => media(l.map((k) => GASTO[k]));

/** Figura grande de la ficha: la ciudad y la montaña de promedios. */
export const ciudadError: Figura = (c) => {
  let n = 100, parte = "", altura = GASTO as ArrayLike<number>, sel: number[] = [], prom: number[] = [], muestras: number[][] = [], elegida = -1, para = () => {};
  const r = azar(41), saca = (k: number) => { for (let i = 0; i < k; i++) { sel = sortea(TODOS, n, r); prom.push(promedio(sel)); muestras.push(sel); } prom = prom.slice(-600); muestras = muestras.slice(-600); elegida = -1; };
  const ciudad = ciudad3d(c, "Ciudad de 900 hogares; la altura es el gasto diario y los negros son los elegidos.");
  const m = svg(c.raiz, "Cada punto es el promedio de una muestra");
  const nota = dice(c.raiz);
  const cuadro = () => { const w = m.ancho(); return { w, h: 210, lo: MU - 6, hi: MU + 6, casillas: Math.round(w / 13), puntos: true }; };
  const pinta = (cae = false) => {
    const o = cuadro(), { w, h, lo, hi } = o, uno = elegida >= 0 ? sitios(prom, o) : null;
    m.pon(w, h, real([w / 2, 24], [w / 2, h - 26]) + montana(prom, { ...o, cae }) + (uno ? circ(...uno.p[elegida], Math.max(7, uno.r + 2), C.muestra, 'stroke="#fff" stroke-width="2.5"') : "") + lin([0, h - 26], [w, h - 26]) + txt(w / 2 + 10, 20, `Real: ${fijo(MU, 1)} soles`, { w: 600, halo: C.escena }) + txt(0, h - 7, fijo(lo, 1)) + txt(w, h - 7, fijo(hi, 1), { a: "end" })
      + (n < N && !uno ? apunta([2, 20], [w / 2 - (w * EE(n)) / 12 - 8, h - 92], w < 560 ? ["cada punto, una", "muestra: toca uno"] : ["cada punto es el promedio", "de una muestra: toca uno"], { a: "start" }) : ""));
    const u = prom.at(-1)!, e = uno ? prom[elegida] - MU : 0;
    const s2 = S2(sel.map((k) => GASTO[k]));
    cuenta(c.raiz, `= √( (1 − ${dato(mn, n)}/${N}) × ${fijo(s2, 1)}/${dato(mn, n)} ) = <b>${fijo(Math.sqrt(((1 - n / N) * s2) / n), 2)}</b>`);
    nota.textContent = uno ? `Arriba, en negro, los ${n} hogares de esta muestra. Su promedio es ${fijo(prom[elegida], 1)} soles, ${Math.abs(e) < 0.05 ? "igual al valor real" : `${fijo(Math.abs(e), 1)} ${e > 0 ? "más" : "menos"} que el valor real`}.` : n === N ? "Se entrevistó a todos: el promedio siempre coincide con el valor real." : `La última muestra dio ${fijo(u, 1)} soles. Los ${prom.length} promedios se alejan del valor real ${fijo(Math.sqrt(media(prom.map((x) => (x - MU) ** 2))), 2)} soles por lo general. La fórmula da ${fijo(EE(n), 2)}.`;
  };
  const meta = () => { const s = new Set(sel); return TODOS.map((k) => (parte === "n" ? (s.has(k) ? GASTO[k] : 0.6) : parte === "N" ? (s.has(k) ? 0.6 : GASTO[k]) : parte === "S" ? Math.abs(GASTO[k] - MU) * 1.5 : GASTO[k])); };
  const pasa = () => { para(); const a = altura, b = meta(); para = anima(FIGURA, (u) => { altura = u === 1 ? b : b.map((x, i) => a[i] + (x - a[i]) * u); ciudad.pon(sel, altura); }); };
  const elegir = (i: number) => { elegida = i; sel = muestras[i]; pinta(); pasa(); };
  // De un promedio al siguiente, en orden. Se empieza por la última muestra.
  const vecino = (paso: number) => { const o = prom.map((_, i) => i).sort((a, b) => prom[a] - prom[b]), i = o.indexOf(elegida < 0 ? prom.length - 1 : elegida); elegir(o[Math.max(0, Math.min(o.length - 1, i + paso))]); };
  m.s.addEventListener("click", (e) => { if (n === N) return; const q = punto(m.s, e), d = sitios(prom, cuadro()).p.map((p) => Math.hypot(p[0] - q[0], p[1] - q[1])), i = d.indexOf(Math.min(...d)); if (d[i] < 24) elegir(i); });
  m.s.style.cursor = "pointer";
  const f = fila(c.raiz);
  boton(f, "Tomar una muestra", () => { saca(1); pinta(true); pasa(); }, true);
  boton(f, "Tomar 100", () => { saca(100); pinta(); pasa(); });
  const g = fila(c.raiz);
  boton(g, "Promedio menor", () => vecino(-1)); boton(g, "Promedio mayor", () => vecino(1));
  const mn = mando(c.raiz, { rotulo: "Hogares por muestra", letra: "n", min: 10, max: 900, paso: 10, valor: n, alMover: (v) => { n = v; prom = []; muestras = []; saca(120); pinta(); altura = meta(); ciudad.pon(sel, altura); lee(); } });
  el("p", "rotulo", "Toca cada parte de la fórmula y mira la ciudad", c.raiz);
  const caja = el("div", "", "", c.raiz), explica = dice(c.raiz, "4.4em");
  const lee = () => {
    caja.innerHTML = "";
    elige(caja, [["N", `1 − ${n}/900`], ["S", `S = ${fijo(SC, 1)}`], ["n", `n = ${n}`], ["", "Nada"]], parte, (v) => { parte = v; pasa(); lee(); caja.querySelector<HTMLElement>("[aria-pressed=true]")?.focus(); });
    explica.textContent = ({ "": "", n: `Los ${n} hogares que entrevistaste. Mientras más son, más se compensan los valores extremos, y el error baja con la raíz de n.`, S: "Cuánto se aleja cada hogar del promedio. Si todos gastaran lo mismo, bastaría con entrevistar a uno.", N: n === N ? "Ya no queda nadie sin entrevistar. Sin azar, no hay error." : `Los ${N - n} hogares que no entrevistaste. El error viene solo de ellos. Mientras menos queden, menor es.` } as Record<string, string>)[parte];
  };
  saca(120); altura = meta(); ciudad.pon(sel, altura); lee();
  c.dibuja(() => pinta());
  c.alSalir(() => para());
};

/** Las cuatro casas con sus indicadoras Z. */
export const indicadoras: Figura = (c) => {
  let k = 2;
  elige(c.raiz, PARES.map((p, i) => [i, nombres(p)] as const), k, (v) => { k = v; pinta(); }, "Muestra");
  const d = el("div", "dos-lados", "", c.raiz), s = svg(el("div", "", "", d), "Las cuatro casas con el valor de su indicadora"), cuenta = el("div", "cuenta-grande", "", d);
  cuenta.setAttribute("aria-live", "polite");
  const pinta = () => {
    const on = new Set(PARES[k]), t = Math.min(27, (17 * 440) / s.ancho());
    s.pon(440, 380, CASAS.map((v, i) => { const x = 110 * i + 18; return casa(x, 232, v, 22, on.has(i) ? C.muestra : C.poblacion) + txt(x + 37, 258, `${LETRAS[i]}: ${v}`, { a: "middle", t: 17 }) + rec(x + 9, 274, 56, 44, on.has(i) ? C.muestra : "none", filete) + txt(x + 37, 305, on.has(i) ? 1 : 0, { a: "middle", t: 28, lectura: true, color: on.has(i) ? "#fff" : C.tinta }); }).join("") + lin([0, 232], [440, 232]) + apunta([4, 50], [55, 156], ["su gasto", "no cambia"], { a: "start", t }) + PARES[k].map((i, j) => (j ? flechita([232, 372 - t - 2], [110 * i + 46, 324], 0.12) : apunta([220, 372], [110 * i + 55, 324], ["1: estas dos salieron"], { debajo: true, t }))).join(""));
    cuenta.innerHTML = `<p>ȳ = ½ (${CASAS.map((v, i) => `<b>${on.has(i) ? 1 : 0}</b> × ${v}`).join(" + ")})</p><p>ȳ = <b>${num(media(PARES[k].map((i) => CASAS[i])))}</b></p>`;
  };
  c.dibuja(pinta);
};

/** Cuatro casas que se mueven y los seis promedios. */
export const casasMuestras: Figura = (c) => {
  const v = [...CASAS], d = el("div", "dos-lados", "", c.raiz), izq = el("div", "", "", d), der = el("div", "", "", d);
  const a = svg(izq, "Cuatro casas; su altura es el gasto diario", "tirar"), b = svg(der, "Las seis muestras de dos casas y sus promedios"), nota = dice(c.raiz);
  a.s.setAttribute("role", "group");
  const pon = (i: number, x: number) => { v[i] = Math.max(1, Math.min(14, Math.round(x))); pinta(); };
  arrastra(a.s, (i, p) => pon(i, (300 - p[1]) / 19), (i, dx, dy) => pon(i, v[i] + dx + dy));
  const pinta = () => {
    const mu = media(v), pr = PARES.map((p) => media(p.map((i) => v[i])));
    a.pon(440, 340, v.map((g, i) => { const x = 110 * i + 18; return casa(x, 300, g, 19, C.poblacion) + txt(x + 37, 330, `${LETRAS[i]}: ${g}`, { a: "middle", t: 17 }); }).join("") + lin([0, 300], [440, 300]) + real([0, 300 - mu * 19], [440, 300 - mu * 19]) + txt(4, 292 - mu * 19, `Media: ${num(mu)}`, { w: 600, halo: C.escena })
      + v.map((g, i) => `<rect data-asa="${i}" tabindex="0" role="slider" aria-label="Gasto de la casa ${LETRAS[i]}" aria-valuemin="1" aria-valuemax="14" aria-valuenow="${g}" x="${110 * i + 8}" y="${260 - g * 19}" width="94" height="${g * 19 + 80}" fill="transparent" style="cursor:ns-resize;touch-action:none"/>`).join(""));
    const W = b.ancho(), H = 330, T = 44, G = 36, X = (x: number) => 14 + ((x - 1) / 13) * (W - 28), pila: Record<number, number> = {}, cel = W / 6;
    b.pon(W, H + T + G, `<g transform="translate(0,${T})">` + PARES.map((p, k) => { const x = k * cel, w = Math.min(28, cel / 2 - 5); return p.map((i, j) => rec(x + 4 + j * (w + 3), 124 - v[i] * 7.6, w, v[i] * 7.6, C.muestra) + txt(x + 4 + w / 2 + j * (w + 3), 142, LETRAS[i], { a: "middle" })).join("") + rec(x + 2, 152, cel - 8, 34, C.estimacion) + txt(x + cel / 2 - 2, 175, num(pr[k]), { a: "middle", t: 19, lectura: true, color: "#fff" }); }).join("") + apunta([cel * 1.05, 214], [cel * 0.5, 191], ["su promedio"], { a: "start", debajo: true, curva: 0.3 }) + `</g><g transform="translate(0,${T + G})">`
      + real([X(mu), 206], [X(mu), H - 28]) + lin([0, H - 28], [W, H - 28]) + pr.map((x) => { const n = (pila[x] = (pila[x] ?? 0) + 1); return circ(X(x), H - 41 - (n - 1) * 21, 10, C.estimacion, `stroke="${C.escena}" stroke-width="1.5"`); }).join("") + [2, 4, 6, 8, 10, 12, 14].map((x) => txt(X(x), H - 8, x, { a: "middle" })).join("") + "</g>" + apunta([2, 16], [cel * 0.5, T + 116 - Math.max(v[0], v[1]) * 7.6], ["una muestra: A y B"], { a: "start" }));
    const va = media(pr.map((x) => (x - mu) ** 2));
    nota.textContent = `El promedio de los seis promedios es ${num(media(pr))}, igual al de las cuatro casas. La varianza dice cuánto se dispersan: ${num(va)}, y su raíz, el error estándar, ${num(Math.sqrt(va))}.`;
  };
  c.dibuja(pinta);
};

/** Dividir entre n o entre n − 1, con cuadrados. */
export const cuadrados: Figura = (c) => {
  let quita = 0;
  elige(c.raiz, [[0, "Dividir entre n"], [1, "Dividir entre n − 1"]], quita, (v) => { quita = v; pinta(); });
  const s = svg(c.raiz, "Varianza de cada muestra dibujada como un cuadrado"), nota = dice(c.raiz);
  const pinta = () => {
    const re = S2(CASAS), V = PARES.map((p) => S2(p.map((i) => CASAS[i]), quita)), m = media(V), W = s.ancho(), chico = W < 800, u = (chico ? Math.min(150, W / 3 - 14) : W / 9) / Math.sqrt(18), T = 44, H = chico ? 500 : 220;
    const q = (x: number, y: number, a: number, f: string, e = "") => rec(x, y - Math.sqrt(a) * u, Math.sqrt(a) * u, Math.sqrt(a) * u, f, e);
    const fx = chico ? 4 : W * 0.76, fy = chico ? H - 60 : 150;
    s.pon(W, H + T, `<g transform="translate(0,${T})">` + V.map((v, k) => { const x = chico ? (k % 3) * (W / 3) + 4 : k * (W / 8.2) + 4, y = chico ? (k > 2 ? 260 : 120) : 150; return q(x, y, v, C.estimacion) + lin([x, y], [x + (chico ? W / 3 - 12 : W / 9), y]) + txt(x, y + 24, `${nombres(PARES[k])}: ${num(v)}`, { t: 16 }); }).join("")
      + q(fx, fy, m, C.estimacion) + q(fx, fy, re, "none", `stroke="#fff" stroke-width="8"`) + q(fx, fy, re, "none", `stroke="${C.real}" stroke-width="4"`) + txt(fx, fy + 26, `Promedio de las seis: ${num(m)}`, { t: 16 }) + txt(fx, fy + 48, `Real: ${num(re)}`, { t: 16 }) + "</g>"
      + apunta([2, 18], [4 + Math.sqrt(V[0]) * u * 0.6, T + (chico ? 120 : 150) - Math.sqrt(V[0]) * u - 7], chico ? ["una muestra,", "un cuadrado"] : ["cada muestra da", "su propio cuadrado"], { a: "start" })
      + (chico ? apunta([fx + Math.sqrt(re) * u + 44, T + fy - 50], [fx + Math.sqrt(re) * u + 7, T + fy - 16], ["borde rojo: la real,", "con las cuatro casas"], { a: "start", curva: -0.2 }) : apunta([fx, 18], [fx + Math.sqrt(re) * u * 0.7, T + fy - Math.sqrt(Math.max(re, m)) * u - 7], ["borde rojo: la real,", "con las cuatro casas"], { a: "start" })));
    nota.textContent = quita ? `Con n − 1, el promedio de los seis cuadrados es ${num(m)}: igual a la varianza real.` : `Con n, el promedio de los seis cuadrados es ${num(m)}. Es menor que la varianza real, ${num(re)}.`;
  };
  c.dibuja(pinta);
};

/** Cien intervalos a la vez. */
export const redes: Figura = (c) => {
  let conf = 95, n = 100, sem = 3;
  const d = el("div", "mandos", "", c.raiz);
  const g1 = el("div", "", "<p class='rotulo'>Confianza</p>", d), g2 = el("div", "", "<p class='rotulo'>Hogares por muestra</p>", d);
  elige(g1, [[80, "80 %"], [95, "95 %"], [99, "99 %"]], conf, (v) => { conf = v; pinta(); });
  elige(g2, [[50, "50"], [100, "100"], [400, "400"]], n, (v) => { n = v; pinta(); });
  boton(d, "Sacar otras cien", () => { sem++; pinta(); }, true);
  const s = svg(c.raiz, "Cien intervalos de confianza"), nota = dice(c.raiz);
  const pinta = () => {
    const r = azar(sem * 131 + n), z = cuantil(0.5 + conf / 200), W = s.ancho(), H = 330, lo = MU - 7, hi = MU + 7, y = (v: number) => 14 + ((hi - Math.max(lo, Math.min(hi, v))) / (hi - lo)) * (H - 28), a = (W - 4) / 100;
    let ok = 0, dib = "", falla: [number, number] | undefined;
    const T = 48;
    for (let i = 0; i < 100; i++) {
      const x = sortea(TODOS, n, r).map((k) => GASTO[k]), m = media(x), e = z * Math.sqrt(((1 - n / N) * S2(x)) / n), si = Math.abs(m - MU) <= e, px = 2 + a * (i + 0.5);
      if (si) ok++; else if (!falla && px > W * 0.2) falla = [px, y(m + e)];
      dib += lin([px, y(m + e)], [px, y(m - e)], si ? C.estimacion : "#fff", Math.max(2, a * (si ? 0.5 : 0.75))) + circ(px, y(m), Math.min(4, a * 0.42), si ? C.estimacion : "#fff", si ? "" : filete);
    }
    s.pon(W, H + T, `<g transform="translate(0,${T})">${dib}${real([0, y(MU)], [W, y(MU)], 3)}</g>` + txt(4, 18, `Rojo, el real: ${fijo(MU, 1)}`, { w: 600 }) + (falla ? apunta([Math.max(W < 560 ? 230 : 260, Math.min(W - 80, falla[0])), 18], [falla[0], falla[1] + T - 5], ["esta red no lo contiene"], { curva: 0.06 }) : ""));
    nota.textContent = `De cien redes, ${ok} contienen el valor real. Se esperan unas ${conf}. ${conf === 99 ? "Para fallar tan poco, cada red es más ancha." : conf === 80 ? "Son redes más angostas, pero fallan más seguido." : "Prueba con más hogares: las redes se angostan y siguen acertando casi lo mismo."}`;
  };
  c.dibuja(pinta);
};

/** Población y muestra en la ciudad. */
export const poblacionMuestra: Figura = (c) => {
  let n = 100;
  const r: Azar = azar(8), ciudad = ciudad3d(c, "Los 900 hogares de La Ciudad; en negro, los de la muestra."), f = fila(c.raiz), nota = dice(c.raiz);
  const saca = () => { const s = sortea(TODOS, n, r); ciudad.pon(s, GASTO); nota.textContent = `Los 900 hogares gastan ${fijo(MU, 1)} soles en promedio. Los ${n} de esta muestra, ${fijo(promedio(s), 1)}.`; };
  boton(f, NOMBRE.otraMuestra, saca, true);
  mando(c.raiz, { rotulo: "Hogares en la muestra", min: 5, max: 400, paso: 5, valor: n, alMover: (v) => { n = v; saca(); } });
  saca();
};

/** Una suma, término a término. */
export const sumatoria: Figura = (c) => {
  let i = 0, modo: "suma" | "cuadrados" | "desvios" = "suma";
  const f = { suma: (y: number) => y, cuadrados: (y: number) => y * y, desvios: (y: number) => y - 5 }, rot = { suma: "yᵢ", cuadrados: "yᵢ²", desvios: "yᵢ − 5" };
  elige(c.raiz, [["suma", "Sumar yᵢ"], ["cuadrados", "Sumar yᵢ²"], ["desvios", "Sumar yᵢ − 5"]], modo, (v) => { modo = v; i = 0; pinta(); });
  const s = svg(c.raiz, "Los términos de la suma uno por uno"), g = fila(c.raiz), nota = dice(c.raiz);
  boton(g, "Sumar el siguiente", () => { i = i >= 4 ? 0 : i + 1; pinta(); }, true);
  const pinta = () => {
    const t = CASAS.map(f[modo]), W = s.ancho(), cel = Math.min(130, W / 4.2);
    s.pon(W, 232, CASAS.map((y, k) => { const x = k * cel + 2, on = k < i; return rec(x, 50, cel - 12, 74, on ? C.muestra : C.poblacion, filete) + txt(x + (cel - 12) / 2, 98, num(t[k]), { a: "middle", t: 30, lectura: true, color: on ? "#fff" : C.tinta }) + txt(x + (cel - 12) / 2, 150, `i = ${k + 1}`, { a: "middle", t: 16 }) + txt(x + (cel - 12) / 2, 172, `y = ${y}`, { a: "middle" }); }).join("") + txt(2, 28, `Σ ${rot[modo]}, de i = 1 a 4`, { t: 22, lectura: true }) + apunta([cel * 1.5 - 6, 222], [cel * 0.5 + 22, 156], ["la i dice qué casa toca"], { debajo: true, curva: 0.2 }));
    nota.textContent = i === 0 ? "El índice i empieza en 1. Toca el botón y sigue la suma." : `Van ${i} ${i === 1 ? "término" : "términos"}: ${t.slice(0, i).map((x) => (x < 0 ? `(${num(x)})` : num(x))).join(" + ")} = ${num(t.slice(0, i).reduce((a, b) => a + b, 0))}.${i === 4 && modo === "desvios" ? " Las distancias al promedio siempre suman cero." : ""}`;
  };
  c.dibuja(pinta);
};

/** Todas las muestras posibles, en lista. */
export const contar: Figura = (c) => {
  let g = 5, n = 2;
  const d = el("div", "mandos", "", c.raiz), nota = dice(c.raiz), s = svg(c.raiz, "Lista de todas las muestras posibles");
  mando(d, { rotulo: "Casas en el pueblo, N", min: 2, max: 7, paso: 1, valor: g, alMover: (v) => { g = v; n = Math.min(n, g); m.limite(g); m.pon(n); pinta(); } });
  const m = mando(d, { rotulo: "Casas visitadas, n", min: 1, max: g, paso: 1, valor: n, alMover: (v) => { n = v; pinta(); } });
  const pinta = () => {
    const l = combina([...Array(g).keys()], n), W = s.ancho(), u = 13, an = g * u + 18, col = Math.max(1, Math.floor(W / an)), filas = Math.ceil(l.length / col), T = 46;
    s.pon(W, filas * 30 + 6 + T, l.map((p, k) => { const x = (k % col) * an + 2, y = Math.floor(k / col) * 30 + 4 + T; return [...Array(g).keys()].map((i) => rec(x + i * u, y, u, 20, p.includes(i) ? C.muestra : C.poblacion, `stroke="${C.tinta}" stroke-width="1.5"`) + (i === 0 && p.includes(0) ? circ(x + u / 2, y + 10, 3.6, C.poblacion) : "")).join(""); }).join("") + apunta([2, 18], [2 + (n * u) / 2, T], [n === g ? "las visitas todas" : W < 560 ? "una muestra; en blanco, las no visitadas" : "cada tira es una muestra; en blanco, las casas no visitadas"], { a: "start" }));
    const con = l.filter((p) => p.includes(0)).length;
    nota.textContent = `Hay ${l.length} ${l.length === 1 ? "muestra posible" : "muestras posibles"}. La primera casa, con un punto blanco, está en ${con}: ${con}/${l.length} = ${num(con / l.length)}, que es n/N = ${n}/${g}.`;
  };
  c.dibuja(pinta);
};

/** Las cuatro varianzas como cuadrados comparables. */
export const cuatroVarianzas: Figura = (c) => {
  let n = 9;
  const r = azar(12), s = svg(c.raiz, "Las cuatro varianzas dibujadas como cuadrados"), nota = dice(c.raiz);
  let x = sortea(TODOS, n, r).map((k) => GASTO[k]);
  const saca = () => { x = sortea(TODOS, n, r).map((k) => GASTO[k]); pinta(); };
  mando(c.raiz, { rotulo: "Hogares en la muestra", min: 2, max: 100, paso: 1, valor: n, alMover: (v) => { n = v; saca(); } });
  boton(fila(c.raiz), NOMBRE.otraMuestra, saca, true);
  const pinta = () => {
    const f = 1 - n / N, v: [string, number, string, string][] = [["S²", S2C, C.poblacion, "población"], ["s²", S2(x), C.muestra, "la muestra"], ["V(ȳ)", (f * S2C) / n, C.poblacion, "del promedio"], ["V̂(ȳ)", (f * S2(x)) / n, C.estimacion, "la estimada"]];
    const W = s.ancho(), corta = W < 560, cel = W / 4, u = (cel - 14) / Math.sqrt(S2C * 1.9), H = 60 + Math.sqrt(S2C * 1.9) * u + (corta ? 110 : 96), b = H - 62;
    const cima = (k: number) => b - Math.min(cel - 8, Math.sqrt(v[k][1]) * u);
    s.pon(W, H, v.map(([a, q, col, t], k) => { const l = Math.min(cel - 8, Math.sqrt(q) * u); return rec(k * cel + 2, b - l, l, l, col, filete) + txt(k * cel + 2, b + 24, `${a} = ${num(q, 1)}`, { t: 17, lectura: true, w: 600 }) + txt(k * cel + 2, b + 46, t, { t: 14 }); }).join("") + lin([0, b], [W, b])
      + apunta([2, 20], [Math.min(cel * 0.45, 60), cima(0) - 6], corta ? ["no se", "mueve"] : ["todas las casas:", "no se mueve"], { a: "start" }) + apunta([cel + (corta ? 4 : cel * 0.3), corta ? 72 : 20], [cel * 1.5, cima(1) - 6], corta ? ["cambia"] : ["las que visitaste:", "cambia al sortear"], { a: "start", curva: -0.1 })
      + apunta([cel * 2.95, corta ? 20 : b - cel * 0.72], [cel * 2.3, cima(2) - 6], corta ? ["los promedios se", "parecen entre sí"] : ["los promedios se parecen", "más que las casas"], { curva: 0.2 }) + (corta ? "" : flechita([cel * 3.1, b - cel * 0.72 + 28], [cel * 3 + Math.sqrt(v[3][1]) * u * 0.6, cima(3) - 6], -0.2)));
    nota.textContent = `El área de cada cuadrado es una varianza. Con ${n} hogares, los dos de la derecha son ${num(n / f, 0)} veces más chicos que los de la izquierda. Mueve el mando y míralos encogerse.`;
  };
  c.dibuja(pinta);
};

/** Nube de puntos con los rectángulos de la covarianza. */
export const nube: Figura = (c) => {
  const p: [number, number][] = [[2, 3], [4, 2], [5, 6], [7, 5], [9, 9]];
  const s = svg(c.raiz, "Cinco hogares: ingreso y gasto", "tirar"), nota = dice(c.raiz);
  s.s.setAttribute("role", "group");
  let X = (_: number) => 0, Y = (_: number) => 0, W = 600;
  const H = 440, A = 80, pon = (i: number, x: number, y: number) => { p[i] = [Math.max(0, Math.min(10, Math.round(x))), Math.max(0, Math.min(10, Math.round(y)))]; pinta(); };
  arrastra(s.s, (i, q) => pon(i, (q[0] - 30) / ((W - 50) / 10), (H - 30 - q[1]) / ((H - A) / 10)), (i, dx, dy) => pon(i, p[i][0] + dx, p[i][1] + dy));
  const pinta = () => {
    W = Math.min(640, s.ancho()); X = (v) => 30 + (v * (W - 50)) / 10; Y = (v) => H - 30 - (v * (H - A)) / 10;
    const xs = p.map((q) => q[0]), ys = p.map((q) => q[1]), mx = media(xs), my = media(ys), cov = Sxy(xs, ys), sx = Math.sqrt(S2(xs)), sy = Math.sqrt(S2(ys)), alto = p.find(([a, b]) => a > mx + 1 && b > my + 1);
    s.pon(W, H, p.map(([a, b]) => { const pos = (a - mx) * (b - my) >= 0; return rec(Math.min(X(a), X(mx)), Math.min(Y(b), Y(my)), Math.abs(X(a) - X(mx)), Math.abs(Y(b) - Y(my)), pos ? C.estimacion : C.poblacion, `stroke="${pos ? "#fff" : C.tinta}" stroke-width="1.6"`); }).join("") + lin([X(mx), 44], [X(mx), H - 30], C.tinta, 2, 'stroke-dasharray="7 6"') + lin([30, Y(my)], [W - 10, Y(my)], C.tinta, 2, 'stroke-dasharray="7 6"') + lin([30, H - 30], [W - 10, H - 30]) + lin([30, 44], [30, H - 30]) + txt(W - 10, H - 8, "ingreso", { a: "end" }) + txt(36, 58, "gasto")
      + p.map(([a, b], i) => `<g data-asa="${i}" tabindex="0" role="button" aria-label="Hogar ${i + 1}: ingreso ${a}, gasto ${b}. Muévelo con las flechas." style="cursor:grab;touch-action:none">${circ(X(a), Y(b), 24, "transparent")}${circ(X(a), Y(b), 9, C.muestra)}</g>`).join("")
      + apunta([Math.max(4, Math.min(X(mx) - 60, W * (W < 560 ? 0.22 : 0.32))), 18], [X(mx) - 3, 44], ["el promedio"], { a: "start" }) + (alto ? apunta([W - 4, 18], [X(alto[0]) - 6, Y(alto[1]) - 12], [W < 560 ? "los dos altos: suma" : "gana más y gasta más: suma"], { a: "end" }) : ""));
    nota.textContent = `Azul suma, blanco resta. La covarianza es ${num(cov)}. ${sx * sy > 0 ? `Dividida entre las dos desviaciones, ${num(sx)} y ${num(sy)}, da la correlación: ${num(cov / sx / sy)}.` : "Una de las dos no varía, así que no hay correlación que calcular."}`;
  };
  c.dibuja(pinta);
};

/** El error con corrección y sin ella. */
export const correccion: Figura = (c) => {
  let g = 900, f = 0.4;
  const s = svg(c.raiz, "Error estándar según la parte de la población entrevistada"), nota = dice(c.raiz);
  elige(c.raiz, [[100, "100 hogares"], [900, "900"], [100000, "100 000"]], g, (v) => { g = v; pinta(); }, "Tamaño de la población");
  const m = mando(c.raiz, { rotulo: "Parte entrevistada, n/N", letra: "n", min: 0.02, max: 1, paso: 0.02, valor: f, formato: (v) => `${Math.round(v * 100)} %`, alMover: (v) => { f = v; pinta(); } });
  const miles = (v: number) => v.toLocaleString("en-US").replace(",", " ");
  const pinta = () => {
    const W = s.ancho(), H = 330, X = (q: number) => 10 + q * (W - 20), Y = (k: number) => H - 28 - k * (H - 90), pts = [...Array(101).keys()].map((i) => i / 100), n = Math.round(f * g);
    s.pon(W, H, rec(X(0), Y(1), X(f) - X(0), H - 28 - Y(1), C.muestra, 'opacity=".12"') + quebrada(pts.map((q) => [X(q), Y(1)]), C.poblacion, 5) + quebrada(pts.map((q) => [X(q), Y(Math.sqrt(1 - q))]), C.estimacion, 5) + lin([X(f), Y(1)], [X(f), Y(Math.sqrt(1 - f))], C.tinta, 3) + circ(X(f), Y(Math.sqrt(1 - f)), 9, C.estimacion, filete) + lin([0, H - 28], [W, H - 28]) + txt(12, Y(1) - 10, "sin corrección") + txt(X(0.62), Y(0.45), "con corrección", { halo: C.escena }) + txt(10, H - 7, "0 %") + txt(W - 10, H - 7, "100 % entrevistado", { a: "end" })
      + (f > 0.1 && f < 1 ? apunta([Math.max(W < 560 ? 200 : 130, Math.min(W - 110, X(f))), 18], [X(f) + 4, (Y(1) + Y(Math.sqrt(1 - f))) / 2], ["el error que se evita"], { curva: X(f) > W - 110 ? -0.12 : 0.12 }) : ""));
    const sc = 10 / Math.sqrt(n), co = sc * Math.sqrt(1 - f);
    cuenta(c.raiz, `= (1 − ${dato(m, miles(n))}/${miles(g)}) × 10<sup>2</sup>/${dato(m, miles(n))} = <b>${f >= 1 ? 0 : num(co * co, co < 0.3 ? 5 : 2)}</b>`);
    nota.textContent = f >= 1 ? "Se entrevistó a todos. Sin la corrección, la fórmula da un error que no existe." : `Con n = ${miles(n)} y S = 10, el error sin corregir es ${num(sc, sc < 0.1 ? 4 : 2)} y corregido, ${num(co, co < 0.1 ? 4 : 2)}: ${num(Math.sqrt(1 - f))} veces. La corrección depende de la parte entrevistada y no del tamaño de la ciudad.`;
  };
  c.dibuja(pinta);
};

/** Cuánta gente para un margen. */
export const margen: Figura = (c) => {
  let e = 0.05, p = 0.5;
  const s = svg(c.raiz, "Tamaño de muestra según el margen"), nota = dice(c.raiz);
  const n = (m: number) => (1.96 ** 2 * p * (1 - p)) / m ** 2;
  const m1 = mando(c.raiz, { rotulo: "Margen de error", letra: "e", min: 0.01, max: 0.1, paso: 0.005, valor: e, formato: (v) => `± ${num(v * 100, 1)} puntos`, alMover: (v) => { e = v; pinta(); } });
  const m2 = mando(c.raiz, { rotulo: "Proporción esperada", letra: "p", min: 0.05, max: 0.95, paso: 0.05, valor: p, formato: (v) => `${Math.round(v * 100)} %`, alMover: (v) => { p = v; pinta(); } });
  casos([m1, m2], [["Encuesta nacional", [0.03, 0.5]], ["Sondeo breve", [0.1, 0.5]], ["Hecho poco frecuente", [0.03, 0.05]]]);
  const pinta = () => {
    const W = s.ancho(), H = 300, X = (m: number) => 10 + ((m - 0.01) / 0.09) * (W - 20), Y = (k: number) => H - 28 - (Math.min(k, 2600) / 2600) * (H - 50), q = [...Array(91).keys()].map((i) => 0.01 + i / 1000).filter((m) => n(m) <= 2600), N1 = Math.ceil(n(e) - 1e-9);
    s.pon(W, H, quebrada(q.map((m) => [X(m), Y(n(m))]), C.estimacion, 5) + lin([X(e), H - 28], [X(e), Y(n(e))], C.tinta, 3) + circ(X(e), Y(n(e)), 9, C.estimacion, filete) + txt(Math.min(X(e) + 14, W - 130), Math.max(24, Y(n(e)) - 8), `${N1} personas`, { t: 18, w: 600, halo: C.escena }) + lin([0, H - 28], [W, H - 28]) + txt(10, H - 7, "± 1") + txt(W - 10, H - 7, "± 10 puntos", { a: "end" })
      + (e / 2 >= 0.01 && n(e / 2) <= 2600 ? apunta([W - 4, 20], [X(e / 2) + 9, Y(n(e / 2)) - 4], ["con la mitad del margen,", "cuatro veces más gente"], { a: "end", curva: -0.14 }) : ""));
    cuenta(c.raiz, `= 1.96<sup>2</sup> × ${dato(m2, fijo(p, 2))} × (1 − ${dato(m2, fijo(p, 2))}) / ${dato(m1, num(e, 3))}<sup>2</sup> = <b>${num(n(e), 1)}</b>`);
    nota.textContent = `Para ± ${num(e * 100, 1)} puntos hacen falta ${N1} personas, con muestra aleatoria simple y una población enorme. Con la mitad de ese margen harían falta ${Math.ceil(n(e / 2) - 1e-9)}: cuatro veces más.${n(e) > 2600 ? " El punto se sale del dibujo por arriba." : ""}`;
  };
  c.dibuja(pinta);
};

/** Cada sorteado habla por N/n hogares. */
export const pesoIdea: Figura = (c) => {
  let g = 40, n = 8, sem = 4;
  const s = svg(c.raiz, "Cada casa negra representa a las de su grupo"), nota = dice(c.raiz);
  mando(c.raiz, { rotulo: "Casas visitadas, de 40", min: 1, max: 40, paso: 1, valor: n, alMover: (v) => { n = v; pinta(); } });
  boton(fila(c.raiz), "Sortear otra vez", () => { sem++; pinta(); }, true);
  const pinta = () => {
    const y = [...Array(g).keys()].map((i) => 2 + ((i * 7) % 11)), sel = sortea([...y.keys()], n, azar(sem * 97)), on = new Set(sel), W = s.ancho(), col = 10, u = Math.min(60, W / col), tot = sel.reduce((a, i) => a + y[i], 0), T = 40, una = sel.find((i) => i < col);
    s.pon(W, u * 4 + 4 + T, y.map((v, i) => { const x = (i % col) * u + 2, t = Math.floor(i / col) * u + 2 + T; return rec(x, t, u - 6, u - 6, on.has(i) ? C.muestra : C.poblacion, filete) + txt(x + (u - 6) / 2, t + u / 2 + 3, v, { a: "middle", t: Math.min(20, u * 0.42), lectura: true, color: on.has(i) ? "#fff" : C.tinta }); }).join("") + (una === undefined ? "" : apunta([Math.max(110, Math.min(W - 110, una * u + u / 2)), 16], [una * u + u / 2 - 1, T - 1], [`esta casa representa a ${num(g / n)}`], {})));
    nota.textContent = `Cada casa visitada pesa ${g}/${n} = ${num(g / n)}. La muestra suma ${tot}, así que el total estimado es ${num(g / n)} × ${tot} = ${num((g / n) * tot, 1)}. El total real es ${y.reduce((a, b) => a + b, 0)}.`;
  };
  c.dibuja(pinta);
};

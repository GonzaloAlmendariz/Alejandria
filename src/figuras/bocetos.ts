import { azar, media, num, suma } from "../comun/numeros";
import { apunta, C, circ, filete, flecha, flechita, lin, pol, rec, txt, type P2 } from "./kit";

/** Bocetos: dibujos quietos que enseñan de dónde sale una fórmula. Reciben el ancho y los datos. */
const lienzo = (w: number, h: number, rotulo: string, d: string) => `<svg class="lienzo" viewBox="0 0 ${w} ${h}" role="img" aria-label="${rotulo}">${d}</svg>`;

/** Cada distancia al promedio es el lado de un cuadrado. La varianza reparte el área. */
const cuadrados = (w: number, y: number[]) => {
  const m = media(y), lo = Math.min(...y), hi = Math.max(...y), corta = w < 560, M = corta ? 22 : 40, u = Math.min(72, (w - 2 * M) / (hi - lo)), x0 = corta ? M : (w - u * (hi - lo)) / 2, X = (v: number) => x0 + (v - lo) * u;
  const tope = Math.max(...y.map((v) => Math.abs(v - m))) * u, base = tope + 78, total = suma(y.map((v) => (v - m) ** 2));
  let d = "";
  // Los cuadrados grandes van detrás; cada uno se apoya en su casa y llega hasta el promedio.
  for (const v of [...y].sort((a, b) => Math.abs(b - m) - Math.abs(a - m))) { const l = Math.abs(v - m) * u; d += rec(Math.min(X(v), X(m)), base - l, l, l, "var(--marcador)", 'stroke="currentColor" stroke-width="2"'); }
  d += lin([X(lo) - 16, base], [X(hi) + 16, base], "currentColor") + lin([X(m), 40], [X(m), base + 12], "currentColor", 2, 'stroke-dasharray="4 5"');
  for (const v of y) { const q = (v - m) ** 2, l = Math.abs(v - m) * u; d += circ(X(v), base, 8, C.poblacion, filete) + txt(X(v), base + 30, num(v), { a: "middle", t: 18, color: "currentColor", lectura: true }) + txt(v < m ? X(v) + (l > 90 ? 14 : 8) : X(v) - (l > 90 ? 14 : 8), base - l + 24, num(q), { a: v < m ? "start" : "end", t: 18, w: 600, color: "currentColor", lectura: true }); }
  d += apunta([X(m) + 26, 16], [X(m) + 3, 44], ["el promedio, 5"], { a: "start" });
  d += apunta([corta ? 6 : Math.max(2, X(lo) - 90), 24], [X(lo) + 24, base - tope + 3], corta ? ["distancia 3,", "área 9"] : ["esta casa está a 3 soles:", "su cuadrado mide 3 por 3"], { a: "start", curva: 0.14 });
  const t = base + 84;
  d += apunta([X(m), t], [X(m), base + 40], [`áreas: ${y.map((v) => num((v - m) ** 2)).join(" + ")} = ${num(total)}`, `repartidas entre ${y.length} − 1: ${total}/${y.length - 1}`], { debajo: true, a: "middle" });
  return lienzo(w, t + 58, "Cuatro casas en una recta. La distancia de cada una al promedio es el lado de un cuadrado, y la varianza reparte el área de todos.", d);
};

/** Dos calles de dos casas: la distancia dentro de cada calle y la que hay entre calles. */
const calles = (w: number, y: number[]) => {
  const corta = w < 560, W = Math.min(w, 620), M = corta ? 24 : 70, X = (v: number) => M + ((v - y[0]) / (y[3] - y[0])) * (W - 2 * M), m = [media(y.slice(0, 2)), media(y.slice(2))], mu = media(y), b = 176;
  let d = lin([X(mu), 74], [X(mu), b + 14], "currentColor", 2, 'stroke-dasharray="4 5"');
  m.forEach((c, k) => { const a = X(y[2 * k]), z = X(y[2 * k + 1]); d += rec(a, b - 26, z - a, 26, "var(--marcador)", 'stroke="currentColor" stroke-width="2"') + lin([X(c), b - 60], [X(c), b - 26], "currentColor", 2) + lin([X(c), b - 60], [X(mu), b - 60], "currentColor", 4) + txt(X(c), b + 58, `calle ${k + 1}`, { a: "middle", color: "currentColor" }); });
  d += lin([X(y[0]) - 16, b], [X(y[3]) + 16, b], "currentColor");
  for (const v of y) d += circ(X(v), b, 8, C.poblacion, filete) + txt(X(v), b + 32, num(v), { a: "middle", t: 18, color: "currentColor", lectura: true });
  d += apunta([X(mu), 18], [(X(m[1]) + X(mu)) / 2, b - 67], corta ? ["entre calles: si se visitan", "las dos, deja de ser azar"] : ["entre calles: está lejos una de la otra,", "pero se visitan las dos y deja de ser azar"]);
  d += apunta([X(m[0]), b + 104], [X(m[0]) + 34, b - 8], corta ? ["dentro de la calle:", "esto sí es azar"] : ["dentro de la calle: no se sabe cuál sale,", "y esto es lo único que queda"], { debajo: true, a: corta ? "middle" : "start", curva: 0.3 });
  return lienzo(w, b + 136, "Cuatro casas en dos calles. La distancia entre calles es grande y la de dentro, chica.", d);
};

/** Puntos y la recta que sale del origen: cuánto se sale cada uno. */
const origen = (w: number, q: number[]) => {
  const xs = q.filter((_, i) => i % 2 === 0), ys = q.filter((_, i) => i % 2), B = suma(ys) / suma(xs), corta = w < 560, W = Math.min(w, 560), H = 330, mx = Math.max(...xs) * 1.12, my = Math.max(B * mx, ...ys), X = (v: number) => 14 + (v / mx) * (W - 28), Y = (v: number) => H - 34 - (v / my) * (H - 60);
  let d = lin([X(0), Y(0)], [X(mx), Y(0)], "currentColor") + lin([X(0), Y(0)], [X(0), Y(my)], "currentColor") + lin([X(0), Y(0)], [X(mx), Y(B * mx)], "currentColor", 3);
  xs.forEach((x, i) => { d += lin([X(x), Y(ys[i])], [X(x), Y(B * x)], "var(--marcador)", 10) + lin([X(x), Y(ys[i])], [X(x), Y(B * x)], "currentColor", 1.6, 'stroke-dasharray="3 4"') + circ(X(x), Y(ys[i]), 7, C.muestra, 'stroke="currentColor" stroke-width="2"'); });
  d += txt(X(mx), H - 10, "familias", { a: "end", color: "currentColor" }) + txt(X(0) + 8, 24, "agua", { color: "currentColor" });
  const k = xs.length - 1, s = ys[k] < B * xs[k] ? k : k - 1;
  d += apunta([X(mx), Y(B * xs[s]) + (corta ? 104 : 96)], [X(xs[s]) + 8, Y((ys[s] + B * xs[s]) / 2) + 4], ["lo que se sale", "de la recta"], { a: "end", debajo: true, curva: 0.2 });
  d += apunta([X(xs[0]) + (corta ? 0 : 10), 62], [X(xs[1]) + 4, Y(B * xs[1]) - 5], corta ? ["todas gastan", `${num(B)} por familia`] : ["aquí estarían todas si cada", `familia gastara ${num(B)}`], { a: "start" });
  return lienzo(w, H, "Cada punto es una comunidad. La recta sale del origen y los trazos cortos son lo que cada una se aparta de ella.", d);
};

/** Efecto de diseño de una persona: ella sola vale 1 y cada compañero agrega su parecido. Todo en áreas. */
const companeros = (w: number, [b, rho]: number[]) => {
  const corta = w < 560, L = corta ? 92 : 120, l = L * Math.sqrt(rho), col = corta ? 5 : 7, x0 = corta ? 14 : 60, x1 = x0 + L + (corta ? 44 : 70), y0 = 66, filas = Math.ceil((b - 1) / col), H0 = Math.max(L, filas * (l + 6)), total = 1 + (b - 1) * rho;
  let d = rec(x0, y0, L, L, C.muestra, filete) + txt(x0 + L / 2, y0 + L / 2 + 8, "1", { a: "middle", t: 26, lectura: true, color: "#fff" }) + txt((x0 + L + x1) / 2, y0 + L / 2 + 8, "+", { a: "middle", t: 26, color: "currentColor", lectura: true });
  for (let i = 0; i < b - 1; i++) d += rec(x1 + (i % col) * (l + 6), y0 + Math.floor(i / col) * (l + 6), l, l, "var(--marcador)", 'stroke="currentColor" stroke-width="2"');
  const xf = x1 + col * (l + 6);
  d += apunta([corta ? 2 : x0 - 20, 18], [x0 + L / 2, y0 - 6], corta ? ["ella sola"] : ["lo que varía ella sola"], { a: "start" }) + apunta([corta ? w - 2 : Math.min(w - 4, xf + 110), 18], [x1 + 2.5 * (l + 6), y0 - 6], [corta ? `${b - 1} vecinos, ${num(rho)}` : `${b - 1} compañeros: cada uno agrega ${num(rho)}`], { a: "end" });
  const base = y0 + H0;
  d += apunta([corta ? w / 2 : (x0 + xf) / 2, base + 62], [x1 + (l + 6) * 1.5, base + 8], [`área total: 1 + ${b - 1} × ${num(rho)} = ${num(total)}`, "eso es el efecto de diseño"], { debajo: true });
  return lienzo(w, base + 92, "Un cuadrado grande que vale uno y muchos chicos, uno por compañero. El área de todos es el efecto de diseño.", d);
};

/** Aulas puestas en fila: un punto al azar cae más seguido en la grande. */
const enFila = (w: number, m: number[]) => {
  const corta = w < 560, W = Math.min(w, 640), M = suma(m), a = 74, h = 44, X = (v: number) => 2 + (v / M) * (W - 4);
  let d = "", x = 0;
  const k = 1, lugar = m[0] + m[k] * 0.55;
  m.forEach((v, i) => { d += rec(X(x), a, X(x + v) - X(x), h, i === k ? C.muestra : C.poblacion, filete) + txt((X(x) + X(x + v)) / 2, a + 29, v, { a: "middle", t: 18, w: 600, color: i === k ? "#fff" : C.tinta }); x += v; });
  d += apunta([X(lugar) + (corta ? 0 : 90), 18], [X(lugar), a - 5], corta ? ["cae aquí: sale la de 30"] : ["el punto cae aquí: sale el aula de 30"]);
  d += apunta([4, a + h + 54], [X(m[0] * 0.5), a + h + 6], corta ? ["la más larga:", "sale más"] : ["la de 40 es la más larga:", "le caen 40 de cada 100 puntos"], { a: "start", debajo: true }) + apunta([W - 4, a + h + 54], [X(M - m[m.length - 1] * 0.5), a + h + 6], corta ? ["la de 10,", "casi nunca"] : ["a la de 10 le caen", "10 de cada 100"], { a: "end", debajo: true });
  return lienzo(w, a + h + 84, "Cuatro aulas en fila, cada una tan larga como sus alumnos. Un punto al azar cae más seguido en la más larga.", d);
};

/** Cada manzana, con todos sus hogares, queda resumida en un número. */
const resumidas = (w: number, z: number[]) => {
  const corta = w < 560, W = Math.min(w, 620), cel = W / z.length, a = Math.min(corta ? 46 : 64, cel - 14), y0 = 62, q = azar(4), m = media(z);
  let d = "";
  z.forEach((v, i) => {
    const x = i * cel + (cel - a) / 2;
    d += rec(x, y0, a, a, "none", 'stroke="currentColor" stroke-width="2"');
    for (let k = 0; k < 10; k++) d += circ(x + a * (0.16 + 0.17 * (k % 5) + 0.03 * (q() - 0.5)), y0 + a * (k < 5 ? 0.34 : 0.68) + 4 * (q() - 0.5), corta ? 2.6 : 3.6, "currentColor");
    d += flechita([x + a / 2, y0 + a + 6], [x + a / 2, y0 + a + 34], 0.05) + rec(x + a / 2 - 19, y0 + a + 40, 38, 30, "var(--marcador)") + txt(x + a / 2, y0 + a + 62, num(v), { a: "middle", t: 20, w: 600, color: "currentColor", lectura: true });
  });
  d += apunta([4, 18], [cel / 2, y0 - 5], corta ? ["una manzana, diez hogares"] : ["una manzana con sus diez hogares"], { a: "start" });
  const b = y0 + a + 74;
  d += apunta([W / 2, b + 50], [W / 2, b + 4], [`de aquí en adelante solo existen estos ${z.length} números:`, `su promedio es ${num(m)}`].flatMap((l) => (corta && l.length > 40 ? ["de aquí en adelante solo", `existen estos ${z.length} números:`] : [l])), { debajo: true });
  return lienzo(w, b + (corta ? 100 : 80), "Cinco manzanas de diez hogares. Cada una queda resumida en un solo número.", d);
};

/** Dos grupos dentro de cada aula: suben y bajan juntos, y la brecha no cambia. */
const pares = (w: number, q: number[]) => {
  const corta = w < 560, W = Math.min(w, 620), n = q.length / 2, x0 = 10, cel = (W - x0 * 2) / n, base = 268, Y = (v: number) => base - 14 - v * 2.1, alto = q.filter((_, i) => i % 2 === 0).indexOf(Math.max(...q)), bajo = q.filter((_, i) => i % 2 === 0).indexOf(Math.min(...q.filter((_, i) => i % 2 === 0)));
  let d = lin([0, base], [W, base], "currentColor");
  for (let i = 0; i < n; i++) { const x = x0 + (i + 0.5) * cel, a = Y(q[2 * i]), b = Y(q[2 * i + 1]); d += rec(x - 9, a, 18, b - a, "var(--marcador)") + circ(x, a, 8, C.muestra, 'stroke="currentColor" stroke-width="2"') + circ(x, b, 8, C.poblacion, filete) + txt(x, base + 22, `aula ${i + 1}`, { a: "middle", t: 14, color: "currentColor" }); }
  const X = (i: number) => x0 + (i + 0.5) * cel;
  d += apunta([W - 4, 18], [X(alto) + 12, Y(q[2 * alto]) - 6], corta ? ["aula entusiasta:", "suben los dos"] : ["aula entusiasta: suben los dos"], { a: "end", curva: -0.1 }) + apunta([Math.max(corta ? 62 : 130, X(bajo)), 60], [X(bajo), Y(q[2 * bajo]) - 12], corta ? ["aula apática:", "bajan los dos"] : ["aula apática: bajan los dos"]);
  d += apunta([(X(1) + X(2)) / 2, base + 66], [X(2) - 13, Y((q[4] + q[5]) / 2)], corta ? [`la distancia es siempre ${num(q[0] - q[1])}:`, "esa no cambia"] : [`la distancia es siempre ${num(q[0] - q[1])}: esa no cambia`], { debajo: true, curva: 0.1 });
  return lienzo(w, base + (corta ? 104 : 84), "Cinco aulas. En cada una, el punto negro son las mujeres y el blanco los varones. Suben y bajan juntos, y la distancia entre los dos no cambia.", d);
};

/** Casas con la puerta más o menos abierta: el ancho negro es qué tan seguido contestan. */
const puertas = (w: number, q: number[]) => {
  const corta = w < 560, W = Math.min(w, 620), n = q.length / 2, cel = W / n, a = Math.min(76, cel - 18), y0 = 92, h = 104, X = (i: number) => i * cel + cel / 2, ult = n - 1;
  let d = "";
  for (let i = 0; i < n; i++) {
    const x = X(i) - a / 2, y = q[2 * i], f = q[2 * i + 1];
    d += lin([x - 6, y0], [X(i), y0 - 26], "currentColor", 2) + lin([X(i), y0 - 26], [x + a + 6, y0], "currentColor", 2) + rec(x, y0, a, h, C.poblacion, filete) + rec(x, y0, a * f, h, C.muestra) + txt(X(i), y0 + h + 24, `gasta ${num(y)}`, { a: "middle", color: "currentColor" }) + txt(X(i), y0 + h + 46, `abre ${num(f)}`, { a: "middle", t: 14, color: "currentColor" });
  }
  d += apunta([4, 18], [X(0) - 8, y0 - 26], corta ? ["gasta poco: casi", "siempre abre"] : ["gasta poco y casi siempre abre"], { a: "start" }) + apunta([W - 4, 18], [X(ult) + 8, y0 - 26], corta ? ["gasta más:", "casi nunca"] : ["gasta más y casi nunca abre"], { a: "end" });
  d += apunta([W / 2, y0 + h + 92], [X(1) + a * 0.1, y0 + h + 54], corta ? ["lo negro es lo que", "llega a la tabla"] : ["lo negro es lo que llega a la tabla: más de las casas que gastan poco"], { debajo: true });
  return lienzo(w, y0 + h + (corta ? 124 : 104), "Cuatro casas. Mientras más gastan, menos se abre la puerta.", d);
};

/** Cada persona es una barra igual de larga, partida entre las aulas donde está. */
const reparte = (w: number, L: number[]) => {
  const corta = w < 560, W = Math.min(w, 560), nombres = ["Ana", "Beto", "Carla"], x0 = 62, l = W - x0 - 4, y0 = 56, alto = 34, paso = 48, aulas = [["aula 1", "aula 2"], ["aula 1"], ["aula 2"]];
  let d = "";
  L.forEach((k, i) => { const y = y0 + i * paso; d += txt(0, y + 23, nombres[i], { w: 600, color: "currentColor" }); for (let j = 0; j < k; j++) d += rec(x0 + (j * l) / k, y, l / k, alto, aulas[i][j] === "aula 1" ? C.muestra : C.poblacion, filete) + txt(x0 + ((j + 0.5) * l) / k, y + 23, aulas[i][j], { a: "middle", color: aulas[i][j] === "aula 1" ? "#fff" : C.tinta }); });
  const b = y0 + L.length * paso - (paso - alto);
  d += apunta([W - 4, 18], [x0 + l * 0.6, y0 - 5], corta ? ["media Ana en cada aula"] : ["está en dos aulas: media Ana en cada una"], { a: "end" });
  d += apunta([W / 2, b + 52], [x0 + l * 0.3, b + 5], corta ? ["las tres barras miden igual:", "cada persona suma 1"] : ["las tres barras miden igual: cada persona suma 1"], { debajo: true });
  return lienzo(w, b + (corta ? 84 : 64), "Tres personas como barras iguales. La de quien está en dos aulas se parte en dos.", d);
};

/** Cada residuo es el lado de un cuadrado. La recta de mínimos cuadrados es la que deja menos área. Los x son 1, 2, 3… */
const residuos = (w: number, y: number[]) => {
  const x = y.map((_, i) => i + 1), mx = media(x), my = media(y), b = suma(x.map((v, i) => (v - mx) * y[i])) / suma(x.map((v) => (v - mx) ** 2)), a = my - b * mx, corta = w < 560;
  const u = 40, paso = Math.min(150, (w - 100) / y.length), x0 = (w - paso * (y.length - 1)) / 2 - (corta ? 14 : 20), base = 66 + Math.max(...y) * u, X = (v: number) => x0 + (v - 1) * paso, Y = (v: number) => base - v * u, r = y.map((v, i) => v - a - b * x[i]);
  let d = y.map((v, i) => { const l = Math.abs(r[i]) * u; return rec(X(x[i]), Math.min(Y(v), Y(v - r[i])), l, l, "var(--marcador)", 'stroke="currentColor" stroke-width="2"') + txt(X(x[i]) + l / 2 + (l < 60 ? 8 : 0), l < 60 ? Y(v) - 9 : (Y(v) + Y(v - r[i])) / 2 + 6, num(r[i] ** 2), { a: "middle", t: 18, w: 600, color: "currentColor", lectura: true }); }).join("");
  d += lin([X(0.55), base], [X(y.length + 0.6), base], "currentColor") + lin([X(0.55), Y(a + 0.55 * b)], [X(y.length + 0.4), Y(a + (y.length + 0.4) * b)], "currentColor", 3);
  d += y.map((v, i) => circ(X(x[i]), Y(v), 8, C.poblacion, filete) + txt(X(x[i]), base + 26, x[i], { a: "middle", t: 18, color: "currentColor", lectura: true })).join("");
  const k = r.indexOf(Math.min(...r)), n = y.length - 1;
  d += apunta([X(x[k]) + (corta ? 20 : 60), base - 44], [X(x[k]) + 11, Y(y[k]) + 5], corta ? [`gasta ${num(y[k])}; la`, `recta dice ${num(y[k] - r[k])}`] : [`gasta ${num(y[k])} y la recta dice ${num(y[k] - r[k])}:`, `el lado mide ${num(-r[k])}`], { a: "start", debajo: true, curva: -0.14 });
  d += apunta([corta ? 4 : X(1) - 60, 40], [X(1) - 3, Y(y[0]) - 12], corta ? ["un hogar"] : ["cada punto es un hogar"], { a: "start" });
  d += txt(X(n / 2 + 1), base + 54, "personas que trabajan", { a: "middle", t: 15, color: "currentColor" });
  return lienzo(w, base + 64, "Tres hogares y su recta. La distancia de cada punto a la recta es el lado de un cuadrado.", d);
};

/** Quién mueve a quién: 1, causa común; 2, en el camino; 3, consecuencia común. */
const caminos = (w: number, cuales: number[]) => {
  const casos = [
    { t: "Causa común", v: ["estudios", "gasto", "distrito"], f: [[2, 0], [2, 1], [0, 1]], n: ["mueve a los dos:", "se controla"] },
    { t: "En el camino", v: ["estudios", "salario", "ocupación"], f: [[0, 2], [2, 1], [0, 1]], n: ["es parte del efecto:", "no se controla"] },
    { t: "Consecuencia común", v: ["interés", "confianza", "contestar"], f: [[0, 2], [1, 2]], n: ["los dos la mueven:", "no se controla"] },
  ];
  const col = w >= 190 * cuales.length ? cuales.length : 1, a = Math.min(330, w / col), aw = a < 260 ? 84 : 100, t = a < 260 ? 15 : 16, alto = 262, m = (w - a * col) / 2;
  const d = cuales.map((q, i) => {
    const c = casos[q - 1], ox = m + (i % col) * a, oy = Math.floor(i / col) * alto, cx = ox + a / 2, s = Math.min(107, a / 2 - aw / 2 - 5), P: P2[] = [[cx - s, oy + 218], [cx + s, oy + 218], [cx, oy + 122]], ah = 34;
    // La flecha sale y llega al borde de cada rótulo.
    const une = ([de, a2]: number[]) => { const p = P[de], r = P[a2], dx = r[0] - p[0], dy = r[1] - p[1], k = Math.min((aw / 2 + 5) / Math.abs(dx || 1e-9), (ah / 2 + 5) / Math.abs(dy || 1e-9)); return flecha([p[0] + dx * k, p[1] + dy * k], [r[0] - dx * k, r[1] - dy * k], "currentColor", 2.6); };
    return txt(cx, oy + 22, c.t, { a: "middle", t: a < 260 ? 18 : 19, w: 600, color: "currentColor", lectura: true }) + c.f.map(une).join("") + P.map((p, k) => rec(p[0] - aw / 2, p[1] - ah / 2, aw, ah, k === 2 ? "var(--marcador)" : C.poblacion, 'stroke="currentColor" stroke-width="2"') + txt(p[0], p[1] + 5, c.v[k], { a: "middle", t, color: k === 2 ? "currentColor" : C.tinta })).join("") + apunta([cx, oy + 52], [cx + 34, oy + 102], c.n, { a: "middle", curva: -0.3 });
  }).join("");
  return lienzo(w, Math.ceil(cuales.length / col) * alto, `${cuales.map((q) => { const c = casos[q - 1]; return `${c.t}: ${c.f.map(([x, y]) => `${c.v[x]} mueve a ${c.v[y]}`).join(", ")}`; }).join(". ")}.`, d);
};

/** La flecha (a, b) es el lado largo de un triángulo recto. */
const pitagoras = (w: number, [a, b]: number[]) => {
  const corta = w < 460, u = Math.min(58, (w - (corta ? 130 : 210)) / a), x0 = Math.max(24, (w - a * u) / 2 - 30), y0 = 34 + b * u, A: P2 = [x0, y0], B: P2 = [x0 + a * u, y0], T: P2 = [x0 + a * u, y0 - b * u];
  const d = pol([A, B, T], "var(--marcador)") + lin(A, B, "currentColor") + lin(B, T, "currentColor") + rec(B[0] - 14, B[1] - 14, 14, 14, "none", 'stroke="currentColor" stroke-width="1.6"') + flecha(A, T, "currentColor", 5)
    + txt((A[0] + B[0]) / 2, y0 + 24, num(a), { a: "middle", t: 18, color: "currentColor", lectura: true }) + txt(B[0] + 12, y0 - (b * u) / 2 + 6, num(b), { t: 18, color: "currentColor", lectura: true })
    + apunta([x0, 18], [x0 + a * u * 0.45, y0 - b * u * 0.45 - 9], [`mide ${num(Math.hypot(a, b))}`], { a: "start" })
    + apunta([(A[0] + B[0]) / 2, y0 + 82], [(A[0] + B[0]) / 2 + 2, y0 + 32], ["la primera persona"], { debajo: true, curva: 0.1 }) + apunta([Math.min(w - 4, B[0] + 130), y0 - 4], [B[0] + 26, y0 - (b * u) / 2 + 4], ["la segunda"], { a: "end", debajo: true });
  return lienzo(w, y0 + 94, `Un triángulo recto con lados ${num(a)} y ${num(b)}. La flecha es el lado largo y mide ${num(Math.hypot(a, b))}.`, d);
};

/** De dónde sale ad − bc: el paralelogramo dentro de su rectángulo y las seis piezas que sobran. */
const rectangulo = (w: number, [a, b, c, d]: number[]) => {
  const corta = w < 460, u = Math.min(120, (w - 40) / (a + b)), x0 = (w - (a + b) * u) / 2, y0 = 50 + (c + d) * u, P = (x: number, y: number): P2 => [x0 + x * u, y0 - y * u], borde = 'stroke="currentColor" stroke-width="1.8"';
  const pieza = (x: number, y: number, s: string) => txt(P(x, y)[0], P(x, y)[1] + 6, s, { a: "middle", t: 16, color: "currentColor", lectura: true });
  const dib = pol([P(0, 0), P(a, c), P(a + b, c + d), P(b, d)], "var(--marcador)") + pol([P(0, 0), P(a + b, 0), P(a + b, c + d), P(0, c + d)], "none", borde) + pol([P(0, 0), P(a, c), P(a + b, c + d), P(b, d)], "none", 'stroke="currentColor" stroke-width="2.6"')
    + lin(P(a, 0), P(a, c), "currentColor", 1.8) + lin(P(a, c), P(a + b, c), "currentColor", 1.8) + lin(P(0, d), P(b, d), "currentColor", 1.8) + lin(P(b, d), P(b, c + d), "currentColor", 1.8)
    + pieza(a * 0.68, c * 0.3, "ac/2") + pieza(b + a * 0.32, d + c * 0.7, "ac/2") + pieza(a + b / 2, c / 2, "bc") + pieza(b / 2, d + c / 2, "bc") + pieza(b * 0.32, d * 0.72, "bd/2") + pieza(a + b * 0.68, c + d * 0.28, "bd/2")
    + apunta([x0, 18], P(b * 0.5, c + d), corta ? ["sobra"] : ["lo de afuera sobra"], { a: "start" }) + apunta([P(a * 0.45, 0)[0], y0 + 46], P(a * 0.36, c + d * 0.2), ["lo que queda es ad − bc"], { debajo: true, curva: 0.12 });
  return lienzo(w, y0 + 58, "Un paralelogramo dentro de un rectángulo. Alrededor sobran dos pares de triángulos y dos rectángulos iguales.", dib);
};

/** Una flecha, su sombra a plomo sobre otra y lo que le falta para tocarla. */
const sombra = (w: number, [x, y, g]: number[]) => {
  const corta = w < 460, u = Math.min(64, (w - (corta ? 90 : 220)) / x), t = (g * Math.PI) / 180, x0 = (w - x * u) / 2 - (corta ? 20 : 30), y0 = 40 + y * Math.sin(t) * u, O: P2 = [x0, y0], X: P2 = [x0 + x * u, y0], Y: P2 = [x0 + y * Math.cos(t) * u, y0 - y * Math.sin(t) * u], S: P2 = [Y[0], y0];
  const d = pol([O, S, Y], "var(--marcador)") + lin(Y, S, "currentColor", 2, 'stroke-dasharray="5 5"') + rec(S[0] - 13, S[1] - 13, 13, 13, "none", 'stroke="currentColor" stroke-width="1.6"') + flecha(O, X, "currentColor", 5) + flecha(O, Y, "currentColor", 5) + lin([O[0], y0 + 10], [S[0], y0 + 10], "currentColor", 5)
    + txt(X[0] + 10, X[1] + 6, "x", { t: 20, w: 600, color: "currentColor", lectura: true }) + txt(Y[0] - 14, Y[1] - 4, "y", { a: "middle", t: 20, w: 600, color: "currentColor", lectura: true })
    + apunta([(O[0] + S[0]) / 2, y0 + 62], [(O[0] + S[0]) / 2 + 2, y0 + 18], [corta ? "cuánto avanza" : "la sombra: cuánto avanza"], { debajo: true, curva: 0.1 }) + apunta([w - 4, 20], [S[0] + 6, (Y[1] + y0) / 2], corta ? ["cuánto sube"] : ["lo que falta: cuánto sube"], { a: "end" });
  return lienzo(w, y0 + 74, "Dos flechas que salen del mismo punto. Desde la punta de y se baja a plomo sobre x: eso marca cuánto avanza y cuánto sube.", d);
};

export const bocetos: Record<string, (w: number, datos: number[]) => string> = { cuadrados, residuos, caminos, calles, origen, companeros, fila: enFila, resumidas, pares, puertas, reparte, pitagoras, rectangulo, sombra };

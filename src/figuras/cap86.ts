import { fijo, num } from "../comun/numeros";
import { C, casos, circ, cuenta, dato, dice, el, filete, lin, mando, rec, svg, txt, type Figura } from "./kit";
import { conNotas } from "./notas";

const TINTA = `stroke="${C.tinta}" stroke-width="1.5"`;
const pct = (v: number, d = 0) => `${fijo(100 * v, d)} %`;
type Lienzo = ReturnType<typeof svg>;
const pon = (s: Lienzo, W: number, H: number, d: string, o: Parameters<typeof conNotas>[3] = {}) => { const N = conNotas(W, H, d, o); s.pon(N.W, N.H, N.s); };
const rotulo = (W: number, y: number, t: string, z: string) => txt(0, y - 8, t, { w: 600 }) + txt(W, y - 8, z, { a: "end", w: 600 });
/** Barra de 0 a `max` con su rótulo y su cifra arriba. */
const barra = (W: number, y: number, v: number, max: number, t: string, z: string, color: string) => rotulo(W, y, t, z) + rec(0, y, W, 22, C.poblacion, filete) + rec(0, y, W * Math.min(1, Math.max(0, v / max)), 22, color);
const leyenda = (X: number, y: number, z: string, t: string) => rec(X, y - 11, 14, 14, z, TINTA) + txt(X + 20, y, t, { t: 14 });

/** Números entre 0 y 1, siempre los mismos para una semilla. */
const azar = (n: number, semilla: number) => { let x = semilla; return Array.from({ length: n }, () => (x = (x * 16807) % 2147483647) / 2147483647); };

/** Una lista numerada, los pocos números vistos y lo que estima cada muestra. */
export const numerosSerie: Figura = (c) => {
  let N = 200, k = 5, vez = 3;
  const s = svg(c.raiz, "Números vistos en una lista, el total estimado y el real"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Hay en realidad", min: 60, max: 300, paso: 10, valor: N, alMover: (v) => { N = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Vistos", letra: "k", min: 2, max: 20, paso: 1, valor: k, alMover: (v) => { k = v; pinta(); } });
  const m3 = mando(g, { rotulo: "Muestra", min: 1, max: 40, paso: 1, valor: vez, alMover: (v) => { vez = v; pinta(); } });
  casos([m1, m2, m3], [["Cinco vistos", [200, 5, 3]], ["Dos vistos", [200, 2, 3]], ["Veinte vistos", [200, 20, 3]]]);
  const ve = (v: number) => { const S = new Set<number>(); for (const r of azar(400, 7919 * v + 13).slice(9)) { if (S.size === k) break; S.add(1 + Math.floor(r * N)); } return [...S].sort((a, b) => a - b); };
  const total = (l: number[]) => l[l.length - 1] * (1 + 1 / k) - 1;
  const pinta = () => {
    const W = s.ancho(), max = N * 1.55, X = (v: number) => (Math.min(v, max) / max) * W, l = ve(vez), M = l[k - 1], e = total(l), y = 30, y2 = 170;
    const puntos = Array.from({ length: 40 }, (_, i) => total(ve(i + 1))), alto = new Map<number, number>();
    const nube = puntos.map((p, i) => { const q = Math.round(X(p) / 9), h = alto.get(q) ?? 0; alto.set(q, h + 1); return circ(Math.min(W - 5, Math.max(5, q * 9)), y2 - 6 - h * 9, 4, i + 1 === vez ? C.estimacion : C.claro, 'stroke="none"'); }).join("");
    pon(s, W, 236, txt(0, 14, "La lista, del 1 al último", { w: 600 }) + rec(0, y, X(N), 34, C.poblacion, filete) + rec(X(M), y, Math.max(0, X(e) - X(M)), 34, C.claro) + l.map((v) => lin([X(v), y], [X(v), y + 34], C.muestra, 3)).join("") + lin([X(e), y - 6], [X(e), y + 44], C.estimacion, 4) + txt(0, y + 58, `vistos: ${l.length > 7 ? `${l.slice(0, 3).join(", ")} … ${M}` : l.join(", ")}`, { t: 14 }) + txt(0, 112, "Lo que estiman 40 muestras", { w: 600 }) + nube + lin([0, y2], [W, y2], C.tinta, 1) + lin([X(N), y], [X(N), y2 + 8], C.real, 3) + leyenda(0, 200, C.estimacion, `estimado, ${fijo(e, 0)}`) + leyenda(W / 2, 200, C.real, `real, ${N}`) + txt(0, 228, "Cada punto es otra muestra.", { t: 14 }));
    cuenta(c.raiz, `= ${M} + ${M} / ${dato(m2, k)} − 1 = <b>${fijo(e, 1)}</b>`);
    nota.textContent = `El más alto que se vio es ${M}. La estimación da ${fijo(e, 0)}, y hay ${N}. ${k < 5 ? "Con tan pocos, otra muestra puede dar algo muy distinto." : "Mueve la muestra para ver otra."}`;
  };
  c.dibuja(pinta);
};

/** Temas que ya salieron y los que faltan, como mínimo. */
export const temasNoVistos: Figura = (c) => {
  let T = 24, a = 6, b = 4;
  const s = svg(c.raiz, "Temas que ya salieron y mínimo de temas que faltan"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Temas que ya salieron", letra: "T", min: 20, max: 40, paso: 1, valor: T, alMover: (v) => { T = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Los dijo una sola persona", letra: "a", min: 0, max: 12, paso: 1, valor: a, alMover: (v) => { a = v; pinta(); } });
  const m3 = mando(g, { rotulo: "Los dijeron dos", letra: "b", min: 1, max: 8, paso: 1, valor: b, alMover: (v) => { b = v; pinta(); } });
  casos([m1, m2, m3], [["El ejemplo", [24, 6, 4]], ["Casi todo repetido", [24, 1, 6]], ["Muchos de una vez", [24, 12, 3]]]);
  const pinta = () => {
    const W = s.ancho(), q = W / 14, h = 26, f = (a * a) / (2 * b), n = T + Math.floor(f), tot = T + f, filas = Math.ceil(n / 14), y = 30 + filas * h;
    const caja = (i: number, z: string, x = "") => rec((i % 14) * q + 1, 26 + Math.floor(i / 14) * h, q - 4, h - 5, z, x || filete);
    pon(s, W, y + 118, txt(0, 14, "Cada cuadro es un tema", { w: 600 }) + Array.from({ length: Math.min(n, 98) }, (_, i) => (i < T - a - b ? caja(i, C.muestra) : i < T - a ? caja(i, C.claro) : i < T ? caja(i, C.poblacion) : caja(i, "none", `stroke="${C.estimacion}" stroke-width="2" stroke-dasharray="4 3"`))).join("") + leyenda(0, y + 14, C.muestra, "tres personas o más") + leyenda(W / 2, y + 14, C.claro, "dos") + leyenda(0, y + 38, C.poblacion, "una sola") + rec(W / 2, y + 27, 14, 14, "none", `stroke="${C.estimacion}" stroke-width="2" stroke-dasharray="4 3"`) + txt(W / 2 + 20, y + 38, "falta, por lo menos", { t: 14 }) + barra(W, y + 80, T, tot, "Ya salió, como mucho", pct(T / tot), C.estimacion));
    cuenta(c.raiz, `= ${dato(m1, T)} + ${dato(m2, a)}<sup>2</sup> / (2 × ${dato(m3, b)}) = <b>${fijo(tot, 1)}</b>`);
    nota.textContent = f < 1 ? "Casi nada apareció una sola vez. Falta poco o nada de lo que esta gente diría." : `Faltan al menos ${fijo(f, 1)} temas. ${a > 8 ? "Con tantos temas de una sola persona, conviene seguir." : ""}`;
  };
  c.dibuja(pinta);
};

/** Dos pasadas y lo que queda sin ver. */
export const segundaRevision: Figura = (c) => {
  let a = 40, b = 10;
  const s = svg(c.raiz, "Lo que halla cada pasada y lo que queda"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Primera pasada", letra: "c_1", min: 30, max: 80, paso: 1, valor: a, alMover: (v) => { a = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Segunda pasada", letra: "c_2", min: 0, max: 25, paso: 1, valor: b, alMover: (v) => { b = v; pinta(); } });
  casos([m1, m2], [["El barrio", [40, 10]], ["Baja mucho", [60, 3]], ["Casi no baja", [30, 24]]]);
  const pinta = () => {
    const W = s.ancho(), t = (a * a) / (a - b), q = t - a - b, X = (v: number) => (v / t) * W;
    pon(s, W, 232, rotulo(W, 26, "Todo lo que había", fijo(t, 1)) + rec(0, 26, W, 44, C.poblacion, filete) + rec(0, 26, X(a), 44, C.muestra) + rec(X(a), 26, X(b), 44, C.claro) + rec(X(a + b), 26, X(q), 44, C.estimacion) + leyenda(0, 98, C.muestra, `primera, ${a}`) + leyenda(W / 2, 98, C.claro, `segunda, ${b}`) + leyenda(0, 122, C.estimacion, `queda, al menos ${fijo(q, 1)}`) + barra(W, 176, 1 - b / a, 1, "Halla cada pasada", pct(1 - b / a), C.estimacion) + txt(0, 222, "La cuenta supone el mismo cuidado en las dos.", { t: 14 }));
    cuenta(c.raiz, `= ${dato(m1, a)}<sup>2</sup> / (${a} − ${dato(m2, b)}) = <b>${fijo(t, 1)}</b>`);
    nota.textContent = b === 0 ? "La segunda no halló nada. La cuenta dice que no queda nada, y lo muy difícil de ver no avisa." : `De cada 100 que quedan, una pasada encuentra ${fijo(100 * (1 - b / a), 0)}. ${q > 20 ? "Hace falta otra pasada." : ""}`;
  };
  c.dibuja(pinta);
};

/** Un cuadro cosechado y lo que entra por el borde. */
export const corteCosecha: Figura = (c) => {
  let l = 1, d = 0.05;
  const s = svg(c.raiz, "Cuadro de cosecha y franja que se corta de más"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Lado del cuadro, en metros", letra: "l", min: 1, max: 10, paso: 1, valor: l, alMover: (v) => { l = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Se pasa en cada borde, en metros", letra: "d", min: 0, max: 0.2, paso: 0.01, valor: d, formato: (v) => fijo(v, 2), alMover: (v) => { d = v; pinta(); } });
  casos([m1, m2], [["Un metro", [1, 0.05]], ["Cinco metros", [5, 0.05]], ["Un metro y descuido", [1, 0.15]]]);
  const pinta = () => {
    const W = s.ancho(), L = Math.min(W, 210), t = l + 2 * d, u = L / t, r = (t / l) ** 2, x0 = (W - L) / 2, y0 = 10, n = Math.min(24, Math.round(t * 5));
    const matas = Array.from({ length: n * n }, (_, i) => circ(x0 + ((i % n) + 0.5) * (L / n), y0 + (Math.floor(i / n) + 0.5) * (L / n), Math.min(4, L / n / 4), C.muestra, 'stroke="none"')).join("");
    pon(s, W, y0 + L + 92, rec(x0, y0, L, L, C.estimacion) + rec(x0 + d * u, y0 + d * u, l * u, l * u, C.poblacion, TINTA) + matas + leyenda(0, y0 + L + 24, C.estimacion, "franja que no le toca") + barra(W, y0 + L + 60, r - 1, 1, "Se cuenta de más", pct(r - 1), C.estimacion));
    cuenta(c.raiz, `= ((${dato(m1, l)} + 2 × ${dato(m2, fijo(d, 2))}) / ${l})<sup>2</sup> = <b>${fijo(r, 3)}</b>`);
    nota.textContent = d === 0 ? "Sin pasarse del borde, el cuadro dice lo que rinde ese pedazo." : `Con ${fijo(100 * d, 0)} centímetros de más por lado se cuenta ${pct(r - 1, r - 1 < 0.1 ? 1 : 0)} de más.`;
  };
  c.dibuja(pinta);
};

/** La semana de un hogar, por día y por persona. */
export const residuosHogar: Figura = (c) => {
  let q = 14, k = 4, P = 50;
  const s = svg(c.raiz, "Kilos de un hogar repartidos en días y personas"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Kilos en siete días", letra: "q", min: 4, max: 42, paso: 0.5, valor: q, formato: (v) => fijo(v, 1), alMover: (v) => { q = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Personas del hogar", letra: "k", min: 1, max: 8, paso: 1, valor: k, alMover: (v) => { k = v; pinta(); } });
  const m3 = mando(g, { rotulo: "Habitantes del distrito, en miles", min: 5, max: 200, paso: 5, valor: P, alMover: (v) => { P = v; pinta(); } });
  casos([m1, m2, m3], [["Hogar de cuatro", [14, 4, 50]], ["Persona sola", [7, 1, 50]], ["Hogar grande", [21, 8, 50]]]);
  const pinta = () => {
    const W = s.ancho(), v = q / (7 * k), w = W / 7, h = 30, parte = [0.9, 1.05, 0.8, 0.95, 1.1, 1.3, 0.9], mx = 42 / 7 * 1.3;
    const dias = ["L", "M", "M", "J", "V", "S", "D"].map((t, i) => { const a = (q / 7) * parte[i], z = (a / mx) * 110; return rec(i * w + 3, 24, w - 8, 110, C.poblacion, filete) + rec(i * w + 3, 134 - z, w - 8, z, C.muestra) + txt(i * w + w / 2 - 1, 152, t, { a: "middle", t: 14 }); }).join("");
    pon(s, W, 270, txt(0, 14, "Kilos de cada día, sin el primero", { w: 600 }) + dias + barra(W, 184, v, 2, "Por persona al día", `${fijo(v, 2)} kg`, C.estimacion) + txt(0, 184 + h + 18, `Si todos fueran así: ${num(Math.round(v * P))} toneladas al día`, { t: 14 }) + txt(0, 256, `en un distrito de ${P} mil habitantes.`, { t: 14 }));
    cuenta(c.raiz, `= ${dato(m1, fijo(q, 1))} / (7 × ${dato(m2, k)}) = <b>${fijo(v, 2)}</b>`);
    nota.textContent = `Este hogar bota ${fijo(q / 7, 1)} kilos al día entre ${k} ${k === 1 ? "persona" : "personas"}. Un solo hogar no describe a un distrito.`;
  };
  c.dibuja(pinta);
};

/** La evidencia sube y baja con cada cédula hasta llegar a 10. */
export const auditoriaVotos: Figura = (c) => {
  let a = 0.6, r = 0.6, vez = 1;
  const s = svg(c.raiz, "Evidencia después de cada cédula revisada"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Parte anunciada", letra: "s", min: 0.53, max: 0.75, paso: 0.01, valor: a, formato: (v) => pct(v), alMover: (v) => { a = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Parte real en las cédulas", min: 0.4, max: 0.75, paso: 0.01, valor: r, formato: (v) => pct(v), alMover: (v) => { r = v; pinta(); } });
  const m3 = mando(g, { rotulo: "Orden de las cédulas", min: 1, max: 40, paso: 1, valor: vez, alMover: (v) => { vez = v; pinta(); } });
  casos([m1, m2, m3], [["Ganó de verdad", [0.6, 0.6, 1]], ["En realidad perdió", [0.6, 0.45, 1]], ["Ventaja corta", [0.54, 0.54, 1]]]);
  const pinta = () => {
    const W = s.ancho(), tope = 400, R = azar(tope + 9, 7919 * vez + 101).slice(9), up = Math.log10(2 * a), dn = Math.log10(2 - 2 * a), L = [0];
    let G = 0, Q = 0;
    for (const x of R) { if (x < r) G++; else Q++; L.push(L[L.length - 1] + (x < r ? up : dn)); if (L[L.length - 1] >= 1) break; }
    const n = L.length - 1, fin = L[n], gana = fin >= 1, y0 = 20, H = 190, x0 = 34, X = (i: number) => x0 + (i / Math.max(60, n)) * (W - x0 - 6), Y = (v: number) => y0 + ((1.2 - Math.max(-3, v)) / 4.2) * H;
    const paso = Math.max(1, Math.floor(n / 200)), cur = L.filter((_, i) => i % paso === 0 || i === n).map((v, i, t) => `${i ? "L" : "M"}${X(i === t.length - 1 ? n : i * paso).toFixed(1)} ${Y(v).toFixed(1)}`).join("");
    pon(s, W, y0 + H + 52, rec(x0, y0, W - x0, H, C.poblacion, filete) + ([[1, "10"], [0, "1"], [-1, "0.1"], [-2, "0.01"]] as [number, string][]).map(([v, t]) => txt(x0 - 5, Y(v) + 5, t, { a: "end", t: 13 }) + lin([x0, Y(v)], [W, Y(v)], v === 1 ? C.tinta : C.claro, v === 1 ? 3 : 1)).join("") + `<path d="${cur}" fill="none" stroke="${C.estimacion}" stroke-width="3"/>` + circ(X(n), Y(fin), 6, C.estimacion) + txt(x0, y0 + H + 18, "Cédulas revisadas", { t: 14 }) + txt(W, y0 + H + 18, String(Math.max(60, n)), { a: "end", t: 14 }) + txt(0, y0 + H + 44, gana ? `Se para en la cédula ${n}.` : `Con ${n} cédulas no llega a 10.`, { w: 600 }));
    const T = 10 ** fin;
    cuenta(c.raiz, `= (2 × ${dato(m1, fijo(a, 2))})<sup>${G}</sup> × (2 − 2 × ${fijo(a, 2)})<sup>${Q}</sup> = <b>${T < 0.001 ? "0.000" : fijo(T, T < 0.1 ? 3 : 2)}</b>`);
    nota.textContent = r <= 0.5 ? (gana ? "El ganador anunciado perdió, y la muestra lo dio por bueno. Pasa como mucho 10 veces en 100." : "El ganador anunciado perdió. La evidencia no llega a 10 y hay que contar todo.") : gana ? `Salieron ${G} votos del ganador y ${Q} del otro. Con eso basta.` : "Todavía no convence. Se siguen sacando cédulas.";
  };
  c.dibuja(pinta);
};

/** Dos aulas vistas por el director y por los alumnos. */
export const promedioPersona: Figura = (c) => {
  let a = 10, b = 50;
  const s = svg(c.raiz, "Dos aulas y los dos promedios"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Alumnos en el aula A", min: 2, max: 60, paso: 1, valor: a, alMover: (v) => { a = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Alumnos en el aula B", min: 2, max: 60, paso: 1, valor: b, alMover: (v) => { b = v; pinta(); } });
  casos([m1, m2], [["Una vacía y una llena", [10, 50]], ["Parecidas", [28, 32]], ["Iguales", [30, 30]]]);
  const pinta = () => {
    const W = s.ancho(), w = W / 2 - 10, q = w / 10, x = (a + b) / 2, v = ((a - b) / 2) ** 2, p = x + v / x;
    const aula = (x0: number, n: number, t: string) => txt(x0, 14, `${t}: ${n}`, { w: 600 }) + rec(x0, 22, w, 6 * 20 + 6, C.poblacion, filete) + Array.from({ length: n }, (_, i) => circ(x0 + ((i % 10) + 0.5) * q, 36 + Math.floor(i / 10) * 20, Math.min(7, q / 2 - 1.5), C.muestra, 'stroke="none"')).join("");
    pon(s, W, 268, aula(0, a, "Aula A") + aula(w + 20, b, "Aula B") + barra(W, 184, x, 60, "Promedio por aula", fijo(x, 1), C.claro) + barra(W, 238, p, 60, "Promedio por alumno", fijo(p, 1), C.estimacion));
    cuenta(c.raiz, `= ${fijo(x, 1)} + ${fijo(v, 2)} / ${fijo(x, 1)} = <b>${fijo(p, 1)}</b>`);
    nota.textContent = a === b ? "Las dos aulas son iguales, y los dos promedios también." : `${Math.max(a, b)} alumnos dicen ${Math.max(a, b)} y ${Math.min(a, b)} dicen ${Math.min(a, b)}. El promedio que viven es ${fijo(p, 1)}.`;
  };
  c.dibuja(pinta);
};

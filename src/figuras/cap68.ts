import { azar, num, suma } from "../comun/numeros";
import { C, casos, circ, dice, elige, el, filete, lin, mando, quebrada, rec, svg, txt, type Figura, type P2 } from "./kit";
import { conNotas } from "./notas";

const CORTADA = 'stroke-dasharray="7 6"', BORDE = 'stroke="#fff" stroke-width="1.5"', NEGRO = "#15171b", prom = (v: number[]) => suma(v) / v.length;
const barra = (y: number, t: string, v: number, max: number, W: number, color: string, dato: string) => {
  const w = Math.max(3, (v / max) * W), dentro = w > W - 80;
  return txt(0, y, t, { t: 14 }) + rec(0, y + 7, w, 28, color, color === C.poblacion ? filete : "") + txt(dentro ? w - 8 : w + 8, y + 27, dato, { a: dentro ? "end" : "start", t: 16, w: 600, ...(dentro ? { color: color === C.poblacion ? NEGRO : "#fff" } : {}) });
};
const correl = (x: number[], y: number[]) => { const a = prom(x), b = prom(y), s = (f: number[], g: number[], m: number, n: number) => suma(f.map((v, i) => (v - m) * (g[i] - n))); return s(x, y, a, b) / Math.sqrt(s(x, x, a, a) * s(y, y, b, b)); };
/** Pares de valores con dispersión normal, siempre los mismos. */
const normales = (semilla: number, n: number) => { const r = azar(semilla); return [...Array(n)].map((): P2 => { const m = Math.sqrt(-2 * Math.log(1 - r())), t = 2 * Math.PI * r(); return [m * Math.cos(t), m * Math.sin(t)]; }); };

/** Los promedios que existen con pocas personas, y el publicado. */
export const cuentasImposibles: Figura = (c) => {
  const s = svg(c.raiz, "Promedios posibles entre 3 y 3.5, y el promedio publicado"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const mn = mando(g, { rotulo: "Personas", letra: "n", min: 5, max: 120, paso: 1, valor: 25, alMover: () => pinta() }), mm = mando(g, { rotulo: "Promedio publicado", min: 3, max: 3.5, paso: 0.01, valor: 3.27, formato: (v) => v.toFixed(2), alMover: () => pinta() });
  casos([mn, mm], [["25 docentes", [25, 3.27]], ["22 docentes", [22, 3.27]], ["100 o más", [100, 3.27]]]);
  const pinta = () => {
    const n = mn.valor(), m = mm.valor(), W = s.ancho(), H = 176, X = (v: number) => 20 + ((v - 3) / 0.5) * (W - 40), ks: number[] = [];
    for (let k = 3 * n; k <= 3.5 * n + 1e-9; k++) ks.push(k / n);
    const hay = [Math.floor(n * m + 1e-7), Math.floor(n * m + 1e-7) + 1].some((k) => Math.abs(k / n - m) <= 0.005 + 1e-9), a = X(m) < 80 ? "start" : X(m) > W - 80 ? "end" : "middle";
    const N = conNotas(W, H, txt(X(m), 18, `Publicado: ${m.toFixed(2)}`, { a, t: 15, w: 600 }) + lin([X(m), 28], [X(m), 80], hay ? C.estimacion : C.real, 5) + ks.map((k) => lin([X(k), 84], [X(k), 124], C.muestra, n > 70 ? 2 : 4)).join("") + lin([20, 126], [W - 20, 126]) + [3, 3.1, 3.2, 3.3, 3.4, 3.5].map((k) => txt(X(k), 146, k.toFixed(1), { a: "middle", t: 14 })).join("") + txt(W / 2, 170, "promedios que existen", { a: "middle", t: 14 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = n >= 100 ? `Con ${n} personas hay un promedio posible para cada centésima. La prueba ya no detecta nada.` : hay ? `Con ${n} personas, ${m.toFixed(2)} sí puede salir.` : `Con ${n} personas, ningún promedio se redondea a ${m.toFixed(2)}. La cifra o el número de personas está mal.`;
  };
  c.dibuja(pinta);
};

/** Cien negocios, y los que se ven al final. */
export const soloQuedan: Figura = (c) => {
  let que: "quedan" | "todos" = "quedan";
  const s = svg(c.raiz, "Cien negocios, los que siguen abiertos y los que cerraron"), nota = dice(c.raiz);
  elige(c.raiz, [["quedan", "Solo los abiertos"], ["todos", "Los cien"]] as const, que, (x) => { que = x; pinta(); }, "Negocios visitados");
  const m = mando(c.raiz, { rotulo: "Negocios que siguen abiertos", min: 10, max: 90, paso: 1, valor: 40, alMover: () => pinta() });
  const pinta = () => {
    const k = m.valor(), W = s.ancho(), L = Math.min(W, 460), a = L / 20, x0 = (W - L) / 2, H = 5 * a + 128, y = 5 * a + 34, t = (k * 3000 + (100 - k) * 500) / 100, ver = que === "todos";
    const N = conNotas(W, H, [...Array(100)].map((_, i) => { const abre = i < k; return abre || ver ? rec(x0 + (i % 20) * a + 2, Math.floor(i / 20) * a + 2, a - 4, a - 4, abre ? C.muestra : C.poblacion, abre ? "" : filete) : rec(x0 + (i % 20) * a + 3, Math.floor(i / 20) * a + 3, a - 6, a - 6, "none", `stroke="${C.tinta}" stroke-width="1" stroke-dasharray="2 3" stroke-opacity="0.6"`); }).join("") + barra(y, "Promedio de los abiertos", 3000, 3000, W, C.muestra, "3000 soles") + (ver ? barra(y + 56, "Promedio de los cien", t, 3000, W, C.real, `${num(t)} soles`) : txt(0, y + 56, "Promedio de los cien: no se sabe", { t: 14 })), {});
    s.pon(W, N.H, N.s);
    nota.textContent = ver ? `Los ${100 - k} que cerraron ganan 500 soles. Con ellos, el promedio baja de 3000 a ${num(t)}.` : `Se visitaron ${k} negocios. Los ${100 - k} que cerraron no están en el informe, y nada avisa que faltan.`;
  };
  c.dibuja(pinta);
};

/** Las mismas muertes, con la espera en un grupo o en el otro. */
export const tiempoRegalado: Figura = (c) => {
  let que: "mal" | "bien" = "mal";
  const s = svg(c.raiz, "Meses de cada grupo y muertes por cada cien meses"), nota = dice(c.raiz);
  elige(c.raiz, [["mal", "Al medicamento"], ["bien", "Donde se vivió"]] as const, que, (x) => { que = x; pinta(); }, "Meses de espera");
  const m = mando(c.raiz, { rotulo: "Meses de espera", min: 0, max: 1000, paso: 50, valor: 600, alMover: () => pinta() });
  const pinta = () => {
    const w = m.valor(), W = s.ancho(), H = 218, u = W / 1500, mal = que === "mal", d1 = 10, d2 = Math.round((2 * (500 + w)) / 100);
    const grupo = (y: number, t: string, d: number, espera: boolean) => { const T = 500 + (espera ? w : 0), L = 500 * u; return txt(0, y, t, { t: 14, w: 600 }) + rec(0, y + 8, L, 30, C.muestra) + (espera && w ? rec(L, y + 8, w * u, 30, C.estimacion) + (w * u > 62 ? txt(L + (w * u) / 2, y + 29, "espera", { a: "middle", t: 14, w: 600, color: "#fff" }) : "") : "") + txt(0, y + 60, `${d} muertes en ${T} meses: ${num((100 * d) / T, 1)} de cada 100`, { t: 15 }); };
    const N = conNotas(W, H, grupo(16, "Con medicamento", d1, mal) + grupo(126, "Sin medicamento", d2, !mal), {});
    s.pon(W, N.H, N.s);
    nota.textContent = !w ? "Sin espera no hay nada que repartir, y los dos grupos dan lo mismo." : mal ? "El medicamento no hace nada. Parece bueno porque recibe meses en que nadie de su grupo podía morir." : "Con la espera en su lugar, los dos grupos tienen el mismo riesgo: 2 de cada 100.";
  };
  c.dibuja(pinta);
};

/** Una vida que no cambia, con el diagnóstico cada vez antes. */
export const deteccionTemprana: Figura = (c) => {
  const s = svg(c.raiz, "Línea de vida con la edad del diagnóstico y la de la muerte"), nota = dice(c.raiz), m = mando(c.raiz, { rotulo: "Edad del diagnóstico", min: 58, max: 71, paso: 1, valor: 62, alMover: () => pinta() });
  casos([m], [["Con síntomas", [68]], ["Chequeo a los 62", [62]], ["Chequeo a los 58", [58]]]);
  const pinta = () => {
    const d = m.valor(), W = s.ancho(), H = 178, X = (e: number) => 24 + ((e - 56) / 18) * (W - 60), cerca = X(72) - X(d) < 110;
    const N = conNotas(W, H, lin([X(56), 92], [X(72), 92], C.muestra, 6) + rec(X(d), 78, X(72) - X(d), 28, C.estimacion) + circ(X(d), 92, 10, C.poblacion, filete) + lin([X(72), 68], [X(72), 116], C.real, 6) + txt(X(d) + (cerca ? 10 : 0), 60, `Diagnóstico, ${d}`, { a: cerca ? "end" : X(d) < 70 ? "start" : "middle", t: 15, w: 600 }) + txt(X(72), 36, "Muerte, 72", { a: "middle", t: 15, w: 600 }) + lin([X(56), 134], [X(74), 134]) + [56, 60, 64, 68, 72].map((e) => txt(X(e), 154, e, { a: "middle", t: 14 })).join("") + txt(W / 2, 174, "edad", { a: "middle", t: 14 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = `Vive ${72 - d} ${72 - d === 1 ? "año" : "años"} con el diagnóstico y ${72 - d >= 5 ? "cuenta como que sobrevivió" : "no llega"} a los cinco. La muerte ocurre a los 72 en todos los casos.`;
  };
  c.dibuja(pinta);
};

/** Alguien pasa de un salón al otro, y se miran los dos promedios. */
export const cambioDeGrupo: Figura = (c) => {
  const A = [12, 14, 16, 18], B = [4, 6, 8]; let pasa = 12;
  const s = svg(c.raiz, "Notas de dos salones con su promedio, antes y después"), nota = dice(c.raiz);
  elige(c.raiz, [[0, "Nadie"], [12, "12"], [14, "14"], [16, "16"], [18, "18"]] as const, pasa as 12, (v) => { pasa = v; pinta(); }, "Nota de quien pasa de A a B");
  const pinta = () => {
    const a = A.filter((v) => v !== pasa), b = pasa ? [...B, pasa] : B, W = s.ancho(), H = 236, X = (v: number) => 24 + ((v - 2) / 18) * (W - 48);
    const salon = (y: number, t: string, v: number[], v0: number[]) => { const p = prom(v), p0 = prom(v0), m = Math.abs(p - p0) > 1e-9; return txt(0, y - 34, `${t}: promedio ${num(p, 1)}${m ? `, antes ${num(p0, 1)}` : ""}`, { t: 15, w: 600 }) + rec(0, y - 24, W, 48, C.poblacion) + (m ? lin([X(p0), y - 24], [X(p0), y + 24], C.muestra, 3, CORTADA) : "") + lin([X(p), y - 24], [X(p), y + 24], C.estimacion, 5) + v.map((q) => circ(X(q), y, 13, q === pasa ? C.estimacion : C.muestra, BORDE) + txt(X(q), y + 5, q, { a: "middle", t: 14, w: 600, color: "#fff" })).join(""); };
    const N = conNotas(W, H, salon(52, "Salón A", a, A) + salon(156, "Salón B", b, B) + txt(W / 2, 214, `Los siete juntos: ${num(prom([...A, ...B]), 1)}, siempre`, { a: "middle", t: 15 }), {});
    s.pon(W, N.H, N.s);
    const da = prom(a) - prom(A), db = prom(b) - prom(B);
    nota.textContent = !pasa ? "Entre 6 y 15 están las notas que harían subir los dos promedios." : da > 0 && db > 0 ? `Suben los dos. ${pasa} está debajo del promedio de A y encima del de B.` : `Sube B y baja A: ${pasa} está encima de los dos promedios.`;
  };
  c.dibuja(pinta);
};

/** Dos mediciones sin ningún programa, y el cambio contra el inicio. */
export const cambioInicial: Figura = (c) => {
  const Z = normales(5, 90); let que: "inicio" | "medio" = "inicio";
  const s = svg(c.raiz, "Puntos con el cambio en vertical, y su recta"), nota = dice(c.raiz);
  elige(c.raiz, [["inicio", "Nota inicial"], ["medio", "Promedio de las dos"]] as const, que, (x) => { que = x; pinta(); }, "En el eje horizontal");
  const m = mando(c.raiz, { rotulo: "Correlación entre las dos pruebas", letra: "ρ", min: 0, max: 0.9, paso: 0.1, valor: 0.5, formato: (v) => num(v, 1), alMover: () => pinta() });
  const pinta = () => {
    const r = m.valor(), W = s.ancho(), H = 278, X = (v: number) => 30 + ((v + 3) / 6) * (W - 40), Y = (v: number) => 130 - v * 32, q = Math.sqrt(1 - r * r);
    const P = Z.map(([u, v]): P2 => { const y = r * u + q * v; return [que === "inicio" ? u : (u + y) / 2, y - u]; }), b = que === "inicio" ? r - 1 : 0, L = que === "inicio" ? 2.8 : 2.2, teo = que === "inicio" ? -Math.sqrt((1 - r) / 2) : 0;
    const N = conNotas(W, H, rec(30, 18, W - 40, 224, C.poblacion) + lin([30, 130], [W - 10, 130], NEGRO, 1.5, CORTADA) + P.filter((p) => Math.abs(p[1]) < 3.4 && Math.abs(p[0]) < 2.95).map((p) => circ(X(p[0]), Y(p[1]), 5, C.muestra, BORDE)).join("") + lin([X(-L), Y(-L * b)], [X(L), Y(L * b)], C.estimacion, 5) + txt(30, 12, "Cambio", { t: 14 }) + txt(24, 135, "0", { a: "end", t: 14 }) + txt(W - 10, 262, que === "inicio" ? "nota inicial" : "promedio de las dos notas", { a: "end", t: 14 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = que === "inicio" ? `Nadie recibió nada. Aun así, la correlación esperada entre inicio y cambio es ${num(teo, 2)}.` : "Contra el promedio de las dos notas, la correlación esperada es 0. La pendiente desapareció.";
  };
  c.dibuja(pinta);
};

/** Dos colegios y dos maneras de comparar. */
export const paradojaLord: Figura = (c) => {
  let que: "resta" | "ajuste" = "resta";
  const Z = normales(9, 60), s = svg(c.raiz, "Notas de marzo y diciembre en dos colegios"), nota = dice(c.raiz);
  elige(c.raiz, [["resta", "Restar"], ["ajuste", "Ajustar"]] as const, que, (x) => { que = x; pinta(); }, "Comparación");
  const m = mando(c.raiz, { rotulo: "Pendiente dentro de cada colegio", min: 0.2, max: 1, paso: 0.1, valor: 0.5, formato: (v) => num(v, 1), alMover: () => pinta() });
  const pinta = () => {
    const b = m.valor(), W = s.ancho(), H = 300, X = (v: number) => 34 + ((v - 30) / 50) * (W - 44), Y = (v: number) => 262 - ((v - 30) / 50) * 240, res = 5 * Math.sqrt(1 - Math.min(b * b, 0.96)), g = [50, 60];
    const pts = g.map((o, k) => Z.slice(k * 30, k * 30 + 30).map(([u, v]) => { const x = o + 5 * u, y = o + 5 * b * u + res * v; return x > 32 && x < 78 && y > 32 && y < 78 ? circ(X(x), Y(y), 5, k ? C.muestra : C.poblacion, k ? BORDE : filete) : ""; }).join("")).join("");
    const rectas = g.map((o) => lin([X(o - 13), Y(o - 13 * b)], [X(o + 13), Y(o + 13 * b)], C.estimacion, 4)).join(""), dif = 10 - 10 * b;
    const N = conNotas(W, H, rec(34, 22, W - 44, 240, C.poblacion) + pts + (que === "resta" ? lin([X(30), Y(30)], [X(80), Y(80)], C.muestra, 3, CORTADA) + g.map((o) => circ(X(o), Y(o), 9, C.estimacion, BORDE)).join("") : rectas + (dif > 0.1 ? lin([X(55), Y(50 + 5 * b)], [X(55), Y(60 - 5 * b)], C.real, 6) : "")) + txt(34, 14, "Diciembre", { t: 14 }) + txt(W - 10, 282, "marzo", { a: "end", t: 14 }) + [40, 60].map((k) => txt(28, Y(k) + 5, k, { a: "end", t: 14 }) + txt(X(k), 282, k, { a: "middle", t: 14 })).join(""), {});
    s.pon(W, N.H, N.s);
    nota.textContent = que === "resta" ? "Los dos promedios, en azul, están sobre la línea de no cambio. El cambio promedio es 0 en los dos colegios." : dif > 0.1 ? `Entre alumnos con la misma nota de marzo, el colegio con programa, en negro, termina ${num(dif, 1)} puntos arriba.` : "Con pendiente 1, las dos comparaciones dan 0.";
  };
  c.dibuja(pinta);
};

/** Dos series que crecen, y sus cambios de un año a otro. */
export const dosTendencias: Figura = (c) => {
  const X0 = [10, 12, 13, 15, 16, 18], Y0 = [20, 22, 23, 26, 31, 35]; let que: "nivel" | "cambio" = "nivel";
  const s = svg(c.raiz, "Celulares y perros por año, o su cambio de un año a otro"), nota = dice(c.raiz);
  elige(c.raiz, [["nivel", "Total de cada año"], ["cambio", "Cambio del año"]] as const, que, (x) => { que = x; pinta(); }, "Qué se compara");
  const pinta = () => {
    const nivel = que === "nivel", dif = (v: number[]) => v.slice(1).map((x, i) => x - v[i]), a = nivel ? X0 : dif(X0), b = nivel ? Y0 : dif(Y0), mx = nivel ? 40 : 6, W = s.ancho(), H = 262, X = (i: number) => 34 + (i / (a.length - 1)) * (W - 54), Y = (v: number) => 204 - (v / mx) * 160;
    const serie = (v: number[], col: string) => quebrada(v.map((x, i): P2 => [X(i), Y(x)]), col, 4) + v.map((x, i) => circ(X(i), Y(x), 6, col, BORDE)).join("");
    const N = conNotas(W, H, [0, mx / 2, mx].map((k) => txt(24, Y(k) + 5, k, { a: "end", t: 14 }) + lin([30, Y(k)], [W, Y(k)], C.tinta, k ? 0.7 : 2)).join("") + serie(a, C.muestra) + serie(b, C.estimacion) + a.map((_, i) => txt(X(i), 226, nivel ? i + 1 : i + 2, { a: "middle", t: 14 })).join("") + txt(W, 250, "año", { a: "end", t: 14 }) + circ(8, 14, 6, C.estimacion) + txt(20, 19, "Perros", { t: 15, w: 600 }) + circ(98, 14, 6, C.muestra) + txt(110, 19, "Celulares", { t: 15, w: 600 }), {});
    s.pon(W, N.H, N.s);
    const r = correl(a, b);
    nota.textContent = nivel ? `La correlación es ${num(r, 2)}. Las dos suben, y eso basta para que salga así de alta.` : "La correlación entre los cambios es 0. Un año de más celulares no trae más perros.";
  };
  c.dibuja(pinta);
};

/** Códigos repartidos al azar y los que se repiten. */
export const coincidencias: Figura = (c) => {
  let que: "12" | "365" | "10000" = "365";
  const s = svg(c.raiz, "Probabilidad de que al menos dos coincidan, según cuántas personas hay"), nota = dice(c.raiz);
  elige(c.raiz, [["12", "Mes"], ["365", "Cumpleaños"], ["10000", "Cuatro dígitos"]] as const, que, (x) => { que = x; pinta(); }, "Dato que puede repetirse");
  const m = mando(c.raiz, { rotulo: "Personas", letra: "n", min: 2, max: 200, paso: 1, valor: 23, alMover: () => pinta() });
  casos([m], [["5", [5]], ["23", [23]], ["100", [100]]]);
  const pinta = () => {
    const M = Number(que), n = m.valor(), W = s.ancho(), H = 262, X = (k: number) => 48 + (k / 200) * (W - 62), Y = (p: number) => 214 - p * 180, P: P2[] = []; let q = 1, pn = 0;
    for (let k = 2; k <= 200; k++) { q *= Math.max(0, 1 - (k - 1) / M); P.push([X(k), Y(1 - q)]); if (k === n) pn = 1 - q; }
    const N = conNotas(W, H, [0, 0.5, 1].map((p) => txt(42, Y(p) + 5, `${100 * p} %`, { a: "end", t: 14 }) + lin([48, Y(p)], [W - 14, Y(p)], C.tinta, p ? 0.7 : 2)).join("") + quebrada(P, C.muestra, 4) + lin([X(n), Y(0)], [X(n), Y(pn)], C.estimacion, 3) + circ(X(n), Y(pn), 9, C.estimacion, BORDE) + [50, 100, 150, 200].map((k) => txt(X(k), 234, k, { a: "middle", t: 14 })).join("") + txt(W - 14, 256, "personas", { a: "end", t: 14 }) + txt(0, 14, "Al menos una coincidencia", { t: 14 }), {});
    s.pon(W, N.H, N.s);
    const pr = (n * (n - 1)) / 2;
    nota.textContent = `${n} personas forman ${num(pr)} ${pr === 1 ? "pareja" : "parejas"}. La probabilidad de que alguna coincida es ${pn > 0.995 ? "casi 100 %" : pn < 0.005 ? "menor que 1 %" : `${num(100 * pn, 0)} %`}.`;
  };
  c.dibuja(pinta);
};

/** Dos efectos con su intervalo, y el de la diferencia. */
export const significativoNo: Figura = (c) => {
  const s = svg(c.raiz, "Efecto en costa, sierra y su diferencia, con intervalos"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const ma = mando(g, { rotulo: "Efecto en la costa", min: 0, max: 20, paso: 1, valor: 10, alMover: () => pinta() }), mb = mando(g, { rotulo: "Efecto en la sierra", min: 0, max: 20, paso: 1, valor: 6, alMover: () => pinta() });
  casos([ma, mb], [["El ejemplo", [10, 6]], ["Muy distintos", [18, 2]], ["Iguales", [8, 8]]]);
  const pinta = () => {
    const a = ma.valor(), b = mb.valor(), W = s.ancho(), H = 238, X = (v: number) => 12 + ((v + 32) / 64) * (W - 24), si = (d: number, e: number) => Math.abs(d) > 1.96 * e, ed = Math.sqrt(32);
    const f = (y: number, t: string, d: number, e: number, col: string) => txt(0, y, `${t}: ${num(d)}, ${si(d, e) ? "significativo" : "no significativo"}`, { t: 15, w: 600 }) + lin([X(d - 1.96 * e), y + 20], [X(d + 1.96 * e), y + 20], col, 5) + circ(X(d), y + 20, 8, col, BORDE);
    const N = conNotas(W, H, [30, 98, 166].map((y) => lin([X(0), y], [X(0), y + 26], C.tinta, 2, 'stroke-dasharray="4 4"')).join("") + f(18, "Costa", a, 4, C.muestra) + f(86, "Sierra", b, 4, C.muestra) + f(154, "Diferencia", a - b, ed, C.estimacion) + lin([X(-32), 200], [X(32), 200]) + [-20, 0, 20].map((k) => txt(X(k), 220, k, { a: "middle", t: 14 })).join("") + txt(W, 236, "soles", { a: "end", t: 14 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = si(a - b, ed) ? "El intervalo de la diferencia no toca el 0. Aquí sí hay indicio de efectos distintos." : si(a, 4) !== si(b, 4) ? "Uno es significativo y el otro no. La diferencia entre los dos no lo es." : "El intervalo de la diferencia incluye el 0. No hay indicio de efectos distintos.";
  };
  c.dibuja(pinta);
};

/** Mil entrevistadores, y quiénes quedan marcados. */
export const probabilidadAlReves: Figura = (c) => {
  const s = svg(c.raiz, "Entrevistadores marcados, según inventan o no"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const mi = mando(g, { rotulo: "Inventan, de cada 1000", min: 1, max: 100, paso: 1, valor: 10, alMover: () => pinta() }), mf = mando(g, { rotulo: "Honestos marcados por error", min: 0, max: 10, paso: 1, valor: 2, formato: (v) => `${v} %`, alMover: () => pinta() });
  casos([mi, mf], [["El ejemplo", [10, 2]], ["Más fraude", [100, 2]], ["Alerta peor", [10, 10]]]);
  const pinta = () => {
    const i = mi.valor(), h = Math.round(((1000 - i) * mf.valor()) / 100), t = i + h, W = s.ancho(), col = W < 460 ? 18 : 28, a = Math.min(W / col, 20), filas = Math.ceil(t / col), x0 = (W - a * col) / 2, H = Math.max(3, filas) * a + 88, y = H - 64;
    const N = conNotas(W, H, txt(0, 14, `Marcados: ${t} de 1000`, { t: 15, w: 600 }) + [...Array(t)].map((_, k) => circ(x0 + ((k % col) + 0.5) * a, 32 + Math.floor(k / col) * a, a * 0.36, k < i ? C.real : C.poblacion, k < i ? "" : filete)).join("") + circ(10, y + 22, 7, C.real) + txt(24, y + 27, `Inventan: ${i}`, { t: 15 }) + circ(10, y + 48, 7, C.poblacion, filete) + txt(24, y + 53, `Honestos: ${h}`, { t: 15 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = !h ? "Sin errores con los honestos, todos los marcados inventan." : `La alerta se equivoca con el ${mf.valor()} % de los honestos. Entre los marcados, el ${num((100 * h) / t, 0)} % es honesto.`;
  };
  c.dibuja(pinta);
};

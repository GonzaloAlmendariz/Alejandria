import { azar, normal, num, suma } from "../comun/numeros";
import { C, casos, circ, dice, elige, el, filete, lin, mando, quebrada, rec, svg, txt, type Figura, type P2 } from "./kit";
import { conNotas } from "./notas";

const CORTADA = 'stroke-dasharray="7 6"', BORDE = 'stroke="#fff" stroke-width="1.5"';

/** Dos estimaciones con su margen, y el margen de la diferencia. */
export const intervalosCruzados: Figura = (c) => {
  const s = svg(c.raiz, "Dos intervalos de confianza y el intervalo de su diferencia"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const md = mando(g, { rotulo: "Diferencia", min: 0, max: 10, paso: 0.5, valor: 5, formato: (v) => `${num(v, 1)} puntos`, alMover: () => pinta() }), mm = mando(g, { rotulo: "Margen de cada grupo", min: 1, max: 5, paso: 0.5, valor: 3, formato: (v) => `±${num(v, 1)}`, alMover: () => pinta() });
  casos([md, mm], [["Se cruzan y hay diferencia", [5, 3]], ["No se cruzan", [7, 3]], ["No alcanza", [3, 3]]]);
  const pinta = () => {
    const d = md.valor(), M = mm.valor(), Md = M * Math.SQRT2, a = 47, b = a + d, W = s.ancho(), H = 310, X = (v: number) => 14 + ((v - 40) / 24) * (W - 28), Z = (v: number) => 14 + ((v + 8) / 26) * (W - 28), cruza = d < 2 * M, hay = d > Md;
    const barra = (x0: number, x1: number, x: number, y: number, color: string) => lin([x0, y], [x1, y], color, 5) + lin([x0, y - 9], [x0, y + 9], color, 3) + lin([x1, y - 9], [x1, y + 9], color, 3) + circ(x, y, 8, color, BORDE);
    const comun = cruza ? rec(X(b - M), 34, X(a + M) - X(b - M), 104, C.poblacion, 'fill-opacity="0.75"') : "";
    const N = conNotas(W, H, txt(0, 16, "Cada grupo, con su intervalo", { t: 14 }) + comun + barra(X(a - M), X(a + M), X(a), 60, C.muestra) + txt(X(a), 44, "Lima", { a: "middle", t: 14 }) + barra(X(b - M), X(b + M), X(b), 110, C.muestra) + txt(X(b), 94, "Resto del país", { a: "middle", t: 14 }) + txt(0, 176, "La diferencia, con el suyo", { t: 14 }) + lin([Z(0), 190], [Z(0), 262], C.tinta, 2, CORTADA) + txt(Z(0), 282, "cero", { a: "middle", t: 14 }) + barra(Z(d - Md), Z(d + Md), Z(d), 226, C.estimacion), {});
    s.pon(W, N.H, N.s);
    nota.textContent = `${cruza ? "Se cruzan" : "No se cruzan"}. La diferencia es ${num(d, 1)} ± ${num(Md, 1)}: ${hay ? "no llega al cero, así que es significativa" : "llega al cero, así que no es significativa"}. ${cruza && hay ? "Mirar solo el cruce lleva a la conclusión equivocada." : ""}`.trim();
  };
  c.dibuja(pinta);
};

/** Dos series con un eje que se mueve, y las mismas en índice. */
export const dobleEje: Figura = (c) => {
  const T = [2021, 2022, 2023, 2024, 2025], A = [40, 43, 47, 50, 52], B = [30, 30, 29, 28, 27];
  let que = "dos";
  const s = svg(c.raiz, "Presupuesto y pobreza en cinco años"), nota = dice(c.raiz);
  elige(c.raiz, [["dos", "Dos ejes"], ["indice", "Índice"]] as const, que, (v) => { que = v; mm.caja.hidden = v === "indice"; ms.caja.hidden = v === "indice"; pinta(); }, "Gráfico");
  const g = el("div", "mandos", "", c.raiz), mm = mando(g, { rotulo: "Comienzo del eje derecho", min: 14, max: 26, paso: 2, valor: 20, formato: (v) => `${v} %`, alMover: () => pinta() }), ms = mando(g, { rotulo: "Alto del eje derecho", min: 16, max: 40, paso: 2, valor: 16, formato: (v) => `${v} puntos`, alMover: () => pinta() });
  const pinta = () => {
    const W = s.ancho(), H = 300, izq = 34, der = 40, X = (i: number) => izq + 12 + (i / 4) * (W - izq - der - 24), Y = (u: number) => H - 40 - u * (H - 80), dos = que === "dos", b0 = mm.valor(), bh = ms.valor();
    const ya = (v: number) => Y(dos ? (v - 35) / 20 : ((100 * v) / 40 - 80) / 60), yb = (v: number) => Y(dos ? (v - b0) / bh : ((100 * v) / 30 - 80) / 60), corta = (y: number) => Math.max(24, Math.min(H - 40, y));
    const cruces = T.slice(1).flatMap((_, i) => { const d0 = ya(A[i]) - yb(B[i]), d1 = ya(A[i + 1]) - yb(B[i + 1]); return d0 * d1 < 0 ? [T[i] + d0 / (d0 - d1)] : []; });
    const ejes = lin([izq, 22], [izq, H - 40]) + lin([izq, H - 40], [W - der, H - 40]) + (dos ? lin([W - der, 22], [W - der, H - 40]) + [35, 45, 55].map((v) => txt(izq - 5, ya(v) + 5, v, { a: "end", t: 14 })).join("") + [b0, b0 + bh / 2, b0 + bh].map((v) => txt(W - der + 5, yb(v) + 5, num(v, 0), { t: 14, color: C.estimacion })).join("") : [80, 100, 120, 140].map((v) => txt(izq - 5, Y((v - 80) / 60) + 5, v, { a: "end", t: 14 })).join(""));
    const N = conNotas(W, H, txt(0, 14, dos ? "Negro: millones de soles. Azul: % de pobreza" : "Año 2021 = 100", { t: 14 }) + ejes + T.map((t, i) => txt(X(i), H - 18, t, { a: "middle", t: 14 })).join("") + quebrada(A.map((v, i): P2 => [X(i), ya(v)]), C.muestra, 4) + quebrada(B.map((v, i): P2 => [X(i), corta(yb(v))]), C.estimacion, 4) + A.map((v, i) => circ(X(i), ya(v), 5, C.muestra)).join("") + B.map((v, i) => circ(X(i), corta(yb(v)), 5, C.estimacion)).join("") + (dos ? "" : txt(X(3), ya(A[3]) - 14, "presupuesto", { a: "end", t: 14, w: 600 }) + txt(X(3), yb(B[3]) + 24, "pobreza", { a: "end", t: 14, w: 600 })), {});
    s.pon(W, N.H, N.s);
    nota.textContent = dos ? `${cruces.length ? `Con estos ejes, las líneas se cruzan entre ${Math.floor(cruces[0])} y ${Math.floor(cruces[0]) + 1}.` : "Con estos ejes, las líneas no se cruzan."} Los datos son siempre los mismos: el cruce lo decide quien dibuja.` : "En la misma unidad, el presupuesto creció 30\u00a0% y la pobreza bajó 10\u00a0%. Aquí nadie puede mover las líneas.";
  };
  c.dibuja(pinta);
};

/** El mismo crecimiento en un eje común y en uno logarítmico. */
export const escalaLog: Figura = (c) => {
  let que = "comun";
  const s = svg(c.raiz, "Dos epidemias en un eje común o logarítmico"), nota = dice(c.raiz);
  elige(c.raiz, [["comun", "Eje común"], ["log", "Eje logarítmico"]] as const, que, (v) => { que = v; pinta(); }, "Eje");
  const m = mando(c.raiz, { rotulo: "Aumento semanal, sierra", min: 0, max: 100, paso: 10, valor: 100, formato: (v) => `${v} %`, alMover: () => pinta() });
  const pinta = () => {
    const r = 1 + m.valor() / 100, A = [...Array(7)].map((_, i) => 100 * 1.5 ** i), B = [...Array(7)].map((_, i) => 10 * r ** i), W = s.ancho(), H = 300, izq = 46, X = (i: number) => izq + 10 + (i / 6) * (W - izq - 74), log = que === "log", Y = (v: number) => H - 44 - (log ? (Math.log10(v) - 1) / 2.2 : v / 1200) * (H - 84), marcas = log ? [10, 100, 1000] : [0, 400, 800, 1200];
    const N = conNotas(W, H, txt(0, 14, "Casos por semana", { t: 14 }) + marcas.map((v) => lin([izq, Y(v)], [X(6) + 4, Y(v)], C.tinta, 1, 'opacity="0.35"') + txt(izq - 6, Y(v) + 5, v, { a: "end", t: 14 })).join("") + lin([izq, 24], [izq, H - 44]) + txt(X(6), H - 6, "semanas", { a: "end", t: 14 }) + [0, 2, 4, 6].map((i) => txt(X(i), H - 24, i, { a: "middle", t: 14 })).join("") + quebrada(A.map((v, i): P2 => [X(i), Y(v)]), C.muestra, 4) + quebrada(B.map((v, i): P2 => [X(i), Y(v)]), C.estimacion, 4) + A.map((v, i) => circ(X(i), Y(v), 5, C.muestra)).join("") + B.map((v, i) => circ(X(i), Y(v), 5, C.estimacion)).join("") + txt(X(6) + 10, Y(A[6]) + 5, "costa", { t: 14, w: 600 }) + txt(X(6) + 10, Math.abs(Y(B[6]) - Y(A[6])) < 18 ? Y(A[6]) + 24 : Y(B[6]) + 5, "sierra", { t: 14, w: 600 }), {});
    s.pon(W, N.H, N.s);
    const v = m.valor();
    nota.textContent = log ? `Las dos son rectas. ${v > 50 ? "La sierra es más empinada: crece más rápido y va a alcanzar a la costa." : v === 50 ? "Son paralelas: crecen al mismo porcentaje." : v === 0 ? "La sierra está plana: no crece." : "La sierra es menos empinada: crece más lento."}` : `La costa llega a ${num(A[6], 0)} casos y la sierra, a ${num(B[6], 0)}. ${v > 50 ? "Aquí no se nota que la sierra crece más rápido." : v === 50 ? "Aquí no se nota que las dos crecen al mismo porcentaje." : "Se ve cuántos hay, y poco del ritmo."}`;
  };
  c.dibuja(pinta);
};

/** El mismo cociente dibujado por el radio o por el área. */
export const areasDibujo: Figura = (c) => {
  let que = "area";
  const s = svg(c.raiz, "Dos círculos que representan dos cantidades"), nota = dice(c.raiz);
  elige(c.raiz, [["area", "Según el área"], ["radio", "Según el radio"]] as const, que, (v) => { que = v; pinta(); }, "Tamaño del círculo");
  const m = mando(c.raiz, { rotulo: "Segundo valor", min: 1, max: 6, paso: 0.5, valor: 4, formato: (v) => `${num(v, 1)} veces`, alMover: () => pinta() });
  const pinta = () => {
    const k = m.valor(), W = s.ancho(), R = Math.min(112, (W - 30) / 2.4), r = que === "area" ? Math.sqrt(k) : k, u = R / 6, H = 2 * R + 40, b = u * r * (que === "area" ? 6 / Math.sqrt(6) : 1), a = b / r, x1 = Math.max(a + 2, 60), x2 = W - R - 2, y = 26 + 2 * R;
    const N = conNotas(W, H, circ(x1, y - a, a, C.estimacion, filete) + circ(x2, y - b, b, C.estimacion, filete) + txt(x1, y - 2 * a - 10, "1", { a: "middle", t: 16, w: 600 }) + txt(x2, y - 2 * b - 10, num(k, 1), { a: "middle", t: 16, w: 600 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = que === "area" ? `El segundo valor es ${num(k, 1)} veces el primero, y su círculo tiene ${num(k, 1)} veces más tinta. Es ${num(Math.sqrt(k), 2)} veces más ancho.` : `El segundo valor es ${num(k, 1)} veces el primero, y su círculo tiene ${num(k * k, 1)} veces más tinta.${k > 1 ? " Exagera." : ""}`;
  };
  c.dibuja(pinta);
};

/** Nueve regiones en un solo gráfico o en nueve. */
export const graficosRepetidos: Figura = (c) => {
  const r = azar(5), CAMBIO = [16, 12, 9, 1, 0.5, 0, -0.5, -1, -9], INI = [73, 76, 80, 88, 84, 90, 86, 92, 90], D = CAMBIO.map((g, i) => [...Array(6)].map((_, t) => INI[i] + (g * t) / 5 + (t ? 0.7 * normal(r) : 0))), COL = ["#15171b", "#1d4a94", "#a3281b", "#4f6b3a", "#7a4a86", "#0f6f73", "#8a5a14", "#5b6472", "#c0507a"];
  let que = "juntas";
  const s = svg(c.raiz, "Asistencia escolar de nueve regiones en seis años"), nota = dice(c.raiz);
  elige(c.raiz, [["juntas", "Todas juntas"], ["una", "Una destacada"], ["nueve", "Nueve gráficos"]] as const, que, (v) => { que = v; m.caja.hidden = v !== "una"; pinta(); }, "Manera de mostrarlas");
  const m = mando(c.raiz, { rotulo: "Región", min: 1, max: 9, paso: 1, valor: 9, alMover: () => pinta() });
  m.caja.hidden = true;
  const pinta = () => {
    const W = s.ancho(), H = 330, linea = (d: number[], x: number, y: number, w: number, h: number, color: string, g: number) => quebrada(d.map((v, t): P2 => [x + (t / 5) * w, y + h - ((v - 70) / 26) * h]), color, g), k = m.valor() - 1;
    let dentro = "";
    if (que === "nueve") {
      const w = (W - 40) / 3 - 10, h = 72;
      dentro = D.map((d, i) => { const x = 34 + (i % 3) * (w + 12), y = 24 + Math.floor(i / 3) * 102; return rec(x, y, w, h, C.poblacion) + D.map((q) => linea(q, x + 3, y, w - 6, h, "#c3c7cd", 1.2)).join("") + linea(d, x + 3, y, w - 6, h, C.estimacion, 3.5) + txt(x, y - 6, `Región ${i + 1}`, { t: 14 }) + (i % 3 === 0 ? txt(x - 5, y + 11, "96", { a: "end", t: 14 }) + txt(x - 5, y + h, "70", { a: "end", t: 14 }) : ""); }).join("");
    } else {
      const x = 34, y = 20, w = W - x - 74, h = H - 60;
      dentro = rec(x, y, w, h, C.poblacion) + [70, 80, 90].map((v) => txt(x - 5, y + h - ((v - 70) / 26) * h + 5, v, { a: "end", t: 14 })).join("") + D.map((d, i) => (que === "juntas" ? linea(d, x + 6, y, w - 12, h, COL[i], 3) : i === k ? "" : linea(d, x + 6, y, w - 12, h, "#b4b9c0", 2))).join("") + (que === "una" ? linea(D[k], x + 6, y, w - 12, h, C.estimacion, 5) + txt(x + w + 6, y + h - ((D[k][5] - 70) / 26) * h + 5, `Región ${k + 1}`, { t: 14, w: 600 }) : D.map((_, i) => rec(x + w + 8, y + i * 29, 14, 14, COL[i]) + txt(x + w + 28, y + i * 29 + 12, i + 1, { t: 14 })).join("")) + txt(x + w, H - 18, "seis años", { a: "end", t: 14 });
    }
    const N = conNotas(W, H, dentro, {});
    s.pon(W, N.H, N.s);
    const cambio = D[k][5] - D[k][0];
    nota.textContent = que === "juntas" ? "Nueve colores y una leyenda. ¿Cuál región bajó? Se tarda en encontrarla." : que === "una" ? `La región ${k + 1} ${Math.abs(cambio) < 2.5 ? "casi no cambió" : `${cambio > 0 ? "subió" : "bajó"} ${num(Math.abs(cambio), 0)} puntos`}. Las demás quedan como referencia.` : "Ordenadas por su cambio: tres subieron, cinco siguen igual y la última bajó. Todas tienen el mismo eje.";
  };
  c.dibuja(pinta);
};

/** Quinientas personas en una cuadrícula de cinco por cinco. */
export const puntosEncimados: Figura = (c) => {
  const r = azar(9), P = [...Array(500)].map(() => { const z = normal(r), v = (e: number) => Math.max(1, Math.min(5, Math.round(3.5 + 1.1 * (0.75 * z + 0.66 * e)))); return { x: v(normal(r)), y: v(normal(r)), u: r() - 0.5, v: r() - 0.5 }; });
  let que = "nada";
  const s = svg(c.raiz, "Satisfacción y confianza de quinientas personas"), nota = dice(c.raiz);
  elige(c.raiz, [["nada", "Sin arreglo"], ["mover", "Mover al azar"], ["contar", "Contar"]] as const, que, (v) => { que = v; m.caja.hidden = v === "contar"; pinta(); }, "Arreglo");
  const m = mando(c.raiz, { rotulo: "Tinta de cada punto", min: 0.05, max: 1, paso: 0.05, valor: 1, formato: (v) => num(v, 2), alMover: () => pinta() });
  const cuenta = new Map<string, number>();
  P.forEach((p) => cuenta.set(`${p.x},${p.y}`, (cuenta.get(`${p.x},${p.y}`) ?? 0) + 1));
  const mas = Math.max(...cuenta.values());
  const pinta = () => {
    const W = s.ancho(), L = Math.min(W - 30, 330), a = L / 5, x0 = (W - L) / 2 + 8, H = L + 64, X = (v: number) => x0 + (v - 0.5) * a, Y = (v: number) => 26 + L - (v - 0.5) * a, t = m.valor(), j = que === "mover" ? 0.72 : 0;
    const puntos = que === "contar" ? [...cuenta].map(([k, n]) => { const [x, y] = k.split(",").map(Number); return rec(X(x) - a / 2 + 1.5, Y(y) - a / 2 + 1.5, a - 3, a - 3, C.estimacion, `fill-opacity="${(0.06 + 0.94 * (n / mas)).toFixed(2)}"`) + txt(X(x), Y(y) + 6, n, { a: "middle", t: 16, w: 600, color: n / mas > 0.72 ? "#fff" : "#15171b" }); }).join("") : P.map((p) => circ(X(p.x) + p.u * j * a, Y(p.y) + p.v * j * a, que === "mover" ? 4 : 8, C.muestra, `fill-opacity="${t}"`)).join("");
    const N = conNotas(W, H, txt(x0 - 22, 14, "Confianza", { t: 14 }) + rec(x0, 26, L, L, C.poblacion) + puntos + [1, 2, 3, 4, 5].map((v) => txt(X(v), 26 + L + 18, v, { a: "middle", t: 14 }) + txt(x0 - 8, Y(v) + 5, v, { a: "end", t: 14 })).join("") + txt(x0 + L, 26 + L + 38, "satisfacción", { a: "end", t: 14 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = que === "contar" ? `El lugar más lleno tiene ${mas} personas, y ahora se ve.` : que === "mover" ? `Son las mismas 500 personas, movidas un poco. ${t > 0.6 ? "Ya se nota dónde hay más." : "Con menos tinta se distinguen mejor las zonas llenas."}` : t > 0.3 ? `Hay 500 personas y se ven ${cuenta.size} puntos iguales.` : `Se ven ${cuenta.size} lugares. Los que tienen pocas personas quedan más claros.`;
  };
  c.dibuja(pinta);
};

/** Cuatro afirmaciones en barras de cien o en barras que salen del centro. */
export const acuerdoGrafico: Figura = (c) => {
  const P: [string, number[]][] = [["El personal me trató bien", [34, 41, 12, 8, 5]], ["Entendí las indicaciones", [22, 38, 15, 17, 8]], ["La espera fue razonable", [8, 22, 14, 31, 25]], ["Volvería a esta posta", [20, 26, 34, 12, 8]]], TINTA = [C.estimacion, "#9fb2d3", "#ffffff", "#d99a92", "#a3281b"], LETRA = ["#fff", "#15171b", "#15171b", "#15171b", "#fff"], NOMBRE = ["Muy de acuerdo", "De acuerdo", "Neutro", "En desacuerdo", "Muy en desacuerdo"];
  let que = "cien";
  const s = svg(c.raiz, "Respuestas de acuerdo a cuatro afirmaciones"), nota = dice(c.raiz);
  elige(c.raiz, [["cien", "Barras de 100 %"], ["centro", "Desde el centro"], ["saldo", "Saldo"]] as const, que, (v) => { que = v; pinta(); }, "Manera de mostrarlas");
  const pinta = () => {
    const W = s.ancho(), h = 62, col = W < 460 ? 1 : 2, filas = Math.ceil(5 / col), y0 = que === "saldo" ? 44 : 8 + filas * 22 + 12, H = y0 + 4 * h + 6, barra = (x: number, w: number, y: number, k: number, v: number) => rec(x, y, w, 30, TINTA[k], `stroke="${C.tinta}" stroke-width="1"`) + (w > 24 ? txt(x + w / 2, y + 20, v, { a: "middle", t: 14, color: LETRA[k] }) : "");
    const saldo = (p: number[]) => p[0] + p[1] - p[3] - p[4];
    const cuerpo = P.map(([n, p], i) => {
      const y = y0 + i * h + 18;
      let b = "";
      if (que === "cien") { let x = 1; p.forEach((v, k) => { const w = (v / 100) * (W - 2); b += barra(x, w, y, k, v); x += w; }); }
      else if (que === "centro") { const u = (W - 14) / 170, x0 = 62 * u, xn = W - 38 * u; b = barra(x0 - p[3] * u, p[3] * u, y, 3, p[3]) + barra(x0 - (p[3] + p[4]) * u, p[4] * u, y, 4, p[4]) + barra(x0, p[1] * u, y, 1, p[1]) + barra(x0 + p[1] * u, p[0] * u, y, 0, p[0]) + barra(xn, p[2] * u, y, 2, p[2]) + lin([x0, y - 6], [x0, y + 36], C.tinta, 2.5); }
      else { const u = (W - 100) / 120, x0 = 40 + 40 * u, v = saldo(p); b = lin([x0, y - 4], [x0, y + 34], C.tinta, 2.5) + rec(Math.min(x0, x0 + v * u), y, Math.abs(v) * u, 30, v > 0 ? C.estimacion : "#a3281b") + txt(x0 + v * u + (v > 0 ? 6 : -6), y + 20, v > 0 ? `+${v}` : `−${-v}`, { a: v > 0 ? "start" : "end", t: 15, w: 600 }); }
      return txt(0, y - 7, n, { t: 14 }) + b;
    }).join("");
    const leyenda = que === "saldo" ? txt(0, 20, "A favor menos en contra, en puntos", { t: 14 }) : NOMBRE.map((n, k) => { const x = Math.floor(k / filas) * (W / col), y = 8 + (k % filas) * 22; return rec(x + 1, y, 14, 14, TINTA[k], `stroke="${C.tinta}" stroke-width="1"`) + txt(x + 22, y + 12, n, { t: 14 }); }).join("");
    const N = conNotas(W, H, leyenda + cuerpo, {});
    s.pon(W, N.H, N.s);
    nota.textContent = que === "cien" ? "Los dos extremos se comparan bien, porque todas las barras comparten sus bordes." : que === "centro" ? "Se ve hacia dónde se inclina cada una. El neutro va aparte, a la derecha." : "La espera es la única con más gente en contra. El saldo no muestra que a un tercio le es indiferente volver.";
  };
  c.dibuja(pinta);
};

/** Tres porcentajes exactos y sus redondeos. */
export const redondeoTotal: Figura = (c) => {
  let que = "uno";
  const s = svg(c.raiz, "Tres respuestas, sus porcentajes exactos y redondeados"), nota = dice(c.raiz);
  elige(c.raiz, [["uno", "Uno por uno"], ["resto", "Resto mayor"]] as const, que, (v) => { que = v; pinta(); }, "Redondeo");
  const g = el("div", "mandos", "", c.raiz), ma = mando(g, { rotulo: "Eligen A", min: 0, max: 20, paso: 1, valor: 3, alMover: () => pinta() }), mb = mando(g, { rotulo: "Eligen B", min: 0, max: 20, paso: 1, valor: 2, alMover: () => pinta() }), mc = mando(g, { rotulo: "Eligen C", min: 1, max: 20, paso: 1, valor: 2, alMover: () => pinta() });
  casos([ma, mb, mc], [["Suma 101", [3, 2, 2]], ["Suma 99", [1, 1, 1]], ["Suma 100", [5, 3, 2]]]);
  const pinta = () => {
    const X = [ma.valor(), mb.valor(), mc.valor()], T = suma(X), p = X.map((v) => (100 * v) / T), e = p.map((v) => Math.floor(v + 1e-9)), r = p.map((v) => Math.round(v + 1e-9)), falta = Math.round(100 - suma(e));
    const da = p.map((v, i) => [v - e[i], i] as const).sort((a, b) => (Math.abs(b[0] - a[0]) > 1e-9 ? b[0] - a[0] : a[1] - b[1])).slice(0, falta).map(([, i]) => i), q = que === "uno" ? r : e.map((v, i) => v + (da.includes(i) ? 1 : 0)), W = s.ancho(), H = 250, w = W - 170;
    const N = conNotas(W, H, txt(W - 92, 16, "Exacto", { a: "end", t: 14 }) + txt(W - 4, 16, "Entero", { a: "end", t: 14 }) + p.map((v, i) => { const y = 32 + i * 50; return txt(0, y + 24, "ABC"[i], { t: 17, w: 600 }) + rec(22, y, (v / 100) * w, 36, C.estimacion, filete) + txt(W - 92, y + 24, num(v, 2), { a: "end", t: 16 }) + txt(W - 4, y + 25, q[i], { a: "end", t: 20, w: 600 }); }).join("") + lin([22, 190], [W, 190]) + txt(0, 218, "Suma", { t: 16 }) + txt(W - 92, 218, "100", { a: "end", t: 16 }) + txt(W - 4, 219, suma(q), { a: "end", t: 20, w: 600 }), {});
    s.pon(W, N.H, N.s);
    const S = suma(q), igual = [0, 1, 2].some((i) => [0, 1, 2].some((j) => X[i] === X[j] && q[i] !== q[j]));
    nota.textContent = que === "uno" ? (S === 100 ? "Aquí los redondeos se compensan y la suma da 100." : `La suma da ${S}. Ninguno está mal redondeado: los errores fueron para el mismo lado.`) : igual ? "Suma 100, y dos respuestas con la misma cantidad quedan distintas. Con empates es mejor una nota." : `Suma 100. ${falta ? `${falta === 1 ? "Se repartió un punto" : `Se repartieron ${falta} puntos`} a los decimales más grandes.` : "No hubo nada que repartir."}`;
  };
  c.dibuja(pinta);
};

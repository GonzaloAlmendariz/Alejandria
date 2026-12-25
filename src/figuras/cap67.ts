import { azar, num, suma } from "../comun/numeros";
import { C, casos, circ, dice, elige, el, filete, lin, mando, rec, svg, txt, type Figura, type P2 } from "./kit";
import { conNotas } from "./notas";

const CORTADA = 'stroke-dasharray="7 6"', BORDE = 'stroke="#fff" stroke-width="1.5"', NEGRO = "#15171b", prom = (v: number[]) => suma(v) / v.length;
type Par = [number, number];
/** La red de siete personas de todo el capítulo: dos oficinas unidas por Dina. */
const GENTE = ["Ana", "Beto", "Carla", "Dina", "Edu", "Fina", "Gus"], RED: Par[] = [[0, 1], [0, 2], [1, 2], [2, 3], [3, 4], [4, 5], [4, 6], [5, 6]];
const LUGAR: P2[] = [[0, 0], [0, 1], [0.27, 0.5], [0.5, 0.5], [0.73, 0.5], [1, 0], [1, 1]];
const lugar = (W: number): P2[] => LUGAR.map(([x, y]) => [38 + x * (W - 76), 62 + y * 116]);
const ALTO = 240;
const nombre = (p: P2[], i: number, r: number) => txt(p[i][0], i === 0 || i === 5 ? p[i][1] - r - 8 : p[i][1] + r + 18, GENTE[i], { a: "middle", t: 14, w: 600, color: NEGRO });
const une = (p: P2[], [a, b]: Par, color: string, g = 3, x = "") => lin(p[a], p[b], color, g, x);
const vecinos = (n: number, red: Par[]) => [...Array(n)].map((_, i) => red.flatMap(([a, b]) => (a === i ? [b] : b === i ? [a] : [])));
const barra = (y: number, t: string, v: number, max: number, W: number, color: string, dato: string) => {
  const w = Math.max(3, (v / max) * W), dentro = w > W - 80;
  return txt(0, y, t, { t: 14 }) + rec(0, y + 7, w, 28, color, color === C.poblacion ? filete : "") + txt(dentro ? w - 8 : w + 8, y + 27, dato, { a: dentro ? "end" : "start", t: 16, w: 600, ...(dentro ? { color: color === C.poblacion ? NEGRO : "#fff" } : {}) });
};
/** Pasos entre todas las parejas y cuántas pasan por cada persona. */
const medir = (n: number, red: Par[]) => {
  const v = vecinos(n, red), D: number[][] = [], K: number[][] = [];
  for (let s = 0; s < n; s++) {
    const d = Array(n).fill(Infinity) as number[], k = Array(n).fill(0) as number[], fila = [s]; d[s] = 0; k[s] = 1;
    for (const u of fila) for (const w of v[u]) { if (d[w] === Infinity) { d[w] = d[u] + 1; fila.push(w); } if (d[w] === d[u] + 1) k[w] += k[u]; }
    D.push(d); K.push(k);
  }
  const medio = [...Array(n)].map((_, x) => { let t = 0; for (let a = 0; a < n; a++) for (let b = a + 1; b < n; b++) if (a !== x && b !== x && D[a][b] < Infinity && D[a][x] + D[x][b] === D[a][b]) t += (K[a][x] * K[x][b]) / K[a][b]; return t; });
  return { v, D, medio };
};

/** Personas en círculo, con los mismos contactos cada una. */
export const densidadRed: Figura = (c) => {
  const s = svg(c.raiz, "Red de personas en círculo y sus vínculos"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const mn = mando(g, { rotulo: "Personas", letra: "n", min: 12, max: 60, paso: 1, valor: 20, alMover: () => pinta() }), mk = mando(g, { rotulo: "Contactos por persona", min: 2, max: 10, paso: 2, valor: 4, alMover: () => pinta() });
  casos([mn, mk], [["20 personas", [20, 4]], ["60 personas", [60, 4]], ["Muy conectadas", [20, 10]]]);
  const pinta = () => {
    const n = mn.valor(), k = mk.valor(), W = s.ancho(), H = 260, R = 112, P = [...Array(n)].map((_, i): P2 => [W / 2 + R * Math.sin((2 * Math.PI * i) / n), H / 2 - R * Math.cos((2 * Math.PI * i) / n)]);
    const v = P.flatMap((p, i) => [...Array(k / 2)].map((_, j) => lin(p, P[(i + Math.round(((j + 1) * (n / 2 - 0.5)) / (k / 2 + 1))) % n], C.estimacion, 1.5))).join("");
    const N = conNotas(W, H, rec(0, 0, W, H, C.poblacion) + v + P.map((p) => circ(p[0], p[1], n > 40 ? 5 : 7, C.muestra, BORDE)).join(""), {});
    s.pon(W, N.H, N.s);
    nota.textContent = `Hay ${num((n * k) / 2)} vínculos de ${num((n * (n - 1)) / 2)} posibles: densidad de ${num((100 * k) / (n - 1), 0)} %. Con más personas y los mismos contactos, la densidad baja.`;
  };
  c.dibuja(pinta);
};

/** Una persona muy conectada, y los dos promedios. */
export const amigosAmigos: Figura = (c) => {
  let anillo = false;
  const s = svg(c.raiz, "Red con una coordinadora, y dos promedios de contactos"), nota = dice(c.raiz), m = mando(c.raiz, { rotulo: "Personas que tratan con la coordinadora", min: 1, max: 12, paso: 1, valor: 12, alMover: () => pinta() });
  elige(c.raiz, [["no", "Solo con ella"], ["si", "También entre vecinos"]] as const, "no", (v) => { anillo = v === "si"; pinta(); }, "Vínculos");
  const pinta = () => {
    const h = m.valor(), W = s.ancho(), H = 330, R = 92, P = [...Array(12)].map((_, i): P2 => [W / 2 + R * Math.sin((Math.PI * i) / 6), 112 - R * Math.cos((Math.PI * i) / 6)]);
    const red: Par[] = [...Array(h)].map((_, i): Par => [12, i]); if (anillo) for (let i = 0; i < 12; i++) red.push([i, (i + 1) % 12]);
    const T: P2[] = [...P, [W / 2, 112]], d = vecinos(13, red).map((q) => q.length), a = prom(d), b = suma(d.map((x) => x * x)) / suma(d);
    const N = conNotas(W, H, rec(0, 0, W, 224, C.poblacion) + red.map((q) => une(T, q, C.muestra, 2)).join("") + T.map((p, i) => circ(p[0], p[1], i === 12 ? 14 : 8, i === 12 ? C.estimacion : C.muestra, BORDE)).join("") + barra(244, "Contactos de la persona promedio", a, 12, W, C.muestra, num(a, 1)) + barra(296, "Contactos del contacto promedio", b, 12, W, C.estimacion, num(b, 1)), {});
    s.pon(W, N.H, N.s);
    nota.textContent = b - a < 0.05 ? "Todas tienen casi los mismos contactos, y los dos promedios coinciden." : `La coordinadora aparece en ${h} ${h === 1 ? "lista" : "listas"}. Por eso el contacto promedio tiene ${num(b, 1)} y la persona promedio, ${num(a, 1)}.`;
  };
  c.dibuja(pinta);
};

/** La misma red con tres maneras de ser central. */
export const centralidad: Figura = (c) => {
  let que: "grado" | "cerca" | "medio" = "grado";
  const s = svg(c.raiz, "Siete personas, con círculos según su centralidad"), nota = dice(c.raiz), { v, D, medio } = medir(7, RED);
  elige(c.raiz, [["grado", "Contactos"], ["cerca", "Cercanía"], ["medio", "Intermediación"]] as const, que, (x) => { que = x; pinta(); }, "Medida");
  const pinta = () => {
    const W = s.ancho(), p = lugar(W), val = que === "grado" ? v.map((x) => x.length) : que === "cerca" ? D.map((x) => 6 / suma(x)) : medio, mx = Math.max(...val), r = val.map((x) => 13 + 11 * (x / mx) ** 2);
    const N = conNotas(W, ALTO, rec(0, 0, W, ALTO, C.poblacion) + RED.map((q) => une(p, q, C.muestra)).join("") + p.map((q, i) => circ(q[0], q[1], r[i], val[i] > mx - 1e-9 ? C.estimacion : C.muestra, BORDE) + txt(q[0], q[1] + 5, que === "cerca" ? val[i].toFixed(2).slice(1) : num(val[i]), { a: "middle", t: 14, w: 600, color: "#fff" }) + nombre(p, i, r[i])).join(""), {});
    s.pon(W, N.H, N.s);
    nota.textContent = que === "grado" ? "Carla y Edu tienen más contactos. Dina parece una más." : que === "cerca" ? "Dina está más cerca de todos: llega a los demás en 10 pasos." : "Nueve parejas dependen de Dina para comunicarse. Nadie tiene más.";
  };
  c.dibuja(pinta);
};

/** Cuántas parejas pasan por cada persona, con un vínculo más o una persona menos. */
export const intermediacion: Figura = (c) => {
  let que: "hoy" | "mas" | "sin" = "hoy";
  const s = svg(c.raiz, "Siete personas y cuántas parejas pasan por cada una"), nota = dice(c.raiz);
  elige(c.raiz, [["hoy", "Como está"], ["mas", "Ana trata con Fina"], ["sin", "Dina se va"]] as const, que, (x) => { que = x; pinta(); }, "Red");
  const pinta = () => {
    const red = que === "mas" ? [...RED, [0, 5] as Par] : que === "sin" ? RED.filter((q) => !q.includes(3)) : RED, { medio } = medir(7, red), W = s.ancho(), p = lugar(W), r = medio.map((x) => 13 + (11 * x) / 9);
    const N = conNotas(W, ALTO, rec(0, 0, W, ALTO, C.poblacion) + red.map((q) => une(p, q, q[0] === 0 && q[1] === 5 ? C.estimacion : C.muestra, q[0] === 0 && q[1] === 5 ? 5 : 3)).join("") + p.map((q, i) => (que === "sin" && i === 3 ? "" : circ(q[0], q[1], r[i], medio[i] > 0 ? C.estimacion : C.muestra, BORDE) + txt(q[0], q[1] + 5, num(medio[i], medio[i] % 1 ? 1 : 0), { a: "middle", t: 14, w: 600, color: "#fff" }) + nombre(p, i, r[i]))).join(""), {});
    s.pon(W, N.H, N.s);
    nota.textContent = que === "hoy" ? "Las nueve parejas entre las dos oficinas pasan por Dina." : que === "mas" ? "Un solo vínculo nuevo baja a Dina de 9 a 2. Casi todos tienen ahora otro camino." : "La red se parte en dos. Nueve parejas quedan sin camino.";
  };
  c.dibuja(pinta);
};

/** Parejas de contactos de una persona: las que se tratan y las que no. */
export const contactosComun: Figura = (c) => {
  let i = "2";
  const s = svg(c.raiz, "Contactos de una persona y si se tratan entre ellos"), nota = dice(c.raiz), v = vecinos(7, RED);
  elige(c.raiz, [["0", "Ana"], ["2", "Carla"], ["3", "Dina"], ["4", "Edu"]] as const, i as "2", (x) => { i = x; pinta(); }, "Persona");
  const pinta = () => {
    const yo = Number(i), W = s.ancho(), p = lugar(W), suyos = v[yo], pares = suyos.flatMap((a, k) => suyos.slice(k + 1).map((b): Par => [a, b])), hay = (q: Par) => v[q[0]].includes(q[1]), arco = ([a, b]: Par) => { const mx = (p[a][0] + p[b][0]) / 2, my = (p[a][1] + p[b][1]) / 2 - (p[a][1] === p[b][1] ? 62 : 0); return `<path d="M${p[a][0]} ${p[a][1]}Q${mx} ${my} ${p[b][0]} ${p[b][1]}" fill="none" stroke="${C.muestra}" stroke-width="2" ${CORTADA}/>`; };
    const N = conNotas(W, ALTO, rec(0, 0, W, ALTO, C.poblacion) + RED.map((q) => une(p, q, C.muestra, q.includes(yo) ? 3 : 1.5)).join("") + pares.map((q) => (hay(q) ? une(p, q, C.estimacion, 6) : arco(q))).join("") + p.map((q, k) => circ(q[0], q[1], k === yo ? 25 : 12, k === yo ? C.estimacion : suyos.includes(k) ? C.muestra : C.poblacion, suyos.includes(k) || k === yo ? BORDE : filete) + (k === yo ? txt(q[0], q[1] + 5, GENTE[k], { a: "middle", t: 14, w: 600, color: "#fff" }) : nombre(p, k, 12))).join(""), {});
    const si = pares.filter(hay).length; s.pon(W, N.H, N.s);
    nota.textContent = `${GENTE[yo]} tiene ${suyos.length} contactos, que forman ${pares.length} ${pares.length === 1 ? "pareja" : "parejas"}. ${si ? `Se ${si === 1 ? "trata" : "tratan"} ${si}` : "No se trata ninguna"}, el ${num((100 * si) / pares.length, 0)} %.`;
  };
  c.dibuja(pinta);
};

/** Vínculos mixtos observados y los que habría al azar. */
export const parecidoRed: Figura = (c) => {
  const s = svg(c.raiz, "Vínculos entre grupos, observados y esperados al azar"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz), pc = (v: number) => `${v} %`;
  const mp = mando(g, { rotulo: "Parte del primer grupo", min: 50, max: 95, paso: 5, valor: 80, formato: pc, alMover: () => pinta() }), mc = mando(g, { rotulo: "Vínculos mixtos observados", min: 0, max: 70, paso: 1, valor: 30, formato: pc, alMover: () => pinta() });
  casos([mp, mc], [["Colegio A", [80, 30]], ["Colegio B", [50, 30]], ["Grupo muy grande", [90, 18]]]);
  const pinta = () => {
    const p = mp.valor() / 100, o = mc.valor(), e = 200 * p * (1 - p), W = s.ancho(), H = 172, ei = (2 * o) / 100 - 1;
    const N = conNotas(W, H, barra(14, "Mixtos observados", o, 70, W, C.muestra, `${num(o)} %`) + barra(72, "Mixtos al azar", e, 70, W, C.estimacion, `${num(e, 0)} %`) + txt(0, 138, `Índice EI: ${num(ei, 2)}`, { t: 15, w: 600 }) + txt(0, 162, `Al azar sería: ${num((2 * e) / 100 - 1, 2)}`, { t: 15 }), {});
    s.pon(W, N.H, N.s);
    const q = o / e;
    nota.textContent = q > 1.1 ? "Hay más vínculos mixtos que al azar: los grupos se buscan." : q > 0.9 ? "Casi lo mismo que al azar. El índice es negativo solo por el tamaño de los grupos.".replace("El índice es negativo solo por el tamaño de los grupos.", ei < -0.05 ? "El índice es negativo solo por el tamaño de los grupos." : "") : `Falta el ${num(100 * (1 - q), 0)} % de los vínculos mixtos que habría al azar.`;
  };
  c.dibuja(pinta);
};

/** Contactos de ocho promotoras, recortados por un tope de nombres. */
export const preguntarRed: Figura = (c) => {
  const D = [2, 3, 3, 4, 5, 7, 10, 14], s = svg(c.raiz, "Contactos de ocho promotoras y los que caben en la pregunta"), nota = dice(c.raiz), m = mando(c.raiz, { rotulo: "Tope de nombres", min: 1, max: 14, paso: 1, valor: 5, alMover: () => pinta() });
  casos([m], [["Hasta 3", [3]], ["Hasta 5", [5]], ["Sin tope", [14]]]);
  const pinta = () => {
    const t = m.valor(), W = s.ancho(), H = 246, x0 = 30, a = (W - x0) / 8, Y = (v: number) => 210 - v * 12.5, v = D.map((d) => Math.min(d, t)), top = v.filter((x) => x === Math.max(...v)).length;
    const N = conNotas(W, H, txt(0, 14, "Contactos", { t: 14 }) + [0, 5, 10].map((k) => txt(x0 - 8, Y(k) + 5, k, { a: "end", t: 14 })).join("") + D.map((d, i) => rec(x0 + i * a + 3, Y(d), a - 6, d * 12.5, C.poblacion, filete) + rec(x0 + i * a + 3, Y(v[i]), a - 6, v[i] * 12.5, C.estimacion)).join("") + txt(W, 232, "ocho promotoras", { a: "end", t: 14 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = t === 14 ? "Sin tope, el promedio es 6 y se ve quién tiene más." : `En azul, lo que se registra: ${num(prom(v), 1)} en promedio, y no 6. Ahora ${top} empatan en el primer lugar.`;
  };
  c.dibuja(pinta);
};

/** Vínculos que se ven según quién respondió. */
export const redIncompleta: Figura = (c) => {
  const r = azar(12), n = 24, orden = [...Array(n).keys()].map((i): [number, number] => [r(), i]).sort((a, b) => a[0] - b[0]).map((x) => x[1]), red: Par[] = [];
  for (let i = 0; i < n; i++) { red.push([i, (i + 1) % n]); red.push([i, (i + 2 + Math.floor(r() * 9)) % n]); }
  let que: "dos" | "uno" = "dos";
  const s = svg(c.raiz, "Red de 24 personas, con los vínculos que se ven"), nota = dice(c.raiz), m = mando(c.raiz, { rotulo: "Personas que respondieron", min: 4, max: 24, paso: 1, valor: 17, alMover: () => pinta() });
  elige(c.raiz, [["dos", "Respondieron las dos"], ["uno", "Basta con una"]] as const, que, (x) => { que = x; pinta(); }, "Regla del vínculo");
  casos([m], [["70 %", [17]], ["La mitad", [12]], ["Todas", [24]]]);
  const pinta = () => {
    const k = m.valor(), si = new Set(orden.slice(0, k)), ve = ([a, b]: Par) => (que === "dos" ? si.has(a) && si.has(b) : si.has(a) || si.has(b)), W = s.ancho(), H = 280, R = 118, P = [...Array(n)].map((_, i): P2 => [W / 2 + R * Math.sin((2 * Math.PI * i) / n), H / 2 - R * Math.cos((2 * Math.PI * i) / n)]), f = k / n, vistos = red.filter(ve).length;
    const N = conNotas(W, H, rec(0, 0, W, H, C.poblacion) + red.filter((q) => !ve(q)).map((q) => une(P, q, C.muestra, 1, 'stroke-dasharray="3 5" stroke-opacity="0.45"')).join("") + red.filter(ve).map((q) => une(P, q, C.estimacion, 2.5)).join("") + P.map((p, i) => circ(p[0], p[1], 8, si.has(i) ? C.muestra : C.poblacion, si.has(i) ? BORDE : filete)).join(""), {});
    s.pon(W, N.H, N.s);
    nota.textContent = `Respondió el ${num(100 * f, 0)} % y se ven ${vistos} de ${red.length} vínculos, el ${num((100 * vistos) / red.length, 0)} %. En promedio sería el ${num(100 * (que === "dos" ? f * f : 1 - (1 - f) ** 2), 0)} %.`;
  };
  c.dibuja(pinta);
};

/** Amigos parecidos sin ninguna influencia. */
export const contagioParecido: Figura = (c) => {
  const s = svg(c.raiz, "Quién fuma según si su amigo fuma, sin contagio"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz), pc = (v: number) => `${v} %`;
  const ma = mando(g, { rotulo: "Fuman entre los fiesteros", min: 5, max: 90, paso: 5, valor: 50, formato: pc, alMover: () => pinta() }), mb = mando(g, { rotulo: "Fuman entre los tranquilos", min: 5, max: 90, paso: 5, valor: 10, formato: pc, alMover: () => pinta() });
  casos([ma, mb], [["El ejemplo", [50, 10]], ["Más distintos", [80, 5]], ["Iguales", [30, 30]]]);
  const pinta = () => {
    const a = ma.valor() / 100, b = mb.valor() / 100, si = (100 * (a * a + b * b)) / (a + b), no = (100 * (a * (1 - a) + b * (1 - b))) / (2 - a - b), W = s.ancho(), H = 114;
    const N = conNotas(W, H, barra(14, "Fuma, si su amigo fuma", si, 100, W, C.estimacion, `${num(si, 0)} %`) + barra(72, "Fuma, si su amigo no fuma", no, 100, W, C.muestra, `${num(no, 0)} %`), {});
    s.pon(W, N.H, N.s);
    nota.textContent = si - no < 0.5 ? "Si los dos tipos fuman igual, el amigo no dice nada." : `Parece que el amigo suma ${num(si - no, 0)} puntos. Aquí nadie influye en nadie: solo se eligen entre parecidos.`;
  };
  c.dibuja(pinta);
};

/** Quién cambia, en qué vuelta, según el umbral y los primeros. */
export const umbralRed: Figura = (c) => {
  const INI = { of: [4, 5, 6], gus: [6], dentro: [0, 4, 5, 6], dina: [3] };
  let que: keyof typeof INI = "of";
  const s = svg(c.raiz, "Siete personas y en qué vuelta cambia cada una"), nota = dice(c.raiz), v = vecinos(7, RED), m = mando(c.raiz, { rotulo: "Umbral", letra: "q", min: 0.1, max: 0.9, paso: 0.05, valor: 0.4, formato: (x) => num(x, 2), alMover: () => pinta() });
  elige(c.raiz, [["of", "Oficina de Edu"], ["dentro", "Y también Ana"], ["gus", "Solo Gus"], ["dina", "Solo Dina"]] as const, que, (x) => { que = x; pinta(); }, "Empiezan");
  const pinta = () => {
    const q = m.valor(), t = Array(7).fill(-1) as number[]; INI[que].forEach((i) => { t[i] = 0; });
    for (let k = 1; k < 8; k++) { const n = [...Array(7).keys()].filter((i) => t[i] < 0 && v[i].filter((j) => t[j] >= 0).length / v[i].length >= q - 1e-9); if (!n.length) break; n.forEach((i) => { t[i] = k; }); }
    const W = s.ancho(), p = lugar(W), faltan = GENTE.filter((_, i) => t[i] < 0), lista = faltan.length > 1 ? `${faltan.slice(0, -1).join(", ")} y ${faltan[faltan.length - 1]}` : faltan[0];
    const N = conNotas(W, ALTO, rec(0, 0, W, ALTO, C.poblacion) + RED.map((e) => une(p, e, C.muestra, 2)).join("") + p.map((e, i) => circ(e[0], e[1], 18, t[i] < 0 ? C.poblacion : t[i] === 0 ? C.muestra : C.estimacion, t[i] < 0 ? filete : BORDE) + (t[i] < 0 ? "" : txt(e[0], e[1] + 5, t[i], { a: "middle", t: 15, w: 600, color: "#fff" })) + nombre(p, i, 18)).join(""), {});
    s.pon(W, N.H, N.s);
    nota.textContent = faltan.length ? `Se detuvo: ${faltan.length === 1 ? "falta" : "faltan"} ${lista}. Cada persona que falta tiene más de ${num(100 * (1 - q), 0)} % de sus contactos sin cambiar.` : `Cambiaron todos en ${Math.max(...t)} vueltas. Cada número dice en cuál.`;
  };
  c.dibuja(pinta);
};

/** Varias particiones de la misma red y su modularidad. */
export const gruposRed: Figura = (c) => {
  const G = { a: [0, 0, 0, 0, 1, 1, 1], b: [0, 0, 0, 1, 1, 1, 1], mal: [0, 1, 0, 1, 0, 1, 0], uno: [0, 0, 0, 0, 0, 0, 0] };
  let que: keyof typeof G = "a";
  const s = svg(c.raiz, "Siete personas separadas en grupos"), nota = dice(c.raiz), d = vecinos(7, RED).map((x) => x.length);
  elige(c.raiz, [["a", "Dina con Carla"], ["b", "Dina con Edu"], ["mal", "Mezclados"], ["uno", "Un solo grupo"]] as const, que, (x) => { que = x; pinta(); }, "Grupos");
  const pinta = () => {
    const g = G[que], W = s.ancho(), p = lugar(W), den = RED.filter(([a, b]) => g[a] === g[b]).length, az = [0, 1].reduce((t, k) => t + (suma(d.filter((_, i) => g[i] === k)) / 16) ** 2, 0), Q = den / 8 - az;
    const N = conNotas(W, ALTO, rec(0, 0, W, ALTO, C.poblacion) + RED.map((e) => une(p, e, C.muestra, g[e[0]] === g[e[1]] ? 4 : 2, g[e[0]] === g[e[1]] ? "" : CORTADA)).join("") + p.map((e, i) => circ(e[0], e[1], 17, g[i] ? C.estimacion : C.muestra, BORDE) + nombre(p, i, 17)).join(""), {});
    s.pon(W, N.H, N.s);
    nota.textContent = `Adentro quedan ${den} de 8 vínculos, y al azar quedaría el ${num(100 * az, 0)} %. La modularidad es ${num(Q, 2)}.${que === "b" ? " Es la misma que con Carla: el dato no decide." : ""}`;
  };
  c.dibuja(pinta);
};

/** Las 35 mezclas de etiquetas y las que son tan extremas como la observada. */
export const pruebaRed: Figura = (c) => {
  const T = [2, 0, 4, 7, 14, 8], s = svg(c.raiz, "Mezclas de etiquetas según cuántos vínculos mixtos dan"), nota = dice(c.raiz), m = mando(c.raiz, { rotulo: "Vínculos mixtos en la red real", min: 1, max: 6, paso: 1, valor: 1, alMover: () => pinta() });
  const pinta = () => {
    const o = m.valor(), W = s.ancho(), H = 250, a = W / 6, Y = (v: number) => 200 - v * 11, k = suma(T.slice(0, o));
    const N = conNotas(W, H, txt(0, 14, "Mezclas", { t: 14 }) + rec(0, 24, W, 176, C.poblacion) + T.map((v, i) => (v ? rec(i * a + 5, Y(v), a - 10, v * 11, i < o ? C.estimacion : C.muestra) : "") + txt((i + 0.5) * a, Y(v) - 6, v, { a: "middle", t: 15, w: 600, color: NEGRO }) + txt((i + 0.5) * a, 220, i + 1, { a: "middle", t: 14, w: i + 1 === o ? 700 : 400 })).join("") + txt(W, 244, "vínculos mixtos, de 8", { a: "end", t: 14 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = `Con ${o} ${o === 1 ? "mixto" : "mixtos"} o menos hay ${k} de 35 mezclas: p = ${num(k / 35, 3)}.${o === 1 ? " Es lo más extremo que puede dar esta red." : ""}`;
  };
  c.dibuja(pinta);
};

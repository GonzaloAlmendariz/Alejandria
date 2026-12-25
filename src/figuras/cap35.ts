import { fijo, num } from "../comun/numeros";
import { C, casos, circ, cuenta, dato, dice, el, elige, filete, lin, mando, pol, quebrada, rec, svg, txt, type Figura, type P2 } from "./kit";
import { conNotas, parte } from "./notas";

const pc = (v: number) => `${Math.round(v * 100)} %`;
const dos = (v: number) => Math.round(v * 100) / 100;
/** Un texto en varias líneas dentro de un ancho. */
const parrafo = (x: number, y: number, t: string, ancho: number, o: Parameters<typeof txt>[3] = {}) => parte(t, Math.max(8, Math.floor(ancho / 8.2))).map((l, i) => txt(x, y + i * 20, l, o)).join("");

/** Cuarenta inscritos y quiénes sirven para comparar según la regla. */
export const reglasOperacion: Figura = (c) => {
  // Cada persona: 0 no recibe, 1 recibe. `sirve` son las que se pueden comparar.
  const entra = [...Array(40)].map((_, i) => (i * 17 + 5) % 40 < 16);
  const R: Record<string, { con: (i: number) => boolean; sirve: (i: number) => boolean; nota: string; pie: string }> = {
    sorteo: { con: (i) => i < 5 || entra[i], sirve: (i) => i >= 5, pie: "los cinco primeros tenían prioridad", nota: "Faltan cupos y se sortean. Se comparan todos, menos los cinco que entraban seguro." },
    corte: { con: (i) => i < 20, sirve: (i) => i > 14 && i < 25, pie: "ordenados por puntaje", nota: "Entra quien tiene menos puntaje. Solo sirven los que quedaron cerca del corte, a los dos lados." },
    fases: { con: (i) => i < 20, sirve: () => true, pie: "la segunda mitad entra el próximo año", nota: "Se sorteó el orden. Este año se comparan todos; el próximo ya no quedará nadie esperando." },
    todos: { con: () => true, sirve: () => false, pie: "nadie quedó fuera", nota: "Entraron todos el mismo día. No hay con quién comparar, salvo su propia tendencia anterior." },
  };
  let k = "sorteo";
  elige(c.raiz, [["sorteo", "Sorteo de cupos"], ["corte", "Puntaje con corte"], ["fases", "Por fases"], ["todos", "Todos a la vez"]], k, (v) => { k = v; pinta(); }, "Regla del programa");
  const s = svg(c.raiz, "Cuarenta inscritos según la regla del programa"), nota = dice(c.raiz);
  const pinta = () => {
    const W = s.ancho(), n = 10, p = Math.min(50, W / n), x0 = (W - n * p) / 2, H = 4 * p, r = R[k], a = [...Array(40).keys()].find((i) => r.sirve(i) && !r.con(i)), en = (i: number): P2 => [x0 + ((i % n) + 0.5) * p, (Math.floor(i / n) + 0.5) * p];
    const N = conNotas(W, H, [...Array(40)].map((_, i) => { const [x, y] = en(i); return (r.sirve(i) ? rec(x - p * 0.44, y - p * 0.44, p * 0.88, p * 0.88, C.claro) : "") + circ(x, y, p * 0.3, r.con(i) ? C.muestra : C.poblacion, filete); }).join(""), { arriba: [a !== undefined && { q: [en(a)[0], en(a)[1] - p * 0.3], t: "sin programa, para comparar" }], abajo: [{ q: [en(k === "sorteo" ? 32 : 35)[0], H - p * 0.1], t: r.pie }] });
    s.pon(N.W, N.H, N.s);
    nota.textContent = `${r.nota} En negro, quienes reciben. Con fondo, quienes sirven para la comparación.`;
  };
  c.dibuja(pinta);
};

/** Tres grupos y cuatro años: quién ya entró y quién espera. */
export const porFases: Figura = (c) => {
  let t = 1;
  const Y = [[50, 58, 64, 68], [50, 52, 60, 66], [50, 52, 54, 62]], s = svg(c.raiz, "Tres grupos de distritos y el año en que entran"), nota = dice(c.raiz);
  const m = mando(c.raiz, { rotulo: "Año", min: 0, max: 3, paso: 1, valor: t, alMover: (v) => { t = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), x0 = 78, w = (W - x0 - 2) / 4, A = 54, H = 3 * A + 24;
    const N = conNotas(W, H, Y.map((f, g) => txt(0, g * A + A / 2 + 5, `Grupo ${g + 1}`, { w: 600 }) + f.map((v, i) => { const con = i > g, ya = i <= t; return rec(x0 + i * w + 2, g * A + 2, w - 4, A - 4, con ? C.muestra : C.poblacion, i === t ? `stroke="${C.estimacion}" stroke-width="5"` : filete) + (ya ? txt(x0 + (i + 0.5) * w, g * A + A / 2 + 7, v, { a: "middle", t: 19, w: 600, color: con ? "#fff" : C.tinta }) : ""); }).join("")).join("") + [0, 1, 2, 3].map((i) => txt(x0 + (i + 0.5) * w, H - 4, i ? `año ${i}` : "antes", { a: "middle", t: 14 })).join(""), { arriba: [{ q: [x0 + (t + 0.5) * w, 0], t: t === 0 ? "nadie ha entrado" : t === 3 ? "nadie espera" : "se compara esta columna" }] });
    s.pon(N.W, N.H, N.s);
    nota.textContent = ["Los tres grupos empiezan en 50 puntos. El orden de entrada se sorteó.", "Un año de programa: 58 menos 52, 6 puntos. Los dos grupos que esperan subieron 2 solos.", "Dos años de programa: 64 menos 54, 10 puntos. Un año: 60 menos 54, 6 puntos.", "Entró el último grupo. Las notas siguen subiendo y ya no se sabe cuánto habrían subido sin programa."][t];
  };
  casos([m], [["Antes", [0]], ["Año 1", [1]], ["Año 2", [2]], ["Año 3", [3]]]);
  c.dibuja(pinta);
};

/** Participación con y sin invitación, y cuánta gente más hace falta. */
export const invitacion: Figura = (c) => {
  let a = 0.5, b = 0.2;
  const s = svg(c.raiz, "Participación con invitación y sin ella"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Participan con invitación", letra: "p_1", min: 0.35, max: 1, paso: 0.05, valor: a, formato: pc, alMover: (v) => { a = dos(v); pinta(); } });
  const m0 = mando(g, { rotulo: "Participan sin invitación", letra: "p_0", min: 0, max: 0.3, paso: 0.05, valor: b, formato: pc, alMover: (v) => { b = dos(v); pinta(); } });
  const pinta = () => {
    const W = s.ancho(), k = W - 8, d = dos(a - b), v = 1 / d ** 2, H = 172;
    const barra = (y: number, p: number, t: string) => txt(2, y - 8, t, { w: 600 }) + rec(4, y, k, 40, C.poblacion, filete) + rec(4, y, p * k, 40, C.muestra);
    const N = conNotas(W, H, barra(26, b, `Sin invitación: ${pc(b)}`) + barra(112, a, `Con invitación: ${pc(a)}`) + rec(4 + b * k, 112, d * k, 40, C.estimacion, filete), { abajo: [{ q: [4 + (b + d / 2) * k, 154], t: `participan por la invitación: ${Math.round(d * 100)} de cada 100` }] });
    s.pon(N.W, N.H, N.s);
    cuenta(c.raiz, `= 400 / (${dato(m1, fijo(a))} − ${dato(m0, fijo(b))})<sup>2</sup> = <b>${Math.round(400 * v)}</b>`);
    nota.textContent = d === 1 ? "Todos obedecen al sorteo. Es un sorteo común y no hace falta más gente." : `Hacen falta ${num(v, 1)} veces más personas que en un sorteo que todos cumplen: ${Math.round(400 * v)} en vez de 400.`;
  };
  casos([m1, m0], [["Visita corta", [0.5, 0.2]], ["Visita mejor", [0.7, 0.2]], ["Casi no mueve", [0.35, 0.3]]]);
  c.dibuja(pinta);
};

/** Cien familias que se van quedando en cada parte de la entrega. */
export const fidelidad: Figura = (c) => {
  let a = 0.8, d = 0.6, f = 0.75;
  const s = svg(c.raiz, "Familias que quedan en cada parte de la entrega"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz), o = { min: 0.1, max: 1, paso: 0.05, formato: pc };
  const m1 = mando(g, { ...o, rotulo: "Alcance", letra: "a", valor: a, alMover: (v) => { a = dos(v); pinta(); } });
  const m2 = mando(g, { ...o, rotulo: "Dosis completa", letra: "d", valor: d, alMover: (v) => { d = dos(v); pinta(); } });
  const m3 = mando(g, { ...o, rotulo: "Fidelidad", letra: "f", valor: f, alMover: (v) => { f = dos(v); pinta(); } });
  const pinta = () => {
    const W = s.ancho(), k = W - 64, F: [string, number][] = [["Previstas", 1], ["Las que recibieron algo", a], ["Las que completaron", a * d], ["Las que lo recibieron como se diseñó", a * d * f]], A = 54, H = 4 * A;
    s.pon(W, H, F.map(([t, v], i) => txt(2, i * A + 16, t, { w: 600 }) + rec(4, i * A + 23, v * k, 24, i === 3 ? C.estimacion : i ? C.muestra : C.poblacion, filete) + txt(4 + v * k + 10, i * A + 42, num(1000 * v, 0), { t: 18, w: 600 })).join(""));
    cuenta(c.raiz, `= ${dato(m1, fijo(a))} × ${dato(m2, fijo(d))} × ${dato(m3, fijo(f))} = <b>${fijo(a * d * f, 2)}</b>`);
    const p = a * d * f, peor = a <= d && a <= f ? "el alcance" : d <= f ? "la dosis" : "la fidelidad";
    nota.textContent = p > 0.995 ? "Todas recibieron lo previsto. Si no hay efecto, hay que revisar la idea." : `De 1000 familias, ${num(1000 * p, 0)} recibieron lo previsto. Lo más bajo es ${peor}, y ahí se gana más.${p < 0.4 ? " Un efecto nulo no diría mucho sobre la idea." : ""}`;
  };
  casos([m1, m2, m3], [["Talleres de crianza", [0.8, 0.6, 0.75]], ["Llega a todos, sin guía", [1, 0.9, 0.2]], ["Como se diseñó", [1, 1, 1]]]);
  c.dibuja(pinta);
};

/** Cuatrocientas personas y cuántas comparten los datos publicados. */
export const eticaEvaluacion: Figura = (c) => {
  let k = 1;
  const Q = [400, 80, 20, 4, 1], T = ["", "el distrito", "distrito y sexo", "distrito, sexo y edad", "distrito, sexo, edad y cargo"], s = svg(c.raiz, "Cuatrocientos docentes y los que coinciden con los datos publicados"), nota = dice(c.raiz);
  const m = mando(c.raiz, { rotulo: "Datos publicados", min: 0, max: 4, paso: 1, valor: k, alMover: (v) => { k = v; pinta(); } });
  // El director está en el medio; los que coinciden son siempre los más cercanos a él.
  const pinta = () => {
    const W = s.ancho(), n = W >= 560 ? 40 : 25, p = W / n, f = 400 / n, H = f * p, cx = Math.floor(n / 2), cy = Math.floor(f / 2), en = (i: number): P2 => [((i % n) + 0.5) * p, (Math.floor(i / n) + 0.5) * p];
    const orden = [...Array(400).keys()].sort((i, j) => { const q = (i2: number) => ((i2 % n) - cx) ** 2 + (Math.floor(i2 / n) - cy) ** 2 * 1.01 + (i2 % n) * 1e-4; return q(i) - q(j); }), si = new Set(orden.slice(0, Q[k]));
    const N = conNotas(W, H, [...Array(400)].map((_, i) => circ(...en(i), p * (si.has(i) && k > 2 ? 0.46 : 0.34), si.has(i) ? C.muestra : C.poblacion, `stroke="${C.tinta}" stroke-width="1"`)).join(""), { arriba: [{ q: [en(orden[0])[0], en(orden[0])[1] - p * 0.4], t: k === 4 ? "el director" : k ? `coinciden ${Q[k]}` : "podría ser cualquiera" }] });
    s.pon(N.W, N.H, N.s);
    nota.textContent = k === 4 ? "Con distrito, sexo, edad y cargo queda una persona. Su respuesta ya no es anónima, aunque no figure su nombre." : k === 0 ? "Si no se publica ningún dato personal, una respuesta puede ser de cualquiera de los 400 docentes." : `Si se publica ${T[k]}, coinciden ${Q[k]} de 400 docentes.${k === 3 ? " Cualquiera de los cuatro puede adivinar a los otros." : ""}`;
  };
  casos([m], [["Solo el distrito", [1]], ["Tres datos", [3]], ["Los cuatro", [4]]]);
  c.dibuja(pinta);
};

/** Preguntas por fuentes: qué queda sin respaldo al quitar una. */
export const matrizEvaluacion: Figura = (c) => {
  const F = ["Encuesta", "Registros", "Entrevistas", "Visitas"], corto = ["Encues.", "Regist.", "Entrev.", "Visitas"], P: [string, number[]][] = [["¿Llegó a quienes debía?", [0, 1]], ["¿Se entregó como se previó?", [1, 2, 3]], ["¿Cambió el resultado?", [0, 1]], ["¿Por qué cambió o no?", [2, 3]], ["¿Cuánto costó?", [1]]];
  let q = -1;
  elige(c.raiz, [[-1, "Ninguna"], ...F.map((f, i) => [i, f] as [number, string])], q, (v) => { q = v; pinta(); }, "Fuente que falla");
  const s = svg(c.raiz, "Preguntas de la evaluación y sus fuentes"), nota = dice(c.raiz);
  const pinta = () => {
    const W = s.ancho(), chico = W < 560, x0 = chico ? 0 : 236, w = (W - x0) / 4, A = chico ? 66 : 46, dy = chico ? 26 : 0, H0 = 28;
    s.pon(W, H0 + P.length * A + 4, F.map((f, j) => txt(x0 + (j + 0.5) * w, 18, chico ? corto[j] : f, { a: "middle", w: 600, t: chico ? 14 : 15 })).join("") + P.map(([t, fs], i) => { const y = H0 + i * A, quedan = fs.filter((j) => j !== q).length; return lin([0, y], [W, y], C.tinta, 1) + txt(0, y + (chico ? 20 : 29), t, { w: 600 }) + F.map((_, j) => { const x = x0 + (j + 0.5) * w, yy = y + dy + 23; return fs.includes(j) ? circ(x, yy, 11, j === q ? "none" : quedan > 1 ? C.muestra : C.estimacion, filete + (j === q ? ' stroke-dasharray="3 3"' : "")) : circ(x, yy, 2, C.tinta); }).join(""); }).join(""));
    const sin = P.filter(([, fs]) => fs.every((j) => j === q)).length, una = P.filter(([, fs]) => fs.filter((j) => j !== q).length === 1).length;
    nota.textContent = `${q < 0 ? "En negro, preguntas con dos fuentes o más." : `Si ${["la encuesta falla", "los registros no sirven", "no hay entrevistas", "no hay visitas"][q]}, ${sin ? `${sin} pregunta queda sin respuesta y ` : ""}${una} ${una === 1 ? "depende" : "dependen"} de una sola fuente.`} En azul, las que dependen de una sola.${q < 0 ? " La de costos usa solo los registros." : ""}`;
  };
  c.dibuja(pinta);
};

/** Los componentes, su índice y cuánto baja el error. */
export const indiceResultados: Figura = (c) => {
  let k = 3, r = 0.4;
  const s = svg(c.raiz, "Varianza del índice según cuántos resultados se juntan"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz), V = (n: number) => (1 + (n - 1) * r) / n;
  const mk = mando(g, { rotulo: "Resultados que se juntan", letra: "k", min: 1, max: 12, paso: 1, valor: k, alMover: (v) => { k = v; pinta(); } });
  const mr = mando(g, { rotulo: "Correlación entre ellos", letra: "r", min: 0, max: 1, paso: 0.05, valor: r, formato: (v) => fijo(v), alMover: (v) => { r = dos(v); pinta(); } });
  const pinta = () => {
    const W = s.ancho(), H = 240, x0 = 36, w = (W - x0 - 4) / 12, Y = (v: number) => H - 26 - v * (H - 40), x = x0 + (k - 0.5) * w;
    const N = conNotas(W, H, [0, 0.5, 1].map((v) => txt(x0 - 8, Y(v) + 5, num(v, 1), { a: "end", t: 14 })).join("") + [...Array(12)].map((_, i) => rec(x0 + i * w + 2, Y(V(i + 1)), w - 4, Y(0) - Y(V(i + 1)), i + 1 === k ? C.estimacion : C.claro, i + 1 === k ? filete : "") + txt(x0 + (i + 0.5) * w, H - 6, i + 1, { a: "middle", t: 14 })).join("") + lin([x0, Y(r)], [W - 4, Y(r)], C.tinta, 2, 'stroke-dasharray="6 6"') + lin([x0, Y(0)], [W - 4, Y(0)]), { arriba: [{ q: [x, Y(V(k)) - 2], t: `queda ${fijo(V(k))}`, x: Math.max(x0 + 60, Math.min(W * 0.45, x)) }, r > 0 && r < 0.95 && k < 11 && { q: [W - w * 0.5, Y(r) - 2], t: "de aquí no baja" }], ry: "varianza del índice", izq: 5 });
    s.pon(N.W, N.H, N.s);
    cuenta(c.raiz, `= (1 + (${dato(mk, k)} − 1) × ${dato(mr, fijo(r))}) / ${dato(mk, k)} = <b>${fijo(V(k))}</b>`);
    nota.textContent = k === 1 ? "Con un solo resultado no hay nada que promediar." : r === 1 ? "Los resultados dicen exactamente lo mismo. Juntarlos no baja el error." : `Con ${k} resultados, el error estándar queda en ${Math.round(100 * Math.sqrt(V(k)))} % del que tiene uno solo. ${r === 0 ? "Como no se parecen en nada, cada uno que se agrega ayuda." : `Agregar más nunca lo bajaría de ${Math.round(100 * Math.sqrt(r))} %.`}`;
  };
  casos([mk, mr], [["Tres parecidos", [3, 0.4]], ["Casi repetidos", [5, 0.9]], ["Sin relación", [5, 0]]]);
  c.dibuja(pinta);
};

/** Ingreso por puesto en los dos grupos y la distancia en un puesto. */
export const efectoCuantiles: Figura = (c) => {
  // Efecto en soles según el puesto. Los tres promedian lo mismo entre todos los puestos: 110.
  const E: Record<string, (q: number) => number> = { abajo: (q) => 330 * (1 - q) ** 2, igual: () => 110, arriba: (q) => 330 * q ** 2 }, base = (q: number) => 200 + 800 * q;
  let k = "abajo", q = 0.1;
  elige(c.raiz, [["abajo", "Sube la parte baja"], ["igual", "Suben todos los puestos"], ["arriba", "Sube la parte alta"]], k, (v) => { k = v; pinta(); }, "Tipo de efecto");
  const s = svg(c.raiz, "Ingreso en cada puesto, con programa y sin él"), nota = dice(c.raiz);
  const m = mando(c.raiz, { rotulo: "Puesto", min: 0.05, max: 0.95, paso: 0.05, valor: q, formato: (v) => fijo(v), alMover: (v) => { q = dos(v); pinta(); } });
  const pinta = () => {
    const W = s.ancho(), H = 260, x0 = 48, X = (v: number) => x0 + v * (W - x0 - 14), Y = (v: number) => H - 30 - (v / 1400) * (H - 38), f = E[k], P = [...Array(41)].map((_, i) => i / 40), a = P.map((p): P2 => [X(p), Y(base(p))]), b = P.map((p): P2 => [X(p), Y(base(p) + f(p))]);
    const N = conNotas(W, H, pol([...a, ...[...b].reverse()], C.claro) + lin([x0, Y(0)], [W - 8, Y(0)]) + [0, 500, 1000].map((v) => txt(x0 - 8, Y(v) + 5, v, { a: "end", t: 14 })).join("") + ([[0, "menor"], [0.5, "mitad"], [1, "mayor"]] as [number, string][]).map(([p, t]) => txt(X(p), H - 8, t, { a: p === 0 ? "start" : p === 1 ? "end" : "middle", t: 14 })).join("") + quebrada(a, C.tinta, 2.4, 'stroke-dasharray="7 6"') + quebrada(b, C.muestra, 4) + lin([X(q), Y(base(q))], [X(q), Y(base(q) + f(q))], C.estimacion, 7), { arriba: [{ q: [X(q), Y(base(q) + f(q)) - 3], t: `${num(f(q), 0)} soles más` }], abajo: [{ q: [X(0.72), Y(base(0.72)) + 3], t: "sin programa" }], ry: "ingreso en soles", izq: 5 });
    s.pon(N.W, N.H, N.s);
    nota.textContent = `En el puesto ${fijo(q)}, el ingreso es ${num(f(q), 0)} soles mayor con programa. El promedio sube 110 en los tres casos${k === "igual" ? ", y aquí todos los puestos suben lo mismo." : "."}`;
  };
  casos([m], [["Parte baja", [0.1]], ["Mitad", [0.5]], ["Parte alta", [0.9]]]);
  c.dibuja(pinta);
};

/** La cadena del dato a la recomendación, completa o con una falla. */
export const hallazgos: Figura = (c) => {
  const T = ["Hallazgo", "Conclusión", "Recomendación"], K: Record<string, [string[], number, string]> = {
    bien: [["26 de 40 talleres tuvieron más de 35 personas.", "Los grupos son muy grandes para practicar.", "Formación limita los grupos a 25 personas desde marzo."], -1, "La cadena está completa. Cada afirmación se apoya en la anterior."],
    salto: [["La mitad de los equipos está sin usar.", "", "Comprar más equipos."], 1, "Falta explicar por qué no se usan. Con la causa, quizá la recomendación sería otra."],
    nuevo: [["26 de 40 talleres tuvieron más de 35 personas.", "Los facilitadores están mal pagados.", "Subir el pago a los facilitadores."], 1, "La conclusión habla de pagos, y ningún hallazgo los menciona. Puede ser cierta, pero el informe no la demuestra."],
    vaga: [["26 de 40 talleres tuvieron más de 35 personas.", "Los grupos son muy grandes para practicar.", "Se debe fortalecer la metodología."], 2, "La recomendación no dice quién, qué ni cuándo. Nadie sabría si le toca."],
  };
  let k = "bien";
  elige(c.raiz, [["bien", "Completa"], ["salto", "Sin conclusión"], ["nuevo", "Sin respaldo"], ["vaga", "Sin responsable"]], k, (v) => { k = v; pinta(); }, "Cadena");
  const s = svg(c.raiz, "Hallazgo, conclusión y recomendación"), nota = dice(c.raiz);
  const pinta = () => {
    const W = s.ancho(), ancho = W >= 560, w = ancho ? (W - 56) / 3 : W - 4, A = ancho ? 170 : 112, [t, mal, d] = K[k];
    s.pon(W, ancho ? A + 26 : 3 * (A + 30) - 24, T.map((h, i) => { const x = ancho ? 2 + i * (w + 26) : 2, y = ancho ? 22 : i * (A + 30) + 2, m = i === mal; return rec(x, y, w, A, m ? C.muestra : C.poblacion, filete) + txt(x + 14, y + 28, h, { w: 700, t: 16, color: m ? "#fff" : C.tinta }) + parrafo(x + 14, y + 56, t[i] || "Falta", w - 26, { color: m ? "#fff" : C.tinta }) + (i < 2 ? (ancho ? lin([x + w, y + A / 2], [x + w + 26, y + A / 2], C.tinta, 4) : lin([x + w / 2, y + A], [x + w / 2, y + A + 30], C.tinta, 4)) : ""); }).join(""));
    nota.textContent = d;
  };
  c.dibuja(pinta);
};

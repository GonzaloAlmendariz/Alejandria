import { fijo, num } from "../comun/numeros";
import { C, casos, circ, cuenta, dato, dice, el, filete, lin, mando, quebrada, rec, svg, txt, type Figura, type P2 } from "./kit";
import { conNotas } from "./notas";

const CORTADA = 'stroke-dasharray="7 6"', BORDE = 'stroke="#fff" stroke-width="2"', TINTA = `stroke="${C.tinta}" stroke-width="1.5"`;
const pct = (v: number, d = 0) => `${fijo(100 * v, d)} %`;
const signo = (v: number, d = 0) => (Number(v.toFixed(d)) === 0 ? "0" : `${v > 0 ? "+" : "−"}${fijo(Math.abs(v), d)}`);
type Lienzo = ReturnType<typeof svg>;
const pon = (s: Lienzo, W: number, H: number, d: string, o: Parameters<typeof conNotas>[3]) => { const N = conNotas(W, H, d, o); s.pon(N.W, N.H, N.s); };
const rotulo = (W: number, y: number, t: string, z: string) => txt(0, y - 8, t, { w: 600 }) + txt(W, y - 8, z, { a: "end", w: 600 });
/** Barra de 0 a 1 con su rótulo y su cifra arriba. */
const barra = (W: number, y: number, v: number, t: string, z: string, color: string) => rotulo(W, y, t, z) + rec(0, y, W, 22, C.poblacion, filete) + rec(0, y, W * Math.min(1, Math.max(0, v)), 22, color);

/** El error de cada método según el tamaño: el de la lista baja, el de la directa se queda. */
export const listaDirecta: Figura = (c) => {
  const s2 = 0.75, pi = 0.2;
  let n = 1000, d0 = 0.05;
  const s = svg(c.raiz, "Error de una lista y de una pregunta directa según las entrevistas"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Entrevistas", min: 200, max: 4000, paso: 100, valor: n, formato: (v) => num(v), alMover: (v) => { n = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Parte que calla", letra: "δ", min: 0.01, max: 0.15, paso: 0.01, valor: d0, formato: (v) => `${fijo(100 * v, 0)} puntos`, alMover: (v) => { d0 = v; pinta(); } });
  casos([m1, m2], [["Mil entrevistas", [1000, 0.05]], ["Dos mil", [2000, 0.05]], ["Callan mucho", [1000, 0.15]]]);
  const lista = (k: number) => 100 * Math.sqrt((2 / k) * (2 * s2 + pi * (1 - pi))), directa = (k: number) => { const p = pi - d0; return 100 * Math.sqrt(d0 * d0 + (p * (1 - p)) / k); };
  const pinta = () => {
    const p = pi - d0, corte = (2 * (2 * s2 + pi * (1 - pi)) - p * (1 - p)) / (d0 * d0), W = s.ancho(), A = 220, iz = 30, X = (k: number) => iz + ((k - 200) / 3800) * (W - iz - 8), Y = (e: number) => A - (Math.min(e, 18) / 18) * (A - 10);
    const ks = Array.from({ length: 77 }, (_, i) => 200 + 50 * i), cur = (f: (k: number) => number): P2[] => ks.map((k) => [X(k), Y(f(k))]);
    const d = [0, 5, 10, 15].map((v) => lin([iz, Y(v)], [W, Y(v)], C.claro, 1) + txt(iz - 6, Y(v) + 5, v, { a: "end", t: 14 })).join("") + lin([X(n), 10], [X(n), A], C.tinta, 1.5, CORTADA)
      + quebrada(cur(directa), C.muestra, 4) + quebrada(cur(lista), C.estimacion, 4) + circ(X(n), Y(directa(n)), 8, C.muestra, BORDE) + circ(X(n), Y(lista(n)), 8, C.estimacion, BORDE)
      + lin([iz, A], [W, A], C.tinta, 1.5) + [1000, 2000, 3000, 4000].map((k) => txt(k === 4000 ? W : X(k), A + 20, num(k), { a: k === 4000 ? "end" : "middle", t: 14 })).join("") + txt((iz + W) / 2, A + 42, "entrevistas", { a: "middle", t: 14 });
    pon(s, W, A + 156, d + barra(W, A + 82, lista(n) / 18, "Error de la lista", fijo(lista(n), 1), C.estimacion) + barra(W, A + 134, directa(n) / 18, "Error de la directa", fijo(directa(n), 1), C.muestra), { ry: "error, en puntos", izq: iz });
    const dd = dato(m2, fijo(d0, 2));
    cuenta(c.raiz, `= (2 × (2 × 0.75 + 0.20 × 0.80) − ${fijo(p, 2)} × ${fijo(1 - p, 2)}) / (${dd} × ${dd}) = <b>${fijo(corte, 0)}</b>`);
    nota.textContent = `Con ${num(n)} entrevistas ${lista(n) < directa(n) ? "falla menos la lista" : "falla menos la pregunta directa"}. La línea negra casi no baja, porque lo que se calla no depende del tamaño. ${corte > 4000 ? "Aquí harían falta más de 4000 para que gane la lista." : `Se cruzan en ${num(Math.round(corte))}.`}`;
  };
  c.dibuja(pinta);
};

/** Qué parte dice "iguales" y a qué porcentaje lleva. */
export const modeloCruzado: Figura = (c) => {
  let l = 0.7, p = 0.25;
  const s = svg(c.raiz, "Parte que dice iguales, y porcentaje que se despeja"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const lim = () => { const a = Math.min(p, 1 - p), v = Math.min(1 - a, Math.max(a, l)); if (v !== l) { l = v; m1.pon(l); } };
  const m1 = mando(g, { rotulo: "Dijeron \"iguales\"", letra: "λ", min: 0.1, max: 0.9, paso: 0.01, valor: l, formato: (v) => pct(v), alMover: (v) => { l = v; lim(); pinta(); } });
  const m2 = mando(g, { rotulo: "Probabilidad de la inofensiva", letra: "p", min: 0.1, max: 0.45, paso: 0.01, valor: p, formato: (v) => fijo(v, 2), alMover: (v) => { p = v; lim(); pinta(); } });
  casos([m1, m2], [["El ejemplo", [0.7, 0.25]], ["Nadie lo hizo", [0.75, 0.25]], ["Todos al azar", [0.5, 0.25]]]);
  const pinta = () => {
    const r = (l + p - 1) / (2 * p - 1), ee = Math.sqrt((l * (1 - l)) / 1000) / Math.abs(1 - 2 * p), W = s.ancho(), L = Math.min(230, W - 60), x0 = (W - L) / 2 + 12, X = (v: number) => x0 + v * L, Y = (v: number) => L + 6 - v * L;
    const d = rec(x0, 6, L, L, C.poblacion, filete) + [0, 0.5, 1].map((v) => txt(X(v), L + 26, pct(v), { a: "middle", t: 14 }) + txt(x0 - 6, Y(v) + (v === 1 ? 10 : 5), fijo(100 * v, 0), { a: "end", t: 14 })).join("")
      + quebrada([[X(0), Y(1 - p)], [X(1), Y(p)]], C.muestra, 4) + lin([x0, Y(l)], [X(r), Y(l)], C.estimacion, 2.4, CORTADA) + lin([X(r), Y(l)], [X(r), Y(0)], C.estimacion, 2.4, CORTADA) + circ(X(r), Y(l), 8, C.estimacion, BORDE) + txt((x0 + x0 + L) / 2, L + 48, "tienen la conducta", { a: "middle", t: 14 });
    pon(s, W, L + 164, d + barra(W, L + 88, r, "Tienen la conducta", pct(Math.abs(r), 0), C.estimacion) + barra(W, L + 140, Math.min(1, ee / 0.2), "Error estándar, con 1000 personas", `${fijo(100 * ee, 1)} puntos`, C.claro), { ry: "dicen \"iguales\", %", izq: x0 });
    cuenta(c.raiz, `= (${dato(m1, fijo(l, 2))} + ${dato(m2, fijo(p, 2))} − 1) / (2 × ${dato(m2, fijo(p, 2))} − 1) = <b>${fijo(Math.abs(r), 2)}</b>`);
    nota.textContent = l === 0.5 ? "Si todos contestan al azar, sale 50 % con cualquier conducta." : Math.abs(r) < 0.005 ? "Nadie tiene la conducta. Dicen \"iguales\" todos los que contestan no a la inofensiva." : `La línea negra dice cuántos \"iguales\" habría con cada porcentaje. ${p > 0.4 ? "Está casi plana: un cambio chico en las respuestas mueve mucho el resultado." : "Se entra por la altura y se baja al porcentaje."}`;
  };
  c.dibuja(pinta);
};

/** Cuatro casos calificados por una persona: su nivel mueve los cuatro, cada dato mueve dos. */
export const vinetasFactoriales: Figura = (c) => {
  let u = 5.9, h = 2.2, t = -1.6;
  const s = svg(c.raiz, "Calificación de cuatro casos según tener hijos y tener trabajo"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Nivel propio de la persona", min: 3, max: 7, paso: 0.1, valor: u, formato: (v) => fijo(v, 1), alMover: (v) => { u = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Peso de tener hijos", min: -3, max: 3, paso: 0.1, valor: h, formato: (v) => signo(v, 1), alMover: (v) => { h = v; pinta(); } });
  const m3 = mando(g, { rotulo: "Peso de tener trabajo", min: -3, max: 0, paso: 0.1, valor: t, formato: (v) => signo(v, 1), alMover: (v) => { t = v; pinta(); } });
  casos([m1, m2, m3], [["El ejemplo", [5.9, 2.2, -1.6]], ["Persona exigente", [3.5, 2.2, -1.6]], ["Solo importa el empleo", [5.9, 0, -2.5]]]);
  const pinta = () => {
    const v = [u + h, u + h + t, u, u + t], W = s.ancho(), con = (v[0] + v[1]) / 2, sin = (v[2] + v[3]) / 2, fila = 46;
    const d = [["Con hijos, sin trabajo", 0], ["Con hijos, con trabajo", 1], ["Sin hijos, sin trabajo", 2], ["Sin hijos, con trabajo", 3]].map(([r, i]) => { const y = 26 + (i as number) * (fila + 4), q = v[i as number]; return rotulo(W, y, r as string, fijo(q, 1)) + rec(0, y, W, 20, C.poblacion, filete) + rec(0, y, (W * Math.max(0, q)) / 10, 20, (i as number) < 2 ? C.muestra : C.claro); }).join("");
    const y = 26 + 4 * (fila + 4) + 26, X = (q: number) => 10 + ((W - 20) * Math.max(0, q)) / 10;
    pon(s, W, y + 58, d + txt(0, y - 8, "Promedio con hijos y sin hijos", { w: 600 }) + lin([10, y + 22], [W - 10, y + 22], C.tinta, 1.5) + lin([X(sin), y + 22], [X(con), y + 22], C.estimacion, 7) + circ(X(sin), y + 22, 9, C.claro, TINTA) + circ(X(con), y + 22, 9, C.muestra, BORDE) + txt(10, y + 52, "0", { t: 14 }) + txt(W - 10, y + 52, "10", { a: "end", t: 14 }), {});
    cuenta(c.raiz, `= (${fijo(v[0], 1)} + ${fijo(v[1], 1)}) / 2 − (${fijo(v[2], 1)} + ${fijo(v[3], 1)}) / 2 = <b>${fijo(con - sin, 1)}</b>`);
    nota.textContent = `El tramo azul es el peso de tener hijos: ${signo(con - sin, 1)}. ${u < 4.5 ? "Una persona exigente baja los cuatro casos por igual, y el tramo mide lo mismo." : "Si se mueve el nivel de la persona, el tramo se corre y no cambia de largo."}`;
  };
  c.dibuja(pinta);
};

/** Dos años y dos preguntas: el salto se parte en cambio real y redacción. */
export const cambioPregunta: Figura = (c) => {
  let a = 52, v = 49, n = 61;
  const s = svg(c.raiz, "Resultado del año pasado y de este, con la pregunta vieja y con la nueva"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const f = (q: number) => `${fijo(q, 0)} %`;
  const m1 = mando(g, { rotulo: "Vieja, año pasado", min: 20, max: 80, paso: 1, valor: a, formato: f, alMover: (q) => { a = q; pinta(); } });
  const m2 = mando(g, { rotulo: "Vieja, este año", min: 20, max: 80, paso: 1, valor: v, formato: f, alMover: (q) => { v = q; pinta(); } });
  const m3 = mando(g, { rotulo: "Nueva, este año", min: 20, max: 80, paso: 1, valor: n, formato: f, alMover: (q) => { n = q; pinta(); } });
  casos([m1, m2, m3], [["El ejemplo", [52, 49, 61]], ["La nueva esconde una subida", [40, 44, 35]], ["Dos preguntas iguales", [50, 57, 57]]]);
  const pinta = () => {
    const W = s.ancho(), A = 230, x1 = 60, x2 = Math.min(W - 110, 330), Y = (q: number) => A - ((q - 15) / 70) * (A - 14), junto = Math.abs(v - n) < 6;
    const d = [20, 40, 60, 80].map((q) => txt(30, Y(q) + 5, q, { a: "end", t: 14 }) + lin([36, Y(q)], [x2, Y(q)], C.claro, 1)).join("") + lin([x1, Y(a)], [x2, Y(n)], C.tinta, 2, CORTADA) + lin([x1, Y(a)], [x2, Y(v)], C.muestra, 4.5) + lin([x2, Y(v)], [x2, Y(n)], C.estimacion, 6) + circ(x1, Y(a), 9, C.muestra, BORDE) + circ(x2, Y(v), 9, C.muestra, BORDE) + circ(x2, Y(n), 9, C.estimacion, BORDE)
      + txt(x2 + 18, Y(v) + (junto ? (v <= n ? 16 : -6) : 5), `Vieja ${v}`, { w: 600 }) + txt(x2 + 18, Y(n) + (junto ? (v <= n ? -6 : 16) : 5), `Nueva ${n}`, { w: 600 }) + txt(x1, A + 22, "año pasado", { a: "middle", t: 14 }) + txt(x2, A + 22, "este año", { a: "middle", t: 14 });
    pon(s, W, A + 34, d, { ry: "satisfechos, %", izq: 36 });
    cuenta(c.raiz, `= (${dato(m2, v)} − ${dato(m1, a)}) + (${dato(m3, n)} − ${dato(m2, v)}) = <b>${n - a}</b>`);
    nota.textContent = `Salto que se ve: ${signo(n - a)}. Cambio real, en negro: ${signo(v - a)}. Por la redacción, en azul: ${signo(n - v)}.`;
  };
  c.dibuja(pinta);
};

const MEDIDAS: [string, number, number][] = [["Horario del mercado", 62, 1.25], ["Calles de un sentido", 55, 0.75], ["Feria los domingos", 70, 1.5], ["Cobro de estacionamiento", 48, 0.5]];

/** Cuatro medidas con el nombre y sin él. */
export const respaldoSorteado: Figura = (c) => {
  let e = -4, f = 0;
  const s = svg(c.raiz, "Acuerdo con cuatro medidas, con el nombre del alcalde y sin él"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Simpatía por el alcalde", min: -16, max: 16, paso: 1, valor: e, formato: (v) => signo(v), alMover: (v) => { e = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Gente con opinión ya firme", min: 0, max: 1, paso: 0.05, valor: f, formato: (v) => pct(v), alMover: (v) => { f = v; pinta(); } });
  casos([m1, m2], [["El ejemplo", [-4, 0]], ["Alcalde querido", [10, 0]], ["Opiniones firmes", [-12, 0.9]]]);
  const pinta = () => {
    const W = s.ancho(), X = (q: number) => 10 + ((W - 20) * q) / 100, con = MEDIDAS.map(([, b, k]) => b + e * k * (1 - f)), r = con.reduce((p, q) => p + q, 0) / 4;
    const d = MEDIDAS.map(([t, b], i) => { const y = 22 + i * 54; return txt(0, y - 6, t, { w: 600 }) + txt(W, y - 6, signo(con[i] - b, 1), { a: "end", w: 600 }) + lin([10, y + 14], [W - 10, y + 14], C.claro, 2) + lin([X(b), y + 14], [X(con[i]), y + 14], C.estimacion, 6) + circ(X(b), y + 14, 8, C.poblacion, filete) + circ(X(con[i]), y + 14, 8, C.estimacion, BORDE); }).join("");
    pon(s, W, 274, d + txt(10, 236, "0", { t: 14 }) + txt(W - 10, 236, "100", { a: "end", t: 14 }) + circ(18, 260, 8, C.poblacion, filete) + txt(34, 265, "sin nombre", { t: 14 }) + circ(138, 260, 8, C.estimacion, BORDE) + txt(154, 265, "con el alcalde", { t: 14 }), {});
    cuenta(c.raiz, `= ${fijo(r, 2)} − 58.75 = <b>${fijo(r - 58.75, 2)}</b>`);
    nota.textContent = `En promedio, el nombre mueve ${signo(r - 58.75, 1)} puntos. ${f > 0.7 && e !== 0 ? "Hay simpatía o rechazo, pero casi nadie cambia de opinión y el experimento no lo ve." : e < 0 ? "Los puntos azules quedan a la izquierda: su nombre resta." : e > 0 ? "Los puntos azules quedan a la derecha: su nombre suma." : "No mueve nada."}`;
  };
  c.dibuja(pinta);
};

/** Dos grupos iguales que el filtro vuelve distintos. */
export const atencionAntes: Figura = (c) => {
  let a = 200, b = 0, t = 0;
  const s = svg(c.raiz, "Personas cuidadosas y apuradas que pasan el filtro con cada texto"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Apuradas que pasan, texto fácil", min: 0, max: 400, paso: 50, valor: a, alMover: (v) => { a = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Apuradas que pasan, texto difícil", min: 0, max: 400, paso: 50, valor: b, alMover: (v) => { b = v; pinta(); } });
  const m3 = mando(g, { rotulo: "Efecto real del texto difícil", min: -10, max: 10, paso: 1, valor: t, formato: (v) => `${signo(v)} puntos`, alMover: (v) => { t = v; pinta(); } });
  casos([m1, m2, m3], [["El ejemplo", [200, 0, 0]], ["Sin filtro", [400, 400, 0]], ["El filtro tapa el efecto", [300, 0, 9]]]);
  const pinta = () => {
    const m = (k: number) => (600 * 40 + k * 70) / (600 + k), y0 = m(a), y1 = m(b) + t, W = s.ancho(), fila = (y: number, r: string, k: number) => rotulo(W, y, r, `quedan ${600 + k}`) + rec(1, y, W * 0.6 - 1, 34, C.muestra) + rec(W * 0.6, y, (W * 0.4 * k) / 400, 34, C.estimacion) + rec(1, y, W - 2, 34, "none", filete);
    pon(s, W, 250, circ(8, 9, 7, C.muestra, TINTA) + txt(21, 14, "cuidadosas", { t: 14 }) + circ(118, 9, 7, C.estimacion, TINTA) + txt(131, 14, "apuradas", { t: 14 }) + circ(216, 9, 7, C.poblacion, TINTA) + txt(229, 14, "fuera", { t: 14 }) + fila(54, "Texto fácil", a) + fila(118, "Texto difícil", b) + barra(W, 180, y0 / 100, "A favor, texto fácil", `${fijo(y0, 1)} %`, C.claro) + barra(W, 228, y1 / 100, "A favor, texto difícil", `${fijo(y1, 1)} %`, C.claro), {});
    const q = (k: number, mm: typeof m1) => `(600 × 40 + ${dato(mm, k)} × 70) / (600 + ${dato(mm, k)})`;
    cuenta(c.raiz, `= ${q(b, m2)} + ${t < 0 ? `(${dato(m3, `−${-t}`)})` : dato(m3, t)} − ${q(a, m1)} = <b>${fijo(y1 - y0, 1)}</b>`);
    nota.textContent = `Entre quienes pasan, la diferencia es ${signo(y1 - y0, 1)}. El efecto real es ${signo(t)}. ${a === b ? "Quedó la misma mezcla en los dos grupos, y coinciden." : "La resta de más viene de la mezcla distinta de gente."}`;
  };
  c.dibuja(pinta);
};

/** Qué parte de la muestra hace falta al medir dos veces, según la correlación. */
export const medirDosVeces: Figura = (c) => {
  let r = 0.8, a = 0.2;
  const s = svg(c.raiz, "Entrevistas necesarias midiendo dos veces, según la correlación"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Correlación entre las respuestas", letra: "ρ", min: 0, max: 0.95, paso: 0.05, valor: r, formato: (v) => fijo(v, 2), alMover: (v) => { r = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Parte del efecto que se pierde", letra: "a", min: 0, max: 0.4, paso: 0.05, valor: a, formato: (v) => pct(v), alMover: (v) => { a = v; pinta(); } });
  casos([m1, m2], [["El ejemplo", [0.8, 0.2]], ["Efecto entero", [0.8, 0]], ["Respuestas poco parecidas", [0.4, 0.2]]]);
  const pinta = () => {
    const k = (q: number) => (1 - q * q) / ((1 - a) * (1 - a)), v = k(r), W = s.ancho(), A = 210, iz = 44, X = (q: number) => iz + q * (W - iz - 6), Y = (q: number) => A - (q / 3) * (A - 10), N = Math.ceil(1000 * v - 1e-6);
    const d = [0, 1000, 2000].map((q) => txt(iz - 6, Y(q / 1000) + 5, num(q), { a: "end", t: 14 })).join("") + rec(iz, Y(1), W - iz, A - Y(1), C.poblacion) + quebrada(Array.from({ length: 51 }, (_, i) => [X(i / 50), Y(k(i / 50))] as P2), C.estimacion, 4) + lin([iz, Y(1)], [W, Y(1)], C.muestra, 3) + txt(W - 4, Y(1) - 10, "una sola vez", { a: "end", t: 14 }) + circ(X(r), Y(v), 9, C.estimacion, BORDE) + lin([iz, A], [W, A], C.tinta, 1.5) + [0, 0.5, 1].map((q) => txt(X(q), A + 20, fijo(q, 1), { a: q === 1 ? "end" : "middle", t: 14 })).join("") + txt((iz + W) / 2, A + 42, "correlación", { a: "middle", t: 14 });
    pon(s, W, A + 52, d, { ry: "entrevistas", izq: iz });
    const f = dato(m1, fijo(r, 2)), h = dato(m2, fijo(a, 2));
    cuenta(c.raiz, `= (1 − ${f} × ${f}) / ((1 − ${h}) × (1 − ${h})) = <b>${fijo(v, 2)}</b>`);
    nota.textContent = `Lo que pide 1000 entrevistas con una medición pide ${num(N)} con dos. ${v < 0.995 ? "Conviene medir dos veces." : v > 1.005 ? "Conviene preguntar una sola vez." : "Empatan."}`;
  };
  c.dibuja(pinta);
};

/** Dos mezclas de gente: el ancho es la parte de cada grupo y el alto, su efecto. */
export const pesosExperimento: Figura = (c) => {
  let m = 0.7, j = 12, y = 4;
  const s = svg(c.raiz, "Efecto por edad en la muestra y en la población"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Menores de 40 en la muestra", min: 0.1, max: 0.9, paso: 0.05, valor: m, formato: (v) => pct(v), alMover: (v) => { m = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Efecto en menores de 40", letra: "τ_1", min: 0, max: 15, paso: 1, valor: j, alMover: (v) => { j = v; pinta(); } });
  const m3 = mando(g, { rotulo: "Efecto en los demás", letra: "τ_2", min: 0, max: 15, paso: 1, valor: y, alMover: (v) => { y = v; pinta(); } });
  casos([m1, m2, m3], [["El ejemplo", [0.7, 12, 4]], ["Mismo efecto en todos", [0.7, 8, 8]], ["Muestra bien repartida", [0.4, 12, 4]]]);
  const pinta = () => {
    const W = s.ancho(), H = 96, ef = (q: number) => q * j + (1 - q) * y, uno = ef(m), dos = ef(0.4), ee = Math.sqrt((0.4 * 0.4) / m + (0.6 * 0.6) / (1 - m));
    const caja = (y0: number, t: string, q: number, e: number) => txt(0, y0, t, { w: 600 }) + txt(W, y0, fijo(e, 1), { a: "end", w: 600 }) + rec(0, y0 + 12 + H * (1 - j / 15), W * q, (H * j) / 15, C.muestra) + rec(W * q, y0 + 12 + H * (1 - y / 15), W * (1 - q), (H * y) / 15, C.claro) + lin([0, y0 + 12 + H], [W, y0 + 12 + H], C.tinta, 1.5) + lin([0, y0 + 12 + H * (1 - e / 15)], [W, y0 + 12 + H * (1 - e / 15)], C.estimacion, 3.5, CORTADA);
    pon(s, W, 290, circ(8, 9, 7, C.muestra, TINTA) + txt(21, 14, "menores de 40", { t: 14 }) + circ(138, 9, 7, C.claro, TINTA) + txt(151, 14, "los demás", { t: 14 }) + caja(46, "Efecto en la muestra", m, uno) + caja(178, "Efecto en la población", 0.4, dos), {});
    cuenta(c.raiz, `= 0.40 × ${dato(m2, j)} + 0.60 × ${dato(m3, y)} = <b>${fijo(dos, 1)}</b>`);
    nota.textContent = `El ancho es la parte de cada grupo, y la línea azul, el efecto promedio. ${Math.abs(uno - dos) < 0.05 ? "Los dos coinciden." : `Sin pesos se diría ${fijo(uno, 1)}, y en la población es ${fijo(dos, 1)}.`} ${ee < 1.005 ? "Aquí los pesos no agregan error." : `Los pesos suben el error ${fijo(100 * (ee - 1), 0)} %.`}`;
  };
  c.dibuja(pinta);
};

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

/** Ganancia a cada precio, con elasticidad constante. */
export const elasticidadPrecio: Figura = (c) => {
  let e = 2.5, k = 12, p = 25;
  const s = svg(c.raiz, "Ganancia según el precio"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Elasticidad", letra: "ε", min: 1.5, max: 6, paso: 0.1, valor: e, formato: (v) => fijo(v, 1), alMover: (v) => { e = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Costo de cada unidad", letra: "k", min: 4, max: 20, paso: 1, valor: k, alMover: (v) => { k = v; pinta(); } });
  const m3 = mando(g, { rotulo: "Precio que se cobra", min: 10, max: 60, paso: 1, valor: p, alMover: (v) => { p = v; pinta(); } });
  casos([m1, m2, m3], [["El ejemplo", [2.5, 12, 25]], ["Reaccionan poco", [1.6, 12, 25]], ["Reaccionan mucho", [5, 12, 25]]]);
  const G = (x: number) => (x - k) * 400 * (x / 25) ** -e;
  const pinta = () => {
    const W = s.ancho(), H = 170, y0 = 26, op = (k * e) / (e - 1), max = Math.max(G(op), G(60)), a = Math.max(k, 5), X = (v: number) => ((v - a) / (60 - a)) * W, Y = (v: number) => y0 + H - (Math.max(0, v) / max) * (H - 16);
    const cur = Array.from({ length: 111 }, (_, i) => a + (i / 110) * (60 - a)).map((v, i) => `${i ? "L" : "M"}${X(v).toFixed(1)} ${Y(G(v)).toFixed(1)}`).join("");
    const pq = Math.max(p, a);
    pon(s, W, y0 + H + 68, txt(0, 14, "Ganancia", { w: 600 }) + rec(0, y0, W, H, C.poblacion, filete) + (op <= 60 ? lin([X(op), y0], [X(op), y0 + H], C.estimacion, 2) : "") + `<path d="${cur}" fill="none" stroke="${C.tinta}" stroke-width="4"/>` + circ(X(pq), Y(G(pq)), 7, C.muestra) + txt(0, y0 + H + 18, `${a} soles`, { t: 13 }) + txt(W, y0 + H + 18, "60", { a: "end", t: 13 }) + leyenda(0, y0 + H + 40, C.estimacion, `el que deja más, ${fijo(op, 1)} soles`) + leyenda(0, y0 + H + 64, C.muestra, `el que se cobra, ${p} soles`));
    cuenta(c.raiz, `= ${dato(m2, k)} × ${dato(m1, fijo(e, 1))} / (${fijo(e, 1)} − 1) = <b>${fijo(op, 1)}</b>`);
    nota.textContent = p <= k ? "A ese precio no queda nada por unidad." : Math.abs(p - op) < 1 ? "Se cobra casi el precio que deja más." : `Se gana el ${fijo((100 * G(p)) / G(op), 0)} % de lo que se podría.${p > op ? " Conviene bajar." : " Conviene subir."}`;
  };
  c.dibuja(pinta);
};

/** Cuatro tipos de respuesta y los dos porcentajes que salen. */
export const kano: Figura = (c) => {
  let A = 70, P = 50, O = 20, I = 50;
  const s = svg(c.raiz, "Tipos de respuesta y a cuántos les gusta o les molesta"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Atractivas", letra: "A", min: 0, max: 150, paso: 5, valor: A, alMover: (v) => { A = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Proporcionales", letra: "P", min: 0, max: 150, paso: 5, valor: P, alMover: (v) => { P = v; pinta(); } });
  const m3 = mando(g, { rotulo: "Obligatorias", letra: "O", min: 0, max: 150, paso: 5, valor: O, alMover: (v) => { O = v; pinta(); } });
  const m4 = mando(g, { rotulo: "Indiferentes", letra: "I", min: 5, max: 150, paso: 5, valor: I, alMover: (v) => { I = v; pinta(); } });
  casos([m1, m2, m3, m4], [["Desayuno", [70, 50, 20, 50]], ["Agua caliente", [5, 35, 145, 15]], ["Color del llavero", [15, 5, 5, 150]]]);
  const pinta = () => {
    const W = s.ancho(), N = A + P + O + I, a = (A + P) / N, m = (P + O) / N, X = (v: number) => (v / N) * W;
    pon(s, W, 246, txt(0, 14, "Respuestas válidas", { w: 600 }) + txt(W, 14, N, { a: "end", w: 600 }) + rec(0, 24, W, 40, C.poblacion, filete) + rec(0, 24, X(A), 40, C.claro) + rec(X(A), 24, X(P), 40, C.estimacion) + rec(X(A + P), 24, X(O), 40, C.muestra) + leyenda(0, 84, C.claro, "atractiva") + leyenda(W / 2, 84, C.estimacion, "proporcional") + leyenda(0, 106, C.muestra, "obligatoria") + leyenda(W / 2, 106, C.poblacion, "indiferente") + barra(W, 142, a, 1, "Les gustaría tenerla", pct(a), C.claro) + barra(W, 196, m, 1, "Les molestaría que no esté", pct(m), C.muestra));
    cuenta(c.raiz, `= (${dato(m1, A)} + ${dato(m2, P)}) / (${A} + ${P} + ${dato(m3, O)} + ${dato(m4, I)}) = <b>${fijo(a, 2)}</b>`);
    nota.textContent = m > 0.6 && a < 0.5 ? "Nadie la celebra y casi todos la extrañarían. Se asegura primero." : a > 0.5 && a > m ? "Suma más de lo que resta si falta. Se puede anunciar." : a < 0.3 && m < 0.3 ? "A la mayoría le da igual." : "Gusta tenerla y molesta que falte.";
  };
  c.dibuja(pinta);
};

/** Reparto del gasto según el lugar. */
export const gastoCliente: Figura = (c) => {
  let r = 2, M = 3;
  const s = svg(c.raiz, "Parte del gasto de cada marca según su lugar"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Tu lugar", letra: "r", min: 1, max: 6, paso: 1, valor: r, alMover: (v) => { r = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Marcas que usa", letra: "M", min: 1, max: 6, paso: 1, valor: M, alMover: (v) => { M = v; pinta(); } });
  casos([m1, m2], [["Hugo", [2, 3]], ["Rosa", [1, 2]], ["Luz", [4, 4]]]);
  const f = (x: number, k: number) => (1 - x / (k + 1)) * (2 / k);
  const pinta = () => {
    const W = s.ancho(), j = Math.min(r, M), h = 32, v = f(j, M);
    pon(s, W, 24 + 6 * h + 6, txt(0, 14, "De cada 100 soles", { w: 600 }) + Array.from({ length: M }, (_, i) => txt(0, 44 + i * h, `${i + 1}.ª`, { w: i + 1 === j ? 700 : 500 }) + rec(32, 28 + i * h, (W - 80) * f(i + 1, M), 22, i + 1 === j ? C.estimacion : C.poblacion, filete) + txt(38 + (W - 80) * f(i + 1, M), 44 + i * h, fijo(100 * f(i + 1, M), 0), { w: 600 })).join(""));
    cuenta(c.raiz, `= (1 − ${dato(m1, j)} / (${dato(m2, M)} + 1)) × 2 / ${M} = <b>${fijo(v, 2)}</b>`);
    nota.textContent = r > M ? `Usa ${M}, así que el último lugar es el ${M}.º.` : M === 1 ? "Solo te compra a ti." : j === 1 ? "Ya eres su primera marca. Más nota no te da más gasto." : `Subir un lugar vale ${fijo(100 * (f(j - 1, M) - v), 0)} soles de cada 100.`;
  };
  c.dibuja(pinta);
};

/** Cinco tiendas: en cuáles está la marca y cuánto venden. */
export const presenciaTiendas: Figura = (c) => {
  const v = [500, 200, 150, 100, 50];
  let desde = 3, dentro = 0.2;
  const s = svg(c.raiz, "Ventas de cinco tiendas y dónde está la marca"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Tiendas que la tienen", min: 1, max: 5, paso: 1, valor: desde, alMover: (x) => { desde = x; pinta(); } });
  let grandes = false;
  const m2 = mando(g, { rotulo: "Empieza por las grandes", min: 0, max: 1, paso: 1, valor: 0, formato: (x) => (x ? "sí" : "no"), alMover: (x) => { grandes = x > 0; pinta(); } });
  const m3 = mando(g, { rotulo: "Cuota donde está", min: 0.05, max: 0.6, paso: 0.05, valor: dentro, formato: (x) => pct(x), alMover: (x) => { dentro = x; pinta(); } });
  casos([m1, m2, m3], [["Las tres chicas", [3, 0, 0.2]], ["Las dos grandes", [2, 1, 0.2]], ["Todas", [5, 0, 0.2]]]);
  const pinta = () => {
    const W = s.ancho(), H = 120, b = 150, si = v.map((_, i) => (grandes ? i < desde : i >= 5 - desde)), con = v.filter((_, i) => si[i]), P = con.reduce((a, x) => a + x, 0) / 1000, q = W / 5;
    pon(s, W, 322, txt(0, 14, "Ventas del rubro, en miles de soles", { w: 600 }) + v.map((x, i) => rec(i * q + 4, b - (x / 500) * (H - 10), q - 8, (x / 500) * (H - 10), si[i] ? C.muestra : C.poblacion, TINTA) + txt(i * q + q / 2, b + 18, x, { a: "middle", w: 600 })).join("") + leyenda(0, b + 40, C.muestra, "tiene la marca") + leyenda(W / 2, b + 40, C.poblacion, "no la tiene") + barra(W, 220, desde / 5, 1, "Presencia numérica", pct(desde / 5), C.claro) + barra(W, 272, P, 1, "Presencia ponderada", pct(P), C.estimacion));
    cuenta(c.raiz, `= (${con.join(" + ")}) / 1000 = <b>${fijo(P, 2)}</b>`);
    nota.textContent = `Si donde está vende el ${pct(dentro)}, su cuota de todo el mercado es ${pct(P * dentro, 0)}.`;
  };
  c.dibuja(pinta);
};

/** Lo compartido con cada marca frente a lo que toca por tamaño. */
export const clientesCompartidos: Figura = (c) => {
  let D = 1.38, x = 30;
  const s = svg(c.raiz, "Clientes de C que compran otras marcas"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Número del rubro", letra: "D", min: 1, max: 2.5, paso: 0.02, valor: D, formato: (v) => fijo(v, 2), alMover: (v) => { D = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Clientes de C que compran D, en %", min: 0, max: 60, paso: 1, valor: x, alMover: (v) => { x = v; pinta(); } });
  casos([m1, m2], [["El ejemplo", [1.38, 30]], ["Lo esperado", [1.38, 14]], ["No se cruzan", [1.38, 3]]]);
  const pinta = () => {
    const W = s.ancho(), L = [["A", 40, 48], ["B", 30, 36], ["D", 10, x]] as [string, number, number][], X = (v: number) => 26 + (Math.min(v, 80) / 80) * (W - 70), h = 58, E = D * 10;
    pon(s, W, 24 + 3 * h + 26, txt(0, 14, "De los clientes de C, compran también", { w: 600 }) + L.map(([n, b, o], i) => { const y = 30 + i * h; return txt(0, y + 24, n, { w: 700 }) + rec(26, y, X(D * b) - 26, 18, C.poblacion, filete) + txt(X(D * b) + 6, y + 14, fijo(D * b, 0), { t: 14 }) + rec(26, y + 20, X(o) - 26, 18, n === "D" ? C.estimacion : C.muestra) + txt(X(o) + 6, y + 34, o, { t: 14, w: 600 }); }).join("") + leyenda(0, 24 + 3 * h + 18, C.poblacion, "lo esperado") + leyenda(W / 2, 24 + 3 * h + 18, C.estimacion, "lo que se ve"));
    cuenta(c.raiz, `= ${dato(m1, fijo(D, 2))} × 10 = <b>${fijo(E, 1)}</b>`);
    nota.textContent = x > 1.5 * E ? `C y D comparten ${fijo(x / E, 1)} veces lo esperado. Son rivales cercanas.` : x < 0.6 * E ? "C y D casi no se cruzan. Sirven a gente distinta." : "C y D comparten más o menos lo que les toca por tamaño.";
  };
  c.dibuja(pinta);
};

/** Cien personas y cuántas veces vieron el aviso. */
export const presionPublicitaria: Figura = (c) => {
  let A = 60, F = 3;
  const s = svg(c.raiz, "Cien personas: quiénes vieron la campaña y cuántas veces"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Alcance, en %", letra: "A", min: 5, max: 95, paso: 5, valor: A, alMover: (v) => { A = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Frecuencia", letra: "F", min: 1, max: 15, paso: 1, valor: F, alMover: (v) => { F = v; pinta(); } });
  casos([m1, m2], [["El ejemplo", [60, 3]], ["Muchos, 4 veces", [75, 4]], ["Pocos, 15 veces", [20, 15]]]);
  const pinta = () => {
    const W = s.ancho(), q = W / 20, a = Math.min(q, 26);
    pon(s, W, 5 * a + 118, txt(0, 14, "Cada círculo es una persona de cada cien", { w: 600 }) + Array.from({ length: 100 }, (_, i) => circ((i % 20) * q + q / 2, 28 + Math.floor(i / 20) * a + a / 2, Math.min(q, a) / 2 - 2, i < A ? C.muestra : C.poblacion, TINTA)).join("") + leyenda(0, 5 * a + 50, C.muestra, `la vieron, ${A}`) + leyenda(W / 2, 5 * a + 50, C.poblacion, `no la vieron, ${100 - A}`) + barra(W, 5 * a + 82, A * F, 1425, "Puntos de rating", String(A * F), C.estimacion));
    cuenta(c.raiz, `= ${dato(m1, A)} × ${dato(m2, F)} = <b>${A * F}</b>`);
    nota.textContent = `${A * F} contactos por cada 100 personas. A ${100 - A} de ellas no les llegó ninguno.`;
  };
  c.dibuja(pinta);
};

/** Lo esperado y lo recibido en cuatro aspectos. */
export const brechaServicio: Figura = (c) => {
  let p1 = 5.4, e1 = 6.6;
  const s = svg(c.raiz, "Lo esperado y lo recibido por aspecto"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Cumplir: recibido", min: 1, max: 7, paso: 0.1, valor: p1, formato: (v) => fijo(v, 1), alMover: (v) => { p1 = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Cumplir: esperado", min: 1, max: 7, paso: 0.1, valor: e1, formato: (v) => fijo(v, 1), alMover: (v) => { e1 = v; pinta(); } });
  casos([m1, m2], [["El ejemplo", [5.4, 6.6]], ["Mejoró", [6.4, 6.6]], ["No esperaban nada", [5.4, 4]]]);
  const pinta = () => {
    const W = s.ancho(), L = [["Cumplir lo prometido", 0.4, e1, p1], ["Rapidez", 0.25, 6.2, 5.6], ["Trato", 0.2, 5.8, 5.9], ["Local", 0.15, 4.5, 5.3]] as [string, number, number, number][], X = (v: number) => 8 + ((v - 1) / 6) * (W - 16), h = 48, B = L.reduce((a, [, w, e, p]) => a + w * (p - e), 0), peor = L.reduce((a, b) => (b[1] * (b[3] - b[2]) < a[1] * (a[3] - a[2]) ? b : a));
    pon(s, W, 4 * h + 58, L.map(([n, , e, p], i) => { const y = 14 + i * h; return txt(0, y, n, { w: 600 }) + txt(W, y, fijo(p - e, 1), { a: "end", w: 600 }) + lin([8, y + 18], [W - 8, y + 18], C.poblacion, 2) + lin([X(e), y + 18], [X(p), y + 18], C.tinta, 4) + circ(X(e), y + 18, 7, C.poblacion, TINTA) + circ(X(p), y + 18, 7, C.estimacion); }).join("") + txt(0, 4 * h + 14, "1", { t: 13 }) + txt(W, 4 * h + 14, "7", { a: "end", t: 13 }) + leyenda(0, 4 * h + 38, C.poblacion, "esperado") + leyenda(W / 2, 4 * h + 38, C.estimacion, "recibido"));
    cuenta(c.raiz, `= 0.40 × (${fijo(p1, 1)} − ${fijo(e1, 1)}) + 0.25 × (5.6 − 6.2) + 0.20 × (5.9 − 5.8) + 0.15 × (5.3 − 4.5) = <b>${fijo(B, 2)}</b>`);
    nota.textContent = `Lo que más resta es ${peor[0].toLowerCase()}. En total, ${fijo(Math.abs(B), 2)} puntos por ${B < 0 ? "debajo" : "encima"} de lo esperado.`;
  };
  c.dibuja(pinta);
};

/** Dos ideas y lo que cambia la nota según el lugar. */
export const pruebaConceptos: Figura = (c) => {
  let K = 4, n1 = 200, v = 2, efecto = 0.8;
  const s = svg(c.raiz, "Personas necesarias y efecto del orden"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Ideas", letra: "K", min: 2, max: 8, paso: 1, valor: K, alMover: (x) => { K = x; pinta(); } });
  const m2 = mando(g, { rotulo: "Personas por idea", letra: "n_1", min: 50, max: 400, paso: 50, valor: n1, alMover: (x) => { n1 = x; pinta(); } });
  const m3 = mando(g, { rotulo: "Ideas que ve cada uno", letra: "v", min: 1, max: 4, paso: 1, valor: v, alMover: (x) => { v = x; pinta(); } });
  const m4 = mando(g, { rotulo: "Ventaja de ir primero", min: 0, max: 2, paso: 0.1, valor: efecto, formato: (x) => fijo(x, 1), alMover: (x) => { efecto = x; pinta(); } });
  casos([m1, m2, m3, m4], [["Dos por persona", [4, 200, 2, 0.8]], ["Una por persona", [4, 200, 1, 0.8]], ["Sin efecto", [4, 200, 2, 0]]]);
  const pinta = () => {
    const W = s.ancho(), w = Math.min(v, K), n = (K * n1) / w, verde = 6.6, azul = 6.5, X = (x: number) => (x / 10) * W, z = efecto / 2;
    const fila = (y: number, t: string, a: number, b: number) => txt(0, y, t, { w: 600 }) + rec(0, y + 8, W, 15, C.poblacion, filete) + rec(0, y + 8, X(a), 15, C.muestra) + txt(W - 4, y + 20, fijo(a, 1), { a: "end", t: 13, w: 600 }) + rec(0, y + 26, W, 15, C.poblacion, filete) + rec(0, y + 26, X(b), 15, C.claro) + txt(W - 4, y + 38, fijo(b, 1), { a: "end", t: 13, w: 600 });
    pon(s, W, 246, barra(W, 14, n, 3200, "Personas que hacen falta", num(Math.ceil(n)), C.estimacion) + fila(82, "Orden sorteado", verde, azul) + fila(144, "Verde siempre segundo", verde - z, azul + z) + leyenda(0, 208, C.muestra, "envase verde") + leyenda(W / 2, 208, C.claro, "envase azul") + txt(0, 236, "Notas de 0 a 10, con dos envases por persona.", { t: 13 }));
    cuenta(c.raiz, `= ${dato(m1, K)} × ${dato(m2, n1)} / ${dato(m3, w)} = <b>${fijo(n, n % 1 ? 1 : 0)}</b>`);
    nota.textContent = efecto > 0.1 ? "Sin sortear el orden, gana el envase que se muestra primero." : "Si el orden no pesara, daría igual cuál se muestra primero.";
  };
  c.dibuja(pinta);
};

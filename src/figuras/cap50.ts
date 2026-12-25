import { azar, fijo, num } from "../comun/numeros";
import { boton, C, casos, circ, cuenta, dato, dice, elige, el, fila, filete, lin, mando, pol, real, rec, svg, txt, type Figura } from "./kit";
import { conNotas } from "./notas";

const CORTADA = 'stroke-dasharray="7 6"';
const pct = (v: number, d = 0) => `${fijo(100 * v, d)} %`;
type Lienzo = ReturnType<typeof svg>;
const pon = (s: Lienzo, W: number, H: number, d: string, o: Parameters<typeof conNotas>[3]) => { const N = conNotas(W, H, d, o); s.pon(N.W, N.H, N.s); };
/** Barra de 0 a 1 con su rótulo y su cifra arriba. */
const barra = (W: number, y: number, v: number, t: string, z: string, color: string) => txt(0, y - 8, t, { w: 600 }) + txt(W, y - 8, z, { a: "end", w: 600 }) + rec(0, y, W, 22, C.poblacion, filete) + rec(0, y, W * v, 22, color);

/** El consumo de un mes, por partes, frente a lo que salió del bolsillo. */
export const consumoHogar: Figura = (c) => {
  let g0 = 1100, v = 1200, dl = 0.15, R = 500;
  const AUTO = 150, s = svg(c.raiz, "Lo que un hogar pagó en el mes y lo que consumió"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const soles = (x: number) => `S/ ${num(Math.round(x))}`;
  const m1 = mando(g, { rotulo: "Gasto corriente pagado, al mes", min: 400, max: 2500, paso: 50, valor: g0, formato: soles, alMover: (q) => { g0 = q; pinta(); } });
  const m2 = mando(g, { rotulo: "Valor de sus bienes que duran", letra: "v", min: 0, max: 20000, paso: 200, valor: v, formato: soles, alMover: (q) => { v = q; pinta(); } });
  const m3 = mando(g, { rotulo: "Desgaste en un año", letra: "δ", min: 0.05, max: 0.4, paso: 0.05, valor: dl, formato: (q) => pct(q), alMover: (q) => { dl = q; pinta(); } });
  const m4 = mando(g, { rotulo: "Alquiler que pagaría por su casa", letra: "R", min: 0, max: 1500, paso: 50, valor: R, formato: soles, alMover: (q) => { R = q; pinta(); } });
  casos([m1, m2, m3, m4], [["Caso del ejemplo", [1100, 1200, 0.15, 500]], ["Con una moto", [1100, 6000, 0.2, 500]], ["Sin casa propia, paga cuarto", [1500, 1200, 0.15, 0]]]);
  const pinta = () => {
    const u = (v * (0.05 + dl)) / 12, T = g0 + AUTO + u + R, W = s.ancho(), k = W / Math.max(T, 1);
    const P: [string, number, string, string][] = [["Pagado en el mes", g0, C.muestra, ""], ["Chacra y regalos", AUTO, C.poblacion, filete], ["Uso de lo que dura", u, C.claro, filete], ["Casa propia", R, C.estimacion, filete]];
    let x = 0; const total = P.map(([, q, f, e]) => { const r = rec(x * k, 86, q * k, 30, f, e); x += q; return r; }).join("");
    const lista = P.map(([t, q, f], i) => rec(0, 142 + i * 28, 16, 16, f, filete) + txt(26, 155 + i * 28, t) + txt(W, 155 + i * 28, soles(q), { a: "end", w: 600 })).join("");
    pon(s, W, 246, txt(0, 14, "Lo que pagó", { w: 600 }) + txt(W, 14, soles(g0), { a: "end", w: 600 }) + rec(0, 22, g0 * k, 30, C.muestra) + txt(0, 78, "Lo que consumió", { w: 600 }) + txt(W, 78, soles(T), { a: "end", w: 600 }) + total + lista, {});
    cuenta(c.raiz, `= ${dato(m1, g0)} + ${AUTO} + ${dato(m2, v)} × (0.05 + ${dato(m3, fijo(dl, 2))}) / 12 + ${dato(m4, R)} = <b>${fijo(T, 0)}</b>`);
    nota.textContent = `Son cuatro personas: ${fijo(T / 4, 0)} soles por cada una. Contando solo lo pagado serían ${fijo(g0 / 4, 0)}. ${v ? `Usar bienes que valen ${num(v)} soles suma ${fijo(u, 0)} al mes.` : "Sin bienes que duren, esa parte es cero."}`;
  };
  c.dibuja(pinta);
};

/** Treinta personas: su promedio habitual y lo que contaron en uno o más días. */
export const usoTiempo: Figura = (c) => {
  const N = 30;
  // Personas inventadas: parte de los días en que lo hacen y horas de esos días.
  const G = Array.from({ length: N }, (_, i) => ({ q: [0, 0.2, 0.4, 0.6, 0.8, 1][i % 6], h: 2 + (i % 5) + (i % 6 > 3 ? 1 : 0) })).map((p) => ({ ...p, mu: p.q * p.h })).sort((a, b) => a.mu - b.mu);
  const T = G.reduce((a, p) => a + p.mu, 0) / N;
  let k = 1, sem = 3;
  const s = svg(c.raiz, "Horas de trabajo en casa de treinta personas: su promedio habitual y lo que contaron"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Días que cuenta cada persona", min: 1, max: 28, paso: 1, valor: k, alMover: (v) => { k = v; pinta(); } });
  casos([m1], [["Un día", [1]], ["Una semana", [7]], ["Cuatro semanas", [28]]]);
  boton(fila(c.raiz), "Otros días", () => { sem++; pinta(); }, true);
  const pinta = () => {
    const r = azar(sem * 97), D = G.map((p) => Array.from({ length: k }, () => (r() < p.q ? p.h : 0))), M = D.map((d) => d.reduce((a, b) => a + b, 0) / k), hubo = D.flat().filter((x) => x > 0).length, suma = D.flat().reduce((a, b) => a + b, 0), t = suma / (N * k);
    const W = s.ancho(), iz = 34, u = (W - iz) / N, H = 190, Y = (v: number) => H - (v / 8) * H, X = (i: number) => iz + (i + 0.5) * u;
    const d = [0, 2, 4, 6, 8].map((v) => txt(iz - 8, Y(v) + 5, v, { a: "end", t: 14 })).join("") + G.map((p, i) => rec(X(i) - u / 2 + 1, Y(p.mu), u - 2, H - Y(p.mu), C.poblacion, `stroke="${C.tinta}" stroke-width="1.4"`)).join("") + real([iz, Y(T)], [W, Y(T)], 3) + lin([iz, Y(t)], [W, Y(t)], C.estimacion, 4, CORTADA) + M.map((v, i) => circ(X(i), Y(v), Math.min(5, u * 0.42), C.muestra, 'stroke="#fff" stroke-width="1.2"')).join("") + lin([iz, H], [W, H], C.tinta, 1.5) + txt((iz + W) / 2, H + 26, "30 personas, de menos a más horas", { a: "middle", t: 14 });
    pon(s, W, H + 30, d, { ry: "horas al día", izq: iz });
    cuenta(c.raiz, hubo ? `= (${hubo} / ${N * k}) × (${suma} / ${hubo}) = <b>${fijo(t, 2)}</b>` : "");
    const ceros = M.filter((v) => v === 0).length, nunca = G.filter((p) => p.mu === 0).length;
    nota.textContent = `Cada barra es el promedio habitual de una persona y cada punto, lo que contó. El promedio del grupo sale ${fijo(t, 1)} horas, en azul, y el real es ${fijo(T, 1)}, en rojo. Con cero quedaron ${ceros} personas. Las que nunca lo hacen son ${nunca}.`;
  };
  c.dibuja(pinta);
};

/** La gente por puntaje y la parte de cada barra que pasa el umbral. */
export const hambre: Figura = (c) => {
  const F0 = [0.5, 0.12, 0.08, 0.07, 0.06, 0.05, 0.05, 0.04, 0.03], P: Record<string, number[]> = { moderada: [0, 0, 0.02, 0.15, 0.55, 0.85, 0.97, 1, 1], grave: [0, 0, 0, 0, 0.01, 0.04, 0.2, 0.62, 0.93] };
  let t = 0, que = "moderada";
  const s = svg(c.raiz, "Parte de la gente con cada puntaje y cuánta pasa el umbral"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  elige(c.raiz, [["moderada", "Moderada o grave"], ["grave", "Solo grave"]], que, (v) => { que = v; pinta(); });
  const m1 = mando(g, { rotulo: "Necesidad en la zona", min: -5, max: 5, paso: 1, valor: t, formato: (v) => (v === 0 ? "la del ejemplo" : v < 0 ? "menor" : "mayor"), alMover: (v) => { t = v; pinta(); } });
  casos([m1], [["Zona del ejemplo", [0]], ["Zona con menos necesidad", [-4]], ["Zona en crisis", [4]]]);
  const pinta = () => {
    const w = F0.map((f, r) => f * Math.exp(t * 0.12 * r)), S = w.reduce((a, b) => a + b, 0), f = w.map((x) => x / S), p = P[que], prev = f.reduce((a, x, r) => a + x * p[r], 0), corte = que === "moderada" ? 4 : 7, regla = f.slice(corte).reduce((a, b) => a + b, 0), W = s.ancho(), iz = 34, u = (W - iz) / 9, H = 180, mx = 0.8, Y = (v: number) => H - (v / mx) * H, y2 = H + 84;
    const d = [0, 0.2, 0.4, 0.6, 0.8].map((v) => txt(iz - 8, Y(v) + 5, num(100 * v), { a: "end", t: 14 })).join("") + f.map((x, r) => rec(iz + r * u + 3, Y(x), u - 6, H - Y(x), C.poblacion, filete) + rec(iz + r * u + 3, Y(x * p[r]), u - 6, H - Y(x * p[r]), C.estimacion) + txt(iz + (r + 0.5) * u, H + 20, r, { a: "middle", t: 14 })).join("") + lin([iz, H], [W, H], C.tinta, 1.5) + txt((iz + W) / 2, H + 42, "preguntas contestadas con sí", { a: "middle", t: 14 }) + barra(W, y2, prev, "Prevalencia", pct(prev, 1), C.estimacion);
    pon(s, W, y2 + 24, d, { ry: "% de la gente", izq: iz });
    nota.textContent = `En azul, la parte de cada barra que pasa el umbral. Suman ${pct(prev, 1)}. Contar enteros a los de ${corte} o más daría ${pct(regla, 1)}. ${que === "grave" ? "Las probabilidades de este umbral también son inventadas." : ""}`;
  };
  c.dibuja(pinta);
};

/** Las mismas personas y tres maneras de contarlas. */
export const discapacidad: Figura = (c) => {
  const D: [string, number][] = [["Ninguna", 0.63], ["Alguna", 0.27], ["Mucha", 0.08], ["No puede", 0.02]];
  let k = 3, n = 1200;
  const s = svg(c.raiz, "Personas según su dificultad mayor, y el porcentaje que se cuenta"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  elige(c.raiz, [["2", "Desde alguna"], ["3", "Desde mucha"], ["4", "Solo no puede"]], "3", (v) => { k = Number(v); pinta(); });
  mando(g, { rotulo: "Personas entrevistadas", min: 200, max: 6000, paso: 100, valor: n, formato: (v) => num(v), alMover: (v) => { n = v; pinta(); } });
  const pinta = () => {
    const p = D.slice(k - 1).reduce((a, x) => a + x[1], 0), m = 1.96 * Math.sqrt((p * (1 - p)) / n), W = s.ancho(), u = W / 4, H = 160, Y = (v: number) => H - (v / 0.7) * H, y = H + 74, X = (v: number) => W * Math.max(0, v);
    const d = D.map(([t, v], i) => rec(i * u + 6, Y(v), u - 12, H - Y(v), i >= k - 1 ? C.muestra : C.poblacion, filete) + txt((i + 0.5) * u, Y(v) - 8, pct(v), { a: "middle", w: 600 }) + txt((i + 0.5) * u, H + 20, t, { a: "middle", t: 14 })).join("") + lin([0, H], [W, H], C.tinta, 1.5) + barra(W, y, p, "Personas que se cuentan", `${pct(p)}, ±${fijo(100 * m, 1)}`, C.estimacion) + rec(X(p - m), y + 6, X(p + m) - X(p - m), 10, C.claro, filete);
    pon(s, W, y + 24, d, {});
    cuenta(c.raiz, `= ${D.slice(k - 1).map((x) => fijo(100 * x[1], 0)).join(" + ")} = <b>${fijo(100 * p, 0)}</b>`);
    nota.textContent = `${k === 3 ? "Es el corte recomendado para comparar países." : k === 2 ? "Al incluir \"alguna dificultad\", el porcentaje casi se cuadruplica." : "Quedan fuera quienes tienen mucha dificultad."} En la muestra son ${num(Math.round(n * p))} personas para cualquier análisis de ese grupo.`;
  };
  c.dibuja(pinta);
};

/** Veinte hogares del mismo ancho y, debajo, con el ancho de sus miembros. */
export const aguaSaneamiento: Figura = (c) => {
  let h = 0.8, a = 3.5, b = 5;
  const s = svg(c.raiz, "Veinte hogares con y sin agua, y las personas que viven en ellos"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Hogares con agua", letra: "h", min: 0.05, max: 0.95, paso: 0.05, valor: h, formato: (v) => pct(v), alMover: (v) => { h = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Miembros en los que tienen", letra: "m_1", min: 1, max: 8, paso: 0.5, valor: a, formato: (v) => fijo(v, 1), alMover: (v) => { a = v; pinta(); } });
  const m3 = mando(g, { rotulo: "Miembros en los que no", letra: "m_0", min: 1, max: 8, paso: 0.5, valor: b, formato: (v) => fijo(v, 1), alMover: (v) => { b = v; pinta(); } });
  casos([m1, m2, m3], [["Caso del ejemplo", [0.8, 3.5, 5]], ["Mismo tamaño", [0.8, 4, 4]], ["Los sin agua, el doble", [0.6, 3, 6]]]);
  const pinta = () => {
    const W = s.ancho(), k = Math.round(20 * h), T = h * a + (1 - h) * b, P = (h * a) / T, u = W / 20, t1 = (W * a) / (20 * T), t0 = (W * b) / (20 * T);
    const cajas = (y: number, x: (i: number) => number, w: (i: number) => number) => Array.from({ length: 20 }, (_, i) => rec(x(i) + 1, y, w(i) - 2, 36, i < k ? C.muestra : C.poblacion, i < k ? "" : `stroke="${C.tinta}" stroke-width="1.6"`)).join("");
    const X2 = (i: number) => (i < k ? i * t1 : k * t1 + (i - k) * t0);
    const d = pol([[0, 58], [k * u, 58], [k * t1, 122], [0, 122]], C.claro) + txt(0, 14, "Hogares con agua", { w: 600 }) + txt(W, 14, pct(h), { a: "end", w: 600 }) + cajas(22, (i) => i * u, () => u) + cajas(122, X2, (i) => (i < k ? t1 : t0)) + lin([k * u, 58], [k * t1, 122], C.tinta, 2, CORTADA) + txt(0, 180, "Personas con agua", { w: 600 }) + txt(W, 180, pct(P, 1), { a: "end", w: 600 });
    pon(s, W, 186, d, {});
    cuenta(c.raiz, `= ${dato(m1, fijo(h, 2))} × ${dato(m2, fijo(a, 1))} / (${fijo(h, 2)} × ${fijo(a, 1)} + ${fijo(1 - h, 2)} × ${dato(m3, fijo(b, 1))}) = <b>${fijo(P, 3)}</b>`);
    nota.textContent = `Arriba, cada hogar mide lo mismo. Abajo, su ancho son sus miembros. ${Math.abs(P - h) < 0.0005 ? "Con hogares del mismo tamaño los dos porcentajes coinciden." : P < h ? `Como los que no tienen son más grandes, el porcentaje baja ${fijo(100 * (h - P), 1)} puntos.` : `Como los que tienen son más grandes, el porcentaje sube ${fijo(100 * (P - h), 1)} puntos.`}`;
  };
  c.dibuja(pinta);
};

/** Cien mujeres: a cuántas les ocurrió y cuántas lo cuentan. */
export const violenciaEncuesta: Figura = (c) => {
  let p = 0.3, q = 0.5;
  const s = svg(c.raiz, "De cada cien mujeres, a cuántas les ocurrió y cuántas lo cuentan"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Les ocurrió de verdad", letra: "π", min: 0.05, max: 0.6, paso: 0.01, valor: p, formato: (v) => pct(v), alMover: (v) => { p = v; pinta(); } });
  const m2 = mando(g, { rotulo: "De ellas, lo cuentan", letra: "s", min: 0.1, max: 1, paso: 0.05, valor: q, formato: (v) => pct(v), alMover: (v) => { q = v; pinta(); } });
  casos([m1, m2], [["Con gente cerca", [0.3, 0.5]], ["A solas", [0.3, 0.8]], ["Más violencia, menos confianza", [0.4, 0.4]]]);
  const pinta = () => {
    const W = s.ancho(), u = W / 20, k = Math.round(100 * p), v = Math.round(100 * p * q), a = Math.min(u, 26), y = 5 * a + 44;
    const d = Array.from({ length: 100 }, (_, i) => circ((Math.floor(i / 5) + 0.5) * u, ((i % 5) + 0.5) * a, a * 0.36, i < v ? C.muestra : C.poblacion, i < k ? `stroke="${C.real}" stroke-width="3"` : `stroke="${C.tinta}" stroke-width="1.2"`)).join("") + barra(W, y, p, "Ocurrió", pct(p), C.real) + barra(W, y + 54, p * q, "Lo que muestra la encuesta", pct(p * q, 1), C.estimacion);
    pon(s, W, y + 78, d, { arriba: [{ q: [(k / 10) * u, 2], t: "borde rojo: les ocurrió" }] });
    cuenta(c.raiz, `= ${dato(m1, fijo(p, 2))} × ${dato(m2, fijo(q, 2))} = <b>${fijo(p * q, 3)}</b>`);
    nota.textContent = `De cada 100 mujeres, a ${k} les ocurrió y lo cuentan ${v}, las de negro. ${q < 1 ? "La encuesta muestra menos de lo que ocurre. Si mejora la privacidad, su cifra sube sin que haya más violencia." : "Si todas lo contaran, la encuesta mostraría lo que ocurre."}`;
  };
  c.dibuja(pinta);
};

/** Las notas de dos distritos y el efecto de la pregunta anterior. */
export const bienestar: Figura = (c) => {
  const D: Record<string, number[]> = { a: [0, 0, 0, 0, 0, 10, 40, 40, 10, 0, 0], b: [0, 0, 10, 0, 20, 0, 0, 30, 20, 20, 0] };
  let que = "b", q = 0;
  const s = svg(c.raiz, "Cuánta gente puso cada nota a su vida, de 0 a 10"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  elige(c.raiz, [["a", "Distrito A"], ["b", "Distrito B"]], que, (v) => { que = v; pinta(); });
  const m1 = mando(g, { rotulo: "Gente que baja su nota 2 puntos por la pregunta anterior", min: 0, max: 0.6, paso: 0.05, valor: q, formato: (v) => pct(v), alMover: (v) => { q = v; pinta(); } });
  casos([m1], [["Pregunta al inicio", [0]], ["Después de hablar de política", [0.35]]]);
  const pinta = () => {
    const f0 = D[que], f = f0.map((x, k) => x * (1 - q) + (f0[k + 2] ?? 0) * q), M = f.reduce((a, x, k) => a + (x * k) / 100, 0), bajo = f.slice(0, 5).reduce((a, b) => a + b, 0), W = s.ancho(), iz = 34, u = (W - iz) / 11, H = 170, Y = (v: number) => H - (v / 45) * H, X = (k: number) => iz + (k + 0.5) * u;
    const d = [0, 10, 20, 30, 40].map((v) => txt(iz - 8, Y(v) + 5, v, { a: "end", t: 14 })).join("") + f.map((x, k) => (x > 0 ? rec(X(k) - u / 2 + 2, Y(x), u - 4, H - Y(x), k <= 4 ? C.muestra : C.poblacion, filete) : "") + txt(X(k), H + 20, k, { a: "middle", t: 14 })).join("") + lin([iz, H], [W, H], C.tinta, 1.5) + lin([X(M), 0], [X(M), H], C.estimacion, 5) + txt((iz + W) / 2, H + 42, "nota que le puso a su vida", { a: "middle", t: 14 });
    pon(s, W, H + 46, d, { ry: "% de la gente", izq: iz, arriba: [{ q: [X(M), 0], t: `promedio, ${fijo(M, 1)}` }] });
    cuenta(c.raiz, `= 6.5 − 2 × ${dato(m1, fijo(q, 2))} = <b>${fijo(M, 1)}</b>`);
    nota.textContent = `El promedio es ${fijo(M, 1)} y pusieron 4 o menos ${fijo(bajo, 0)} de cada 100 personas, en negro. ${q > 0 ? "Su vida es la misma. Cambió lo que tenían en la cabeza al contestar." : "El otro distrito tiene el mismo promedio y otra forma."}`;
  };
  c.dibuja(pinta);
};

/** Dos criterios que se cruzan, y quienes cumplen al menos uno. */
export const autoidentificacion: Figura = (c) => {
  let A = 40, L = 25, q = 0.8;
  const s = svg(c.raiz, "Quienes se autoidentifican, quienes tienen la lengua y quienes cumplen al menos uno"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Se autoidentifican, en %", letra: "A", min: 25, max: 70, paso: 1, valor: A, alMover: (v) => { A = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Lengua materna indígena, en %", letra: "L", min: 5, max: 25, paso: 1, valor: L, alMover: (v) => { L = v; pinta(); } });
  const m3 = mando(g, { rotulo: "De los de la lengua, se autoidentifican", min: 0, max: 1, paso: 0.05, valor: q, formato: (v) => pct(v), alMover: (v) => { q = v; pinta(); } });
  casos([m1, m2, m3], [["Distrito del problema", [40, 25, 0.8]], ["Todos se identifican", [40, 25, 1]], ["Ninguno se identifica", [40, 25, 0]]]);
  const pinta = () => {
    const W = s.ancho(), k = W / 100, B = L * q, U = A + L - B, x = A - B;
    const d = rec(x * k, 22, B * k, 86, C.claro) + txt(0, 14, "Se autoidentifican", { w: 600 }) + txt(W, 14, `${A} %`, { a: "end", w: 600 }) + rec(0, 22, A * k, 26, C.muestra) + txt(0, 74, "Lengua materna", { w: 600 }) + txt(W, 74, `${L} %`, { a: "end", w: 600 }) + rec(x * k, 82, L * k, 26, C.poblacion, filete) + txt(0, 134, "Al menos uno de los dos", { w: 600 }) + txt(W, 134, `${fijo(U, 1)} %`, { a: "end", w: 600 }) + rec(0, 142, U * k, 26, C.estimacion) + rec(x * k, 142, B * k, 26, C.claro, filete) + lin([0, 176], [W, 176], C.tinta, 1.5) + [0, 25, 50, 75, 100].map((v) => txt(v * k, 196, v, { a: v === 0 ? "start" : v === 100 ? "end" : "middle", t: 14 })).join("");
    pon(s, W, 200, d, { abajo: [B > 2 && { q: [(x + B / 2) * k, 200], t: "en azul claro, las dos cosas" }] });
    cuenta(c.raiz, `= ${dato(m1, A)} + ${dato(m2, L)} − ${L} × ${dato(m3, fijo(q, 2))} = <b>${fijo(U, 1)}</b>`);
    nota.textContent = `Cumplen las dos cosas ${fijo(B, 1)} de cada 100, y al menos una, ${fijo(U, 1)}. ${q === 1 ? "Todos los de la lengua ya estaban contados." : q === 0 ? "Son dos grupos sin nadie en común, y ahí sí se suman." : `Si se contara solo por la lengua, quedarían fuera ${fijo(U - L, 1)}.`}`;
  };
  c.dibuja(pinta);
};

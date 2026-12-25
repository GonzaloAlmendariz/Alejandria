import { fijo, num } from "../comun/numeros";
import { C, casos, cuenta, dato, dice, el, filete, lin, mando, rec, svg, txt, type Figura } from "./kit";
import { conNotas } from "./notas";

const TINTA = `stroke="${C.tinta}" stroke-width="1.5"`;
type Lienzo = ReturnType<typeof svg>;
const pon = (s: Lienzo, W: number, H: number, d: string, o: Parameters<typeof conNotas>[3] = {}) => { const N = conNotas(W, H, d, o); s.pon(N.W, N.H, N.s); };
const rotulo = (W: number, y: number, t: string, z: string) => txt(0, y - 8, t, { w: 600 }) + txt(W, y - 8, z, { a: "end", w: 600 });
/** Barra de 0 a `max` con su rótulo y su cifra arriba. */
const barra = (W: number, y: number, v: number, max: number, t: string, z: string, color: string) => rotulo(W, y, t, z) + rec(0, y, W, 22, C.poblacion, filete) + rec(0, y, W * Math.min(1, Math.max(0, v / max)), 22, color);
const leyenda = (X: number, y: number, z: string, t: string) => rec(X, y - 11, 14, 14, z, TINTA) + txt(X + 20, y, t, { t: 14 });
/** Área a la izquierda de z en la curva normal, por la aproximación de Zelen y Severo. */
const izq = (z: number): number => { if (z < 0) return 1 - izq(-z); const t = 1 / (1 + 0.2316419 * z); return 1 - 0.3989423 * Math.exp((-z * z) / 2) * t * (0.31938153 + t * (-0.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429)))); };

/** Curva de los promedios de k tomas, la de los niveles verdaderos y la parte sobre el límite. */
export const presionTomas: Figura = (c) => {
  let k = 1, w = 9;
  const s = svg(c.raiz, "Presión de los adultos según el número de tomas, con la parte que pasa de 140"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Tomas por persona", letra: "k", min: 1, max: 10, paso: 1, valor: k, alMover: (v) => { k = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Vaivén de una persona", min: 0, max: 18, paso: 1, valor: w, alMover: (v) => { w = v; pinta(); } });
  casos([m1, m2], [["Una toma", [1, 9]], ["Tres tomas", [3, 9]], ["Mucho vaivén", [1, 18]]]);
  const pinta = () => {
    const W = s.ancho(), H = 170, y0 = 28, V = 144 + (w * w) / k, d = Math.sqrt(V), X = (v: number) => ((v - 75) / 90) * W, Y = (v: number, q: number) => y0 + H - (Math.exp(-((v - 120) ** 2) / (2 * q * q)) / q) * 12 * (H - 12);
    const cur = (q: number, a = 75) => Array.from({ length: 91 }, (_, i) => a + ((165 - a) * i) / 90).map((v) => `${X(v)},${Y(v, q)}`).join(" ");
    const p = 100 * (1 - izq(20 / d)), r = 100 * (1 - izq(20 / 12));
    pon(s, W, y0 + H + 160, txt(0, 14, "Presión de los adultos", { w: 600 }) + rec(0, y0, W, H, C.poblacion, filete) + `<polygon points="${X(140)},${y0 + H} ${cur(d, 140)} ${X(165)},${y0 + H}" fill="${C.estimacion}"/><polyline points="${cur(d)}" fill="none" stroke="${C.estimacion}" stroke-width="4"/><polyline points="${cur(12)}" fill="none" stroke="${C.real}" stroke-width="3"/>` + lin([X(140), y0], [X(140), y0 + H], C.tinta, 2, 'stroke-dasharray="6 4"') + txt(X(140), y0 + H + 18, "límite, 140", { a: "middle", t: 13, w: 600 }) + txt(0, y0 + H + 18, "Rojo: nivel verdadero", { t: 13 }) + barra(W, y0 + H + 56, p, 25, "Pasan el límite", `${fijo(p, 1)} %`, C.estimacion) + barra(W, y0 + H + 112, r, 25, "Con su nivel verdadero", `${fijo(r, 1)} %`, C.real));
    cuenta(c.raiz, `= 144 + ${w * w} / ${dato(m1, k)} = <b>${fijo(V, 1)}</b>`);
    nota.textContent = p - r < 0.1 ? "Sin vaivén, una toma basta." : `De cada 1000 adultos, ${num(Math.round(10 * p))} salen con presión alta. Con su nivel verdadero serían ${num(Math.round(10 * r))}.`;
  };
  c.dibuja(pinta);
};

/** Un niño, su altura y las dos reglas. */
export const anemiaAltitud: Figura = (c) => {
  let h = 4, y = 13.5;
  const s = svg(c.raiz, "Hemoglobina medida y ajustada con la regla nueva y con la anterior"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Altura, en kilómetros", letra: "h", min: 0.5, max: 4.5, paso: 0.1, valor: h, formato: (v) => fijo(v, 1), alMover: (v) => { h = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Hemoglobina medida", min: 9, max: 16, paso: 0.1, valor: y, formato: (v) => fijo(v, 1), alMover: (v) => { y = v; pinta(); } });
  casos([m1, m2], [["A 4000 metros", [4, 13.5]], ["A 2000 metros", [2, 12]], ["Cerca de la costa", [0.5, 11]]]);
  const pinta = () => {
    const W = s.ancho(), a = 0.564 * h + 0.03 * h * h, p = 3.3 * h, b = h < 1 ? 0 : -0.032 * p + 0.022 * p * p, X = (v: number) => ((v - 5) / 11.5) * W;
    const fila = (y0: number, r: string, aj: number, L: number) => { const f = y - aj, mal = f < L; return txt(0, y0 - 8, r, { w: 600 }) + txt(W, y0 - 8, `${fijo(f, 1)}, ${mal ? "con anemia" : "sin anemia"}`, { a: "end", w: 600 }) + rec(0, y0, W, 34, C.poblacion, filete) + rec(0, y0, X(f), 34, mal ? C.estimacion : C.muestra) + rec(X(f), y0, X(y) - X(f), 34, C.claro) + lin([X(L), y0 - 5], [X(L), y0 + 39], C.tinta, 3) + txt(X(L), y0 + 54, `límite, ${L}`, { a: "middle", t: 13, w: 600 }); };
    pon(s, W, 216, fila(26, "Regla de 2024", a, 10.5) + fila(118, "Regla anterior", b, 11) + leyenda(0, 194, C.claro, "se resta por la altura"));
    cuenta(c.raiz, `= 0.564 × ${dato(m1, fijo(h, 1))} + 0.03 × ${dato(m1, fijo(h, 1))} × ${dato(m1, fijo(h, 1))} = <b>${fijo(a, 2)}</b>`);
    const n = y - a < 10.5, v = y - b < 11;
    nota.textContent = `De 6 a 23 meses. ${n === v ? (n ? "Las dos reglas dicen que tiene anemia." : "Las dos reglas dicen que no tiene anemia.") : n ? "Solo la regla nueva dice que tiene anemia." : "La regla anterior decía que tenía anemia. La nueva, que no."}`;
  };
  c.dibuja(pinta);
};

/** Peso y talla de verdad, lo declarado y el índice de cada uno. */
export const pesoDeclarado: Figura = (c) => {
  let p = 84, q = 2, t = 2;
  const s = svg(c.raiz, "Índice de masa corporal medido y según lo declarado"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Peso de verdad, en kilos", min: 50, max: 110, paso: 1, valor: p, alMover: (v) => { p = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Kilos que se quita", min: 0, max: 8, paso: 1, valor: q, alMover: (v) => { q = v; pinta(); } });
  const m3 = mando(g, { rotulo: "Centímetros que se pone", min: 0, max: 6, paso: 1, valor: t, alMover: (v) => { t = v; pinta(); } });
  casos([m1, m2, m3], [["El ejemplo", [84, 2, 2]], ["Dice la verdad", [84, 0, 0]], ["Se quita cinco", [90, 5, 3]]]);
  const nivel = (v: number) => (v >= 30 ? "obesidad" : v >= 25 ? "sobrepeso" : v >= 18.5 ? "peso normal" : "bajo peso");
  const pinta = () => {
    const W = s.ancho(), T = 1.65, D = T + t / 100, a = p / (T * T), b = (p - q) / (D * D), X = (v: number) => ((v - 15) / 27) * W;
    const fila = (y: number, r: string, v: number, col: string) => txt(0, y - 8, r, { w: 600 }) + txt(W, y - 8, `${fijo(v, 1)}, ${nivel(v)}`, { a: "end", w: 600 }) + rec(0, y, W, 32, C.poblacion, filete) + rec(0, y, X(v), 32, col);
    pon(s, W, 176, fila(26, "Con balanza", a, C.muestra) + fila(96, "Según lo que dice", b, C.estimacion) + [25, 30].map((v) => lin([X(v), 20], [X(v), 134], C.tinta, 2, 'stroke-dasharray="6 4"') + txt(X(v), 150, v, { a: "middle", t: 13, w: 600 })).join("") + txt(0, 172, "Mide 1.65 metros.", { t: 13 }));
    cuenta(c.raiz, `= ${p - q} / (${fijo(D, 2)} × ${fijo(D, 2)}) = <b>${fijo(b, 1)}</b>`);
    nota.textContent = nivel(a) === nivel(b) ? `De las dos formas queda en ${nivel(a)}.` : `Tiene ${nivel(a)} y en la encuesta aparece con ${nivel(b)}.`;
  };
  c.dibuja(pinta);
};

/** Cinco respuestas, su suma por cuatro y el corte. */
export const bienestarCinco: Figura = (c) => {
  const p = [3, 2, 3, 2, 3], R = ["Alegría", "Calma", "Energía", "Descanso", "Interés"];
  const s = svg(c.raiz, "Cinco respuestas de 0 a 5 y el puntaje de 0 a 100"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const ms = R.map((r, i) => mando(g, { rotulo: r, min: 0, max: 5, paso: 1, valor: p[i], alMover: (v) => { p[i] = v; pinta(); } }));
  casos(ms, [["El ejemplo", [3, 2, 3, 2, 3]], ["Un punto menos", [3, 2, 3, 2, 2]], ["Buen ánimo", [4, 4, 3, 3, 4]]]);
  const pinta = () => {
    const W = s.ancho(), S = p.reduce((a, b) => a + b, 0), v = 4 * S, w = W / 5, H = 110, y0 = 28;
    pon(s, W, y0 + H + 120, txt(0, 14, "Respuestas, de 0 a 5", { w: 600 }) + rec(0, y0, W, H, C.poblacion, filete) + p.map((x, i) => rec(i * w + 4, y0 + H - (x * H) / 5, w - 8, (x * H) / 5, C.muestra) + txt(i * w + w / 2, y0 + H + 18, R[i], { a: "middle", t: 13 })).join("") + barra(W, y0 + H + 58, v, 100, "WHO-5", num(v), v <= 50 ? C.estimacion : C.claro) + lin([W / 2, y0 + H + 52], [W / 2, y0 + H + 88], C.tinta, 3) + txt(W / 2, y0 + H + 106, "corte, 50", { a: "middle", t: 13, w: 600 }));
    cuenta(c.raiz, `= 4 × (${p.join(" + ")}) = <b>${v}</b>`);
    nota.textContent = v <= 50 ? "Queda en 50 o menos: conviene que un profesional mire mejor. No es un diagnóstico." : v <= 54 ? "Apenas pasa de 50: un punto menos lo pondría debajo." : "Está por encima del corte.";
  };
  c.dibuja(pinta);
};

/** Minutos de la semana y energía que cuestan. */
export const actividadFisica: Figura = (c) => {
  let C1 = 150, M = 80, V = 20;
  const s = svg(c.raiz, "Minutos de actividad en la semana y su energía"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Minutos caminando", letra: "C", min: 0, max: 420, paso: 10, valor: C1, alMover: (v) => { C1 = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Esfuerzo moderado", letra: "M", min: 0, max: 300, paso: 10, valor: M, alMover: (v) => { M = v; pinta(); } });
  const m3 = mando(g, { rotulo: "Esfuerzo fuerte", letra: "V", min: 0, max: 200, paso: 10, valor: V, alMover: (v) => { V = v; pinta(); } });
  casos([m1, m2, m3], [["El ejemplo", [150, 80, 20]], ["Solo camina", [200, 0, 0]], ["Futbolista", [60, 60, 200]]]);
  const pinta = () => {
    const W = s.ancho(), T = C1 + M + V, E = 3.3 * C1 + 4 * M + 8 * V;
    const fila = (y: number, r: string, val: string, a: number[], tot: number) => { let x = 0; return txt(0, y - 8, r, { w: 600 }) + txt(W, y - 8, val, { a: "end", w: 600 }) + rec(0, y, W, 34, C.poblacion, filete) + a.map((v, i) => { const w = tot ? (v / tot) * W : 0, f = rec(x, y, w, 34, [C.claro, C.muestra, C.estimacion][i]); x += w; return f; }).join(""); };
    pon(s, W, 262, fila(26, "Tiempo", `${num(T)} minutos`, [C1, M, V], T) + fila(94, "Energía", `${num(Math.round(E))} MET-minutos`, [3.3 * C1, 4 * M, 8 * V], E) + leyenda(0, 150, C.claro, "caminar") + leyenda(W / 3, 150, C.muestra, "moderado") + leyenda((2 * W) / 3, 150, C.estimacion, "fuerte") + barra(W, 194, E, 3000, "Frente a los 600", num(Math.round(E)), E >= 600 ? C.estimacion : C.claro) + lin([W / 5, 188], [W / 5, 224], C.tinta, 3) + txt(W / 5, 242, "600", { a: "middle", t: 13, w: 600 }));
    cuenta(c.raiz, `= 3.3 × ${dato(m1, C1)} + 4 × ${dato(m2, M)} + 8 × ${dato(m3, V)} = <b>${fijo(E, 0)}</b>`);
    nota.textContent = V && T ? `El esfuerzo fuerte es el ${fijo((100 * V) / T, 0)} % del tiempo y el ${fijo((800 * V) / E, 0)} % de la energía.` : "Sin esfuerzo fuerte, los minutos pesan casi igual.";
  };
  c.dibuja(pinta);
};

/** Botellas en la mesa, personas y tragos de cada una. */
export const consumoAlcohol: Figura = (c) => {
  let b = 6, n = 4, gr = 5;
  const s = svg(c.raiz, "Botellas compartidas y tragos por persona"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Botellas de 620 mililitros", min: 1, max: 24, paso: 1, valor: b, alMover: (v) => { b = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Personas que tomaron", min: 1, max: 12, paso: 1, valor: n, alMover: (v) => { n = v; pinta(); } });
  const m3 = mando(g, { rotulo: "Grado", min: 3, max: 12, paso: 1, valor: gr, formato: (v) => `${v} %`, alMover: (v) => { gr = v; pinta(); } });
  casos([m1, m2, m3], [["El ejemplo", [6, 4, 5]], ["Una caja entre tres", [12, 3, 5]], ["Una botella sola", [1, 1, 5]]]);
  const pinta = () => {
    const W = s.ancho(), ml = (b * 620) / n, G = (ml * gr * 0.79) / 100, t = G / 10, q = W / 12, f = Math.ceil(b / 12), y0 = 26, y1 = y0 + f * 58;
    const bot = (x: number, y: number) => `<path d="M${x - 4} ${y} h8 v14 q6 4 6 12 v22 h-20 v-22 q0 -8 6 -12 Z" fill="${C.muestra}"/>`;
    pon(s, W, y1 + 142, txt(0, 14, "En la mesa", { w: 600 }) + Array.from({ length: b }, (_, i) => bot((i % 12) * q + q / 2, y0 + Math.floor(i / 12) * 58)).join("") + barra(W, y1 + 24, ml, 3000, "Para cada persona", `${num(Math.round(ml))} mL`, C.claro) + barra(W, y1 + 80, t, 15, "Tragos de 10 gramos", fijo(t, 1), C.estimacion) + txt(0, y1 + 134, `Alcohol puro: ${fijo(G, 0)} gramos por persona.`, { t: 13 }));
    cuenta(c.raiz, `= ${fijo(ml, 0)} × ${fijo(gr / 100, 2)} × 0.79 = <b>${fijo(Math.round(ml) * (gr / 100) * 0.79, 1)}</b>`);
    nota.textContent = `A cada persona le tocan ${fijo(b / n, 1)} botellas, que son ${fijo(t, 1)} tragos.`;
  };
  c.dibuja(pinta);
};

const TARIFA = [[0, 0.05, 0.08, 0.2, 0.3], [0, 0.04, 0.06, 0.15, 0.25], [0, 0.04, 0.06, 0.15, 0.22], [0, 0.05, 0.09, 0.25, 0.35], [0, 0.04, 0.08, 0.22, 0.3]];
/** Perfil de cinco niveles y su valor con la tarifa inventada. */
export const saludEq5d: Figura = (c) => {
  const p = [2, 1, 2, 3, 2], R = ["Movilidad", "Cuidado", "Actividades", "Dolor", "Ánimo"];
  const s = svg(c.raiz, "Descuento de cada aspecto de la salud y valor del perfil"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const ms = R.map((r, i) => mando(g, { rotulo: r, min: 1, max: 5, paso: 1, valor: p[i], alMover: (v) => { p[i] = v; pinta(); } }));
  casos(ms, [["El ejemplo", [2, 1, 2, 3, 2]], ["Sin problemas", [1, 1, 1, 1, 1]], ["El peor", [5, 5, 5, 5, 5]]]);
  const pinta = () => {
    const W = s.ancho(), d = p.map((x, i) => TARIFA[i][x - 1]), D = d.reduce((a, b) => a + b, 0), v = 1 - D, X = (u: number) => ((u + 0.5) / 1.5) * W;
    pon(s, W, 264, txt(0, 14, "Descuento de cada aspecto", { w: 600 }) + d.map((x, i) => txt(0, 40 + i * 26, R[i], { t: 14 }) + rec(96, 27 + i * 26, ((W - 140) * x) / 0.35, 16, C.muestra) + txt(W, 40 + i * 26, fijo(x, 2), { a: "end", t: 14, w: 600 })).join("") + txt(0, 184, "Valor del perfil", { w: 600 }) + txt(W, 184, fijo(v, 2), { a: "end", w: 600 }) + rec(0, 194, W, 28, C.poblacion, filete) + rec(Math.min(X(0), X(v)), 194, Math.max(3, Math.abs(X(v) - X(0))), 28, C.estimacion) + lin([X(0), 188], [X(0), 228], C.tinta, 3) + txt(X(0), 246, "muerte, 0", { a: "middle", t: 13 }) + txt(W, 246, "salud completa, 1", { a: "end", t: 13 }));
    cuenta(c.raiz, `= 1 - (${d.map((x) => fijo(x, 2)).join(" + ")}) = <b>${fijo(v, 2)}</b>`);
    nota.textContent = `Perfil ${p.join("")}. ${v < 0 ? "La gente lo considera peor que la muerte." : v === 1 ? "No hay nada que descontar." : `Lo que más descuenta es ${["la movilidad", "el cuidado personal", "las actividades", "el dolor", "el ánimo"][d.indexOf(Math.max(...d))]}.`}`;
  };
  c.dibuja(pinta);
};

/** Avisos por día y horas que toman. */
export const avisoRiesgo: Figura = (c) => {
  let n = 1200, p = 4, d = 20;
  const s = svg(c.raiz, "Avisos por día y horas de la persona a cargo"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Personas entrevistadas", min: 200, max: 3000, paso: 100, valor: n, alMover: (v) => { n = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Dan aviso", min: 1, max: 15, paso: 1, valor: p, formato: (v) => `${v} %`, alMover: (v) => { p = v; pinta(); } });
  const m3 = mando(g, { rotulo: "Días de campo", min: 5, max: 40, paso: 1, valor: d, alMover: (v) => { d = v; pinta(); } });
  casos([m1, m2, m3], [["El ejemplo", [1200, 4, 20]], ["Campo corto", [1200, 4, 6]], ["Tema muy sensible", [1200, 12, 20]]]);
  const pinta = () => {
    const W = s.ancho(), T = (n * p) / 100, a = T / d, h = (a * 50) / 60, m = Math.ceil(h / 4 - 1e-9), X = (v: number) => (Math.min(v, 16) / 16) * W;
    pon(s, W, 196, barra(W, 24, a, 20, "Avisos por día", fijo(a, 1), C.estimacion) + txt(0, 88, "Horas de llamadas por día", { w: 600 }) + txt(W, 88, fijo(h, 1), { a: "end", w: 600 }) + rec(0, 98, W, 28, C.poblacion, filete) + rec(0, 98, X(h), 28, C.muestra) + [4, 8, 12].map((v) => lin([X(v), 92], [X(v), 132], C.tinta, 2, 'stroke-dasharray="6 4"') + txt(X(v), 150, v, { a: "middle", t: 13, w: 600 })).join("") + txt(0, 180, "Cada aviso toma 50 minutos.", { t: 13 }));
    cuenta(c.raiz, `= ${n} × ${fijo(p / 100, 2)} / ${d} = <b>${fijo(a, 1)}</b>`);
    nota.textContent = `${num(Math.round(T))} avisos en total. Con cuatro horas al día por persona, ${m <= 1 ? "alcanza una, más quien la reemplace." : `hacen falta ${m} personas.`}`;
  };
  c.dibuja(pinta);
};

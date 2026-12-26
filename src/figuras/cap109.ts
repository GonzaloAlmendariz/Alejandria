import { fijo } from "../comun/numeros";
import { C, casos, circ, cuenta, dice, el, filete, lin, mando, rec, svg, txt, type Figura } from "./kit";
import { conNotas } from "./notas";

const TINTA = `stroke="${C.tinta}" stroke-width="1.5"`;
type Lienzo = ReturnType<typeof svg>;
const pon = (s: Lienzo, W: number, H: number, d: string, o: Parameters<typeof conNotas>[3] = {}) => { const N = conNotas(W, H, d, o); s.pon(N.W, N.H, N.s); };
const rotulo = (W: number, y: number, t: string, z: string) => txt(0, y - 8, t, { w: 600 }) + txt(W, y - 8, z, { a: "end", w: 600 });
/** Barra de 0 a `max` con su rótulo y su cifra arriba. */
const barra = (W: number, y: number, v: number, max: number, t: string, z: string, color: string) => rotulo(W, y, t, z) + rec(0, y, W, 22, C.poblacion, filete) + rec(0, y, W * Math.min(1, Math.max(0, v / max)), 22, color);
const leyenda = (X: number, y: number, z: string, t: string) => rec(X, y - 11, 14, 14, z, TINTA) + txt(X + 20, y, t, { t: 14 });

/** Cinco ideales en una línea y dos cuotas que compiten. */
export const votanteMediano: Figura = (c) => {
  let y = 15, u = 30;
  const s = svg(c.raiz, "Cinco cuotas ideales en una línea y los votos de cada opción"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "La otra cuota", min: 1, max: 40, paso: 1, valor: y, alMover: (v) => { y = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Lo que pide la última persona", min: 16, max: 40, paso: 1, valor: u, alMover: (v) => { u = v; pinta(); } });
  casos([m1, m2], [["Contra 15", [15, 30]], ["Contra 8", [8, 30]], ["Contra el promedio", [14, 30]], ["Exagera", [15, 40]]]);
  const pinta = () => {
    const W = s.ancho(), X = (v: number) => 12 + (v / 40) * (W - 24), I = [5, 8, 10, 15, u], v = I.map((x) => (y === 10 ? 1 : Math.abs(x - 10) < Math.abs(x - y) ? 1 : 0)), a = v.reduce<number>((p, q) => p + q, 0), prom = I.reduce((p, q) => p + q, 0) / 5;
    pon(s, W, 250, txt(0, 14, "Cuota ideal de cada persona, en soles", { w: 600 }) + lin([X(0), 90], [X(40), 90], C.tinta, 3) + [0, 10, 20, 30, 40].map((z) => txt(X(z), 112, z, { a: "middle", t: 13 })).join("") + lin([X(10), 44], [X(10), 96], C.estimacion, 5) + txt(X(10), 36, "10", { a: "middle", w: 600 }) + (y === 10 ? "" : lin([X(y), 44], [X(y), 96], C.tinta, 3, 'stroke-dasharray="6 4"')) + (Math.abs(X(y) - X(10)) < 24 ? "" : txt(X(y), 36, y, { a: "middle", w: 600 })) + I.map((x, i) => circ(X(x), 74, 9, v[i] ? C.estimacion : C.muestra, 'stroke="#fff" stroke-width="2"')).join("") + barra(W, 156, a, 5, "Votan por 10", `${a} de 5`, C.estimacion) + barra(W, 214, 5 - a, 5, `Votan por ${y}`, `${5 - a} de 5`, C.muestra));
    cuenta(c.raiz, `= ${v.join(" + ")} = <b>${a}</b>`);
    nota.textContent = y === 10 ? "Es la misma cuota: pon otra para que compitan." : u > 30 ? `Pedir más movió el promedio a ${fijo(prom, 1)}. La del medio sigue en 10 y gana.` : `La del medio gana con ${a} votos. El promedio es ${fijo(prom, 1)}.`;
  };
  c.dibuja(pinta);
};

/** Las mismas papeletas contadas con tres reglas. */
export const reglasVotacion: Figura = (c) => {
  let l = 40, p = 35;
  const s = svg(c.raiz, "Votos de tres obras según tres reglas"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Prefieren la losa", min: 34, max: 60, paso: 1, valor: l, alMover: (v) => { l = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Prefieren la posta", min: 5, max: 39, paso: 1, valor: p, alMover: (v) => { p = v; pinta(); } });
  casos([m1, m2], [["Tres ganadores", [40, 35]], ["Agua pasa a la segunda", [40, 25]], ["Losa con mayoría", [55, 25]]]);
  const pinta = () => {
    const W = s.ancho(), a = 100 - l - p, N = ["Losa", "Posta", "Agua"], V = [l, p, a], Z = [C.muestra, C.claro, C.estimacion], B = [2 * l, 2 * p + a, 2 * a + l + p], igual = p === a, fuera = p > a ? 2 : 1, F = igual ? V : fuera === 2 ? [l, p + a, 0] : [l, 0, a + p], gana = (q: number[]) => { const m = Math.max(...q), k = q.map((v, i) => (v === m ? N[i] : "")).filter(Boolean); return k.length > 1 ? `empatan ${k.join(" y ").toLowerCase()}` : `gana ${k[0].toLowerCase()}`; }, fila = (y: number, t: string, q: number[], tot: number, g = gana(q)) => { let x = 0; return rotulo(W, y, t, g) + q.map((v, i) => { const w = (v / tot) * W, r = rec(x, y, w, 26, Z[i], TINTA); x += w; return r; }).join(""); };
    pon(s, W, 220, fila(26, "Más votos", V, 100) + fila(90, "Segunda vuelta", F, 100, igual ? "falta desempatar" : gana(F)) + fila(154, "Puntos", B, 300) + N.map((t, i) => leyenda((i * W) / 3, 208, Z[i], t)).join(""));
    cuenta(c.raiz, `= 2 × ${a} + ${l + p} = <b>${B[2]}</b>`);
    const G = new Set([gana(V), gana(F), gana(B)]).size;
    nota.textContent = igual ? "Posta y agua empatan en el segundo lugar. Sin una regla de desempate no se sabe cuál pasa a la segunda vuelta." : G === 3 ? "Tres reglas y tres ganadores, con las mismas papeletas." : G === 2 ? "La regla cambia el resultado." : "Las tres reglas coinciden.";
  };
  c.dibuja(pinta);
};

/** Votos como lados de un cuadrado y créditos como su área. */
export const puntosIntensidad: Figura = (c) => {
  let a = 8, b = 5, d = 3;
  const s = svg(c.raiz, "Tres cuadrados: el lado son los votos y el área, los créditos"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Votos para seguridad", min: 0, max: 10, paso: 1, valor: a, alMover: (v) => { a = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Votos para salud", min: 0, max: 10, paso: 1, valor: b, alMover: (v) => { b = v; pinta(); } });
  const m3 = mando(g, { rotulo: "Votos para limpieza", min: 0, max: 10, paso: 1, valor: d, alMover: (v) => { d = v; pinta(); } });
  casos([m1, m2, m3], [["Rosa", [8, 5, 3]], ["Todo en una", [10, 0, 0]], ["Repartido", [6, 6, 5]]]);
  const pinta = () => {
    const W = s.ancho(), V = [a, b, d], N = ["Seguridad", "Salud", "Limpieza"], Z = [C.muestra, C.estimacion, C.claro], T = V.reduce((q, v) => q + v * v, 0), u = Math.min(15, (W - 40) / 30), y1 = 26 + 10 * u;
    pon(s, W, y1 + 96, txt(0, 14, "Cada cuadrito es un crédito", { w: 600 }) + V.map((v, i) => { const x = (i * W) / 3; return rec(x, y1 - v * u, v * u, v * u, Z[i], TINTA) + Array.from({ length: Math.max(0, v - 1) }, (_, k) => lin([x + (k + 1) * u, y1 - v * u], [x + (k + 1) * u, y1], C.poblacion, 1) + lin([x, y1 - (k + 1) * u], [x + v * u, y1 - (k + 1) * u], C.poblacion, 1)).join("") + txt(x, y1 + 20, N[i], { t: 14, w: 600 }); }).join("") + barra(W, y1 + 64, T, 100, "Créditos usados", `${T} de 100`, T > 100 ? C.muestra : C.estimacion));
    cuenta(c.raiz, `= ${V.map((v) => `${v}<sup>2</sup>`).join(" + ")} = <b>${T}</b>`);
    nota.textContent = T > 100 ? `Se pasó por ${T - 100} créditos: hay que quitar votos.` : `Quedan ${100 - T} créditos. Un voto más para seguridad costaría ${2 * a + 1}.`;
  };
  c.dibuja(pinta);
};

/** Ocho personas y los puntos que dan a una idea. */
export const grupoNominal: Figura = (c) => {
  let k = 4, p = 4;
  const s = svg(c.raiz, "Puntos que ocho personas dan a una idea"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Personas que votan por la idea", min: 1, max: 8, paso: 1, valor: k, alMover: (v) => { k = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Puntos que le da cada una", min: 1, max: 5, paso: 1, valor: p, alMover: (v) => { p = v; pinta(); } });
  casos([m1, m2], [["Pocas, muchos puntos", [4, 4]], ["Todas, pocos puntos", [8, 2]], ["Todas, el máximo", [8, 5]]]);
  const pinta = () => {
    const W = s.ancho(), w = W / 8, P = k * p, h = 20;
    pon(s, W, 216, txt(0, 14, "Tarjetas de puntos de cada persona", { w: 600 }) + Array.from({ length: 8 }, (_, i) => Array.from({ length: 5 }, (_, j) => rec(i * w + 4, 26 + (4 - j) * h, w - 8, h - 4, i < k && j < p ? C.estimacion : C.poblacion, TINTA)).join("") + txt(i * w + w / 2, 144, i + 1, { a: "middle", t: 13 })).join("") + barra(W, 184, P, 40, "Apoyo", `${P} de 40 puntos`, C.estimacion));
    cuenta(c.raiz, `= (${k} × ${p}) / (5 × 8) = <b>${fijo(P / 40, 3)}</b>`);
    nota.textContent = P === 16 ? (k === 4 ? "Dieciséis puntos de cuatro personas: les importa a la mitad." : "Dieciséis puntos de ocho personas: a todas les importa un poco.") : `Votaron ${k} de 8. El informe dice los puntos y también cuántas votaron.`;
  };
  c.dibuja(pinta);
};

/** El cambio de quienes fueron y el de quienes no. */
export const encuestaDeliberativa: Figura = (c) => {
  let d = 58, e = 46;
  const s = svg(c.raiz, "Apoyo antes y después, entre quienes fueron y quienes no"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Después, los que fueron", min: 20, max: 80, paso: 1, valor: d, formato: (v) => `${v} %`, alMover: (v) => { d = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Después, los que no", min: 20, max: 80, paso: 1, valor: e, formato: (v) => `${v} %`, alMover: (v) => { e = v; pinta(); } });
  casos([m1, m2], [["El ejemplo", [58, 46]], ["Todos cambian igual", [58, 60]], ["Baja el apoyo", [30, 44]]]);
  const pinta = () => {
    const W = s.ancho(), H = 180, y0 = 28, x0 = 70, x1 = W - 70, Y = (v: number) => y0 + H * (1 - (v - 10) / 80), D = d - 40 - (e - 42), sin = 40 + e - 42;
    pon(s, W, y0 + H + 84, txt(x0, 14, "Antes", { a: "middle", w: 600 }) + txt(x1, 14, "Después", { a: "middle", w: 600 }) + rec(x0, y0, x1 - x0, H, C.poblacion, filete) + lin([x0, Y(40)], [x1, Y(sin)], C.tinta, 2, 'stroke-dasharray="6 4"') + lin([x0, Y(42)], [x1, Y(e)], C.claro, 5) + lin([x0, Y(40)], [x1, Y(d)], C.estimacion, 5) + txt(x0 - 8, Y(40) + 14, "40 %", { a: "end", t: 14 }) + txt(x0 - 8, Y(42) - 3, "42 %", { a: "end", t: 14 }) + txt(x1 + 8, Y(d) + (d < e ? 12 : -2), `${d} %`, { t: 14, w: 600 }) + txt(x1 + 8, Y(e) + (d < e ? -2 : 12), `${e} %`, { t: 14 }) + leyenda(0, y0 + H + 28, C.estimacion, "fueron") + leyenda(W / 2, y0 + H + 28, C.claro, "no fueron") + txt(0, y0 + H + 54, "Con trazos: si hubieran cambiado como los demás.", { t: 13 }));
    cuenta(c.raiz, `= (${d} - 40) - (${e} - 42) = <b>${D}</b>`);
    nota.textContent = Math.abs(D) < 2 ? "Los dos grupos cambiaron igual: el encuentro no agregó nada." : `El encuentro ${D > 0 ? "sube" : "baja"} el apoyo ${Math.abs(D)} puntos, después de restar lo que cambiaron los demás.`;
  };
  c.dibuja(pinta);
};

/** Tres cuadrados: invitados, inscritos y elegidos. */
export const asambleaSorteo: Figura = (c) => {
  let m = 30, k = 8, r = 6;
  const s = svg(c.raiz, "Invitaciones, inscritos y puestos, con el área según su número"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Puestos", min: 20, max: 100, paso: 5, valor: m, alMover: (v) => { m = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Candidatos por puesto", min: 2, max: 10, paso: 1, valor: k, alMover: (v) => { k = v; pinta(); } });
  const m3 = mando(g, { rotulo: "Aceptan", min: 3, max: 20, paso: 1, valor: r, formato: (v) => `${v} %`, alMover: (v) => { r = v; pinta(); } });
  casos([m1, m2, m3], [["El ejemplo", [30, 8, 6]], ["Acepta el 15 %", [30, 8, 15]], ["Panel de 50", [50, 10, 4]]]);
  const pinta = () => {
    const W = s.ancho(), I = Math.round((m * k * 100) / r), M = Math.max(I, 8000), L = Math.min(W * 0.62, 230), y1 = 24 + L, q = (v: number) => Math.sqrt(v / M) * L, x0 = L + 24, f = (v: number) => String(v).replace(/(\d)(?=(\d{3})+$)/g, (z) => (v < 10000 ? z : `${z} `)), fila = (y: number, z: string, t: string, v: number) => leyenda(x0, y, z, t) + txt(x0 + 20, y + 20, f(v), { w: 600 });
    pon(s, W, y1 + 12, txt(0, 14, "El área es el número de personas", { w: 600 }) + rec(0, y1 - q(I), q(I), q(I), C.poblacion, filete) + rec(0, y1 - q(m * k), q(m * k), q(m * k), C.claro) + rec(0, y1 - q(m), q(m), q(m), C.muestra) + fila(60, C.poblacion, "invitados", I) + fila(110, C.claro, "se inscriben", m * k) + fila(160, C.muestra, "elegidos", m));
    cuenta(c.raiz, `= ${m} × ${k} / ${fijo(r / 100, 2)} = <b>${I}</b>`);
    nota.textContent = `De cada 100 invitados, ${100 - r} no se inscriben. El segundo sorteo solo puede equilibrar a los ${m * k} que sí.`;
  };
  c.dibuja(pinta);
};

/** Las etapas con plazo de una consulta previa, sobre 120 días. */
export const consultaPrevia: Figura = (c) => {
  let p = 10, i = 60, e = 30, d = 30;
  const s = svg(c.raiz, "Días de cada etapa de la consulta previa frente al máximo de 120"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz), f = (v: number) => `${v} días`;
  const m1 = mando(g, { rotulo: "Publicidad", min: 1, max: 30, paso: 1, valor: p, formato: f, alMover: (v) => { p = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Información", min: 30, max: 60, paso: 5, valor: i, formato: f, alMover: (v) => { i = v; pinta(); } });
  const m3 = mando(g, { rotulo: "Evaluación interna", min: 5, max: 30, paso: 5, valor: e, formato: f, alMover: (v) => { e = v; pinta(); } });
  const m4 = mando(g, { rotulo: "Diálogo", min: 5, max: 30, paso: 5, valor: d, formato: f, alMover: (v) => { d = v; pinta(); } });
  casos([m1, m2, m3, m4], [["El ejemplo", [10, 60, 30, 30]], ["Con 50 de información", [10, 50, 30, 30]], ["Recorta al pueblo", [10, 60, 5, 30]]]);
  const pinta = () => {
    const W = s.ancho(), T = p + i + e + d, X = (v: number) => (v / 150) * W, Z = [C.poblacion, C.claro, C.muestra, C.estimacion];
    let x = 0;
    const B = [p, i, e, d].map((v, k) => { const r = rec(X(x), 40, X(v), 44, Z[k], filete); x += v; return r; }).join("");
    pon(s, W, 170, txt(0, 14, `Total: ${T} días`, { w: 600 }) + B + lin([X(120), 28], [X(120), 96], "#fff", 8) + lin([X(120), 28], [X(120), 96], C.tinta, 4) + txt(X(120), 112, "120", { a: "middle", w: 600, t: 14 }) + leyenda(0, 138, Z[0], "publicidad") + leyenda(W / 2, 138, Z[1], "información") + leyenda(0, 162, Z[2], "evaluación interna") + leyenda(W / 2, 162, Z[3], "diálogo"));
    cuenta(c.raiz, `= ${p} + ${i} + ${e} + ${d} = <b>${T}</b>`);
    nota.textContent = T > 120 ? `Se pasa por ${T - 120} días.` : e < 15 ? "Entra, y al pueblo le quedan muy pocos días para decidir por dentro." : T === 120 ? "Entra justo. Cualquier atraso lo rompe." : `Entra, con ${120 - T} días de aire.`;
  };
  c.dibuja(pinta);
};

/** Notas de tres grupos y del personal, y la brecha. */
export const tarjetaComunitaria: Figura = (c) => {
  let a = 1.8, b = 3.2, p = 4.1;
  const s = svg(c.raiz, "Notas de los usuarios y del personal sobre el trato"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz), f = (v: number) => fijo(v, 1);
  const m1 = mando(g, { rotulo: "Nota de las mujeres", min: 1, max: 5, paso: 0.1, valor: a, formato: f, alMover: (v) => { a = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Nota de los hombres", min: 1, max: 5, paso: 0.1, valor: b, formato: f, alMover: (v) => { b = v; pinta(); } });
  const m3 = mando(g, { rotulo: "Nota del personal", min: 1, max: 5, paso: 0.1, valor: p, formato: f, alMover: (v) => { p = v; pinta(); } });
  casos([m1, m2, m3], [["Trato", [1.8, 3.2, 4.1]], ["Todos coinciden", [2.5, 2.5, 2.5]], ["El personal es más duro", [4, 4, 3]]]);
  const pinta = () => {
    const W = s.ancho(), u = (a + b + 2.5) / 3, B = p - u, X = (v: number) => ((v - 1) / 4) * W, F = [["Mujeres", a, C.claro], ["Hombres", b, C.claro], ["Jóvenes", 2.5, C.claro], ["Personal", p, C.muestra]] as const;
    pon(s, W, 262, F.map(([t, v, z], i) => rotulo(W, 26 + i * 52, t, fijo(v, 1)) + rec(0, 26 + i * 52, W, 20, C.poblacion, filete) + rec(0, 26 + i * 52, X(v), 20, z)).join("") + lin([X(u), 214], [X(p), 214], C.estimacion, 8) + lin([X(u), 206], [X(u), 222], C.estimacion, 4) + txt(0, 250, `Brecha: ${fijo(Math.abs(B) < 0.05 ? 0 : B, 1)}`, { w: 600 }) + txt(W, 250, "notas de 1 a 5", { a: "end", t: 13 }));
    cuenta(c.raiz, `= ${fijo(p, 1)} - (${fijo(a, 1)} + ${fijo(b, 1)} + 2.5) / 3 = <b>${fijo(B, 2)}</b>`);
    nota.textContent = Math.abs(a - b) > 1 ? "Mujeres y hombres reciben un trato distinto, o lo ven distinto. El promedio lo esconde." : B > 1 ? "El personal se ve mucho mejor de lo que lo ven." : Math.abs(B) < 0.5 ? "Usuarios y personal coinciden." : "Hay una diferencia para conversar.";
  };
  c.dibuja(pinta);
};

const ANA = [2, 1, 1, -2, -1, 0, 0, 0, -1];
const OTRAS = [["Igual", ANA], ["Parecida", [1, 2, 0, -1, -2, 1, 0, 0, -1]], ["Algo parecida", [0, 1, -1, -1, 0, 1, 2, 0, -2]], ["Sin relación", [0, -1, 1, 0, -1, 2, -2, 1, 0]], ["Opuesta", [-2, -1, -1, 2, 1, 0, 0, 0, 1]]] as const;

/** Dos personas que ordenan nueve frases en la misma plantilla. */
export const metodoQ: Figura = (c) => {
  let k = 1;
  const s = svg(c.raiz, "Las nueve frases en la plantilla de dos personas"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "La otra persona", min: 0, max: 4, paso: 1, valor: k, formato: (v) => OTRAS[v][0], alMover: (v) => { k = v; pinta(); } });
  casos([m1], [["Beto, parecido", [1]], ["Sin relación", [3]], ["Opuesta", [4]]]);
  const pinta = () => {
    const W = s.ancho(), O = OTRAS[k][1], d2 = ANA.reduce((q, v, i) => q + (v - O[i]) ** 2, 0), r = 1 - d2 / 24, w = Math.min(64, W / 5), x0 = (W - 5 * w) / 2, h = 28;
    const plantilla = (y1: number, t: string, P: readonly number[]) => { const alto = [0, 0, 0, 0, 0]; return txt(x0, y1 - 3 * h - 10, t, { w: 600 }) + P.map((v, i) => { const j = v + 2, y = y1 - h * (++alto[j]), z = Math.abs(v - ANA[i]) > 1; return rec(x0 + j * w + 2, y + 2, w - 4, h - 4, z ? C.muestra : C.claro, TINTA) + txt(x0 + j * w + w / 2, y + 19, i + 1, { a: "middle", w: 600, t: 14, color: z ? "#fff" : C.tinta }); }).join("") + [-2, -1, 0, 1, 2].map((v, j) => txt(x0 + j * w + w / 2, y1 + 16, v < 0 ? `−${-v}` : v, { a: "middle", t: 13 })).join(""); };
    pon(s, W, 300, plantilla(108, "Ana", ANA) + plantilla(248, "La otra persona", O) + leyenda(0, 290, C.muestra, "frases a dos puestos o más"));
    cuenta(c.raiz, `= 1 - ${d2} / (2 × 12) = <b>${fijo(r, 2)}</b>`);
    nota.textContent = r > 0.6 ? "Ordenan parecido: irían al mismo grupo." : r > 0.2 ? "Coinciden en algo, y poco." : r > -0.5 ? "Saber lo que piensa Ana no dice nada de la otra persona." : "Lo que Ana pone arriba, la otra lo pone abajo.";
  };
  c.dibuja(pinta);
};

/** Quejas recibidas y problemas que hay detrás, en dos distritos. */
export const quejasDato: Figura = (c) => {
  let q = 40, r = 2;
  const s = svg(c.raiz, "Quejas y problemas en dos distritos"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Quejas en el sur", min: 10, max: 200, paso: 5, valor: q, alMover: (v) => { q = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Reclaman en el sur", min: 1, max: 40, paso: 1, valor: r, formato: (v) => `${v} %`, alMover: (v) => { r = v; pinta(); } });
  casos([m1, m2], [["El ejemplo", [40, 2]], ["Reclaman 3 %", [40, 3]], ["Reclaman como en el norte", [40, 30]]]);
  const pinta = () => {
    const W = s.ancho(), P = (100 * q) / r, M = Math.max(4000, P), f = (v: number) => String(Math.round(v)).replace(/(\d)(?=(\d{3})+$)/g, (z) => (v < 9999.5 ? z : `${z} `)), par = (y: number, t: string, a: number, b: number) => rotulo(W, y, t, `${f(a)} quejas`) + rec(0, y, W, 30, C.poblacion, filete) + rec(0, y, Math.min(1, b / M) * W, 30, C.estimacion) + rec(0, y, Math.min(1, a / M) * W, 30, C.muestra) + txt(0, y + 50, `Problemas: ${f(b)}`, { t: 14 });
    pon(s, W, 210, par(26, "Norte, reclama el 30 %", 300, 1000) + par(120, `Sur, reclama el ${r} %`, q, P) + leyenda(0, 200, C.muestra, "quejas") + leyenda(W / 2, 200, C.estimacion, "problemas"));
    cuenta(c.raiz, `= ${q} / ${fijo(r / 100, 2)} = <b>${fijo(P, 0)}</b>`);
    nota.textContent = P > 1050 ? "El sur se queja menos y tiene más problemas que el norte." : P < 950 ? "Con esa parte que reclama, el sur sí tiene menos problemas." : "Los dos distritos tienen casi los mismos problemas.";
  };
  c.dibuja(pinta);
};

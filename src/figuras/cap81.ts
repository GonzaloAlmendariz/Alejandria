import { fijo, num } from "../comun/numeros";
import { C, casos, circ, cuenta, dato, dice, el, filete, lin, mando, rec, svg, txt, type Figura } from "./kit";
import { conNotas } from "./notas";

const CORTADA = 'stroke-dasharray="7 6"', TINTA = `stroke="${C.tinta}" stroke-width="1.5"`;
const pct = (v: number, d = 0) => `${fijo(100 * v, d)} %`;
/** Un decimal solo cuando hace falta. */
const corto = (v: number) => fijo(v, Math.abs(v - Math.round(v)) < 0.05 ? 0 : 1);
type Lienzo = ReturnType<typeof svg>;
const pon = (s: Lienzo, W: number, H: number, d: string, o: Parameters<typeof conNotas>[3] = {}) => { const N = conNotas(W, H, d, o); s.pon(N.W, N.H, N.s); };
const rotulo = (W: number, y: number, t: string, z: string) => txt(0, y - 8, t, { w: 600 }) + txt(W, y - 8, z, { a: "end", w: 600 });
/** Barra de 0 a `max` con su rótulo y su cifra arriba. */
const barra = (W: number, y: number, v: number, max: number, t: string, z: string, color: string) => rotulo(W, y, t, z) + rec(0, y, W, 22, C.poblacion, filete) + rec(0, y, W * Math.min(1, Math.max(0, v / max)), 22, color);
const leyenda = (X: number, y: number, z: string, t: string) => rec(X, y - 11, 14, 14, z, TINTA) + txt(X + 20, y, t, { t: 14 });

/** La tabla de sexo por edad, paso a paso, con sus totales. */
export const raking: Figura = (c) => {
  let k = 0, m = 60, j = 50;
  const s = svg(c.raiz, "Pesos de sexo por edad en cada paso del ajuste, con sus totales"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Paso", min: 0, max: 8, paso: 1, valor: k, alMover: (v) => { k = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Mujeres en la población", min: 30, max: 80, paso: 5, valor: m, formato: (v) => `${v} %`, alMover: (v) => { m = v; pinta(); } });
  const m3 = mando(g, { rotulo: "Jóvenes en la población", min: 20, max: 80, paso: 5, valor: j, formato: (v) => `${v} %`, alMover: (v) => { j = v; pinta(); } });
  casos([m1, m2, m3], [["Inicio", [0, 60, 50]], ["Primera vuelta", [2, 60, 50]], ["Cuarta vuelta", [8, 60, 50]]]);
  const pinta = () => {
    const M = [m, 100 - m], K = [j, 100 - j]; let w = [[20, 30], [10, 40]], antes = w;
    for (let p = 1; p <= k; p++) { antes = w; w = p % 2 ? w.map((f, i) => f.map((v) => (v * M[i]) / (f[0] + f[1]))) : w.map((f) => f.map((v, q) => (v * K[q]) / (w[0][q] + w[1][q]))); }
    const F = w.map((f) => f[0] + f[1]), Q = [w[0][0] + w[1][0], w[0][1] + w[1][1]], W = s.ancho(), x0 = 74, u = (W - x0) / 3, h = 62, y0 = 34;
    const bien = (a: number, b: number) => Math.abs(a - b) < 0.05, movio = k === 0 ? 0 : k % 2 ? 1 : 2;
    const celda = (i: number, q: number) => { const v = w[i][q], X = x0 + q * u, Y = y0 + i * h, lado = Math.min(u, h) - 6, r = lado * Math.sqrt(v / 60); return rec(X + 1, Y + 1, u - 4, h - 4, C.poblacion, filete) + rec(X + (u - 2) / 2 - Math.min(u - 4, r) / 2, Y + h / 2 - Math.min(h - 6, r) / 2, Math.min(u - 4, r), Math.min(h - 6, r), C.claro) + txt(X + (u - 2) / 2, Y + h / 2 + 6, corto(v), { a: "middle", w: 600 }); };
    const total = (X: number, Y: number, a: number, b: number) => txt(X, Y, corto(a), { a: "middle", w: 600, color: bien(a, b) ? C.tinta : C.real }) + txt(X, Y + 19, `debe ${b}`, { a: "middle", t: 14 });
    const d = ["Jóvenes", "Mayores", "Suma"].map((t, q) => txt(x0 + (q + 0.5) * u - 1, 20, t, { a: "middle", w: 600 })).join("") + ["Mujeres", "Hombres"].map((t, i) => txt(0, y0 + (i + 0.5) * h + 6, t, { w: 600 })).join("") + [0, 1].map((i) => celda(i, 0) + celda(i, 1) + total(x0 + 2.5 * u, y0 + (i + 0.5) * h, F[i], M[i])).join("") + txt(0, y0 + 2 * h + 22, "Suma", { w: 600 }) + [0, 1].map((q) => total(x0 + (q + 0.5) * u - 1, y0 + 2 * h + 22, Q[q], K[q])).join("");
    pon(s, W, y0 + 2 * h + 54, d);
    const base = antes[0], div = movio === 1 ? base[0] + base[1] : antes[0][0] + antes[1][0], meta = movio === 1 ? m : j;
    cuenta(c.raiz, k === 0 ? `Mujer joven: <b>20</b>` : `Mujer joven = ${fijo(base[0], 2)} × ${dato(movio === 1 ? m2 : m3, meta)} / ${fijo(div, 2)} = <b>${corto(w[0][0])}</b>`);
    const listo = bien(F[0], M[0]) && bien(Q[0], K[0]);
    nota.textContent = listo ? "Las cuatro sumas coinciden con la población." : k === 0 ? "Así salió la muestra. En rojo, las sumas que no coinciden." : movio === 1 ? "Este paso arregló el sexo. La edad todavía no coincide." : "Este paso arregló la edad y movió un poco el sexo.";
  };
  c.dibuja(pinta);
};

/** Los dos extremos según la parte que contestó. */
export const limitesRespuesta: Figura = (c) => {
  let r = 0.8, p = 65;
  const s = svg(c.raiz, "Límites del porcentaje de toda la muestra según la parte que contestó"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Contestaron", letra: "r", min: 0.1, max: 1, paso: 0.05, valor: r, formato: (v) => pct(v), alMover: (v) => { r = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Dicen que sí, de los que contestaron", letra: "p", min: 0, max: 100, paso: 1, valor: p, formato: (v) => `${v} %`, alMover: (v) => { p = v; pinta(); } });
  casos([m1, m2], [["Mayoría segura", [0.8, 65]], ["Sin conclusión", [0.6, 50]], ["Respuesta baja", [0.2, 65]]]);
  const pinta = () => {
    const a = r * p, b = a + 100 * (1 - r), W = s.ancho(), X = (v: number) => (v / 100) * W;
    const d = txt(0, 14, "Toda la muestra", { w: 600 }) + rec(0, 24, X(a), 34, C.muestra) + rec(X(a), 24, X(b) - X(a), 34, C.claro, filete) + rec(X(b), 24, W - X(b), 34, C.poblacion, filete) + leyenda(0, 86, C.muestra, `dijeron que sí, ${corto(a)} %`) + leyenda(0, 110, C.claro, `no contestaron, ${corto(100 * (1 - r))} %`) + leyenda(0, 134, C.poblacion, `dijeron que no, ${corto(100 - b)} %`) + txt(0, 172, "El valor real está aquí", { w: 600 }) + lin([0, 200], [W, 200], C.claro, 2) + rec(X(a), 192, Math.max(3, X(b) - X(a)), 16, C.estimacion) + lin([X(50), 184], [X(50), 216], C.tinta, 2) + txt(X(50), 234, "50 %", { a: "middle", t: 14 }) + txt(0, 234, "0", { t: 14 }) + txt(W, 234, "100 %", { a: "end", t: 14 });
    pon(s, W, 244, d);
    cuenta(c.raiz, `r p = ${dato(m1, fijo(r, 2))} × ${dato(m2, p)} = <b>${corto(a)}</b>`);
    nota.textContent = `Entre ${corto(a)} y ${corto(b)} %. ${a > 50 ? "Es mayoría, digan lo que digan los que faltan." : b < 50 ? "Es minoría, digan lo que digan los que faltan." : "Los que faltan podrían decidir si es mayoría."}`;
  };
  c.dibuja(pinta);
};

/** Casas que quedan sin contacto después de cada visita. */
export const visitasContacto: Figura = (c) => {
  let a = 0.52, b = 0.85, k = 4;
  const s = svg(c.raiz, "Casas sin contacto después de cada visita"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Se halla a alguien en la primera", min: 0.2, max: 0.8, paso: 0.01, valor: a, formato: (v) => pct(v), alMover: (v) => { a = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Cada visita rinde, de la anterior", min: 0.2, max: 1, paso: 0.05, valor: b, formato: (v) => pct(v), alMover: (v) => { b = v; pinta(); } });
  const m3 = mando(g, { rotulo: "Visitas", min: 1, max: 6, paso: 1, valor: k, alMover: (v) => { k = v; pinta(); } });
  casos([m1, m2, m3], [["Días y horas distintas", [0.52, 0.85, 4]], ["Siempre a la misma hora", [0.45, 0.35, 4]], ["Una sola visita", [0.52, 0.85, 1]]]);
  const pinta = () => {
    const W = s.ancho(), A = 200, iz = 40, u = (W - iz) / 6, Y = (v: number) => A - v * (A - 14); let q = 1, visitas = 0; const partes: string[] = [], bar: string[] = [];
    for (let i = 0; i < 6; i++) {
      const ci = a * b ** i, sig = q * (1 - ci), vale = i < k, X = iz + i * u;
      bar.push(rec(X + 3, Y(q), u - 6, Y(sig) - Y(q), vale ? C.estimacion : C.poblacion, filete) + rec(X + 3, Y(sig), u - 6, A - Y(sig), vale ? C.claro : C.poblacion, filete) + txt(X + u / 2, A + 20, i + 1, { a: "middle", t: 14 }));
      if (vale) { visitas += q; partes.push(i === 0 ? `(1 − ${dato(m1, fijo(a, 2))})` : `(1 − ${fijo(ci, 2)})`); }
      q = vale ? q * (1 - Number(fijo(ci, 2))) : sig;
    }
    let fin = 1; for (let i = 0; i < k; i++) fin *= 1 - Number(fijo(a * b ** i, 2));
    pon(s, W, A + 94, [0, 0.5, 1].map((v) => txt(iz - 6, Y(v) + (v === 1 ? 8 : 5), pct(v), { a: "end", t: 13 }) + lin([iz, Y(v)], [W, Y(v)], C.claro, 1)).join("") + bar.join("") + lin([iz, A], [W, A], C.tinta, 1.5) + txt((iz + W) / 2, A + 40, "visita", { a: "middle", t: 14 }) + leyenda(0, A + 66, C.estimacion, "se halló a alguien en esa visita") + leyenda(0, A + 90, C.claro, "siguen sin contacto"), { izq: iz });
    cuenta(c.raiz, `= ${partes.join(" × ")} = <b>${fijo(fin, 3)}</b>`);
    nota.textContent = `Quedan sin contacto ${pct(fin)} de las casas. De cada 100 casas salen ${fijo(100 * visitas, 0)} visitas.`;
  };
  c.dibuja(pinta);
};

/** Dos grupos con distinta tasa de respuesta, sin corregir y corregidos. */
export const propensionRespuesta: Figura = (c) => {
  let a = 0.8, b = 0.4, q = 80;
  const s = svg(c.raiz, "Respuesta de casas y edificios, y resultado con y sin corrección"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Contestan en las casas", min: 0.1, max: 1, paso: 0.05, valor: a, formato: (v) => pct(v), alMover: (v) => { a = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Contestan en los edificios", min: 0.1, max: 1, paso: 0.05, valor: b, formato: (v) => pct(v), alMover: (v) => { b = v; pinta(); } });
  const m3 = mando(g, { rotulo: "Internet en los edificios", min: 0, max: 100, paso: 5, valor: q, formato: (v) => `${v} %`, alMover: (v) => { q = v; pinta(); } });
  casos([m1, m2, m3], [["El ejemplo", [0.8, 0.4, 80]], ["No se relaciona con internet", [0.8, 0.4, 40]], ["Contestan parejo", [0.6, 0.6, 80]]]);
  const pinta = () => {
    const sin = (a * 40 + b * q) / (a + b), con = 20 + q / 2, W = s.ancho(), u = W / 25, r = Math.min(6, u * 0.36);
    const grupo = (y: number, t: string, f: number) => rotulo(W, y, t, `cada una pesa ${corto(50 / f)}`) + Array.from({ length: 50 }, (_, i) => circ(((i % 25) + 0.5) * u, y + 8 + Math.floor(i / 25) * 16, r, i < Math.round(50 * f) ? C.muestra : C.poblacion, TINTA)).join("");
    pon(s, W, 262, grupo(24, "Casas", a) + grupo(96, "Edificios", b) + barra(W, 172, sin, 100, "Sin corregir", `${corto(sin)} %`, C.claro) + barra(W, 230, con, 100, "Corregido", `${corto(con)} %`, C.estimacion));
    cuenta(c.raiz, `Peso de un edificio = 50 / ${dato(m2, fijo(b, 2))} = <b>${corto(50 / b)}</b>`);
    const d = Math.abs(sin - con);
    nota.textContent = d < 0.05 ? (a === b ? "Los dos grupos contestan igual, y no hay nada que corregir." : "Contestan distinto, y tienen lo mismo de internet. La corrección no mueve el resultado y desiguala los pesos.") : `La corrección mueve el resultado ${corto(d)} puntos. En las casas, el 40 % tiene internet.`;
  };
  c.dibuja(pinta);
};

/** Porcentaje por etapa y lo que se supone de los que faltan. */
export const respuestasTardias: Figura = (c) => {
  let u3 = 40, f0 = 40, falta = 400;
  const s = svg(c.raiz, "Porcentaje de cada etapa y de los que no contestaron, según lo que se suponga"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Tercera etapa", min: 0, max: 100, paso: 5, valor: u3, formato: (v) => `${v} %`, alMover: (v) => { u3 = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Lo que se supone de los que faltan", min: 0, max: 100, paso: 5, valor: f0, formato: (v) => `${v} %`, alMover: (v) => { f0 = v; pinta(); } });
  const m3 = mando(g, { rotulo: "Sin respuesta", min: 0, max: 1400, paso: 50, valor: falta, formato: num, alMover: (v) => { falta = v; pinta(); } });
  casos([m1, m2, m3], [["Como los últimos", [40, 40, 400]], ["Sigue la tendencia", [40, 30, 400]], ["Como los primeros", [40, 60, 400]]]);
  const pinta = () => {
    const n = [300, 200, 100, falta], p = [60, 50, u3, f0], T = 600 + falta, suma = 28000 + 100 * u3, res = suma / 600, tot = (suma + falta * f0) / T, W = s.ancho(), A = 190, iz = 34, L = W - iz, Y = (v: number) => A - (v / 100) * (A - 14); let x = iz;
    const d = [0, 50, 100].map((v) => txt(iz - 6, Y(v) + (v === 100 ? 9 : 5), v, { a: "end", t: 14 }) + lin([iz, Y(v)], [W, Y(v)], C.claro, 1)).join("") + n.map((q, i) => { const w = (q / T) * L, X = x; x += w; return w < 1 ? "" : rec(X + 1, Y(p[i]), Math.max(1, w - 2), A - Y(p[i]), i < 3 ? C.muestra : C.claro, i < 3 ? "" : `${TINTA} ${CORTADA}`) + (w > 15 ? txt(X + w / 2, A + 20, i < 3 ? `${i + 1}.ª` : "faltan", { a: "middle", t: 14 }) : ""); }).join("") + lin([iz, A], [W, A], C.tinta, 1.5);
    pon(s, W, A + 146, d + barra(W, A + 60, res, 100, "Solo los que contestaron", `${corto(res)} %`, C.muestra) + barra(W, A + 118, tot, 100, "Con los que faltan", `${corto(tot)} %`, C.estimacion), { ry: "% que usa el servicio", izq: iz });
    cuenta(c.raiz, `= (28000 + 100 × ${dato(m1, u3)} + ${dato(m3, falta)} × ${dato(m2, f0)}) / ${T} = <b>${fijo(tot, 1)}</b>`);
    nota.textContent = falta === 0 ? "Contestaron todos. No hace falta suponer nada." : `La barra de borde cortado es un supuesto, y pesa ${pct(falta / T)} del total. Mueve el resultado ${corto(Math.abs(tot - res))} puntos.`;
  };
  c.dibuja(pinta);
};

/** Tasa de dos barrios según dónde se hagan las visitas que quedan. */
export const esfuerzoDirigido: Figura = (c) => {
  let v = 300, q = 0;
  const s = svg(c.raiz, "Respuesta de dos barrios al terminar el campo"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Visitas que quedan", min: 0, max: 600, paso: 50, valor: v, alMover: (x) => { v = x; pinta(); } });
  const m2 = mando(g, { rotulo: "Van al barrio B", min: 0, max: 1, paso: 0.05, valor: q, formato: (x) => pct(x), alMover: (x) => { q = x; pinta(); } });
  casos([m1, m2], [["Donde es más fácil", [300, 0]], ["Mitad y mitad", [300, 0.5]], ["Donde falta", [300, 1]]]);
  const pinta = () => {
    // En A rinde 0.40 y en B 0.10 por visita, con un tope del 90 % de las casas.
    const vb = Math.round(v * q), va = v - vb, a = Math.min(180, 130 + 0.4 * va), b = Math.min(180, 60 + 0.1 * vb), W = s.ancho(), X = (n: number) => (n / 200) * W;
    const fila = (y: number, t: string, antes: number, hoy: number) => rotulo(W, y, t, pct(hoy / 200)) + rec(0, y, W, 26, C.poblacion, filete) + rec(0, y, X(antes), 26, C.muestra) + rec(X(antes), y, X(hoy) - X(antes), 26, C.estimacion);
    pon(s, W, 216, fila(24, "Barrio A, 200 casas", 130, a) + fila(88, "Barrio B, 200 casas", 60, b) + leyenda(0, 144, C.muestra, "antes de la última semana") + leyenda(0, 168, C.estimacion, "en la última semana") + txt(0, 206, "Respuesta total", { w: 600 }) + txt(W, 206, pct((a + b) / 400), { a: "end", w: 600, t: 20 }));
    cuenta(c.raiz, `Barrio B = 60 + 0.10 × ${dato(m1, v)} × ${dato(m2, fijo(q, 2))} = <b>${corto(60 + 0.1 * v * q)}</b>`);
    const d = Math.round((a - b) / 2);
    nota.textContent = `La distancia entre los barrios es de ${d} puntos. ${d > 35 ? "La tasa sube con más gente de A, y B se queda atrás." : "El total sube menos, y los dos barrios quedan más parejos."}`;
  };
  c.dibuja(pinta);
};

/** Casas sin nadie, rechazos y entrevistas. */
export const presentacionPuerta: Figura = (c) => {
  let n = 200, z = 0.2, a = 0.65;
  const s = svg(c.raiz, "Casas visitadas: sin nadie, rechazos y entrevistas"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Casas visitadas", min: 100, max: 600, paso: 50, valor: n, alMover: (v) => { n = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Sin nadie en casa", min: 0, max: 0.6, paso: 0.05, valor: z, formato: (v) => pct(v), alMover: (v) => { z = v; pinta(); } });
  const m3 = mando(g, { rotulo: "Aceptan, de los que atienden", min: 0.2, max: 1, paso: 0.05, valor: a, formato: (v) => pct(v), alMover: (v) => { a = v; pinta(); } });
  casos([m1, m2, m3], [["Todo el equipo", [200, 0.2, 0.65]], ["Como Rosa", [200, 0.2, 0.8]], ["Como Luis", [200, 0.2, 0.5]]]);
  const pinta = () => {
    const at = Math.round(n * (1 - z)), si = Math.round(at * a), W = s.ancho(), x1 = (si / n) * W, x2 = (at / n) * W;
    pon(s, W, 216, rotulo(W, 24, "Casas visitadas", num(n)) + rec(0, 24, x1, 40, C.estimacion) + rec(x1, 24, x2 - x1, 40, C.muestra) + rec(x2, 24, W - x2, 40, C.poblacion, filete) + leyenda(0, 92, C.estimacion, `aceptaron, ${si}`) + leyenda(0, 116, C.muestra, `se negaron, ${at - si}`) + leyenda(0, 140, C.poblacion, `nadie en casa, ${n - at}`) + barra(W, 184, si, at, "Cooperación", pct(si / at), C.estimacion));
    cuenta(c.raiz, `= ${dato(m1, n)} × (1 − ${dato(m2, fijo(z, 2))}) × ${dato(m3, fijo(a, 2))} = <b>${fijo(n * (1 - z) * a, 0)}</b> entrevistas`);
    nota.textContent = `Son ${si} entrevistas. ${n - at > at - si ? "Se pierden más casas por no hallar a nadie que por rechazos: primero hay que cambiar la hora." : "Se pierden más casas por rechazos que por no hallar a nadie: primero hay que trabajar la presentación."}`;
  };
  c.dibuja(pinta);
};

/** Tres respuestas sobre todos y sobre los que opinan. */
export const opcionNoSabe: Figura = (c) => {
  let n = 40, a = 60;
  const s = svg(c.raiz, "A favor, en contra y no sabe, sobre todos y sobre los que opinan"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "No sabe", min: 0, max: 80, paso: 1, valor: n, formato: (v) => `${v} %`, alMover: (v) => { n = v; pinta(); } });
  const m2 = mando(g, { rotulo: "A favor, entre los que opinan", min: 0, max: 100, paso: 1, valor: a, formato: (v) => `${v} %`, alMover: (v) => { a = v; pinta(); } });
  casos([m1, m2], [["El ejemplo", [40, 60]], ["No se ofrece la opción", [2, 51]], ["Se ofrece la opción", [18, 51]]]);
  const pinta = () => {
    const f = (a * (100 - n)) / 100, W = s.ancho(), X = (v: number) => (v / 100) * W;
    const tira = (y: number, t: string, z: string, p: number, q: number) => rotulo(W, y, t, z) + rec(0, y, X(p), 34, C.estimacion) + rec(X(p), y, X(q), 34, C.muestra) + rec(X(p + q), y, W - X(p + q), 34, C.poblacion, filete);
    pon(s, W, 214, tira(24, "Sobre todos", `${corto(f)} % a favor`, f, 100 - n - f) + tira(96, "Entre los que opinan", `${a} % a favor`, a, 100 - a) + leyenda(0, 160, C.estimacion, "a favor") + leyenda(100, 160, C.muestra, "en contra") + leyenda(0, 184, C.poblacion, "no sabe"));
    cuenta(c.raiz, `Sobre todos = ${dato(m2, a)} × (100 − ${dato(m1, n)}) / 100 = <b>${corto(f)}</b>`);
    nota.textContent = n === 0 ? "Todos opinan, y las dos cifras son la misma." : `Son los mismos datos. Con ${n} % que no sabe, las dos cifras se separan ${corto(a - f)} puntos.`;
  };
  c.dibuja(pinta);
};

/** Segundos de cada parte del cuestionario. */
export const duracionCuestionario: Figura = (c) => {
  let a = 60, b = 4, q = 0.3;
  const s = svg(c.raiz, "Minutos que toma cada parte del cuestionario"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Preguntas cerradas", min: 10, max: 200, paso: 5, valor: a, alMover: (v) => { a = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Preguntas abiertas", min: 0, max: 20, paso: 1, valor: b, alMover: (v) => { b = v; pinta(); } });
  const m3 = mando(g, { rotulo: "Tienen negocio", min: 0, max: 1, paso: 0.05, valor: q, formato: (v) => pct(v), alMover: (v) => { q = v; pinta(); } });
  casos([m1, m2, m3], [["El ejemplo", [60, 4, 0.3]], ["Diez abiertas más", [60, 14, 0.3]], ["Cuarenta pedidos más", [100, 4, 0.3]]]);
  const pinta = () => {
    const t = [a * 10, b * 45, 300 * q], T = (t[0] + t[1] + t[2]) / 60, lento = (t[0] + t[1] + 300) / 60, W = s.ancho(), max = Math.max(30, lento * 1.05), X = (v: number) => (v / max) * W; let x = 0;
    const col = [C.muestra, C.estimacion, C.claro], y = 24, tira = t.map((v, i) => { const w = X(v / 60), r = rec(x, y, w, 40, col[i], i === 2 ? filete : ""); x += w; return r; }).join("");
    const paso = max > 45 ? 15 : 10, marcas = Array.from({ length: Math.floor(max / paso) + 1 }, (_, i) => i * paso);
    pon(s, W, 214, rotulo(W, y, "Duración media", `${corto(T)} minutos`) + rec(0, y, W, 40, C.poblacion, filete) + tira + marcas.map((v) => lin([X(v), y + 40], [X(v), y + 47], C.tinta, 1.5) + txt(Math.min(W - 9, Math.max(5, X(v))), y + 64, v, { a: "middle", t: 14 })).join("") + leyenda(0, 118, C.muestra, `cerradas, ${corto(t[0] / 60)} min`) + leyenda(0, 142, C.estimacion, `abiertas, ${corto(t[1] / 60)} min`) + leyenda(0, 166, C.claro, `sobre el negocio, ${corto(t[2] / 60)} min`) + txt(0, 204, "Quien tiene negocio", { w: 600 }) + txt(W, 204, `${corto(lento)} minutos`, { a: "end", w: 600 }));
    cuenta(c.raiz, `= (${dato(m1, a)} × 10 + ${dato(m2, b)} × 45 + 20 × 15 × ${dato(m3, fijo(q, 2))}) / 60 = <b>${fijo(T, 1)}</b>`);
    nota.textContent = b === 0 ? "Sin abiertas, todo el tiempo va a las cerradas." : `Una abierta toma lo mismo que cuatro cerradas y media. Las abiertas son ${pct(b / (a + b + 20))} de las preguntas y ${pct(t[1] / 60 / T)} del tiempo.`;
  };
  c.dibuja(pinta);
};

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

/** Aciertos por saber y por suerte, y lo que queda al corregir. */
export const puntajeCorregido: Figura = (c) => {
  let b = 12, q = 6, k = 4;
  const s = svg(c.raiz, "Puntaje de una prueba de 20 preguntas, sin corregir y corregido"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Buenas", min: 0, max: 20, paso: 1, valor: b, alMover: (v) => { b = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Malas", min: 0, max: 20, paso: 1, valor: q, alMover: (v) => { q = v; pinta(); } });
  const m3 = mando(g, { rotulo: "Opciones por pregunta", min: 2, max: 6, paso: 1, valor: k, alMover: (v) => { k = v; pinta(); } });
  casos([m1, m2, m3], [["Ana", [12, 6, 4]], ["Beto", [11, 0, 4]], ["Todo al azar", [5, 15, 4]]]);
  const pinta = () => {
    const W = s.ancho(), m = Math.min(q, 20 - b), P = b - m / (k - 1), w = W / 10;
    pon(s, W, 250, txt(0, 14, "Las 20 respuestas", { w: 600 }) + Array.from({ length: 20 }, (_, i) => rec((i % 10) * w + 2, 26 + Math.floor(i / 10) * 32, w - 4, 26, i < b ? C.estimacion : i < b + m ? C.muestra : C.poblacion, TINTA)).join("") + leyenda(0, 112, C.estimacion, "buenas") + leyenda(W / 3, 112, C.muestra, "malas") + leyenda((2 * W) / 3, 112, C.poblacion, "en blanco") + barra(W, 158, b, 20, "Sin corregir", `${b}`, C.claro) + barra(W, 216, P, 20, "Corregido", fijo(P, 1), C.estimacion));
    cuenta(c.raiz, `= ${b} - ${m} / (${k} - 1) = <b>${fijo(P, 1)}</b>`);
    nota.textContent = P <= -0.05 ? "Queda debajo de cero: menos de lo que se espera de alguien que contesta todo a ciegas." : P < 0.05 ? "Eso se espera de alguien que contesta todo a ciegas: cero." : m === 0 ? "Sin errores no se descuenta nada." : `Los ${m} errores hacen pensar en ${fijo(m / (k - 1), 1)} aciertos por suerte, y se restan.`;
  };
  c.dibuja(pinta);
};

const VECINOS = ["11111", "11110", "11100", "11010", "11000", "10100", "10000", "00000"];
/** Ocho vecinos y cinco acciones: las respuestas fuera de la escalera. */
export const escalaGuttman: Figura = (c) => {
  let q = 2;
  const s = svg(c.raiz, "Ocho personas por cinco preguntas, con las respuestas fuera de orden"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Personas que no siguen el orden", min: 0, max: 4, paso: 1, valor: q, alMover: (v) => { q = v; pinta(); } });
  casos([m1], [["El ejemplo", [2]], ["Orden perfecto", [0]], ["La mitad no lo sigue", [4]]]);
  const pinta = () => {
    const W = s.ancho(), F = VECINOS.map((p, i) => { const d = i === 3 ? (q >= 1 ? "11010" : "11100") : i === 5 ? (q >= 2 ? "10100" : "11000") : i === 2 && q >= 3 ? "10110" : i === 4 && q >= 4 ? "01100" : p; return d; }), x0 = 40, w = (W - x0) / 5, h = 24;
    let E = 0;
    const cuerpo = F.map((p, i) => { const t = p.split("1").length - 1; return txt(0, 47 + i * h, i + 1, { t: 13 }) + [...p].map((z, j) => { const mal = z !== (j < t ? "1" : "0"); if (mal) E++; return rec(x0 + j * w + 2, 30 + i * h, w - 4, h - 4, z === "1" ? C.estimacion : C.poblacion, mal ? `stroke="${C.tinta}" stroke-width="4"` : TINTA); }).join(""); }).join("");
    const R = 1 - E / 40, M = [0, 1, 2, 3, 4].map((j) => F.filter((p) => p[j] === "1").length / 8).reduce((a, p) => a + Math.max(p, 1 - p), 0) / 5;
    pon(s, W, 318, ["Firmó", "Reunión", "Faena", "Organizó", "Dirigente"].map((t, j) => txt(x0 + j * w + w / 2, 14, W < 420 ? t.slice(0, 5) : t, { a: "middle", t: 13 })).join("") + cuerpo + leyenda(0, 246, C.estimacion, "sí") + leyenda(W / 5, 246, C.poblacion, "no") + txt((2 * W) / 5, 246, "borde grueso: fuera de orden", { t: 13 }) + barra(W, 288, R, 1, "Reproducibilidad", fijo(R, 2), C.estimacion) + lin([M * W, 282], [M * W, 316], "#fff", 7) + lin([M * W, 282], [M * W, 316], C.tinta, 3));
    cuenta(c.raiz, `= 1 - ${E} / 40 = <b>${fijo(R, 2)}</b>`);
    nota.textContent = E === 0 ? "Con el total de cada persona se sabe qué contestó." : `La raya marca el mínimo, ${fijo(M, 2)}: lo que sale solo. La escalera vale por lo que pasa de ahí.`;
  };
  c.dibuja(pinta);
};

const ESCALONES = ["Pariente", "Amigo", "Vecino", "Compañero", "Ciudadano", "Visitante"];
/** Aceptación acumulada en cada escalón. */
export const distanciaSocial: Figura = (c) => {
  let p = 40, a = 22, v = 8;
  const s = svg(c.raiz, "Porcentaje que acepta al grupo en cada escalón"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Llegan hasta pariente", min: 0, max: 55, paso: 1, valor: p, alMover: (z) => { p = z; pinta(); } });
  const m2 = mando(g, { rotulo: "Se quedan en amigo", min: 0, max: 30, paso: 1, valor: a, alMover: (z) => { a = z; pinta(); } });
  const m3 = mando(g, { rotulo: "Se quedan en vecino", min: 0, max: 15, paso: 1, valor: v, alMover: (z) => { v = z; pinta(); } });
  casos([m1, m2, m3], [["El ejemplo", [40, 22, 8]], ["Vecinos sí, parientes no", [10, 15, 15]], ["Casi todos aceptan", [55, 25, 8]]]);
  const pinta = () => {
    const W = s.ancho(), r = 100 - p - a - v, N = [p, a, v, r * 0.27, r * 0.23, r * 0.3], h = 44;
    let t = 0;
    const B = N.map((n, i) => { const antes = t; t += n; const y = 26 + i * h; return rotulo(W, y, ESCALONES[i], `${fijo(t, 0)} %`) + rec(0, y, W, 16, C.poblacion, filete) + rec(0, y, (t / 100) * W, 16, C.estimacion) + rec(0, y, (antes / 100) * W, 16, C.claro); }).join("");
    pon(s, W, 302, B + leyenda(0, 294, C.claro, "ya aceptaban más cerca") + leyenda(W * 0.6, 294, C.estimacion, "se suman aquí"));
    cuenta(c.raiz, `= (${p} + ${a} + ${v}) / 100 = <b>${fijo((p + a + v) / 100, 2)}</b>`);
    nota.textContent = `El ${p + a + v} % aceptaría a los recién llegados como vecinos, y el ${p} % como parientes. La caída es de ${a + v} puntos.`;
  };
  c.dibuja(pinta);
};

/** Dos perfiles sobre cuatro pares de adjetivos. */
export const diferencialSemantico: Figura = (c) => {
  let b = 1.2, j = 0.6, l = -1.5;
  const s = svg(c.raiz, "Perfil de dos instituciones en cuatro pares de adjetivos"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz), f = (v: number) => fijo(v, 1);
  const m1 = mando(g, { rotulo: "Municipio: malo, bueno", min: -3, max: 3, paso: 0.1, valor: b, formato: f, alMover: (v) => { b = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Municipio: injusto, justo", min: -3, max: 3, paso: 0.1, valor: j, formato: f, alMover: (v) => { j = v; pinta(); } });
  const m3 = mando(g, { rotulo: "Municipio: lento, rápido", min: -3, max: 3, paso: 0.1, valor: l, formato: f, alMover: (v) => { l = v; pinta(); } });
  casos([m1, m2, m3], [["El ejemplo", [1.2, 0.6, -1.5]], ["Rápido e injusto", [0.2, -2, 2]], ["Todo en el medio", [0, 0, 0]]]);
  const pinta = () => {
    const W = s.ancho(), X = (v: number) => 14 + ((v + 3) / 6) * (W - 28), Y = (i: number) => 56 + i * 52, P = [["Malo", "Bueno", b, 0.4], ["Injusto", "Justo", j, -0.8], ["Inútil", "Útil", 1.8, 2.2], ["Lento", "Rápido", l, 0.9]] as const, E = (b + j + 1.8) / 3, perfil = (k: 2 | 3, z: string, w: number) => P.slice(1).map((q, i) => lin([X(P[i][k]), Y(i)], [X(q[k]), Y(i + 1)], z, w)).join("") + P.map((q, i) => circ(X(q[k]), Y(i), 8, z, 'stroke="#fff" stroke-width="2"')).join("");
    pon(s, W, 262, [-3, -2, -1, 0, 1, 2, 3].map((v) => txt(X(v), 14, v < 0 ? `−${-v}` : v, { a: "middle", t: 13 }) + (Math.abs(v) === 3 ? "" : lin([X(v), 22], [X(v), Y(3) + 10], v ? C.poblacion : C.tinta, v ? 1.5 : 2))).join("") + P.map((q, i) => txt(0, Y(i) - 16, q[0], { w: 600, t: 14 }) + txt(W, Y(i) - 16, q[1], { a: "end", w: 600, t: 14 })).join("") + perfil(3, C.claro, 4) + perfil(2, C.estimacion, 4) + leyenda(0, 254, C.estimacion, "municipio") + leyenda(W / 2, 254, C.claro, "empresa de agua"));
    cuenta(c.raiz, `= (${f(b)} + ${f(j)} + 1.8) / 3 = <b>${fijo(E, 2)}</b>`);
    nota.textContent = l < -0.5 && E > 0.6 ? "Se ve bien evaluado y lento. Un promedio de los cuatro pares lo escondería." : Math.abs(E - 0.6) < 0.05 ? "En evaluación empatan. El perfil dice en qué se distinguen." : `En evaluación, el municipio queda ${E > 0.6 ? "por encima" : "por debajo"} de la empresa, que tiene 0.6.`;
  };
  c.dibuja(pinta);
};

/** Dos termómetros de personas con costumbres distintas. */
export const termometroSentimientos: Figura = (c) => {
  let u = 30, d = 20;
  const s = svg(c.raiz, "Notas de dos personas a dos candidatos, de 0 a 100"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Cuánto más alto puntúa Ana en todo", min: 0, max: 40, paso: 5, valor: u, alMover: (v) => { u = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Diferencia entre candidatos, Ana", min: 0, max: 30, paso: 5, valor: d, alMover: (v) => { d = v; pinta(); } });
  casos([m1, m2], [["El ejemplo", [30, 20]], ["Misma costumbre", [0, 20]], ["Ana casi no distingue", [40, 5]]]);
  const pinta = () => {
    const W = s.ancho(), Y = (v: number) => 210 - (v / 100) * 170, a0 = 30 + u, T = [["Ana", a0 + d, a0, W * 0.3], ["Beto", 50, 30, W * 0.72]] as const;
    pon(s, W, 276, [0, 50, 100].map((v) => lin([34, Y(v)], [W, Y(v)], C.poblacion, 1.5) + txt(26, Y(v) + 5, v, { a: "end", t: 13 })).join("") + T.map(([t, x, y, X]) => txt(X, 14, t, { a: "middle", w: 600 }) + rec(X - 13, Y(100), 26, Y(0) - Y(100), C.poblacion, TINTA) + lin([X, Y(x)], [X, Y(y)], C.tinta, 5) + circ(X, Y(y), 9, C.claro, TINTA) + circ(X, Y(x), 9, C.estimacion, TINTA) + txt(X + 22, Y(x) + (x - y < 8 ? -4 : 5), x, { w: 600 }) + (x === y ? "" : txt(X + 22, Y(y) + (x - y < 8 ? 14 : 5), y, {}))).join("") + leyenda(0, 240, C.estimacion, "candidato A") + leyenda(W / 2, 240, C.claro, "candidato B") + txt(0, 268, `Diferencias: Ana ${d}, Beto 20`, { w: 600, t: 14 }));
    cuenta(c.raiz, `= ${a0 + d} - ${a0} = <b>${d}</b>`);
    nota.textContent = d === 20 ? (u ? "Ana puntúa más alto en todo, y su diferencia es igual a la de Beto: la costumbre se cancela." : "Usan el termómetro igual y sienten lo mismo.") : d < 20 ? `Ana le pone ${a0 + d} a A y Beto, 50. Aun así, Beto distingue más entre los dos.` : "Ana distingue más que Beto, sin importar qué tan alto puntúa.";
  };
  c.dibuja(pinta);
};

/** La misma opinión contada con dos costumbres. */
export const estilosRespuesta: Figura = (c) => {
  let n = 48, k = 19;
  const s = svg(c.raiz, "Respuestas de dos regiones con la misma opinión y distinta costumbre"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Usan los extremos en el norte", min: 5, max: 80, paso: 1, valor: n, formato: (v) => `${v} %`, alMover: (v) => { n = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Usan los extremos en el sur", min: 5, max: 80, paso: 1, valor: k, formato: (v) => `${v} %`, alMover: (v) => { k = v; pinta(); } });
  casos([m1, m2], [["El ejemplo", [48, 19]], ["Misma costumbre", [30, 30]], ["Al revés", [20, 60]]]);
  const pinta = () => {
    const W = s.ancho(), D = (e: number) => [(20 * e) / 100, 35 - (20 * e) / 100, 65 - (65 * e) / 100, (65 * e) / 100], Z = [C.muestra, C.poblacion, C.claro, C.estimacion], fila = (y: number, t: string, e: number) => { let x = 0; return rotulo(W, y, t, `muy satisfecho: ${fijo((65 * e) / 100, 0)} %`) + D(e).map((v, i) => { const w = (v / 100) * W, r = rec(x, y, w, 34, Z[i], TINTA); x += w; return r; }).join(""); }, xb = 0.35 * W;
    pon(s, W, 262, fila(26, "Norte", n) + fila(100, "Sur", k) + lin([xb, 142], [xb, 158], C.tinta, 2) + lin([W, 142], [W, 158], C.tinta, 2) + lin([xb, 150], [W, 150], C.tinta, 2) + txt((xb + W) / 2, 176, "satisfecho o muy satisfecho: 65 %", { a: "middle", w: 600, t: 14 }) + leyenda(0, 210, Z[0], "muy insatisfecho") + leyenda(W / 2, 210, Z[1], "bajo o regular") + leyenda(0, 238, Z[2], "satisfecho") + leyenda(W / 2, 238, Z[3], "muy satisfecho"));
    cuenta(c.raiz, `= 0.65 × (${n} - ${k}) = <b>${fijo(0.65 * (n - k), 1)}</b>`);
    nota.textContent = Math.abs(n - k) < 5 ? "Con la misma costumbre, las dos regiones salen iguales, como debe ser." : `Hay ${fijo(Math.abs(0.65 * (n - k)), 0)} puntos de diferencia en "muy satisfecho", y la opinión es la misma.`;
  };
  c.dibuja(pinta);
};

/** Dos grupos de personas que sacan el mismo puntaje por razones distintas. */
export const escalaDeseabilidad: Figura = (c) => {
  let f = 20, a = 30;
  const s = svg(c.raiz, "Cien personas: quienes quieren quedar bien y quienes de verdad son así"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Quieren quedar bien", min: 0, max: 50, paso: 5, valor: f, alMover: (v) => { f = v; pinta(); } });
  const m2 = mando(g, { rotulo: "De verdad son así", min: 0, max: 50, paso: 5, valor: a, alMover: (v) => { a = v; pinta(); } });
  casos([m1, m2], [["Los dos grupos", [20, 30]], ["Solo gente considerada", [0, 30]], ["Solo quedar bien", [40, 0]]]);
  const pinta = () => {
    const W = s.ancho(), r = Math.min(9, W / 52), T = f + a, bloque = (x: number, n: number, z: (i: number) => string, w: number) => Array.from({ length: n }, (_, i) => circ(x + r + (i % w) * r * 2.2, 46 + r + Math.floor(i / w) * r * 2.2, r, z(i), TINTA)).join("");
    pon(s, W, 46 + r * 2.2 * 10 + 66, txt(0, 14, "Puntaje alto", { w: 600 }) + txt(0, 32, `${T} personas`, { t: 14 }) + txt(W * 0.54, 14, "Puntaje bajo", { w: 600 }) + txt(W * 0.54, 32, `${100 - T} personas`, { t: 14 }) + bloque(0, T, (i) => (i < f ? C.muestra : C.estimacion), 10) + bloque(W * 0.54, 100 - T, () => C.poblacion, 10) + leyenda(0, 46 + r * 2.2 * 10 + 26, C.muestra, "quieren quedar bien") + leyenda(0, 46 + r * 2.2 * 10 + 52, C.estimacion, "de verdad son así"));
    cuenta(c.raiz, T ? `= ${a} / (${f} + ${a}) = <b>${fijo(a / T, 2)}</b>` : "= 0 + 0 = <b>0</b>");
    nota.textContent = !T ? "Nadie saca alto." : a === 0 ? "Solo en este caso el puntaje alto quiere decir una sola cosa. En una encuesta no se sabe." : f === 0 ? "Todos los puntajes altos son de gente considerada. Quitarlos sería un error." : `Al quitar a los de puntaje alto se pierden ${a} personas que decían la verdad.`;
  };
  c.dibuja(pinta);
};

/** Lo que se espera al repetir la prueba a quienes salieron altos. */
export const asociacionImplicita: Figura = (c) => {
  let d = 0.65, r = 0.4;
  const s = svg(c.raiz, "Puntaje de la primera aplicación y el que se espera en la segunda"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz), f = (v: number) => fijo(v, 2);
  const m1 = mando(g, { rotulo: "Puntaje de los elegidos", min: 0, max: 1.2, paso: 0.05, valor: d, formato: f, alMover: (v) => { d = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Correlación entre aplicaciones", min: 0, max: 1, paso: 0.05, valor: r, formato: f, alMover: (v) => { r = v; pinta(); } });
  casos([m1, m2], [["El taller", [0.65, 0.4]], ["Una prueba muy estable", [0.65, 0.9]], ["Pura suerte", [0.65, 0]]]);
  const pinta = () => {
    const W = s.ancho(), x0 = W * 0.2, x1 = W * 0.8, Y = (v: number) => 200 - (v / 1.2) * 160, e = d * r;
    pon(s, W, 236, txt(x0, 14, "Primera", { a: "middle", w: 600 }) + txt(x1, 14, "Segunda", { a: "middle", w: 600 }) + lin([0, Y(0)], [W, Y(0)], C.tinta, 2) + txt(0, 220, "0: promedio de todo el grupo", { t: 13 }) + lin([x0, Y(d)], [x1, Y(d)], C.poblacion, 3, 'stroke-dasharray="6 5"') + lin([x0, Y(d)], [x1, Y(e)], C.estimacion, 5) + circ(x0, Y(d), 9, C.muestra, 'stroke="#fff" stroke-width="2"') + circ(x1, Y(e), 9, C.estimacion, 'stroke="#fff" stroke-width="2"') + txt(x0 - 16, Y(d) + 5, f(d), { a: "end", w: 600 }) + txt(x1 + 16, Y(e) + 5, f(e), { w: 600 }));
    cuenta(c.raiz, `= ${f(d)} × ${f(r)} = <b>${f(e)}</b>`);
    nota.textContent = d - e < 0.1 ? "Casi no baja solo: un cambio grande ya diría algo." : `Baja ${f(d - e)} sin que nadie haga nada. Eso se vería también después de un taller inútil.`;
  };
  c.dibuja(pinta);
};

/** Lo que se aprueba y lo que se imagina que aprueban los demás. */
export const normasSociales: Figura = (c) => {
  let v = 78, k = 45;
  const s = svg(c.raiz, "Cien personas que aprueban de verdad y cien imaginadas"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz), f = (z: number) => `${z} %`;
  const m1 = mando(g, { rotulo: "Aprueba de verdad", min: 0, max: 100, paso: 1, valor: v, formato: f, alMover: (z) => { v = z; pinta(); } });
  const m2 = mando(g, { rotulo: "Se cree que aprueba", min: 0, max: 100, paso: 1, valor: k, formato: f, alMover: (z) => { k = z; pinta(); } });
  casos([m1, m2], [["Permiso por paternidad", [78, 45]], ["La gente acierta", [60, 58]], ["Se cree que es mayoría", [30, 65]]]);
  const pinta = () => {
    const W = s.ancho(), w = (W * 0.46) / 10, h = 16, grilla = (x: number, n: number, z: string) => Array.from({ length: 100 }, (_, i) => rec(x + (i % 10) * w, 44 + Math.floor(i / 10) * h, w - 3, h - 3, 99 - i < n ? z : C.poblacion)).join("");
    pon(s, W, 222, txt(0, 14, "Aprueba", { w: 600 }) + txt(0, 34, f(v), { t: 14 }) + grilla(0, v, C.estimacion) + txt(W * 0.54, 14, "Se cree que aprueba", { w: 600, t: 14 }) + txt(W * 0.54, 34, f(k), { t: 14 }) + grilla(W * 0.54, k, C.claro));
    cuenta(c.raiz, `= ${v} - ${k} = <b>${v - k}</b>`);
    nota.textContent = v < 50 ? "La mayoría no aprueba. Comunicar esta cifra desanimaría." : v - k > 10 ? `La gente imagina ${v - k} puntos menos de apoyo del que hay. Decirles la cifra puede ayudar.` : k - v > 10 ? "La gente cree que hay más apoyo del que hay." : "La gente acierta. Si no actúa, la razón es otra.";
  };
  c.dibuja(pinta);
};

/** Confianza en cuatro situaciones, antes y después. */
export const autoeficacia: Figura = (c) => {
  let a = 95, b = 80, d = 50, e = 15;
  const s = svg(c.raiz, "Confianza en cuatro situaciones, antes y después del taller"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Con tiempo y recibos", min: 0, max: 100, paso: 5, valor: a, alMover: (v) => { a = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Con ingresos variables", min: 0, max: 100, paso: 5, valor: b, alMover: (v) => { b = v; pinta(); } });
  const m3 = mando(g, { rotulo: "Sin apoyo de la pareja", min: 0, max: 100, paso: 5, valor: d, alMover: (v) => { d = v; pinta(); } });
  const m4 = mando(g, { rotulo: "Mes con enfermedad", min: 0, max: 100, paso: 5, valor: e, alMover: (v) => { e = v; pinta(); } });
  casos([m1, m2, m3, m4], [["El taller", [95, 80, 50, 15]], ["Sirvió en lo difícil", [80, 65, 60, 55]], ["Todos en 100", [100, 100, 100, 100]]]);
  const pinta = () => {
    const W = s.ancho(), V = [a, b, d, e], A = [70, 40, 25, 10], T = ["Con tiempo y recibos", "Con ingresos variables", "Sin apoyo de la pareja", "Mes con enfermedad"], m = (a + b + d + e) / 4, x = (v: number) => 10 + (v / 100) * (W - 20);
    pon(s, W, 258, T.map((t, i) => { const y = 38 + i * 52; return txt(0, y - 18, t, { w: 600, t: 14 }) + txt(W, y - 18, `${A[i]} a ${V[i]}`, { a: "end", w: 600, t: 14 }) + lin([x(0), y], [x(100), y], C.poblacion, 6) + lin([x(A[i]), y], [x(V[i]), y], C.tinta, 3) + circ(x(A[i]), y, 8, C.claro, TINTA) + circ(x(V[i]), y, 8, C.estimacion, TINTA); }).join("") + leyenda(0, 246, C.claro, "antes") + leyenda(W / 2, 246, C.estimacion, "después"));
    cuenta(c.raiz, `= (${V.join(" + ")}) / 4 = <b>${fijo(m, 1)}</b>`);
    nota.textContent = V.every((v) => v === 100) ? "Nadie se distingue: faltan obstáculos más difíciles." : e - 10 < 10 && m - 36.25 > 10 ? "El promedio sube y la situación más dura casi no se mueve." : `Pasó de 36.3 a ${fijo(m, 1)}.`;
  };
  c.dibuja(pinta);
};

/** Dos escalas alineadas y el lugar del centro. */
export const izquierdaDerecha: Figura = (c) => {
  let x = 5;
  const s = svg(c.raiz, "Escala de 1 a 10 y escala de 0 a 10, una sobre otra"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Nota de 1 a 10", min: 1, max: 10, paso: 0.1, valor: x, formato: (v) => fijo(v, 1), alMover: (v) => { x = v; pinta(); } });
  casos([m1], [["Marca 5", [5]], ["La mitad exacta", [5.5]], ["Promedio de 5.4", [5.4]]]);
  const pinta = () => {
    const W = s.ancho(), y = (10 / 9) * (x - 1), X = (v: number) => 14 + (v / 10) * (W - 28), P = X(y), c0 = X(5), regla = (Y: number, t: string, n: number, d: number, arriba: boolean) => txt(0, arriba ? 14 : 214, t, { w: 600 }) + lin([X(0), Y], [X(10), Y], C.tinta, 3) + Array.from({ length: n }, (_, i) => { const z = X((i * 10) / (n - 1)); return lin([z, Y - 7], [z, Y + 7], C.tinta, 2) + txt(z, arriba ? Y - 14 : Y + 24, i + d, { a: "middle", t: 13 }); }).join("");
    pon(s, W, 224, lin([c0, 62], [c0, 150], C.claro, 12) + regla(62, "De 1 a 10", 10, 1, true) + regla(150, "De 0 a 10", 11, 0, false) + lin([P, 62], [P, 150], C.estimacion, 4) + circ(P, 62, 8, C.estimacion, TINTA) + circ(P, 150, 8, C.estimacion, TINTA) + txt(c0 > W - 130 ? c0 - 12 : c0 + 14, 112, "mitad", { t: 13 }));
    cuenta(c.raiz, `= 10 / 9 × (${fijo(x, 1)} - 1) = <b>${fijo(y, 2)}</b>`);
    nota.textContent = Math.abs(x - 5) < 0.01 ? "Quien marca 5 para decir \"centro\" queda a la izquierda de la mitad." : Math.abs(x - 5.5) < 0.01 ? "La mitad cae entre el 5 y el 6, donde no hay número para marcar." : y < 5 ? "Queda a la izquierda de la mitad." : "Queda a la derecha de la mitad.";
  };
  c.dibuja(pinta);
};

/** Caritas de triste a feliz y el puntaje de la elegida. */
export const escalasNinos: Figura = (c) => {
  let j = 4, k = 5;
  const s = svg(c.raiz, "Fila de caritas, con la elegida en azul"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Carita elegida", min: 1, max: 7, paso: 1, valor: j, alMover: (v) => { j = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Cuántas caritas", min: 3, max: 7, paso: 1, valor: k, alMover: (v) => { k = v; pinta(); } });
  casos([m1, m2], [["El ejemplo", [4, 5]], ["La primera", [1, 5]], ["Tres caritas", [2, 3]]]);
  const pinta = () => {
    const W = s.ancho(), e = Math.min(j, k), w = W / k, r = Math.min(30, w / 2 - 4), p = (100 * (e - 1)) / (k - 1), y = 50;
    pon(s, W, 200, Array.from({ length: k }, (_, i) => { const x = i * w + w / 2, f = (i / (k - 1)) * 2 - 1, si = i + 1 === e, z = si ? "#fff" : C.tinta, yb = y + r * 0.35; return circ(x, y, r, si ? C.estimacion : "#fff", TINTA) + circ(x - r * 0.35, y - r * 0.25, r * 0.1, z) + circ(x + r * 0.35, y - r * 0.25, r * 0.1, z) + `<path d="M${x - r * 0.45} ${yb - f * r * 0.18} Q${x} ${yb + f * r * 0.5} ${x + r * 0.45} ${yb - f * r * 0.18}" fill="none" stroke="${z}" stroke-width="2.5"/>` + txt(x, y + r + 20, i + 1, { a: "middle", w: si ? 600 : 400, t: 14 }); }).join("") + barra(W, 160, p, 100, "Puntaje", `${fijo(p, 1)} de 100`, C.estimacion));
    cuenta(c.raiz, `= 100 × (${e} - 1) / (${k} - 1) = <b>${fijo(p, 1)}</b>`);
    nota.textContent = e === 1 ? "La primera vale 0, sin importar cuántas haya." : e === k ? "La última vale 100, sin importar cuántas haya." : `De la primera a la última hay ${k - 1} pasos, y se avanzaron ${e - 1}.`;
  };
  c.dibuja(pinta);
};

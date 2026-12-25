import { azar, fijo, num } from "../comun/numeros";
import { C, casos, circ, cuenta, dato, dice, elige, el, filete, lin, mando, rec, real, svg, txt, type Figura } from "./kit";
import { conNotas } from "./notas";

const CORTADA = 'stroke-dasharray="7 6"';
const pct = (v: number, d = 0) => `${fijo(100 * v, d)} %`;
const tope = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
type Lienzo = ReturnType<typeof svg>;
const pon = (s: Lienzo, W: number, H: number, d: string, o: Parameters<typeof conNotas>[3]) => { const N = conNotas(W, H, d, o); s.pon(N.W, N.H, N.s); };
const rotulo = (W: number, y: number, t: string, z: string) => txt(0, y - 8, t, { w: 600 }) + txt(W, y - 8, z, { a: "end", w: 600 });
/** Barra de 0 a 1 con su rótulo y su cifra arriba. */
const barra = (W: number, y: number, v: number, t: string, z: string, color: string) => rotulo(W, y, t, z) + rec(0, y, W, 22, C.poblacion, filete) + rec(0, y, W * tope(v, 0, 1), 22, color);
/** Un punto con su margen, sobre una franja de alto fijo. */
const margen = (X: (v: number) => number, y: number, v: number, m: number, color: string) => rec(X(v - m), y, Math.max(3, X(v + m) - X(v - m)), 18, color, filete) + circ(X(v), y + 9, 6, C.muestra, 'stroke="#fff" stroke-width="2"');

/** Lo que se ve en cada modo y lo que pasa con el promedio al cambiar la mezcla. */
export const separarModo: Figura = (c) => {
  const T = 10;
  let S = 2, M = 4, w = 0.4;
  const s = svg(c.raiz, "Porcentaje de cada grupo según su modo, y el promedio de la encuesta mixta"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Por ser otras personas, en puntos", letra: "S", min: 0, max: 8, paso: 1, valor: S, alMover: (v) => { S = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Por el medio, en puntos", letra: "M", min: 0, max: 8, paso: 1, valor: M, alMover: (v) => { M = v; pinta(); } });
  const m3 = mando(g, { rotulo: "Contesta por internet", min: 0.05, max: 0.95, paso: 0.05, valor: w, formato: (v) => pct(v), alMover: (v) => { w = v; pinta(); } });
  casos([m1, m2, m3], [["Este año", [2, 4, 0.4]], ["El próximo, más internet", [2, 4, 0.8]], ["Solo personas distintas", [6, 0, 0.4]]]);
  const pinta = () => {
    const t = T - w * S, i = t + S, W = s.ancho(), X = (v: number) => (v / 26) * W, y2 = 142;
    const d = rotulo(W, 22, "Contestaron por teléfono", `${fijo(t, 1)} %`) + rec(0, 22, X(t), 24, C.muestra) + rotulo(W, 82, "Contestaron por internet", `${fijo(i + M, 1)} %`) + rec(0, 82, X(i), 24, C.muestra) + (M ? rec(X(i), 82, X(M), 24, C.claro, filete) : "")
      + rotulo(W, y2, "Toda la encuesta", `${fijo(T + w * M, 1)} %`) + rec(0, y2, X(T + w * M), 24, C.estimacion) + lin([X(T), y2 - 4], [X(T), y2 + 30], C.tinta, 3, CORTADA);
    pon(s, W, y2 + 32, d, { abajo: [{ q: [X(T), y2 + 32], t: "si todos fueran por teléfono" }] });
    cuenta(c.raiz, `= ${dato(m1, S)} + ${dato(m2, M)} = <b>${S + M}</b>`);
    nota.textContent = `Entre los dos modos se ven ${S + M} puntos. ${M ? `En azul claro, los ${M} que agrega el medio.` : "El medio no agrega nada."} ${M ? `La encuesta completa sale ${fijo(w * M, 1)} puntos más alta que por teléfono, y sube con la parte de internet aunque nadie cambie de opinión.` : "La mezcla no mueve el promedio."}`;
  };
  c.dibuja(pinta);
};

/** El costo de una entrevista lograda, con y sin incentivo. */
export const incentivos: Figura = (c) => {
  let gc = 12, i = 5, r0 = 0.3, r = 0.4, cu = "antes";
  const s = svg(c.raiz, "Costo de cada entrevista lograda, sin incentivo y con incentivo"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  elige(c.raiz, [["antes", "A todos, antes"], ["despues", "Al terminar"]], cu, (v) => { cu = v; pinta(); });
  const m1 = mando(g, { rotulo: "Costo de cada contacto, en soles", letra: "g", min: 2, max: 60, paso: 1, valor: gc, alMover: (v) => { gc = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Incentivo, en soles", letra: "i", min: 1, max: 30, paso: 1, valor: i, alMover: (v) => { i = v; pinta(); } });
  const m3 = mando(g, { rotulo: "Contesta sin incentivo", min: 0.05, max: 0.95, paso: 0.01, valor: r0, formato: (v) => pct(v), alMover: (v) => { r0 = v; pinta(); } });
  const m4 = mando(g, { rotulo: "Contesta con incentivo", letra: "r", min: 0.05, max: 0.95, paso: 0.01, valor: r, formato: (v) => pct(v), alMover: (v) => { r = v; pinta(); } });
  casos([m1, m2, m3, m4], [["Caso del ejemplo", [12, 5, 0.3, 0.4]], ["Llegar cuesta caro", [50, 5, 0.3, 0.4]], ["Contacto barato", [2, 5, 0.3, 0.4]]]);
  const pinta = () => {
    const a = gc / r0, base = gc / r, inc = cu === "antes" ? i / r : i, b = base + inc, W = s.ancho(), k = W / Math.max(a, b);
    const d = rotulo(W, 22, "Sin incentivo", `S/ ${fijo(a, 2)}`) + rec(0, 22, a * k, 30, C.muestra) + rotulo(W, 88, "Con incentivo", `S/ ${fijo(b, 2)}`) + rec(0, 88, base * k, 30, C.muestra) + rec(base * k, 88, inc * k, 30, C.claro, filete);
    pon(s, W, 120, d, { abajo: [{ q: [(base + inc / 2) * k, 120], t: "incentivos repartidos" }] });
    cuenta(c.raiz, cu === "antes" ? `= (${dato(m1, gc)} + ${dato(m2, i)}) / ${dato(m4, fijo(r, 2))} = <b>${fijo(b, 2)}</b>` : `= ${dato(m1, gc)} / ${dato(m4, fijo(r, 2))} + ${dato(m2, i)} = <b>${fijo(b, 2)}</b>`);
    const falta = cu === "antes" ? (gc + i) / a : a > i ? gc / (a - i) : Infinity;
    nota.textContent = `${Math.abs(a - b) < 0.005 ? "Cuesta lo mismo con incentivo y sin él." : b < a ? `Con incentivo, cada entrevista sale ${fijo(a - b, 2)} soles más barata.` : `Con incentivo, cada entrevista sale ${fijo(b - a, 2)} soles más cara.`} ${falta <= 1 ? `Empatan si con incentivo contesta el ${pct(falta, 1)}.` : "Ni contestando todos llegaría a empatar."}`;
  };
  c.dibuja(pinta);
};

/** Cien invitados: quiénes empiezan y quiénes terminan. */
export const encuestaMensajes: Figura = (c) => {
  let a = 0.6, k = 0.92;
  const s = svg(c.raiz, "Cien personas invitadas, las que empiezan y las que terminan"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Empiezan", letra: "s", min: 0.05, max: 1, paso: 0.01, valor: a, formato: (v) => pct(v), alMover: (v) => { a = v; pinta(); } });
  const m2 = mando(g, { rotulo: "De ellas, terminan", letra: "k", min: 0.05, max: 1, paso: 0.01, valor: k, formato: (v) => pct(v), alMover: (v) => { k = v; pinta(); } });
  casos([m1, m2], [["WhatsApp, en Colombia", [0.6, 0.92]], ["Llamada grabada", [0.55, 0.77]], ["Mensaje de texto", [0.33, 0.82]]]);
  const pinta = () => {
    const W = s.ancho(), u = W / 20, h = Math.min(u, 26), A = Math.round(100 * a), B = Math.round(100 * a * k), y = 5 * h + 42;
    const d = Array.from({ length: 100 }, (_, i) => circ((Math.floor(i / 5) + 0.5) * u, ((i % 5) + 0.5) * h, h * 0.36, i < B ? C.muestra : i < A ? C.claro : C.poblacion, `stroke="${C.tinta}" stroke-width="1.4"`)).join("") + barra(W, y, a * k, "Respuesta", pct(a * k, 1), C.estimacion);
    pon(s, W, y + 24, d, { arriba: [A - B > 1 && { q: [((A + B) / 10) * u, 2], t: "empezaron y no terminaron" }] });
    cuenta(c.raiz, `= ${dato(m1, fijo(a, 2))} × ${dato(m2, fijo(k, 2))} = <b>${fijo(a * k, 3)}</b>`);
    nota.textContent = `De cada 100 personas invitadas empiezan ${A} y terminan ${B}. Para tener 600 respuestas hay que invitar a ${num(Math.ceil(600 / (a * k) - 1e-9))}. Quien no está en la lista no aparece aquí.`;
  };
  c.dibuja(pinta);
};

/** Tiempos de trescientas personas y el límite que se elija. */
export const respuestasApuradas: Figura = (c) => {
  const r = azar(77), z = () => Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(2 * Math.PI * r());
  // Tiempos inventados: 280 personas que leen y 20 que no. Cada una dice si está satisfecha.
  const P = [...Array.from({ length: 280 }, () => ({ t: 12 * Math.exp(0.33 * z()), y: r() < 0.62 ? 1 : 0 })), ...Array.from({ length: 20 }, () => ({ t: 2 + 3 * r(), y: r() < 0.5 ? 1 : 0 }))];
  const o = P.map((p) => p.t).sort((a, b) => a - b), med = Math.round(5 * (o[149] + o[150])) / 10, parte = (q: typeof P) => q.reduce((a, p) => a + p.y, 0) / q.length;
  let k = 0.5;
  const s = svg(c.raiz, "Minutos que tardaron trescientas personas y el límite elegido"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Límite, como parte de la mediana", letra: "k", min: 0.2, max: 0.9, paso: 0.05, valor: k, formato: (v) => fijo(v, 2), alMover: (v) => { k = v; pinta(); } });
  casos([m1], [["La mitad", [0.5]], ["30 % menos", [0.7]], ["Muy estricto", [0.9]]]);
  const pinta = () => {
    const u = k * med, W = s.ancho(), n = 30, a = W / n, H = 150, H0 = Array(n).fill(0) as number[];
    for (const p of P) H0[Math.min(n - 1, Math.floor(p.t))]++;
    const mx = Math.max(...H0), Y = (v: number) => H - (v / mx) * (H - 6), X = (t: number) => t * a, y = H + 74, quedan = P.filter((p) => p.t >= u), fuera = P.length - quedan.length;
    const d = H0.map((v, i) => rec(i * a + 1, Y(v), a - 2, H - Y(v), i + 1 <= u ? C.muestra : C.poblacion, `stroke="${C.tinta}" stroke-width="1.4"`)).join("") + lin([0, H], [W, H], C.tinta, 1.5) + lin([X(u), 0], [X(u), H], C.estimacion, 5) + lin([X(med), 0], [X(med), H], C.tinta, 2.4, CORTADA) + [0, 10, 20].map((v) => txt(X(v), H + 20, v, { a: v ? "middle" : "start", t: 14 })).join("") + txt(W, H + 20, "30 o más", { a: "end", t: 14 }) + txt(W / 2, H + 42, "minutos", { a: "middle", t: 14 })
      + barra(W, y, parte(P), "Satisfechos, con todos", pct(parte(P), 1), C.claro) + barra(W, y + 54, parte(quedan), "Satisfechos, sin los marcados", pct(parte(quedan), 1), C.estimacion);
    pon(s, W, y + 78, d, { arriba: [{ q: [X(u), 0], t: "límite" }, { q: [X(med), 0], t: "mediana" }] });
    cuenta(c.raiz, `= ${dato(m1, fijo(k, 2))} × ${fijo(med, 1)} = <b>${fijo(u, 2)}</b>`);
    nota.textContent = `Quedan marcadas ${fuera} de 300 personas (${pct(fuera / 300, 1)}). Sin ellas, el resultado cambia ${fijo(100 * Math.abs(parte(quedan) - parte(P)), 1)} puntos. ${k > 0.6 ? "Con un límite así también se marca a gente que solo lee rápido." : ""}`;
  };
  c.dibuja(pinta);
};

/** Dos grupos que siguen en distinta proporción. */
export const perdidasPanel: Figura = (c) => {
  let p = 0.5, q = 0.9;
  const s = svg(c.raiz, "Jóvenes y mayores que siguen en el panel, y el empleo con y sin pesos"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Jóvenes que siguen", letra: "p", min: 0.1, max: 1, paso: 0.05, valor: p, formato: (v) => pct(v), alMover: (v) => { p = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Mayores de 30 que siguen", min: 0.1, max: 1, paso: 0.05, valor: q, formato: (v) => pct(v), alMover: (v) => { q = v; pinta(); } });
  casos([m1, m2], [["Caso del ejemplo", [0.5, 0.9]], ["Se pierden por igual", [0.7, 0.7]], ["Casi no quedan jóvenes", [0.1, 0.9]]]);
  const pinta = () => {
    const W = s.ancho(), u = W / 25, h = Math.min(u, 22), sin = (0.4 * p * 0.4 + 0.6 * q * 0.7) / (0.4 * p + 0.6 * q), y = 4 * h + 70, X = (v: number) => ((v - 0.4) / 0.3) * W;
    // Cien puntos por mil personas: diez columnas de jóvenes y quince de mayores.
    const d = Array.from({ length: 100 }, (_, i) => { const col = Math.floor(i / 4), joven = i < 40, sigue = joven ? i < Math.round(40 * p) : i - 40 < Math.round(60 * q); return circ((col + 0.5) * u, 24 + ((i % 4) + 0.5) * h, h * 0.36, sigue ? C.muestra : C.poblacion, `stroke="${C.tinta}" stroke-width="1.4"`); }).join("") + lin([10 * u, 20], [10 * u, 28 + 4 * h], C.tinta, 2.4) + txt(0, 14, "Jóvenes", { w: 600 }) + txt(10 * u + 8, 14, "Mayores de 30", { w: 600 })
      + txt(0, y, "Porcentaje que trabaja", { w: 600 }) + lin([0, y + 48], [W, y + 48], C.tinta, 1.5) + real([X(0.58), y + 14], [X(0.58), y + 56], 4) + circ(tope(X(sin), 8, W - 8), y + 34, 8, C.estimacion, 'stroke="#fff" stroke-width="2"') + [0.4, 0.5, 0.6, 0.7].map((v) => txt(X(v), y + 70, num(100 * v), { a: v === 0.4 ? "start" : v === 0.7 ? "end" : "middle", t: 14 })).join("");
    pon(s, W, y + 74, d, { abajo: [{ q: [X(0.58), y + 74], t: "el real, y con pesos" }] });
    cuenta(c.raiz, `= 1 / ${dato(m1, fijo(p, 2))} = <b>${fijo(1 / p, 2)}</b>`);
    nota.textContent = `Cada punto son 10 personas, y en negro van las que siguen. Sin corregir, el empleo sale ${pct(sin, 1)}; el real es 58.0 %. Cada joven que sigue pesa ${fijo(1 / p, 2)} y cada mayor, ${fijo(1 / q, 2)}. ${p === q ? "Se perdió igual de los dos lados, y la cifra no se desvía." : ""}`;
  };
  c.dibuja(pinta);
};

/** Una persona, dos personajes y su posición entre ellos. */
export const vinetas: Figura = (c) => {
  let y = 3, a = 1, b = 2;
  const s = svg(c.raiz, "Notas que pone una persona a dos personajes y a sí misma, y su posición"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Se pone a sí misma", min: 1, max: 5, paso: 1, valor: y, alMover: (v) => { y = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Le pone a Rosa", min: 1, max: 5, paso: 1, valor: a, alMover: (v) => { a = v; pinta(); } });
  const m3 = mando(g, { rotulo: "Le pone a Jorge", min: 1, max: 5, paso: 1, valor: b, alMover: (v) => { b = v; pinta(); } });
  casos([m1, m2, m3], [["Alicia", [3, 1, 2]], ["Bruno", [3, 3, 5]], ["En el medio", [3, 2, 4]]]);
  const pinta = () => {
    const W = s.ancho(), X = (v: number) => 14 + ((v - 1) / 4) * (W - 28), men = (a < y ? 1 : 0) + (b < y ? 1 : 0), ig = (a === y ? 1 : 0) + (b === y ? 1 : 0), k = 1 + 2 * men + ig, mal = a >= b;
    const regla = (yy: number) => lin([X(1), yy], [X(5), yy], C.tinta, 2) + [1, 2, 3, 4, 5].map((v) => lin([X(v), yy - 6], [X(v), yy + 6], C.tinta, 2)).join("");
    const fila = (yy: number, t: string, v: number, f: string) => txt(0, yy - 18, t, { w: 600 }) + regla(yy) + circ(X(v), yy, 10, f, filete);
    const d = fila(34, "Rosa, sin a quién reclamar", a, C.poblacion) + fila(92, "Jorge, junta firmas", b, C.poblacion) + fila(150, "La persona", y, C.muestra) + [1, 2, 3, 4, 5].map((v) => txt(X(v), 182, v, { a: "middle", t: 14 })).join("")
      + txt(0, 222, "Posición entre los personajes", { w: 600 }) + (mal ? txt(0, 252, "No se puede ubicar con claridad") : Array.from({ length: 5 }, (_, i) => rec((i * W) / 5 + 2, 232, W / 5 - 4, 30, i + 1 === k ? C.estimacion : C.poblacion, filete) + txt(((i + 0.5) * W) / 5, 252, i + 1, { a: "middle", w: 600, color: i + 1 === k ? "#fff" : C.tinta })).join(""));
    pon(s, W, 266, d, {});
    cuenta(c.raiz, mal ? "" : `= 1 + 2 × ${men} + ${ig} = <b>${k}</b>`);
    nota.textContent = mal ? "Le puso a Rosa tanto o más que a Jorge. No vio a los personajes en el orden previsto, y su caso se trata aparte." : `Se puso ${y}. ${k === 1 ? "Queda por debajo de los dos personajes." : k === 2 ? "Empata con Rosa." : k === 3 ? "Queda entre los dos." : k === 4 ? "Empata con Jorge." : "Queda por encima de los dos."} Mueve sus notas para Rosa y Jorge: su 3 puede valer cosas distintas.`;
    if (!mal && y !== 3) nota.textContent = nota.textContent.replace("su 3 puede", `su ${y} puede`);
  };
  c.dibuja(pinta);
};

/** De las viviendas visitadas a las entrevistas con los dos permisos. */
export const entrevistaMenores: Figura = (c) => {
  let v = 1000, h = 0.35, p = 0.8, a = 0.9;
  const s = svg(c.raiz, "Viviendas visitadas, con un menor, con permiso del adulto y con el sí del menor"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Viviendas visitadas", letra: "v", min: 100, max: 3000, paso: 100, valor: v, formato: (q) => num(q), alMover: (q) => { v = q; pinta(); } });
  const m2 = mando(g, { rotulo: "Vive un menor de esa edad", letra: "h", min: 0.05, max: 0.8, paso: 0.05, valor: h, formato: (q) => pct(q), alMover: (q) => { h = q; pinta(); } });
  const m3 = mando(g, { rotulo: "El adulto da permiso", letra: "p", min: 0.1, max: 1, paso: 0.05, valor: p, formato: (q) => pct(q), alMover: (q) => { p = q; pinta(); } });
  const m4 = mando(g, { rotulo: "El menor acepta", letra: "a", min: 0.1, max: 1, paso: 0.05, valor: a, formato: (q) => pct(q), alMover: (q) => { a = q; pinta(); } });
  casos([m1, m2, m3, m4], [["Caso del ejemplo", [1000, 0.35, 0.8, 0.9]], ["Colegio, permiso en papel", [1000, 0.8, 0.4, 0.9]], ["Adolescentes que se niegan", [1000, 0.35, 0.8, 0.5]]]);
  const pinta = () => {
    const W = s.ancho(), F: [string, number, string][] = [["Viviendas visitadas", 1, C.poblacion], ["Con un menor de esa edad", h, C.claro], ["Con permiso del adulto", h * p, C.estimacion], ["Con los dos permisos", h * p * a, C.muestra]];
    const d = F.map(([t, q, f], i) => rotulo(W, 22 + i * 52, t, num(Math.round(v * q))) + rec(0, 22 + i * 52, Math.max(2, W * q), 24, f, filete)).join("");
    pon(s, W, 206, d, {});
    cuenta(c.raiz, `= ${dato(m1, v)} × ${dato(m2, fijo(h, 2))} × ${dato(m3, fijo(p, 2))} × ${dato(m4, fijo(a, 2))} = <b>${fijo(v * h * p * a, 1)}</b>`);
    const no = v * h * p * (1 - a);
    nota.textContent = `Salen unas ${num(Math.round(v * h * p * a))} entrevistas. ${no >= 0.5 ? `Unos ${num(Math.round(no))} menores dijeron que no, con el permiso del adulto ya dado. Con ellos no hay entrevista.` : "Todos los menores aceptaron."}`;
  };
  c.dibuja(pinta);
};

/** Qué hace falta según lo que se guarda, lo que se pregunta y la edad. */
export const datosPersonales: Figura = (c) => {
  let id = "si", tema = "sensible", edad = "adulto";
  const s = svg(c.raiz, "Cuidados que necesita la encuesta"), nota = dice(c.raiz);
  elige(c.raiz, [["si", "Nombre, teléfono o GPS"], ["no", "Nada que identifique"]], id, (v) => { id = v; pinta(); }, "Qué se guarda");
  elige(c.raiz, [["sensible", "Salud, ingresos o etnia"], ["otro", "Otros temas"]], tema, (v) => { tema = v; pinta(); }, "Qué se pregunta");
  elige(c.raiz, [["adulto", "18 o más"], ["medio", "14 a 17"], ["menor", "Menos de 14"]], edad, (v) => { edad = v; pinta(); }, "Edad");
  const pinta = () => {
    const si = id === "si", W = s.ancho();
    // 2: lo pide la norma. 1: no lo pide, y conviene. 0: no hace falta.
    const F: [string, number][] = [["Informar y pedir un sí claro", si ? 2 : 1], ["Consentimiento por escrito", si && tema === "sensible" ? 2 : 0], ["Permiso del padre, la madre o el tutor", edad === "adulto" ? 0 : edad === "menor" && si ? 2 : 1], ["Contacto separado de las respuestas", si ? 1 : 0], ["Aviso en 48 horas si se pierden", si && tema === "sensible" ? 2 : 0], ["Revisar que nadie sea reconocible", 1]];
    const d = F.map(([t, n], i) => rec(1, 4 + i * 36, 22, 22, n === 2 ? C.muestra : n === 1 ? C.claro : C.poblacion, filete) + txt(34, 21 + i * 36, t, { w: n ? 600 : 400 })).join("");
    pon(s, W, 214, d, {});
    nota.textContent = `En negro, lo que pide la norma. En azul claro, lo que conviene. En blanco, lo que no hace falta. ${!si ? "Si de verdad nada identifica a la persona, no son datos personales. Igual se le pide permiso, por respeto." : edad === "medio" ? "De 14 a 17 años pueden consentir ellos mismos, y en una encuesta conviene sumar el permiso del adulto." : edad === "menor" ? "Antes de los 14, sin el permiso del adulto no se tratan sus datos." : tema === "sensible" ? "Firmar en la tableta cuenta como escrito." : "Los otros temas también se informan."}`;
  };
  c.dibuja(pinta);
};

/** Las 400 respuestas revisadas y la corrección que sale de ellas. */
export const codificacionAutomatica: Figura = (c) => {
  const n = 400, h = 124;
  let f = 36, a = 12;
  const s = svg(c.raiz, "Respuestas que marcan las personas y el modelo, y el porcentaje corregido"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Se le pasan al modelo", min: 0, max: 100, paso: 2, valor: f, alMover: (v) => { f = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Agrega por error", min: 0, max: 100, paso: 2, valor: a, alMover: (v) => { a = v; pinta(); } });
  casos([m1, m2], [["Caso del ejemplo", [36, 12]], ["Se compensan", [24, 24]], ["Agrega de más", [4, 60]]]);
  const pinta = () => {
    const m = (h - f + a) / n, H = h / n, q = m - 0.01, dif = H - m, p = q + dif, e = 1.96 * Math.sqrt(((f + a) / n - dif * dif) / n), e0 = 1.96 * Math.sqrt((H * (1 - H)) / n), W = s.ancho(), k = W / 224, y = 166, X = (v: number) => tope(v / 0.5, 0, 1) * W;
    const d = rotulo(W, 22, "Personas, de 400 revisadas", `${h}`) + rec(0, 22, h * k, 26, C.muestra) + rotulo(W, 80, "Modelo, en las mismas 400", `${h - f + a}`) + rec(f * k, 80, (h - f + a) * k, 26, C.poblacion, filete) + rec(f * k, 80, (h - f) * k, 26, C.claro, filete)
      + [["El modelo, en las 5000", q, 0], ["Solo las revisadas", H, e0], ["Corregido", p, e]].map(([t, v, x], i) => rotulo(W, y + i * 48, String(t), `${pct(Number(v), 1)}${x ? `, ±${fijo(100 * Number(x), 1)}` : ""}`) + lin([0, y + 9 + i * 48], [W, y + 9 + i * 48], C.tinta, 1) + (x || i ? margen(X, y + i * 48, Number(v), Number(x), i === 2 ? C.estimacion : C.claro) : circ(X(Number(v)), y + 9, 7, C.poblacion, filete))).join("");
    pon(s, W, y + 118, d, {});
    cuenta(c.raiz, `= ${fijo(100 * q, 1)} + (${fijo(100 * H, 1)} − ${fijo(100 * m, 1)}) = <b>${fijo(100 * p, 1)}</b>`);
    nota.textContent = `En azul claro, "precio" para los dos. Coinciden en ${pct(1 - (f + a) / n, 1)} de las 400. ${f === a ? "Los dos errores se compensan: el porcentaje del modelo no se desvía, aunque falle." : f > a ? `El modelo se queda corto en ${fijo(100 * dif, 1)} puntos.` : `El modelo se pasa en ${fijo(-100 * dif, 1)} puntos.`} ${e < e0 ? "Con su ayuda el margen es menor que usando solo las revisadas." : "Falla tanto que no mejora lo que ya dicen las revisadas."}`;
  };
  c.dibuja(pinta);
};

import { fijo, num } from "../comun/numeros";
import { C, casos, circ, cuenta, dato, dice, el, filete, lin, mando, quebrada, rec, svg, txt, type Figura, type P2 } from "./kit";

const dos = (v: number) => Math.round(v * 100) / 100;
const uno = (v: number) => Math.round(v * 10) / 10;
const miles = (v: number) => { const t = String(Math.round(Math.abs(v))); return (v < 0 ? "−" : "") + (t.length > 4 ? t.replace(/\B(?=(\d{3})+$)/g, " ") : t); };
/** Barras una debajo de otra, con su rótulo encima. Lo que pasa del tope llena la barra. */
const barras = (W: number, D: [string, number, string][], tope: number) => D.map(([n, v, col], i) => txt(4, i * 56 + 17, n, { w: 600 }) + rec(4, i * 56 + 25, (Math.max(0, Math.min(v, tope)) / tope) * (W - 8), 24, col, filete)).join("");

/** Cien puestos: los que cambiaron de persona. */
export const rotacionPersonal: Figura = (c) => {
  let B = 24, N = 120;
  const s = svg(c.raiz, "Personal promedio y personas que se fueron en el año"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const mb = mando(G, { rotulo: "Se fueron en el año", letra: "B", min: 0, max: 60, paso: 1, valor: B, alMover: (v) => { B = v; pinta(); } });
  const mn = mando(G, { rotulo: "Personal promedio", letra: "N", min: 60, max: 200, paso: 10, valor: N, alMover: (v) => { N = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), q = 25, z = (W - 8) / q, h = Math.min(z, 24);
    s.pon(W, 8 * h + 8, [...Array(N)].map((_, i) => rec(4 + (i % q) * z + z * 0.14, 4 + Math.floor(i / q) * h + h * 0.14, z * 0.72, h * 0.72, i < B ? C.estimacion : C.poblacion, 'stroke="#15171b" stroke-width="1.5"')).join(""));
    cuenta(c.raiz, `= ${dato(mb, B)} / ${dato(mn, N)} = <b>${num(B / N, 2)}</b>`);
    nota.textContent = `Cada cuadro es una persona. En azul, ${B === 1 ? "la que se fue" : "las que se fueron"}: ${num((100 * B) / N, 0)} % en el año.`;
  };
  casos([mb, mn], [["Ejemplo", [24, 120]], ["Pocas salidas", [6, 120]], ["Empresa chica", [24, 60]]]);
  c.dibuja(pinta);
};

/** Lo que cuestan las renuncias frente a lo que cuesta evitarlas. */
export const costoReemplazo: Figura = (c) => {
  let y = 42, p = 0.21, B = 10;
  const s = svg(c.raiz, "Costo de las renuncias y costo de un curso de ingreso"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const my = mando(G, { rotulo: "Sueldo anual, en miles", letra: "Y", min: 14, max: 98, paso: 7, valor: y, alMover: (v) => { y = v; pinta(); } });
  const mp = mando(G, { rotulo: "Costo de reemplazar", letra: "p", min: 0.05, max: 1, paso: 0.01, valor: p, formato: (v) => `${num(100 * v, 0)} %`, alMover: (v) => { p = dos(v); pinta(); } });
  const mb = mando(G, { rotulo: "Renuncias", letra: "B", min: 1, max: 20, paso: 1, valor: B, alMover: (v) => { B = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), u = y * p, t = u * B, k = Math.ceil(20 / u - 1e-9);
    s.pon(W, 116, barras(W, [[`Renuncias: ${num(t, 1)} mil`, t, C.muestra], ["Curso de ingreso: 20 mil", 20, C.estimacion]], Math.max(t, 100)));
    cuenta(c.raiz, `= ${dato(my, miles(y * 1000))} × ${dato(mp, num(p, 2))} × ${dato(mb, B)} = <b>${miles(t * 1000)}</b>`);
    nota.textContent = `Cada renuncia cuesta ${num(u, 1)} mil soles. ${k <= B ? `El curso se paga si evita ${k === 1 ? "una" : k}.` : "El curso cuesta más que todas las renuncias."}`;
  };
  casos([my, mp, mb], [["Ejemplo", [42, 0.21, 10]], ["Puesto caro", [98, 1, 2]], ["Puesto simple", [14, 0.1, 10]]]);
  c.dibuja(pinta);
};

/** Un año de semanas con las faltas marcadas. */
export const ausenciasPersonal: Figura = (c) => {
  let E = 5, k = 1;
  const s = svg(c.raiz, "Días del año con faltas marcadas"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const me = mando(G, { rotulo: "Veces que faltó", letra: "E", min: 1, max: 12, paso: 1, valor: E, alMover: (v) => { E = v; pinta(); } });
  const mk = mando(G, { rotulo: "Días cada vez", min: 1, max: 5, paso: 1, valor: k, alMover: (v) => { k = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), z = (W - 8) / 52, S = new Set([...Array(E)].map((_, i) => Math.floor(((i + 0.5) * 52) / E)));
    s.pon(W, 112, [...Array(260)].map((_, i) => { const w = Math.floor(i / 5), d = i % 5; return rec(4 + w * z + z * 0.12, 4 + d * 20, z * 0.76, 16, S.has(w) && d < k ? C.estimacion : C.poblacion, 'stroke="#15171b" stroke-width="1"'); }).join(""));
    cuenta(c.raiz, `= ${dato(me, E)}<sup>2</sup> × ${E * k} = <b>${miles(E * E * E * k)}</b>`);
    nota.textContent = `Cada columna es una semana. Faltó ${E * k} ${E * k === 1 ? "día" : "días"}${E > 1 ? ` en ${E} veces` : " de una sola vez"}.`;
  };
  casos([me, mk], [["Cinco lunes", [5, 1]], ["Una semana", [1, 5]], ["Tratamiento mensual", [12, 1]]]);
  c.dibuja(pinta);
};

/** Pares fijos de números normales, los mismos en cada visita. */
const nube = (() => { let a = 20261225; const u = () => { a = (Math.imul(a, 1664525) + 1013904223) >>> 0; return (a + 0.5) / 4294967296; }; return [...Array(160)].map((): P2 => { const r = Math.sqrt(-2 * Math.log(u())), t = 2 * Math.PI * u(); return [r * Math.cos(t), r * Math.sin(t)]; }); })();

/** Puntaje de la entrevista y desempeño, con la recta que pronostica. */
export const validezSeleccion: Figura = (c) => {
  let r = 0.42, z = 1.5;
  const s = svg(c.raiz, "Puntaje al contratar y desempeño un año después"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const mr = mando(G, { rotulo: "Validez", letra: "r", min: 0, max: 1, paso: 0.02, valor: r, formato: (v) => num(v, 2), alMover: (v) => { r = dos(v); pinta(); } });
  const mz = mando(G, { rotulo: "Puntaje, en desviaciones", letra: "z", min: -2, max: 2.5, paso: 0.1, valor: z, formato: (v) => `${v < 0 ? "−" : ""}${num(Math.abs(v), 1)}`, alMover: (v) => { z = uno(v); pinta(); } });
  const pinta = () => {
    const W = s.ancho(), X = (v: number) => W / 2 + (v / 3) * (W / 2 - 8), Y = (v: number) => 112 - (v / 3) * 104, e = Math.sqrt(1 - r * r);
    s.pon(W, 240, lin([X(-3), Y(0)], [X(3), Y(0)], C.tinta, 1.2) + lin([X(0), Y(3)], [X(0), Y(-3)], C.tinta, 1.2) + nube.map(([a, b]) => { const y = r * a + e * b; return Math.abs(a) < 3 && Math.abs(y) < 3 ? circ(X(a), Y(y), 4, C.poblacion, 'stroke="#15171b" stroke-width="1.5"') : ""; }).join("") + lin([X(-3), Y(-3 * r)], [X(3), Y(3 * r)], C.estimacion, 4) + circ(X(z), Y(r * z), 8, C.estimacion, filete) + txt(W - 4, 236, "puntaje al contratar", { a: "end", t: 14 }) + txt(X(0) + 8, 18, "desempeño", { t: 14 }));
    cuenta(c.raiz, `= ${dato(mr, num(r, 2))} × ${z < 0 ? `(0 − ${dato(mz, num(-z, 1))})` : dato(mz, num(z, 1))} = <b>${fijo(r * z)}</b>`);
    nota.textContent = r === 0 ? "El puntaje no anuncia nada: contratar así es un sorteo." : r === 1 ? "El puntaje adivina. No existe una entrevista así." : `Con ${Math.abs(z)} desviaciones por ${z < 0 ? "debajo" : "encima"}, se espera un desempeño de ${num(Math.abs(r * z), 2)} por ${z < 0 ? "debajo" : "encima"}.`;
  };
  casos([mr, mz], [["Mismas preguntas", [0.42, 1.5]], ["Razonamiento", [0.3, 1.5]], ["Al azar", [0, 1.5]]]);
  c.dibuja(pinta);
};

/** La misma nube, vista completa y solo entre los contratados. */
export const rangoRecortado: Figura = (c) => {
  let r = 0.25, u = 2;
  const s = svg(c.raiz, "Correlación entre los elegidos y entre todos los postulantes"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const mr = mando(G, { rotulo: "Entre los elegidos", letra: "r", min: 0, max: 0.6, paso: 0.05, valor: r, formato: (v) => num(v, 2), alMover: (v) => { r = dos(v); pinta(); } });
  const mu = mando(G, { rotulo: "Veces que varían más todos", letra: "u", min: 1, max: 3, paso: 0.1, valor: u, formato: (v) => num(v, 1), alMover: (v) => { u = uno(v); pinta(); } });
  const pinta = () => {
    const W = s.ancho(), R = (r * u) / Math.sqrt(1 + r * r * (u * u - 1)), k = 3 / u - (u > 1 ? 0 : 3), e = Math.sqrt(1 - R * R), X = (v: number) => W / 2 + (v / 3) * (W / 2 - 8), Y = (v: number) => 104 - (v / 3) * 98, corte = u > 1 ? 3 - 2 * k : -3;
    s.pon(W, 226, lin([X(-3), Y(-3)], [X(3), Y(-3)], C.tinta, 1.5) + nube.map(([a, b]) => { const y = R * a + e * b; return Math.abs(a) < 3 && Math.abs(y) < 3 ? circ(X(a), Y(y), 4.5, a >= corte ? C.estimacion : C.poblacion, 'stroke="#15171b" stroke-width="1.5"') : ""; }).join("") + (u > 1 ? lin([X(corte), 4], [X(corte), Y(-3)], C.tinta, 2, 'stroke-dasharray="6 5"') : "") + txt(W - 4, 222, "puntaje de ingreso", { a: "end", t: 14 }));
    cuenta(c.raiz, `= ${dato(mr, num(r, 2))} × ${dato(mu, num(u, 1))} / √(1 + ${num(r, 2)}<sup>2</sup> × (${num(u, 1)}<sup>2</sup> − 1)) = <b>${num(R, 2)}</b>`);
    nota.textContent = u === 1 ? "Sin recorte, las dos correlaciones son iguales." : `En azul, los elegidos: ${num(r, 2)}. Con los demás postulantes, en blanco, sería ${num(R, 2)}. Los puntos son un ejemplo de cómo se vería.`;
  };
  casos([mr, mu], [["Ejemplo", [0.25, 2]], ["Sin recorte", [0.25, 1]], ["Muy recortado", [0.25, 3]]]);
  c.dibuja(pinta);
};

/** Dos tasas de selección y el límite de cuatro quintos. */
export const cuatroQuintos: Figura = (c) => {
  let a = 0.2, b = 0.3;
  const s = svg(c.raiz, "Parte elegida de cada grupo, con el límite de cuatro quintos"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const ma = mando(G, { rotulo: "Mujeres elegidas", letra: "a", min: 0, max: 0.6, paso: 0.01, valor: a, formato: (v) => `${num(100 * v, 0)} %`, alMover: (v) => { a = dos(v); pinta(); } });
  const mb = mando(G, { rotulo: "Hombres elegidos", letra: "b", min: 0.05, max: 0.6, paso: 0.01, valor: b, formato: (v) => `${num(100 * v, 0)} %`, alMover: (v) => { b = dos(v); pinta(); } });
  const pinta = () => {
    const W = s.ancho(), u = (W - 8) / 0.6, k = a / b;
    s.pon(W, 130, barras(W, [[`Mujeres: ${num(100 * a, 0)} %`, a, C.estimacion], [`Hombres: ${num(100 * b, 0)} %`, b, C.poblacion]], 0.6) + lin([4 + 0.8 * b * u, 20], [4 + 0.8 * b * u, 118], C.tinta, 3, 'stroke-dasharray="6 5"'));
    cuenta(c.raiz, `= ${dato(ma, num(a, 2))} / ${dato(mb, num(b, 2))} = <b>${num(k, 2)}</b>`);
    nota.textContent = `La línea cortada marca cuatro quintos de la tasa de los hombres. ${k > 1 ? "Aquí se eligió más a las mujeres: la cuenta se hace al revés." : k < 0.8 - 1e-9 ? "Las mujeres no llegan: se revisa el proceso." : "Las mujeres llegan. Con muchos postulantes, conviene mirar igual."}`;
  };
  casos([ma, mb], [["Ejemplo", [0.2, 0.3]], ["En el límite", [0.24, 0.3]], ["Parejo", [0.3, 0.3]]]);
  c.dibuja(pinta);
};

/** Mujeres en cada cuarto de la planilla. El pago de cada puesto es igual para todos. */
export const brechaSueldos: Figura = (c) => {
  let alto = 25, bajo = 70;
  const PAGO = [12, 18, 26, 45], s = svg(c.raiz, "Mujeres y hombres en cada cuarto de la planilla"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const mb = mando(G, { rotulo: "Mujeres en el cuarto que gana menos", min: 0, max: 100, paso: 5, valor: bajo, formato: (v) => `${v} %`, alMover: (v) => { bajo = v; pinta(); } });
  const ma = mando(G, { rotulo: "Mujeres en el cuarto que gana más", min: 0, max: 100, paso: 5, valor: alto, formato: (v) => `${v} %`, alMover: (v) => { alto = v; pinta(); } });
  const pinta = () => {
    // Dentro de cada cuarto el pago sube parejo de un borde al otro, y es el mismo para hombres y mujeres.
    const F = PAGO.map((_, i) => bajo + ((alto - bajo) * i) / 3), borde = [10, 14, 22, 30, 60];
    const med = (w: number[]) => { const t = w.reduce((x, y) => x + y, 0) / 2; let a = 0; for (let i = 0; i < 4; i++) { if (a + w[i] >= t && w[i] > 0) return borde[i] + ((t - a) / w[i]) * (borde[i + 1] - borde[i]); a += w[i]; } return borde[4]; };
    const M = uno(med(F)), H = uno(med(F.map((v) => 100 - v))), W = s.ancho();
    s.pon(W, 4 * 52 + 4, F.map((f, i) => { const y = (3 - i) * 52, u = (W - 8) / 100; return txt(4, y + 16, `${["Gana menos", "Segundo cuarto", "Tercer cuarto", "Gana más"][i]}: ${borde[i]} a ${borde[i + 1]} soles por hora`, { w: 600, t: 14 }) + rec(4, y + 22, f * u, 22, C.estimacion, filete) + rec(4 + f * u, y + 22, (100 - f) * u, 22, C.poblacion, filete); }).join(""));
    const vale = F.some((f) => f > 0) && F.some((f) => f < 100);
    cuenta(c.raiz, vale ? `= (${num(H, 1)} − ${num(M, 1)}) / ${num(H, 1)} = <b>${num((H - M) / H, 2)}</b>` : "= 0 = <b>0</b>");
    nota.textContent = !vale ? "Con un solo grupo no hay brecha que medir." : `En azul, las mujeres. Dentro de cada cuarto ganan igual que los hombres. ${Math.abs(H - M) < 0.05 ? "La brecha es cero." : `La brecha es ${num(Math.abs(100 * (H - M)) / H, 0)} % ${H > M ? "a favor de ellos" : "a favor de ellas"}, por el reparto entre cuartos.`}`;
  };
  casos([mb, ma], [["Pocas arriba", [70, 25]], ["Reparto igual", [50, 50]], ["Más arriba", [35, 65]]]);
  c.dibuja(pinta);
};

/** Dos obras, con sus accidentes y sus horas. */
export const accidentesTrabajo: Figura = (c) => {
  let A = 3, T = 480;
  const s = svg(c.raiz, "Accidentes por millón de horas en dos obras"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const ma = mando(G, { rotulo: "Accidentes", letra: "A", min: 0, max: 15, paso: 1, valor: A, alMover: (v) => { A = v; pinta(); } });
  const mt = mando(G, { rotulo: "Miles de horas trabajadas", letra: "T", min: 60, max: 1200, paso: 60, valor: T, alMover: (v) => { T = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), f = (A * 1000) / T;
    s.pon(W, 116, barras(W, [[`Esta obra: ${num(f, 2)}`, f, C.estimacion], ["Obra chica, un accidente en 60 mil horas: 16.67", 1000 / 60, C.poblacion]], 40));
    cuenta(c.raiz, `= ${dato(ma, A)} × 1 000 000 / ${dato(mt, miles(T * 1000))} = <b>${num(f, 2)}</b>`);
    nota.textContent = `${A === 1 ? "Un accidente" : `${A} accidentes`} en ${miles(T * 1000).replace(/ /g, "\u00a0")} horas. ${f < 1000 / 60 ? (A > 1 ? "Tuvo más accidentes que la obra chica y es menos peligrosa por hora." : "Por hora, es menos peligrosa que la obra chica.") : "Por hora, es más peligrosa que la obra chica."}`;
  };
  casos([ma, mt], [["Ejemplo", [3, 480]], ["Obra grande", [6, 1200]], ["Mal año", [12, 480]]]);
  c.dibuja(pinta);
};

/** Dos equipos con sus notas, y la persona que se ajusta. */
export const notaJefe: Figura = (c) => {
  let x = 16, m = 13, d = 2;
  const s = svg(c.raiz, "Notas de dos equipos en la misma escala"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const mx = mando(G, { rotulo: "Nota de Beto", letra: "x", min: 8, max: 20, paso: 1, valor: x, alMover: (v) => { x = v; pinta(); } });
  const mm = mando(G, { rotulo: "Promedio de su jefa", letra: "m", min: 10, max: 18, paso: 1, valor: m, alMover: (v) => { m = v; pinta(); } });
  const md = mando(G, { rotulo: "Desviación de sus notas", letra: "s", min: 1, max: 4, paso: 0.5, valor: d, formato: (v) => num(v, 1), alMover: (v) => { d = uno(v); pinta(); } });
  const pinta = () => {
    const W = s.ancho(), X = (v: number) => 8 + ((v - 6) / 15) * (W - 24), z = (x - m) / d;
    const curva = (a: number, b: number, y: number, col: string) => { const P: P2[] = [...Array(61)].map((_, i) => { const v = 6 + (i / 60) * 15; return [X(v), y - 62 * Math.exp(-((v - a) ** 2) / (2 * b * b))]; }); return quebrada(P, col, 4) + lin([X(6), y], [X(21), y], C.tinta, 1.5); };
    s.pon(W, 210, txt(4, 16, "Equipo de Ana", { w: 600 }) + curva(17, 1, 88, C.poblacion) + circ(X(17), 88, 7, C.muestra) + txt(4, 116, "Equipo de Beto", { w: 600 }) + curva(m, d, 186, C.poblacion) + circ(X(x), 186, 7, C.estimacion, filete) + [8, 12, 16, 20].map((v) => txt(X(v), 206, v, { a: "middle", t: 14 })).join(""));
    cuenta(c.raiz, `= (${dato(mx, x)} − ${dato(mm, m)}) / ${dato(md, num(d, 1))} = <b>${num(z, 2)}</b>`);
    nota.textContent = `Ana tiene 17, el promedio de su equipo. Beto tiene ${x}, ${z === 0 ? "también el promedio del suyo." : `${num(Math.abs(z), 1)} desviaciones por ${z > 0 ? "encima" : "debajo"} del promedio del suyo.`}`;
  };
  casos([mx, mm, md], [["Ejemplo", [16, 13, 2]], ["Jefa generosa", [16, 17, 1]], ["Notas dispersas", [16, 13, 4]]]);
  c.dibuja(pinta);
};

/** De dónde sale lo que se produce de más en casa. */
export const trabajoCasa: Figura = (c) => {
  let t = 9, r = 4, p = 100;
  const s = svg(c.raiz, "Producción en la oficina y en casa"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const mt = mando(G, { rotulo: "Puntos por más minutos", letra: "T", min: 0, max: 20, paso: 1, valor: t, alMover: (v) => { t = v; pinta(); } });
  const mr = mando(G, { rotulo: "Puntos por más ritmo", letra: "R", min: -15, max: 15, paso: 1, valor: r, formato: (v) => `${v < 0 ? "−" : ""}${Math.abs(v)}`, alMover: (v) => { r = v; pinta(); } });
  const mp = mando(G, { rotulo: "Personal que va a casa", min: 0, max: 100, paso: 10, valor: p, formato: (v) => `${v} %`, alMover: (v) => { p = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), e = t + r, toda = (e * p) / 100;
    s.pon(W, 172, barras(W, [["En la oficina: 100", 100, C.poblacion], [`En casa: ${100 + e}`, 100 + e, C.estimacion], [`Toda la empresa: ${num(100 + toda, 1)}`, 100 + toda, C.muestra]], 140));
    cuenta(c.raiz, `= ${dato(mt, t)} ${r < 0 ? "−" : "+"} ${dato(mr, Math.abs(r))} = <b>${miles(e)}</b>`);
    nota.textContent = `Quien trabaja en casa produce ${e === 0 ? "igual" : `${Math.abs(e)} % ${e > 0 ? "más" : "menos"}`}. ${p === 100 ? "" : `Si va ${p} % del personal, la empresa cambia ${num(Math.abs(toda), 1)} %.`}`;
  };
  casos([mt, mr, mp], [["El estudio", [9, 4, 100]], ["Va la mitad", [9, 4, 50]], ["Trabajo en equipo", [5, -10, 100]]]);
  c.dibuja(pinta);
};

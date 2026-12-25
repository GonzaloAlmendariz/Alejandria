import { fijo, num } from "../comun/numeros";
import { C, casos, circ, cuenta, dato, dice, el, filete, lin, mando, rec, svg, txt, type Figura } from "./kit";
import { conNotas } from "./notas";

const CORTADA = 'stroke-dasharray="7 6"', BORDE = 'stroke="#fff" stroke-width="2"', TINTA = `stroke="${C.tinta}" stroke-width="1.5"`;
const suma = (a: number[]) => a.reduce((p, v) => p + v, 0);
const pct = (v: number, d = 0) => `${fijo(100 * v, d)} %`;
type Lienzo = ReturnType<typeof svg>;
const pon = (s: Lienzo, W: number, H: number, d: string, o: Parameters<typeof conNotas>[3]) => { const N = conNotas(W, H, d, o); s.pon(N.W, N.H, N.s); };
const rotulo = (W: number, y: number, t: string, z: string) => txt(0, y - 8, t, { w: 600 }) + txt(W, y - 8, z, { a: "end", w: 600 });
/** Barra de 0 a 1 con su rótulo y su cifra arriba. */
const barra = (W: number, y: number, v: number, t: string, z: string, color: string) => rotulo(W, y, t, z) + rec(0, y, W, 22, C.poblacion, filete) + rec(0, y, W * Math.min(1, Math.max(0, v)), 22, color);
/** Doscientas personas en ocho filas, pintadas por grupos seguidos. */
const gente = (W: number, y: number, grupos: [number, string][]) => {
  const u = W / 25, r = Math.min(6, u * 0.36), col = grupos.flatMap(([n, c]) => Array<string>(Math.max(0, n)).fill(c));
  return Array.from({ length: 200 }, (_, i) => circ((Math.floor(i / 8) + 0.5) * u, y + (i % 8) * 16 + 8, r, col[i] ?? C.poblacion, TINTA)).join("");
};
const leyenda = (x: number, y: number, col: string, t: string) => circ(x + 7, y - 5, 7, col, TINTA) + txt(x + 20, y, t, { t: 14 });

/** Doscientas personas: casos detectados, casos que se escapan y sanos que salen positivos. */
export const prevalenciaTamizaje: Figura = (c) => {
  let P = 0.1, se = 0.88, sp = 0.85;
  const s = svg(c.raiz, "Doscientas personas según si tienen el problema y si salen positivas"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Tienen el problema", min: 0, max: 0.8, paso: 0.05, valor: P, formato: (v) => pct(v), alMover: (v) => { P = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Sensibilidad", min: 0.6, max: 1, paso: 0.01, valor: se, formato: (v) => fijo(v, 2), alMover: (v) => { se = v; pinta(); } });
  const m3 = mando(g, { rotulo: "Especificidad", min: 0.6, max: 1, paso: 0.01, valor: sp, formato: (v) => fijo(v, 2), alMover: (v) => { sp = v; pinta(); } });
  casos([m1, m2, m3], [["El distrito", [0.1, 0.88, 0.85]], ["Nadie lo tiene", [0, 0.88, 0.85]], ["La mitad lo tiene", [0.55, 0.88, 0.85]]]);
  const pinta = () => {
    const q = se * P + (1 - sp) * (1 - P), W = s.ancho(), a = Math.round(200 * se * P), b = Math.round(200 * P) - a, f = Math.round(200 * (1 - sp) * (1 - P));
    pon(s, W, 296, leyenda(0, 14, C.estimacion, `${a} detectados`) + leyenda(W / 2, 14, C.claro, `${b} se escapan`) + leyenda(0, 38, C.muestra, `${f} por error`) + leyenda(W / 2, 38, C.poblacion, `${200 - a - b - f} sanos, negativos`) + gente(W, 50, [[a, C.estimacion], [b, C.claro], [f, C.muestra]]) + barra(W, 212, q, "Salen positivos", pct(q, 1), C.muestra) + barra(W, 264, P, "Tienen el problema", pct(P), C.real), {});
    cuenta(c.raiz, `= ${dato(m2, fijo(se, 2))} × ${dato(m1, fijo(P, 2))} + (1 − ${dato(m3, fijo(sp, 2))}) × ${fijo(1 - P, 2)} = <b>${fijo(q, 3)}</b>`);
    nota.textContent = P === 0 ? `Nadie lo tiene, y sale positivo el ${pct(q)}. Todos son errores.` : q > P + 0.005 ? `Salen positivos ${fijo(100 * q, 0)} de cada 100, y lo tienen ${fijo(100 * P, 0)}. De los positivos, ${pct(((1 - sp) * (1 - P)) / q)} son sanos.` : "Los sanos que salen positivos y los casos que se escapan se compensan. Con más casos, el cuestionario se quedaría corto.";
  };
  c.dibuja(pinta);
};

const GRUPOS = ["Cereales y raíces", "Menestras", "Nueces y semillas", "Leche y queso", "Carne y pescado", "Huevos", "Hojas verdes", "Con vitamina A", "Otras verduras", "Otras frutas"];

/** Diez grupos de alimentos: qué parte de las mujeres comió de cada uno y cuántas llegan a cinco. */
export const diversidadDieta: Figura = (c) => {
  let ani = 0.4, ver = 0.4, men = 0.4;
  const s = svg(c.raiz, "Mujeres que comieron ayer de cada grupo, y cuántos grupos juntan"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Comen leche, carne o huevos", min: 0.1, max: 0.9, paso: 0.1, valor: ani, formato: (v) => pct(v), alMover: (v) => { ani = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Comen verduras y frutas", min: 0.1, max: 0.9, paso: 0.1, valor: ver, formato: (v) => pct(v), alMover: (v) => { ver = v; pinta(); } });
  const m3 = mando(g, { rotulo: "Comen menestras", min: 0.1, max: 0.9, paso: 0.1, valor: men, formato: (v) => pct(v), alMover: (v) => { men = v; pinta(); } });
  casos([m1, m2, m3], [["Zona alejada", [0.2, 0.3, 0.6]], ["Zona intermedia", [0.4, 0.4, 0.4]], ["Más verduras y frutas", [0.4, 0.7, 0.4]]]);
  const pinta = () => {
    const p = [1, men, 0.1, ani, ani, ani, ver, ver, ver, ver];
    // Se supone que comer de un grupo no depende de los demás.
    const d10 = p.reduce((a, q) => { const n = Array<number>(a.length + 1).fill(0); a.forEach((v, i) => { n[i] += v * (1 - q); n[i + 1] += v * q; }); return n; }, [1]);
    const llega = suma(d10.slice(5)), W = s.ancho(), h = 20, x0 = 140, u = W / 10, y0 = 238, H = 96, mx = Math.max(...d10);
    const d = txt(0, 12, "Comieron ayer de cada grupo", { w: 600 }) + GRUPOS.map((t, i) => txt(0, 24 + i * h + 14, t, { t: 14 }) + rec(x0, 24 + i * h + 3, W - x0, 13, C.poblacion) + rec(x0, 24 + i * h + 3, (W - x0) * p[i], 13, C.muestra)).join("")
      + txt(0, y0 + 14, "Grupos que junta cada mujer", { w: 600 }) + d10.slice(1).map((v, i) => rec(i * u + 2, y0 + 24 + H - (v / mx) * H, u - 4, (v / mx) * H, i + 1 >= 5 ? C.estimacion : C.claro) + txt((i + 0.5) * u, y0 + 24 + H + 18, i + 1, { a: "middle", t: 14 })).join("") + lin([0, y0 + 24 + H], [W, y0 + 24 + H], C.tinta, 1.5) + lin([4 * u, y0 + 24], [4 * u, y0 + 24 + H], C.tinta, 2.4, CORTADA);
    pon(s, W, y0 + 24 + H + 84, d + barra(W, y0 + 24 + H + 58, llega, "Cinco grupos o más", pct(llega), C.estimacion), {});
    cuenta(c.raiz, `= ${fijo(1000 * llega, 0)} / 1000 = <b>${fijo(Math.round(1000 * llega) / 1000, 2)}</b>`);
    nota.textContent = `En azul, las que llegan a cinco. En promedio juntan ${fijo(suma(p), 1)} grupos. ${suma(p) >= 5 ? "Aun con ese promedio, una parte se queda por debajo." : "Un grupo más por mujer cambiaría mucho el porcentaje."}`;
  };
  c.dibuja(pinta);
};

const HORAS = [0, 0, 1, 0, 3, 2, 6, 9, 11, 16, 20, 30, 38];

/** Un niño de cada edad con sus horas de la semana, y el límite que le toca. */
export const trabajoInfantil: Figura = (c) => {
  let mas = 0;
  const s = svg(c.raiz, "Horas de trabajo de trece niños de 5 a 17 años y el límite de su edad"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Horas que se agregan a quienes trabajan", min: 0, max: 20, paso: 1, valor: mas, alMover: (v) => { mas = v; pinta(); } });
  casos([m1], [["En clases", [0]], ["En cosecha", [6]], ["En vacaciones", [15]]]);
  const pinta = () => {
    const lim = (e: number) => (e <= 11 ? 1 : e <= 14 ? 14 : 43), H = HORAS.map((h) => (h ? h + mas : 0)), pasa = H.map((h, i) => h >= lim(i + 5)), n = pasa.filter(Boolean).length;
    const W = s.ancho(), A = 200, iz = 30, u = (W - iz) / 13, X = (i: number) => iz + i * u, Y = (h: number) => A - (h / 60) * (A - 8);
    const d = [0, 20, 40, 60].map((v) => txt(iz - 6, Y(v) + 5, v, { a: "end", t: 14 })).join("") + H.map((h, i) => rec(X(i) + 2, Y(h), u - 4, A - Y(h), pasa[i] ? C.muestra : C.claro) + txt(X(i) + u / 2, A + 20, i + 5, { a: "middle", t: 14 })).join("") + ([[0, 7, 1], [7, 10, 14], [10, 13, 43]] as const).map(([a, b, v]) => lin([X(a), Y(v)], [X(b), Y(v)], C.real, 4)).join("") + lin([iz, A], [W, A], C.tinta, 1.5) + txt((iz + W) / 2, A + 42, "edad", { a: "middle", t: 14 });
    pon(s, W, A + 104, d + barra(W, A + 82, n / 13, "En trabajo infantil", `${n} de 13`, C.muestra), { ry: "horas por semana", izq: iz });
    cuenta(c.raiz, `= ${n} / 13 = <b>${fijo(n / 13, 2)}</b>`);
    nota.textContent = `La línea roja es el límite de cada edad: 1, 14 y 43 horas. En negro, quienes lo pasan. ${mas === 0 ? "El de 17 trabaja 38 horas y no lo pasa. El de 7, con una, sí." : `Con ${mas} ${mas === 1 ? "hora" : "horas"} más, ${n} de 13 lo pasan.`}`;
  };
  c.dibuja(pinta);
};

/** Cien mujeres: el alto es la parte de los logros que tiene cada una. */
export const empoderamiento: Figura = (c) => {
  let H = 0.4, A = 0.5, G = 0.8;
  const s = svg(c.raiz, "Mujeres empoderadas, logros de las demás, e índice"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Mujeres empoderadas", letra: "H", min: 0, max: 1, paso: 0.05, valor: H, formato: (v) => fijo(v, 2), alMover: (v) => { H = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Logros de las demás", letra: "A", min: 0, max: 0.75, paso: 0.05, valor: A, formato: (v) => fijo(v, 2), alMover: (v) => { A = v; pinta(); } });
  const m3 = mando(g, { rotulo: "Paridad con el hombre del hogar", letra: "G", min: 0, max: 1, paso: 0.05, valor: G, formato: (v) => fijo(v, 2), alMover: (v) => { G = v; pinta(); } });
  casos([m1, m2, m3], [["Caso del ejemplo", [0.4, 0.5, 0.8]], ["Mejoran las que no llegan", [0.4, 0.7, 0.8]], ["Más empoderadas", [0.55, 0.5, 0.8]]]);
  const pinta = () => {
    const L = H + (1 - H) * A, I = 0.9 * L + 0.1 * G, W = s.ancho(), y0 = 26, B = 176, w = W * H;
    const d = rec(1, y0, W - 2, B - y0, C.poblacion, filete) + rec(1, y0, Math.max(0, w - 1), B - y0, C.muestra) + rec(w, B - (B - y0) * A, W - w - 1, (B - y0) * A, C.claro) + (w > 110 ? txt(w / 2, 14, "Empoderadas", { a: "middle", w: 600 }) : "") + (W - w > 100 ? txt((w + W) / 2, 14, "Las demás", { a: "middle", w: 600 }) : "") + (w > 60 ? txt(w / 2, B + 20, pct(H), { a: "middle", t: 14 }) : "") + (W - w > 60 ? txt((w + W) / 2, B + 20, pct(1 - H), { a: "middle", t: 14 }) : "");
    pon(s, W, B + 142, d + barra(W, B + 66, L, "Parte pintada: logros de todas", fijo(L, 2), C.muestra) + barra(W, B + 118, I, "Índice", fijo(I, 2), C.estimacion), {});
    cuenta(c.raiz, `= 0.9 × (${dato(m1, fijo(H, 2))} + ${fijo(1 - H, 2)} × ${dato(m2, fijo(A, 2))}) + 0.1 × ${dato(m3, fijo(G, 2))} = <b>${fijo(I, 2)}</b>`);
    nota.textContent = `Cada empoderada pinta toda su altura. Las demás pintan solo lo que ya lograron. ${A >= 0.7 ? "Casi todas están cerca del corte, que es 0.75." : "El índice puede subir por los dos lados."}`;
  };
  c.dibuja(pinta);
};

/** De la población a las víctimas y de ellas a las denuncias. */
export const victimizacion: Figura = (c) => {
  let v = 0.25, d0 = 0.16;
  const s = svg(c.raiz, "Doscientas personas: víctimas que denuncian, víctimas que no y las demás"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Fueron víctimas", letra: "v", min: 0.05, max: 0.5, paso: 0.01, valor: v, formato: (q) => pct(q), alMover: (q) => { v = q; pinta(); } });
  const m2 = mando(g, { rotulo: "De ellas, denuncian", letra: "d", min: 0.05, max: 1, paso: 0.01, valor: d0, formato: (q) => pct(q), alMover: (q) => { d0 = q; pinta(); } });
  casos([m1, m2], [["Antes", [0.25, 0.16]], ["Después", [0.22, 0.25]], ["Todas denuncian", [0.22, 1]]]);
  const pinta = () => {
    const W = s.ancho(), a = Math.round(200 * v * d0), b = Math.round(200 * v) - a, den = 100000 * v * d0;
    pon(s, W, 272, leyenda(0, 14, C.estimacion, `${a} denuncian`) + leyenda(W * 0.36, 14, C.muestra, `${b} no denuncian`) + leyenda(W * 0.76, 14, C.poblacion, "resto") + gente(W, 26, [[a, C.estimacion], [b, C.muestra]]) + barra(W, 188, v, "Víctimas, por encuesta", num(Math.round(100000 * v)), C.muestra) + barra(W, 240, v * d0, "Denuncias, en la comisaría", num(Math.round(den)), C.estimacion), {});
    cuenta(c.raiz, `= 100000 × ${dato(m1, fijo(v, 2))} × ${dato(m2, fijo(d0, 2))} = <b>${fijo(den, 0)}</b>`);
    nota.textContent = `De 200 personas, ${a + b} fueron víctimas. La comisaría conoce ${a === 1 ? "una" : a}. Las barras son para un distrito de 100 000 adultos. ${d0 === 1 ? "Aquí los dos registros coinciden." : "Las denuncias pueden subir aunque haya menos víctimas."}`;
  };
  c.dibuja(pinta);
};

/** Puntos fijos con forma de campana, para que la figura no cambie en cada visita. */
const AZAR = (() => { let k = 20261225; const u = () => ((k = (k * 48271) % 2147483647) / 2147483647); return Array.from({ length: 90 }, () => { const r = Math.sqrt(-2 * Math.log(u())), t = 2 * Math.PI * u(); return [r * Math.cos(t), r * Math.sin(t)]; }); })();

/** La misma persona contesta dos veces: cuánto se parecen y qué esconde eso. */
export const confianzaEncuesta: Figura = (c) => {
  let r = 0.11, p = 0.42;
  const s = svg(c.raiz, "Primera y segunda respuesta de noventa personas, y la correlación corregida"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Correlación que se ve", letra: "r", min: 0, max: 0.6, paso: 0.01, valor: r, formato: (v) => fijo(v, 2), alMover: (v) => { r = Math.min(v, Math.floor(100 * Math.sqrt(p)) / 100); if (r !== v) m1.pon(r); pinta(); } });
  const m2 = mando(g, { rotulo: "Parecido entre las dos respuestas", letra: "ρ", min: 0.2, max: 1, paso: 0.02, valor: p, formato: (v) => fijo(v, 2), alMover: (v) => { p = v; r = Math.min(r, Math.floor(100 * Math.sqrt(p)) / 100); m1.pon(r); pinta(); } });
  casos([m1, m2], [["Confianza y juego", [0.11, 0.42]], ["El municipio", [0.3, 0.36]], ["Pregunta sin ruido", [0.11, 1]]]);
  const pinta = () => {
    const W = s.ancho(), L = Math.min(210, W - 60), x0 = (W - L) / 2 + 10, X = (v: number) => x0 + ((Math.max(-3.1, Math.min(3.1, v)) + 3.1) / 6.2) * L, Y = (v: number) => L + 4 - ((Math.max(-3.1, Math.min(3.1, v)) + 3.1) / 6.2) * L, k = r / Math.sqrt(p);
    const d = rec(x0, 4, L, L, C.poblacion, filete) + lin([x0, L + 4], [x0 + L, 4], C.tinta, 1.6, CORTADA) + AZAR.map(([a, b]) => circ(X(a), Y(p * a + Math.sqrt(1 - p * p) * b), 5, C.muestra, BORDE)).join("") + txt(x0 + L / 2, L + 26, "primera respuesta", { a: "middle", t: 14 });
    pon(s, W, L + 142, d + barra(W, L + 66, r, "Correlación que se ve", fijo(r, 2), C.claro) + barra(W, L + 118, k, "Corregida por el ruido", fijo(k, 2), C.estimacion), { ry: "segunda respuesta", izq: x0 });
    cuenta(c.raiz, `= ${dato(m1, fijo(r, 2))} / √( ${dato(m2, fijo(p, 2))} ) = <b>${fijo(k, 2)}</b>`);
    nota.textContent = p >= 0.99 ? "Cada persona contesta igual las dos veces. No hay nada que corregir." : `Cada punto es una persona que contestó dos veces. ${p < 0.5 ? "Muchas cambian de respuesta, y eso esconde parte de la relación." : "Casi todas repiten, y la corrección cambia poco."}`;
  };
  c.dibuja(pinta);
};

/** Tres partes que suman veinte. */
export const educacionFinanciera: Figura = (c) => {
  let k = 6, b = 4, a = 2;
  const s = svg(c.raiz, "Conocimiento, conducta y actitud, y el puntaje que suman"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Conocimiento", letra: "C", min: 0, max: 7, paso: 1, valor: k, alMover: (v) => { k = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Conducta", letra: "B", min: 0, max: 9, paso: 1, valor: b, alMover: (v) => { b = v; pinta(); } });
  const m3 = mando(g, { rotulo: "Actitud", letra: "A", min: 0, max: 4, paso: 0.2, valor: a, formato: (v) => fijo(v, 1), alMover: (v) => { a = v; pinta(); } });
  casos([m1, m2, m3], [["Mercado A", [6, 4, 2]], ["Mercado B", [3, 7, 2]], ["Una persona", [4, 5, 2.2]]]);
  const pinta = () => {
    const W = s.ancho(), T = (k + b + a) * 5, u = W / 20;
    const fila = (y: number, t: string, v: number, m: number, col: string) => rotulo(W, y, t, `${fijo(v, v % 1 ? 1 : 0)} de ${m}`) + rec(0, y, u * m, 22, C.poblacion, filete) + rec(0, y, u * v, 22, col);
    pon(s, W, 214, fila(26, "Conocimiento", k, 7, C.muestra) + fila(76, "Conducta", b, 9, C.estimacion) + fila(126, "Actitud", a, 4, C.claro) + rotulo(W, 184, "Puntaje", fijo(T, 0)) + rec(0, 184, W, 26, C.poblacion, filete) + rec(0, 184, u * k, 26, C.muestra) + rec(u * k, 184, u * b, 26, C.estimacion) + rec(u * (k + b), 184, u * a, 26, C.claro), {});
    cuenta(c.raiz, `= (${dato(m1, k)} + ${dato(m2, b)} + ${dato(m3, fijo(a, 1))}) × 5 = <b>${fijo(T, 0)}</b>`);
    const q = k / 7 - b / 9;
    nota.textContent = `La barra de abajo junta las tres, con el mismo largo por punto. ${q > 0.25 ? "Saben más de lo que aplican." : q < -0.25 ? "Aplican más de lo que saben explicar." : "Saber y hacer van parecido."}`;
  };
  c.dibuja(pinta);
};

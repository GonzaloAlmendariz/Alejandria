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
/** Un entero con espacio cada tres cifras, desde 10 000. */
const miles = (v: number) => String(Math.round(v)).replace(/(\d)(?=(\d{3})+$)/g, (z) => (v < 9999.5 ? z : `${z} `));

/** Visitas de dos clases de personas y lo que da cada cuenta. */
export const personasDistintas: Figura = (c) => {
  let a = 100, b = 100, f = 9;
  const s = svg(c.raiz, "Personas y visitas de quienes van una vez y de quienes vuelven"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Personas que van una vez", min: 0, max: 200, paso: 10, valor: a, alMover: (v) => { a = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Personas que vuelven", min: 10, max: 200, paso: 10, valor: b, alMover: (v) => { b = v; pinta(); } });
  const m3 = mando(g, { rotulo: "Veces que van los que vuelven", min: 2, max: 12, paso: 1, valor: f, alMover: (v) => { f = v; pinta(); } });
  casos([m1, m2, m3], [["La biblioteca", [100, 100, 9]], ["Casi todos, una vez", [200, 20, 3]], ["Solo asiduos", [0, 60, 12]]]);
  const pinta = () => {
    const W = s.ancho(), V = a + b * f, N = a + b, D = V / ((a + b * f * f) / V), fila = (y: number, t: string, x: number, z: number) => { const p = x / (x + z); return rotulo(W, y, t, `${miles(x + z)}`) + rec(0, y, W * p, 28, C.claro, TINTA) + rec(W * p, y, W * (1 - p), 28, C.muestra, TINTA); };
    pon(s, W, 250, fila(26, "Visitas", a, b * f) + fila(90, "Personas", a, b) + leyenda(0, 146, C.claro, "van una vez") + leyenda(W / 2, 146, C.muestra, "vuelven") + barra(W, 192, D, N, "Con el promedio directo", `${miles(D)} personas`, C.estimacion));
    cuenta(c.raiz, `= ${V} × (${a} + ${b * f} / ${f}) / ${V} = <b>${N}</b>`);
    nota.textContent = a === 0 ? "Todos van lo mismo: las dos cuentas coinciden." : `En la puerta, ${fijo((100 * b * f) / V, 0)} de cada 100 son de los que vuelven. Entre las personas son ${fijo((100 * b) / N, 0)}.`;
  };
  c.dibuja(pinta);
};

/** Mil pasajeros separados por las cuatro preguntas. */
export const visitanteTurista: Figura = (c) => {
  let r = 400, h = 250, t = 210;
  const s = svg(c.raiz, "Mil pasajeros: residentes, habituales, turistas y excursionistas"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Viven en la ciudad", min: 0, max: 500, paso: 10, valor: r, alMover: (v) => { r = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Trabajan o estudian ahí", min: 0, max: 290, paso: 10, valor: h, alMover: (v) => { h = v; pinta(); } });
  const m3 = mando(g, { rotulo: "Duermen al menos una noche", min: 0, max: 210, paso: 10, valor: t, alMover: (v) => { t = v; pinta(); } });
  casos([m1, m2, m3], [["El terminal", [400, 250, 210]], ["Un balneario", [100, 50, 60]], ["Una ciudad dormitorio", [500, 290, 40]]]);
  const pinta = () => {
    const W = s.ancho(), e = 1000 - r - h - t, V = t + e, Q = [r, h, e, t], Z = [C.poblacion, C.muestra, C.claro, C.estimacion], w = W / 20;
    let q = 0;
    const celdas = Q.map((n, i) => { const k = Array.from({ length: n / 10 }, (_, j) => { const p = q + j; return rec((p % 20) * w + 1, 24 + Math.floor(p / 20) * 24, w - 2, 21, Z[i], filete); }).join(""); q += n / 10; return k; }).join("");
    pon(s, W, 218, txt(0, 14, "Cada cuadro son 10 pasajeros", { w: 600 }) + celdas + leyenda(0, 172, Z[0], "viven ahí") + leyenda(W / 2, 172, Z[1], "trabajan ahí") + leyenda(0, 200, Z[3], `turistas: ${t}`) + leyenda(W / 2, 200, Z[2], `excursionistas: ${e}`));
    cuenta(c.raiz, `= ${t} + ${e} = <b>${V}</b>`);
    nota.textContent = `De 1000 pasajeros, ${V} son visitantes y ${t} son turistas.`;
  };
  c.dibuja(pinta);
};

/** Camas usadas y ofrecidas, neta y bruta. */
export const ocupacionHotelera: Figura = (c) => {
  let l = 2500, e = 2.4, k = 100;
  const s = svg(c.raiz, "Noches de huésped frente a las camas ofrecidas en un mes"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Huéspedes que llegan", min: 500, max: 4000, paso: 100, valor: l, alMover: (v) => { l = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Noches que se quedan", min: 1, max: 3, paso: 0.1, valor: e, formato: (v) => fijo(v, 1), alMover: (v) => { e = v; pinta(); } });
  const m3 = mando(g, { rotulo: "Camas cerradas diez días", min: 0, max: 300, paso: 50, valor: k, alMover: (v) => { k = v; pinta(); } });
  casos([m1, m2, m3], [["Abril", [2500, 2.4, 100]], ["Todo abierto", [2500, 2.4, 0]], ["Temporada alta", [4000, 3, 0]]]);
  const pinta = () => {
    const W = s.ancho(), N = l * e, D = 15000 - 10 * k, n = (100 * N) / D, b = N / 150;
    pon(s, W, 216, txt(0, 14, "500 camas por 30 noches", { w: 600 }) + rec(0, 26, W, 40, C.poblacion, filete) + rec(0, 26, (N / 15000) * W, 40, C.estimacion) + (k ? rec((D / 15000) * W, 26, W - (D / 15000) * W, 40, C.muestra) : "") + leyenda(0, 92, C.estimacion, "usadas") + leyenda(W / 3, 92, C.poblacion, "libres") + leyenda((2 * W) / 3, 92, C.muestra, "cerradas") + barra(W, 134, n, 100, "Ocupación neta", `${fijo(n, 1)} %`, C.estimacion) + barra(W, 188, b, 100, "Ocupación bruta", `${fijo(b, 1)} %`, C.claro));
    cuenta(c.raiz, `= ${l} × ${fijo(e, 1)} / (500 × 30 - ${k} × 10) = <b>${fijo(n / 100, 3)}</b>`);
    nota.textContent = k === 0 ? "Sin cierres, la neta y la bruta son iguales." : `La neta no cuenta las camas cerradas: sale ${fijo(n - b, 1)} puntos más alta.`;
  };
  c.dibuja(pinta);
};

/** El gasto total y lo que queda como nuevo. */
export const gastoNuevo: Figura = (c) => {
  let v = 4000, q = 20, a = 30;
  const s = svg(c.raiz, "Gasto de vecinos y de visitantes, y la parte nueva"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz), p = (z: number) => `${z} %`;
  const m1 = mando(g, { rotulo: "Asistentes de fuera, de 10 000", min: 500, max: 9000, paso: 500, valor: v, formato: miles, alMover: (z) => { v = z; pinta(); } });
  const m2 = mando(g, { rotulo: "Movieron la fecha", min: 0, max: 50, paso: 5, valor: q, formato: p, alMover: (z) => { q = z; pinta(); } });
  const m3 = mando(g, { rotulo: "Ya estaban ahí", min: 0, max: 50, paso: 5, valor: a, formato: p, alMover: (z) => { a = z; pinta(); } });
  casos([m1, m2, m3], [["El festival", [4000, 20, 30]], ["Fiesta del barrio", [500, 20, 30]], ["Vienen solo por él", [8000, 5, 5]]]);
  const pinta = () => {
    const W = s.ancho(), ve = (10000 - v) * 40, nu = v * (1 - (q + a) / 100) * 180, ig = v * 180 - nu, T = ve + nu + ig, x = (z: number) => (z / T) * W;
    pon(s, W, 212, rotulo(W, 26, "Lo que gastaron todos", `${miles(T)} soles`) + rec(0, 26, x(nu), 40, C.estimacion, TINTA) + rec(x(nu), 26, x(ig), 40, C.claro, TINTA) + rec(x(nu + ig), 26, x(ve), 40, C.poblacion, TINTA) + rotulo(W, 100, "Gasto nuevo", `${miles(nu)} soles`) + rec(0, 100, W, 28, C.poblacion, filete) + rec(0, 100, x(nu), 28, C.estimacion) + leyenda(0, 160, C.estimacion, "de fuera, por el evento") + leyenda(0, 182, C.claro, "de fuera, habrían ido igual") + leyenda(0, 204, C.poblacion, "vecinos"));
    cuenta(c.raiz, `= ${v} × (1 - ${q} / 100 - ${a} / 100) × 180 = <b>${fijo(nu, 0)}</b>`);
    nota.textContent = `De cada 100 soles gastados en el evento, ${fijo((100 * nu) / T, 0)} son nuevos para la ciudad.`;
  };
  c.dibuja(pinta);
};

/** Grupos en un sendero y los tres límites. */
export const capacidadCarga: Figura = (c) => {
  let d = 50, r = 72, m = 45;
  const s = svg(c.raiz, "Grupos repartidos en un sendero y capacidad física, real y efectiva"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz), p = (z: number) => `${z} %`;
  const m1 = mando(g, { rotulo: "Metros entre grupos", min: 20, max: 100, paso: 5, valor: d, alMover: (z) => { d = z; pinta(); } });
  const m2 = mando(g, { rotulo: "Queda tras terreno y lluvia", min: 20, max: 100, paso: 1, valor: r, formato: p, alMover: (z) => { r = z; pinta(); } });
  const m3 = mando(g, { rotulo: "Personal y equipo que hay", min: 10, max: 100, paso: 5, valor: m, formato: p, alMover: (z) => { m = z; pinta(); } });
  casos([m1, m2, m3], [["El ejemplo", [50, 72, 45]], ["30 metros entre grupos", [30, 72, 45]], ["Personal completo", [50, 72, 100]]]);
  const pinta = () => {
    const W = s.ancho(), F = (670 / (17 + d)) * 5, R = (F * r) / 100, E = (R * m) / 100, x = (v: number) => (v / 670) * W, k = Math.floor((670 + d) / (17 + d));
    pon(s, W, 230, txt(0, 14, "Un turno en el sendero, 670 metros", { w: 600 }) + rec(0, 32, W, 12, C.poblacion, filete) + Array.from({ length: k }, (_, i) => rec(x(i * (17 + d)), 28, x(17), 20, C.muestra)).join("") + barra(W, 88, F, 95, "Física", `${fijo(F, 1)} grupos al día`, C.claro) + barra(W, 146, R, 95, "Real", fijo(R, 1), C.claro) + barra(W, 204, E, 95, "Efectiva", fijo(E, 1), C.estimacion));
    cuenta(c.raiz, `= 670 / (17 + ${d}) × 10 / 2 = <b>${fijo(F, 1)}</b>`);
    nota.textContent = `Límite: ${Math.floor(E)} grupos al día, ${Math.floor(E) * 17} personas. ${d === 50 ? "Con otra distancia entre grupos sale otro número." : "Lo único que cambió en el sendero es una decisión."}`;
  };
  c.dibuja(pinta);
};

/** Ritmo de una sala y parte de visitantes atentos, frente a lo típico. */
export const visitaMuseo: Figura = (c) => {
  let m = 280, t = 14, d = 18;
  const s = svg(c.raiz, "Una sala según su ritmo y sus visitantes atentos"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Metros cuadrados", min: 100, max: 900, paso: 20, valor: m, alMover: (z) => { m = z; pinta(); } });
  const m2 = mando(g, { rotulo: "Minutos en la sala", min: 3, max: 30, paso: 1, valor: t, alMover: (z) => { t = z; pinta(); } });
  const m3 = mando(g, { rotulo: "Atentos, de 50", min: 0, max: 50, paso: 1, valor: d, alMover: (z) => { d = z; pinta(); } });
  casos([m1, m2, m3], [["El ejemplo", [280, 14, 18]], ["Sala que se cruza", [400, 6, 4]], ["Pocos, y a fondo", [200, 12, 8]]]);
  const pinta = () => {
    const W = s.ancho(), R = m / t, P = 2 * d, x0 = 40, H = 190, y0 = 28, X = (v: number) => x0 + ((W - x0) * Math.min(v, 60)) / 60, Y = (v: number) => y0 + H - (v / 100) * H, B = R < 28, A = P > 26;
    pon(s, W, 280, txt(0, 14, "Visitantes atentos", { w: 600 }) + rec(x0, y0, W - x0, H, C.poblacion, filete) + rec(x0, y0, X(28) - x0, Y(26) - y0, C.claro) + lin([X(28), y0], [X(28), y0 + H], C.tinta, 2, 'stroke-dasharray="5 4"') + lin([x0, Y(26)], [W, Y(26)], C.tinta, 2, 'stroke-dasharray="5 4"') + [0, 50, 100].map((v) => txt(x0 - 6, Y(v) + (v === 100 ? 12 : v ? 5 : 0), v, { a: "end", t: 13 })).join("") + [0, 20, 40, 60].map((v) => txt(X(v), y0 + H + 18, v, { a: v === 60 ? "end" : "middle", t: 13 })).join("") + circ(X(R), Y(P), 11, C.estimacion, 'stroke="#fff" stroke-width="3"') + txt(W, y0 + H + 42, "metros cuadrados por minuto", { a: "end", w: 600, t: 14 }));
    cuenta(c.raiz, `= ${m} / ${t} = <b>${fijo(R, 1)}</b>`);
    nota.textContent = B && A ? "En la zona celeste: se quedan más y miran más que en una exposición típica." : B ? "Se quedan tiempo, y casi todos en pocas piezas." : A ? "Paran en muchas piezas, y poco rato en cada una." : "La gente cruza la sala. Las líneas cortadas marcan lo típico.";
  };
  c.dibuja(pinta);
};

/** Área: parte que lee por libros de cada lector. */
export const habitoLectura: Figura = (c) => {
  let p = 47, q = 4;
  const s = svg(c.raiz, "Un rectángulo: el ancho es la parte que lee y el alto, los libros por lector"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Leyó al menos un libro", min: 5, max: 100, paso: 1, valor: p, formato: (v) => `${v} %`, alMover: (z) => { p = z; pinta(); } });
  const m2 = mando(g, { rotulo: "Libros por lector", min: 1, max: 8, paso: 0.1, valor: q, formato: (v) => fijo(v, 1), alMover: (z) => { q = z; pinta(); } });
  casos([m1, m2], [["Perú, 2022", [47, 4]], ["Más lectores", [60, 3.4]], ["Los mismos leen más", [47, 4.3]]]);
  const pinta = () => {
    const W = s.ancho(), H = 180, y0 = 26, M = (p / 100) * q, X = (p / 100) * W, h = (v: number) => (v / 8) * H, b = y0 + H;
    pon(s, W, 262, txt(0, 14, "Libros al año", { w: 600 }) + rec(0, y0, W, H, C.poblacion, filete) + rec(0, b - h(q), X, h(q), C.claro, TINTA) + lin([0, b - h(M)], [W, b - h(M)], C.estimacion, 4) + txt(Math.max(4, X - 6), b - h(q) - 8, `por lector: ${fijo(q, 1)}`, { a: X > 110 ? "end" : "start", w: 600, t: 14 }) + txt(W - 4, b - h(M) + (h(M) > 26 ? 18 : -8), `por persona: ${fijo(M, 1)}`, { a: "end", w: 600, t: 14 }) + txt(0, b + 20, `leen: ${p} %`, { t: 14 }) + (p < 75 ? txt(W, b + 20, `no leen: ${100 - p} %`, { a: "end", t: 14 }) : "") + txt(0, 254, "La línea reparte los libros entre todos.", { t: 14 }));
    cuenta(c.raiz, `= ${p} / 100 × ${fijo(q, 1)} = <b>${fijo(M, 2)}</b>`);
    nota.textContent = `Cada lector lee ${fijo(q, 1)} libros. Repartidos entre toda la población son ${fijo(M, 1)}.`;
  };
  c.dibuja(pinta);
};

/** Tres actividades y los límites de "al menos una". */
export const participacionCultural: Figura = (c) => {
  const a = 8.3, h = 8.2;
  let m = 7.8, u = 14.9;
  const s = svg(c.raiz, "Porcentajes de tres actividades y de quienes hicieron al menos una"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz), f = (z: number) => `${fijo(z, 1)} %`;
  const m1 = mando(g, { rotulo: "Hizo al menos una", min: 5, max: 40, paso: 0.1, valor: u, formato: f, alMover: (z) => { u = z; pinta(); } });
  const m2 = mando(g, { rotulo: "Museo", min: 0, max: 20, paso: 0.1, valor: m, formato: f, alMover: (z) => { m = z; pinta(); } });
  casos([m1, m2], [["Perú, 2023", [14.9, 7.8]], ["Van siempre los mismos", [8.3, 7.8]], ["Cada una, su público", [24.3, 7.8]]]);
  const pinta = () => {
    const W = s.ancho(), S = a + h + m, mx = Math.max(a, h, m), X = (v: number) => (v / 40) * W, U = Math.min(S, Math.max(mx, u)), k = S / U, fuera = Math.abs(U - u) > 0.05;
    pon(s, W, 246, rotulo(W, 26, "La suma", f(S)) + rec(0, 26, X(a), 26, C.claro, TINTA) + rec(X(a), 26, X(h), 26, C.poblacion, TINTA) + rec(X(a + h), 26, X(m), 26, C.muestra, TINTA) + leyenda(0, 78, C.claro, "arqueológico") + leyenda(W * 0.4, 78, C.poblacion, "histórico") + leyenda(W * 0.74, 78, C.muestra, "museo") + rotulo(W, 124, "Al menos una", f(U)) + rec(0, 124, W, 26, C.poblacion, filete) + rec(0, 124, X(U), 26, C.estimacion) + lin([X(mx), 156], [X(mx), 172], C.tinta, 3) + lin([X(S), 156], [X(S), 172], C.tinta, 3) + lin([X(mx), 164], [X(S), 164], C.tinta, 2) + txt(X(mx), 192, "la mayor", { t: 13 }) + txt(X(S), 192, "la suma", { t: 13, a: X(S) > W - 60 ? "end" : "middle" }) + txt(0, 236, `Actividades por participante: ${fijo(k, 2)}`, { w: 600 }));
    cuenta(c.raiz, `= (${fijo(a, 1)} + ${fijo(h, 1)} + ${fijo(m, 1)}) / ${fijo(U, 1)} = <b>${fijo(k, 2)}</b>`);
    nota.textContent = fuera ? `Con esos porcentajes, "al menos una" solo puede ir de ${fijo(mx, 1)} a ${fijo(S, 1)} %.` : S - U < 0.05 ? "Nadie hizo dos: solo aquí se pueden sumar." : k < 1.05 ? "Pocas personas hicieron más de una. La suma ya se pasa un poco." : U - mx < 0.1 ? "Van siempre los mismos: quien hizo una hizo casi todas." : `Cada participante hizo ${fijo(k, 1)} actividades distintas, en promedio.`;
  };
  c.dibuja(pinta);
};

const HORAS = [20, 10, 30, 60];
/** Cuatro pasadas en un día y las visitas que resultan. */
export const usoParque: Figura = (c) => {
  let t = 60, d = 45, h = 12;
  const s = svg(c.raiz, "Personas presentes en cuatro pasadas y su promedio"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Presentes en la última pasada", min: 0, max: 100, paso: 2, valor: t, alMover: (z) => { t = z; pinta(); } });
  const m2 = mando(g, { rotulo: "Lo que dura una visita", min: 15, max: 180, paso: 15, valor: d, formato: (v) => `${v} min`, alMover: (z) => { d = z; pinta(); } });
  const m3 = mando(g, { rotulo: "Horas abiertas", min: 6, max: 18, paso: 1, valor: h, alMover: (z) => { h = z; pinta(); } });
  casos([m1, m2, m3], [["El ejemplo", [60, 45, 12]], ["Visitas de dos horas", [60, 120, 12]], ["Sin luz de noche", [4, 45, 12]]]);
  const pinta = () => {
    const W = s.ancho(), Q = [...HORAS.slice(0, 3), t], M = Q.reduce((a, b) => a + b, 0) / 4, H = 140, y0 = 30, b = y0 + H, Y = (v: number) => b - (v / 100) * H, w = W / 4, V = (M * h * 60) / d;
    pon(s, W, 268, txt(0, 14, "Presentes en cada pasada", { w: 600 }) + rec(0, y0, W, H, C.poblacion, filete) + Q.map((v, i) => rec(i * w + w * 0.2, Y(v), w * 0.6, b - Y(v), C.muestra) + txt(i * w + w / 2, b + 18, v, { a: "middle", w: 600 })).join("") + lin([0, Y(M)], [W, Y(M)], C.estimacion, 4) + leyenda(0, b + 46, C.estimacion, `promedio: ${fijo(M, 1)}`) + txt(0, b + 80, `Horas de uso: ${miles(M * h)}`, { t: 14 }) + txt(W, b + 80, `Visitas: ${miles(V)}`, { a: "end", w: 600 }));
    cuenta(c.raiz, `= ${fijo(M, 1)} × ${h} / (${d} / 60) = <b>${fijo(V, 0)}</b>`);
    nota.textContent = d > 90 ? "Con visitas largas, los mismos presentes son menos visitas." : `En las cuatro pasadas se vio a ${Q.reduce((a, x) => a + x, 0)}. En el día hubo unas ${miles(V)} visitas.`;
  };
  c.dibuja(pinta);
};

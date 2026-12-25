import { fijo, num } from "../comun/numeros";
import { C, casos, circ, cuenta, dato, dice, el, filete, lin, mando, rec, svg, txt, type Figura } from "./kit";
import { conNotas } from "./notas";

const TINTA = `stroke="${C.tinta}" stroke-width="1.5"`;
type Lienzo = ReturnType<typeof svg>;
const pon = (s: Lienzo, W: number, H: number, d: string, o: Parameters<typeof conNotas>[3] = {}) => { const N = conNotas(W, H, d, o); s.pon(N.W, N.H, N.s); };
const rotulo = (W: number, y: number, t: string, z: string) => txt(0, y - 8, t, { w: 600 }) + txt(W, y - 8, z, { a: "end", w: 600 });
/** Barra de 0 a `max` con su rótulo y su cifra arriba. */
const barra = (W: number, y: number, v: number, max: number, t: string, z: string, color: string) => rotulo(W, y, t, z) + rec(0, y, W, 22, C.poblacion, filete) + rec(0, y, W * Math.min(1, Math.max(0, v / max)), 22, color);
const leyenda = (X: number, y: number, z: string, t: string) => rec(X, y - 11, 14, 14, z, TINTA) + txt(X + 20, y, t, { t: 14 });

/** Autos que pasan por un punto y autos que hay en la foto del tramo. */
export const velocidadMedia: Figura = (c) => {
  let l = 30, q = 60;
  const s = svg(c.raiz, "Autos que pasan en una hora y autos en una foto de diez kilómetros"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Velocidad de los lentos, en km/h", min: 10, max: 60, paso: 5, valor: l, alMover: (v) => { l = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Lentos que pasan por hora", min: 0, max: 120, paso: 10, valor: q, alMover: (v) => { q = v; pinta(); } });
  casos([m1, m2], [["El ejemplo", [30, 60]], ["Muy lentos", [10, 60]], ["Todos iguales", [60, 60]]]);
  const pinta = () => {
    const W = s.ancho(), a = q / l, b = 1, t = (q * l + 3600) / (q + 60), e = (q + 60) / (a + b), X = (v: number) => (v / 70) * W;
    const parte = (y: number, r: string, p: number) => txt(0, y - 8, r, { w: 600 }) + rec(0, y, W, 30, C.estimacion, filete) + rec(0, y, W * p, 30, C.muestra) + (p > 0.2 ? txt(8, y + 20, `${fijo(100 * p, 0)} % lentos`, { t: 14, w: 600, color: C.poblacion }) : "");
    pon(s, W, 262, parte(24, "Los que pasan en una hora", q / (q + 60)) + parte(88, "Los que están en la pista", a / (a + b)) + txt(0, 146, "Azul: autos a 60 km/h.", { t: 13 }) + rec(0, 184, W, 10, C.poblacion, filete)
      + circ(X(t), 189, 10, C.claro, TINTA) + txt(X(t), 172, `punto, ${fijo(t, 1)}`, { a: t > 50 ? "end" : "middle", t: 14, w: 600 }) + circ(X(e), 189, 10, C.estimacion, TINTA) + txt(X(e), 218, `tramo, ${fijo(e, 1)}`, { a: e > 50 ? "end" : "middle", t: 14, w: 600 }) + txt(0, 244, "0 km/h", { t: 13 }) + txt(W, 244, "70 km/h", { a: "end", t: 13 }));
    cuenta(c.raiz, `= (${q} + 60) / (${q} / ${l} + 60 / 60) = <b>${fijo(e, 1)}</b>`);
    nota.textContent = Math.abs(t - e) < 0.05 ? "Todos van a la misma velocidad: las dos medias son iguales." : `Un radar daría ${fijo(t - e, 1)} km/h más que la media de los autos que están en la pista.`;
  };
  c.dibuja(pinta);
};

/** Siete días contados, su promedio y la corrección del mes. */
export const traficoDiario: Figura = (c) => {
  let mes = 5000, sab = 1300;
  const D = ["L", "M", "X", "J", "V", "S", "D"], s = svg(c.raiz, "Vehículos de cada día de la semana, su promedio y el IMDA"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Peaje: día promedio del mes", min: 3000, max: 7500, paso: 100, valor: mes, alMover: (v) => { mes = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Autos del sábado", min: 600, max: 2000, paso: 50, valor: sab, alMover: (v) => { sab = v; pinta(); } });
  casos([m1, m2], [["El ejemplo", [5000, 1300]], ["Mes flojo", [3600, 1300]], ["Feria el sábado", [5000, 2000]]]);
  const pinta = () => {
    const W = s.ancho(), V = [900, 850, 880, 900, 1100, sab, 1070], T = V.reduce((a, b) => a + b, 0), p = T / 7, F = 4500 / mes, I = p * F, H = 160, y0 = 28, q = W / 7, Y = (v: number) => y0 + H * (1 - Math.min(v, 2200) / 2200);
    pon(s, W, y0 + H + 80, txt(0, 14, "Autos en cada día contado", { w: 600 }) + rec(0, y0, W, H, C.poblacion, filete) + V.map((v, i) => rec(i * q + 5, Y(v), q - 10, y0 + H - Y(v), C.muestra) + txt(i * q + q / 2, y0 + H + 18, D[i], { a: "middle", t: 13 }) + txt(i * q + q / 2, y0 + H - 10, num(v), { a: "middle", t: 12, w: 600, color: C.poblacion })).join("") + lin([0, Y(I)], [W, Y(I)], C.estimacion, 5) + leyenda(0, y0 + H + 46, C.muestra, `semana, ${num(Math.round(p))}`) + leyenda(W / 2, y0 + H + 46, C.estimacion, `IMDA, ${num(Math.round(I))}`) + txt(0, y0 + H + 72, "En el peaje, el día promedio del año es 4500.", { t: 13 }));
    cuenta(c.raiz, `= ${T} / 7 × 4500 / ${mes} = <b>${fijo(I, 0)}</b>`);
    nota.textContent = Math.abs(F - 1) < 0.005 ? "Es un mes como cualquiera: no hay nada que corregir." : F < 1 ? `En este mes pasan más autos de lo normal. Se corrige hacia abajo, por ${fijo(F, 2)}.` : `En este mes pasan menos autos de lo normal. Se corrige hacia arriba, por ${fijo(F, 2)}.`;
  };
  c.dibuja(pinta);
};

/** Cinco horas y el rato observado en cada una. */
export const conteoPeatones: Figura = (c) => {
  let m = 10, ini = 0;
  // Personas por cada diez minutos, de 9 a. m. a 2 p. m.
  const P = [18, 20, 19, 24, 21, 22, 30, 34, 37, 41, 39, 43, 52, 58, 63, 60, 57, 62, 50, 47, 44, 42, 45, 40, 33, 31, 30, 27, 29, 28], real = P.reduce((a, b) => a + b, 0);
  const s = svg(c.raiz, "Personas en cada rato de diez minutos y los ratos que se cuentan"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Minutos contados por hora", letra: "m", min: 10, max: 60, paso: 10, valor: m, alMover: (v) => { m = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Se empieza en el minuto", min: 0, max: 50, paso: 10, valor: ini, alMover: (v) => { ini = v; pinta(); } });
  casos([m1, m2], [["Diez minutos", [10, 0]], ["Media hora", [30, 0]], ["Diez, al final", [10, 50]]]);
  const pinta = () => {
    const W = s.ancho(), H = 140, y0 = 28, q = W / 30, si = P.map((_, i) => { const d = ((i % 6) - ini / 10 + 6) % 6; return d < m / 10; }), t = P.reduce((a, v, i) => a + (si[i] ? v : 0), 0), T = (60 / m) * t, max = 1800;
    pon(s, W, y0 + H + 132, txt(0, 14, "Personas cada diez minutos", { w: 600 }) + rec(0, y0, W, H, C.poblacion, filete) + P.map((v, i) => rec(i * q + 1, y0 + H - v * 2, q - 2, v * 2, si[i] ? C.muestra : C.claro)).join("") + [0, 1, 2, 3, 4].map((h) => txt((h * 6 + 3) * q, y0 + H + 18, `${((h + 8) % 12) + 1} h`, { a: "middle", t: 13 })).join("") + barra(W, y0 + H + 54, T, max, "Estimado", num(Math.round(T)), C.estimacion) + lin([(W * real) / max, y0 + H + 48], [(W * real) / max, y0 + H + 82], C.real, 4) + txt((W * real) / max, y0 + H + 98, `real, ${num(real)}`, { a: "middle", t: 13, w: 600, color: C.real }) + txt(0, y0 + H + 122, "Negro: ratos contados.", { t: 13 }));
    cuenta(c.raiz, `= 60 / ${dato(m1, m)} × ${t} = <b>${num(Math.round(T))}</b>`);
    nota.textContent = m === 60 ? "Se contó todo: no hay nada que estimar." : `Con ${m} minutos por hora, el error es de ${fijo((100 * Math.abs(T - real)) / real, 1)} %.`;
  };
  c.dibuja(pinta);
};

/** Gente a bordo en cada tramo, frente a los asientos. */
export const pasajerosKm: Figura = (c) => {
  let u = 25, b = 5;
  const s = svg(c.raiz, "Gente a bordo en tres tramos y los asientos del bus"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Suben en el paradero 2", min: 0, max: 50, paso: 5, valor: u, alMover: (v) => { u = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Bajan en el paradero 2", min: 0, max: 20, paso: 5, valor: b, alMover: (v) => { b = v; pinta(); } });
  casos([m1, m2], [["El ejemplo", [25, 5]], ["Paradero de un colegio", [50, 0]], ["Casi vacío", [5, 20]]]);
  const pinta = () => {
    const W = s.ancho(), c2 = 20 + u - b, baja = Math.min(30, c2), B = [20, c2, c2 + 5 - baja], K = [2, 3, 1], H = 180, y0 = 28, Y = (v: number) => y0 + H * (1 - v / 78), pk = B.reduce((a, v, i) => a + v * K[i], 0), sub = 25 + u, mx = Math.max(...B); let x = 0;
    pon(s, W, y0 + H + 54, txt(0, 14, "Gente a bordo", { w: 600 }) + rec(0, y0, W, H, C.poblacion, filete) + B.map((v, i) => { const a = (W * K[i]) / 6, r = rec(x, Y(v), a, y0 + H - Y(v), v === mx ? C.estimacion : C.muestra, `stroke="${C.poblacion}" stroke-width="2"`) + txt(x + a / 2, Y(v) - 7, v, { a: "middle", w: 600 }) + txt(x + a / 2, y0 + H + 18, `${K[i]} km`, { a: "middle", t: 13 }); x += a; return r; }).join("") + lin([0, Y(35)], [W, Y(35)], C.tinta, 2, 'stroke-dasharray="6 4"') + txt(0, y0 + H + 46, "Línea cortada: 35 asientos. Azul: el tramo más cargado.", { t: 13 }));
    cuenta(c.raiz, `= ${B.map((v, i) => `${v} × ${K[i]}`).join(" + ")} = <b>${pk}</b>`);
    nota.textContent = `Suben ${sub} en total y viajan ${fijo(pk / sub, 1)} km cada uno. ${mx > 35 ? `En el peor tramo, ${mx - 35} van de pie.` : "Todos caben sentados."}`;
  };
  c.dibuja(pinta);
};

/** Tabla de viajes entre tres zonas y los cruces del río. */
export const origenDestino: Figura = (c) => {
  let cont = 100, nc = 30;
  const s = svg(c.raiz, "Tabla de viajes entre zonas y los cruces del río"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Cruces contados, en miles", min: 40, max: 200, paso: 10, valor: cont, alMover: (v) => { cont = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Viajes de Norte a Centro", min: 0, max: 60, paso: 5, valor: nc, alMover: (v) => { nc = v; pinta(); } });
  casos([m1, m2], [["El ejemplo", [100, 30]], ["Encuesta muy corta", [200, 30]], ["Coinciden", [80, 30]]]);
  const Z = ["Norte", "Centro", "Sur"];
  const pinta = () => {
    const W = s.ancho(), M = [[50, nc, 10], [28, 40, 25], [12, 25, 60]], x0 = 62, q = (W - x0) / 3, h = 40, y0 = 48, t = nc + 50, f = cont / t, cruza = (i: number, j: number) => (i === 0) !== (j === 0);
    pon(s, W, y0 + 3 * h + 132, txt(0, 14, "Viajes al día, en miles", { w: 600 }) + Z.map((z, j) => txt(x0 + q * (j + 0.5), y0 - 8, `a ${z}`, { a: "middle", t: 13, w: 600 })).join("") + M.map((r, i) => txt(0, y0 + h * i + 25, Z[i], { t: 14, w: 600 }) + r.map((v, j) => rec(x0 + q * j, y0 + h * i, q, h, cruza(i, j) ? C.estimacion : C.poblacion, filete) + txt(x0 + q * (j + 0.5), y0 + h * i + 26, v, { a: "middle", w: 600, color: cruza(i, j) ? C.poblacion : C.tinta })).join("")).join("") + txt(0, y0 + 3 * h + 20, "Azul: cruzan el río.", { t: 13 }) + barra(W, y0 + 3 * h + 52, t, 200, "Cruces según la encuesta", num(t), C.estimacion) + barra(W, y0 + 3 * h + 106, cont, 200, "Cruces contados en los puentes", num(cont), C.muestra));
    cuenta(c.raiz, `= ${cont} / (${nc} + 10 + 28 + 12) = <b>${fijo(f, 2)}</b>`);
    nota.textContent = Math.abs(f - 1) < 0.005 ? "La encuesta y el conteo coinciden." : f > 1 ? `A la encuesta le falta el ${fijo(100 - 100 / f, 0)} % de los cruces.` : `La encuesta da ${fijo(100 / f - 100, 0)} % más cruces de los que se contaron.`;
  };
  c.dibuja(pinta);
};

/** Diez millones de personas, los que ven televisión y los que ven el programa. */
export const ratingShare: Figura = (c) => {
  let en = 40, sh = 25;
  const s = svg(c.raiz, "Cien puntos de población, los que ven televisión y los que ven el programa"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Gente con el televisor prendido", min: 5, max: 80, paso: 5, valor: en, formato: (v) => `${v} %`, alMover: (v) => { en = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Share del programa", min: 5, max: 60, paso: 5, valor: sh, formato: (v) => `${v} %`, alMover: (v) => { sh = v; pinta(); } });
  casos([m1, m2], [["El ejemplo", [40, 25]], ["Noche de partido", [60, 20]], ["Medianoche", [10, 40]]]);
  const pinta = () => {
    const W = s.ancho(), r = (en * sh) / 100, d = W / 20, y0 = 28;
    pon(s, W, y0 + 5 * d + 88, txt(0, 14, "Cada punto es el 1 % de la gente", { w: 600 }) + rec(0, y0, W, 5 * d, C.poblacion, filete) + Array.from({ length: 100 }, (_, i) => { const a = Math.floor(i / 5), b = i % 5; return circ(a * d + d / 2, y0 + b * d + d / 2, d * 0.36, i < Math.round(r) ? C.estimacion : i < en ? C.claro : C.poblacion, TINTA); }).join("") + leyenda(0, y0 + 5 * d + 28, C.estimacion, "ven el programa") + leyenda(0, y0 + 5 * d + 54, C.claro, "ven otra cosa") + leyenda(0, y0 + 5 * d + 80, C.poblacion, "no ven televisión"));
    cuenta(c.raiz, `= ${en} × ${sh} / 100 = <b>${fijo(r, 1)}</b>`);
    nota.textContent = `${fijo(r, 1)} puntos de rating: ${fijo(r, 1)} de cada 100 personas. Entre los que miran televisión, ${sh} de cada 100.`;
  };
  c.dibuja(pinta);
};

/** Veinte viajes ordenados, con el promedio y el de un día malo. */
export const tiempoConfiable: Figura = (c) => {
  let base = 32, malo = 40;
  const forma = [0, 0.01, 0.02, 0.02, 0.03, 0.04, 0.05, 0.06, 0.07, 0.09, 0.1, 0.12, 0.14, 0.17, 0.21, 0.26, 0.33, 0.43, 0.85, 1];
  const s = svg(c.raiz, "Minutos de veinte viajes, del más corto al más largo"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Viaje más rápido, en minutos", min: 10, max: 60, paso: 1, valor: base, alMover: (v) => { base = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Demora del peor día", min: 0, max: 80, paso: 5, valor: malo, alMover: (v) => { malo = v; pinta(); } });
  casos([m1, m2], [["Avenida", [32, 40]], ["Vía larga", [42, 15]], ["Días muy malos", [32, 80]]]);
  const pinta = () => {
    const W = s.ancho(), T = forma.map((f) => base + f * malo), S = T.reduce((a, b) => a + b, 0), m = S / 20, p = T[18], H = 170, y0 = 28, q = W / 20, Y = (v: number) => y0 + H * (1 - v / 150);
    pon(s, W, y0 + H + 70, txt(0, 14, "Veinte viajes, del más corto al más largo", { w: 600 }) + rec(0, y0, W, H, C.poblacion, filete) + T.map((v, i) => rec(i * q + 2, Y(v), q - 4, y0 + H - Y(v), i === 18 ? C.estimacion : i === 19 ? C.claro : C.muestra)).join("") + lin([0, Y(m)], [W, Y(m)], C.tinta, 2, 'stroke-dasharray="6 4"') + txt(6, Y(m) - 8, `promedio, ${fijo(m, 0)}`, { t: 14, w: 600 }) + leyenda(0, y0 + H + 28, C.estimacion, `alcanza 19 de 20 días: ${fijo(p, 0)} minutos`) + txt(0, y0 + H + 60, "Celeste: el día que toma todavía más.", { t: 13 }));
    cuenta(c.raiz, `= (${fijo(p, 2)} − ${fijo(m, 1)}) / ${fijo(m, 1)} = <b>${fijo((p - m) / m, 2)}</b>`);
    nota.textContent = malo === 0 ? "Todos los días toma lo mismo: el promedio basta." : `Hay que salir con ${fijo(p, 0)} minutos, ${fijo((100 * (p - m)) / m, 0)} % más que el promedio.`;
  };
  c.dibuja(pinta);
};

/** Muertes y tasa por kilómetro de dos medios. */
export const muertesTransito: Figura = (c) => {
  let k = 900, m = 90;
  const s = svg(c.raiz, "Muertes, kilómetros y tasa por kilómetro en auto y en moto"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Millones de km en moto", min: 500, max: 12000, paso: 100, valor: k, alMover: (v) => { k = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Muertes en moto", min: 10, max: 200, paso: 5, valor: m, alMover: (v) => { m = v; pinta(); } });
  casos([m1, m2], [["El ejemplo", [900, 90]], ["Muchas más motos", [6000, 90]], ["Mismos kilómetros", [12000, 90]]]);
  const pinta = () => {
    const W = s.ancho(), t = (100 * m) / k, max = Math.max(12, t);
    const par = (y: number, r: string, a: number, b: number, tope: number, f: (v: number) => string) => txt(0, y, r, { w: 600 }) + [["Auto", a, C.muestra], ["Moto", b, C.estimacion]].map(([n, v, z], i) => txt(0, y + 24 + i * 26, String(n), { t: 14 }) + rec(46, y + 10 + i * 26, W - 116, 18, C.poblacion, filete) + rec(46, y + 10 + i * 26, ((W - 116) * (v as number)) / tope, 18, z as string) + txt(W, y + 24 + i * 26, f(v as number), { a: "end", t: 14, w: 600 })).join("");
    pon(s, W, 262, par(14, "Muertes en un año", 120, m, 200, num) + par(102, "Millones de kilómetros", 12000, k, 12000, num) + par(190, "Muertes por cada 100 millones de km", 1, t, max, (v) => fijo(v, 1)));
    cuenta(c.raiz, `= 100 × ${m} / ${k} = <b>${fijo(t, 1)}</b>`);
    nota.textContent = Math.abs(t - 1) < 0.05 ? "Cada kilómetro tiene el mismo riesgo en los dos." : t > 1 ? `Cada kilómetro en moto tiene ${fijo(t, 1)} veces el riesgo del auto.` : "Con tantos kilómetros, la moto sale con menos riesgo que el auto.";
  };
  c.dibuja(pinta);
};

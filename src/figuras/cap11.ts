import { azar, fijo, media, num, Phi, S2, suma, Sxy } from "../comun/numeros";
import { distrito, DISTRITOS, ESTUDIOS, GASTO, TODOS } from "./ciudad3d";
import { anima, apunta, boton, C, circ, dice, el, elige, entre, fila, FIGURA, filete, lin, mando, quebrada, real, rec, svg, txt, viajes, type Figura, type P2 } from "./kit";

/** Deja sitio arriba para las notas a mano. */
const baja = (alto: number, d: string) => `<g transform="translate(0 ${alto})">${d}</g>`;
const azulClaro = "#9db8e0", GRIS = ["#ffffff", "#b9bcc2", "#6d727b", C.muestra];
/** Un hogar de cada tres, para que la nube se lea. */
const POCOS = TODOS.filter((k) => (k * 7) % 3 === 0);
const pend = (x: number[], y: number[]) => Sxy(x, y) / S2(x);

/** Promedio del gasto por años de estudio y su recta. */
export const escalera: Figura = (c) => {
  let ver = true, igual = false, z = 0;
  const viaje = viajes(c);
  const V = [...new Set(ESTUDIOS)].sort((a, b) => a - b), G = V.map((x) => { const k = TODOS.filter((i) => ESTUDIOS[i] === x); return { x, n: k.length, m: media(k.map((i) => GASTO[i])) }; });
  const recta = (w: (g: (typeof G)[0]) => number) => { const W = suma(G.map(w)), mx = suma(G.map((g) => w(g) * g.x)) / W, my = suma(G.map((g) => w(g) * g.m)) / W, b = suma(G.map((g) => w(g) * (g.x - mx) * (g.m - my))) / suma(G.map((g) => w(g) * (g.x - mx) ** 2)); return [my - b * mx, b]; };
  const s = svg(c.raiz, "Gasto diario según años de estudio, con el promedio de cada nivel y la recta"), nota = dice(c.raiz), f = fila(c.raiz);
  boton(f, "Borrar o mostrar los hogares", () => { ver = !ver; pinta(); }, true);
  boton(f, "Cambiar el peso de los niveles", () => { igual = !igual; const de = z; viaje.va((u) => { z = entre(de, igual ? 1 : 0, u); pinta(); }); });
  const pinta = () => {
    const W = s.ancho(), H = Math.min(360, W * 0.8), X = (v: number) => 30 + (v / 18) * (W - 46), Y = (v: number) => H - 30 - (v / 50) * (H - 44), fin = recta(igual ? () => 1 : (g) => g.n)[1], prom = media(G.map((g) => g.n)), [a, b] = recta((g) => entre(g.n / prom, 1, z)), corta = W < 560, seis = G.find((g) => g.x === 6)!;
    s.pon(W, H, (ver ? POCOS.map((k) => circ(X(ESTUDIOS[k]) + ((k * 13) % 9) - 4, Y(GASTO[k]), 2.6, C.poblacion, 'stroke="rgba(22,25,31,.55)" stroke-width="1"')).join("") : "") + lin([30, H - 30], [W - 6, H - 30]) + lin([X(0), Y(a)], [X(18), Y(a + 18 * b)], C.estimacion, 5) + G.map((g) => circ(X(g.x), Y(g.m), entre(2.5 + Math.sqrt(g.n) * 0.75, 6, z), C.real, 'stroke="#fff" stroke-width="2.5"')).join("") + [0, 6, 12, 18].map((v) => txt(X(v), H - 9, v, { a: "middle" })).join("") + [10, 30, 50].map((v) => txt(0, Y(v) + 5, v)).join("")
      + apunta([corta ? 34 : 60, 34], [X(6), Y(seis.m) - 12], corta ? ["el promedio", "de este nivel"] : ["el gasto promedio", "de quienes estudiaron 6 años"], { a: "start" }) + apunta([W - 4, H - (corta ? 46 : 62)], [X(corta ? 15.5 : 13), Y(a + (corta ? 15.5 : 13) * b) + 9], corta ? ["la recta"] : ["la recta pasa cerca", "de todos los promedios"], { a: "end", debajo: true, curva: 0.16 }));
    nota.textContent = `Rojo: el gasto promedio de cada nivel de estudios. Azul: la recta, con pendiente ${fijo(fin, 2)}. ${igual ? "Ahora los 19 niveles pesan igual, tengan 3 hogares o 80, y la recta se mueve." : ver ? "Los puntos blancos son uno de cada tres hogares. Bórralos." : "Los hogares ya no están, y la recta es la misma: solo usa los promedios y sus tamaños."}`;
  };
  c.dibuja(pinta);
};

/** Quitar el promedio del distrito: las cuatro nubes comparten centro. */
export const residuos: Figura = (c) => {
  let t = 0, para = () => {};
  const mx = DISTRITOS.map((d) => media(d.map((k) => ESTUDIOS[k]))), my = DISTRITOS.map((d) => media(d.map((k) => GASTO[k]))), gx = media(ESTUDIOS), gy = media(GASTO);
  const s = svg(c.raiz, "Estudios y gasto, quitando poco a poco el promedio de cada distrito"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m = mando(g, { rotulo: "Quitar el promedio del distrito", min: 0, max: 100, paso: 1, valor: 0, formato: (v) => `${v} %`, alMover: (v) => { t = v / 100; pinta(); } });
  boton(fila(c.raiz), "Controlar por distrito", () => { para(); const de = t, a = t > 0.5 ? 0 : 1; para = anima(FIGURA, (u) => { t = de + (a - de) * u; m.pon(Math.round(t * 100)); pinta(); }); }, true);
  c.alSalir(() => para());
  const pinta = () => {
    const W = s.ancho(), H = Math.min(360, W * 0.8), X = (v: number) => 30 + (v / 18) * (W - 46), Y = (v: number) => H - 30 - (v / 50) * (H - 44);
    const x = ESTUDIOS.map((v, k) => v - t * (mx[distrito(k)] - gx)), y = GASTO.map((v, k) => v - t * (my[distrito(k)] - gy)), b = pend(x, y), corta = W < 560;
    s.pon(W, H, POCOS.map((k) => circ(X(x[k]) + ((k * 13) % 9) - 4, Y(y[k]), 3.2, GRIS[distrito(k)], 'stroke="rgba(22,25,31,.6)" stroke-width="1"')).join("") + lin([X(2), Y(gy + b * (2 - gx))], [X(16), Y(gy + b * (16 - gx))], C.estimacion, 5) + [3, 2, 1, 0].map((d) => circ(X(mx[d] - t * (mx[d] - gx)), Y(my[d] - t * (my[d] - gy)), 9, GRIS[d], 'stroke="#fff" stroke-width="3"') + circ(X(mx[d] - t * (mx[d] - gx)), Y(my[d] - t * (my[d] - gy)), 11, "none", filete)).join("") + lin([30, H - 30], [W - 6, H - 30]) + [0, 6, 12, 18].map((v) => txt(X(v), H - 9, v, { a: "middle" })).join("") + [10, 30, 50].map((v) => txt(0, Y(v) + 5, v)).join("")
      + apunta([corta ? 34 : 60, 34], [X(mx[0] - t * (mx[0] - gx)) - 3, Y(my[0] - t * (my[0] - gy)) - 14], corta ? ["el promedio", "de un distrito"] : ["el promedio de un distrito"], { a: "start" }) + apunta([W - 4, H - 44], [X(14), Y(gy + b * (14 - gx)) + 9], [t < 0.5 ? (corta ? "sube rápido" : "sube rápido: mezcla distritos") : corta ? "sube menos" : "sube menos: ya no los mezcla"], { a: "end", debajo: true, curva: 0.16 }));
    nota.textContent = `Del blanco al negro, los cuatro distritos; los círculos grandes son sus promedios. Pendiente: ${fijo(b, 2)}. ${t < 0.01 ? "Compara a todos los hogares, vivan donde vivan." : t > 0.99 ? "Compara hogares del mismo distrito. Es el coeficiente con control." : "A medio camino."}`;
  };
  c.dibuja(pinta);
};

/** La nube en 3D: estudios, gasto y, hacia el fondo, el distrito. */
export const sombra: Figura = (c) => {
  let g = 0, para = () => {};
  const w = DISTRITOS.map((d) => { const x = d.map((k) => ESTUDIOS[k]), y = d.map((k) => GASTO[k]), b = pend(x, y); return { b, a: media(y) - b * media(x), lo: Math.max(0, media(x) - 2 * Math.sqrt(S2(x))), hi: Math.min(18, media(x) + 2 * Math.sqrt(S2(x))) }; });
  const b0 = pend(ESTUDIOS, GASTO), a0 = media(GASTO) - b0 * media(ESTUDIOS), xd = ESTUDIOS.map((v, k) => v - media(DISTRITOS[distrito(k)].map((j) => ESTUDIOS[j]))), dentro = pend(xd, GASTO);
  const s = svg(c.raiz, "Nube de hogares en tres dimensiones"), nota = dice(c.raiz), caja = el("div", "mandos", "", c.raiz);
  const m = mando(caja, { rotulo: "Girar", min: 0, max: 70, paso: 1, valor: 0, formato: (v) => `${v}°`, alMover: (v) => { g = v; pinta(); } });
  const ir = (a: number) => { para(); const de = g; para = anima(FIGURA, (u) => { g = de + (a - de) * u; m.pon(Math.round(g)); pinta(); }); };
  c.alSalir(() => para());
  const f = fila(c.raiz);
  boton(f, "Abrir por distrito", () => ir(48), true); boton(f, "Ver de frente", () => ir(0));
  const pinta = () => {
    const W = s.ancho(), H = Math.min(400, W * 0.92), r = (g * Math.PI) / 180, K = (W - 24) / 27, cs = Math.cos(r), sn = Math.sin(r), alto = (H - 90) / 50;
    const P = (e: number, d: number, y: number): P2 => { const u = e - 9, v = (d - 1.5) * 7.5; return [W / 2 + (u * cs + v * sn) * K, H - 46 - y * alto - (v * cs - u * sn) * K * 0.32 * sn]; };
    let q = "";
    for (const d of [3, 2, 1, 0]) {
      if (g > 6) q += `<polygon points="${[P(0, d, 0), P(18, d, 0), P(18, d, 48), P(0, d, 48)].map((p) => p.join(",")).join(" ")}" fill="rgba(255,255,255,.13)" stroke="rgba(22,25,31,.35)"/>`;
      q += POCOS.filter((k) => distrito(k) === d).map((k) => circ(...P(ESTUDIOS[k] + (((k * 13) % 9) - 4) * 0.08, d, GASTO[k]), 3, g > 6 ? GRIS[d] : C.poblacion, 'stroke="rgba(22,25,31,.6)" stroke-width="1"')).join("");
      if (g > 6) q += real(P(w[d].lo, d, w[d].a + w[d].b * w[d].lo), P(w[d].hi, d, w[d].a + w[d].b * w[d].hi), 4);
    }
    if (g <= 6) q += lin(P(0, 1.5, a0), P(18, 1.5, a0 + 18 * b0), C.estimacion, 5);
    const corta = W < 560, arriba = P(5, 1, 48);
    s.pon(W, H + 30, baja(30, q + (g <= 6 ? lin(P(0, 1.5, 0), P(18, 1.5, 0)) + txt(W / 2, H - 14, "años de estudio, de 0 a 18", { a: "middle" }) : ""))
      + (g <= 6 ? apunta([2, corta ? 40 : 60], [P(9, 1.5, 0)[0] - 10, P(9, 1.5, a0 + 9 * b0 + 14)[1] + 24], corta ? ["parecen", "un solo grupo"] : ["desde aquí parecen", "un solo grupo"], { a: "start", curva: 0.08 }) : g > 25 ? apunta([2, 16], [arriba[0], arriba[1] + 26], ["cada lámina es un distrito"], { a: "start" }) : ""));
    nota.textContent = `De frente: ${fijo(b0, 2)} soles por año de estudio. Dentro del mismo distrito: ${fijo(dentro, 2)}. ${g <= 6 ? "El distrito está ahí, detrás, y no se ve. Gira la nube." : `Cada lámina es un distrito, y ahí la recta es más echada: ${w.map((x) => fijo(x.b, 2)).join(", ")}. La subida de frente mezclaba esa pendiente con el salto entre láminas.`}`;
  };
  c.dibuja(pinta);
};

/** Cuatrocientas personas y una puerta que deja pasar a quienes contestan. */
export const puerta: Figura = (c) => {
  let a = 0;
  const P0 = [[0.2, 0.6], [0.6, 0.8]], s = svg(c.raiz, "Cuatrocientas personas; en negro, quienes contestaron"), nota = dice(c.raiz), caja = el("div", "mandos", "", c.raiz);
  mando(caja, { rotulo: "Apertura a responder", min: 0, max: 100, paso: 1, valor: 0, formato: (v) => `${v} %`, alMover: (v) => { a = v / 100; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), cw = (W - 24) / 2, u = Math.min(cw / 20, 14), bh = u * 5, H = 2 * bh + 162, n = [0, 1].map((i) => [0, 1].map((f) => Math.round(100 * (P0[i][f] + a * (1 - P0[i][f])))));
    let q = "";
    [0, 1].forEach((i) => { const x0 = i * (cw + 24); q += txt(x0, 18, i ? "Con interés" : "Sin interés", { w: 600, t: 17 }); [1, 0].forEach((f, j) => { const y0 = 52 + j * (bh + 34); q += txt(x0, y0 - 8, f ? "confía" : "no confía", { t: 14 }); for (let k = 0; k < 100; k++) q += rec(x0 + (k % 20) * u, y0 + Math.floor(k / 20) * u, u - 1.5, u - 1.5, k < n[i][f] ? C.muestra : C.poblacion); }); });
    const pc = [0, 1].map((i) => (100 * n[i][1]) / (n[i][0] + n[i][1]));
    s.pon(W, H, q + [0, 1].map((i) => txt(i * (cw + 24), H - 8, `confía el ${fijo(pc[i], 0)} %`, { w: 600, t: 17, color: C.estimacion })).join("")
      + (a < 0.6 ? apunta([2, 2 * bh + 122], [u * 14, 2 * bh + 90], [cw < 200 ? "casi nadie" : "aquí casi nadie contestó"], { a: "start", debajo: true, curva: -0.1 }) + apunta([cw + 26, 2 * bh + 122], [cw + 24 + u * 14, 2 * bh + 90], [cw < 200 ? "contestaron más" : "aquí contestaron más"], { a: "start", debajo: true, curva: -0.1 }) : ""));
    nota.textContent = `En la población confía el 50 % en los dos lados. Entre quienes contestaron hay ${fijo(Math.abs(pc[0] - pc[1]), 0)} puntos de diferencia. ${a === 0 ? "Casi nadie contesta sin interés ni confianza, y esa selección produce la relación." : a > 0.99 ? "Contestaron todos y la relación desaparece." : "Mientras más personas contestan, menor es la relación."}`;
  };
  c.dibuja(pinta);
};

/** Una tabla de regresión con una sola fila que responde la pregunta. */
export const tablaDos: Figura = (c) => {
  const Q = [["Ver noticias", "0.12"], ["Interés en la política", "0.20"], ["Años de estudio", "0.03"], ["Edad", "0.01"]] as const;
  const D = [["Interés, estudios y edad son causas comunes. Este coeficiente ya las tiene en cuenta.", 1], ["Parte del efecto del interés pasa por ver noticias, que ya está en la tabla. Es un efecto parcial.", 0], ["Los estudios influyen en el interés y en las noticias. Aquí queda solo el efecto que no pasa por ninguna de las dos.", 0], ["La edad cambia los estudios, el interés y las noticias. Casi todo su efecto quedó repartido en otras filas.", 0]] as const;
  let i = 0;
  elige(c.raiz, Q.map((q, k) => [k, q[0]] as const), i, (v) => { i = v; pinta(); }, "Fila");
  const s = svg(c.raiz, "Tabla de regresión de la confianza en la municipalidad"), nota = dice(c.raiz);
  const pinta = () => {
    const W = s.ancho(), h = 46, H = 40 + 4 * h + 44;
    s.pon(W, H, txt(0, 22, "Confianza en la municipalidad", { w: 600, t: 16 }) + lin([0, 36], [W, 36], C.tinta, 3) + Q.map(([a, b], k) => (k === i ? rec(0, 38 + k * h, W, h - 2, D[k][1] ? C.estimacion : C.muestra) : "") + txt(12, 67 + k * h, a, { t: 17, color: k === i ? "#fff" : C.tinta }) + txt(W - 12, 67 + k * h, b, { a: "end", t: 19, w: 600, lectura: true, color: k === i ? "#fff" : C.tinta }) + lin([0, 38 + (k + 1) * h - 1], [W, 38 + (k + 1) * h - 1], C.tinta, 1)).join("")
      + apunta([W * 0.7, H - 6], [W * 0.7 + 6, 40 + (i + 1) * h], [D[i][1] ? "esta responde la pregunta" : "esta responde otra"], { debajo: true, curva: 0.06 }));
    nota.textContent = `La pregunta era si ver noticias cambia la confianza. ${D[i][0]} ${D[i][1] ? "Es la fila que se puede leer, si no falta otra causa." : "No debe leerse como el efecto de esa variable."}`;
  };
  c.dibuja(pinta);
};

/** Dos grupos con distinta dispersión: error común y error verdadero. */
export const abanico: Figura = (c) => {
  let sd = 3, n1 = 40;
  const s = svg(c.raiz, "Dos grupos con distinta dispersión y sus dos errores estándar"), nota = dice(c.raiz), caja = el("div", "mandos", "", c.raiz);
  mando(caja, { rotulo: "Desviación del grupo 1", min: 0.5, max: 4, paso: 0.5, valor: sd, formato: (v) => num(v, 1), alMover: (v) => { sd = v; pinta(); } });
  mando(caja, { rotulo: "Personas en el grupo 1", min: 20, max: 380, paso: 20, valor: n1, alMover: (v) => { n1 = v; pinta(); } });
  const z = Array.from({ length: 380 }, (_, k) => { const p = ((k * 0.6180339887 + 0.31) % 1) * 0.996 + 0.002; let a = -4, b = 4; while (b - a > 0.01) { const m = (a + b) / 2; if (Phi(m) < p) a = m; else b = m; } return a; });
  const r = azar(5), ancho = z.map(() => r());
  const pinta = () => {
    const n0 = 400 - n1, v = Math.sqrt(sd ** 2 / n1 + 1 / n0), co = Math.sqrt(sd ** 2 / n0 + 1 / n1), falsa = 2 * (1 - Phi((1.96 * co) / v)), W = s.ancho(), H = 300, cy = 104, k0 = 9, B = (e: number) => Math.min(W, (e / 0.95) * W);
    const nube = (n: number, sg: number, cx: number, f: string) => Array.from({ length: n }, (_, k) => circ(cx + (ancho[k] - 0.5) * Math.min(120, W * 0.32), cy - Math.max(-96, Math.min(96, z[k] * sg * k0)), 3.2, f, 'stroke="rgba(22,25,31,.6)" stroke-width="1"')).join("");
    const cima = (n: number, sg: number) => cy - Math.min(96, Math.max(...z.slice(0, n)) * sg * k0) + 34, corta = W < 560;
    s.pon(W, H + 40, baja(40, nube(n1, sd, W * 0.25, C.muestra) + nube(n0, 1, W * 0.75, C.poblacion) + lin([0, cy], [W, cy], C.estimacion, 3) + txt(0, 222, "error común", { w: 600 }) + rec(0, 230, B(co), 14, C.estimacion) + txt(0, 268, "error verdadero", { w: 600 }) + rec(0, 276, B(v), 14, C.real, 'stroke="#fff" stroke-width="2"'))
      + apunta([2, 16], [W * 0.25, cima(n1, sd)], [sd > 1 ? (corta ? "muy distintos" : "muy distintos entre sí") : sd === 1 ? "igual de distintos" : "más parecidos"], { a: "start" }) + apunta([W - 2, 16], [W * 0.75, cima(n0, 1)], [corta ? "el grupo 2" : "el grupo 2, siempre igual"], { a: "end" }));
    nota.textContent = `Grupo 1, ${n1} personas; grupo 2, ${n0}, con desviación 1. No hay diferencia real. Error común ${fijo(co, 2)}, verdadero ${fijo(v, 2)}. Con el error común se declara una diferencia el ${fijo(falsa * 100, falsa < 0.01 ? 1 : 0)} % de las veces, y debería ser el 5 %.${n1 === 200 ? " Con grupos iguales, los dos errores coinciden." : ""}`;
  };
  c.dibuja(pinta);
};

/** Dos rectas, una por grupo. */
export const interaccion: Figura = (c) => {
  let b1 = 4, b3 = 8;
  const s = svg(c.raiz, "Nota con y sin taller, por turno"), nota = dice(c.raiz), caja = el("div", "mandos", "", c.raiz);
  mando(caja, { rotulo: "Efecto en la mañana", min: -10, max: 15, paso: 1, valor: b1, alMover: (v) => { b1 = v; pinta(); } });
  mando(caja, { rotulo: "Interacción", min: -15, max: 15, paso: 1, valor: b3, alMover: (v) => { b3 = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), H = 260, x0 = 40, x1 = W - 74, Y = (v: number) => H - 34 - ((v - 24) / 56) * (H - 48), a = 60 + b1, b = 50 + b1 + b3;
    s.pon(W, H, lin([x0, 10], [x0, H - 34], azulClaro, 2) + lin([x1, 10], [x1, H - 34], azulClaro, 2) + lin([x0, Y(50)], [x1, Y(50 + b1)], C.tinta, 2, 'stroke-dasharray="7 6"') + (b3 ? real([x1, Y(50 + b1)], [x1, Y(b)], 5) : "") + quebrada([[x0, Y(60)], [x1, Y(a)]], C.estimacion, 5) + quebrada([[x0, Y(50)], [x1, Y(b)]], C.muestra, 5) + ([[x0, 60, C.estimacion], [x1, a, C.estimacion], [x0, 50, C.muestra], [x1, b, C.muestra]] as const).map(([x, v, f]) => circ(x, Y(v), 7, f, 'stroke="#fff" stroke-width="2"')).join("") + txt(0, Y(60) + 5, 60) + txt(0, Y(50) + 5, 50) + txt(x1 + 14, Y(a) + (Math.abs(a - b) < 4 && a < b ? 16 : 0) + 5, a, { w: 600, color: C.estimacion }) + txt(x1 + 14, Y(b) + (Math.abs(a - b) < 4 && b <= a ? 16 : 0) + 5, b, { w: 600 }) + txt(x0, H - 10, "sin taller", { a: "middle" }) + txt(x1, H - 10, "con taller", { a: "middle" })
      + (b3 ? apunta([b3 > 0 ? x1 - 30 : x0 + 14, H - 46], [x1 - 7, (Y(50 + b1) + Y(b)) / 2], [b3 > 0 ? (W < 560 ? "lo que gana de más" : "lo que la tarde gana de más") : W < 560 ? "lo que pierde" : "lo que la tarde pierde"], { a: b3 > 0 ? "end" : "start", debajo: true, curva: b3 > 0 ? 0.18 : -0.08 }) : ""));
    nota.textContent = `Azul, la mañana: el taller suma ${num(b1)}. Negro, la tarde: suma ${num(b1 + b3)}. La línea cortada es la tarde si el efecto fuera el mismo. ${b3 ? `Lo que se aparta, ${num(b3)}, es la interacción.` : "Aquí no hay interacción: las rectas son paralelas."}`;
  };
  c.dibuja(pinta);
};

/** El cambio exacto en porcentaje contra la lectura rápida. */
export const logaritmo: Figura = (c) => {
  let b = 0.4;
  const s = svg(c.raiz, "Cambio exacto en porcentaje y lectura rápida según el coeficiente"), nota = dice(c.raiz), caja = el("div", "mandos", "", c.raiz);
  mando(caja, { rotulo: "Coeficiente", min: -1, max: 1, paso: 0.05, valor: b, formato: (v) => fijo(v, 2), alMover: (v) => { b = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), H = 300, X = (v: number) => W / 2 + v * (W / 2 - 16), Y = (v: number) => H - 115 - v * 83, e = Math.exp(b) - 1;
    s.pon(W, H, lin([0, Y(0)], [W, Y(0)], C.tinta, 1.5) + lin([X(0), 6], [X(0), H - 24], C.tinta, 1.5) + lin([X(-1), Y(-1)], [X(1), Y(1)], C.tinta, 2, 'stroke-dasharray="7 6"') + quebrada([...Array(41).keys()].map((k) => [X(k / 20 - 1), Y(Math.exp(k / 20 - 1) - 1)] as P2), C.estimacion, 5) + circ(X(b), Y(e), 8, C.estimacion, 'stroke="#fff" stroke-width="2"') + (Math.abs(e - b) > 0.001 ? real([X(b), Y(b)], [X(b), Y(e)], 5) : "") + [-1, 0, 1].map((v) => txt(X(v), H - 6, v, { a: v < 0 ? "start" : v > 0 ? "end" : "middle" })).join("")
      + apunta([X(0.6), 18], [X(0.92), Y(Math.exp(0.92) - 1) - 5], [W < 560 ? "lo exacto" : "el cambio exacto"], { a: "end", curva: -0.12 }) + (Math.abs(e - b) > 0.03 ? (b > 0 ? apunta([W - 4, Y(0) + 56], [X(b) + 5, (Y(b) + Y(e)) / 2], ["error de la lectura rápida"], { a: "end", debajo: true, curva: 0.16 }) : apunta([4, 60], [X(b) - 3, Y(e) - 12], ["error de la lectura rápida"], { a: "start" })) : ""));
    nota.textContent = `Con un coeficiente de ${fijo(b, 2)}, y cambia ${fijo(100 * e, 1)} %. La lectura rápida (línea cortada) dice ${fijo(100 * b, 0)} %. ${Math.abs(b) <= 0.1 ? "Aquí casi no hay diferencia." : "La distancia en rojo es el error de esa lectura."}`;
  };
  c.dibuja(pinta);
};

import { fijo, num } from "../comun/numeros";
import { C, casos, circ, cuenta, dato, dice, el, filete, lin, mando, rec, svg, txt, type Figura } from "./kit";
import { conNotas } from "./notas";

const TINTA = `stroke="${C.tinta}" stroke-width="1.5"`;
const pct = (v: number, d = 0) => `${fijo(100 * v, d)} %`;
/** Un decimal solo cuando hace falta. */
const corto = (v: number) => fijo(v, Math.abs(v - Math.round(v)) < 0.05 ? 0 : 1);
type Lienzo = ReturnType<typeof svg>;
const pon = (s: Lienzo, W: number, H: number, d: string, o: Parameters<typeof conNotas>[3] = {}) => { const N = conNotas(W, H, d, o); s.pon(N.W, N.H, N.s); };
const rotulo = (W: number, y: number, t: string, z: string) => txt(0, y - 8, t, { w: 600 }) + txt(W, y - 8, z, { a: "end", w: 600 });
/** Barra de 0 a `max` con su rótulo y su cifra arriba. */
const barra = (W: number, y: number, v: number, max: number, t: string, z: string, color: string) => rotulo(W, y, t, z) + rec(0, y, W, 22, C.poblacion, filete) + rec(0, y, W * Math.min(1, Math.max(0, v / max)), 22, color);
const leyenda = (X: number, y: number, z: string, t: string) => rec(X, y - 11, 14, 14, z, TINTA) + txt(X + 20, y, t, { t: 14 });

/** Números entre 0 y 1, siempre los mismos para una semilla. */
const azar = (n: number, semilla: number) => { let x = semilla; return Array.from({ length: n }, () => (x = (x * 16807) % 2147483647) / 2147483647); };
const PAGOS = [38, 30, 26, 21, 17, 14, 12, 10, 8, 7, 6, 5, 4, 3, 3, 2, 2, 1, 1, 1].map((v) => 1000 * v);

/** Pagos como tramos de una cinta de soles, con un corte cada intervalo. */
export const unidadMonetaria: Figura = (c) => {
  let n = 8, t = 0.5, ini = 0.4;
  const s = svg(c.raiz, "Veinte pagos en una cinta de soles y los que toca revisar"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Sorteos", letra: "n", min: 3, max: 20, paso: 1, valor: n, alMover: (v) => { n = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Un pago revisado tiene mal", min: 0, max: 1, paso: 0.05, valor: t, formato: (v) => pct(v), alMover: (v) => { t = v; pinta(); } });
  const m3 = mando(g, { rotulo: "Inicio al azar, parte del intervalo", min: 0.05, max: 0.95, paso: 0.05, valor: ini, formato: (v) => pct(v), alMover: (v) => { ini = v; pinta(); } });
  casos([m1, m2, m3], [["Ocho sorteos", [8, 0.5, 0.4]], ["Ningún error", [8, 0, 0.4]], ["Veinte sorteos", [20, 0.5, 0.4]]]);
  const pinta = () => {
    const Y = PAGOS.reduce((a, b) => a + b, 0), I = Y / n, W = s.ancho(), filas = 4, por = Y / filas, u = W / por, y0 = 26, h = 48, corte = Array.from({ length: n }, (_, i) => (i + ini) * I);
    let a = 0, toca = 0; const d: string[] = [];
    PAGOS.forEach((v) => { const b = a + v, si = corte.some((k) => k >= a && k < b); if (si) toca++; for (let f = Math.floor(a / por); f * por < b - 1e-9; f++) { const p = Math.max(a, f * por), q = Math.min(b, (f + 1) * por); d.push(rec((p - f * por) * u + 1, y0 + f * h, Math.max(1, (q - p) * u - 2), 28, si ? C.muestra : C.poblacion, filete)); } a = b; });
    const marcas = corte.map((k) => { const f = Math.min(filas - 1, Math.floor(k / por)), x = Math.min(W - 2, Math.max(2, (k - f * por) * u)); return lin([x, y0 + f * h - 6], [x, y0 + f * h + 36], C.estimacion, 4); }).join("");
    pon(s, W, y0 + filas * h + 50, txt(0, 14, `20 pagos, ${num(Y)} soles`, { w: 600 }) + d.join("") + marcas + leyenda(0, y0 + filas * h + 14, C.muestra, `pagos por revisar, ${toca}`) + lin([7, y0 + filas * h + 24], [7, y0 + filas * h + 42], C.estimacion, 4) + txt(20, y0 + filas * h + 38, `un corte cada ${num(Math.round(I))} soles`, { t: 14 }));
    cuenta(c.raiz, `= ${Y} / ${dato(m1, n)} × ${dato(m2, fijo(t, 2))} = <b>${fijo((Y / n) * t, 0)}</b>`);
    nota.textContent = t === 0 ? `Ningún error en ${n} sorteos. Con ${n}, todavía podría haber hasta ${pct(Math.min(1, 3 / n))} del dinero en pagos con error.` : `Los pagos grandes casi siempre salen y los chicos, pocas veces. Se estiman ${num(Math.round(I * t))} soles con error.`;
  };
  c.dibuja(pinta);
};

/** Animales a los lados de un recorrido y los que se alcanzan a ver. */
export const conteoRecorrido: Figura = (c) => {
  let D = 40, z = 50;
  const s = svg(c.raiz, "Perros a los dos lados de un recorrido, vistos y no vistos"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Perros por km², de verdad", min: 20, max: 80, paso: 5, valor: D, alMover: (v) => { D = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Hasta dónde se ve bien", min: 20, max: 120, paso: 5, valor: z, formato: (v) => `${v} m`, alMover: (v) => { z = v; pinta(); } });
  casos([m1, m2], [["Calle despejada", [40, 100]], ["Mucho ruido visual", [40, 30]], ["Pocos perros", [20, 50]]]);
  const X0 = azar(320, 4801), Y0 = azar(320, 977), V0 = azar(320, 60013);
  const pinta = () => {
    // 10 km de largo y 200 m a cada lado: 4 km².
    const n = D * 4, W = s.ancho(), M = 96, y = (m: number) => M + 14 - (m / 200) * M; let vistos = 0, suma = 0;
    const d = Array.from({ length: n }, (_, i) => { const m = -200 + 400 * Y0[i], ve = V0[i] < Math.exp(-(m * m) / (2 * z * z)); if (ve) { vistos++; suma += m * m; } return circ(6 + X0[i] * (W - 12), y(m), 4, ve ? C.muestra : C.poblacion, TINTA); }).join("");
    const w = Math.round(Math.sqrt((Math.PI / 2) * (suma / Math.max(1, vistos)))), est = vistos / (2 * (w / 1000) * 10);
    pon(s, W, 282, rec(0, y(w), W, y(-w) - y(w), C.claro) + lin([0, y(0)], [W, y(0)], C.estimacion, 4) + d + leyenda(0, 236, C.muestra, `vistos, ${vistos}`) + leyenda(120, 236, C.poblacion, `se escaparon, ${n - vistos}`) + leyenda(0, 260, C.claro, `ancho efectivo, ${w} m por lado`));
    cuenta(c.raiz, `= ${vistos} / (2 × ${fijo(w / 1000, 3)} × 10) = <b>${fijo(est, 0)}</b> por km²`);
    nota.textContent = `El recorrido es la línea azul, de 10 km. Se vieron ${vistos} y la cuenta da ${fijo(est, 0)} por km². En realidad hay ${D}.${vistos < 40 ? " Con menos de 40 vistos, la cuenta se mueve mucho." : ""}`;
  };
  c.dibuja(pinta);
};

/** Lugares donde está y se vio, donde está y no se vio, y donde no está. */
export const deteccionVisitas: Figura = (c) => {
  let r = 80, p = 0.5, k = 2;
  const s = svg(c.raiz, "Cien lugares según si está lo que se busca y si se vio"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Lugares donde está", min: 10, max: 100, paso: 5, valor: r, alMover: (v) => { r = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Se ve en una visita", letra: "p", min: 0.1, max: 1, paso: 0.05, valor: p, formato: (v) => pct(v), alMover: (v) => { p = v; pinta(); } });
  const m3 = mando(g, { rotulo: "Visitas", letra: "K", min: 1, max: 6, paso: 1, valor: k, alMover: (v) => { k = v; pinta(); } });
  casos([m1, m2, m3], [["El ejemplo", [80, 0.5, 2]], ["Cuatro visitas", [80, 0.5, 4]], ["Difícil de ver", [80, 0.15, 2]]]);
  const pinta = () => {
    const f = 1 - (1 - p) ** k, v = Math.round(r * f), W = s.ancho(), u = W / 20, q = Math.min(24, u);
    const d = Array.from({ length: 100 }, (_, i) => rec((i % 20) * u + 1, 4 + Math.floor(i / 20) * (q + 2), u - 3, q - 1, i < v ? C.muestra : i < r ? C.claro : C.poblacion, filete)).join(""), y = 5 * (q + 2) + 24;
    pon(s, W, y + 52, d + leyenda(0, y, C.muestra, `está y se vio, ${v}`) + leyenda(0, y + 24, C.claro, `está y nadie lo vio, ${r - v}`) + leyenda(0, y + 48, C.poblacion, `no está, ${100 - r}`));
    cuenta(c.raiz, `= ${v} / (1 − (1 − ${dato(m2, fijo(p, 2))})<sup>${dato(m3, k)}</sup>) = <b>${fijo(v / f, 0)}</b>`);
    nota.textContent = r === v ? "Se vio en todos los lugares donde está. No hace falta corregir." : `Sin corregir se diría ${v} de 100. En ${r - v} lugares estaba y se anotó que no.`;
  };
  c.dibuja(pinta);
};

/** Grupos positivos y pruebas que se usan. */
export const pruebasGrupo: Figura = (c) => {
  let p = 0.02, k = 10;
  const s = svg(c.raiz, "Grupos positivos y negativos, y total de pruebas"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Casas con plomo", min: 0.005, max: 0.4, paso: 0.005, valor: p, formato: (v) => pct(v, 1), alMover: (v) => { p = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Casas por grupo", letra: "k", min: 2, max: 25, paso: 1, valor: k, alMover: (v) => { k = v; pinta(); } });
  casos([m1, m2], [["Plomo en el agua", [0.02, 10]], ["Muy común", [0.4, 10]], ["Parejas", [0.1, 2]]]);
  const pinta = () => {
    const gr = 1 - (1 - p) ** k, n = 100, pos = Math.round(n * gr), W = s.ancho(), u = W / 20, q = Math.min(20, u), y = 5 * (q + 2) + 40, tot = n * k, usa = n + pos * k, max = Math.max(tot, usa);
    const d = Array.from({ length: n }, (_, i) => rec((i % 20) * u + 1, 22 + Math.floor(i / 20) * (q + 2), u - 3, q - 1, i < pos ? C.muestra : C.poblacion, filete)).join("");
    pon(s, W, y + 138, rotulo(W, 22, "100 grupos", `${pos} positivos`) + d + barra(W, y + 34, tot, max, "Pruebas, una por casa", num(tot), C.claro) + barra(W, y + 92, usa, max, "Pruebas, por grupos y después casas", num(usa), C.estimacion));
    const G = Number(fijo(gr, 3));
    cuenta(c.raiz, `= 1 − (1 − ${fijo(G, 3)})<sup>1 / ${dato(m2, k)}</sup> = <b>${fijo(1 - (1 - G) ** (1 / k), 2)}</b>`);
    nota.textContent = usa < tot ? `Para saber cuáles son, se usa el ${pct(usa / tot)} de las pruebas.` : "Aquí no se ahorra nada: casi todos los grupos salen positivos y hay que probar otra vez.";
  };
  c.dibuja(pinta);
};

/** Un día con avisos en momentos sorteados. */
export const momentosAzar: Figura = (c) => {
  let h = 3.2, n = 6, dias = 7;
  const s = svg(c.raiz, "Un día de una persona y los avisos que caen en el transporte"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Horas de transporte, de verdad", min: 0.5, max: 8, paso: 0.1, valor: h, formato: (v) => fijo(v, 1), alMover: (v) => { h = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Avisos por día", min: 2, max: 12, paso: 1, valor: n, alMover: (v) => { n = v; pinta(); } });
  const m3 = mando(g, { rotulo: "Días", min: 1, max: 14, paso: 1, valor: dias, alMover: (v) => { dias = v; pinta(); } });
  casos([m1, m2, m3], [["Una semana", [3.2, 6, 7]], ["Un solo día", [3.2, 6, 1]], ["Dos semanas", [3.2, 12, 14]]]);
  const A = azar(200, 7919);
  const pinta = () => {
    const W = s.ancho(), X = (v: number) => (v / 16) * W, a = h / 2, viaje = (t: number) => (t >= 1 && t < 1 + a) || (t >= 15 - a && t < 15), H = Math.min(18, 170 / dias); let si = 0;
    const d = Array.from({ length: dias }, (_, i) => { const y = 24 + i * H; return rec(0, y, W, H - 2, C.poblacion, filete) + rec(X(1), y, X(a), H - 2, C.claro) + rec(X(15 - a), y, X(a), H - 2, C.claro) + Array.from({ length: n }, (_, j) => { const t = ((j + A[i * 12 + j]) * 16) / n, v = viaje(t); if (v) si++; return circ(Math.min(W - 6, Math.max(6, X(t))), y + (H - 2) / 2, Math.min(5, H / 2 - 2), v ? C.estimacion : C.muestra, 'stroke="#fff" stroke-width="1"'); }).join(""); }).join("");
    const y = 24 + dias * H, tot = n * dias, est = (si / tot) * 16;
    pon(s, W, y + 72, txt(0, 14, "6 a. m.", { t: 14 }) + txt(W, 14, "10 p. m.", { a: "end", t: 14 }) + d + leyenda(0, y + 22, C.claro, "en el transporte") + circ(7, y + 41, 5, C.estimacion) + txt(20, y + 46, `aviso en el transporte, ${si}`, { t: 14 }) + circ(7, y + 65, 5, C.muestra) + txt(20, y + 70, `aviso en otra parte, ${tot - si}`, { t: 14 }));
    cuenta(c.raiz, `= ${si} / ${tot} × 16 = <b>${fijo(est, 1)}</b>`);
    nota.textContent = `Con ${tot} avisos de una persona salen ${fijo(est, 1)} horas. Lo real es ${fijo(h, 1)}.${tot < 30 ? " Con tan pocos, un aviso más o menos cambia mucho." : ""}`;
  };
  c.dibuja(pinta);
};

/** Nombres de la lista: presentes, ausentes y de otro turno. */
export const presenciaVisitas: Figura = (c) => {
  let lista = 200, otro = 40, faltan = 24;
  const s = svg(c.raiz, "Nombres de la lista: presentes, ausentes y de otro turno"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Nombres en la lista", min: 100, max: 300, paso: 10, valor: lista, alMover: (v) => { lista = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Tenían otro turno", min: 0, max: 60, paso: 2, valor: otro, alMover: (v) => { otro = v; pinta(); } });
  const m3 = mando(g, { rotulo: "No estaban", min: 0, max: 40, paso: 1, valor: faltan, alMover: (v) => { faltan = v; pinta(); } });
  casos([m1, m2, m3], [["Una red de escuelas", [200, 40, 24]], ["Sin otros turnos", [200, 0, 24]], ["Muchos ausentes", [200, 40, 40]]]);
  const pinta = () => {
    const toca = lista - otro, W = s.ancho(), X = (v: number) => (v / lista) * W, est = toca - faltan;
    pon(s, W, 226, rotulo(W, 24, "La lista", num(lista)) + rec(0, 24, X(est), 40, C.estimacion) + rec(X(est), 24, X(faltan), 40, C.muestra) + rec(X(toca), 24, W - X(toca), 40, C.poblacion, filete) + leyenda(0, 92, C.estimacion, `estaban, ${est}`) + leyenda(0, 116, C.muestra, `no estaban, ${faltan}`) + leyenda(0, 140, C.poblacion, `otro turno, ${otro}`) + barra(W, 192, faltan / toca, 0.5, "Ausencia, en una escala hasta 50 %", pct(faltan / toca), C.muestra));
    cuenta(c.raiz, `= ${dato(m3, faltan)} / (${dato(m1, lista)} − ${dato(m2, otro)}) = <b>${fijo(faltan / toca, 2)}</b>`);
    nota.textContent = otro === 0 ? "A todos les tocaba estar. Se divide entre la lista entera." : `Dividir entre los ${lista} daría ${pct(faltan / lista)}, y escondería que a ${otro} no les tocaba.`;
  };
  c.dibuja(pinta);
};

/** Calendario de semanas con tres maneras de elegir siete días. */
export const semanaConstruida: Figura = (c) => {
  let modo = 1, sem = 1, vez = 1;
  const s = svg(c.raiz, "Notas por día en doce semanas y los días elegidos"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const NOM = ["Seguidos", "Uno de cada", "Al azar"];
  const m1 = mando(g, { rotulo: "Días elegidos", min: 0, max: 2, paso: 1, valor: modo, formato: (v) => NOM[v], alMover: (v) => { modo = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Semanas de lectura", min: 1, max: 3, paso: 1, valor: sem, alMover: (v) => { sem = v; pinta(); } });
  const m3 = mando(g, { rotulo: "Sorteo número", min: 1, max: 20, paso: 1, valor: vez, alMover: (v) => { vez = v; pinta(); } });
  casos([m1, m2, m3], [["Semana construida", [1, 1, 1]], ["Siete seguidos", [0, 1, 1]], ["Siete al azar", [2, 1, 1]]]);
  // 12 semanas. En las semanas 5 y 6 una noticia grande tapa el tema.
  const R = azar(84, 31337), notas = R.map((r, i) => { const d = i % 7, w = Math.floor(i / 7), b = [14, 13, 14, 15, 14, 10, 25][d]; return Math.round((b + 4 * (r - 0.5)) * (w === 4 || w === 5 ? 0.35 : 1)); }), real = notas.reduce((a, b) => a + b, 0) / 84;
  const pinta = () => {
    const A = azar(400, 100 + 7 * vez).slice(20), el7 = new Set<number>();
    if (modo === 0) { const i0 = Math.floor(A[0] * (12 - sem + 1)); for (let i = 0; i < 7 * sem; i++) el7.add(i0 * 7 + i); }
    else if (modo === 1) for (let d = 0; d < 7; d++) { const o = Array.from({ length: 12 }, (_, w) => w).sort((a, b) => A[d * 12 + a] - A[d * 12 + b]); for (let j = 0; j < sem; j++) el7.add(o[j] * 7 + d); }
    else for (const i of Array.from({ length: 84 }, (_, i) => i).sort((a, b) => A[a] - A[b]).slice(0, 7 * sem)) el7.add(i);
    const W = s.ancho(), x0 = 26, u = (W - x0) / 12, h = 26, y0 = 24, suma = [...el7].reduce((a, i) => a + notas[i], 0), n = el7.size, prom = suma / n;
    const d = ["L", "M", "M", "J", "V", "S", "D"].map((t, i) => txt(0, y0 + (i + 0.5) * h + 5, t, { w: 600 })).join("") + notas.map((v, i) => { const w = Math.floor(i / 7), q = i % 7, si = el7.has(i); return rec(x0 + w * u + 1, y0 + q * h + 1, u - 2, h - 2, si ? C.muestra : C.poblacion, filete) + txt(x0 + (w + 0.5) * u, y0 + (q + 0.5) * h + 5, v, { a: "middle", t: 13, color: si ? C.poblacion : C.tinta }); }).join("");
    const y = y0 + 7 * h + 38;
    pon(s, W, y + 82, txt(x0, 14, "12 semanas, notas por día", { w: 600 }) + d + barra(W, y, prom, 25, "Promedio de los días leídos", fijo(prom, 1), C.estimacion) + lin([(real / 25) * W, y - 4], [(real / 25) * W, y + 28], C.real, 4) + lin([2, y + 44], [2, y + 62], C.real, 4) + txt(14, y + 58, `promedio real, ${fijo(real, 1)}`, { t: 14 }));
    cuenta(c.raiz, `Promedio = ${suma} / ${n} = <b>${fijo(prom, 1)}</b>`);
    nota.textContent = `${modo === 0 ? "Días seguidos: si caen en la quinta o la sexta semana, una noticia grande lo tapa todo." : modo === 1 ? "Cada día de la semana sale el mismo número de veces." : "Al azar pueden salir varios domingos, o ninguno."} Mueve el número de sorteo para ver otra muestra.`;
  };
  c.dibuja(pinta);
};

/** Presentes a una hora y total que pasó. */
export const conteoAsistentes: Figura = (c) => {
  let a = 2400, q = 0.4, n = 200;
  const s = svg(c.raiz, "Personas presentes a las tres y total de asistentes"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Presentes a las 3", min: 200, max: 5000, paso: 100, valor: a, formato: num, alMover: (v) => { a = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Estaban a las 3, según la salida", min: 0.15, max: 1, paso: 0.01, valor: q, formato: (v) => pct(v), alMover: (v) => { q = v; pinta(); } });
  const m3 = mando(g, { rotulo: "Entrevistas a la salida", min: 50, max: 800, paso: 50, valor: n, alMover: (v) => { n = v; pinta(); } });
  casos([m1, m2, m3], [["La feria", [2400, 0.4, 200]], ["Un concierto", [2400, 0.95, 200]], ["Más entrevistas", [2400, 0.4, 800]]]);
  const pinta = () => {
    const T = a / q, e = 1.96 * Math.sqrt((q * (1 - q)) / n), lo = a / Math.min(1, q + e), hi = a / Math.max(0.02, q - e), W = s.ancho(), max = hi * 1.04, X = (v: number) => (v / max) * W;
    pon(s, W, 190, rotulo(W, 24, "Presentes a las 3", num(a)) + rec(0, 24, W, 28, C.poblacion, filete) + rec(0, 24, X(a), 28, C.muestra) + rotulo(W, 92, "Pasaron en el día", num(Math.round(T / 10) * 10)) + rec(0, 92, W, 28, C.poblacion, filete) + rec(0, 92, X(T), 28, C.estimacion) + rotulo(W, 158, "Margen", `${num(Math.round(lo / 10) * 10)} a ${num(Math.round(hi / 10) * 10)}`) + lin([X(lo), 170], [X(hi), 170], C.tinta, 4) + lin([X(lo), 161], [X(lo), 179], C.tinta, 4) + lin([X(hi), 161], [X(hi), 179], C.tinta, 4));
    cuenta(c.raiz, `= ${dato(m1, a)} / ${dato(m2, fijo(q, 2))} = <b>${fijo(T, 0)}</b>`);
    nota.textContent = q > 0.9 ? "Casi todos estaban a esa hora. El conteo solo ya da una buena idea." : `A las 3 se veía el ${pct(q)} de la gente. Pasaron ${fijo(T / a, 1)} veces los que había.`;
  };
  c.dibuja(pinta);
};

/** Un terreno con bosque y puntos sorteados. */
export const superficiePuntos: Figura = (c) => {
  let n = 100, vez = 1;
  const s = svg(c.raiz, "Terreno con dos manchas de bosque y puntos sorteados"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Puntos", min: 20, max: 400, paso: 20, valor: n, alMover: (v) => { n = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Sorteo número", min: 1, max: 20, paso: 1, valor: vez, alMover: (v) => { vez = v; pinta(); } });
  casos([m1, m2], [["100 puntos", [100, 1]], ["400 puntos", [400, 1]], ["20 puntos", [20, 3]]]);
  const E = [[0.28, 0.4, 0.2, 0.28], [0.74, 0.66, 0.16, 0.2]], dentro = (x: number, y: number) => E.some(([a, b, r, t]) => ((x - a) / r) ** 2 + ((y - b) / t) ** 2 < 1), area = 500 * Math.PI * (0.2 * 0.28 + 0.16 * 0.2);
  const pinta = () => {
    const W = s.ancho(), H = Math.min(230, W * 0.62), A = azar(840, 501 * vez + 13).slice(20); let k = 0;
    const pts = Array.from({ length: n }, (_, i) => { const x = A[2 * i], y = A[2 * i + 1], si = dentro(x, y); if (si) k++; return circ(5 + x * (W - 10), 5 + y * (H - 10), n > 200 ? 3 : 4, si ? C.muestra : C.poblacion, TINTA); }).join("");
    const est = (500 * k) / n, ee = 500 * Math.sqrt(((k / n) * (1 - k / n)) / n);
    pon(s, W, H + 90, rec(0, 0, W, H, C.poblacion, filete) + E.map(([a, b, r, t]) => `<ellipse cx="${fijo(5 + a * (W - 10), 1)}" cy="${fijo(5 + b * (H - 10), 1)}" rx="${fijo(r * (W - 10), 1)}" ry="${fijo(t * (H - 10), 1)}" fill="${C.claro}"/>`).join("") + pts + txt(0, H + 26, `Bosque estimado`, { w: 600 }) + txt(W, H + 26, `${corto(est)} km²`, { a: "end", w: 600 }) + txt(0, H + 52, "Margen", { w: 600 }) + txt(W, H + 52, `más o menos ${fijo(1.96 * ee, 0)} km²`, { a: "end", w: 600 }) + txt(0, H + 78, "Bosque real", { w: 600, color: C.real }) + txt(W, H + 78, `${corto(area)} km²`, { a: "end", w: 600, color: C.real }));
    cuenta(c.raiz, `= 500 × ${k} / ${dato(m1, n)} = <b>${corto(est)}</b>`);
    nota.textContent = `${k} de ${n} puntos cayeron en bosque. ${Math.abs(est - area) <= 1.96 * ee ? "El valor real está dentro del margen." : "Esta vez el valor real quedó fuera del margen. Pasa en 1 de cada 20 sorteos."}`;
  };
  c.dibuja(pinta);
};

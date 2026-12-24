import { azar, fijo, media, num, S2, sortea, suma, type Azar } from "../comun/numeros";
import { ciudad3d, DISTRITOS, EE, GASTO, manzana, MANZANAS, MU, PARADAS, TODOS } from "./ciudad3d";
import { anima, apunta, boton, C, casos, circ, cuenta, dato, dice, el, elige, entre, FIGURA, fila, filete, lin, mando, montana, NOMBRE, pol, quebrada, real, rec, recuerda, svg, txt, viajes, type Figura, type P2 } from "./kit";

const pct = (v: number) => `${Math.round(v * 100)} %`, punteado = 'stroke-dasharray="7 6"';
/** Correlación intraclase con manzanas iguales de 25. */
const icc = (y: number[]) => { const m = media(y); return 1 - ((25 / 24) * suma(MANZANAS.map((z) => { const g = z.map((k) => y[k]), a = media(g); return suma(g.map((v) => (v - a) ** 2)); }))) / suma(y.map((v) => (v - m) ** 2)); };
const entreManzanas = (y: number[]) => S2(MANZANAS.map((z) => media(z.map((k) => y[k]))));

/** Las mismas manzanas, como estratos y como conglomerados. */
export const conglomerados: Figura = (c) => {
  let que = "cong", sem = 1;
  const viaje = viajes(c), van = recuerda<number[]>();
  const F: Record<string, { t: string; f: (r: Azar) => number[]; ee: number; d: string }> = {
    estr: { t: "Tres hogares de cada manzana", f: (r) => MANZANAS.flatMap((m) => sortea(m, 3, r)), ee: Math.sqrt((0.88 * media(MANZANAS.map((m) => S2(m.map((k) => GASTO[k]))))) / 108), d: "Se visitan las 36 manzanas. Las diferencias entre manzanas no agregan error, porque todas están en la muestra." },
    simp: { t: "108 hogares al azar", f: (r) => sortea(TODOS, 108, r), ee: EE(108), d: "No se toman en cuenta las manzanas. Hay que recorrer casi todas." },
    cong: { t: "Cuatro manzanas completas", f: (r) => sortea([...MANZANAS.keys()], 4, r).flatMap((m) => MANZANAS[m]), ee: Math.sqrt(((1 - 4 / 36) * entreManzanas(GASTO)) / 4), d: "Se visitan solo cuatro manzanas. Si salen cuatro ricas o cuatro pobres, el promedio se aleja mucho del real." },
  };
  elige(c.raiz, Object.entries(F).map(([k, v]) => [k, v.t] as const), que, (v) => { const de = que, m = muestra(de); que = v; viaje.va((u) => pinta(de, m, u)); }, "Uso de las manzanas");
  const ciudad = ciudad3d(c, "La Ciudad con los hogares elegidos en negro."), s = svg(c.raiz, "Promedios de 600 muestras"), nota = dice(c.raiz);
  boton(fila(c.raiz), NOMBRE.otraMuestra, () => { viaje.corta(); sem++; pinta(); }, true);
  const muestra = (q: string) => F[q].f(azar(sem * 19)).sort((a, b) => a - b), promedios = (q: string) => van(q, () => { const r = azar(3); return [...Array(600)].map(() => media(F[q].f(r).map((k) => GASTO[k]))).sort((a, b) => a - b); });
  // Al cambiar de diseño, los hogares elegidos cambian de una esquina a la otra y cada promedio va del lugar que tenía al que le toca.
  const pinta = (de = que, antes: number[] = [], u = 1) => {
    const d = F[que], m = muestra(que), a = promedios(de), v = promedios(que).map((x, i) => entre(a[i], x, u)), W = s.ancho(), H = 226, lo = 8, hi = 36, X = (x: number) => ((x - lo) / (hi - lo)) * W;
    ciudad.pon(u < 1 ? [...m.filter((k) => k < 900 * u), ...antes.filter((k) => k >= 900 * u)] : m);
    s.pon(W, H, `<g transform="translate(0 46)">${montana(v, { w: W, h: H - 46, lo, hi, casillas: Math.round(W / 7), minimo: 60 })}</g>` + lin([0, H - 28], [W, H - 28]) + real([X(MU), 64], [X(MU), H - 28], 3) + apunta([4, 18], [X(MU) - 8, 74], ["el promedio real"], { a: "start", curva: 0.08 }) + apunta([W - 4, 18], [X(MU + d.ee * 1.2) + 5, que === "cong" ? H - 72 : H - 90], que === "cong" ? ["cuatro manzanas ricas", "dan este promedio"] : W < 560 ? ["bien junta"] : ["bien junta: casi todos", "los sorteos aciertan"], { a: "end", curva: -0.1 }) + [10, 15, 20, 25, 30, 35].map((x) => txt(X(x), H - 8, x, { a: "middle" })).join(""));
    nota.textContent = `Esta muestra da ${fijo(media(m.map((k) => GASTO[k])), 1)} y el real es ${fijo(MU, 1)}. Error estándar: ${fijo(d.ee, 2)} soles. ${d.d}`;
  };
  c.dibuja(pinta);
};

/** Mudar hogares sin cambiar lo que gastan. */
export const mudanza: Figura = (c) => {
  let p = 0;
  const viaje = viajes(c), orden = sortea(TODOS, 900, azar(14)), ciudad = ciudad3d(c, "La Ciudad mientras los hogares cambian de sitio."), s = svg(c.raiz, "Promedio de cada una de las 36 manzanas"), nota = dice(c.raiz);
  const m = mando(c.raiz, { rotulo: "Hogares que se mudan", min: 0, max: 1, paso: 0.05, valor: 0, formato: pct, alMover: (v) => { viaje.corta(); p = v; pinta(); } }), f = fila(c.raiz);
  for (const [t, v] of [["Nadie", 0], ["La mitad", 0.5], ["Casi todos", 0.8]] as const) boton(f, t, () => { const de = ver; p = v; m.pon(v); viaje.va((u) => pinta(de, u)); });
  const reparte = () => { const q = orden.slice(0, Math.round(p * 900)), d = sortea(q, q.length, azar(91)), y = [...GASTO]; q.forEach((k, i) => (y[k] = GASTO[d[i]])); return y; };
  /** El lugar de cada manzana, de menor a mayor promedio. */
  const lugares = (g: number[]) => { const l: number[] = []; g.map((v, k) => [v, k]).sort((a, b) => a[0] - b[0]).forEach(([, k], i) => (l[k] = i)); return l; };
  let ver = [...GASTO];
  // Cada manzana es la misma barra durante todo el cambio: va de su lugar anterior al nuevo.
  const pinta = (antes: number[] = [], u = 1) => {
    const y = reparte();
    ver = u < 1 ? y.map((v, k) => entre(antes[k], v, u)) : y;
    ciudad.pon([], ver);
    const prom = (l: number[]) => MANZANAS.map((z) => media(z.map((k) => l[k]))), fin = prom(y), g = [...fin].sort((a, b) => a - b), va = lugares(fin), viene = u < 1 ? lugares(prom(antes)) : va, barras = prom(ver).map((v, k) => [entre(viene[k], va[k], u), v]).sort((a, b) => b[1] - a[1]), W = s.ancho(), H = 234, w = W / 36, Y = (v: number) => H - 6 - v * 4, i = icc(y), ee = Math.sqrt(((1 - 4 / 36) * entreManzanas(y)) / 4), de = (ee / EE(100)) ** 2;
    s.pon(W, H, txt(0, 18, "Promedio de cada manzana, de menor a mayor", { w: 600 }) + barras.map(([k, v]) => rec(k * w + 1, Y(v), w - 2, H - 6 - Y(v), C.poblacion, `stroke="${C.tinta}" stroke-width="1"`)).join("") + real([0, Y(MU)], [W, Y(MU)], 3) + lin([0, H - 6], [W, H - 6])
      + apunta([4, 48], [w * 2, Y(g[1]) - 6], W < 560 ? ["la más pobre"] : ["la manzana más pobre"], { a: "start" }) + (W < 560 ? "" : apunta([W * 0.62, 48], [W * 0.62, Y(MU) - 6], [i > 0.1 ? "sin parecido, todas llegarían aquí" : "ya casi todas llegan al promedio"])));
    nota.textContent = `Correlación intraclase: ${fijo(i, 2)}. Cuatro manzanas completas dan un error de ${fijo(ee, 2)}, y sus 100 hogares equivalen a ${Math.max(1, Math.round(100 / de))} de un sorteo simple. ${i > 0.6 ? "Los vecinos se parecen mucho: después del primero, los demás aportan poca información." : i > 0.1 ? "Los vecinos se parecen en parte, como en el rendimiento de los alumnos de un mismo colegio." : "Cada manzana es casi tan variada como la ciudad."} La gente y sus gastos son los mismos: solo cambió quién vive al lado de quién.`;
  };
  c.dibuja(pinta);
};

/** Cuántas entrevistas simples valen las tuyas. */
export const cuantasValen: Figura = (c) => {
  let b = 20, r = 0.1;
  const s = svg(c.raiz, "1200 entrevistas; llenas, las que equivalen a un sorteo simple"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const B = [1, 2, 4, 5, 8, 10, 12, 15, 20, 24, 25, 30, 40];
  const m1 = mando(g, { rotulo: NOMBRE.porManzana, letra: "b", min: 0, max: B.length - 1, paso: 1, valor: B.indexOf(b), formato: (v) => String(B[v]), alMover: (v) => { b = B[v]; pinta(); } });
  const m2 = mando(g, { rotulo: NOMBRE.icc(), letra: "ICC", min: 0, max: 0.5, paso: 0.01, valor: r, formato: (v) => fijo(v, 2), alMover: (v) => { r = v; pinta(); } });
  casos([m1, m2], [["Vecinos distintos entre sí", [8, 0]], ["Caso habitual", [8, 0.05]], ["Vecinos muy parecidos", [8, 0.3]]]);
  const pinta = () => {
    const d = 1 + (b - 1) * r, ne = 1200 / d, W = s.ancho(), col = 60, u = W / col, G = 40, H = 20 * u + 92 + G + 44, mar = 98 / Math.sqrt(ne), X = (v: number) => W / 2 + (v / 13) * (W / 2);
    s.pon(W, H, `<g transform="translate(0 ${G})">` + rec(0, 0, col * u, 20 * u, C.poblacion) + [...Array(1200).keys()].map((i) => (i < Math.round(ne) ? rec((i % col) * u + 0.5, Math.floor(i / col) * u + 0.5, u - 1, u - 1, C.muestra) : "")).join("") + txt(0, 20 * u + 26, "Margen de un porcentaje cercano a 50", { w: 600 }) + rec(X(-mar), 20 * u + 42, X(mar) - X(-mar), 20, C.estimacion) + lin([X(-98 / Math.sqrt(1200)), 20 * u + 38], [X(-98 / Math.sqrt(1200)), 20 * u + 66], C.tinta, 3) + lin([X(98 / Math.sqrt(1200)), 20 * u + 38], [X(98 / Math.sqrt(1200)), 20 * u + 66], C.tinta, 3) + txt(X(0), 20 * u + 86, `±${fijo(mar, 1)} puntos; entre marcas, el del sorteo simple`, { a: "middle", t: 14 }) + "</g>"
      + apunta([4, 16], [W * 0.12, G + 4], W < 560 ? ["lo efectivo"] : ["en negro, la muestra efectiva"], { a: "start", curva: 0.1 }) + ((20 - ne / 60) * u > 34 ? `<text class="mano" x="${W / 2}" y="${G + (Math.ceil(ne / 60) + 20) * u * 0.5 + 6}" text-anchor="middle" font-size="18" fill="${C.tinta}">lo blanco: vecinos que repiten</text>` : "") + apunta([W - 4, H - 6], [Math.min(W - 26, X(mar) + 5), G + 20 * u + 56], W < 560 ? ["el margen correcto"] : ["azul: el margen correcto"], { a: "end", debajo: true, curva: 0.4 }));
    cuenta(c.raiz, `= 1 + (${dato(m1, b)} − 1) × ${dato(m2, fijo(r, 2))} = <b>${fijo(d, 2)}</b>`);
    nota.textContent = `${1200 / b} manzanas de ${b}. Efecto de diseño: 1 + ${b - 1} × ${fijo(r, 2)} = ${fijo(d, 2)}. Las 1200 entrevistas equivalen a ${Math.round(ne)}.`;
  };
  c.dibuja(pinta);
};

/** Con un presupuesto fijo, cuántos entrevistar por manzana. */
export const cuantosManzana: Figura = (c) => {
  let k = 10, r = 0.08;
  const s = svg(c.raiz, "Error estándar según entrevistas por manzana, con el mismo presupuesto"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: NOMBRE.llegar, letra: "c_1", min: 1, max: 100, paso: 1, valor: k, formato: (v) => `${v} entrevistas`, alMover: (v) => { k = v; pinta(); } });
  const m2 = mando(g, { rotulo: NOMBRE.icc(), letra: "ρ", min: 0.01, max: 0.5, paso: 0.01, valor: r, formato: (v) => fijo(v, 2), alMover: (v) => { r = v; pinta(); } });
  casos([m1, m2], [["Viaje barato", [2, 0.08]], ["Viaje caro", [50, 0.08]], ["Vecinos muy parecidos", [10, 0.4]]]);
  const pinta = () => {
    const f = (b: number) => Math.sqrt(((k + b) * (1 - r + b * r)) / b), o = Math.sqrt((k * (1 - r)) / r), W = s.ancho(), H = 282, pie = H - 28, m = f(Math.min(40, Math.max(1, o))), X = (b: number) => ((b - 1) / 39) * (W - 20) + 10, Y = (v: number) => pie - 24 - Math.min(1.05, v / m - 1) * (pie - 100), bs = Math.max(1, Math.min(40, Math.round(o)));
    s.pon(W, H, quebrada([...Array(118).keys()].map((i) => { const b = 1 + i / 3; return [X(b), Y(f(b))] as P2; }), C.estimacion, 4) + lin([X(Math.min(40, Math.max(1, o))), Y(m)], [X(Math.min(40, Math.max(1, o))), pie], C.tinta, 2, punteado) + circ(X(bs), Y(f(bs)), 9, C.muestra) + txt(X(bs) + (bs > 28 ? -14 : 14), pie - 6, `${bs} por manzana`, { w: 600, a: bs > 28 ? "end" : "start" }) + txt(0, 18, "error estándar, con el mismo gasto", { w: 600 }) + lin([0, pie], [W, pie]) + [1, 10, 20, 30, 40].map((b) => txt(X(b), H - 8, b, { a: "middle" })).join("")
      + (bs > 4 ? apunta([W * 0.3, 52], [X(Math.max(1.4, bs * 0.3)) + 6, Y(f(Math.max(1.4, bs * 0.3))) - 2], W < 560 ? ["mucho gasto en viajes"] : ["muy pocas por manzana: casi todo se gasta en viajes"], { a: "start", curva: 0.05 }) : "") + (bs < 28 ? apunta([W - 4, 92], [X(36), Y(f(36)) - 8], W < 560 ? ["repiten lo mismo"] : ["demasiadas: los vecinos repiten"], { a: "end", curva: 0.1 }) : ""));
    const dob = f(Math.min(40, 2 * bs)) / m - 1;
    cuenta(c.raiz, `= √( ${dato(m1, k)}/1 × (1 − ${dato(m2, fijo(r, 2))})/${dato(m2, fijo(r, 2))} ) = <b>${fijo(o, 1)}</b>`);
    nota.textContent = `${o > 40 ? "Lo mejor sería pasar de 40 por manzana." : `Lo mejor es entrevistar a unos ${bs} por manzana.`} ${2 * bs <= 40 ? `Con el doble, ${2 * bs}, el error sube solo ${pct(dob)}: cerca del mínimo la curva es plana.` : ""} Si llegar cuesta más, conviene hacer más entrevistas en cada manzana. Si los vecinos se parecen más, conviene ir a más manzanas.`;
  };
  c.dibuja(pinta);
};

/** Dos sorteos: el aula y el alumno. */
export const dosEtapas: Figura = (c) => {
  const T = [40, 30, 20, 10], D: Record<string, { t: string; pi: number[]; d: string }> = {
    pps5: { t: "Según tamaño, 5 alumnos", pi: T.map(() => 0.05), d: "El aula grande sale con más probabilidad, y dentro de ella cada alumno con menos. Los dos efectos se cancelan: todos tienen 5 % y no hace falta ponderar." },
    igual5: { t: "Al azar, 5 alumnos", pi: T.map((m) => 0.25 * (5 / m)), d: "Las aulas salen por igual, y en la chica es mucho más probable que un alumno sea elegido. Hay que ponderar." },
    igualT: { t: "Al azar, todos", pi: T.map(() => 0.25), d: "Todos tienen 25 %. No hay que ponderar, pero no se sabe de antemano cuántos alumnos habrá." },
    ppsT: { t: "Según tamaño, todos", pi: T.map((m) => m / 100), d: "El aula grande cuenta dos veces: sale más y trae más alumnos. Es un error frecuente. Sin pesos, el resultado se inclina hacia las aulas grandes." },
  };
  let que = "pps5", sale = -1, tiro = 0;
  const r = azar(23);
  elige(c.raiz, Object.entries(D).map(([k, v]) => [k, v.t] as const), que, (v) => { que = v; sale = -1; pinta(); }, "Selección");
  const s = svg(c.raiz, "Aulas en una regla y probabilidad de cada alumno"), nota = dice(c.raiz);
  boton(fila(c.raiz), "Sortear un aula", () => { const u = r(), l = que.startsWith("pps") ? [0.4, 0.7, 0.9, 1] : [0.25, 0.5, 0.75, 1]; sale = l.findIndex((v) => u < v); tiro = u; pinta(); }, true);
  const pinta = () => {
    const d = D[que], pps = que.startsWith("pps"), W = s.ancho(), largo = pps ? T.map((m) => m / 100) : T.map(() => 0.25), H = 384, w = W / 4, u = Math.min(14, (w - 14) / 8), el5 = que.endsWith("5"), q = azar(Math.round(tiro * 1e6));
    let x = 0;
    const regla = largo.map((l, i) => { const a = x; x += l * W; return rec(a + 1, 40, l * W - 2, 34, i === sale ? C.muestra : C.poblacion, filete) + (l * W > 40 ? txt(a + (l * W) / 2, 62, l * W > 86 ? `aula de ${T[i]}` : T[i], { a: "middle", w: 600, t: 14, color: i === sale ? "#fff" : C.tinta }) : ""); }).join("");
    const aulas = T.map((m, i) => { const on = i === sale ? new Set(el5 ? sortea([...Array(m).keys()], 5, q) : [...Array(m).keys()]) : new Set<number>(); return txt(i * w + 4, 112, `${m} alumnos`, { w: 600, t: 14 }) + [...Array(m).keys()].map((k) => rec(i * w + 4 + (k % 8) * u, 122 + Math.floor(k / 8) * u, u - 2, u - 2, on.has(k) ? C.muestra : C.poblacion)).join("") + rec(i * w + 4, 300 - d.pi[i] * 220, w - 16, d.pi[i] * 220, C.estimacion) + txt(i * w + 4 + (w - 16) / 2, 294 - d.pi[i] * 220, `${num(d.pi[i] * 100, 1)} %`, { a: "middle", w: 600 }); }).join("");
    s.pon(W, H, txt(0, 18, pps ? "Cada aula ocupa según su tamaño" : "Todas las aulas ocupan lo mismo", { w: 600 }) + regla + (sale >= 0 ? pol([[tiro * W, 38], [tiro * W - 8, 24], [tiro * W + 8, 24]], C.muestra) : "") + aulas + lin([0, 300], [W, 300]) + txt(que === "ppsT" ? W : 0, 322, "probabilidad de cada alumno", { t: 14, a: que === "ppsT" ? "end" : "start" })
      + apunta([W / 2, 372], que === "pps5" || que === "igualT" ? [W * 0.62, 306] : [que === "ppsT" ? w * 0.6 : 3.4 * w, 306], que === "pps5" || que === "igualT" ? ["todas iguales: no hay que ponderar"] : que === "ppsT" ? [W < 560 ? "el aula grande cuenta dos veces" : "el aula grande cuenta dos veces: hay que ponderar"] : [W < 560 ? "en la chica sale más fácil" : "en la chica sale más fácil: hay que ponderar"], { debajo: true }));
    nota.textContent = d.d;
  };
  c.dibuja(pinta);
};

/** El método del cubo con tres aulas de 10, 20 y 30 alumnos. */
export const cubo: Figura = (c) => {
  const X0 = [10, 20, 30], V = [0, 1, 2, 3, 4, 5, 6, 7].map((k) => [k & 1, (k >> 1) & 1, (k >> 2) & 1]);
  let p = [0.5, 0.5, 0.5], camino: number[][] = [[...p]], giro = 0.62, corte = true, total = 0, buenas = 0, para = () => {};
  const r = azar(29), s = svg(c.raiz, "Cubo con las ocho muestras posibles y el plano de las equilibradas", "tirar"), nota = dice(c.raiz), f = fila(c.raiz);
  const b1 = boton(f, "Volar", () => vuela(), true), b2 = boton(f, "Aterrizar", () => aterriza()); boton(f, "Volver al centro", () => { para(); p = [0.5, 0.5, 0.5]; camino = [[...p]]; pinta(); });
  const b3 = boton(f, "Ver el corte", () => { corte = !corte; b3.setAttribute("aria-pressed", String(corte)); pinta(); }); b3.setAttribute("aria-pressed", "true");
  const mg = mando(c.raiz, { rotulo: "Girar", min: 0, max: 360, paso: 1, valor: 36, formato: (v) => `${v}°`, alMover: (v) => { giro = (v * Math.PI) / 180; pinta(); } });
  const entero = (v: number) => v < 1e-9 || v > 1 - 1e-9, libres = () => [0, 1, 2].filter((i) => !entero(p[i]));
  const mueve = (u: number[]) => {
    // Los dos choques posibles y su probabilidad: así la posición promedio no cambia.
    const paso = (sg: number) => Math.min(...[0, 1, 2].filter((i) => Math.abs(u[i]) > 1e-12).map((i) => (sg * u[i] > 0 ? (1 - p[i]) / Math.abs(u[i]) : p[i] / Math.abs(u[i])))), a = paso(1), b = paso(-1), va = r() < b / (a + b) ? a : -b, de = [...p], q = p.map((v, i) => { const n = v + va * u[i]; return n < 1e-9 ? 0 : n > 1 - 1e-9 ? 1 : n; });
    camino.push(q);
    para(); para = anima(FIGURA, (t) => { p = de.map((v, i) => v + (q[i] - v) * t); if (t === 1) p = q; pinta(); });
  };
  const vuela = () => {
    p = [...camino.at(-1)!];
    if (p.every(entero)) { p = [0.5, 0.5, 0.5]; camino = [[...p]]; }
    const l = libres();
    if (l.length === 3) { const a = r() * Math.PI, e1 = [2 / Math.sqrt(5), -1 / Math.sqrt(5), 0], e2 = [3 / Math.sqrt(70), 6 / Math.sqrt(70), -5 / Math.sqrt(70)]; mueve(e1.map((v, i) => v * Math.cos(a) + e2[i] * Math.sin(a))); }
    else if (l.length === 2) { const u = [0, 0, 0]; u[l[0]] = X0[l[1]]; u[l[1]] = -X0[l[0]]; mueve(u); }
    if (camino.at(-1)!.every(entero)) cuenta(); else if ([0, 1, 2].filter((i) => !entero(camino.at(-1)![i])).length === 1) total++;
  };
  const cuenta = () => { total++; buenas++; };
  const aterriza = () => { p = [...camino.at(-1)!]; const l = libres(); if (l.length === 1) { const u = [0, 0, 0]; u[l[0]] = 1; mueve(u); } };
  const pinta = () => {
    const W = s.ancho(), G = 56, H = Math.min(430, W * 0.86) + G, L = Math.min(W * 0.5, (H - G) * 0.56), co = Math.cos(giro), si = Math.sin(giro), P = (v: number[]): P2 => { const x = v[0] - 0.5, y = v[1] - 0.5, z = v[2] - 0.5, a = x * co - y * si, b = x * si + y * co; return [W / 2 + a * L, (H - G) / 2 + G * 0.7 + b * L * 0.36 - z * L * 0.92]; };
    const arista = V.flatMap((a, i) => V.slice(i + 1).filter((b) => suma(a.map((v, k) => Math.abs(v - b[k]))) === 1).map((b) => lin(P(a), P(b), C.tinta, 1.6))).join("");
    const plano = corte ? pol([[0, 0, 1], [0, 1, 1 / 3], [1, 1, 0], [1, 0, 2 / 3]].map(P), "#fff", `opacity=".72" stroke="${C.tinta}" stroke-width="1.5"`) : "";
    const nombre = (v: number[]) => { const g = X0.filter((_, i) => v[i]); return g.length ? g.join("+") : "nadie"; };
    s.pon(W, H, arista + plano + V.map((v) => { const q = P(v), ok = 10 * v[0] + 20 * v[1] + 30 * v[2] === 30; return circ(q[0], q[1], ok ? 10 : 6, ok ? C.estimacion : C.poblacion, filete) + txt(q[0], q[1] + (v[2] ? -17 : 28), nombre(v), { a: "middle", w: 600, halo: C.escena }); }).join("") + quebrada([...camino.slice(0, -1), p].map(P), C.muestra, 4) + circ(...P(p), 9, C.muestra, 'stroke="#fff" stroke-width="2"')
      + (() => { const q = P([0, 0, 1]), e = P([1, 1, 0]), izq = q[0] < W / 2; return apunta([izq ? 4 : W - 4, 18], [q[0] + (izq ? -10 : 10), q[1] - 32], W < 560 ? ["azul: total exacto"] : ["en azul, muestras que", "aciertan el total de 60"], { a: izq ? "start" : "end", curva: izq ? 0.1 : -0.1 }) + (corte ? apunta([e[0] < W / 2 ? 4 : W - 4, H - 8], [(P([1, 0, 2 / 3])[0] + e[0]) / 2, (P([1, 0, 2 / 3])[1] + e[1]) / 2], W < 560 ? ["solo se camina por aquí"] : ["solo se camina por esta lámina"], { a: e[0] < W / 2 ? "start" : "end", debajo: true, curva: 0.05 }) : ""); })());
    const fin = p.every(entero), n = libres().length, est = 2 * suma(p.map((v, i) => v * X0[i]));
    b1.disabled = n === 1; b2.disabled = n !== 1;
    nota.textContent = camino.length === 1 ? "Tres aulas de 10, 20 y 30 alumnos, cada una con probabilidad 1/2. Cada esquina es una muestra posible. En azul, las dos que estiman bien el total de 60." : fin ? `Llegaste a una esquina: salen ${nombre(p.map(Math.round))}. El total estimado es ${Math.round(est)}${Math.round(est) === 60 ? ", exacto" : ", porque al aterrizar se perdió el equilibrio"}. ${total ? `De ${total} vuelos, ${buenas} terminaron en una esquina equilibrada.` : ""}` : n === 1 ? `No quedan direcciones dentro del corte y un aula sigue en duda, con ${num(p[libres()[0]])}. Hay que aterrizar: se sortea con esa probabilidad.` : `Chocaste con una cara: un aula ya quedó decidida. Las otras dos valen ${libres().map((i) => num(p[i])).join(" y ")}. El total sigue en 60.`;
  };
  let desde: number | null = null;
  s.s.addEventListener("pointerdown", (e) => { desde = e.clientX; s.s.setPointerCapture(e.pointerId); });
  s.s.addEventListener("pointermove", (e) => { if (desde === null) return; giro = (giro + (e.clientX - desde) * 0.01 + 2 * Math.PI) % (2 * Math.PI); desde = e.clientX; mg.pon(Math.round((giro * 180) / Math.PI)); pinta(); });
  for (const t of ["pointerup", "pointercancel"] as const) s.s.addEventListener(t, () => { desde = null; });
  c.alSalir(() => para());
  c.dibuja(pinta);
};

/** Un programa repartido por hogares o por manzanas enteras. */
export const sortearManzanas: Figura = (c) => {
  let que = "manzanas", par: keyof typeof PARADAS = "mezclados", sem = 1;
  const BARRIOS = DISTRITOS.map((d) => [...new Set(d.map(manzana))]), parte = (l: number[], r: Azar) => sortea(l, l.length / 2, r), F: Record<string, (r: Azar) => number[]> = {
    hogares: (r) => parte(TODOS, r), manzanas: (r) => parte([...MANZANAS.keys()], r).flatMap((m) => MANZANAS[m]),
    dentro: (r) => BARRIOS.flatMap((ms) => { const n = r() < 0.5 ? 4 : 5; return sortea(ms, n, r).flatMap((m) => MANZANAS[m]); }),
  };
  elige(c.raiz, [["hogares", "Se sortean hogares"], ["manzanas", "Manzanas enteras"], ["dentro", "Manzanas, distrito por distrito"]], que, (v) => { que = v; pinta(); }, "Qué se sortea");
  elige(c.raiz, [["parecidos", "Vecinos muy parecidos"], ["mezclados", "Algo parecidos"], ["revueltos", "Casi nada"]], par, (v) => { par = v; pinta(); }, "Cuánto se parecen los vecinos");
  const ciudad = ciudad3d(c, "En negro, los hogares que reciben el programa."), s = svg(c.raiz, "Diferencias que salen solo por el sorteo"), nota = dice(c.raiz);
  boton(fila(c.raiz), "Otro sorteo", () => { sem++; pinta(); }, true);
  // Los 500 sorteos no dependen de cuánto se parecen los vecinos, y "Otro sorteo" no los cambia.
  const sorteos = recuerda<number[][]>(), nubes = recuerda<number[]>();
  const pinta = () => {
    const y = PARADAS[par], todo = suma(y), dif = (z: number[]) => { let s = 0; for (const k of z) s += y[k]; return s / z.length - (todo - s) / (900 - z.length); }, v = nubes(que + par, () => sorteos(que, () => { const r = azar(17); return [...Array(500)].map(() => F[que](r)); }).map(dif)), ee = Math.sqrt(media(v.map((x) => x * x)) - media(v) ** 2), z = F[que](azar(sem * 7)), d = dif(z), W = s.ancho(), H = 230, X = (x: number) => W / 2 + (x / 9) * (W / 2);
    ciudad.pon(z, y);
    s.pon(W, H, `<g transform="translate(0 50)">${montana(v, { w: W, h: H - 50, lo: -9, hi: 9, casillas: Math.round(W / 8), minimo: 45 })}</g>` + lin([0, H - 28], [W, H - 28]) + lin([X(3), 80], [X(3), H - 28], C.tinta, 3, punteado) + (W < 560 ? txt(X(3) + 8, 90, "un efecto de 3", { w: 600 }) : "") + circ(X(d), H - 28, 8, C.muestra, 'stroke="#fff" stroke-width="2"') + [-8, -4, 0, 4, 8].map((x) => txt(X(x), H - 6, num(x), { a: "middle" })).join("")
      + apunta([4, 18], [X(-ee * 0.9), H - 110], W < 560 ? ["puro sorteo,", "sin programa"] : ["diferencias de puro sorteo:", "el programa no hace nada"], { a: "start" }) + (W < 560 ? "" : apunta([W - 4, 18], [X(3) + 3, 112], 2.8 * ee <= 3 ? ["un efecto de 3 soles:", "casi nunca sale por azar"] : ["un efecto de 3 soles:", "el azar solo también llega"], { a: "end", curva: -0.1 })));
    nota.textContent = `El programa todavía no hace nada, y en este sorteo los grupos ya difieren en ${num(d, 1)} soles. El error estándar es ${fijo(ee, 2)}. Para detectar un efecto casi siempre tendría que medir al menos ${fijo(2.8 * ee, 1)}. ${2.8 * ee <= 3 ? "Un programa de 3 soles se vería." : "Un programa de 3 soles se perdería en el ruido."}`;
  };
  c.dibuja(pinta);
};

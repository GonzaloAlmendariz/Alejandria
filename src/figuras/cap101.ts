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



/** Tres años de base, la recta que siguen y las muertes de este año. */
export const excesoMuertes: Figura = (c) => {
  let D = 9600, g = 200;
  const s = svg(c.raiz, "Muertes de tres años de base y de este año, con las esperadas"), nota = dice(c.raiz), m = el("div", "mandos", "", c.raiz);
  const m1 = mando(m, { rotulo: "Muertes de este año", letra: "D", min: 5000, max: 10000, paso: 100, valor: D, alMover: (v) => { D = v; pinta(); } });
  const m2 = mando(m, { rotulo: "Subida de cada año", min: 0, max: 400, paso: 50, valor: g, alMover: (v) => { g = v; pinta(); } });
  casos([m1, m2], [["El ejemplo", [9600, 200]], ["Año normal que sube", [5600, 200]], ["Sin tendencia", [9600, 0]]]);
  const pinta = () => {
    const W = s.ancho(), H = 190, y0 = 28, q = W / 4, top = 11500, Y = (v: number) => y0 + H * (1 - v / top), b = [5200 - g, 5200, 5200 + g], E = 5200 + 2 * g, X = (i: number) => q * i + 8, an = q - 16;
    pon(s, W, y0 + H + 78, txt(0, 14, "Muertes por año", { w: 600 }) + rec(0, y0, W, H, C.poblacion, filete)
      + b.map((v, i) => rec(X(i), Y(v), an, y0 + H - Y(v), C.muestra) + txt(X(i) + an / 2, y0 + H - 12, num(v), { a: "middle", t: 14, w: 600, color: C.poblacion }) + txt(X(i) + an / 2, y0 + H + 18, `Año ${i + 1}`, { a: "middle", t: 13 })).join("")
      + rec(X(3), Y(Math.min(D, E)), an, y0 + H - Y(Math.min(D, E)), C.claro) + (D > E ? rec(X(3), Y(D), an, Y(E) - Y(D), C.estimacion) : "") + txt(X(3) + an / 2, Y(Math.max(D, E)) - 6, num(D), { a: "middle", t: 13, w: 600 }) + txt(X(3) + an / 2, y0 + H + 18, "Este año", { a: "middle", t: 13 })
      + lin([0, Y(5200)], [W, Y(5200)], C.tinta, 2, 'stroke-dasharray="5 4"') + (g ? lin([X(3), Y(E)], [X(3) + an, Y(E)], C.tinta, 3) : "")
      + leyenda(0, y0 + H + 44, C.claro, "esperadas") + leyenda(W / 2, y0 + H + 44, C.estimacion, "de más") + txt(0, y0 + H + 70, "Línea cortada: promedio de los tres años.", { t: 13 }));
    cuenta(c.raiz, `= ${dato(m1, D)} − (5200 + 2 × ${dato(m2, g)}) = <b>${D - E}</b>`);
    nota.textContent = g === 0 ? `Sin tendencia, el promedio basta: ${num(D - 5200)} muertes de más.` : D <= E ? `Con el promedio saldrían ${num(Math.max(0, D - 5200))} muertes de más. Con la tendencia, ninguna.` : `Con el promedio saldrían ${num(D - 5200)}. ${num(2 * g)} son la subida de siempre.`;
  };
  c.dibuja(pinta);
};

/** Resultado con el factor y sin él, según la parte urbana del país. */
export const enapres: Figura = (c) => {
  let w = 80, r = 60;
  const s = svg(c.raiz, "Parte urbana y rural del país y de la muestra, y los dos resultados"), nota = dice(c.raiz), m = el("div", "mandos", "", c.raiz);
  const m1 = mando(m, { rotulo: "Hogares urbanos en el país", letra: "W_u", min: 50, max: 100, paso: 5, valor: w, formato: (v) => `${v} %`, alMover: (v) => { w = v; pinta(); } });
  const m2 = mando(m, { rotulo: "Agua en el campo", min: 0, max: 100, paso: 5, valor: r, formato: (v) => `${v} %`, alMover: (v) => { r = v; pinta(); } });
  casos([m1, m2], [["El ejemplo", [80, 60]], ["Campo sin agua", [80, 10]], ["País como la muestra", [65, 60]]]);
  const pinta = () => {
    const W = s.ancho(), u = 90, bien = (w * u + (100 - w) * r) / 100, mal = 0.65 * u + 0.35 * r;
    const parte = (y: number, t: string, a: number) => txt(0, y - 8, t, { w: 600 }) + rec(0, y, (W * a) / 100, 30, C.muestra) + rec((W * a) / 100, y, (W * (100 - a)) / 100, 30, C.claro, filete) + txt(8, y + 20, `${a} % urbano`, { t: 14, w: 600, color: C.poblacion });
    pon(s, W, 262, parte(24, "El país", w) + parte(88, "La muestra", 65) + barra(W, 152, bien, 100, "Con el factor", `${fijo(bien, 1)} %`, C.estimacion) + barra(W, 206, mal, 100, "Sin el factor", `${fijo(mal, 1)} %`, C.claro) + txt(0, 252, "Hogares con agua. En la ciudad, 90 %.", { t: 13 }));
    cuenta(c.raiz, `= (${dato(m1, w)} × 90 + ${100 - w} × ${dato(m2, r)}) / 100 = <b>${fijo(bien, 1)}</b>`);
    nota.textContent = Math.abs(bien - mal) < 0.05 ? "Aquí olvidar el factor no cambia nada." : `Sin el factor, el resultado queda ${fijo(Math.abs(bien - mal), 1)} puntos ${mal < bien ? "por debajo" : "por encima"}.`;
  };
  c.dibuja(pinta);
};

/** Margen de dos encuestas con distinta muestra. */
export const epen: Figura = (c) => {
  let p = 6, k = 4;
  const s = svg(c.raiz, "Margen del desempleo según la cantidad de personas"), nota = dice(c.raiz), m = el("div", "mandos", "", c.raiz);
  const m1 = mando(m, { rotulo: "Muestra, en miles", min: 1, max: 40, paso: 1, valor: k, alMover: (v) => { k = v; pinta(); } });
  const m2 = mando(m, { rotulo: "Desempleo", min: 2, max: 14, paso: 1, valor: p, formato: (v) => `${v} %`, alMover: (v) => { p = v; pinta(); } });
  casos([m1, m2], [["Cuatro mil", [4, 6]], ["Cuatro veces más", [16, 6]], ["Mil personas", [1, 6]]]);
  const pinta = () => {
    const W = s.ancho(), e = (n: number) => 1.96 * Math.sqrt((p * (100 - p)) / n), X = (v: number) => (Math.min(20, Math.max(0, v)) / 20) * W;
    const f = (y: number, n: number, t: string, z: string) => { const a = e(n); return txt(0, y - 16, t, { w: 600 }) + txt(W, y - 16, `± ${fijo(a, 2)}`, { a: "end", w: 600 }) + rec(0, y - 7, W, 34, C.poblacion, filete) + rec(X(p - a), y, X(p + a) - X(p - a), 20, z) + lin([X(p), y - 4], [X(p), y + 24], C.tinta, 3); };
    pon(s, W, 172, f(34, k * 1000, `${num(k * 1000)} personas`, C.estimacion) + f(106, k * 4000, `${num(k * 4000)} personas`, C.muestra) + txt(0, 152, "0 %", { t: 13 }) + txt(W / 2, 152, "10 %", { a: "middle", t: 13 }) + txt(W, 152, "20 %", { a: "end", t: 13 }) + txt(0, 170, "Margen de una muestra simple, en puntos.", { t: 13 }));
    cuenta(c.raiz, `= 1.96 × √(${p} × ${100 - p} / ${k * 1000}) = <b>${fijo(e(k * 1000), 2)}</b>`);
    nota.textContent = `Con cuatro veces más personas, el margen baja a la mitad: ${fijo(e(k * 4000), 2)} puntos.`;
  };
  c.dibuja(pinta);
};

/** Puntos de un hogar frente al umbral de su zona. */
export const sisfoh: Figura = (c) => {
  let refri = 0, U = 40, seg = 0;
  const s = svg(c.raiz, "Puntos del hogar y umbral de la zona"), nota = dice(c.raiz), m = el("div", "mandos", "", c.raiz), sn = (v: number) => (v ? "sí" : "no");
  const m1 = mando(m, { rotulo: "Tiene refrigeradora", min: 0, max: 1, paso: 1, valor: refri, formato: sn, alMover: (v) => { refri = v; pinta(); } });
  const m2 = mando(m, { rotulo: "Umbral de la zona", min: 20, max: 50, paso: 5, valor: U, alMover: (v) => { U = v; pinta(); } });
  const m3 = mando(m, { rotulo: "Alguien con seguro privado", min: 0, max: 1, paso: 1, valor: seg, formato: sn, alMover: (v) => { seg = v; pinta(); } });
  casos([m1, m2, m3], [["Hogar A", [0, 40, 0]], ["Hogar B", [1, 40, 0]], ["A, con seguro", [0, 40, 1]]]);
  const pinta = () => {
    const W = s.ancho(), P: [string, number][] = [["piso", 12], ["agua", 10], ["estudios", 9], ["refri", 15 * refri]], T = P.reduce((a, b) => a + b[1], 0), X = (v: number) => (v / 60) * W, Z = [C.muestra, C.estimacion, C.claro, C.estimacion], pobre = !seg && T < U; let u = 0;
    const b = P.filter((x) => x[1]).map(([t, v], i) => { const r = rec(X(u), 34, X(v), 44, Z[i], TINTA) + txt(X(u + v / 2), 54, v, { a: "middle", w: 600, color: i === 2 ? C.tinta : C.poblacion }) + txt(X(u + v / 2), 70, t, { a: "middle", t: 12, color: i === 2 ? C.tinta : C.poblacion }); u += v; return r; }).join("");
    pon(s, W, 168, txt(0, 14, "Puntos del hogar", { w: 600 }) + txt(W, 14, T, { a: "end", w: 600 }) + rec(0, 34, W, 44, C.poblacion, filete) + b + lin([X(U), 26], [X(U), 92], C.tinta, 3, 'stroke-dasharray="6 4"') + txt(X(U), 108, `umbral, ${U}`, { a: "middle", t: 13, w: 600 }) + rec(0, 124, W, 38, pobre ? C.estimacion : C.poblacion, TINTA) + txt(W / 2, 149, pobre ? "Pobre" : "No pobre", { a: "middle", w: 600, color: pobre ? C.poblacion : C.tinta }));
    cuenta(c.raiz, `= 12 + 10 + 9 + ${15 * refri} = <b>${T}</b>`);
    nota.textContent = seg ? "El seguro privado decide solo. Los puntos ya no se miran." : pobre ? `Le faltan ${U - T} puntos para llegar al umbral.` : `Llega al umbral con ${T - U} puntos de sobra. Queda fuera, aunque gaste lo mismo.`;
  };
  c.dibuja(pinta);
};

/** Niños que viven en el distrito y alumnos que estudian ahí. */
export const censoEducativo: Figura = (c) => {
  let vienen = 300, van = 200;
  const s = svg(c.raiz, "Matrícula del distrito y niños que viven en él"), nota = dice(c.raiz), m = el("div", "mandos", "", c.raiz);
  const m1 = mando(m, { rotulo: "Alumnos que vienen de afuera", min: 0, max: 800, paso: 50, valor: vienen, alMover: (v) => { vienen = v; pinta(); } });
  const m2 = mando(m, { rotulo: "Niños que no estudian ahí", min: 0, max: 800, paso: 50, valor: van, alMover: (v) => { van = v; pinta(); } });
  casos([m1, m2], [["El ejemplo", [300, 200]], ["Distrito con colegios grandes", [800, 100]], ["Distrito dormitorio", [50, 700]]]);
  const pinta = () => {
    const W = s.ancho(), q = W / 2800, ahi = 2000 - van, M = ahi + vienen, t = (100 * M) / 2000;
    pon(s, W, 206, rotulo(W, 24, "Matrícula de sus colegios", num(M)) + rec(0, 24, W, 34, C.poblacion, filete) + rec(0, 24, ahi * q, 34, C.muestra) + rec(ahi * q, 24, vienen * q, 34, C.estimacion)
      + rotulo(W, 92, "Niños que viven ahí", num(2000)) + rec(0, 92, W, 34, C.poblacion, filete) + rec(0, 92, ahi * q, 34, C.muestra) + rec(ahi * q, 92, van * q, 34, C.claro, van ? TINTA : "")
      + leyenda(0, 152, C.muestra, "viven y estudian ahí") + leyenda(0, 176, C.estimacion, "vienen de otro distrito") + leyenda(0, 200, C.claro, "viven ahí y no están en esos colegios"));
    cuenta(c.raiz, `= 100 × (${ahi} + ${vienen}) / 2000 = <b>${fijo(t, 1)}</b>`);
    nota.textContent = `La tasa sale ${fijo(t, 1)} %, y ${van ? `${num(van)} niños del distrito no están en sus colegios` : "todos los niños del distrito están en sus colegios"}.`;
  };
  c.dibuja(pinta);
};

/** Curva de puntajes, corte y parte satisfactoria. */
export const evaluacionEscolar: Figura = (c) => {
  let m = 500, corte = 584;
  const s = svg(c.raiz, "Curva de puntajes con el corte de satisfactorio"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Medida promedio", letra: "m", min: 420, max: 620, paso: 10, valor: m, alMover: (v) => { m = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Corte", letra: "c", min: 484, max: 684, paso: 10, valor: corte, alMover: (v) => { corte = v; pinta(); } });
  casos([m1, m2], [["El ejemplo", [500, 584]], ["Diez puntos más", [510, 584]], ["Corte muy lejos", [500, 684]]]);
  const Fi = (z: number) => { let a = 0; for (let i = 0; i < 400; i++) { const x = z + ((i + 0.5) * 8) / 400; a += (Math.exp((-x * x) / 2) * 8) / 400; } return a / Math.sqrt(2 * Math.PI); };
  const pinta = () => {
    const W = s.ancho(), H = 150, y0 = 26, a = 200, b = 860, X = (v: number) => ((v - a) / (b - a)) * W, Y = (v: number) => y0 + H - Math.exp(-(((v - m) / 100) ** 2) / 2) * (H - 12), P = (d: number, h: number) => { const n = 60; return Array.from({ length: n + 1 }, (_, i) => d + ((h - d) * i) / n).map((v) => `${X(v).toFixed(1)} ${Y(v).toFixed(1)}`).join(" L"); }, sat = 100 * Fi((corte - m) / 100), sub = 100 * Fi((corte - m - 10) / 100);
    const area = (d: number, h: number, z: string) => `<path d="M${X(d).toFixed(1)} ${y0 + H} L${P(d, h)} L${X(h).toFixed(1)} ${y0 + H} Z" fill="${z}" ${TINTA}/>`;
    pon(s, W, y0 + H + 72, txt(0, 14, "Estudiantes según su puntaje", { w: 600 }) + rec(0, y0, W, H, C.poblacion, filete) + area(a, corte, C.claro) + area(corte, b, C.estimacion) + lin([X(corte), y0], [X(corte), y0 + H + 6], C.tinta, 3) + txt(X(corte), y0 + H + 22, `corte ${corte}`, { a: "middle", t: 13, w: 600 }) + lin([X(m), Y(m)], [X(m), y0 + H], C.tinta, 2, 'stroke-dasharray="5 4"') + txt(Math.min(X(m), X(corte) - 90), y0 + H + 22, `promedio ${m}`, { a: "middle", t: 13 }) + leyenda(0, y0 + H + 62, C.estimacion, `satisfactorio, ${fijo(sat, 1)} %`));
    cuenta(c.raiz, `= (${dato(m2, corte)} − ${dato(m1, m)}) / 100 = <b>${fijo((corte - m) / 100, 2)}</b>`);
    nota.textContent = `Diez puntos más de promedio subirían el satisfactorio ${fijo(sub - sat, 1)} puntos.`;
  };
  c.dibuja(pinta);
};

/** Dos países: promedio por país y por persona. */
export const barometroAmericas: Figura = (c) => {
  let N = 200, a = 60;
  const s = svg(c.raiz, "Dos países con su población y los dos promedios"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Millones en el país grande", min: 10, max: 300, paso: 10, valor: N, alMover: (v) => { N = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Apoyo en el país grande", min: 0, max: 100, paso: 5, valor: a, formato: (v) => `${v} %`, alMover: (v) => { a = v; pinta(); } });
  casos([m1, m2], [["El ejemplo", [200, 60]], ["Del mismo tamaño", [10, 60]], ["Opinan al revés", [200, 20]]]);
  const pinta = () => {
    const W = s.ancho(), H = 110, y0 = 28, t = N + 10, an = (W * N) / t, por = (N * a + 400) / t, igual = (a + 40) / 2, h = (v: number) => (H * v) / 100;
    pon(s, W, 288, txt(0, 14, "Apoyo en cada país", { w: 600 }) + rec(0, y0, W, H, C.poblacion, filete) + rec(0, y0 + H - h(a), an, h(a), C.muestra) + rec(an, y0 + H - h(40), W - an, h(40), C.estimacion) + txt(0, y0 + H + 18, "Ancho: población. Azul: país de 10 millones.", { t: 13 }) + barra(W, 192, igual, 100, "Cada país pesa igual", `${fijo(igual, 0)} %`, C.claro) + barra(W, 248, por, 100, "Cada persona pesa igual", `${fijo(por, 0)} %`, C.estimacion));
    cuenta(c.raiz, `= (${N} × ${a} + 10 × 40) / ${t} = <b>${fijo(por, 1)}</b>`);
    nota.textContent = Math.abs(por - igual) < 0.5 ? "Los dos promedios coinciden." : `Hay ${fijo(Math.abs(por - igual), 0)} puntos entre las dos lecturas. Hay que decir cuál se usa.`;
  };
  c.dibuja(pinta);
};

/** Seis distritos: porcentaje de distritos y de personas. */
export const registroMunicipal: Figura = (c) => {
  let k = 1, orden = 0;
  const N = [90, 40, 30, 20, 12, 8], s = svg(c.raiz, "Seis distritos por población y los dos porcentajes"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Distritos con el servicio", min: 0, max: 6, paso: 1, valor: k, alMover: (v) => { k = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Lo tienen primero", min: 0, max: 1, paso: 1, valor: orden, formato: (v) => (v ? "los chicos" : "los grandes"), alMover: (v) => { orden = v; pinta(); } });
  casos([m1, m2], [["Solo el más grande", [1, 0]], ["Los cuatro chicos", [4, 1]], ["Los tres grandes", [3, 0]]]);
  const pinta = () => {
    const W = s.ancho(), si = N.map((_, i) => (orden ? i >= 6 - k : i < k)), gente = N.reduce((a, v, i) => a + (si[i] ? v : 0), 0); let u = 0;
    pon(s, W, 230, txt(0, 14, "Seis distritos, en miles de personas", { w: 600 }) + N.map((v, i) => { const a = (v / 200) * W, r = rec(u, 24, a, 52, si[i] ? C.estimacion : C.poblacion, TINTA) + txt(u + a / 2, 55, v, { a: "middle", t: 13, w: 600, color: si[i] ? C.poblacion : C.tinta }); u += a; return r; }).join("") + txt(0, 94, "Azul: tiene el servicio.", { t: 13 }) + barra(W, 136, k, 6, "De los distritos", `${fijo((100 * k) / 6, 0)} %`, C.claro) + barra(W, 194, gente, 200, "De las personas", `${fijo(gente / 2, 0)} %`, C.estimacion));
    cuenta(c.raiz, `= 100 × (${N.filter((_, i) => si[i]).join(" + ") || "0"}) / 200 = <b>${fijo(gente / 2, 0)}</b>`);
    nota.textContent = k === 0 || k === 6 ? "Aquí las dos cifras coinciden." : `${k} de 6 distritos, y ${gente} mil de 200 mil personas.`;
  };
  c.dibuja(pinta);
};

/** Parte del distrito en su provincia, con la curva y lo que pasó. */
export const poblacionDistrito: Figura = (c) => {
  let q1 = 14, sube = 0;
  const s = svg(c.raiz, "Parte de la provincia que vive en el distrito, de 2007 a 2027"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Parte en el censo de 2017", min: 5, max: 30, paso: 1, valor: q1, formato: (v) => `${v} %`, alMover: (v) => { q1 = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Personas que llegaron después", min: 0, max: 20000, paso: 1000, valor: sube, formato: num, alMover: (v) => { sube = v; pinta(); } });
  casos([m1, m2], [["El ejemplo", [14, 0]], ["Urbanización nueva", [14, 12000]], ["Distrito que pierde gente", [7, 0]]]);
  const L = (p: number) => Math.log(p / (100 - p)), curva = (a: number) => { const z = L(10) + ((L(q1) - L(10)) * (a - 2007)) / 10; return 100 / (1 + Math.exp(-z)); };
  const pinta = () => {
    const W = s.ancho(), H = 170, y0 = 28, top = 40, X = (a: number) => 26 + ((a - 2007) / 20) * (W - 52), Y = (v: number) => y0 + H - (Math.min(v, top) / top) * H, p = Math.round(curva(2020) * 10) / 10, E = Math.round(p * 2000), R = E + sube, pr = (100 * R) / 200000;
    const P = Array.from({ length: 21 }, (_, i) => `${X(2007 + i).toFixed(1)} ${Y(curva(2007 + i)).toFixed(1)}`).join(" L");
    pon(s, W, y0 + H + 80, txt(0, 14, "Parte de la provincia que vive ahí", { w: 600 }) + rec(0, y0, W, H, C.poblacion, filete) + `<path d="M${P}" fill="none" stroke="${C.estimacion}" stroke-width="4"/>` + circ(X(2007), Y(10), 8, C.muestra) + circ(X(2017), Y(q1), 8, C.muestra) + circ(X(2020), Y(p), 7, C.estimacion, TINTA) + (sube ? lin([X(2020), Y(p)], [X(2020), Y(pr)], C.real, 3) + circ(X(2020), Y(pr), 7, C.real) : "") + [2007, 2017, 2027].map((a) => txt(X(a), y0 + H + 18, a, { a: "middle", t: 13 })).join("") + leyenda(0, y0 + H + 46, C.muestra, "censos") + leyenda(W / 2, y0 + H + 46, C.estimacion, "proyección") + (sube ? leyenda(0, y0 + H + 72, C.real, `real en 2020: ${num(R)}`) : ""));
    cuenta(c.raiz, `= ${fijo(p, 1)} / 100 × 200000 = <b>${E}</b>`);
    nota.textContent = sube ? `La proyección dice ${num(E)} y viven ${num(R)}. Toda tasa saldrá ${fijo(R / E, 2)} veces lo que es.` : `Si la tendencia sigue, en 2020 le toca el ${fijo(p, 1)} % de la provincia.`;
  };
  c.dibuja(pinta);
};

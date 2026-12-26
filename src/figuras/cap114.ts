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
const miles = (v: number) => String(Math.round(v)).replace(/(\d)(?=(\d{3})+$)/g, (z) => (v < 9999.5 ? z : `${z} `));

/** Parcelas que rinden igual, con la superficie mal declarada. */
export const parcelaChica: Figura = (c) => {
  let e = 1, v = 1;
  const s = svg(c.raiz, "Rendimiento calculado según el tamaño declarado, con parcelas que rinden igual"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz), p = (z: number) => fijo(z, 2);
  const m1 = mando(g, { rotulo: "Varianza del error", min: 0, max: 4, paso: 0.25, valor: e, formato: p, alMover: (z) => { e = z; pinta(); } });
  const m2 = mando(g, { rotulo: "Varianza de los tamaños", min: 0.25, max: 4, paso: 0.25, valor: v, formato: p, alMover: (z) => { v = z; pinta(); } });
  casos([m1, m2], [["El ejemplo", [1, 1]], ["Superficie con GPS", [0, 1]], ["Tamaños muy distintos", [1, 4]]]);
  const pinta = () => {
    const W = s.ancho(), x0 = 8, y0 = 28, H = 190, b = y0 + H, X = (z: number) => x0 + ((z + 4.4) / 8.8) * (W - 2 * x0), Y = (z: number) => y0 + H / 2 - (z / 2.4) * (H / 2 - 8), m = e ? -e / (v + e) : 0, R = [-1, 1], S = Math.sqrt(v), D = Math.sqrt(e), q = Math.min(4.2, 2.4 / Math.abs(m || 0.1));
    pon(s, W, 316, txt(0, 14, "Rendimiento calculado", { w: 600 }) + rec(0, y0, W, H, C.poblacion, filete) + lin([X(-4.2), Y(0)], [X(4.2), Y(0)], C.real, 3) + lin([X(-q), Y(-q * m)], [X(q), Y(q * m)], C.estimacion, 4) + R.flatMap((i) => R.map((j) => circ(X(i * S + j * D), Y(-j * D), 9, C.muestra, 'stroke="#fff" stroke-width="2"'))).join("") + txt(0, b + 18, "chica", { t: 13 }) + txt(W, b + 18, "grande", { a: "end", t: 13 }) + txt(W / 2, b + 18, "tamaño declarado", { a: "middle", t: 13 }) + leyenda(0, b + 44, C.muestra, "parcelas") + leyenda(W / 2, b + 44, C.estimacion, "lo que se ajusta") + leyenda(0, b + 68, C.real, "lo que rinden de verdad") + txt(0, b + 92, `Al duplicar el tamaño: ${m === 0 ? "igual" : `baja ${fijo(100 * (1 - 2 ** m), 0)} %`}`, { w: 600, t: 14 }));
    cuenta(c.raiz, `= ${e ? "-" : ""}${fijo(e, 2)} / (${fijo(v, 2)} + ${fijo(e, 2)}) = <b>${fijo(m, 2)}</b>`);
    nota.textContent = e === 0 ? "Sin error, las parcelas quedan en la misma línea." : "Las que declaran de menos suben y van a la izquierda. Las que declaran de más, al revés.";
  };
  c.dibuja(pinta);
};

/** Lo que se cuenta cada semana y lo que se recuerda al final. */
export const jornalesRecuerdo: Figura = (c) => {
  let p = 3, q = 2, h = 130;
  const s = svg(c.raiz, "Horas de una familia, contadas cada semana y al final"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Personas que recuerda, de 4", min: 1, max: 4, paso: 1, valor: p, alMover: (z) => { p = z; pinta(); } });
  const m2 = mando(g, { rotulo: "Parcelas que recuerda, de 5", min: 1, max: 5, paso: 1, valor: q, alMover: (z) => { q = z; pinta(); } });
  const m3 = mando(g, { rotulo: "Horas que dice por cada una", min: 20, max: 200, paso: 10, valor: h, alMover: (z) => { h = z; pinta(); } });
  casos([m1, m2, m3], [["El ejemplo", [3, 2, 130]], ["Recuerda todo", [4, 5, 40]], ["Olvida y no exagera", [3, 2, 40]]]);
  const pinta = () => {
    const W = s.ancho(), w = Math.min(34, (W / 2 - 24) / 5), red = (x: number, a: number, b: number, n: number) => { const t = Math.min(1, n / 130); return Array.from({ length: 20 }, (_, i) => { const f = Math.floor(i / 5), k = i % 5, on = f < a && k < b; return rec(x + k * w, 48 + f * w, w - 3, w - 3, C.poblacion, filete) + (on ? rec(x + k * w, 48 + f * w + (w - 3) * (1 - t), w - 3, (w - 3) * t, C.estimacion) : ""); }).join(""); };
    const y = 48 + 4 * w, T = p * q * h;
    pon(s, W, y + 128, txt(0, 14, "Cada semana", { w: 600 }) + txt(0, 34, "4 personas, 5 parcelas", { t: 13 }) + txt(W / 2, 14, "Al final", { w: 600 }) + txt(W / 2, 34, `${p} ${p === 1 ? "persona" : "personas"}, ${q} ${q === 1 ? "parcela" : "parcelas"}`, { t: 13 }) + red(0, 4, 5, 40) + red(W / 2, p, q, h) + barra(W, y + 34, 800, 4000, "Total cada semana", "800 horas", C.muestra) + barra(W, y + 88, T, 4000, "Total al final", `${T} horas`, C.estimacion));
    cuenta(c.raiz, `= ${p} × ${q} × ${h} = <b>${T}</b>`);
    nota.textContent = p === 4 && q === 5 && h === 40 ? "Así se vería sin olvidos ni exageración." : Math.abs(T - 800) < 60 ? "El total sale parecido, y no hay casi nada bien adentro." : T < 800 ? "Se olvida más de lo que se exagera." : "Se exagera más de lo que se olvida.";
  };
  c.dibuja(pinta);
};

/** Doscientas parcelas: lo que dicen y lo que son. */
export const variedadSembrada: Figura = (c) => {
  let a = 90, l = 30;
  const s = svg(c.raiz, "Parcelas según lo que dice el agricultor y lo que es, y la ventaja que se ve"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "De 126 mejoradas, lo sabe", min: 0, max: 126, paso: 1, valor: a, alMover: (z) => { a = z; pinta(); } });
  const m2 = mando(g, { rotulo: "De 74 locales, dice mejorada", min: 0, max: 73, paso: 1, valor: l, alMover: (z) => { l = z; pinta(); } });
  casos([m1, m2], [["El ejemplo", [90, 30]], ["Todos saben", [126, 0]], ["Casi al azar", [76, 37]]]);
  const pinta = () => {
    const W = s.ancho(), A = a, F = l, B = 126 - A, L = 74 - F, D = A + F, N = B + L, X = (z: number) => (z / 200) * W, r = (m: number, t: number) => (t ? (2000 * m + 1400 * (t - m)) / t : 0), v = D && N ? r(A, D) - r(B, N) : 0;
    pon(s, W, 264, rotulo(W, 26, "Dicen mejorada", `${D}`) + rec(0, 26, W, 28, C.poblacion, filete) + rec(0, 26, X(A), 28, C.estimacion, TINTA) + rec(X(A), 26, X(F), 28, C.claro, TINTA) + rotulo(W, 82, "Dicen local", `${N}`) + rec(0, 82, W, 28, C.poblacion, filete) + rec(0, 82, X(B), 28, C.estimacion, TINTA) + rec(X(B), 82, X(L), 28, C.claro, TINTA) + leyenda(0, 136, C.estimacion, "es mejorada") + leyenda(W / 2, 136, C.claro, "es local") + barra(W, 188, 600, 600, "Ventaja verdadera", "600 kg", C.real) + barra(W, 240, Math.max(0, v), 600, "Ventaja que se ve", `${fijo(v, 0)} kg`, C.estimacion));
    cuenta(c.raiz, `= (${A} + ${L}) / 200 = <b>${fijo((A + L) / 200, 2)}</b>`);
    nota.textContent = A + L === 200 ? "Sin errores se ve toda la ventaja." : `Dicen mejorada ${fijo(D / 2, 0)} % y lo es el 63 %. Se ve ${fijo((100 * v) / 600, 0)} % de la ventaja.`;
  };
  c.dibuja(pinta);
};

/** Un lote que pasa por tres etapas. */
export const perdidaCosecha: Figura = (c) => {
  let a = 10, b = 20, d = 5;
  const s = svg(c.raiz, "Kilos que quedan de un lote de 2000 después de cada etapa"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz), f = (z: number) => `${z} %`;
  const m1 = mando(g, { rotulo: "Pierde la cosecha", min: 0, max: 50, paso: 1, valor: a, formato: f, alMover: (z) => { a = z; pinta(); } });
  const m2 = mando(g, { rotulo: "Pierde el almacén", min: 0, max: 50, paso: 1, valor: b, formato: f, alMover: (z) => { b = z; pinta(); } });
  const m3 = mando(g, { rotulo: "Pierde el camino", min: 0, max: 50, paso: 1, valor: d, formato: f, alMover: (z) => { d = z; pinta(); } });
  casos([m1, m2, m3], [["El ejemplo", [10, 20, 5]], ["Cajas en el almacén", [10, 10, 5]], ["Tres veces 30", [30, 30, 30]]]);
  const pinta = () => {
    const W = s.ancho(), k = [2000, 2000 * (1 - a / 100)]; k.push(k[1] * (1 - b / 100)); k.push(k[2] * (1 - d / 100));
    const n = ["Se produjo", "Sale de la cosecha", "Sale del almacén", "Llega al mercado"], L = 1 - k[3] / 2000;
    pon(s, W, 250, k.map((z, i) => rotulo(W, 26 + i * 56, n[i], `${fijo(z, 0)} kg`) + rec(0, 26 + i * 56, W, 26, C.poblacion, filete) + (i ? rec(0, 26 + i * 56, (k[i - 1] / 2000) * W, 26, C.muestra) : "") + rec(0, 26 + i * 56, (z / 2000) * W, 26, C.estimacion, TINTA)).join("") + leyenda(0, 244, C.estimacion, "queda") + leyenda(W / 2, 244, C.muestra, "se pierde ahí"));
    cuenta(c.raiz, `= 1 - ${fijo(1 - a / 100, 2)} × ${fijo(1 - b / 100, 2)} × ${fijo(1 - d / 100, 2)} = <b>${fijo(L, 3)}</b>`);
    nota.textContent = `Se pierde ${fijo(100 * L, 1)} %. Sumando las tres daría ${a + b + d} %.`;
  };
  c.dibuja(pinta);
};

/** Captura del mes: salidas por kilos, con botes vacíos. */
export const desembarquePesca: Figura = (c) => {
  let a = 60, k = 45, v = 0;
  const s = svg(c.raiz, "Salidas del mes y captura total de una caleta con 120 botes"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz), f = (z: number) => `${z} %`;
  const m1 = mando(g, { rotulo: "Botes que salen cada día", min: 5, max: 100, paso: 5, valor: a, formato: f, alMover: (z) => { a = z; pinta(); } });
  const m2 = mando(g, { rotulo: "Kilos por desembarque", min: 5, max: 100, paso: 5, valor: k, alMover: (z) => { k = z; pinta(); } });
  const m3 = mando(g, { rotulo: "Vuelven vacíos y nadie anota", min: 0, max: 50, paso: 5, valor: v, formato: f, alMover: (z) => { v = z; pinta(); } });
  casos([m1, m2, m3], [["El ejemplo", [60, 45, 0]], ["Con botes vacíos", [60, 45, 15]], ["Mar movido", [20, 45, 30]]]);
  const pinta = () => {
    const W = s.ancho(), n = Math.round(1.2 * a), S = n * 26, T = S * k, V = T * (1 - v / 100), w = W / 24, o = Math.round((n * v) / 100), t = (z: number) => `${fijo(z / 1000, 1)} toneladas`;
    pon(s, W, 262, txt(0, 14, `120 botes, salen ${n} cada día`, { w: 600 }) + Array.from({ length: 120 }, (_, i) => rec((i % 24) * w + 1, 26 + Math.floor(i / 24) * 16, w - 2, 13, i < n - o ? C.estimacion : i < n ? C.claro : C.poblacion)).join("") + leyenda(0, 130, C.estimacion, "traen algo") + leyenda(W / 2, 130, C.claro, "vuelven vacíos") + barra(W, 176, T, 312000, "Sin anotar los vacíos", t(T), C.claro) + barra(W, 232, V, 312000, "Contándolos", t(V), C.estimacion));
    cuenta(c.raiz, v ? `= ${k} × ${n} × 26 × (1 - ${fijo(v / 100, 2)}) = <b>${fijo(V, 0)}</b>` : `= ${k} × ${n} × 26 = <b>${T}</b>`);
    nota.textContent = v === 0 ? `Son ${miles(S)} salidas en 26 días de pesca.` : `Sin los vacíos, el total sale ${fijo(100 * (1 / (1 - v / 100) - 1), 0)} % más alto.`;
  };
  c.dibuja(pinta);
};

/** Atados en dos zonas, con su factor o con uno solo. */
export const unidadesLocales: Figura = (c) => {
  let a = 7, b = 12;
  const s = svg(c.raiz, "Kilos de dos familias con el factor de su zona y con uno solo"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz), f = (z: number) => `${fijo(z, 1)} kg`;
  const m1 = mando(g, { rotulo: "Atado en la zona alta", min: 4, max: 16, paso: 0.5, valor: a, formato: f, alMover: (z) => { a = z; pinta(); } });
  const m2 = mando(g, { rotulo: "Atado en la zona baja", min: 4, max: 16, paso: 0.5, valor: b, formato: f, alMover: (z) => { b = z; pinta(); } });
  casos([m1, m2], [["El ejemplo", [7, 12]], ["Pesan lo mismo", [9.5, 9.5]], ["Muy distintos", [5, 16]]]);
  const pinta = () => {
    const W = s.ancho(), m = (a + b) / 2, k = [40 * a, 25 * b, 40 * m, 25 * m], z = (y: number, i: number, t: string, col: string) => barra(W, y, k[i], 640, t, `${fijo(k[i], 0)} kg`, col);
    pon(s, W, 274, txt(0, 14, "Con el factor de cada zona", { w: 600 }) + z(48, 0, "Alta, 40 atados", C.estimacion) + z(100, 1, "Baja, 25 atados", C.estimacion) + txt(0, 156, `Con uno solo, de ${fijo(m, 2)} kg`, { w: 600 }) + z(190, 2, "Alta, 40 atados", C.claro) + z(242, 3, "Baja, 25 atados", C.claro));
    cuenta(c.raiz, `= 40 × ${fijo(a, 1)} = <b>${fijo(k[0], 0)}</b>`);
    nota.textContent = a === b ? "Si el atado pesa igual en las dos zonas, basta un factor." : `La familia de la zona alta queda ${fijo(Math.abs(100 * (m / a - 1)), 0)} % ${m > a ? "por encima" : "por debajo"} de lo que vendió.`;
  };
  c.dibuja(pinta);
};

/** Animales distintos llevados a una misma unidad. */
export const unidadesGanaderas: Figura = (c) => {
  let v = 2, o = 20, h = 30;
  const s = svg(c.raiz, "Vacas, ovejas y gallinas en cabezas y en unidades ganaderas"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Vacas", min: 0, max: 10, paso: 1, valor: v, alMover: (z) => { v = z; pinta(); } });
  const m2 = mando(g, { rotulo: "Ovejas", min: 0, max: 60, paso: 1, valor: o, alMover: (z) => { o = z; pinta(); } });
  const m3 = mando(g, { rotulo: "Gallinas", min: 1, max: 100, paso: 1, valor: h, alMover: (z) => { h = z; pinta(); } });
  casos([m1, m2, m3], [["El ejemplo", [2, 20, 30]], ["Muchas gallinas", [0, 0, 70]], ["Pocas vacas", [5, 0, 1]]]);
  const pinta = () => {
    const W = s.ancho(), q = [v, o, h], u = [0.7 * v, 0.1 * o, 0.01 * h], col = [C.estimacion, C.claro, C.muestra], fila = (y: number, t: string, k: number[], d: number) => { const T = k.reduce((m, n) => m + n, 0); let x = 0; return rotulo(W, y, t, fijo(T, d)) + k.map((n, i) => { const w = (n / T) * W, r = w > 0 ? rec(x, y, w, 34, col[i], TINTA) : ""; x += w; return r; }).join(""); }, G = u[0] + u[1] + u[2];
    pon(s, W, 160, fila(26, "Cabezas", q, 0) + fila(92, "Unidades ganaderas", u, 2) + leyenda(0, 152, C.estimacion, "vacas") + leyenda(W / 3, 152, C.claro, "ovejas") + leyenda((2 * W) / 3, 152, C.muestra, "gallinas"));
    cuenta(c.raiz, `= ${v} × 0.7 + ${o} × 0.1 + ${h} × 0.01 = <b>${fijo(G, 2)}</b>`);
    nota.textContent = `Son ${v + o + h} cabezas y unos ${fijo(250 * G, 0)} kilos de animal vivo.`;
  };
  c.dibuja(pinta);
};

/** Dos porcentajes con las mismas mujeres. */
export const tierraMujeres: Figura = (c) => {
  let m = 90, h = 190;
  const s = svg(c.raiz, "Mujeres y hombres con derechos sobre la tierra"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Mujeres con derechos, de 400", min: 5, max: 400, paso: 5, valor: m, alMover: (z) => { m = z; pinta(); } });
  const m2 = mando(g, { rotulo: "Hombres con derechos, de 380", min: 0, max: 380, paso: 5, valor: h, alMover: (z) => { h = z; pinta(); } });
  casos([m1, m2], [["El ejemplo", [90, 190]], ["Casi nadie tiene títulos", [20, 20]], ["La mitad de cada grupo", [200, 190]]]);
  const pinta = () => {
    const W = s.ancho(), T = m + h, X = (z: number) => (z / 400) * W;
    pon(s, W, 234, rotulo(W, 26, "Mujeres", `${fijo(m / 4, 1)} %`) + rec(0, 26, W, 28, C.poblacion, filete) + rec(0, 26, X(m), 28, C.estimacion, TINTA) + rotulo(W, 82, "Hombres", `${fijo((100 * h) / 380, 1)} %`) + rec(0, 82, X(380), 28, C.poblacion, filete) + rec(0, 82, X(h), 28, C.claro, TINTA) + rotulo(W, 144, "De los que tienen derechos", `${fijo((100 * m) / T, 1)} % mujeres`) + rec(0, 144, (m / T) * W, 34, C.estimacion, TINTA) + rec((m / T) * W, 144, (h / T) * W, 34, C.claro, TINTA) + leyenda(0, 204, C.estimacion, "mujeres") + leyenda(W / 2, 204, C.claro, "hombres") + leyenda(0, 228, C.poblacion, "sin derechos"));
    cuenta(c.raiz, `= ${m} / (${m} + ${h}) = <b>${fijo(m / T, 3)}</b>`);
    nota.textContent = m < 60 && m / T > 0.4 ? "Casi la mitad de los dueños son mujeres, y casi ninguna mujer es dueña." : `Tiene derechos el ${fijo(m / 4, 0)} % de las mujeres. Son el ${fijo((100 * m) / T, 0)} % de los dueños.`;
  };
  c.dibuja(pinta);
};

/** Combustible principal y los hogares que usan los dos. */
export const combustibleCocina: Figura = (c) => {
  let a = 780, y = 330;
  const s = svg(c.raiz, "Mil hogares: solo gas, gas y leña, y leña de principal"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Gas de principal, de 1000", min: 100, max: 1000, paso: 10, valor: a, alMover: (z) => { a = z; pinta(); } });
  const m2 = mando(g, { rotulo: "De ellos, también usan leña", min: 0, max: 800, paso: 10, valor: y, alMover: (z) => { y = z; pinta(); } });
  casos([m1, m2], [["El ejemplo", [780, 330]], ["Nadie mezcla", [780, 0]], ["Casi todos mezclan", [780, 700]]]);
  const pinta = () => {
    const W = s.ancho(), k = Math.min(y, a), X = (z: number) => (z / 1000) * W;
    pon(s, W, 224, txt(0, 14, "1000 hogares", { w: 600 }) + rec(0, 26, X(a - k), 38, C.estimacion, TINTA) + rec(X(a - k), 26, X(k), 38, C.claro, TINTA) + rec(X(a), 26, X(1000 - a), 38, C.muestra, TINTA) + leyenda(0, 90, C.estimacion, "solo gas") + leyenda(W / 2, 90, C.claro, "gas y leña") + leyenda(0, 114, C.muestra, "leña de principal") + barra(W, 154, a, 1000, "Principal: gas", `${fijo(a / 10, 0)} %`, C.claro) + barra(W, 206, a - k, 1000, "Solo gas", `${fijo((a - k) / 10, 0)} %`, C.estimacion));
    cuenta(c.raiz, `= ${a} - ${k} = <b>${a - k}</b>`);
    nota.textContent = k === 0 ? "Si nadie mezcla, la pregunta por el principal basta." : `${1000 - a + k} hogares tienen humo en casa, y la pregunta por el principal ve ${1000 - a}.`;
  };
  c.dibuja(pinta);
};

/** Un hogar frente a los dos límites. */
export const pobrezaEnergetica: Figura = (c) => {
  let y = 900, e = 90;
  const s = svg(c.raiz, "Gasto en energía de un hogar frente a los dos límites"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz), f = (z: number) => `S/ ${z}`;
  const m1 = mando(g, { rotulo: "Ingreso al mes", min: 400, max: 4000, paso: 100, valor: y, formato: f, alMover: (z) => { y = z; pinta(); } });
  const m2 = mando(g, { rotulo: "Gasto en energía", min: 5, max: 200, paso: 5, valor: e, formato: f, alMover: (z) => { e = z; pinta(); } });
  casos([m1, m2], [["Hogar A", [900, 90]], ["Hogar B", [800, 20]], ["Hogar C", [2500, 75]]]);
  const pinta = () => {
    const W = s.ancho(), x0 = 40, y0 = 28, H = 180, b = y0 + H, X = (z: number) => x0 + (z / 4000) * (W - x0), Y = (z: number) => b - (z / 200) * H, p = e / y, al = p > 0.08, ba = e < 30;
    pon(s, W, 294, txt(0, 14, "Soles al mes en energía", { w: 600 }) + rec(x0, y0, W - x0, H, C.poblacion, filete) + `<path d="M${X(0)} ${b} L${X(0)} ${y0} L${X(2500)} ${y0} Z" fill="${C.claro}"/>` + rec(x0, Y(30), W - x0, b - Y(30), C.claro) + lin([X(0), b], [X(2500), y0], C.tinta, 3) + lin([x0, Y(30)], [W, Y(30)], C.tinta, 3) + [0, 100, 200].map((z) => txt(x0 - 6, Y(z) + (z === 200 ? 12 : z ? 5 : 0), z, { a: "end", t: 13 })).join("") + [1000, 2000, 3000, 4000].map((z) => txt(X(z), b + 18, z, { a: z === 4000 ? "end" : "middle", t: 13 })).join("") + txt(W, b + 38, "ingreso al mes", { a: "end", t: 13 }) + circ(X(y), Y(e), 10, C.estimacion, 'stroke="#fff" stroke-width="2"') + leyenda(0, b + 60, C.claro, "pobreza energética") + txt(0, b + 84, `Gasta ${fijo(100 * p, 1)} % de su ingreso`, { w: 600, t: 14 }));
    cuenta(c.raiz, `= ${e} / ${y} = <b>${fijo(p, 3)}</b>`);
    nota.textContent = al && ba ? "Pasa el doble del hogar del medio y aun así consume muy poco." : al ? "Pasa el límite de 8 %, el doble del hogar del medio." : ba ? "Gasta menos de 30 soles, la mitad del hogar del medio: puede estar aguantándose." : "Queda fuera de los dos límites.";
  };
  c.dibuja(pinta);
};

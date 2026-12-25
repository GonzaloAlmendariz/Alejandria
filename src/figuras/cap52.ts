import { fijo, num } from "../comun/numeros";
import { C, casos, circ, cuenta, dato, dice, el, filete, lin, mando, quebrada, real, rec, svg, txt, type Figura, type P2 } from "./kit";
import { conNotas } from "./notas";

const CORTADA = 'stroke-dasharray="7 6"';
const pct = (v: number, d = 0) => `${fijo(100 * v, d)} %`;
type Lienzo = ReturnType<typeof svg>;
const pon = (s: Lienzo, W: number, H: number, d: string, o: Parameters<typeof conNotas>[3]) => { const N = conNotas(W, H, d, o); s.pon(N.W, N.H, N.s); };
const rotulo = (W: number, y: number, t: string, z: string) => txt(0, y - 8, t, { w: 600 }) + txt(W, y - 8, z, { a: "end", w: 600 });
/** Barra de 0 a 1 con su rótulo y su cifra arriba. */
const barra = (W: number, y: number, v: number, t: string, z: string, color: string) => rotulo(W, y, t, z) + rec(0, y, W, 22, C.poblacion, filete) + rec(0, y, W * v, 22, color);

/** La muestra efectiva según los alumnos por aula, y su techo. */
export const muestraColegios: Figura = (c) => {
  let a = 150, t = 25, r = 0.2;
  const s = svg(c.raiz, "Muestra efectiva según los alumnos por aula, con su techo"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Colegios", letra: "a", min: 20, max: 300, paso: 10, valor: a, alMover: (v) => { a = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Alumnos por aula", letra: "t", min: 5, max: 60, paso: 1, valor: t, alMover: (v) => { t = v; pinta(); } });
  const m3 = mando(g, { rotulo: "Parecido dentro del aula", letra: "ρ", min: 0.05, max: 0.6, paso: 0.05, valor: r, formato: (v) => fijo(v, 2), alMover: (v) => { r = v; pinta(); } });
  casos([m1, m2, m3], [["150 colegios", [150, 25, 0.2]], ["El doble de alumnos", [150, 50, 0.2]], ["El doble de colegios", [300, 25, 0.2]]]);
  const pinta = () => {
    const f = (q: number) => (a * q) / (1 + (q - 1) * r), techo = a / r, W = s.ancho(), iz = 46, H = 190, paso = techo > 2000 ? 1000 : techo > 1000 ? 500 : techo > 400 ? 250 : 100, mx = Math.ceil((techo * 1.08) / paso) * paso, X = (q: number) => iz + (q / 60) * (W - iz), Y = (v: number) => H - (v / mx) * H;
    const d = Array.from({ length: Math.round(mx / paso) + 1 }, (_, i) => txt(iz - 8, Y(i * paso) + 5, num(i * paso), { a: "end", t: 14 })).join("") + lin([iz, H], [W, H], C.tinta, 1.5) + lin([iz, Y(techo)], [W, Y(techo)], C.tinta, 2.4, CORTADA) + quebrada(Array.from({ length: 60 }, (_, i) => [X(i + 1), Y(f(i + 1))] as P2), C.estimacion, 5) + circ(X(t), Y(f(t)), 8, C.muestra, 'stroke="#fff" stroke-width="2"') + [1, 20, 40, 60].map((q) => txt(X(q), H + 20, q, { a: q === 60 ? "end" : "middle", t: 14 })).join("") + txt((iz + W) / 2, H + 42, "alumnos por aula", { a: "middle", t: 14 });
    pon(s, W, H + 46, d, { ry: "alumnos sueltos", izq: iz, arriba: [{ q: [X(45), Y(techo)], t: "techo" }] });
    cuenta(c.raiz, `= ${dato(m1, a)} × ${dato(m2, t)} / (1 + (${t} − 1) × ${dato(m3, fijo(r, 2))}) = <b>${fijo(f(t), 1)}</b>`);
    nota.textContent = `Los ${num(a * t)} alumnos evaluados equivalen a ${num(Math.round(f(t)))} sueltos. Con aulas enormes no se pasaría de ${num(Math.round(techo))}. Diez colegios más agregan ${fijo((10 * t) / (1 + (t - 1) * r), 0)}; diez alumnos más por aula, ${fijo(f(t + 10) - f(t), 0)}.`;
  };
  c.dibuja(pinta);
};

/** Dos fuentes: cada una ocupa el ancho de su grupo. */
export const coberturaVacunas: Figura = (c) => {
  let k = 0.7, a = 0.92, b = 0.6;
  const s = svg(c.raiz, "Niños vacunados según el carné y según la madre, y tres maneras de contarlos"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Muestran el carné", letra: "c", min: 0.1, max: 0.95, paso: 0.05, valor: k, formato: (v) => pct(v), alMover: (v) => { k = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Vacunados, según el carné", letra: "v_c", min: 0.1, max: 1, paso: 0.01, valor: a, formato: (v) => pct(v), alMover: (v) => { a = v; pinta(); } });
  const m3 = mando(g, { rotulo: "Vacunados, según la madre", letra: "v_m", min: 0.1, max: 1, paso: 0.01, valor: b, formato: (v) => pct(v), alMover: (v) => { b = v; pinta(); } });
  casos([m1, m2, m3], [["Caso del ejemplo", [0.7, 0.92, 0.6]], ["Pocos guardan el carné", [0.3, 0.92, 0.6]], ["Las dos fuentes coinciden", [0.7, 0.85, 0.85]]]);
  const pinta = () => {
    const V = k * a + (1 - k) * b, W = s.ancho(), H = 120, x = W * k, y0 = 24, y = y0 + H + 40;
    const d = rec(0, y0, x, H, C.poblacion, filete) + rec(0, y0 + H * (1 - a), x, H * a, C.muestra) + rec(x, y0, W - x, H, C.poblacion, filete) + rec(x, y0 + H * (1 - b), W - x, H * b, C.claro, filete)
      + barra(W, y, V, "Con las dos fuentes", pct(V, 1), C.estimacion) + barra(W, y + 50, a, "Solo los que tienen carné", pct(a, 1), C.poblacion) + barra(W, y + 100, k * a, "Sin carné, como no vacunado", pct(k * a, 1), C.poblacion) + lin([W * a, y + 46], [W * a, y + 76], C.tinta, 5) + lin([W * k * a, y + 96], [W * k * a, y + 126], C.tinta, 5);
    pon(s, W, y + 126, d, { arriba: [{ q: [x / 2, y0], t: "con carné" }, { q: [(x + W) / 2, y0], t: "sin carné" }] });
    cuenta(c.raiz, `= ${dato(m1, fijo(k, 2))} × ${dato(m2, fijo(a, 2))} + (1 − ${fijo(k, 2)}) × ${dato(m3, fijo(b, 2))} = <b>${fijo(V, 3)}</b>`);
    nota.textContent = `La cobertura es ${pct(V, 1)}. De ahí, ${fijo(100 * k * a, 1)} puntos constan en el carné y ${fijo(100 * (1 - k) * b, 1)} dependen de la memoria. ${a > b ? "Dejar fuera a los que no lo tienen sube la cifra, y contarlos como no vacunados la baja." : "Contar como no vacunados a los que no lo tienen baja la cifra."}`;
  };
  c.dibuja(pinta);
};

/** Los mismos establecimientos, contados uno a uno y según a cuánta gente atienden. */
export const establecimientosSalud: Figura = (c) => {
  let h = 0.1, q = 0.5, a = 0.95, b = 0.3;
  const s = svg(c.raiz, "Hospitales y postas según cuántos son y según cuántos pacientes atienden"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Hospitales, de los establecimientos", min: 0.05, max: 0.5, paso: 0.05, valor: h, formato: (v) => pct(v), alMover: (v) => { h = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Pacientes que van a hospitales", min: 0.05, max: 0.95, paso: 0.05, valor: q, formato: (v) => pct(v), alMover: (v) => { q = v; pinta(); } });
  const m3 = mando(g, { rotulo: "Hospitales con laboratorio", min: 0, max: 1, paso: 0.05, valor: a, formato: (v) => pct(v), alMover: (v) => { a = v; pinta(); } });
  const m4 = mando(g, { rotulo: "Postas con laboratorio", min: 0, max: 1, paso: 0.05, valor: b, formato: (v) => pct(v), alMover: (v) => { b = v; pinta(); } });
  casos([m1, m2, m3, m4], [["Caso del ejemplo", [0.1, 0.5, 0.95, 0.3]], ["Cada uno atiende lo mismo", [0.2, 0.2, 0.95, 0.3]], ["Casi todos van al hospital", [0.1, 0.9, 0.95, 0.3]]]);
  const pinta = () => {
    const W = s.ancho(), H = 84, E = h * a + (1 - h) * b, P = q * a + (1 - q) * b, y2 = 158;
    const cuadro = (y: number, k: number, t: string, z: string, f: string) => rotulo(W, y, t, z) + rec(0, y, W * k, H, C.poblacion, filete) + rec(0, y + H * (1 - a), W * k, H * a, f) + rec(W * k, y, W * (1 - k), H, C.poblacion, filete) + rec(W * k, y + H * (1 - b), W * (1 - k), H * b, f) + lin([W * k, y], [W * k, y + H], C.poblacion, 3);
    pon(s, W, y2 + H, cuadro(24, h, "Establecimientos con laboratorio", pct(E, 1), C.muestra) + cuadro(y2, q, "Pacientes que van a uno con laboratorio", pct(P, 1), C.estimacion), { abajo: [{ q: [(W * q) / 2, y2 + H], t: "hospitales" }, { q: [(W * (1 + q)) / 2, y2 + H], t: "postas" }] });
    cuenta(c.raiz, `= ${dato(m2, fijo(q, 2))} × ${dato(m3, fijo(a, 2))} + ${fijo(1 - q, 2)} × ${dato(m4, fijo(b, 2))} = <b>${fijo(P, 3)}</b>`);
    nota.textContent = `Arriba, el ancho es cuántos establecimientos hay. Abajo, cuántos pacientes atienden. ${Math.abs(E - P) < 0.0005 ? "Las dos cifras coinciden." : `La diferencia es de ${fijo(100 * Math.abs(P - E), 1)} puntos.`} ${h === q ? "Pasa cuando todos atienden a la misma cantidad de gente." : ""}`;
  };
  c.dibuja(pinta);
};

/** Un productor con tierra dentro y fuera del segmento sorteado. */
export const encuestaAgropecuaria: Figura = (c) => {
  let w = 50, y = 20, d = 2, S = 10;
  const s = svg(c.raiz, "Mapa con el segmento sorteado y la tierra de un productor"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Hectáreas dentro del segmento", letra: "s", min: 1, max: 8, paso: 1, valor: d, alMover: (v) => { d = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Hectáreas en total", letra: "S", min: 8, max: 30, paso: 1, valor: S, alMover: (v) => { S = v; pinta(); } });
  const m3 = mando(g, { rotulo: "Vacas en total", letra: "y", min: 1, max: 60, paso: 1, valor: y, alMover: (v) => { y = v; pinta(); } });
  const m4 = mando(g, { rotulo: "Peso del segmento", letra: "w", min: 10, max: 200, paso: 10, valor: w, alMover: (v) => { w = v; pinta(); } });
  casos([m1, m2, m3, m4], [["Caso del ejemplo", [2, 10, 20, 50]], ["Toda la tierra adentro", [8, 8, 20, 50]], ["Casi toda afuera", [1, 30, 20, 50]]]);
  const pinta = () => {
    const W = s.ancho(), k = 14, f = 5, u = W / k, a = Math.min(u, 34), T = 30;
    const suya = new Set<number>();
    // Dentro: desde la columna que toca el borde del segmento hacia la izquierda. Fuera: desde el borde hacia la derecha.
    for (let i = 0; i < d; i++) suya.add((1 + (i % 3)) * k + 3 - Math.floor(i / 3));
    const fuera = [...Array(50).keys()].map((i) => [i % 5, 4 + Math.floor(i / 5)]).sort((p, q) => p[1] + (p[0] === 0 || p[0] === 4 ? 2.5 : 0) - q[1] - (q[0] === 0 || q[0] === 4 ? 2.5 : 0));
    for (const [r, q] of fuera.slice(0, S - d)) suya.add(r * k + q);
    const map = Array.from({ length: k * f }, (_, i) => rec((i % k) * u + 1, T + Math.floor(i / k) * a + 1, u - 2, a - 2, suya.has(i) ? ((i % k) < 4 ? C.muestra : C.claro) : C.poblacion)).join(""), seg = `<rect x="1.5" y="${T + a}" width="${4 * u - 1}" height="${3 * a}" fill="none" stroke="${C.estimacion}" stroke-width="5"/>`;
    const y2 = T + f * a + 44, bien = (w * y * d) / S, mal = w * y;
    pon(s, W, y2 + 72, txt(0, 16, "Tierra del productor, por hectárea", { w: 600 }) + map + seg + barra(W, y2, bien / mal, "Vacas que aporta al total", num(Math.round(bien)), C.estimacion) + barra(W, y2 + 50, 1, "Si se contaran todas", num(mal), C.claro), {});
    cuenta(c.raiz, `= ${dato(m4, w)} × ${dato(m3, y)} × ${dato(m1, d)} / ${dato(m2, S)} = <b>${fijo(bien, 1)}</b>`);
    nota.textContent = `El borde azul es el segmento. En negro, las ${d} hectáreas suyas que cayeron adentro; en azul claro, las ${S - d} de afuera. ${d === S ? "Con toda su tierra adentro, se cuentan todas sus vacas." : `Se cuenta ${pct(d / S, 0)} de sus vacas, porque también pudo salir por los segmentos donde está el resto.`}`;
  };
  c.dibuja(pinta);
};

/** La misma cosecha con la superficie declarada y con la medida. */
export const medirParcela: Figura = (c) => {
  let q = 600, a = 0.3, b = 0.5;
  const s = svg(c.raiz, "Superficie declarada y medida, y el rendimiento que da cada una"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const ha = (v: number) => `${fijo(v, 2)} ha`;
  const m1 = mando(g, { rotulo: "Cosecha, en kilos", letra: "q", min: 100, max: 3000, paso: 50, valor: q, formato: (v) => num(v), alMover: (v) => { q = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Superficie medida", letra: "a", min: 0.1, max: 3, paso: 0.05, valor: a, formato: ha, alMover: (v) => { a = v; pinta(); } });
  const m3 = mando(g, { rotulo: "Superficie declarada", min: 0.1, max: 3, paso: 0.05, valor: b, formato: ha, alMover: (v) => { b = v; pinta(); } });
  casos([m1, m2, m3], [["Caso del ejemplo", [600, 0.3, 0.5]], ["Parcela chica, el doble", [200, 0.1, 0.2]], ["Parcela grande, achicada", [3000, 3, 2]]]);
  const pinta = () => {
    const W = s.ancho(), L = Math.min(150, W * 0.44), k = L / Math.sqrt(Math.max(a, b)), la = Math.sqrt(a) * k, lb = Math.sqrt(b) * k, x2 = W / 2 + 6, y = L + 74, ra = q / a, rb = q / b, mx = Math.max(ra, rb);
    const d = txt(0, 14, "Medida", { w: 600 }) + rec(1, 24 + L - la, la, la, C.muestra) + txt(x2, 14, "Declarada", { w: 600 }) + rec(x2, 24 + L - lb, lb, lb, C.claro, filete) + barra(W, y, ra / mx, "Kilos por hectárea, con la medida", num(Math.round(ra)), C.estimacion) + barra(W, y + 50, rb / mx, "Con la declarada", num(Math.round(rb)), C.claro);
    pon(s, W, y + 74, d, {});
    cuenta(c.raiz, `= ${dato(m1, q)} / ${dato(m2, fijo(a, 2))} = <b>${fijo(ra, 0)}</b>`);
    nota.textContent = Math.abs(a - b) < 0.001 ? "Declaró lo que tiene, y el rendimiento es el mismo." : b > a ? `Declaró ${pct(b / a - 1)} más de lo que mide. El rendimiento parece ${pct(1 - rb / ra)} más bajo de lo que es.` : `Declaró ${pct(1 - b / a)} menos de lo que mide. El rendimiento parece ${pct(rb / ra - 1)} más alto de lo que es.`;
  };
  c.dibuja(pinta);
};

/** Viajes que empiezan todos los días y los que están presentes en uno. */
export const estadiaVisitantes: Figura = (c) => {
  let a = 1, b = 9, hoy = 14;
  const s = svg(c.raiz, "Viajes por fecha de llegada y los que están en la ciudad un día"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Días de los viajes cortos", min: 1, max: 5, paso: 1, valor: a, alMover: (v) => { a = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Días de los viajes largos", min: 5, max: 14, paso: 1, valor: b, alMover: (v) => { b = v; pinta(); } });
  const m3 = mando(g, { rotulo: "Día de la encuesta", min: 1, max: 24, paso: 1, valor: hoy, alMover: (v) => { hoy = v; pinta(); } });
  casos([m1, m2, m3], [["Caso del ejemplo", [1, 9, 14]], ["Menos diferencia", [4, 6, 14]], ["Viajes muy largos", [1, 14, 14]]]);
  const pinta = () => {
    const W = s.ancho(), D = 24, u = W / D, T = 8, llegadas = Array.from({ length: D + b - 1 }, (_, i) => i - b + 2), h = Math.max(3, 200 / llegadas.length), H = llegadas.length * h;
    // Cada día llegan uno de estadía corta y uno de estadía larga. Se dibujan desde antes del día 1.
    const d = rec((hoy - 1) * u, T, u, H + 6, C.claro) + llegadas.flatMap((l, i) => [[l, a, 0], [l, b, 1]].map(([de, e, j]) => { const x0 = Math.max(0, de - 1) * u, x1 = Math.min(D, de - 1 + e) * u; if (x1 <= x0) return ""; const va = de <= hoy && hoy < de + e; return rec(x0 + 1, T + 2 + i * h + (j * h) / 2, x1 - x0 - 2, Math.max(1.4, h / 2 - 0.8), va ? C.muestra : C.poblacion); })).join("") + lin([0, T + H + 6], [W, T + H + 6], C.tinta, 1.5) + [1, 8, 15, 24].map((q) => txt((q - 0.5) * u, T + H + 26, q, { a: q === 1 ? "start" : q === 24 ? "end" : "middle", t: 14 })).join("") + txt(W / 2, T + H + 46, "días del mes", { a: "middle", t: 14 });
    const dir = (a * a + b * b) / (a + b), y = T + H + 86;
    const X = (v: number) => (v / 14) * W, dib = d + txt(0, y - 8, "Estadía promedio, en días", { w: 600 }) + lin([0, y + 30], [W, y + 30], C.tinta, 1.5) + real([X((a + b) / 2), y + 2], [X((a + b) / 2), y + 38], 4) + circ(X(dir), y + 17, 8, C.estimacion, 'stroke="#fff" stroke-width="2"') + [0, 7, 14].map((v) => txt(X(v), y + 52, v, { a: v === 0 ? "start" : v === 14 ? "end" : "middle", t: 14 })).join("");
    pon(s, W, y + 56, dib, { arriba: [{ q: [(hoy - 0.5) * u, T], t: "hoy" }], abajo: [{ q: [X((a + b) / 2), y + 56], t: "la real, y la corregida" }] });
    cuenta(c.raiz, `= ${a + b} / (${a} / ${a} + ${b} / ${b}) = <b>${fijo((a + b) / 2, 1)}</b>`);
    nota.textContent = `Hoy hay ${a} ${a === 1 ? "viajero" : "viajeros"} de ${a === b ? "un tipo" : "estadía corta"} y ${b} de ${a === b ? "otro" : "estadía larga"}. Su promedio directo es ${fijo(dir, 1)} días, en azul. Quienes llegan se quedan ${fijo((a + b) / 2, 1)}. Cambiar de día no arregla nada.`;
  };
  c.dibuja(pinta);
};

/** Cien trabajadores y lo que podría ser el total según quienes callaron. */
export const climaLaboral: Figura = (c) => {
  let r = 0.8, p = 0.75;
  const s = svg(c.raiz, "Cien trabajadores: conformes, no conformes y sin respuesta"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Contestaron", letra: "r", min: 0.1, max: 1, paso: 0.05, valor: r, formato: (v) => pct(v), alMover: (v) => { r = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Conformes, de los que contestaron", letra: "p", min: 0, max: 1, paso: 0.05, valor: p, formato: (v) => pct(v), alMover: (v) => { p = v; pinta(); } });
  casos([m1, m2], [["Área del ejemplo", [0.8, 0.75]], ["Contestó la mitad", [0.5, 0.75]], ["Contestaron todos", [1, 0.75]]]);
  const pinta = () => {
    const W = s.ancho(), u = W / 20, h = Math.min(u, 26), A = Math.round(100 * r * p), B = Math.round(100 * r), lo = r * p, hi = lo + 1 - r, y = 5 * h + 46;
    const d = Array.from({ length: 100 }, (_, i) => circ((Math.floor(i / 5) + 0.5) * u, ((i % 5) + 0.5) * h, h * 0.36, i < A ? C.muestra : i < B ? C.poblacion : "none", `stroke="${C.tinta}" stroke-width="1.6" ${i < B ? "" : 'stroke-dasharray="3 3"'}`)).join("")
      + rotulo(W, y, "Conformes en total", r === 1 ? pct(lo, 0) : `entre ${pct(lo, 0)} y ${pct(hi, 0)}`) + rec(0, y, W, 24, C.poblacion, filete) + rec(0, y, W * lo, 24, C.estimacion) + rec(W * lo, y, W * (hi - lo), 24, C.claro, filete) + lin([W * p, y - 4], [W * p, y + 28], C.tinta, 5);
    pon(s, W, y + 28, d, { arriba: [r < 0.97 && { q: [((100 + B) / 10) * u, 2], t: "no contestaron" }], abajo: [{ q: [W * p, y + 28], t: "solo los que contestaron" }] });
    cuenta(c.raiz, `= ${dato(m1, fijo(r, 2))} × ${dato(m2, fijo(p, 2))} = <b>${fijo(lo, 3)}</b>`);
    nota.textContent = r === 1 ? `Contestaron todos: es ${pct(lo)}, y no hay duda ni margen por sorteo.` : `Si ninguno de los ${100 - B} que callaron está conforme, es ${pct(lo, 0)}. Si todos lo están, ${pct(hi, 0)}. Más respuesta cierra la distancia; más cuidado al preguntar, también.`;
  };
  c.dibuja(pinta);
};

import { azar, fijo, num } from "../comun/numeros";
import { boton, C, casos, circ, cuenta, dato, dice, elige, el, fila, filete, lin, mando, quebrada, real, rec, svg, txt, type Figura, type P2 } from "./kit";
import { conNotas } from "./notas";

const CORTADA = 'stroke-dasharray="7 6"', SUAVE = "rgba(22,25,31,.2)";
const pct = (v: number, d = 0) => `${fijo(100 * v, d)} %`;
type Lienzo = ReturnType<typeof svg>;
const pon = (s: Lienzo, W: number, H: number, d: string, o: Parameters<typeof conNotas>[3]) => { const N = conNotas(W, H, d, o); s.pon(N.W, N.H, N.s); };
/** Barras con su nombre encima y su valor a la derecha. */
const barra = (W: number, y: number, v: number, nombre: string, valor: string, color: string = C.estimacion) => txt(0, y - 8, nombre, { w: 600 }) + txt(W, y - 8, valor, { a: "end", w: 600 }) + rec(0, y, W * v, 24, color, filete);

/** De las viviendas sorteadas a las entrevistas que cuentan. */
export const tamanoCampo: Figura = (c) => {
  let n0 = 385, f = 1.5, e = 0.9, r = 0.7;
  const s = svg(c.raiz, "Viviendas sorteadas, viviendas que sirven y entrevistas terminadas"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m0 = mando(g, { rotulo: "Entrevistas con sorteo simple", min: 100, max: 1100, paso: 5, valor: n0, alMover: (v) => { n0 = v; pinta(); } });
  const m1 = mando(g, { rotulo: "Efecto de diseño", min: 1, max: 3, paso: 0.1, valor: f, formato: (v) => fijo(v, 1), alMover: (v) => { f = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Viviendas que sirven", letra: "e", min: 0.1, max: 1, paso: 0.05, valor: e, formato: (v) => pct(v), alMover: (v) => { e = v; pinta(); } });
  const m3 = mando(g, { rotulo: "Contestan, de las que sirven", letra: "r", min: 0.2, max: 1, paso: 0.05, valor: r, formato: (v) => pct(v), alMover: (v) => { r = v; pinta(); } });
  casos([m0, m1, m2, m3], [["Caso del ejemplo", [385, 1.5, 0.9, 0.7]], ["Distrito difícil", [385, 1.5, 0.9, 0.35]], ["Uno de cada cinco sirve", [385, 1.5, 0.2, 0.7]]]);
  const pinta = () => {
    const W = s.ancho(), n = Math.ceil(n0 * f - 1e-9), nc = Math.ceil((n0 * f) / (e * r) - 1e-9), mal = n * (1 + 1 - e + 1 - r) * e * r;
    pon(s, W, 220, rec(0, 24, W, 24, C.poblacion) + barra(W, 24, 1, "Viviendas que se sortean", num(nc), C.poblacion) + barra(W, 82, e, "Viviendas que sirven", num(Math.round(nc * e)), C.poblacion) + barra(W, 140, e * r, "Entrevistas terminadas", num(n), C.muestra) + barra(W, 196, (e * r) / f, "Valen como, por las manzanas", num(n0)), { abajo: [e * r < 0.95 && { q: [W * (e * r + (1 - e * r) * 0.4), 152], t: "puertas que no terminan en entrevista" }] });
    cuenta(c.raiz, `= ${dato(m0, n0)} × ${dato(m1, fijo(f, 1))} / (${dato(m2, fijo(e, 2))} × ${dato(m3, fijo(r, 2))}) = <b>${fijo((n0 * f) / (e * r), 1)}</b>`);
    nota.textContent = `Hacen falta ${num(n)} entrevistas y se sortean ${num(nc)} viviendas: ${fijo(nc / n, 1)} por entrevista. ${e * r < 0.99 ? `Sumar los porcentajes que se pierden daría solo ${num(Math.round(mal))} entrevistas.` : "Aquí todas las puertas terminan en entrevista, algo que no ocurre."}`;
  };
  c.dibuja(pinta);
};

/** Mil quinientas viviendas repartidas por código. */
export const tasas: Figura = (c) => {
  let u = 240, re = 200, e = 0.92;
  const s = svg(c.raiz, "Viviendas según cómo terminaron y tres maneras de calcular la tasa"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Viviendas que nunca se supo", letra: "U", min: 0, max: 600, paso: 20, valor: u, alMover: (v) => { u = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Parte de ellas que servía", letra: "e", min: 0, max: 1, paso: 0.01, valor: e, formato: (v) => fijo(v, 2), alMover: (v) => { e = v; pinta(); } });
  const m3 = mando(g, { rotulo: "Rechazos", min: 0, max: 600, paso: 20, valor: re, alMover: (v) => { re = v; pinta(); } });
  casos([m1, m2, m3], [["Caso del ejemplo", [240, 0.92, 200]], ["Edificios con portero", [600, 0.92, 200]], ["Mucho rechazo", [240, 0.92, 560]]]);
  const pinta = () => {
    const I = 780, P = 20, aus = 160, K = [I, P, re, aus, u], tot = K.reduce((a, b) => a + b), W = s.ancho(), col = [C.muestra, C.tinta, C.claro, C.poblacion, "none"]; let x = 0;
    const x0: number[] = [], d = K.map((k, i) => { const w = (k / tot) * W; x0.push(x + w / 2); const r = rec(x, 0, w, 44, col[i], i === 4 ? `${filete} ${CORTADA}` : filete); x += w; return r; }).join("") + txt(8, 28, "780 completas", { color: "#fff", w: 600 });
    const t = (y: number, v: number, q: string) => txt(0, y - 8, q, { w: 600 }) + txt(W, y - 8, pct(v, 1), { a: "end", w: 600 }) + rec(0, y, W, 20, C.poblacion, filete) + rec(0, y, W * v, 20, C.estimacion), bajo = I / tot, medio = I / (tot - u + e * u), alto = I / (tot - u);
    pon(s, W, 230, d + t(94, bajo, "Todas servían") + t(148, medio, `Servía el ${pct(e)}`) + t(202, alto, "Ninguna servía"), { arriba: [re > 40 && { q: [x0[2], 0], t: "rechazos" }, { q: [x0[3], 0], t: "ausentes" }, u > 40 && { q: [x0[4], 0], t: "nunca se supo" }] });
    cuenta(c.raiz, `= 780 / (${tot - u} + ${dato(m2, fijo(e, 2))} × ${dato(m1, u)}) = <b>${fijo(medio, 3)}</b>`);
    nota.textContent = u ? `La tasa va de ${pct(bajo, 1)} a ${pct(alto, 1)} según lo que se suponga de las ${u} que nunca se supo. ${alto - bajo > 0.12 ? "Es mucha diferencia: conviene volver a esas viviendas antes que discutir la fórmula." : "El informe tiene que decir cuál de las tres usó."}` : `Se sabe cómo terminó cada vivienda, así que hay una sola tasa: ${pct(bajo, 1)}.`;
  };
  c.dibuja(pinta);
};

/** Mil sorteados con y sin reemplazos. */
export const reemplazos: Figura = (c) => {
  let que = "no", r = 0.6, no = 0.55;
  const SI = 0.4, s = svg(c.raiz, "Base con y sin reemplazos, con su intervalo y el valor real"), nota = dice(c.raiz);
  elige(c.raiz, [["no", "Sin reemplazos"], ["si", "Con reemplazos"]], que, (v) => { que = v; pinta(); });
  const g = el("div", "mandos", "", c.raiz);
  mando(g, { rotulo: "Titulares que contestan", letra: "r", min: 0.2, max: 1, paso: 0.05, valor: r, formato: (v) => pct(v), alMover: (v) => { r = v; pinta(); } });
  mando(g, { rotulo: "Uso del servicio entre quienes no contestan", min: 0, max: 1, paso: 0.05, valor: no, formato: (v) => pct(v), alMover: (v) => { no = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), n = que === "si" ? 1000 : Math.round(1000 * r), mg = 1.96 * Math.sqrt((SI * (1 - SI)) / n), re = r * SI + (1 - r) * no, u = W / 50, X = (v: number) => ((v - 0.1) / 0.6) * W, h = 4 * u, y = h + 66;
    // Cada cuadro son cinco viviendas; se llenan por columnas.
    const d = [...Array(200).keys()].map((k) => { const ti = k < 200 * r; return rec(Math.floor(k / 4) * u + 1, (k % 4) * u + 1, u - 2, u - 2, ti ? C.muestra : que === "si" ? C.claro : C.poblacion, `stroke="${C.tinta}" stroke-width="1"`); }).join("") + lin([0, y + 28], [W, y + 28], C.tinta, 1.5) + [0.2, 0.3, 0.4, 0.5, 0.6].map((v) => txt(X(v), y + 52, pct(v), { a: "middle", t: 14 })).join("") + rec(X(SI - mg), y, X(SI + mg) - X(SI - mg), 22, C.claro, filete) + lin([X(SI), y - 5], [X(SI), y + 27], C.estimacion, 5) + real([X(Math.max(0.1, Math.min(0.7, re))), y - 10], [X(Math.max(0.1, Math.min(0.7, re))), y + 32]);
    pon(s, W, y + 58, d, { arriba: [{ q: [(W * r) / 2, 0], t: "titulares que contestaron" }, r < 0.97 && { q: [W * (r + (1 - r) / 2), 0], t: que === "si" ? "reemplazos: también contestan" : "sin entrevista" }], abajo: [{ q: [X(SI), y + 58], t: "lo que dice la base" }, Math.abs(re - SI) > 0.015 && { q: [X(Math.max(0.1, Math.min(0.7, re))), y + 34], t: "lo real" }] });
    nota.textContent = `${num(n)} entrevistas: la encuesta dice ${pct(SI)} con ±${fijo(100 * mg, 1)}, y lo real es ${pct(re, 1)}. ${Math.abs(re - SI) < 0.005 ? "No hay sesgo, con reemplazos ni sin ellos." : que === "si" ? "El intervalo se angostó y el centro no se movió." : "Prende los reemplazos y mira cuál de las dos cosas cambia."}`;
  };
  c.dibuja(pinta);
};

/** Entrevistas de una persona y las que se revisan. */
export const supervision: Figura = (c) => {
  let k = 6, p = 0.2, sem = 3;
  const s = svg(c.raiz, "Sesenta entrevistas de una persona, las que tienen un problema y las revisadas"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Entrevistas que le revisas", letra: "k", min: 1, max: 20, paso: 1, valor: k, alMover: (v) => { k = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Entrevistas suyas con un problema", letra: "p", min: 0.05, max: 0.6, paso: 0.05, valor: p, formato: (v) => pct(v), alMover: (v) => { p = v; pinta(); } });
  casos([m1, m2], [["Caso del ejemplo", [6, 0.2]], ["Solo dos revisitas", [2, 0.2]], ["Problema raro", [6, 0.05]]]);
  boton(fila(c.raiz), "Otras revisitas", () => { sem++; pinta(); }, true);
  const pinta = () => {
    const r = azar(sem * 41), mal = Math.round(60 * p), orden = [...Array(60).keys()].map((i) => [r(), i]).sort((a, b) => a[0] - b[0]).map((x) => x[1]), malas = new Set(orden.slice(0, mal)), o2 = [...Array(60).keys()].map((i) => [r(), i]).sort((a, b) => a[0] - b[0]).map((x) => x[1]), van = new Set(o2.slice(0, k)), vis = [...van].filter((i) => malas.has(i)).length;
    const W = s.ancho(), u = Math.min(W / 20, 34), W0 = (W - 20 * u) / 2, y = 3 * u, izq = 46, H = y + 190, ver = (q: number) => 1 - (1 - p) ** q, X = (q: number) => izq + (q / 20) * (W - izq - 10), Y = (v: number) => y + 156 - v * 110;
    const lug = (i: number): P2 => [W0 + (i % 20) * u, Math.floor(i / 20) * u], d = [...Array(60).keys()].map((i) => { const [x, z] = lug(i); return rec(x + 3, z + 3, u - 6, u - 6, malas.has(i) ? C.muestra : C.poblacion, van.has(i) ? `stroke="${C.estimacion}" stroke-width="4"` : `stroke="${C.tinta}" stroke-width="1.4"`); }).join("");
    const cu = [0, 0.5, 1].map((v) => lin([izq, Y(v)], [W - 10, Y(v)], v ? SUAVE : C.tinta, v ? 1 : 2) + txt(izq - 6, Y(v) + 5, num(100 * v), { a: "end", t: 14 })).join("") + quebrada([...Array(21).keys()].map((q) => [X(q), Y(ver(q))] as P2), C.estimacion, 5) + circ(X(k), Y(ver(k)), 8, C.muestra, 'stroke="#fff" stroke-width="2"') + [0, 5, 10, 15, 20].map((q) => txt(X(q), y + 176, q, { a: q === 20 ? "end" : "middle", t: 14 })).join("") + txt(izq + 8, y + 32, "% de veces que ves el problema", { t: 14 });
    pon(s, W, H, d + cu, { arriba: [{ q: [lug([...malas][0] % 20)[0] + u / 2, 0], t: "en negro, con problema" }, { q: [lug([...van][0] % 20)[0] + u / 2, 0], t: "borde azul, revisadas" }], abajo: [{ q: [X(k), Y(0) + 2], t: "revisitas a esta persona" }] });
    cuenta(c.raiz, `= 1 − (1 − ${dato(m2, fijo(p, 2))})<sup>${dato(m1, k)}</sup> = <b>${fijo(ver(k), 3)}</b>`);
    nota.textContent = `Esta vez ${vis === 0 ? "ninguna revisita cae en una entrevista con problema" : `${vis} de ${k} ${vis === 1 ? "revisitas cae" : "revisitas caen"} en una entrevista con problema`}. Con ${k} ${k === 1 ? "revisita" : "revisitas"} lo verías el ${pct(ver(k))} de las veces. ${ver(k) < 0.5 ? "Lo más probable es no ver nada." : ""}`;
  };
  c.dibuja(pinta);
};

/** Cien encuestadores: quién inventa y a quién marca la regla. */
export const inventadas: Figura = (c) => {
  let pi = 0.03, se = 0.9, fa = 0.05;
  const s = svg(c.raiz, "Cien encuestadores, los que inventan y los que la regla marca"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Encuestadores que inventan", letra: "π", min: 0.01, max: 0.3, paso: 0.01, valor: pi, formato: (v) => pct(v), alMover: (v) => { pi = v; pinta(); } });
  const m2 = mando(g, { rotulo: "De ellos, cuántos marca", min: 0.1, max: 1, paso: 0.05, valor: se, formato: (v) => pct(v), alMover: (v) => { se = v; pinta(); } });
  const m3 = mando(g, { rotulo: "De los demás, cuántos marca", min: 0, max: 0.3, paso: 0.01, valor: fa, formato: (v) => pct(v), alMover: (v) => { fa = v; pinta(); } });
  casos([m1, m2, m3], [["Caso del ejemplo", [0.03, 0.9, 0.05]], ["Regla más estricta", [0.03, 0.7, 0.01]], ["Muchos inventan", [0.2, 0.9, 0.05]]]);
  const pinta = () => {
    const mal = Math.round(100 * pi), mm = Math.round(mal * se), mb = Math.round((100 - mal) * fa), a = pi * se, b = (1 - pi) * fa, v = a + b ? a / (a + b) : 0, W = s.ancho(), u = Math.min(W / 20, 32), W0 = (W - 20 * u) / 2, y = 5 * u + 46;
    // Primero los que inventan y luego los demás, marcados al inicio de cada grupo.
    const d = [...Array(100).keys()].map((i) => { const x = W0 + ((i % 20) + 0.5) * u, z = (Math.floor(i / 20) + 0.5) * u, malo = i < mal, m = malo ? i < mm : i - mal < mb; return circ(x, z, u * 0.3, malo ? C.muestra : C.poblacion, `stroke="${C.tinta}" stroke-width="1.6"`) + (m ? circ(x, z, u * 0.43, "none", `stroke="${C.estimacion}" stroke-width="3.6"`) : ""); }).join("") + txt(0, y - 10, "De los marcados", { w: 600 }) + rec(0, y, W, 28, C.poblacion, filete) + rec(0, y, W * v, 28, C.muestra) + (v > 0.16 ? txt(8, y + 20, `inventan ${pct(v)}`, { color: "#fff", w: 600 }) : "") + (v < 0.7 ? txt(W - 8, y + 20, "trabajan bien", { a: "end", w: 600 }) : "");
    pon(s, W, y + 32, d, { arriba: [{ q: [W0 + (Math.max(1, mal) / 2) * Math.min(1, 20 / Math.max(mal, 1)) * u, 0], t: "en negro, los que inventan" }, mb > 0 && mal < 14 && { q: [W0 + Math.min(19.5, mal + mb / 2) * u, 0], t: "con borde azul, marcados por la regla" }] });
    nota.textContent = `De cada 100, la regla marca a ${fijo(100 * a, 1)} que inventan y a ${fijo(100 * b, 1)} que trabajan bien. Entre los marcados inventó el ${pct(v)}. ${v < 0.5 ? "Hay más inocentes que culpables: falta comprobar." : v > 0.8 ? "Aun así, quedan marcados que no hicieron nada." : ""}`;
  };
  c.dibuja(pinta);
};

/** Días y costo según los equipos. */
export const presupuesto: Figura = (c) => {
  let G = 5, h = 4, n = 1200;
  const s = svg(c.raiz, "Días de campo de cada equipo y costo por partes"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Equipos de cuatro", letra: "G", min: 1, max: 15, paso: 1, valor: G, alMover: (v) => { G = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Entrevistas por persona y día", letra: "h", min: 1, max: 8, paso: 1, valor: h, alMover: (v) => { h = v; pinta(); } });
  const m3 = mando(g, { rotulo: "Entrevistas", letra: "n", min: 300, max: 3000, paso: 100, valor: n, alMover: (v) => { n = v; pinta(); } });
  casos([m1, m2, m3], [["Caso del ejemplo", [5, 4, 1200]], ["El doble de equipos", [10, 4, 1200]], ["Zona alejada", [5, 1, 1200]]]);
  const pinta = () => {
    const jus = n / (G * 4 * h), dias = Math.ceil((1.1 * n) / (G * 4 * h) - 1e-9), pago = G * dias * 660, mov = G * dias * 250, cap = G * 1500, lis = (n / 12) * 90, fijos = 20000, tot = pago + mov + cap + lis + fijos, W = s.ancho(), alto = Math.min(16, 170 / G), y = G * alto + 78, P: [string, number, string][] = [["Personal", pago, C.muestra], ["Movilidad", mov, C.claro], ["Capacitación", cap, C.estimacion], ["Listado", lis, C.poblacion], ["Fijo", fijos, C.poblacion]], tope = Math.max(...P.map((q) => q[1])), an = W < 480 ? 106 : 120, esc = Math.max(30, dias);
    const d = Array.from({ length: G }, (_, i) => rec(0, i * alto + 1, (dias / esc) * W, alto - 3, C.muestra)).join("") + [0, 10, 20, 30].filter((v) => v <= esc && (esc <= 40 || v % 10 === 0)).map((v) => lin([(v / esc) * W, 0], [(v / esc) * W, G * alto + 4], SUAVE, 1) + txt((v / esc) * W, G * alto + 22, v, { a: v === 0 ? "start" : v === esc ? "end" : "middle", t: 14 })).join("") + txt(W / 2, G * alto + 42, "días de campo", { a: "middle", t: 14 })
      + P.map(([q, v, k], i) => txt(0, y + i * 28 + 15, q, { w: 600 }) + rec(an, y + i * 28, ((W - an - 76) * v) / tope, 20, k, filete) + txt(an + ((W - an - 76) * v) / tope + 8, y + i * 28 + 15, num(v), { t: 14 })).join("");
    pon(s, W, y + 5 * 28, d, { arriba: [{ q: [(dias / esc) * W * 0.6, 0], t: G === 1 ? "un equipo trabajando" : `${G} equipos a la vez` }] });
    cuenta(c.raiz, `= ${dato(m3, n)} / (${dato(m1, G)} × 4 × ${dato(m2, h)}) = <b>${fijo(jus, 2)}</b>`);
    nota.textContent = `Con 10 % más por imprevistos son ${dias} ${dias === 1 ? "día" : "días"} de campo y ${num(tot)} soles: ${fijo(tot / n, 0)} por entrevista. ${h >= 7 ? "Siete u ocho entrevistas por día es una señal de apuro." : G >= 10 ? "Termina antes y hay más gente que capacitar y revisar." : dias > 60 ? "Es tanto tiempo que las primeras respuestas ya serían viejas." : ""}`;
  };
  c.dibuja(pinta);
};

/** El peso de una persona, paso a paso. */
export const factorExpansion: Figura = (c) => {
  let d = 120, r = 0.7, M = 3, gg = 1.08;
  const s = svg(c.raiz, "Peso de una persona después de cada ajuste"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Peso base de la vivienda", letra: "d", min: 20, max: 300, paso: 10, valor: d, alMover: (v) => { d = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Contestaron en su grupo", min: 0.3, max: 1, paso: 0.05, valor: r, formato: (v) => pct(v), alMover: (v) => { r = v; pinta(); } });
  const m3 = mando(g, { rotulo: "Adultos en el hogar", letra: "M", min: 1, max: 6, paso: 1, valor: M, alMover: (v) => { M = v; pinta(); } });
  const m4 = mando(g, { rotulo: "Ajuste al censo", letra: "g", min: 0.7, max: 1.8, paso: 0.01, valor: gg, formato: (v) => fijo(v, 2), alMover: (v) => { gg = v; pinta(); } });
  casos([m1, m2, m3, m4], [["Caso del ejemplo", [120, 0.7, 3, 1.08]], ["Vive solo y contesta la mayoría", [120, 0.9, 1, 1]], ["Ajuste enorme", [120, 0.7, 3, 1.7]]]);
  const pinta = () => {
    const v = [d, d / r, (d / r) * M, (d / r) * M * gg], N = ["Sorteo", "Respuesta", "Hogar", "Censo"], f = [1, 1 / r, M, gg], W = s.ancho(), w = W / 4, tope = Math.max(...v), alto = 190, H = alto + 58, Y = (x: number) => alto - (x / tope) * (alto - 24), mayor = [1, 2, 3].reduce((a, b) => (Math.abs(Math.log(f[b])) > Math.abs(Math.log(f[a])) ? b : a));
    const dib = v.map((x, k) => { const an = k ? v[k - 1] : 0; return rec(k * w + 8, Y(x), w - 16, alto - Y(x), k === 3 ? C.estimacion : C.muestra) + (k && x > an ? rec(k * w + 8, Y(x), w - 16, Y(an) - Y(x), C.claro, filete) : k && x < an ? rec(k * w + 8, Y(an), w - 16, Y(x) - Y(an), "none", `${filete} ${CORTADA}`) : "") + txt((k + 0.5) * w, Y(Math.max(x, an)) - 7, fijo(x, 0), { a: "middle", w: 600 }) + txt((k + 0.5) * w, alto + 22, N[k], { a: "middle", w: 600 }) + txt((k + 0.5) * w, alto + 44, k ? `× ${fijo(f[k], 2)}` : "base", { a: "middle", t: 14 }); }).join("") + lin([0, alto], [W, alto], C.tinta, 2);
    pon(s, W, H, dib, { arriba: [f[mayor] !== 1 && { q: [(mayor + 0.5) * w, Y(Math.max(v[mayor], v[mayor - 1])) - 22], t: "el ajuste que más cambia el peso" }] });
    cuenta(c.raiz, `= ${dato(m1, d)} × 1/${dato(m2, fijo(r, 2))} × ${dato(m3, M)} × ${dato(m4, fijo(gg, 2))} = <b>${fijo(v[3], 0)}</b>`);
    nota.textContent = `Esta persona representa a ${fijo(v[3], 0)}. Empezó en ${d}. ${gg > 1.5 || gg < 0.75 ? "El ajuste al censo es muy grande: antes de aceptarlo, revisa la lista y los pasos anteriores." : "El ajuste al censo es chico, y es buena señal."}`;
  };
  c.dibuja(pinta);
};

/** Una columna con huecos y tres maneras de llenarla. */
export const imputarDonante: Figura = (c) => {
  let que = "zona", falta = 0.5, sem = 2;
  const s = svg(c.raiz, "Ingresos por zona, con los datos que faltan completados de tres maneras"), nota = dice(c.raiz);
  elige(c.raiz, [["zona", "Donante de su zona"], ["todos", "Donante de cualquier zona"], ["medio", "Promedio de su zona"]], que, (v) => { que = v; pinta(); });
  mando(el("div", "mandos", "", c.raiz), { rotulo: "En blanco en el campo", min: 0, max: 0.8, paso: 0.1, valor: falta, formato: (v) => pct(v), alMover: (v) => { falta = v; pinta(); } });
  boton(fila(c.raiz), "Otros donantes", () => { sem++; pinta(); }, true);
  const r0 = azar(77), nor = () => Math.sqrt(-2 * Math.log(1 - r0())) * Math.cos(2 * Math.PI * r0()), CIU = Array.from({ length: 36 }, () => Math.max(300, 1500 + 330 * nor())), CAM = Array.from({ length: 24 }, () => Math.max(200, 850 + 260 * nor()));
  const prom = (a: number[]) => a.reduce((x, y) => x + y, 0) / a.length, desv = (a: number[]) => { const m = prom(a); return Math.sqrt(a.reduce((x, y) => x + (y - m) ** 2, 0) / (a.length - 1)); };
  const pinta = () => {
    const r = azar(sem * 53), G = [CIU, CAM].map((a, k) => ({ ok: a.map((_, i) => (i * 7) % a.length >= a.length * (k ? falta : 0.1)), a })), resp = G.map(({ a, ok }) => a.filter((_, i) => ok[i])), todos = resp.flat(), saca = (a: number[]) => a[Math.floor(r() * a.length)];
    const F = G.map(({ a, ok }, k) => a.map((v, i) => (ok[i] ? v : que === "medio" ? prom(resp[k]) : saca(que === "zona" ? resp[k] : todos)))), W = s.ancho(), X = (v: number) => (Math.min(2600, v) / 2600) * (W - 12) + 6;
    const fil = (k: number, y: number) => { const dibujados: P2[] = []; return txt(0, y - 66, k ? "Campo" : "Ciudad", { w: 600 }) + lin([0, y + 8], [W, y + 8], C.tinta, 1.5) + F[k].map((v, i) => { const x = X(v); let z = y; while (dibujados.some((q) => Math.abs(q[0] - x) < 11 && Math.abs(q[1] - z) < 11) && z > y - 200) z -= 11; dibujados.push([x, z]); return z < y - 52 ? "" : circ(x, z, 5.5, G[k].ok[i] ? C.muestra : C.estimacion, `stroke="#fff" stroke-width="1"`); }).join(""); };
    const re = prom([...CIU, ...CAM]), im = prom(F.flat()), sin = prom(todos), y = 246;
    pon(s, W, y + 56, fil(0, 76) + fil(1, 176) + [0, 1000, 2000].map((v) => txt(X(v), 204, num(v), { a: v ? "middle" : "start", t: 14 })).join("") + lin([0, y + 20], [W, y + 20], C.tinta, 1.5) + txt(0, y - 12, "Promedio de todos", { w: 600 }) + lin([X(sin), y + 4], [X(sin), y + 32], C.tinta, 3, 'stroke-dasharray="4 3"') + circ(X(im), y + 20, 8, C.estimacion, 'stroke="#fff" stroke-width="2"') + real([X(re), y + 4], [X(re), y + 36], 3), { arriba: [{ q: [X(F[0][3]), 60], t: "en azul, los completados" }], abajo: [{ q: [X(sin), y + 34], t: "solo quienes contestaron", x: X(sin) + 110 }, { q: [X(re), y + 38], t: "real", x: X(re) - 40 }] });
    nota.textContent = `Sin completar, el promedio sale ${fijo(sin, 0)}; completado, ${fijo(im, 0)}, y con todos los datos es ${fijo(re, 0)}. ${que === "zona" ? "El campo recupera su lugar y conserva su forma." : que === "todos" ? "Los donantes de la ciudad inflan el campo: completar así no corrige nada." : `La desviación del campo queda en ${fijo(desv(F[1]), 0)}, y la de sus datos completos es ${fijo(desv(CAM), 0)}.`}`;
  };
  c.dibuja(pinta);
};

/** Cuatro rondas de un grupo pequeño, solas o juntas. */
export const juntarRondas: Figura = (c) => {
  let k = 3, n = 80, cam = 0;
  const s = svg(c.raiz, "Resultado de cada ronda y de las rondas juntas, con su intervalo"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Rondas que se juntan", letra: "k", min: 1, max: 6, paso: 1, valor: k, alMover: (v) => { k = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Casos del grupo por ronda", min: 20, max: 300, paso: 10, valor: n, alMover: (v) => { n = v; pinta(); } });
  const m3 = mando(g, { rotulo: "Puntos que cambia por ronda", min: -8, max: 8, paso: 1, valor: cam, alMover: (v) => { cam = v; pinta(); } });
  casos([m1, m2, m3], [["Sin tendencia", [3, 80, 0]], ["Sube cada ronda", [4, 80, 8]], ["Una sola ronda", [1, 80, 0]]]);
  const pinta = () => {
    const r = azar(61), W = s.ancho(), an = 74, base = 0.45 - ((k - 1) * cam) / 200, R = Array.from({ length: k }, (_, i) => { const q = Math.max(0.03, Math.min(0.97, base + (cam * i) / 100)); return { q, p: Math.max(0.02, Math.min(0.98, q + (r() - 0.5) * 1.6 * Math.sqrt((q * (1 - q)) / n))) }; }), tot = R.reduce((a, b) => a + b.p, 0) / k, X = (v: number) => an + v * (W - an - 8), H = k * 32 + 86;
    const una = (y: number, p: number, m: number, t: string, gr: boolean) => txt(0, y + 5, t, { w: 600 }) + rec(X(Math.max(0, p - m)), y - (gr ? 11 : 6), X(Math.min(1, p + m)) - X(Math.max(0, p - m)), gr ? 22 : 12, gr ? C.estimacion : C.claro, filete) + circ(X(p), y, gr ? 7 : 5, C.muestra, 'stroke="#fff" stroke-width="2"');
    const d = R.map((q, i) => una(16 + i * 32, q.p, 1.96 * Math.sqrt((q.p * (1 - q.p)) / n), `Ronda ${i + 1}`, false)).join("") + una(k * 32 + 24, tot, 1.96 * Math.sqrt((tot * (1 - tot)) / (n * k)), "Juntas", true) + lin([an, k * 32 + 46], [W - 8, k * 32 + 46], C.tinta, 1.5) + [0, 0.25, 0.5, 0.75, 1].map((v) => txt(X(v), k * 32 + 70, pct(v), { a: v === 1 ? "end" : "middle", t: 14 })).join("") + real([X(R[k - 1].q), 2 + (k - 1) * 32], [X(R[k - 1].q), k * 32 + 44], 3);
    pon(s, W, H, d, { arriba: k > 1 ? [{ q: [X(R[0].p), 8], t: "cada ronda sola" }] : undefined, abajo: [{ q: [X(R[k - 1].q), k * 32 + 48], t: "el valor de la última ronda" }] });
    nota.textContent = `Con ${k} ${k === 1 ? "ronda" : "rondas"} hay ${n * k} casos y el margen es ±${fijo(196 * Math.sqrt((tot * (1 - tot)) / (n * k)), 1)}. ${k === 1 ? "Junta más rondas y mira cuánto se angosta." : Math.abs(cam) >= 4 ? "Pero el grupo cambió: el resultado conjunto no describe a la última ronda." : "Cada peso se divide entre " + k + "."}`;
  };
  c.dibuja(pinta);
};

/** Sesenta personas y cuántas quedan solas en su combinación. */
export const anonimizar: Figura = (c) => {
  let ed = 1, lu = 1, k = 3;
  const r0 = azar(91), GENTE = Array.from({ length: 80 }, () => ({ e: 20 + Math.floor(r0() * 50), s: r0() < 0.5 ? "m" : "h", d: Math.floor(r0() * 6) })), EDAD = ["Edad exacta", "Grupos de 10 años", "Menos de 45, o 45 y más"], LUGAR = ["Distrito", "Provincia", "Sin lugar"];
  const s = svg(c.raiz, "Ochenta personas y cuántas comparten su combinación de datos"), nota = dice(c.raiz);
  elige(c.raiz, EDAD.map((t, i) => [i, t] as const), ed, (v) => { ed = v; pinta(); }, "Edad");
  elige(c.raiz, LUGAR.map((t, i) => [i, t] as const), lu, (v) => { lu = v; pinta(); }, "Lugar");
  mando(el("div", "mandos", "", c.raiz), { rotulo: "Mínimo de personas iguales", letra: "k", min: 2, max: 10, paso: 1, valor: k, alMover: (v) => { k = v; pinta(); } });
  const pinta = () => {
    const M = new Map<string, number>(); GENTE.forEach((p) => { const q = [p.s, ed === 0 ? p.e : ed === 1 ? Math.floor(p.e / 10) : p.e < 45 ? 0 : 1, lu === 0 ? p.d : lu === 1 ? Math.floor(p.d / 3) : ""].join("|"); M.set(q, (M.get(q) ?? 0) + 1); });
    const G = [...M.values()].sort((a, b) => a - b), solas = G.filter((v) => v < k).reduce((a, b) => a + b, 0), W = s.ancho(), cols = W < 480 ? 16 : 20, u = W / cols; let i = 0;
    // Cada grupo de personas iguales va seguido; los expuestos, primero.
    const cajas = G.map((v) => { const cel = Array.from({ length: v }, () => { const p: P2 = [(i % cols) * u, Math.floor(i / cols) * u]; i++; return p; }); return cel.map(([x, y], j) => circ(x + u / 2, y + u / 2, u * 0.3, v < k ? C.real : C.poblacion, `stroke="${C.tinta}" stroke-width="1.6"`) + (j < v - 1 && cel[j + 1][1] === y ? lin([x + u * 0.8, y + u / 2], [x + u * 1.2, y + u / 2], C.tinta, 3) : "")).join(""); }).join(""), H = Math.ceil(80 / cols) * u;
    const fin = Math.min(solas, cols) / 2;
    pon(s, W, H, cajas, { arriba: [solas > 0 && { q: [fin * u, 0], t: "en rojo, personas expuestas" }], abajo: [{ q: [W - u, H - u * 0.2], t: "unidas, las que comparten todos sus datos" }] });
    nota.textContent = `Con sexo, ${EDAD[ed].toLowerCase()} y ${LUGAR[lu].toLowerCase()} hay ${G.length} combinaciones. ${solas ? `${solas} de 80 personas están en grupos de menos de ${k}.` : `Nadie está en un grupo de menos de ${k}.`} ${solas > 60 ? "Casi todas podrían ser reconocidas por alguien que sepa esos datos." : solas ? "Se junta otra categoría o se borra un dato a esas personas." : "Se cumplió, a cambio de saber menos de cada una."}`;
  };
  c.dibuja(pinta);
};

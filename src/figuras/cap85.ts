import { fijo, num } from "../comun/numeros";
import { C, casos, circ, cuenta, dato, dice, el, filete, lin, mando, rec, svg, txt, type Figura } from "./kit";
import { conNotas } from "./notas";

const TINTA = `stroke="${C.tinta}" stroke-width="1.5"`;
const pct = (v: number, d = 0) => `${fijo(100 * v, d)} %`;
type Lienzo = ReturnType<typeof svg>;
const pon = (s: Lienzo, W: number, H: number, d: string, o: Parameters<typeof conNotas>[3] = {}) => { const N = conNotas(W, H, d, o); s.pon(N.W, N.H, N.s); };
const rotulo = (W: number, y: number, t: string, z: string) => txt(0, y - 8, t, { w: 600 }) + txt(W, y - 8, z, { a: "end", w: 600 });
/** Barra de 0 a `max` con su rótulo y su cifra arriba. */
const barra = (W: number, y: number, v: number, max: number, t: string, z: string, color: string) => rotulo(W, y, t, z) + rec(0, y, W, 22, C.poblacion, filete) + rec(0, y, W * Math.min(1, Math.max(0, v / max)), 22, color);
const leyenda = (X: number, y: number, z: string, t: string) => rec(X, y - 11, 14, 14, z, TINTA) + txt(X + 20, y, t, { t: 14 });

/** Tres cosas nombradas: cuánta gente, qué tan pronto y su índice. */
export const listadoLibre: Figura = (c) => {
  let f = 0.45, w = 0.9;
  const s = svg(c.raiz, "Frecuencia e índice de tres problemas del barrio"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "La nombró", letra: "f", min: 0.05, max: 1, paso: 0.05, valor: f, formato: (v) => pct(v), alMover: (v) => { f = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Peso promedio de su lugar", min: 0.1, max: 1, paso: 0.05, valor: w, formato: (v) => fijo(v, 2), alMover: (v) => { w = v; pinta(); } });
  casos([m1, m2], [["Seguridad: pocos, primero", [0.45, 0.9]], ["Muchos, al final", [0.9, 0.2]], ["Todos, primero", [1, 1]]]);
  const pinta = () => {
    const W = s.ancho(), X = (v: number) => v * W;
    const fila = (y: number, t: string, a: number, p: number, color: string) => rotulo(W, y, t, fijo(a * p, 2)) + rec(0, y, W, 30, C.poblacion, filete) + rec(0, y, X(a), 30, C.claro) + rec(0, y, X(a * p), 30, color);
    pon(s, W, 262, fila(24, "Agua", 0.8, 0.6, C.muestra) + fila(90, "Seguridad", f, w, C.estimacion) + fila(156, "Pistas", 0.6, 0.35, C.muestra) + leyenda(0, 212, C.claro, "parte que lo nombró") + rec(0, 225, 14, 14, C.estimacion, TINTA) + txt(20, 236, "índice, que nunca pasa de esa parte", { t: 14 }));
    cuenta(c.raiz, `= ${dato(m1, fijo(f, 2))} × ${dato(m2, fijo(w, 2))} = <b>${fijo(f * w, 3)}</b>`);
    const orden = [["agua", 0.48, 0.8], ["seguridad", f * w, f], ["pistas", 0.21, 0.6]] as [string, number, number][], por = (i: 1 | 2) => [...orden].sort((a, d) => d[i] - a[i]).map((x) => x[0]);
    const a = por(2), d = por(1);
    nota.textContent = a.join() === d.join() ? `Por frecuencia y por índice el orden es el mismo: ${d.join(", ")}.` : `Por frecuencia: ${a.join(", ")}. Por índice: ${d.join(", ")}.`;
  };
  c.dibuja(pinta);
};

/** Tarjetas unidas por lo que juntó la gente. */
export const tarjetasGrupos: Figura = (c) => {
  let corte = 0.6, j = 17;
  const s = svg(c.raiz, "Seis tarjetas unidas según cuánta gente las puso juntas"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Juntaron agua y diarrea, de 20", min: 0, max: 20, paso: 1, valor: j, alMover: (v) => { j = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Unir desde un parecido de", min: 0.1, max: 0.9, paso: 0.05, valor: corte, formato: (v) => fijo(v, 2), alMover: (v) => { corte = v; pinta(); } });
  casos([m1, m2], [["Los vecinos", [17, 0.6]], ["El equipo técnico", [3, 0.4]], ["Sin exigir mucho", [17, 0.3]]]);
  const T = [["Agua", 0.24, 0.16], ["Diarrea", 0.72, 0.1], ["Tubería rota", 0.2, 0.5], ["Basura", 0.72, 0.42], ["Robos", 0.26, 0.86], ["Calles oscuras", 0.72, 0.8]] as [string, number, number][];
  const pinta = () => {
    const W = s.ancho(), H = 250, P = [[0, 1, j], [0, 2, 9], [1, 3, 13], [0, 3, 7], [2, 3, 6], [4, 5, 16], [2, 5, 5], [4, 3, 2], [2, 4, 1]] as [number, number, number][];
    const x = (i: number) => T[i][1] * W, y = (i: number) => 24 + T[i][2] * (H - 40), si = P.filter((p) => p[2] / 20 >= corte), w = Math.min(124, W * 0.38);
    const pad = T.map((_, i) => i), raiz = (i: number): number => (pad[i] === i ? i : raiz(pad[i])); si.forEach(([a, d]) => { pad[raiz(a)] = raiz(d); });
    pon(s, W, H + 36, si.map(([a, d, v]) => lin([x(a), y(a)], [x(d), y(d)], C.estimacion, 1 + v / 2.5)).join("") + T.map(([t], i) => rec(x(i) - w / 2, y(i) - 17, w, 34, C.poblacion, TINTA) + txt(x(i), y(i) + 5, t, { a: "middle", t: 14, w: 600 })).join("") + txt(0, H + 28, "Línea más gruesa: más gente las juntó.", { t: 14 }));
    cuenta(c.raiz, `= ${dato(m1, j)} / 20 = <b>${fijo(j / 20, 2)}</b>`);
    const k = new Set(T.map((_, i) => raiz(i))).size;
    nota.textContent = `Con un parecido de ${fijo(corte, 2)} o más quedan ${k} ${k === 1 ? "grupo" : "grupos"}. Agua y diarrea ${raiz(0) === raiz(1) ? "van juntas" : "quedan separadas"}.`;
  };
  c.dibuja(pinta);
};

/** Fechas seguras y dudosas, y cuántas están bien. */
export const calendarioVida: Figura = (c) => {
  let q = 0.75, a = 0.9, d = 0.4;
  const s = svg(c.raiz, "Doscientas fechas: seguras y dudosas, bien y mal"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Dichas con seguridad", letra: "s", min: 0, max: 1, paso: 0.05, valor: q, formato: (v) => pct(v), alMover: (v) => { q = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Bien, entre las seguras", min: 0.5, max: 1, paso: 0.05, valor: a, formato: (v) => pct(v), alMover: (v) => { a = v; pinta(); } });
  const m3 = mando(g, { rotulo: "Bien, entre las dudosas", min: 0, max: 1, paso: 0.05, valor: d, formato: (v) => pct(v), alMover: (v) => { d = v; pinta(); } });
  casos([m1, m2, m3], [["El ejemplo", [0.75, 0.9, 0.4]], ["Muchas dudas", [0.3, 0.9, 0.4]], ["Menos aciertos", [0.75, 0.6, 0.3]]]);
  const pinta = () => {
    const W = s.ancho(), H = 150, x1 = q * W, t = q * a + (1 - q) * d;
    pon(s, W, 276, txt(0, 16, `Seguras ${pct(q)}`, { w: 600 }) + txt(W, 16, `Dudosas ${pct(1 - q)}`, { a: "end", w: 600 }) + rec(0, 24, W, H, C.poblacion, filete) + rec(0, 24 + H * (1 - a), x1, H * a, C.muestra) + rec(x1, 24 + H * (1 - d), W - x1, H * d, C.claro) + lin([x1, 24], [x1, 24 + H], C.tinta, 2) + barra(W, 216, t, 1, "Bien en total", pct(t, 1), C.estimacion) + txt(0, 264, "El área pintada son las fechas correctas.", { t: 14 }));
    cuenta(c.raiz, `= ${dato(m1, fijo(q, 2))} × ${dato(m2, fijo(a, 2))} + (1 − ${fijo(q, 2)}) × ${dato(m3, fijo(d, 2))} = <b>${fijo(t, 3)}</b>`);
    nota.textContent = q === 1 ? "Todas se dijeron con seguridad. Aun así, algunas están mal." : `Si solo se usan las seguras, están bien el ${pct(a)}, y se pierde el ${pct(1 - q)} de las fechas.`;
  };
  c.dibuja(pinta);
};

/** El error de un promedio de informantes: lo que baja y lo que se queda. */
export const informantesClave: Figura = (c) => {
  let b = 10, d = 12, k = 4;
  const s = svg(c.raiz, "Error de un promedio de informantes según cuántos son"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Exageran todos, en puntos", letra: "b", min: 0, max: 20, paso: 1, valor: b, alMover: (v) => { b = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Difieren entre ellos", letra: "d", min: 2, max: 24, paso: 1, valor: d, alMover: (v) => { d = v; pinta(); } });
  const m3 = mando(g, { rotulo: "Informantes", letra: "k", min: 1, max: 40, paso: 1, valor: k, alMover: (v) => { k = v; pinta(); } });
  casos([m1, m2, m3], [["Cuatro parecidos", [10, 12, 4]], ["Treinta y seis parecidos", [10, 12, 36]], ["Distintos entre sí", [2, 20, 12]]]);
  const E = (x: number) => Math.sqrt(b * b + (d * d) / x);
  const pinta = () => {
    const W = s.ancho(), H = 180, y0 = 26, max = 32, x0 = 26, X = (v: number) => x0 + ((v - 1) / 39) * (W - x0 - 8), Y = (v: number) => y0 + H * (1 - v / max), e = E(k);
    const cur = Array.from({ length: 40 }, (_, i) => `${i ? "L" : "M"}${X(i + 1).toFixed(1)} ${Y(E(i + 1)).toFixed(1)}`).join("");
    pon(s, W, y0 + H + 66, txt(0, 14, "Error, en puntos", { w: 600 }) + rec(x0, y0, W - x0, H, C.poblacion, filete) + [10, 20, 30].map((v) => txt(x0 - 6, Y(v) + 5, v, { a: "end", t: 13 }) + lin([x0, Y(v)], [W, Y(v)], C.claro, 1)).join("") + rec(x0, Y(b), W - x0, y0 + H - Y(b), C.claro) + `<path d="${cur}" fill="none" stroke="${C.tinta}" stroke-width="4"/>` + circ(X(k), Y(e), 7, C.estimacion) + txt(x0, y0 + H + 18, "1", { t: 13 }) + txt(W - 4, y0 + H + 18, "40 informantes", { a: "end", t: 13 }) + leyenda(0, y0 + H + 46, C.claro, `lo que exageran todos, ${b} puntos`));
    cuenta(c.raiz, `= √( ${dato(m1, b)}<sup>2</sup> + ${dato(m2, d)}<sup>2</sup> / ${dato(m3, k)} ) = <b>${fijo(e, 1)}</b>`);
    nota.textContent = b === 0 ? "Sin un sesgo compartido, cada informante más ayuda." : `Con ${k} el error es ${fijo(e, 1)}. Con infinitos no bajaría de ${b}.`;
  };
  c.dibuja(pinta);
};

/** Una sesión repartida entre quien modera y cada participante. */
export const gruposEnLinea: Figura = (c) => {
  let T = 75, k = 5, tot = 40; const m = 20;
  const s = svg(c.raiz, "Minutos de una sesión para cada participante"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Duración de la sesión", letra: "T", min: 45, max: 150, paso: 5, valor: T, formato: (v) => `${v} min`, alMover: (v) => { T = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Participantes", letra: "k", min: 2, max: 12, paso: 1, valor: k, alMover: (v) => { k = v; pinta(); } });
  const m3 = mando(g, { rotulo: "Personas por escuchar", min: 10, max: 80, paso: 5, valor: tot, alMover: (v) => { tot = v; pinta(); } });
  casos([m1, m2, m3], [["En línea", [75, 5, 40]], ["En una sala", [90, 8, 40]], ["Demasiada gente", [75, 12, 40]]]);
  const pinta = () => {
    const W = s.ancho(), u = W / 150, por = (T - m) / k, gr = Math.ceil(tot / k), W1 = W / 20;
    const tr = Array.from({ length: k }, (_, i) => rec((m + i * por) * u, 24, por * u, 44, i % 2 ? C.estimacion : C.muestra, 'stroke="#fff" stroke-width="1"')).join("");
    pon(s, W, 236, rotulo(W, 24, "La sesión", `${T} min`) + rec(0, 24, W, 44, C.poblacion, filete) + rec(0, 24, m * u, 44, C.claro) + tr + leyenda(0, 94, C.claro, "quien modera, 20 min") + leyenda(0, 118, C.muestra, `cada participante, ${fijo(por, 1)} min`) + rotulo(W, 166, `Sesiones para ${tot} personas`, String(gr)) + Array.from({ length: Math.min(40, gr) }, (_, i) => rec((i % 20) * W1 + 1, 166 + Math.floor(i / 20) * 24, W1 - 3, 20, C.muestra)).join("") + txt(0, 230, `Moderación en total: ${fijo((gr * T) / 60, 1)} horas`, { t: 14 }));
    cuenta(c.raiz, `= (${dato(m1, T)} − ${m}) / ${dato(m2, k)} = <b>${fijo(por, 1)}</b>`);
    nota.textContent = por < 6 ? "Cada persona habla poquísimo. Alguna no va a decir nada." : por > 18 ? "Mucho tiempo por persona: se parece más a una entrevista." : `Cada persona tiene unos ${fijo(por, 0)} minutos. Hacen falta ${gr} sesiones.`;
  };
  c.dibuja(pinta);
};

/** Fotos elegidas y sesiones para conversarlas. */
export const fotovoz: Figura = (c) => {
  let k = 12, f = 3, t = 8;
  const s = svg(c.raiz, "Fotos elegidas, repartidas en sesiones de 90 minutos"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Personas", letra: "k", min: 4, max: 20, paso: 1, valor: k, alMover: (v) => { k = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Fotos que elige cada una", letra: "f", min: 1, max: 5, paso: 1, valor: f, alMover: (v) => { f = v; pinta(); } });
  const m3 = mando(g, { rotulo: "Minutos por foto", letra: "t", min: 3, max: 15, paso: 1, valor: t, alMover: (v) => { t = v; pinta(); } });
  casos([m1, m2, m3], [["El ejemplo", [12, 3, 8]], ["Dos fotos", [12, 2, 8]], ["Todas las fotos", [20, 5, 8]]]);
  const pinta = () => {
    const tot = k * f, caben = Math.floor(90 / t), ses = Math.ceil((tot * t) / 90), W = s.ancho(), q = W / 20, a = Math.min(18, q), filas = Math.ceil(tot / 20), y = 26 + filas * (a + 4) + 28;
    const ver = Math.min(8, ses), h = 22;
    pon(s, W, y + ver * h + 26, rotulo(W, 24, "Fotos elegidas", String(tot)) + Array.from({ length: tot }, (_, i) => rec((i % 20) * q + 1, 26 + Math.floor(i / 20) * (a + 4), q - 3, a, C.muestra)).join("") + rotulo(W, y, "Sesiones de 90 minutos", String(ses)) + Array.from({ length: ver }, (_, i) => rec(0, y + i * h, W, h - 4, C.poblacion, filete) + rec(0, y + i * h, W * Math.min(1, Math.max(0, tot * t - 90 * i) / 90), h - 4, C.estimacion)).join("") + txt(0, y + ver * h + 18, ses > ver ? `y ${ses - ver} más` : `En una sesión se conversan ${caben} fotos.`, { t: 14 }));
    cuenta(c.raiz, `= ${dato(m1, k)} × ${dato(m2, f)} × ${dato(m3, t)} / 90 = <b>${fijo((tot * t) / 90, 1)}</b>`);
    nota.textContent = ses > 6 ? `Son ${ses} sesiones. Conviene que cada persona elija menos fotos.` : `Hacen falta ${ses} ${ses === 1 ? "sesión" : "sesiones"} para conversar las ${tot} fotos.`;
  };
  c.dibuja(pinta);
};

/** Dos tipos de documento con muestras iguales y pesos distintos. */
export const revisionDocumentos: Figura = (c) => {
  let No = 1200, a = 15, b = 30;
  const s = svg(c.raiz, "Oficios y actas: cuántos hay, y cuántos hablan del tema"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Oficios que hay", min: 100, max: 1500, paso: 100, valor: No, formato: num, alMover: (v) => { No = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Oficios sobre obras, de 60", min: 0, max: 60, paso: 1, valor: a, alMover: (v) => { a = v; pinta(); } });
  const m3 = mando(g, { rotulo: "Actas sobre obras, de 60", min: 0, max: 60, paso: 1, valor: b, alMover: (v) => { b = v; pinta(); } });
  casos([m1, m2, m3], [["El ejemplo", [1200, 15, 30]], ["Igual en los dos", [1200, 20, 20]], ["Pocos oficios", [300, 15, 30]]]);
  const pinta = () => {
    const Na = 300, W = s.ancho(), X = (v: number) => (v / 1500) * W, A = (No * a) / 60, B = (Na * b) / 60, p = (A + B) / (No + Na), j = (a + b) / 120;
    pon(s, W, 268, rotulo(W, 24, "Oficios", num(No)) + rec(0, 24, X(No), 28, C.poblacion, filete) + rec(0, 24, X(A), 28, C.estimacion) + rotulo(W, 82, "Actas", "300") + rec(0, 82, X(Na), 28, C.poblacion, filete) + rec(0, 82, X(B), 28, C.estimacion) + leyenda(0, 136, C.estimacion, `sobre obras, ${num(Math.round(A + B))} en total`) + barra(W, 182, p, 1, "Parte de todos los documentos", pct(p, 1), C.estimacion) + barra(W, 238, j, 1, "Juntando los 120 leídos", pct(j, 1), C.claro));
    cuenta(c.raiz, `= ${dato(m1, No)} × ${dato(m2, a)} / 60 + 300 × ${dato(m3, b)} / 60 = <b>${fijo(A + B, 0)}</b>`);
    nota.textContent = Math.abs(p - j) < 0.005 ? "Aquí da igual juntar o no: cada tipo pesa lo mismo, o habla lo mismo del tema." : `Cada oficio leído representa a ${fijo(No / 60, 0)} y cada acta, a 5. Juntarlos sin más daría ${pct(j, 1)}.`;
  };
  c.dibuja(pinta);
};

/** De los techos de una imagen a las personas que viven ahí. */
export const mapaComunidad: Figura = (c) => {
  let n = 240, a = 0.75, v = 4.5;
  const s = svg(c.raiz, "Construcciones de una imagen: habitadas y no habitadas"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Construcciones que se ven", letra: "C", min: 40, max: 300, paso: 10, valor: n, alMover: (x) => { n = x; pinta(); } });
  const m2 = mando(g, { rotulo: "Vive alguien en", letra: "a", min: 0.3, max: 1, paso: 0.05, valor: a, formato: (x) => pct(x), alMover: (x) => { a = x; pinta(); } });
  const m3 = mando(g, { rotulo: "Personas por casa", letra: "v", min: 1, max: 20, paso: 0.5, valor: v, formato: (x) => fijo(x, 1), alMover: (x) => { v = x; pinta(); } });
  casos([m1, m2, m3], [["El asentamiento", [240, 0.75, 4.5]], ["Muchos depósitos", [240, 0.45, 4.5]], ["Casas compartidas", [240, 0.6, 19]]]);
  const pinta = () => {
    const W = s.ancho(), q = W / 20, casas = Math.round(n * a), filas = Math.ceil(n / 20), h = 14, y = 26 + filas * h + 22, P = n * a * v, todo = n * v;
    // Las que no son viviendas quedan repartidas y no juntas al final.
    const orden = Array.from({ length: n }, (_, i) => i).sort((x, z) => ((x * 7919) % 1009) - ((z * 7919) % 1009)), vive = new Set(orden.slice(0, casas));
    pon(s, W, y + 122, rotulo(W, 24, "En la imagen", num(n)) + Array.from({ length: n }, (_, i) => rec((i % 20) * q + 2, 28 + Math.floor(i / 20) * h, q - 5, h - 4, vive.has(i) ? C.muestra : C.poblacion, filete)).join("") + leyenda(0, y, C.muestra, `vive alguien, ${casas}`) + leyenda(W / 2, y, C.poblacion, `no, ${n - casas}`) + barra(W, y + 40, P, todo, "Personas", num(Math.round(P)), C.estimacion) + barra(W, y + 94, todo, todo, "Si todo techo fuera casa", num(Math.round(todo)), C.claro));
    cuenta(c.raiz, `= ${dato(m1, n)} × ${dato(m2, fijo(a, 2))} × ${dato(m3, fijo(v, 1))} = <b>${fijo(P, 0)}</b>`);
    nota.textContent = a === 1 ? "En todas vive alguien. La imagen sola bastaba, y no se sabía." : `Sin preguntar se contarían ${num(Math.round(todo - P))} personas de más.`;
  };
  c.dibuja(pinta);
};

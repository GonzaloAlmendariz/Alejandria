import { fijo } from "../comun/numeros";
import { C, casos, cuenta, dice, el, filete, lin, mando, rec, svg, txt, type Figura } from "./kit";
import { conNotas } from "./notas";

const TINTA = `stroke="${C.tinta}" stroke-width="1.5"`;
type Lienzo = ReturnType<typeof svg>;
const pon = (s: Lienzo, W: number, H: number, d: string, o: Parameters<typeof conNotas>[3] = {}) => { const N = conNotas(W, H, d, o); s.pon(N.W, N.H, N.s); };
const rotulo = (W: number, y: number, t: string, z: string) => txt(0, y - 8, t, { w: 600 }) + txt(W, y - 8, z, { a: "end", w: 600 });
/** Barra de 0 a `max` con su rótulo y su cifra arriba. */
const barra = (W: number, y: number, v: number, max: number, t: string, z: string, color: string) => rotulo(W, y, t, z) + rec(0, y, W, 22, C.poblacion, filete) + rec(0, y, W * Math.min(1, Math.max(0, v / max)), 22, color);
const leyenda = (X: number, y: number, z: string, t: string) => rec(X, y - 11, 14, 14, z, TINTA) + txt(X + 20, y, t, { t: 14 });
const miles = (v: number) => String(Math.round(v)).replace(/(\d)(?=(\d{3})+$)/g, (z) => (v < 9999.5 ? z : `${z} `));

/** Dos preguntas sin relación y un grupo que dice sí a las dos. */
export const relacionInventada: Figura = (c) => {
  let f = 10, p = 10, q = 90;
  const s = svg(c.raiz, "Parte que dice sí a la segunda pregunta, según lo que contestó en la primera"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz), t = (z: number) => `${z} %`;
  const m1 = mando(g, { rotulo: "Respuestas falsas", min: 0, max: 40, paso: 1, valor: f, formato: t, alMover: (z) => { f = z; pinta(); } });
  const m2 = mando(g, { rotulo: "\"Sí\" de quien contesta en serio", min: 1, max: 90, paso: 1, valor: p, formato: t, alMover: (z) => { p = z; pinta(); } });
  const m3 = mando(g, { rotulo: "\"Sí\" de las falsas", min: 1, max: 99, paso: 1, valor: q, formato: t, alMover: (z) => { q = z; pinta(); } });
  casos([m1, m2, m3], [["El ejemplo", [10, 10, 90]], ["Algo común", [10, 50, 90]], ["Marcan al azar", [10, 10, 50]]]);
  const pinta = () => {
    const W = s.ancho(), F = f / 100, P = p / 100, Q = q / 100, si = (1 - F) * P + F * Q, dos = (1 - F) * P * P + F * Q * Q, A = dos / si, B = (si - dos) / (1 - si), k = F * (1 - F) * (Q - P) ** 2, n = Math.round(100 * si), malos = Math.round((100 * F * Q));
    const w = W / 25;
    pon(s, W, 304, txt(0, 14, `De 100 respuestas, ${n} dicen sí a la primera`, { w: 600 }) + Array.from({ length: 100 }, (_, i) => rec((i % 25) * w + 1, 24 + Math.floor(i / 25) * 17, w - 2, 14, i < malos ? C.muestra : i < n ? C.estimacion : C.poblacion, filete)).join("") + leyenda(0, 114, C.muestra, "sí, falsas") + leyenda(W / 2, 114, C.estimacion, "sí, en serio") + txt(0, 146, "Dicen sí a la segunda", { w: 600 }) + barra(W, 186, 100 * A, 100, "Si dijo sí a la primera", `${fijo(100 * A, 0)} %`, C.estimacion) + barra(W, 240, 100 * B, 100, "Si dijo no a la primera", `${fijo(100 * B, 0)} %`, C.estimacion) + lin([W * P, 186], [W * P, 208], C.real, 4) + lin([W * P, 240], [W * P, 262], C.real, 4) + leyenda(0, 294, C.real, `en la gente, ${p} % en los dos`));
    cuenta(c.raiz, `= ${fijo(F, 2)} × ${fijo(1 - F, 2)} × (${fijo(Q, 2)} - ${fijo(P, 2)}) × (${fijo(Q, 2)} - ${fijo(P, 2)}) = <b>${fijo(k, 4)}</b>`);
    nota.textContent = f === 0 ? "Sin respuestas falsas, las dos barras son iguales." : Math.abs(A - B) < 0.02 ? "Las falsas contestan casi como los demás y no inventan nada." : `La diferencia de ${fijo(100 * Math.abs(A - B), 0)} puntos viene toda de las respuestas falsas.`;
  };
  c.dibuja(pinta);
};

/** Un filtro que quita falsas y también verdaderas. */
export const filtrosFalsas: Figura = (c) => {
  let f = 5, a = 30, e = 2;
  const s = svg(c.raiz, "Respuestas falsas y verdaderas, antes y después de un filtro"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz), t = (z: number) => `${z} %`;
  const m1 = mando(g, { rotulo: "Falsas al inicio", min: 1, max: 40, paso: 1, valor: f, formato: t, alMover: (z) => { f = z; pinta(); } });
  const m2 = mando(g, { rotulo: "Atrapa de las falsas", min: 0, max: 100, paso: 1, valor: a, formato: t, alMover: (z) => { a = z; pinta(); } });
  const m3 = mando(g, { rotulo: "Marca de las verdaderas", min: 0, max: 20, paso: 1, valor: e, formato: t, alMover: (z) => { e = z; pinta(); } });
  casos([m1, m2, m3], [["El ejemplo", [5, 30, 2]], ["Pregunta trampa sola", [5, 16, 1]], ["Muy estricto", [5, 80, 15]]]);
  const pinta = () => {
    const W = s.ancho(), F = 10 * f, V = 1000 - F, x = (F * a) / 100, y = (V * e) / 100, q = F - x, v = V - y, r = q / (q + v), X = (z: number) => (z / 1000) * W;
    const fila = (yy: number, ti: string, z: string, m: number, b: number) => rotulo(W, yy, ti, z) + rec(0, yy, W, 24, C.poblacion, filete) + rec(0, yy, X(m), 24, C.muestra) + rec(X(m), yy, X(b), 24, C.estimacion);
    pon(s, W, 214, fila(26, "Llegaron", "1000", F, V) + fila(82, "Marcadas", fijo(x + y, 0), x, y) + fila(138, "Se quedan", fijo(q + v, 0), q, v) + leyenda(0, 196, C.muestra, "falsas") + leyenda(W / 2, 196, C.estimacion, "verdaderas"));
    cuenta(c.raiz, `= ${fijo(q, 1)} / (${fijo(q, 1)} + ${fijo(v, 1)}) = <b>${fijo(r, 3)}</b>`);
    nota.textContent = x + y === 0 ? "No marca a nadie: todo queda igual." : `Había ${f} % de falsas y queda ${fijo(100 * r, 1)} %. De las marcadas, ${fijo((100 * y) / (x + y), 0)} % eran verdaderas.`;
  };
  c.dibuja(pinta);
};

/** Contar respuestas o contar personas. */
export const enlaceUnico: Figura = (c) => {
  let n = 100, k = 3, h = 80;
  const s = svg(c.raiz, "Parte a favor según se cuenten respuestas o personas"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Personas que repiten, de 700", min: 0, max: 300, paso: 10, valor: n, alMover: (z) => { n = z; pinta(); } });
  const m2 = mando(g, { rotulo: "Veces que contesta cada una", min: 1, max: 10, paso: 1, valor: k, alMover: (z) => { k = z; pinta(); } });
  const m3 = mando(g, { rotulo: "A favor entre las que repiten", min: 0, max: 100, paso: 5, valor: h, formato: (z) => `${z} %`, alMover: (z) => { h = z; pinta(); } });
  casos([m1, m2, m3], [["El ejemplo", [100, 3, 80]], ["Enlace personal", [100, 1, 80]], ["Pocas y muy insistentes", [30, 10, 100]]]);
  const pinta = () => {
    const W = s.ancho(), u = 700 - n, R = u + n * k, si = 0.4 * u + (h / 100) * n * k, A = (100 * si) / R, B = (0.4 * u + (h / 100) * n) / 7, m = (y: number) => lin([W / 2, y - 3], [W / 2, y + 25], C.tinta, 3);
    pon(s, W, 210, rotulo(W, 26, "Respuestas que llegaron", `${miles(R)}`) + rec(0, 26, W, 24, C.poblacion, filete) + rec(0, 26, (u / 3700) * W, 24, C.muestra) + rec((u / 3700) * W, 26, ((n * k) / 3700) * W, 24, C.claro, TINTA) + leyenda(0, 76, C.muestra, "una vez") + leyenda(W / 2, 76, C.claro, "repetidas") + barra(W, 118, A, 100, "A favor, contando respuestas", `${fijo(A, 1)} %`, C.claro) + m(118) + barra(W, 172, B, 100, "A favor, contando personas", `${fijo(B, 1)} %`, C.estimacion) + m(172));
    cuenta(c.raiz, `= (${fijo(0.4 * u, 0)} + ${fijo((h / 100) * n * k, 0)}) / ${R} = <b>${fijo(A / 100, 3)}</b>`);
    nota.textContent = A > 50 && B < 50 ? "Por respuestas gana y por personas pierde." : Math.abs(A - B) < 0.05 ? "Contar respuestas o personas da lo mismo." : `Las repetidas mueven el resultado ${fijo(Math.abs(A - B), 1)} puntos.`;
  };
  c.dibuja(pinta);
};

/** Dos campanas: lo que varía la gente y lo que varía el modelo. */
export const respuestasSinteticas: Figura = (c) => {
  let S = 25, z0 = 10;
  const s = svg(c.raiz, "Respuestas de la gente y de un modelo, en una escala de 0 a 100"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Desviación de la gente", min: 5, max: 35, paso: 1, valor: S, alMover: (z) => { S = z; pinta(); } });
  const m2 = mando(g, { rotulo: "Desviación del modelo", min: 5, max: 35, paso: 1, valor: z0, alMover: (z) => { z0 = z; pinta(); } });
  casos([m1, m2], [["El ejemplo", [25, 10]], ["Encuesta electoral", [31, 16]], ["Igual que la gente", [25, 25]]]);
  const pinta = () => {
    const W = s.ancho(), y0 = 26, H = 160, b = y0 + H, M = 60, tope = 1 / Math.min(S, z0), X = (v: number) => 4 + (v / 100) * (W - 8), curva = (d: number) => Array.from({ length: 101 }, (_, v) => `${v ? "L" : "M"}${X(v).toFixed(1)} ${(b - ((H - 6) * Math.exp(-((v - M) ** 2) / (2 * d * d))) / d / tope).toFixed(1)}`).join(""), k = (S / z0) ** 2;
    pon(s, W, 318, txt(0, 14, "Cuántos dan cada respuesta", { w: 600 }) + `<path d="${curva(S)} L${X(100)} ${b} L${X(0)} ${b} Z" fill="${C.claro}"/><path d="${curva(z0)}" fill="none" stroke="${C.estimacion}" stroke-width="4"/>` + lin([X(0), b], [X(100), b], C.tinta, 2) + txt(4, b + 18, "0", { t: 13 }) + txt(W, b + 18, "100", { a: "end", t: 13 }) + leyenda(0, b + 44, C.claro, "la gente") + leyenda(W / 2, b + 44, C.estimacion, "el modelo") + txt(0, b + 76, "Si con el modelo bastan 100 entrevistas", { w: 600, t: 14 }) + rec(0, b + 88, W, 22, C.poblacion, filete) + rec(0, b + 88, Math.min(1, k / 49) * W, 22, C.muestra) + txt(0, b + 128, `con la gente hacen falta ${miles(100 * k)}`, { t: 14 }));
    cuenta(c.raiz, `= (${S} × ${S}) / (${z0} × ${z0}) = <b>${fijo(k, 2)}</b>`);
    nota.textContent = S === z0 ? "Si variaran igual, el cálculo serviría." : S > z0 ? "El promedio es el mismo. Faltan las respuestas de los extremos." : "Aquí el modelo varía más que la gente. En los estudios pasó lo contrario.";
  };
  c.dibuja(pinta);
};

/** Dos grupos que cuestan distinto y lo que valen al ajustar. */
export const anunciosRedes: Figura = (c) => {
  let a = 400, b = 100;
  const s = svg(c.raiz, "Respuestas de cada grupo y cuántas valen al ajustar por edad"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Respuestas de jóvenes", min: 20, max: 600, paso: 10, valor: a, alMover: (z) => { a = z; pinta(); } });
  const m2 = mando(g, { rotulo: "Respuestas de mayores", min: 20, max: 600, paso: 10, valor: b, alMover: (z) => { b = z; pinta(); } });
  casos([m1, m2], [["El ejemplo", [400, 100]], ["Mitad y mitad", [250, 250]], ["Solo lo barato", [580, 20]]]);
  const pinta = () => {
    const W = s.ancho(), N = a + b, v = (4 * a * b) / N, G = a + 8 * b;
    pon(s, W, 252, rotulo(W, 26, "Llegaron", `${miles(N)}`) + rec(0, 26, W, 24, C.poblacion, filete) + rec(0, 26, (a / 1200) * W, 24, C.estimacion) + rec((a / 1200) * W, 26, (b / 1200) * W, 24, C.muestra) + leyenda(0, 76, C.estimacion, "jóvenes") + leyenda(W / 2, 76, C.muestra, "mayores") + barra(W, 118, v, 1200, "Valen al ajustar por edad", fijo(v, 0), C.claro) + txt(0, 172, `Gasto: ${miles(G)} soles`, { w: 600 }) + txt(0, 198, `Cada respuesta: ${fijo(G / N, 2)} soles`) + txt(0, 224, `Cada una que vale: ${fijo(G / v, 2)} soles`));
    cuenta(c.raiz, `= 4 × ${a} × ${b} / (${a} + ${b}) = <b>${fijo(v, 0)}</b>`);
    nota.textContent = a === b ? "Con la mitad de cada uno, como en la población, no se pierde nada." : `Un grupo quedó corto y se pierde ${fijo(100 * (1 - v / N), 0)} % de las respuestas al ajustar.`;
  };
  c.dibuja(pinta);
};

/** Costo total con voz grabada y con encuestador, según el tamaño. */
export const vozAutomatica: Figura = (c) => {
  let n = 1000, r = 2.5, h = 28;
  const s = svg(c.raiz, "Costo total de una encuesta con voz grabada y con encuestador"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Entrevistas que hacen falta", min: 100, max: 2000, paso: 100, valor: n, alMover: (z) => { n = z; pinta(); } });
  const m2 = mando(g, { rotulo: "Llamadas que terminan", min: 0.5, max: 10, paso: 0.5, valor: r, formato: (z) => `${fijo(z, 1)} %`, alMover: (z) => { r = z; pinta(); } });
  const m3 = mando(g, { rotulo: "Con encuestador, cada una", min: 5, max: 60, paso: 1, valor: h, formato: (z) => `${z} soles`, alMover: (z) => { h = z; pinta(); } });
  casos([m1, m2, m3], [["El ejemplo", [1000, 2.5, 28]], ["Encuesta chica", [200, 2.5, 28]], ["Casi nadie termina", [1000, 0.5, 28]]]);
  const pinta = () => {
    const W = s.ancho(), m = (100 * n) / r, v = 0.2 * m, T = 4000 + v, E = n * h, tope = Math.max(T, E, 1), X = (z: number) => (z / tope) * W;
    pon(s, W, 200, rotulo(W, 26, "Voz grabada", `${miles(T)} soles`) + rec(0, 26, W, 26, C.poblacion, filete) + rec(0, 26, X(4000), 26, C.muestra) + rec(X(4000), 26, X(v), 26, C.estimacion) + leyenda(0, 78, C.muestra, "preparar") + leyenda(W / 2, 78, C.estimacion, "llamar") + barra(W, 122, E, tope, "Con encuestador", `${miles(E)} soles`, C.claro) + txt(0, 176, `Hay que marcar ${miles(m)} números`, { w: 600 }));
    cuenta(c.raiz, `= (4000 + ${fijo(v, 0)}) / ${n} = <b>${fijo((4000 + Math.round(v)) / n, 2)}</b>`);
    nota.textContent = Math.abs(T - E) < 0.02 * E ? "Cuestan casi lo mismo." : T < E ? `Cada entrevista grabada cuesta ${fijo(T / n, 1)} soles, contra ${h}.` : "La voz grabada sale más cara: se prepara mucho para pocas, o casi nadie termina.";
  };
  c.dibuja(pinta);
};

/** Quiénes llegan a cada página de un cuestionario. */
export const abandonoCuestionario: Figura = (c) => {
  let a = 8, b = 2, d = 20;
  const s = svg(c.raiz, "Personas que llegan a cada página, de 1000 que empezaron"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz), t = (z: number) => `${z} %`;
  const m1 = mando(g, { rotulo: "Se van en la bienvenida", min: 0, max: 50, paso: 1, valor: a, formato: t, alMover: (z) => { a = z; pinta(); } });
  const m2 = mando(g, { rotulo: "Se van en los datos", min: 0, max: 50, paso: 1, valor: b, formato: t, alMover: (z) => { b = z; pinta(); } });
  const m3 = mando(g, { rotulo: "Se van en el cuadro", min: 0, max: 50, paso: 1, valor: d, formato: t, alMover: (z) => { d = z; pinta(); } });
  casos([m1, m2, m3], [["Como el ejemplo", [8, 2, 20]], ["Cuadro partido", [8, 2, 3]], ["Pide el DNI al inicio", [8, 35, 20]]]);
  const pinta = () => {
    const W = s.ancho(), L = [1000]; [a, b, d, 3].forEach((z) => L.push(L[L.length - 1] * (1 - z / 100)));
    const n = ["1. Bienvenida", "2. Datos", "3. Cuadro de 12 filas", "4. Opinión"], X = (z: number) => (z / 1000) * W, peor = [a, b, d, 3].reduce((m, _, i, v) => (v[i] > v[m] ? i : m), 0);
    pon(s, W, 288, n.map((ti, i) => rotulo(W, 26 + i * 54, ti, `llegan ${fijo(L[i], 0)}`) + rec(0, 26 + i * 54, W, 24, C.poblacion, filete) + rec(0, 26 + i * 54, X(L[i]), 24, C.muestra) + rec(0, 26 + i * 54, X(L[i + 1]), 24, C.estimacion)).join("") + leyenda(0, 240, C.estimacion, "siguen") + leyenda(W / 2, 240, C.muestra, "se van ahí") + txt(0, 274, `Terminan ${fijo(L[4], 0)} de 1000`, { w: 600 }));
    cuenta(c.raiz, `= 1000 × ${fijo(1 - a / 100, 2)} × ${fijo(1 - b / 100, 2)} × ${fijo(1 - d / 100, 2)} × 0.97 = <b>${fijo(L[4], 0)}</b>`);
    nota.textContent = `La página que más pierde es la ${peor + 1}: se va el ${[a, b, d, 3][peor]} % de los que llegan.`;
  };
  c.dibuja(pinta);
};

/** Cien personas sorteadas y las que quedan en cada paso. */
export const respuestaAcumulada: Figura = (c) => {
  let a = 30, b = 60, e = 80;
  const s = svg(c.raiz, "De cien personas sorteadas, cuántas entran al panel, siguen y contestan"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz), t = (z: number) => `${z} %`;
  const m1 = mando(g, { rotulo: "Aceptan entrar", min: 5, max: 100, paso: 5, valor: a, formato: t, alMover: (z) => { a = z; pinta(); } });
  const m2 = mando(g, { rotulo: "Siguen en el panel", min: 5, max: 100, paso: 5, valor: b, formato: t, alMover: (z) => { b = z; pinta(); } });
  const m3 = mando(g, { rotulo: "Contestan esta vez", min: 5, max: 100, paso: 5, valor: e, formato: t, alMover: (z) => { e = z; pinta(); } });
  casos([m1, m2, m3], [["El ejemplo", [30, 60, 80]], ["Mejor entrada", [40, 60, 80]], ["Mejor final", [30, 60, 90]]]);
  const pinta = () => {
    const W = s.ancho(), w = W / 20, S = (a * b) / 100, T = (S * e) / 100, [A, B, D] = [a, S, T].map(Math.round);
    pon(s, W, 5 * 24 + 118, txt(0, 14, "100 personas sorteadas", { w: 600 }) + Array.from({ length: 100 }, (_, i) => rec((i % 20) * w + 1, 26 + Math.floor(i / 20) * 24, w - 3, 20, i < D ? C.estimacion : i < B ? C.muestra : i < A ? C.claro : C.poblacion, filete)).join("") + leyenda(0, 172, C.estimacion, `contestan, ${D}`) + leyenda(W / 2, 172, C.muestra, `no esta vez, ${B - D}`) + leyenda(0, 198, C.claro, `se fueron, ${A - B}`) + leyenda(W / 2, 198, C.poblacion, `no entraron, ${100 - A}`));
    cuenta(c.raiz, `= ${fijo(a / 100, 2)} × ${fijo(b / 100, 2)} × ${fijo(e / 100, 2)} = <b>${fijo(T / 100, 3)}</b>`);
    nota.textContent = `El informe dirá ${e} % de respuesta. Desde el sorteo es ${fijo(T, 1)} %.`;
  };
  c.dibuja(pinta);
};

/** De la invitación a la entrevista por videollamada. */
export const entrevistaVideo: Figura = (c) => {
  let a = 40, b = 60, e = 90;
  const s = svg(c.raiz, "Personas que se invitan, agendan, se conectan y terminan, para tener 270 entrevistas"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz), t = (z: number) => `${z} %`;
  const m1 = mando(g, { rotulo: "Aceptan una cita", min: 10, max: 100, paso: 5, valor: a, formato: t, alMover: (z) => { a = z; pinta(); } });
  const m2 = mando(g, { rotulo: "Se conectan", min: 30, max: 100, paso: 5, valor: b, formato: t, alMover: (z) => { b = z; pinta(); } });
  const m3 = mando(g, { rotulo: "Terminan", min: 50, max: 100, paso: 5, valor: e, formato: t, alMover: (z) => { e = z; pinta(); } });
  casos([m1, m2, m3], [["El ejemplo", [40, 60, 90]], ["Aviso el mismo día", [40, 75, 90]], ["Gente ya conocida", [80, 85, 95]]]);
  const pinta = () => {
    const W = s.ancho(), k = 270 / ((a * b * e) / 1e6), L = [k, (k * a) / 100, 270 / (e / 100), 270], n = ["Se invita", "Dan una cita", "Se conectan", "Terminan"];
    pon(s, W, 220, L.map((v, i) => barra(W, 26 + i * 54, v, k, n[i], miles(v), i === 3 ? C.estimacion : C.claro)).join(""));
    cuenta(c.raiz, `= 270 / (${fijo(a / 100, 2)} × ${fijo(b / 100, 2)} × ${fijo(e / 100, 2)}) = <b>${fijo(k, 0)}</b>`);
    nota.textContent = b === 100 ? "Nadie falta a su cita." : `Quedan ${miles(L[1] - L[2])} citas vacías, con un encuestador esperando.`;
  };
  c.dibuja(pinta);
};

/** Cuatro envíos: la respuesta sube y el resultado cambia. */
export const recordatoriosCorreo: Figura = (c) => {
  let k = 3, d = 10;
  const s = svg(c.raiz, "Respuestas de cada envío y resultado acumulado"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Recordatorios", min: 0, max: 3, paso: 1, valor: k, alMover: (z) => { k = z; pinta(); } });
  const m2 = mando(g, { rotulo: "Baja en cada envío", min: 0, max: 25, paso: 1, valor: d, formato: (z) => `${z} puntos`, alMover: (z) => { d = z; pinta(); } });
  casos([m1, m2], [["El ejemplo", [3, 10]], ["Solo el primero", [0, 10]], ["Todos iguales", [3, 0]]]);
  const pinta = () => {
    const W = s.ancho(), R = [190, 120, 70, 30], p = R.map((_, i) => 80 - d * i), h = 120, y0 = 30, b = y0 + h, w = W / 4, N = R.slice(0, k + 1).reduce((x, y) => x + y, 0), M = R.slice(0, k + 1).reduce((x, y, i) => x + y * p[i], 0) / N;
    pon(s, W, 316, txt(0, 14, "Respuestas de cada envío", { w: 600 }) + R.map((r, i) => { const z = (r / 200) * (h - 16); return rec(i * w + 6, b - z, w - 12, z, i <= k ? C.muestra : C.poblacion, filete) + txt(i * w + w / 2, b - z - 5, i <= k ? r : "", { a: "middle", t: 14 }) + txt(i * w + w / 2, b + 18, i ? `rec. ${i}` : "primero", { a: "middle", t: 13 }); }).join("") + lin([0, b], [W, b], C.tinta, 2) + barra(W, b + 60, N / 19, 40, "Contestaron", `${fijo(N / 19, 1)} %`, C.muestra) + barra(W, b + 116, M, 100, "Trabaja en lo suyo", `${fijo(M, 1)} %`, C.estimacion));
    cuenta(c.raiz, `= (${R.slice(0, k + 1).join(" + ")}) / 1900 = <b>${fijo(N / 1900, 3)}</b>`);
    nota.textContent = d === 0 ? "Si todos opinan igual, insistir solo da precisión." : k === 0 ? "Con el primer envío solo se escucha a los más dispuestos." : `Insistir movió el resultado ${fijo(80 - M, 1)} puntos.`;
  };
  c.dibuja(pinta);
};

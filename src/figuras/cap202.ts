import { azar, fijo, num, Phi } from "../comun/numeros";
import { C, casos, circ, dice, elige, el, filete, lin, mando, pol, quebrada, real, rec, svg, txt, type Figura, type P2 } from "./kit";
import { conNotas } from "./notas";

const BORDE = 'stroke="#fff" stroke-width="1.5"', CORTADA = 'stroke-dasharray="6 6"', serie = (n: number) => [...Array(n)].map((_, i) => i), signo = (t: string) => t.replace("-", "−");
const junta = (y: number[], w: number[]) => { const W = w.reduce((a, b) => a + b, 0); return { m: y.reduce((a, v, i) => a + v * w[i], 0) / W, W }; };

/** Un gráfico de bosque que se lee por partes. */
export const graficoBosque: Figura = (c) => {
  let que: "rombo" | "filas" | "pesos" = "rombo";
  const lugar = ["Arequipa", "Cusco", "Ica", "Lima", "Puno"], ee = [0.05, 0.1, 0.2, 0.08, 0.15];
  const s = svg(c.raiz, "Efecto de cinco estudios, con su intervalo, y su promedio"), nota = dice(c.raiz);
  elige(c.raiz, [["rombo", "El rombo"], ["filas", "Las filas"], ["pesos", "Los pesos"]] as const, que, (v) => { que = v; pinta(); }, "Lectura");
  const ica = mando(c.raiz, { rotulo: "Efecto en Ica", min: -0.2, max: 1, paso: 0.05, valor: 0.4, formato: (v) => signo(num(v, 2)), alMover: () => pinta() });
  casos([ica], [["El ejemplo", [0.4]], ["Muy alto", [1]], ["Como los demás", [0.15]]]);
  const pinta = () => {
    const y = [0.1, 0.25, ica.valor(), 0.05, 0.3], w = ee.map((e) => 1 / e ** 2), { m, W: S } = junta(y, w), em = 1 / Math.sqrt(S), Q = y.reduce((a, v, i) => a + w[i] * (v - m) ** 2, 0), W = s.ancho(), H = 258, x0 = 82, X = (v: number) => x0 + ((v + 0.6) / 2) * (W - x0), Y = (i: number) => 26 + i * 36;
    const op = (si: boolean) => `opacity="${si ? 1 : 0.28}"`;
    const N = conNotas(W, H, rec(x0, 6, W - x0, 222, C.poblacion) + lin([X(0), 6], [X(0), 228], C.muestra, 1.5) + lugar.map((l, i) => {
      const l2 = 7 + 22 * Math.sqrt(w[i] / S);
      return txt(0, Y(i) + 5, l, { t: 14 }) + `<g ${op(que !== "rombo")}>` + lin([X(y[i] - 1.96 * ee[i]), Y(i)], [X(y[i] + 1.96 * ee[i]), Y(i)], C.muestra, 2.5) + `</g><g ${op(que !== "filas")}>` + rec(X(y[i]) - l2 / 2, Y(i) - l2 / 2, l2, l2, C.muestra) + "</g>";
    }).join("") + txt(0, 211, "Promedio", { t: 14, w: 600 }) + `<g ${op(que === "rombo")}>` + pol([[X(m - 1.96 * em), 206], [X(m), 194], [X(m + 1.96 * em), 206], [X(m), 218]], C.estimacion) + "</g>" + [-0.5, 0, 0.5, 1].map((v) => txt(X(v), 248, signo(num(v, 1)), { a: "middle", t: 14 })).join(""), {});
    s.pon(W, N.H, N.s);
    const a = m - 1.96 * em, b = m + 1.96 * em;
    nota.textContent = que === "rombo" ? `El promedio es ${num(m, 2)} y va de ${signo(num(a, 2))} a ${num(b, 2)}. ${a > 0 ? "No toca el 0." : "Toca el 0."}` : que === "filas" ? (Q > 9.49 ? "Los estudios difieren más de lo que explica el azar." : "Las líneas se superponen: las diferencias pueden ser azar.") : `Arequipa pesa el 55 % e Ica, el 3 %. Por eso mover Ica cambia poco el promedio: ahora es ${num(m, 2)}.`;
  };
  c.dibuja(pinta);
};

/** Los pesos se emparejan cuando el efecto cambia entre lugares. */
export const pesosAleatorios: Figura = (c) => {
  const s = svg(c.raiz, "Peso de tres estudios y promedio, según la variación entre lugares"), nota = dice(c.raiz), t = mando(c.raiz, { rotulo: "Desviación entre lugares", letra: "τ", min: 0, max: 10, paso: 0.1, valor: 3.2, formato: (v) => num(v, 1), alMover: () => pinta() });
  casos([t], [["Efecto igual en todos", [0]], ["Lo estimado", [3.2]], ["Mucha variación", [10]]]);
  const pinta = () => {
    const T = t.valor() ** 2, y = [2, 6, 10], w = [1, 1, 4].map((v) => 1 / (v + T)), { m, W: S } = junta(y, w), e = 1 / Math.sqrt(S), W = s.ancho(), H = 266, B = W - 2, X = (v: number) => 8 + ((v + 6) / 24) * (W - 16);
    const N = conNotas(W, H, y.map((v, i) => txt(0, 17 + i * 50, `Estudio ${i + 1}, efecto ${v}: ${num((100 * w[i]) / S, 0)} %`, { t: 14, w: 600 }) + rec(1, 24 + i * 50, W - 2, 22, C.poblacion, filete) + rec(1, 24 + i * 50, (B * w[i]) / S, 22, C.muestra)).join("") + y.map((_, i) => lin([1 + B / 3, 22 + i * 50], [1 + B / 3, 48 + i * 50], C.estimacion, 3)).join("") + txt(0, 176, "línea azul: pesos iguales", { t: 14 }) + lin([8, 222], [W - 8, 222], C.muestra, 1.5) + lin([X(m - 1.96 * e), 208], [X(m + 1.96 * e), 208], C.estimacion, 6) + circ(X(m), 208, 9, C.estimacion, BORDE) + [-5, 0, 5, 10, 15].map((v) => lin([X(v), 218], [X(v), 226], C.muestra, 1.5) + txt(X(v), 243, signo(num(v)), { a: "middle", t: 14 })).join("") + txt(0, 263, "punto y barra azules: promedio e intervalo", { t: 14 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = `El promedio es ${num(m, 1)} con error de ${num(e, 1)}. ${T === 0 ? "Los precisos mandan." : T > 50 ? "Los tres pesan casi lo mismo." : "El tercero, el menos preciso, gana peso."}`;
  };
  c.dibuja(pinta);
};

/** Dos efectos contra la misma comparación y su resta. */
export const comparacionIndirecta: Figura = (c) => {
  const s = svg(c.raiz, "Efecto de dos programas contra ninguno y diferencia entre ellos"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz), m = mando(g, { rotulo: "Personas por grupo", letra: "m", min: 100, max: 4000, paso: 100, valor: 500, alMover: () => pinta() }), b = mando(g, { rotulo: "Efecto de las becas", min: 0, max: 40, paso: 1, valor: 20, formato: (v) => `${v} puntos`, alMover: () => pinta() });
  casos([m, b], [["El ejemplo", [500, 20]], ["Cuatro veces más gente", [2000, 20]], ["Becas sin efecto", [500, 0]]]);
  const pinta = () => {
    const n = m.valor(), B = b.valor(), v = 20000 / n, W = s.ancho(), H = 232, X = (x: number) => 8 + ((x + 45) / 120) * (W - 16);
    const fila = (y: number, t: string, d: number, e: number, col: string) => txt(0, y - 14, t, { t: 14, w: 600 }) + lin([X(d - 1.96 * e), y], [X(d + 1.96 * e), y], col, 6) + circ(X(d), y, 9, col, BORDE);
    const N = conNotas(W, H, [[24, 52], [90, 118], [158, 206]].map(([a, z]) => lin([X(0), a], [X(0), z], C.muestra, 1.5, CORTADA)).join("") + fila(36, "", 30, Math.sqrt(v), C.muestra) + fila(102, "", B, Math.sqrt(v), C.muestra) + fila(172, "", 30 - B, Math.sqrt(2 * v), C.estimacion) + txt(0, 16, "Tutorías contra ningún programa", { t: 14, w: 600 }) + txt(0, 82, "Becas contra ningún programa", { t: 14, w: 600 }) + txt(0, 150, "Tutorías contra becas, por resta", { t: 14, w: 600 }) + [-40, -20, 0, 20, 40, 60].map((x) => txt(X(x), 224, signo(num(x)), { a: "middle", t: 14 })).join(""), {});
    s.pon(W, N.H, N.s);
    const d = 30 - B, e = Math.sqrt(2 * v), claro = Math.abs(d) > 1.96 * e;
    nota.textContent = `La diferencia es ${signo(num(d))} ${Math.abs(d) === 1 ? "punto" : "puntos"}, con error de ${num(e, 1)}. ${claro ? `${d > 0 ? "Las tutorías" : "Las becas"} ganan.` : "No se sabe cuál es mejor."} Un estudio directo daría lo mismo con ${num(n)} personas, no ${num(4 * n)}.`;
  };
  c.dibuja(pinta);
};

// Treinta estudios con un efecto real de 0.10: el ruido de cada uno queda fijo.
const ESTUDIOS = (() => { const a = azar(29), g = () => Math.sqrt(-2 * Math.log(1 - a())) * Math.cos(2 * Math.PI * a()); return serie(30).map((i) => { const e = 0.05 + 0.4 * (i / 29) ** 0.8; return { e, y: Math.max(-0.95, Math.min(1.15, 0.1 + e * g())) }; }); })();
/** Un embudo al que le faltan estudios. */
export const pruebaEgger: Figura = (c) => {
  const s = svg(c.raiz, "Efecto y error estándar de treinta estudios, con los que no se publicaron"), nota = dice(c.raiz);
  const orden = serie(30).filter((i) => ESTUDIOS[i].y / ESTUDIOS[i].e < 1.96 && ESTUDIOS[i].e > 0.12).sort((i, j) => ESTUDIOS[i].y / ESTUDIOS[i].e - ESTUDIOS[j].y / ESTUDIOS[j].e), max = Math.min(16, orden.length);
  const f = mando(c.raiz, { rotulo: "Estudios sin publicar", min: 0, max, paso: 1, valor: 10, alMover: () => pinta() });
  casos([f], [["Se publica todo", [0]], ["Faltan 10", [10]], ["Faltan muchos", [max]]]);
  const pinta = () => {
    const fuera = new Set(orden.slice(0, f.valor())), D = ESTUDIOS.filter((_, i) => !fuera.has(i)), w = D.map((d) => 1 / d.e ** 2), { m, W: S } = junta(D.map((d) => d.y), w);
    // La recta de Egger es la del efecto contra el error, con peso 1/e².
    const xm = junta(D.map((d) => d.e), w).m, sxx = D.reduce((a, d, i) => a + w[i] * (d.e - xm) ** 2, 0), a = D.reduce((q, d, i) => q + w[i] * (d.e - xm) * (d.y - m), 0) / sxx, b0 = m - a * xm;
    const s2 = D.reduce((q, d, i) => q + w[i] * (d.y - b0 - a * d.e) ** 2, 0) / (D.length - 2), t = a / Math.sqrt(s2 / sxx);
    const W = s.ancho(), H = 300, X = (v: number) => 8 + ((v + 1) / 2.2) * (W - 16), Y = (e: number) => 14 + (e / 0.48) * 206;
    const recta: P2[] = serie(49).map((i) => i / 100).map((e) => [b0 + a * e, e] as P2).filter(([v]) => v > -0.98 && v < 1.18).map(([v, e]) => [X(v), Y(e)] as P2);
    const N = conNotas(W, H, rec(0, 4, W, 222, C.poblacion) + real([X(0.1), 8], [X(0.1), 222]) + lin([X(m), 8], [X(m), 222], C.estimacion, 4) + quebrada(recta, C.muestra, 2.5, CORTADA) + ESTUDIOS.map((d, i) => circ(X(d.y), Y(d.e), 5.5, fuera.has(i) ? C.poblacion : C.muestra, `stroke="#15171b" stroke-width="1.5"${fuera.has(i) ? ' stroke-dasharray="2 2"' : ""}`)).join("") + [-0.5, 0, 0.5, 1].map((v) => txt(X(v), 243, signo(num(v, 1)), { a: "middle", t: 14 })).join("") + txt(0, 269, "arriba, los precisos; en blanco, los que faltan", { t: 14 }) + txt(0, 293, "azul: promedio; rojo: real; cortada: Egger", { t: 14 }), {});
    s.pon(W, N.H, N.s); void S;
    nota.textContent = `El promedio es ${fijo(m, 2)} y el efecto real, 0.10. La torcedura es ${signo(fijo(a, 1))} y ${Math.abs(t) > 2.05 ? "la prueba la detecta" : "la prueba no la detecta"} (t de ${signo(fijo(t, 1))}).`;
  };
  c.dibuja(pinta);
};

/** Cómo se reparten los valores p significativos. */
export const curvaP: Figura = (c) => {
  const Z = [2.5758, 2.3263, 2.1701, 2.0537, 1.96], pot = (d: number, z: number) => Phi(d - z) + Phi(-d - z);
  const s = svg(c.raiz, "Parte de los resultados significativos en cada tramo del valor p"), nota = dice(c.raiz), p = mando(c.raiz, { rotulo: "Potencia de los estudios", min: 5, max: 95, paso: 5, valor: 5, formato: (v) => `${v} %`, alMover: () => pinta() });
  casos([p], [["Sin efecto", [5]], ["Potencia baja", [35]], ["Potencia buena", [80]]]);
  const pinta = () => {
    const P = p.valor() / 100; let a = 0, b = 6;
    for (let i = 0; i < 50; i++) { const d = (a + b) / 2; if (pot(d, 1.96) < P) a = d; else b = d; }
    const d = P <= 0.05 ? 0 : a, ac = Z.map((z) => pot(d, z)), parte = ac.map((v, i) => (v - (i ? ac[i - 1] : 0)) / ac[4]), W = s.ancho(), H = 258, an = W / 5, Y = (v: number) => 200 - v * 178;
    const N = conNotas(W, H, rec(0, 4, W, 196, C.poblacion) + parte.map((v, i) => rec(i * an + 6, Y(v), an - 12, 200 - Y(v), C.muestra) + txt((i + 0.5) * an, Y(v) - 6, `${num(100 * v, 0)} %`, { a: "middle", t: 14, w: 600 }) + txt((i + 0.5) * an, 219, `a 0.0${i + 1}`, { a: "middle", t: 14 })).join("") + txt(0, 247, "valor p, en tramos de 0.01", { t: 14 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = d === 0 ? "Sin efecto, los cinco tramos reciben la misma parte." : `El ${num(100 * parte[0], 0)} % de los significativos tiene un valor p menor que 0.01, y solo el ${num(100 * parte[4], 0)} % está entre 0.04 y 0.05.`;
  };
  c.dibuja(pinta);
};

/** Las mismas personas repartidas en más o menos estudios. */
export const potenciaMeta: Figura = (c) => {
  const s = svg(c.raiz, "Error del promedio según en cuántos estudios se reparten mil personas"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz), k = mando(g, { rotulo: "Estudios", letra: "k", min: 1, max: 20, paso: 1, valor: 10, alMover: () => pinta() }), t = mando(g, { rotulo: "Varianza entre lugares", letra: "τ²", min: 0, max: 0.09, paso: 0.005, valor: 0.02, formato: (v) => num(v, 3), alMover: () => pinta() });
  casos([k, t], [["Diez de 100", [10, 0.02]], ["Uno de 1000", [1, 0.02]], ["Efecto igual en todos", [10, 0]]]);
  const pinta = () => {
    const K = k.valor(), T = t.valor(), e = (n: number) => Math.sqrt(0.004 + T / n), W = s.ancho(), H = 250, X = (n: number) => 52 + ((n - 1) / 19) * (W - 66), Y = (v: number) => 196 - (v / 0.32) * 184, ns = serie(20).map((i) => i + 1), z = 0.2 / e(K), po = Phi(z - 1.96) + Phi(-z - 1.96);
    const N = conNotas(W, H, rec(40, 6, W - 40, 190, C.poblacion) + [0, 0.1, 0.2, 0.3].map((v) => txt(34, Y(v) + 5, num(v, 1), { a: "end", t: 14 })).join("") + lin([40, Y(Math.sqrt(0.004))], [W, Y(Math.sqrt(0.004))], C.muestra, 1.5, CORTADA) + quebrada(ns.map((n) => [X(n), Y(e(n))] as P2), C.estimacion, 4) + circ(X(K), Y(e(K)), 9, C.estimacion, BORDE) + [1, 5, 10, 15, 20].map((n) => txt(X(n), 215, n, { a: "middle", t: 14 })).join("") + txt(0, 243, "cortada: error si el efecto fuera igual en todos", { t: 14 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = `${K === 1 ? "Un estudio de 1000 personas da" : `${K} estudios de ${num(1000 / K, 0)} personas dan`} un error de ${num(e(K), 3)} y ${num(100 * po, 0)} % de potencia para un efecto de 0.20.${T === 0 ? " Da lo mismo cómo se repartan." : K === 1 ? " Mide bien un solo lugar." : ""}`;
  };
  c.dibuja(pinta);
};

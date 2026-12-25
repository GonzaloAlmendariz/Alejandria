import { fijo, num } from "../comun/numeros";
import { C, casos, circ, cuenta, dato, dice, el, elige, filete, lin, mando, pol, quebrada, rec, svg, txt, type Figura, type P2 } from "./kit";
import { conNotas, parte } from "./notas";

const pc = (v: number) => `${Math.round(v * 100)} %`;
const dos = (v: number) => Math.round(v * 100) / 100;
/** Un texto en varias líneas dentro de un ancho. */
const parrafo = (x: number, y: number, t: string, ancho: number, o: Parameters<typeof txt>[3] = {}) => parte(t, Math.max(8, Math.floor(ancho / 8.2))).map((l, i) => txt(x, y + i * 20, l, o)).join("");

/** Cien hogares con su puntaje: cuarenta pobres, y el corte que decide a quién se admite. */
export const cobertura: Figura = (c) => {
  let k = 40;
  // El puntaje se parece a la pobreza, con error: los pobres están entre 5 y 64 y los demás entre 31 y 98.
  const H = [...Array(100)].map((_, i) => { const pobre = i < 40, j = pobre ? i : i - 40; return { pobre, p: pobre ? 5 + ((j * 23) % 40) * 1.5 : 31 + ((j * 37) % 60) * 1.13 }; }).sort((a, b) => a.p - b.p);
  const s = svg(c.raiz, "Cien hogares ordenados por puntaje y a quiénes se atendió"), nota = dice(c.raiz);
  const m = mando(c.raiz, { rotulo: "Puntaje máximo para entrar", min: 10, max: 90, paso: 5, valor: k, alMover: (v) => { k = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), n = W >= 560 ? 20 : 10, p = Math.min(38, W / n), x0 = (W - n * p) / 2, f = 100 / n, A = H.filter((h) => h.p <= k), D = A.filter((h) => h.pobre).length, F = 40 - D, E = A.length - D;
    const falta = H.map((h) => h.p > k && h.pobre).lastIndexOf(true), sobra = H.findIndex((h) => h.p <= k && !h.pobre), en = (i: number): P2 => [x0 + ((i % n) + 0.5) * p, (Math.floor(i / n) + 0.5) * p];
    const N = conNotas(W, f * p, H.map((h, i) => { const [x, y] = en(i); return (h.p <= k ? rec(x - p * 0.5, y - p * 0.46, p, p * 0.92, C.claro) : "") + circ(x, y, p * 0.33, h.pobre ? C.muestra : C.poblacion, filete); }).join(""), { arriba: [sobra >= 0 && { q: [en(sobra)[0], en(sobra)[1] - p * 0.36], t: "entró y no es pobre" }], abajo: [falta >= 0 && { q: [en(falta)[0], en(falta)[1] + p * 0.36], t: "pobre que quedó fuera" }] });
    s.pon(N.W, N.H, N.s);
    cuenta(c.raiz, `S = ${F} / 40 = <b>${fijo(F / 40)}</b>, L = ${E} / ${A.length} = <b>${fijo(A.length ? E / A.length : 0)}</b>`);
    nota.textContent = `En negro, los 40 hogares pobres. Con fondo, los ${A.length} atendidos. ${F ? `Faltan ${F} pobres` : "No falta ningún pobre"} y ${E ? `hay ${E} atendidos que no lo son` : "todos los atendidos lo son"}.`;
  };
  casos([m], [["Corte bajo", [25]], ["Corte medio", [40]], ["Corte alto", [65]]]);
  c.dibuja(pinta);
};

/** Una duda del cliente y la evaluación que la responde. */
export const evaluacionPublica: Figura = (c) => {
  const E = ["Diseño", "Procesos", "Impacto"], Q: [string, string, number, string][] = [
    ["idea", "¿Es buena idea?", 0, "Se revisa el problema, la evidencia de otros lugares y si las partes del programa encajan. No hace falta una encuesta."],
    ["demora", "¿Por qué se demora?", 1, "Se sigue el recorrido completo, con registros, entrevistas y visitas, y se mide el tiempo de cada paso."],
    ["sirve", "¿Sirvió?", 2, "Hace falta un grupo de comparación y, casi siempre, datos de antes de empezar."],
    ["caro", "¿Se paga de más?", 3, "Se comparan precios y cantidades entre regiones, años o maneras de comprar."],
  ];
  let k = "demora";
  elige(c.raiz, Q.map((q) => [q[0], q[1]] as [string, string]), k, (v) => { k = v; pinta(); }, "Pregunta del cliente");
  const s = svg(c.raiz, "Partes de un programa y la evaluación que mira cada una"), nota = dice(c.raiz);
  const pinta = () => {
    const W = s.ancho(), q = Q.find((x) => x[0] === k)!, w = (W - 4) / 3, P = ["Idea", "Gestión", "Resultado"], y = 34, a = 74;
    const caja = (i: number) => { return rec(2 + i * w, y, w - 14, a, q[2] === i ? C.muestra : C.poblacion, filete) + txt(2 + i * w + (w - 14) / 2, y + a / 2 + 6, P[i], { a: "middle", w: 700, t: W < 420 ? 15 : 18, color: q[2] === i ? "#fff" : C.tinta }) + (i < 2 ? lin([2 + (i + 1) * w - 14, y + a / 2], [2 + (i + 1) * w, y + a / 2], C.tinta, 4) : ""); };
    s.pon(W, 176, txt(2, 20, q[2] === 3 ? "Revisión de gasto" : `Evaluación de ${E[q[2]].toLowerCase()}`, { w: 700, t: 18 }) + [0, 1, 2].map(caja).join("") + rec(2, y + a + 16, W - 16, 40, q[2] === 3 ? C.muestra : C.poblacion, filete) + txt((W - 12) / 2, y + a + 42, "Dinero", { a: "middle", w: 700, t: W < 420 ? 15 : 18, color: q[2] === 3 ? "#fff" : C.tinta }));
    nota.textContent = q[3];
  };
  c.dibuja(pinta);
};

/** El valor que queda después de cada descuento, contra lo invertido. */
export const sroi: Figura = (c) => {
  let p = 0.4, o = 0.25;
  const s = svg(c.raiz, "Valor social después de cada descuento, frente a lo invertido"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz), miles = (v: number) => `${num(Math.round(v / 100) / 10, 1)} mil`;
  const m1 = mando(g, { rotulo: "Habría pasado igual", letra: "p", min: 0, max: 0.9, paso: 0.05, valor: p, formato: pc, alMover: (v) => { p = dos(v); pinta(); } });
  const m2 = mando(g, { rotulo: "Se debe a otros", letra: "o", min: 0, max: 0.9, paso: 0.05, valor: o, formato: pc, alMover: (v) => { o = dos(v); pinta(); } });
  const pinta = () => {
    const W = s.ancho(), a = 200000 * (1 - p), b = a * (1 - o), r = b / 60000, k = (W - 92) / 200000, F: [string, number, string][] = [["Todos los cambios", 200000, C.poblacion], ["Los que no habrían pasado igual", a, C.muestra], ["Los que no se deben a otros", b, C.estimacion]], A = 58;
    const N = conNotas(W, 3 * A, F.map(([t, v, col], i) => txt(2, i * A + 16, t, { w: 600 }) + rec(4, i * A + 24, v * k, 26, col, filete) + txt(4 + v * k + 9, i * A + 43, miles(v), { t: 17, w: 600 })).join("") + F.map((_, i) => lin([4 + 60000 * k, i * A + 20], [4 + 60000 * k, i * A + 54], "#fff", 6) + lin([4 + 60000 * k, i * A + 20], [4 + 60000 * k, i * A + 54], C.tinta, 3)).join(""), { abajo: [{ q: [4 + 60000 * k, 3 * A], t: "lo invertido: 60 mil" }] });
    s.pon(N.W, N.H, N.s);
    cuenta(c.raiz, `= 200 × (1 − ${dato(m1, fijo(p))}) × (1 − ${dato(m2, fijo(o))}) / 60 = <b>${fijo(r)}</b>`);
    nota.textContent = `Cada sol invertido genera ${fijo(r)} soles de valor. ${r >= 1 ? "La barra azul pasa la línea de lo invertido." : "La barra azul no llega a lo invertido."}${p === 0 && o === 0 ? " Es la cifra de quien no descuenta nada." : ""}`;
  };
  casos([m1, m2], [["Sin descuentos", [0, 0]], ["Lo que se supuso", [0.4, 0.25]], ["Otro supuesto", [0.7, 0.25]]]);
  c.dibuja(pinta);
};

/** Un alcance en tres partes, completo o con una falla. */
export const cosechaAlcances: Figura = (c) => {
  const T = ["Cambio", "Importancia", "Contribución"], K: Record<string, [string[], number, string]> = {
    bien: [["En marzo, la dirección regional contrató a 12 psicólogos.", "Ninguno de esos 30 colegios tenía uno.", "La red presentó el diagnóstico y ayudó a redactar el puesto."], -1, "Está completo. Una persona de fuera puede decir si está de acuerdo con cada parte."],
    propia: [["La red dio 20 talleres.", "Asistieron 300 docentes.", "La red los organizó."], 0, "Es una actividad de la red. Falta saber qué hizo distinto alguno de esos docentes."],
    vaga: [["Hay más conciencia sobre la salud mental.", "Es un tema urgente.", "La red lo impulsó."], 0, "No dice quién cambió ni cuándo. Nadie podría confirmarlo."],
    sola: [["En marzo, la dirección regional contrató a 12 psicólogos.", "Ninguno de esos 30 colegios tenía uno.", "Se logró gracias a la red."], 2, "El cambio es claro. Falta decir qué hizo la red y qué hicieron otros."],
  };
  let k = "bien";
  elige(c.raiz, [["bien", "Completo"], ["propia", "Actividad propia"], ["vaga", "Sin autor ni fecha"], ["sola", "Contribución sin detalle"]], k, (v) => { k = v; pinta(); }, "Alcance");
  const s = svg(c.raiz, "Las tres partes de un alcance"), nota = dice(c.raiz);
  const pinta = () => {
    const W = s.ancho(), ancho = W >= 560, w = ancho ? (W - 28) / 3 : W - 4, A = ancho ? 176 : 116, [t, mal, d] = K[k];
    s.pon(W, ancho ? A + 4 : 3 * (A + 10), T.map((h, i) => { const x = ancho ? 2 + i * (w + 12) : 2, y = ancho ? 2 : i * (A + 10) + 2, m = i === mal; return rec(x, y, w, A, m ? C.muestra : C.poblacion, filete) + txt(x + 14, y + 28, h, { w: 700, t: 16, color: m ? "#fff" : C.tinta }) + parrafo(x + 14, y + 56, t[i], w - 26, { color: m ? "#fff" : C.tinta }); }).join(""));
    nota.textContent = d;
  };
  c.dibuja(pinta);
};

/** Personas por versión según la diferencia que se quiere ver. */
export const pruebaRapida: Figura = (c) => {
  let p = 0.27, d = 0.06;
  const s = svg(c.raiz, "Personas por versión según la diferencia que se quiere detectar"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const mp = mando(g, { rotulo: "Parte que responde", letra: "p", min: 0.05, max: 0.5, paso: 0.01, valor: p, formato: pc, alMover: (v) => { p = dos(v); pinta(); } });
  const md = mando(g, { rotulo: "Diferencia que importa, en puntos", letra: "d", min: 0.02, max: 0.15, paso: 0.01, valor: d, formato: (v) => String(Math.round(v * 100)), alMover: (v) => { d = dos(v); pinta(); } });
  const pinta = () => {
    const W = s.ancho(), H = 250, x0 = 54, M = 4000, X = (v: number) => x0 + ((v - 0.02) / 0.13) * (W - x0 - 14), Y = (v: number) => H - 30 - (Math.min(v, M) / M) * (H - 40), n = (e: number) => (16 * p * (1 - p)) / e ** 2, L = [...Array(66)].map((_, i) => 0.02 + i * 0.002).filter((e) => n(e) <= M), v = n(d);
    const N = conNotas(W, H, lin([x0, Y(0)], [W - 6, Y(0)]) + [0, 2000, 4000].map((t) => txt(x0 - 8, Y(t) + 5, t, { a: "end", t: 14 })).join("") + [2, 5, 10, 15].map((t) => txt(X(t / 100), H - 8, t, { a: "middle", t: 14 })).join("") + quebrada(L.map((e): P2 => [X(e), Y(n(e))]), C.tinta, 3.4) + (v <= M ? lin([X(d), Y(0)], [X(d), Y(v)], C.estimacion, 4) : "") + circ(X(d), Y(v), 9, C.estimacion, filete) + txt(W - 6, H + 14, "diferencia, en puntos", { a: "end", t: 14 }), { arriba: [{ q: [X(d) + 4, Y(v) - 10], t: `${num(Math.round(v), 0)} por versión` }], ry: "personas en cada versión", izq: 5 });
    s.pon(N.W, N.H + 20, N.s);
    cuenta(c.raiz, `≈ 16 × ${dato(mp, fijo(p))} × (1 − ${fijo(p)}) / ${dato(md, fijo(d))}<sup>2</sup> = <b>${Math.round(v)}</b>`);
    nota.textContent = `Para ver ${Math.round(d * 100)} ${Math.round(d * 100) === 1 ? "punto" : "puntos"} hacen falta ${Math.round(v)} personas en cada versión. Para ver la mitad, cuatro veces más: ${Math.round(4 * v)}.${v > M ? " Se sale del gráfico." : ""}`;
  };
  casos([mp, md], [["Dos mensajes", [0.27, 0.06]], ["Diferencia chica", [0.27, 0.03]], ["Diferencia grande", [0.27, 0.12]]]);
  c.dibuja(pinta);
};

/** Una tutoría sin efecto, según cómo se arman los grupos. */
export const ensayoEmulado: Figura = (c) => {
  let k = 5, modo: string = "meses";
  elige(c.raiz, [["meses", "Por quienes asistieron"], ["inicio", "Por quienes empezaron"]], modo, (v) => { modo = v; pinta(); }, "Cómo se arman los grupos");
  const s = svg(c.raiz, "Deserción con tutoría y sin ella"), nota = dice(c.raiz);
  const m = mando(c.raiz, { rotulo: "Meses de tutoría que se exigen", min: 0, max: 9, paso: 1, valor: k, alMover: (v) => { k = v; pinta(); } });
  const pinta = () => {
    // Cada mes deserta el 5 % de los que quedan, con tutoría o sin ella, durante diez meses.
    const q = (t: number) => 1 - 0.95 ** t, mal = modo === "meses", a = mal ? q(10 - k) : q(10), b = mal ? (q(10) + q(k)) / (1 + q(k)) : q(10), W = s.ancho(), z = (W - 70) / 0.6;
    s.pon(W, 152, ([["Con tutoría", a, C.muestra], ["Sin tutoría", b, C.poblacion]] as [string, number, string][]).map(([t, v, col], i) => txt(2, i * 74 + 18, t, { w: 600, t: 16 }) + rec(4, i * 74 + 28, v * z, 34, col, filete) + txt(4 + v * z + 10, i * 74 + 52, pc(v), { t: 20, w: 600 })).join(""));
    nota.textContent = !mal ? "Con todos los que empezaron, desertan lo mismo los dos grupos. La tutoría no tiene efecto, y así se ve." : k === 0 ? "Si no se exige ningún mes, nadie sale del grupo y no aparece ninguna diferencia." : `La tutoría no tiene ningún efecto. Al exigir ${k} ${k === 1 ? "mes" : "meses"}, quien desertó antes pasa al otro grupo, y parece que evita ${Math.round(100 * b) - Math.round(100 * a)} deserciones de cada 100.`;
  };
  casos([m], [["Ninguno", [0]], ["Cinco meses", [5]], ["Nueve meses", [9]]]);
  c.dibuja(pinta);
};

/** Empresas por tamaño y las que se quedan en el corte. */
export const acumulacion: Figura = (c) => {
  let e = 60;
  const s = svg(c.raiz, "Empresas según su número de trabajadores"), nota = dice(c.raiz);
  const m = mando(c.raiz, { rotulo: "Empresas que se quedan en 10 por la ley", letra: "B", min: 0, max: 100, paso: 5, valor: e, alMover: (v) => { e = v; pinta(); } });
  const pinta = () => {
    const base = [150, 140, 130, 120, 110, 100, 90, 80, 70, 60], hay = base.map((v, i) => (i === 5 ? v + e : i === 6 ? v - 0.75 * e : i === 7 ? v - 0.25 * e : v)), W = s.ancho(), H = 250, x0 = 36, w = (W - x0 - 4) / 10, Y = (v: number) => H - 26 - (v / 205) * (H - 32), xc = (i: number) => x0 + (i + 0.5) * w;
    const N = conNotas(W, H, [0, 100, 200].map((v) => txt(x0 - 7, Y(v) + 5, v, { a: "end", t: 14 })).join("") + hay.map((v, i) => rec(x0 + i * w + 2, Y(v), w - 4, Y(0) - Y(v), C.muestra) + txt(xc(i), H - 6, i + 5, { a: "middle", t: 14 })).join("") + (e ? rec(x0 + 5 * w + 2, Y(100 + e), w - 4, Y(100) - Y(100 + e), C.estimacion, filete) + pol([[x0 + 6 * w + 2, Y(90)], [x0 + 7 * w - 2, Y(90)], [x0 + 7 * w - 2, Y(hay[6])], [x0 + 6 * w + 2, Y(hay[6])]], C.claro) + pol([[x0 + 7 * w + 2, Y(80)], [x0 + 8 * w - 2, Y(80)], [x0 + 8 * w - 2, Y(hay[7])], [x0 + 7 * w + 2, Y(hay[7])]], C.claro) : "") + lin([xc(0), Y(150)], [xc(9), Y(60)], C.tinta, 2.6, 'stroke-dasharray="7 6"') + lin([x0, Y(0)], [W - 4, Y(0)]), { arriba: [e > 0 && { q: [xc(5), Y(100 + e) - 2], t: `${e} de más` }, { q: [xc(1), Y(140) - 2], t: "lo esperado sin la ley", x: xc(1.5) }, e > 0 && { q: [xc(6.6), Y(84)], t: "las que faltan" }], ry: "empresas", izq: 5 });
    s.pon(N.W, N.H, N.s);
    cuenta(c.raiz, `= ${100 + e} − 100 = <b>${dato(m, e)}</b>`);
    nota.textContent = e ? `Hay ${100 + e} empresas con 10 trabajadores y se esperaban 100. Las ${e} de más son las mismas que faltan con 11 y con 12.` : "Sin acomodo, las barras siguen la línea y el corte no se nota.";
  };
  casos([m], [["Nadie se acomoda", [0]], ["Algunas", [30]], ["Muchas", [60]]]);
  c.dibuja(pinta);
};

/** La región y la mezcla de donantes, según los pesos. */
export const didSintetico: Figura = (c) => {
  let w = 0.5, v = 0.5;
  const Y1 = [10, 27, 29], YA = [20, 25, 25], YB = [6, 27, 23], s = svg(c.raiz, "Trayectoria de la región con política y de la mezcla de donantes"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const mw = mando(g, { rotulo: "Peso del donante B", letra: "w_j", min: 0, max: 1, paso: 0.05, valor: w, formato: (x) => fijo(x), alMover: (x) => { w = dos(x); pinta(); } });
  const mv = mando(g, { rotulo: "Peso del año 2", min: 0, max: 1, paso: 0.05, valor: v, formato: (x) => fijo(x), alMover: (x) => { v = dos(x); pinta(); } });
  const pinta = () => {
    const mez = YA.map((a, i) => (1 - w) * a + w * YB[i]), antes = (y: number[]) => (1 - v) * y[0] + v * y[1], d1 = Y1[2] - antes(Y1), dm = mez[2] - antes(mez), t = d1 - dm, sube = antes(Y1) - antes(mez), M = mez.map((y) => y + sube);
    const W = s.ancho(), H = 260, X = (i: number) => 34 + (i / 2) * (W - 92), lo = Math.min(...M, ...Y1) - 2, hi = Math.max(...M, ...Y1) + 2, Q = (y: number) => H - 34 - ((y - lo) / (hi - lo)) * (H - 48);
    const N = conNotas(W, H, lin([X(1.45), 4], [X(1.45), H - 28], C.tinta, 1.6, 'stroke-dasharray="3 6"') + ["año 1", "año 2", "después"].map((l, i) => txt(X(i), H - 6, l, { a: "middle", t: 14 })).join("") + quebrada(M.map((y, i): P2 => [X(i), Q(y)]), C.tinta, 3, 'stroke-dasharray="8 6"') + quebrada(Y1.map((y, i): P2 => [X(i), Q(y)]), C.muestra, 5) + lin([X(2) + 12, Q(Y1[2])], [X(2) + 12, Q(M[2])], C.estimacion, 7) + M.map((y, i) => circ(X(i), Q(y), 7, C.poblacion, filete)).join("") + Y1.map((y, i) => circ(X(i), Q(y), 7, C.muestra)).join("") + txt(X(2) + 22, (Q(Y1[2]) + Q(M[2])) / 2 + 6, num(t, 1), { t: 18, w: 700 }), { arriba: [{ q: [X(1.4), 6], t: "empieza la política" }] });
    s.pon(N.W, N.H, N.s);
    cuenta(c.raiz, `= ${fijo(d1)} − (${fijo(1 - w)} × ${fijo(YA[2] - antes(YA))} + ${dato(mw, fijo(w))} × ${fijo(YB[2] - antes(YB))}) = <b>${fijo(t)}</b>`);
    const eL = 3 - 4 * v, eM = 4 - (1 + 4 * w), cero = (x: number) => Math.abs(x) < 0.005;
    nota.textContent = `El efecto real es 5 y sale ${fijo(t)}. ${cero(eL) && cero(eM) ? "Los dos pesos están bien." : cero(eM) ? "La mezcla de lugares se mueve como la región, y eso basta." : cero(eL) ? "La mezcla de años se parece al final, y eso basta." : `El sesgo es el producto de los dos errores: ${num(dos(eL), 2)} por ${num(dos(eM), 2)}.`}`;
  };
  casos([mw, mv], [["Pesos iguales", [0.5, 0.5]], ["Buenos lugares", [0.75, 0.5]], ["Buenos años", [0.5, 0.75]], ["Los dos a medias", [0.6, 0.6]]]);
  c.dibuja(pinta);
};

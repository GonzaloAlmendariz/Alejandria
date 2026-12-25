import { fijo, num } from "../comun/numeros";
import { C, casos, circ, cuenta, dato, dice, el, elige, filete, lin, mando, quebrada, rec, svg, txt, type Figura, type P2 } from "./kit";
import { conNotas, parte } from "./notas";

const pc = (v: number) => `${Math.round(v * 100)} %`;
const dos = (v: number) => Math.round(v * 100) / 100;
/** Un texto en varias líneas dentro de un ancho. */
const parrafo = (x: number, y: number, t: string, ancho: number, o: Parameters<typeof txt>[3] = {}) => parte(t, Math.max(8, Math.floor(ancho / 8.2))).map((l, i) => txt(x, y + i * 20, l, o)).join("");

/** Tres ofertas: lo que aporta la nota técnica y lo que aporta el precio. */
export const puntajePropuesta: Figura = (c) => {
  let w = 0.7, p = 120, entra = 0;
  elige(c.raiz, [[0, "Dos ofertas"], [1, "Con una tercera, barata"]], entra, (v) => { entra = v; pinta(); }, "Postores");
  const s = svg(c.raiz, "Puntaje de cada oferta, por nota técnica y por precio"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const mw = mando(g, { rotulo: "Peso de lo técnico", letra: "w", min: 0.5, max: 0.95, paso: 0.05, valor: w, formato: pc, alMover: (v) => { w = dos(v); pinta(); } });
  const mp = mando(g, { rotulo: "Precio de A, en miles", letra: "P", min: 90, max: 200, paso: 5, valor: p, alMover: (v) => { p = v; pinta(); } });
  const pinta = () => {
    const O: [string, number, number][] = [["A", 90, p], ["B", 82, 90], ...(entra ? [["C", 65, 60] as [string, number, number]] : [])], m = Math.min(...O.map((o) => o[2])), W = s.ancho(), k = (W - 60) / 100;
    const S = O.map(([, t, q]) => w * t + ((1 - w) * 100 * m) / q), gana = S.indexOf(Math.max(...S));
    const N = conNotas(W, O.length * 66, O.map(([n, t, q], i) => txt(2, i * 66 + 16, `Oferta ${n}: nota ${t}, precio ${q}`, { w: i === gana ? 700 : 500 }) + rec(4, i * 66 + 24, w * t * k, 30, C.muestra, filete) + rec(4 + w * t * k, i * 66 + 24, (S[i] - w * t) * k, 30, C.estimacion, filete) + txt(4 + S[i] * k + 9, i * 66 + 45, num(Math.round(S[i] * 10) / 10, 1), { t: 17, w: 600 })).join(""), { abajo: [{ q: [4 + w * 40 * k, O.length * 66 - 10], t: "por lo técnico" }, { q: [4 + (S[O.length - 1] - 4) * k, O.length * 66 - 10], t: "por el precio" }] });
    s.pon(N.W, N.H, N.s);
    cuenta(c.raiz, `= ${dato(mw, fijo(w))} × 90 + (1 − ${fijo(w)}) × 100 × ${m} / ${dato(mp, p)} = <b>${fijo(S[0])}</b>`);
    nota.textContent = `Gana ${O[gana][0]}. ${entra ? "La oferta C bajó el precio mínimo a 60, y las otras dos perdieron puntos de precio." : "La más barata de las dos saca 100 en precio."} Entre A y B hay ${num(Math.abs(Math.round((S[0] - S[1]) * 10) / 10), 1)} puntos.`;
  };
  casos([mw, mp], [["70 y 30", [0.7, 120]], ["80 y 20", [0.8, 120]], ["A más barata", [0.7, 105]]]);
  c.dibuja(pinta);
};

/** El valor de tres programas según el peso del primer criterio. */
export const criteriosMultiples: Figura = (c) => {
  let w = 0.5;
  const s = svg(c.raiz, "Valor de cada programa según el peso de los alumnos atendidos"), nota = dice(c.raiz), P: [string, number, number, string][] = [["Tutoría", 100, 20, C.muestra], ["Becas", 40, 90, C.estimacion], ["Transporte", 30, 60, C.tinta]];
  const m = mando(c.raiz, { rotulo: "Peso de los alumnos atendidos", letra: "w_j", min: 0, max: 1, paso: 0.05, valor: w, formato: (v) => fijo(v), alMover: (v) => { w = dos(v); pinta(); } });
  const val = (i: number, x: number) => x * P[i][1] + (1 - x) * P[i][2];
  const pinta = () => {
    const W = s.ancho(), H = 236, x0 = 34, X = (x: number) => x0 + x * (W - x0 - 90), Y = (v: number) => H - 28 - (v / 105) * (H - 36), g = [0, 1, 2].sort((a, b) => val(b, w) - val(a, w));
    const N = conNotas(W, H, lin([x0, Y(0)], [X(1), Y(0)]) + [0, 50, 100].map((t) => txt(x0 - 7, Y(t) + 5, t, { a: "end", t: 14 })).join("") + [0, 0.5, 1].map((t) => txt(X(t), H - 7, t, { a: "middle", t: 14 })).join("") + P.map(([n, , , col], i) => quebrada([[X(0), Y(val(i, 0))], [X(1), Y(val(i, 1))]], col, i === 2 ? 2.4 : 5, i === 2 ? 'stroke-dasharray="7 6"' : "") + txt(X(1) + 8, Y(val(i, 1)) + (i === 2 ? 14 : i === 1 ? -2 : 5), n, { w: 600 })).join("") + lin([X(w), Y(0)], [X(w), Y(val(g[0], w))], C.tinta, 2, 'stroke-dasharray="4 5"') + P.map(([, , , col], i) => circ(X(w), Y(val(i, w)), 7, i === 2 ? C.poblacion : col, filete)).join(""), { arriba: [{ q: [X(7 / 13), Y(val(0, 7 / 13)) - 5] as P2, t: "aquí empatan" }], ry: "valor", izq: 5 });
    s.pon(N.W, N.H, N.s);
    cuenta(c.raiz, `= ${dato(m, fijo(w))} × 100 + (1 − ${fijo(w)}) × 20 = <b>${fijo(val(0, w))}</b>`);
    nota.textContent = `Con ese peso gana ${P[g[0]][0].toLowerCase()}, con ${num(Math.round(val(g[0], w)), 0)} puntos. ${Math.abs(w - 7 / 13) < 0.06 ? "Está casi en el empate: la decisión depende del peso." : "Transporte queda siempre por debajo de becas."}`;
  };
  casos([m], [["Pesa más la lectura", [0.3]], ["Iguales", [0.5]], ["Pesan más los alumnos", [0.7]]]);
  c.dibuja(pinta);
};

/** Siete actividades y la cadena que manda. */
export const rutaCritica: Figura = (c) => {
  let b = 15, q = 8;
  const s = svg(c.raiz, "Cronograma con siete actividades"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const mb = mando(g, { rotulo: "Días de permisos", min: 5, max: 30, paso: 1, valor: b, alMover: (v) => { b = v; pinta(); } });
  const mq = mando(g, { rotulo: "Días de cuestionario", min: 3, max: 20, paso: 1, valor: q, alMover: (v) => { q = v; pinta(); } });
  const pinta = () => {
    const e = 10 + Math.max(b, q + 5), T = e + 36, h1 = e - 10 - b, h2 = e - 15 - q, A: [string, number, number, number][] = [["Diseño", 0, 10, 0], ["Permisos", 10, b, h1], ["Cuestionario", 10, q, h2], ["Piloto", 10 + q, 5, h2], ["Campo", e, 20, 0], ["Base de datos", e + 20, 6, 0], ["Informe", e + 26, 10, 0]];
    const W = s.ancho(), x0 = 108, k = (W - x0 - 8) / 76, F = 30;
    s.pon(W, 7 * F + 30, A.map(([n, i, d, h], j) => txt(2, j * F + 19, n, { w: h ? 500 : 700 }) + rec(x0 + i * k, j * F + 4, d * k, 20, h ? C.poblacion : C.muestra, filete) + (h && j !== 2 ? rec(x0 + (i + d) * k, j * F + 9, h * k, 10, C.claro) : "")).join("") + lin([x0 + T * k, 0], [x0 + T * k, 7 * F + 4], C.tinta, 2, 'stroke-dasharray="4 5"') + txt(Math.min(W - 4, x0 + T * k + 20), 7 * F + 24, `día ${T}`, { a: "end", w: 700, t: 16 }));
    nota.textContent = `En negro, la ruta crítica: ${T} días. ${h1 === 0 && h2 === 0 ? "Las dos cadenas duran lo mismo, y cualquier atraso mueve la entrega." : h2 ? `El cuestionario y el piloto comparten ${h2} ${h2 === 1 ? "día" : "días"} de holgura.` : `Los permisos tienen ${h1} ${h1 === 1 ? "día" : "días"} de holgura.`}`;
  };
  casos([mb, mq], [["El ejemplo", [15, 8]], ["Permisos rápidos", [11, 8]], ["Permisos lentos", [25, 8]]]);
  c.dibuja(pinta);
};

/** Del sueldo de un día al precio de un día. */
export const costoEncargo: Figura = (c) => {
  let f = 0.65, m = 0.15;
  const s = svg(c.raiz, "Partes del precio de un día de trabajo"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const mf = mando(g, { rotulo: "Días que se cobran, de 220", min: 0.4, max: 1, paso: 0.05, valor: f, formato: pc, alMover: (v) => { f = dos(v); pinta(); } });
  const mm = mando(g, { rotulo: "Margen sobre el precio", letra: "g", min: 0, max: 0.4, paso: 0.05, valor: m, formato: pc, alMover: (v) => { m = dos(v); pinta(); } });
  const pinta = () => {
    const base = 96000 / 220, ofi = base * 0.6, costo = (base + ofi) / f, muerto = costo - base - ofi, precio = costo / (1 - m), W = s.ancho(), F: [string, number, string][] = [["Sueldo y beneficios", base, C.muestra], ["Gastos de la oficina", ofi, C.poblacion], ["Días que nadie paga", muerto, C.claro], ["Margen", precio - costo, C.estimacion]], z = (W - 10) / Math.max(1500, precio);
    let x = 4;
    s.pon(W, 200, F.map(([n, v, col], i) => { const r = rec(x, 4, v * z, 44, col, filete); x += v * z; return r + rec(4, 66 + i * 34, 20, 20, col, filete) + txt(34, 82 + i * 34, n) + txt(W - 6, 82 + i * 34, `S/ ${num(Math.round(v), 0)}`, { a: "end", w: 600 }); }).join(""));
    cuenta(c.raiz, `= ${Math.round(costo)} / (1 − ${dato(mm, fijo(m))}) = <b>${Math.round(Math.round(costo) / (1 - m))}</b>`);
    nota.textContent = `Un día cuesta S/ ${num(Math.round(costo), 0)} y se cobra a S/ ${num(Math.round(precio), 0)}. El sueldo es solo ${pc(base / precio)} del precio.`;
  };
  casos([mf, mm], [["El ejemplo", [0.65, 0.15]], ["Año flojo", [0.45, 0.15]], ["Sin margen", [0.65, 0]]]);
  c.dibuja(pinta);
};

/** Quiénes son, según su interés y su poder. */
export const usuariosEstudio: Figura = (c) => {
  const A: Record<string, [string, number, number, string]> = {
    directora: ["Directora", 1, 1, "Decide y le importa. Trabaja con el equipo desde las preguntas hasta el informe."],
    madres: ["Madres", 1, 0, "Les importa mucho y no deciden. Se les pregunta al diseñar y se les devuelve el resultado."],
    finanzas: ["Finanzas", 0, 1, "Decide sobre el dinero y no sigue el tema. Necesita una página, antes de que cierre el presupuesto."],
    publico: ["Público", 0, 0, "Se informa con una nota breve cuando termina el estudio."],
  };
  let k = "directora";
  elige(c.raiz, Object.entries(A).map(([id, a]) => [id, a[0]] as [string, string]), k, (v) => { k = v; pinta(); }, "Persona o grupo");
  const s = svg(c.raiz, "Mapa de interés y poder"), nota = dice(c.raiz);
  const pinta = () => {
    const W = s.ancho(), x0 = 30, w = (W - x0 - 4) / 2, h = 92;
    s.pon(W, 2 * h + 34, Object.entries(A).map(([id, [n, i, p]]) => { const x = x0 + p * w, y = 2 + (1 - i) * h, o = id === k; return rec(x, y, w, h, o ? C.muestra : C.poblacion, filete) + txt(x + w / 2, y + h / 2 + 6, n, { a: "middle", w: 700, t: 17, color: o ? "#fff" : C.tinta }); }).join("") + txt(x0, 2 * h + 26, "poco poder", { t: 14 }) + txt(W - 4, 2 * h + 26, "mucho poder", { a: "end", t: 14 }) + `<g transform="translate(18 ${2 * h}) rotate(-90)">${txt(0, 0, "poco", { t: 14 })}${txt(2 * h, 0, "mucho interés", { a: "end", t: 14 })}</g>`);
    nota.textContent = A[k][3];
  };
  c.dibuja(pinta);
};

/** Cien errores y los que pasan dos revisiones. */
export const controlCalidad: Figura = (c) => {
  let a = 0.7, b = 0.6;
  const s = svg(c.raiz, "Cien errores y los que quedan después de dos revisiones"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const ma = mando(g, { rotulo: "Encuentra la primera persona", min: 0, max: 0.9, paso: 0.1, valor: a, formato: pc, alMover: (v) => { a = dos(v); pinta(); } });
  const mb = mando(g, { rotulo: "Encuentra la segunda", min: 0, max: 0.9, paso: 0.1, valor: b, formato: pc, alMover: (v) => { b = dos(v); pinta(); } });
  const pinta = () => {
    const W = s.ancho(), p = Math.min(26, (W - 8) / 20), x0 = (W - 20 * p) / 2, n1 = Math.round(a * 100), n2 = Math.round((100 - n1) * b), q = 100 - n1 - n2, en = (i: number): P2 => [x0 + (Math.floor(i / 5) + 0.5) * p, (i % 5 + 0.5) * p];
    const N = conNotas(W, 5 * p, [...Array(100)].map((_, i) => { const [x, y] = en(i); return i < n1 ? circ(x, y, p * 0.14, C.tinta) : i < n1 + n2 ? circ(x, y, p * 0.34, C.poblacion, filete) : circ(x, y, p * 0.38, C.muestra); }).join(""), { arriba: [n1 > 0 && { q: [en(Math.floor(n1 / 2))[0], 4], t: "los vio la primera" }, q > 0 && { q: [en(99 - Math.floor(q / 2))[0], 2], t: "se entregan" }], abajo: [n2 > 0 && { q: [en(n1 + Math.floor(n2 / 2))[0], 5 * p - 3], t: "los vio la segunda" }] });
    s.pon(N.W, N.H, N.s);
    nota.textContent = `De 100 errores, la primera persona encuentra ${n1} y la segunda, ${n2} de los que quedaban. Se entregan ${q}. Vale si revisan por separado.`;
  };
  casos([ma, mb], [["Una sola persona", [0.7, 0]], ["Dos personas", [0.7, 0.6]], ["Revisión apurada", [0.3, 0.2]]]);
  c.dibuja(pinta);
};

/** El mismo contenido en los dos órdenes, cortado donde deja de leer la clienta. */
export const resumenEjecutivo: Figura = (c) => {
  const M = ["El estudio tuvo por objetivo evaluar el programa.", "Se sortearon 80 colegios.", "La deserción bajó de 14 a 9 de cada 100.", "Conviene ampliarlo en secundaria."], R = [M[3], M[2], M[1], "No se probó en zonas rurales."];
  let k = "metodo", n = 2;
  elige(c.raiz, [["metodo", "Método primero"], ["respuesta", "Respuesta primero"]], k, (v) => { k = v; pinta(); }, "Orden");
  const s = svg(c.raiz, "Un resumen y hasta dónde se lee"), nota = dice(c.raiz);
  const m = mando(c.raiz, { rotulo: "Párrafos que alcanza a leer", min: 1, max: 4, paso: 1, valor: n, alMover: (v) => { n = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), T = k === "metodo" ? M : R, h = 56, i = T.indexOf(M[3]);
    s.pon(W, 4 * h + 4, T.map((t, j) => rec(2, 2 + j * h, W - 4, h - 8, j < n ? (j === i ? C.muestra : C.poblacion) : C.claro, j < n ? filete : "") + parrafo(16, 2 + j * h + (parte(t, Math.floor((W - 32) / 8.2)).length > 1 ? 20 : 30), t, W - 32, { color: j < n && j === i ? "#fff" : C.tinta, w: j === i ? 700 : 500 })).join(""));
    nota.textContent = i < n ? (n === i + 1 && i ? "Llegó a la respuesta, en el último párrafo que leyó." : "Se fue con la respuesta.") : `Leyó ${n} ${n === 1 ? "párrafo" : "párrafos"} y todavía no sabe qué hacer.`;
  };
  casos([m], [["Un párrafo", [1]], ["La mitad", [2]], ["Todo", [4]]]);
  c.dibuja(pinta);
};

/** Un pedido del cliente y qué se hace con él. */
export const presionResultados: Figura = (c) => {
  const K: Record<string, [string, number, string]> = {
    fecha: ["El programa empezó en mayo, no en marzo.", 0, "Es un hecho. Se comprueba y, si es cierto, se corrige y se agradece."],
    orden: ["Pongamos primero lo que sí funcionó.", 1, "Es la forma. Se acepta si lo demás sigue en el texto y en el resumen."],
    quitar: ["Quitemos el cuadro de la deserción.", 2, "Es el contenido. No se quita. Se ofrece agregar la explicación del cliente, con su firma."],
    tono: ["Diga avances alentadores donde dice que no hubo reducción.", 2, "Parece forma y es contenido: el lector entendería otra cosa."],
  };
  let k = "fecha";
  elige(c.raiz, [["fecha", "Una fecha"], ["orden", "El orden"], ["quitar", "Un cuadro"], ["tono", "Una frase"]], k, (v) => { k = v; pinta(); }, "Pedido");
  const s = svg(c.raiz, "Clase de pedido y respuesta"), nota = dice(c.raiz);
  const pinta = () => {
    const W = s.ancho(), w = (W - 24) / 3, [t, i, d] = K[k], x = 2 + i * (w + 10) + w / 2;
    s.pon(W, 196, rec(2, 2, W - 4, 66, C.poblacion, filete) + parrafo(16, 30, t, W - 34, { w: 600, t: 16 }) + lin([x, 68], [x, 104], C.tinta, 4) + ["Hecho", "Forma", "Contenido"].map((n, j) => rec(2 + j * (w + 10), 104, w, 86, j === i ? C.muestra : C.poblacion, filete) + txt(2 + j * (w + 10) + w / 2, 140, n, { a: "middle", w: 700, t: 16, color: j === i ? "#fff" : C.tinta }) + txt(2 + j * (w + 10) + w / 2, 164, ["se corrige", "se conversa", "no se cambia"][j], { a: "middle", t: 14, color: j === i ? "#fff" : C.tinta })).join(""));
    nota.textContent = d;
  };
  c.dibuja(pinta);
};

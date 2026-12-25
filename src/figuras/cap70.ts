import { fijo, num } from "../comun/numeros";
import { C, casos, circ, cuenta, dato, dice, el, elige, filete, lin, mando, pol, quebrada, rec, svg, txt, type Figura, type P2 } from "./kit";
import { parte } from "./notas";

const pc = (v: number) => `${Math.round(v * 100)} %`;
const uno = (v: number) => Math.round(v * 10) / 10;
const dos = (v: number) => Math.round(v * 100) / 100;
/** Un texto en varias líneas dentro de un ancho. */
const parrafo = (x: number, y: number, t: string, ancho: number, o: Parameters<typeof txt>[3] = {}) => parte(t, Math.max(8, Math.floor(ancho / 8.2))).map((l, i) => txt(x, y + i * 20, l, o)).join("");

/** La gente que hay adentro: la que llegó en las últimas W horas. */
export const leyLittle: Figura = (c) => {
  let l = 20, w = 1.5;
  const s = svg(c.raiz, "Personas dentro de un centro, una por círculo"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const ml = mando(g, { rotulo: "Llegan por hora", letra: "λ", min: 4, max: 60, paso: 1, valor: l, alMover: (v) => { l = v; pinta(); } });
  const mw = mando(g, { rotulo: "Horas que se queda cada una", letra: "W", min: 0.25, max: 3, paso: 0.25, valor: w, formato: (v) => num(v, 2), alMover: (v) => { w = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), n = Math.round(l * w), F = 6, q = (W - 24) / 30, H = F * q + 20;
    s.pon(W, H + 4, rec(2, 2, W - 4, H, C.poblacion, filete) + [...Array(n)].map((_, i) => circ(12 + (Math.floor(i / F) + 0.5) * q, 12 + (i % F + 0.5) * q, q * 0.36, C.muestra)).join(""));
    cuenta(c.raiz, `= ${dato(ml, l)} × ${dato(mw, num(w, 2))} = <b>${num(uno(l * w), 1)}</b>`);
    nota.textContent = `Adentro hay ${n} ${n === 1 ? "persona" : "personas"}: las que llegaron en ${w === 1 ? "la última hora" : w < 1 ? `los últimos ${w * 60} minutos` : `las últimas ${num(w, 2)} horas`}. ${n > 100 ? "Con tanta gente adentro, conviene mirar en qué tramo se queda más." : "No importa en qué orden se las atienda."}`;
  };
  casos([ml, mw], [["El ejemplo", [20, 1.5]], ["Se atiende más rápido", [20, 0.5]], ["Llega el triple", [60, 1.5]]]);
  c.dibuja(pinta);
};

/** La curva de la espera según lo ocupado que esté el servicio. */
export const colas: Figura = (c) => {
  let r = 0.8, m = 10;
  const s = svg(c.raiz, "Espera media según la ocupación del servicio"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const mr = mando(g, { rotulo: "Ocupación", letra: "ρ", min: 0.1, max: 0.95, paso: 0.01, valor: r, formato: pc, alMover: (v) => { r = dos(v); pinta(); } });
  const mm = mando(g, { rotulo: "Minutos por atención", letra: "s", min: 2, max: 30, paso: 1, valor: m, alMover: (v) => { m = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), H = 210, k = r / (1 - r), X = (v: number) => 46 + v * (W - 62), Y = (v: number) => H - 26 - (Math.min(v, 19.4) / 19.4) * (H - 44), V = [...Array(96)].map((_, i) => i / 100), curva = V.map((v): P2 => [X(v), Y(v / (1 - v))]);
    s.pon(W, H, [0, 5, 10, 15].map((v) => lin([X(0), Y(v)], [X(1), Y(v)], C.tinta, v ? 0.8 : 1.8, v ? 'stroke-dasharray="3 6"' : "") + txt(X(0) - 8, Y(v) + 5, v * m, { a: "end", t: 14 })).join("") + txt(4, 14, "minutos de espera", { t: 14, w: 600 }) + quebrada(curva, C.tinta, 4) + lin([X(r), Y(0)], [X(r), Y(k)], C.estimacion, 4) + circ(X(r), Y(k), 9, C.estimacion, filete) + [0, 0.5, 1].map((v) => txt(X(v), H - 6, pc(v), { a: v === 1 ? "end" : "middle", t: 14 })).join(""));
    cuenta(c.raiz, `= ${dato(mr, fijo(r))} / (1 − ${fijo(r)}) × ${dato(mm, m)} = <b>${num(uno(k * m), 1)}</b>`);
    nota.textContent = `Libre el ${pc(1 - r)} del tiempo. Se espera ${num(uno(k * m), 1)} minutos para una atención de ${m}. ${r <= 0.94 ? `Con un punto más de ocupación serían ${num(uno(((r + 0.01) / (0.99 - r)) * m), 1)}.` : "Un poco más de gente y la espera se dispara."}`;
  };
  casos([mr, mm], [["El ejemplo", [0.8, 10]], ["Un poco más de gente", [0.9, 10]], ["Tranquilo", [0.5, 10]]]);
  c.dibuja(pinta);
};

/** Cuatro etapas y su capacidad: sale lo que deja pasar la más chica. */
export const cuelloBotella: Figura = (c) => {
  let a = 1, b = 3;
  const s = svg(c.raiz, "Capacidad por hora de cada etapa de un centro de salud"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const ma = mando(g, { rotulo: "Enfermeras en triaje", min: 1, max: 4, paso: 1, valor: a, alMover: (v) => { a = v; pinta(); } });
  const mb = mando(g, { rotulo: "Médicos en consulta", min: 1, max: 6, paso: 1, valor: b, alMover: (v) => { b = v; pinta(); } });
  const pinta = () => {
    const D: [string, number, number][] = [["Registro", 1, 2], ["Triaje", a, 5], ["Consulta", b, 12], ["Farmacia", 1, 3]], K = D.map(([, p, t]) => (p * 60) / t), k = Math.min(...K), i0 = K.indexOf(k), W = s.ancho(), z = (W - 130) / 48;
    s.pon(W, 4 * 44 + 6, D.map(([t], i) => txt(2, i * 44 + 27, t, { w: 600 }) + rec(82, i * 44 + 6, K[i] * z, 32, K[i] === k ? C.muestra : C.poblacion, filete) + txt(82 + K[i] * z + 10, i * 44 + 28, K[i], { w: 700 })).join("") + lin([82 + k * z, 0], [82 + k * z, 180], C.estimacion, 4));
    const m = i0 === 1 ? ma : i0 === 2 ? mb : null;
    cuenta(c.raiz, `= ${m ? dato(m, D[i0][1]) : D[i0][1]} × 60 / ${D[i0][2]} = <b>${k}</b>`);
    nota.textContent = `Salen como máximo ${k} pacientes por hora, los que deja pasar ${["el registro", "el triaje", "la consulta", "la farmacia"][i0]}. ${K.filter((v) => v === k).length > 1 ? "Hay dos etapas en el límite: hay que mover las dos." : "Más gente en cualquier otra etapa no cambia ese número."}`;
  };
  casos([ma, mb], [["El ejemplo", [1, 3]], ["Un médico más", [1, 4]], ["Una enfermera más", [2, 3]]]);
  c.dibuja(pinta);
};

/** El recorrido en una línea de tiempo: espera en blanco, atención en negro. */
export const caminoUsuario: Figura = (c) => {
  const D: [string, [string, number, number][], string, string][] = [
    ["Permiso de feria", [["Papeles", 1, 0.1], ["Revisión", 6, 0.2], ["Inspección", 9, 0.5], ["Firma", 4, 0.2]], "días", "Un día de trabajo repartido en veintiuno."],
    ["Trabajando el doble de rápido", [["Papeles", 1, 0.05], ["Revisión", 6, 0.1], ["Inspección", 9, 0.25], ["Firma", 4, 0.1]], "días", "Todos corren y se ahorra medio día."],
    ["Dos pasos a la vez", [["Papeles", 1, 0.1], ["Revisión e inspección", 9, 0.5], ["Firma", 4, 0.2]], "días", "Se ahorran seis días y nadie trabaja más rápido."],
    ["Consulta en Malawi", [["Espera y consulta", 108.4, 2.3]], "minutos", "Un adulto en un centro de salud rural: casi dos horas de espera para dos minutos de consulta."],
  ];
  let k = 0;
  elige(c.raiz, D.map(([t], i) => [i, t] as const), k, (v) => { k = v; pinta(); }, "Recorrido");
  const s = svg(c.raiz, "Línea de tiempo con las esperas y las atenciones"), nota = dice(c.raiz);
  const pinta = () => {
    const W = s.ancho(), [, P, u, frase] = D[k], total = P.reduce((a, [, e, t]) => a + e + t, 0), util = P.reduce((a, [, , t]) => a + t, 0), z = (W - 8) / (k === 3 ? total : 21);
    let x = 4;
    s.pon(W, 66 + P.length * 26, P.map(([t, e, a], i) => { const o = rec(x, 4, e * z, 46, C.poblacion, filete) + rec(x + e * z, 4, Math.max(3, a * z), 46, C.muestra); x += (e + a) * z; return o + txt(4, 78 + i * 26, t, { w: 600 }) + txt(W - 4, 78 + i * 26, `espera ${num(e, 1)}, atención ${num(a, 2)}`, { a: "end", t: 14 }); }).join(""));
    nota.textContent = `${num(uno(total), 1)} ${u} en total. En negro, el ${num(uno((util / total) * 100), 1)} % en que alguien atiende. ${frase}`;
  };
  c.dibuja(pinta);
};

/** Personas que hacen falta para el trabajo de un año. */
export const cargaTrabajo: Figura = (c) => {
  let t = 15, a = 0.2;
  const s = svg(c.raiz, "Personas necesarias, con la parte de cada una que se usa"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const mt = mando(g, { rotulo: "Minutos por consulta", min: 5, max: 40, paso: 1, valor: t, alMover: (v) => { t = v; pinta(); } });
  const ma = mando(g, { rotulo: "Tiempo en otras tareas", letra: "a", min: 0, max: 0.5, paso: 0.05, valor: a, formato: pc, alMover: (v) => { a = dos(v); pinta(); } });
  const pinta = () => {
    const h = (8000 * t) / 60 + 600, n = h / (1680 * (1 - a)), W = s.ancho(), q = Math.min(64, (W - 8) / 8), H = 92;
    s.pon(W, H + 26, [...Array(8)].map((_, i) => { const p = Math.max(0, Math.min(1, n - i)); return rec(4 + i * q + 4, 4, q - 8, H, C.poblacion, filete) + (p > 0 ? rec(4 + i * q + 4, 4 + H * (1 - p), q - 8, H * p, i === 0 ? C.muestra : C.estimacion, filete) : ""); }).join("") + txt(8, H + 22, "En negro, la que hay. En azul, lo que falta.", { t: 14 }));
    cuenta(c.raiz, `= (8000 × ${dato(mt, t)} / 60 + 600) / (1680 × (1 − ${dato(ma, fijo(a))})) = <b>${fijo(n)}</b>`);
    nota.textContent = `Hacen falta ${num(uno(n), 1)} enfermeras y hay una. ${n <= 1 ? "Alcanza." : `La que hay cubre el ${pc(1 / n)} del trabajo.`} ${t < 12 ? "Con consultas tan cortas, la cuenta paga una atención apurada." : a > 0.35 ? "Quitar papeleo rinde tanto como contratar." : ""}`;
  };
  casos([mt, ma], [["El ejemplo", [15, 0.2]], ["Mucho papeleo", [15, 0.5]], ["Consultas de 30 minutos", [30, 0.2]]]);
  c.dibuja(pinta);
};

/** Cuántos vienen de los citados, con 20 cupos. */
export const citasPerdidas: Figura = (c) => {
  let n = 22, a = 0.2;
  const s = svg(c.raiz, "Probabilidad de cada número de asistentes con veinte cupos"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const mn = mando(g, { rotulo: "Citas que se dan", letra: "n", min: 20, max: 34, paso: 1, valor: n, alMover: (v) => { n = v; pinta(); } });
  const ma = mando(g, { rotulo: "Falta", letra: "a", min: 0.05, max: 0.4, paso: 0.05, valor: a, formato: pc, alMover: (v) => { a = dos(v); pinta(); } });
  const pinta = () => {
    const P: number[] = [a ** n];
    for (let k = 1; k <= n; k++) P.push((P[k - 1] * (n - k + 1) * (1 - a)) / (k * a));
    const W = s.ancho(), H = 180, lo = 8, z = (W - 8) / (34 - lo + 1), mx = Math.max(...P), X = (k: number) => 4 + (k - lo) * z, sobra = P.slice(21).reduce((x, y) => x + y, 0);
    s.pon(W, H + 40, P.map((p, k) => k < lo ? "" : rec(X(k) + 1, H - (p / mx) * (H - 34), z - 2, (p / mx) * (H - 34), k > 20 ? C.muestra : C.poblacion, p > 0.0005 ? filete : "")).join("") + lin([4, H], [W - 4, H], C.tinta, 1.8) + lin([X(21), 6], [X(21), H], C.estimacion, 4) + txt(X(21) - 8, 18, "20 cupos", { a: "end", w: 600 }) + [10, 15, 20, 25, 30].map((k) => txt(X(k) + z / 2, H + 18, k, { a: "middle", t: 14 })).join("") + txt(W / 2, H + 36, "personas que vienen", { a: "middle", t: 14 }));
    cuenta(c.raiz, `= ${dato(mn, n)} × (1 − ${dato(ma, fijo(a))}) = <b>${num(uno(n * (1 - a)), 1)}</b>`);
    nota.textContent = `Vienen ${num(uno(n * (1 - a)), 1)} en promedio. En negro, los días con más gente que cupos: ${sobra < 0.01 ? "casi nunca" : `${Math.round(sobra * 100)} de cada 100`}. ${n * (1 - a) < 17 ? "Se pierden varios cupos casi todos los días." : sobra > 0.35 ? "Se aprovecha todo y se espera seguido." : ""}`;
  };
  casos([mn, ma], [["El ejemplo", [22, 0.2]], ["Sin citas de más", [20, 0.2]], ["Lleno en promedio", [25, 0.2]]]);
  c.dibuja(pinta);
};

/** La frontera entre dos centros y un tercero que se compara con ella. */
export const compararCentros: Figura = (c) => {
  let x = 4, y = 3;
  const N: P2 = [8, 2], S: P2 = [5, 6], s = svg(c.raiz, "Consultas y vacunas por trabajador, con la frontera de los mejores"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const mx = mando(g, { rotulo: "Consultas de Este", min: 1, max: 9, paso: 0.5, valor: x, formato: (v) => num(v, 1), alMover: (v) => { x = v; pinta(); } });
  const my = mando(g, { rotulo: "Vacunas de Este", min: 0.5, max: 7, paso: 0.5, valor: y, formato: (v) => num(v, 1), alMover: (v) => { y = v; pinta(); } });
  const pinta = () => {
    // Recta por Norte y Sur: 4x + 3y = 38. El borde es lo primero que toca el rayo: esa recta, 8 consultas o 6 vacunas.
    const t = Math.min(38 / (4 * x + 3 * y), N[0] / x, S[1] / y), b: P2 = [t * x, t * y], e = 1 / t, W = s.ancho(), H = 244, k = Math.min((W - 60) / 10, (H - 34) / 7.6), X = (v: number) => 40 + v * k, Y = (v: number) => H - 28 - v * k, p = (q: P2): P2 => [X(q[0]), Y(q[1])];
    s.pon(W, H, pol([p([0, 0]), p([0, 6]), p(S), p(N), p([8, 0])], C.claro) + lin(p([0, 0]), p([9.8, 0]), C.tinta, 1.8) + lin(p([0, 0]), p([0, 6.9]), C.tinta, 1.8) + quebrada([p([0, 6]), p(S), p(N), p([8, 0])], C.estimacion, 5) + lin(p([0, 0]), p(e > 1 ? [x, y] : b), C.tinta, 2.4, 'stroke-dasharray="6 5"') + circ(...p(b), 6, C.estimacion, filete) + circ(...p(N), 8, C.poblacion, filete) + txt(X(8) + 12, Y(2) + 5, "Norte", { w: 600 }) + circ(...p(S), 8, C.poblacion, filete) + txt(X(5) + 8, Y(6) - 10, "Sur", { w: 600 }) + circ(X(x), Y(y), 9, C.muestra, filete) + txt(X(x) + 12, Y(y) + 20, "Este", { w: 700 }) + [2, 4, 6, 8].map((v) => txt(X(v), H - 10, v, { a: "middle", t: 14 })).join("") + [2, 4, 6].map((v) => txt(X(0) - 8, Y(v) + 5, v, { a: "end", t: 14 })).join("") + txt(4, 14, "vacunas", { t: 14, w: 600 }) + txt(W - 4, H - 10, W < 420 ? "consultas" : "consultas por trabajador", { a: "end", t: 14, w: 600 }));
    cuenta(c.raiz, `= ${dato(mx, num(x, 1))} / ${fijo(b[0])} = <b>${fijo(e)}</b>`);
    nota.textContent = e > 1.0001 ? "Este logra más que cualquier mezcla de los otros dos: ahora el borde lo pone él, y los demás se comparan con él." : e > 0.995 ? "Está en el borde: nadie de esta lista logra más con lo mismo." : `Con su mezcla, el borde está en ${num(uno(b[0]), 1)} consultas y ${num(uno(b[1]), 1)} vacunas. Este llega al ${pc(e)}.`;
  };
  casos([mx, my], [["El ejemplo", [4, 3]], ["Pocas vacunas", [6, 1]], ["En el borde", [6.5, 4]]]);
  c.dibuja(pinta);
};

/** Las causas ordenadas por su peso y lo que se atiende con las primeras. */
export const arbolProblemas: Figura = (c) => {
  let k = 2;
  const D: [string, number][] = [["Horario de trabajo", 54], ["Con quién dejar a los hijos", 36], ["El local queda lejos", 18], ["No le interesó", 12]];
  const s = svg(c.raiz, "Madres que dejaron el taller según su causa principal"), nota = dice(c.raiz);
  mando(c.raiz, { rotulo: "Causas que se atienden", min: 1, max: 4, paso: 1, valor: k, alMover: (v) => { k = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), z = (W - 64) / 54, n = D.slice(0, k).reduce((a, [, v]) => a + v, 0);
    s.pon(W, 4 * 54 + 4, D.map(([t, v], i) => txt(2, i * 54 + 17, t, { w: 600 }) + rec(4, i * 54 + 24, v * z, 24, i < k ? C.muestra : C.poblacion, filete) + txt(v * z + 14, i * 54 + 42, v, { w: 700 })).join(""));
    cuenta(c.raiz, `= ${D.slice(0, k).length > 1 ? `(${D.slice(0, k).map(([, v]) => v).join(" + ")})` : D[0][1]} / 120 = <b>${fijo(n / 120)}</b>`);
    nota.textContent = `De 120 madres que dejaron el taller, ${n} lo hicieron por ${k === 1 ? "la primera causa" : k === 4 ? "alguna de las cuatro" : `las ${k === 2 ? "dos" : "tres"} primeras`}: el ${pc(n / 120)}. ${k < 4 ? `Atender la siguiente agrega ${D[k][1]}.` : "La última aporta poco, y era la que el equipo creía más importante."}`;
  };
  c.dibuja(pinta);
};

/** Las partes de una organización, con lo que se pregunta y lo que se ve. */
export const diagnosticoOrganizacion: Figura = (c) => {
  const D: [string, string, string, string][] = [["Desempeño", "¿Logra lo que se propuso, y a qué costo?", "En 9 de 12 clases no se usa el método", "Es lo que hay que explicar"], ["Capacidad", "¿Sabe y puede hacerlo?", "Los docentes lo explican bien", "Está: otro taller no hace falta"], ["Motivación", "¿Qué se premia de verdad?", "La supervisión solo revisa cuadernos", "Cambiar la pauta de supervisión"], ["Entorno", "¿Qué reglas de afuera pesan?", "La norma fija 40 temas por año", "Acordar qué temas se dejan"]];
  let k = 2;
  elige(c.raiz, D.map(([t], i) => [i, t] as const), k, (v) => { k = v; pinta(); }, "Parte que se revisa");
  const s = svg(c.raiz, "Una parte de la organización: pregunta, lo que se vio y lo que sugiere"), nota = dice(c.raiz);
  const pinta = () => {
    const W = s.ancho(), [, q, v, r] = D[k], caja = (y: number, h: number, col: string, rot: string, t: string, tinta: string) => rec(4, y, W - 8, h, col, filete) + txt(18, y + 24, rot, { w: 700, color: tinta, t: 14 }) + parrafo(18, y + 48, t, W - 40, { color: tinta, w: 600 });
    s.pon(W, 252, caja(2, 74, C.poblacion, "Pregunta", q, C.tinta) + lin([W / 2, 76], [W / 2, 88], C.tinta, 4) + caja(88, 74, C.poblacion, "Lo que se vio", v, C.tinta) + lin([W / 2, 162], [W / 2, 174], C.tinta, 4) + caja(174, 76, C.muestra, "Lo que sugiere", r, "#fff"));
    nota.textContent = "La red de colegios del ejemplo. Pedían una cuarta capacitación, y lo que falla no es lo que saben los docentes.";
  };
  c.dibuja(pinta);
};

/** Cuatro ciclos: lo que se esperaba, lo que pasó y lo que se decidió. */
export const cicloMejora: Figura = (c) => {
  const D: [string, string, number, number, number, string, string][] = [["Ciclo 1", "Llamadas contestadas, de 10 citas", 8, 5, 10, "", "Tres números estaban mal. Se confirmará el teléfono al dar la cita."], ["Ciclo 2", "Llamadas contestadas, de 20 citas", 16, 17, 20, "", "Se cumplió. Se amplía a un turno."], ["Ciclo 3", "Faltas en un turno, antes 20 %", 12, 13, 20, " %", "Cerca de lo esperado. Se amplía al centro."], ["Ciclo 4", "Faltas en el centro, antes 20 %", 12, 14, 20, " %", "Se mantiene tres meses. Se deja fijo y se lleva a otro centro."]];
  let k = 0;
  elige(c.raiz, D.map(([t], i) => [i, t] as const), k, (v) => { k = v; pinta(); }, "Ciclo");
  const s = svg(c.raiz, "Lo que se esperaba y lo que pasó en cada ciclo"), nota = dice(c.raiz);
  const pinta = () => {
    const W = s.ancho(), [, t, e, r, tope, u, d] = D[k], z = (W - 90) / tope;
    s.pon(W, 162, txt(2, 17, t, { w: 700 }) + ([["Se esperaba", e, C.poblacion], ["Pasó", r, C.muestra]] as [string, number, string][]).map(([n, v, col], i) => txt(2, 50 + i * 62, n, { w: 600, t: 14 }) + rec(4, 58 + i * 62, v * z, 30, col, filete) + txt(v * z + 14, 79 + i * 62, `${v}${u}`, { w: 700 })).join(""));
    nota.textContent = `${d} ${k === 0 ? "Falló en diez citas, no en cuarenta centros." : k === 3 ? "Falta comparar con centros sin llamadas." : ""}`;
  };
  c.dibuja(pinta);
};

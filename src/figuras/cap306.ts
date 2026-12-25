import { fijo, num } from "../comun/numeros";
import { C, casos, circ, cuenta, dato, dice, el, filete, lin, mando, pol, rec, svg, txt, type Figura, type P2 } from "./kit";

const dos = (v: number) => Math.round(v * 100) / 100;
const miles = (v: number) => { const t = String(Math.round(Math.abs(v))); return (v < 0 ? "−" : "") + (t.length > 4 ? t.replace(/\B(?=(\d{3})+$)/g, " ") : t); };
/** Barras una debajo de otra, con su rótulo encima. Lo que pasa del tope llena la barra. */
const barras = (W: number, D: [string, number, string][], tope: number) => D.map(([n, v, col], i) => txt(4, i * 56 + 17, n, { w: 600 }) + rec(4, i * 56 + 25, (Math.max(0, Math.min(v, tope)) / tope) * (W - 8), 24, col, filete)).join("");
/** Área de la normal hasta z, por suma de trapecios. */
const area = (z: number) => { const n = 400, h = (z + 6) / n; let s = 0; for (let i = 0; i <= n; i++) s += (i === 0 || i === n ? 0.5 : 1) * Math.exp(-((-6 + i * h) ** 2) / 2); return (s * h) / Math.sqrt(2 * Math.PI); };

/** La curva de los alumnos sin tutor, y el alumno del medio con tutor. */
export const politicaTutoria: Figura = (c) => {
  let d = 0.37;
  const s = svg(c.raiz, "Alumnos sin tutor y lugar del alumno del medio con tutor"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const md = mando(G, { rotulo: "Efecto, en desviaciones", letra: "d", min: 0, max: 1, paso: 0.01, valor: d, formato: (v) => fijo(v), alMover: (v) => { d = dos(v); pinta(); } });
  const pinta = () => {
    const W = s.ancho(), X = (v: number) => W / 2 + (v / 3) * (W / 2 - 8), Y = (v: number) => 160 - 140 * Math.exp(-(v * v) / 2), p = area(d);
    const curva = (a: number, b: number): P2[] => [[X(a), 160], ...[...Array(61)].map((_, i): P2 => { const v = a + ((b - a) * i) / 60; return [X(v), Y(v)]; }), [X(b), 160]];
    s.pon(W, 190, pol(curva(-3, 3), C.poblacion, filete) + pol(curva(-3, d), C.estimacion, filete) + lin([X(0), 160], [X(0), Y(0)], C.poblacion, 2, 'stroke-dasharray="6 5"') + circ(X(d), 160, 8, C.muestra) + txt(X(0) - 8, 184, "sin tutor", { a: "end", t: 14 }) + txt(X(d) + (d < 0.1 ? 8 : 4), 184, "con tutor", { t: 14 }));
    cuenta(c.raiz, `= Φ(${dato(md, fijo(d))}) = <b>${num(p, 2)}</b>`);
    nota.textContent = d === 0 ? "Sin efecto, el alumno del medio sigue en el medio: supera a 50 de cada 100." : `En azul, los alumnos sin tutor que quedan por debajo: ${num(100 * p, 0)} de cada 100.`;
  };
  casos([md], [["La revisión", [0.37]], ["Supuesto prudente", [0.15]], ["Sin efecto", [0]]]);
  c.dibuja(pinta);
};

/** Cuánto sube la probabilidad de ganar el bono al esforzarse. */
export const politicaBonoDocente: Figura = (c) => {
  let b = 3000, p = 21, q = 20;
  const s = svg(c.raiz, "Probabilidad de ganar el bono con y sin más esfuerzo"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const mb = mando(G, { rotulo: "Bono, en soles", letra: "b", min: 500, max: 5000, paso: 500, valor: b, alMover: (v) => { b = v; pinta(); } });
  const mp = mando(G, { rotulo: "Probabilidad si se esfuerza", letra: "p", min: 0, max: 100, paso: 1, valor: p, formato: (v) => `${v} %`, alMover: (v) => { p = v; pinta(); } });
  const mq = mando(G, { rotulo: "Probabilidad si no", letra: "q", min: 0, max: 100, paso: 1, valor: q, formato: (v) => `${v} %`, alMover: (v) => { q = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), v = (b * (p - q)) / 100;
    s.pon(W, 116, barras(W, [[`Con más esfuerzo: ${p} %`, 100, C.poblacion], [`Sin más esfuerzo: ${q} %`, 100, C.poblacion]], 100) + rec(4, 25, (p / 100) * (W - 8), 24, C.estimacion, filete) + rec(4, 81, (q / 100) * (W - 8), 24, C.muestra, filete));
    cuenta(c.raiz, `= ${dato(mb, miles(b))} × (${dato(mp, num(p / 100, 2))} − ${dato(mq, num(q / 100, 2))}) = <b>${miles(v)}</b>`);
    nota.textContent = p === q ? "Esforzarse no cambia nada: el bono es un premio, no un motivo." : p < q ? "Aquí el esfuerzo bajaría la probabilidad: revisa los datos." : `El esfuerzo sube la probabilidad ${p - q} ${p - q === 1 ? "punto" : "puntos"}. Vale ${miles(v).replace(/ /g, "\u00a0")} soles, aunque el bono sea de ${miles(b).replace(/ /g, "\u00a0")}.`;
  };
  casos([mb, mp, mq], [["Bono al colegio", [3000, 21, 20]], ["Bono propio", [1000, 60, 30]], ["Colegio muy abajo", [2500, 2, 1]]]);
  c.dibuja(pinta);
};

/** El costo por niño, partido en puesto, vacunas y regalo. */
export const politicaVacuna: Figura = (c) => {
  let A = 600, n = 10, v = 5;
  const s = svg(c.raiz, "Costo por niño vacunado"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const ma = mando(G, { rotulo: "Costo de abrir el puesto", letra: "A", min: 100, max: 1000, paso: 50, valor: A, alMover: (x) => { A = x; pinta(); } });
  const mn = mando(G, { rotulo: "Niños que vienen", letra: "n", min: 5, max: 40, paso: 1, valor: n, alMover: (x) => { n = x; pinta(); } });
  const mv = mando(G, { rotulo: "Vacunas y regalo de cada niño", letra: "v", min: 5, max: 25, paso: 1, valor: v, alMover: (x) => { v = x; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), k = A / n, t = k + v, tope = Math.max(70, t), u = (W - 8) / tope;
    s.pon(W, 92, txt(4, 17, `Cada niño cuesta ${num(t, 1)} soles`, { w: 600 }) + rec(4, 25, k * u, 30, C.poblacion, filete) + rec(4 + k * u, 25, v * u, 30, C.estimacion, filete) + txt(4, 78, `puesto: ${num(k, 1)}`, { t: 14 }) + txt(W - 4, 78, `en azul, vacunas y regalo: ${v}`, { t: 14, a: "end" }));
    cuenta(c.raiz, `= ${dato(ma, A)} / ${dato(mn, n)} + ${dato(mv, v)} = <b>${num(t, 2)}</b>`);
    nota.textContent = `Abrir el puesto cuesta lo mismo con uno o con cuarenta niños. ${n >= 20 ? "Con tantos niños, ese gasto se reparte." : "Con pocos niños, cada uno carga con una parte grande."}`;
  };
  casos([ma, mn, mv], [["Sin regalo", [600, 10, 5]], ["Con regalo", [600, 24, 12]], ["Puesto lleno", [600, 40, 5]]]);
  c.dibuja(pinta);
};

/** Agentes alrededor de una casa. */
export const politicaCelular: Figura = (c) => {
  let b = 1.2, k = 3;
  const s = svg(c.raiz, "Agentes de dinero móvil a menos de un kilómetro de una casa"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const mb = mando(G, { rotulo: "Por ciento por agente", letra: "b", min: 0, max: 3, paso: 0.1, valor: b, formato: (v) => num(v, 1), alMover: (v) => { b = Math.round(v * 10) / 10; pinta(); } });
  const mk = mando(G, { rotulo: "Agentes nuevos", letra: "k", min: 0, max: 8, paso: 1, valor: k, alMover: (v) => { k = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), x = W / 2, y = 100;
    s.pon(W, 200, circ(x, y, 92, C.poblacion, filete) + pol([[x - 14, y + 12], [x - 14, y - 4], [x, y - 18], [x + 14, y - 4], [x + 14, y + 12]], C.muestra) + [...Array(k)].map((_, i) => { const a = 2.4 * i + 0.6, r = 42 + 9 * (i % 4) + 8; return circ(x + r * Math.cos(a), y + r * Math.sin(a), 9, C.estimacion, filete); }).join("") + txt(x + 100, 24, "1 km", { t: 14 }));
    cuenta(c.raiz, `= ${dato(mb, num(b, 1))} × ${dato(mk, k)} = <b>${num(b * k, 1)}</b>`);
    nota.textContent = k === 0 ? "Sin agentes nuevos cerca de la casa, nada cambia." : `Con ${k === 1 ? "un agente nuevo" : `${k} agentes nuevos`} cerca, el consumo de ese hogar subiría ${num(b * k, 1)} %.`;
  };
  casos([mb, mk], [["Tres agentes", [1.2, 3]], ["Como en Kenia", [1.2, 5]], ["Ninguno", [1.2, 0]]]);
  c.dibuja(pinta);
};

/** Choques antes y después, con cámara y sin ella. */
export const politicaRadar: Figura = (c) => {
  let d = 48, k = 80;
  const s = svg(c.raiz, "Choques antes y después, en vías con cámara y sin cámara"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const md = mando(G, { rotulo: "Después, con cámara", min: 10, max: 100, paso: 1, valor: d, alMover: (v) => { d = v; pinta(); } });
  const mk = mando(G, { rotulo: "Después, sin cámara", min: 40, max: 130, paso: 1, valor: k, alMover: (v) => { k = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), e = 1 - d / 80 / (k / 100), u = (W - 8) / 130, espera = 80 * (k / 100);
    s.pon(W, 172, barras(W, [["Con cámara, antes: 80", 80, C.poblacion], [`Con cámara, después: ${d}`, d, C.estimacion], [`Sin cámara: de 100 a ${k}`, k, C.muestra]], 130) + lin([4 + espera * u, 78], [4 + espera * u, 108], C.real, 4));
    cuenta(c.raiz, `= 1 − (${dato(md, d)} / 80) / (${dato(mk, k)} / 100) = <b>${fijo(e)}</b>`);
    nota.textContent = `La línea roja marca lo que se esperaba sin cámara, ${num(espera, 0)}. ${Math.abs(e) < 0.005 ? "La cámara no cambió nada." : e > 0 ? `La cámara bajó los choques ${num(100 * e, 0)} %.` : `Con cámara hubo ${num(-100 * e, 0)} % más de lo esperado.`}`;
  };
  casos([md, mk], [["Ejemplo", [48, 80]], ["Bajó solo", [64, 80]], ["Sin baja general", [48, 100]]]);
  c.dibuja(pinta);
};

/** Consumo y recaudación al subir el impuesto. */
export const politicaTabaco: Figura = (c) => {
  let T = 14, r = 0.7;
  const s = svg(c.raiz, "Cajetillas vendidas y recaudación, antes y después"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const mt = mando(G, { rotulo: "Impuesto por cajetilla", letra: "T", min: 10, max: 18, paso: 0.5, valor: T, formato: (v) => num(v, 1), alMover: (v) => { T = Math.round(v * 2) / 2; pinta(); } });
  const mr = mando(G, { rotulo: "Baja por cada 1 % de precio", min: 0, max: 1.6, paso: 0.1, valor: r, formato: (v) => num(v, 1), alMover: (v) => { r = Math.round(v * 10) / 10; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), sube = ((T - 10) / 20) * 100, Q = 100 - r * sube, R = T * Q;
    s.pon(W, 172, barras(W, [[`Cajetillas: ${num(Q, 1)} millones, eran 100`, Q * 14, C.poblacion], ["Recaudación antes: 1000 millones", 1000, C.muestra], [`Recaudación ahora: ${num(R, 0)} millones`, R, C.estimacion]], 1800));
    cuenta(c.raiz, `= ${dato(mt, num(T, 1))} × (100 − ${dato(mr, num(r, 1))} × ${num(sube, 1)}) = <b>${num(R, 0)}</b>`);
    nota.textContent = T === 10 ? "Es el punto de partida: 100 millones de cajetillas a 20 soles, con 10 de impuesto." : `El precio sube ${num(sube, 1)} % y se fuma ${num(100 - Q, 1)} % menos. Se recauda ${R >= 1000 ? `${num((R - 1000) / 10, 0)} % más.` : `${num((1000 - R) / 10, 0)} % menos.`}`;
  };
  casos([mt, mr], [["Ejemplo", [14, 0.7]], ["Responden mucho", [14, 1.6]], ["Subida grande", [18, 0.7]]]);
  c.dibuja(pinta);
};

/** Trabajadores de ganadores y perdedores del sorteo. */
export const politicaConcurso: Figura = (c) => {
  let g = 9, p = 3, X = 50;
  const s = svg(c.raiz, "Trabajadores por ganador y por perdedor del sorteo"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const mx = mando(G, { rotulo: "Premio, en miles", letra: "C", min: 10, max: 80, paso: 5, valor: X, alMover: (v) => { X = v; pinta(); } });
  const mg = mando(G, { rotulo: "Trabajadores si ganó", min: 0, max: 12, paso: 1, valor: g, alMover: (v) => { g = v; pinta(); } });
  const mp = mando(G, { rotulo: "Trabajadores si perdió", min: 0, max: 12, paso: 1, valor: p, alMover: (v) => { p = v; pinta(); } });
  const persona = (x: number, y: number, col: string) => circ(x, y, 6, col, filete) + rec(x - 8, y + 8, 16, 18, col, filete);
  const pinta = () => {
    const W = s.ancho(), z = (W - 8) / 12, k = g - p;
    s.pon(W, 134, txt(4, 17, "Ganó el sorteo", { w: 600 }) + [...Array(g)].map((_, i) => persona(4 + (i + 0.5) * z, 34, i >= p ? C.estimacion : C.poblacion)).join("") + txt(4, 83, "No lo ganó", { w: 600 }) + [...Array(p)].map((_, i) => persona(4 + (i + 0.5) * z, 100, C.poblacion)).join(""));
    cuenta(c.raiz, k > 0 ? `= ${dato(mx, miles(X * 1000))} / (${dato(mg, g)} − ${dato(mp, p)}) = <b>${miles((X * 1000) / k)}</b>` : `= 0 = <b>0</b>`);
    nota.textContent = k > 0 ? `En azul, ${k === 1 ? "el puesto que no habría" : `los ${k} puestos que no habría`} sin el premio.` : k === 0 ? "El premio no creó puestos: habría los mismos sin él." : "Quienes perdieron el sorteo tienen más trabajadores.";
  };
  casos([mx, mg, mp], [["Ejemplo", [50, 9, 3]], ["Casi iguales", [50, 4, 3]], ["Sin efecto", [50, 3, 3]]]);
  c.dibuja(pinta);
};

/** Dos distancias entre lo que se espera de hijos e hijas. */
export const politicaAlcaldesa: Figura = (c) => {
  let g = 20, h = 15;
  const s = svg(c.raiz, "Padres que quieren que termine la secundaria su hijo y su hija"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const mg = mando(G, { rotulo: "Distancia sin jefa", letra: "g", min: 5, max: 50, paso: 1, valor: g, alMover: (v) => { g = v; pinta(); } });
  const mh = mando(G, { rotulo: "Distancia con jefa", letra: "h", min: 0, max: 50, paso: 1, valor: h, alMover: (v) => { h = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), X = (v: number) => 14 + (v / 100) * (W - 28), k = (g - h) / g;
    const fila = (y: number, n: string, d: number) => txt(4, y - 16, n, { w: 600 }) + lin([X(0), y], [X(100), y], C.tinta, 1.5) + lin([X(70 - d), y], [X(70), y], C.estimacion, 6) + circ(X(70 - d), y, 8, C.poblacion, filete) + circ(X(70), y, 8, C.muestra);
    s.pon(W, 150, fila(36, `Sin jefa: ${g} puntos`, g) + fila(100, `Con jefa: ${h} puntos`, h) + txt(X(0), 142, "0 %", { t: 14 }) + txt(X(100), 142, "100 %", { a: "end", t: 14 }));
    cuenta(c.raiz, `= (${dato(mg, g)} − ${dato(mh, h)}) / ${g} = <b>${fijo(k)}</b>`);
    nota.textContent = `Punto negro, para el hijo. Punto blanco, para la hija. ${k === 0 ? "La distancia no cambió." : k < 0 ? "La distancia creció." : `Se cerró ${num(100 * k, 0)} % de la distancia, ${g - h === 1 ? "un punto" : `${g - h} puntos`}.`}`;
  };
  casos([mg, mh], [["Ejemplo", [20, 15]], ["Se cierra", [20, 0]], ["Distancia grande", [50, 38]]]);
  c.dibuja(pinta);
};

/** El salto en la fecha de corte, en el resultado y en el permiso. */
export const politicaPermiso: Figura = (c) => {
  let a = 24, p = 60;
  const s = svg(c.raiz, "Consumo y permisos según la fecha de llegada"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const ma = mando(G, { rotulo: "Salto del consumo", letra: "a", min: 0, max: 40, paso: 1, valor: a, formato: (v) => `${v} %`, alMover: (v) => { a = v; pinta(); } });
  const mp = mando(G, { rotulo: "Salto del permiso, en puntos", letra: "p", min: 20, max: 100, paso: 5, valor: p, alMover: (v) => { p = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), m = W / 2, panel = (y: number, n: string, izq: number, der: number) => txt(4, y + 14, n, { w: 600 }) + rec(4, y + 22, W - 8, 74, C.poblacion, filete) + lin([4, y + 88 - izq * 56], [m, y + 84 - izq * 56], C.estimacion, 5) + lin([m, y + 88 - der * 56], [W - 4, y + 84 - der * 56], C.muestra, 5) + lin([m, y + 22], [m, y + 96], C.real, 3);
    s.pon(W, 238, panel(0, "Consumo", 0.2 + a / 50, 0.2) + panel(110, "Tienen permiso", Math.min(1, 0.05 + (p / 100) * 0.95), 0.05) + txt(4, 228, "llegó antes", { t: 14 }) + txt(m, 228, "cierre", { a: "middle", t: 14 }) + txt(W - 4, 228, "llegó después", { a: "end", t: 14 }));
    cuenta(c.raiz, `= ${dato(ma, a)} / ${dato(mp, num(p / 100, 2))} = <b>${num(a / (p / 100), 1)}</b>`);
    nota.textContent = a === 0 ? "Sin salto en el consumo no hay efecto que repartir." : `El salto de ${a} % se debe a ${p === 100 ? "todos los que llegaron antes" : `los ${p} de cada 100 que cambian de situación`}. En ellos el consumo sube ${num(a / (p / 100), 0)} %.`;
  };
  casos([ma, mp], [["Ejemplo", [24, 60]], ["Todos lo sacan", [24, 100]], ["Pocos lo sacan", [24, 30]]]);
  c.dibuja(pinta);
};

/** Mil alumnas: los embarazos que habría y los que se evitan. */
export const politicaRiesgo: Figura = (c) => {
  let b = 5.4, r = 28;
  const s = svg(c.raiz, "Mil alumnas, con los embarazos que habría y los evitados"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const mb = mando(G, { rotulo: "Embarazos sin la sesión", letra: "b", min: 1, max: 20, paso: 0.2, valor: b, formato: (v) => `${num(v, 1)} %`, alMover: (v) => { b = Math.round(v * 10) / 10; pinta(); } });
  const mr = mando(G, { rotulo: "Parte que se evita", letra: "r", min: 0, max: 60, paso: 1, valor: r, formato: (v) => `${v} %`, alMover: (v) => { r = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), q = 50, z = (W - 8) / q, h = Math.min(z, 9), n = Math.round(b * 10), e = (n * r) / 100, k = Math.round(e);
    s.pon(W, 20 * h + 8, [...Array(1000)].map((_, i) => rec(4 + (i % q) * z + z * 0.12, 4 + Math.floor(i / q) * h + h * 0.12, z * 0.76, h * 0.76, i < k ? C.estimacion : i < n ? C.muestra : C.poblacion)).join(""));
    cuenta(c.raiz, `= 1000 × ${dato(mb, num(b / 100, 3))} × ${dato(mr, num(r / 100, 2))} = <b>${num(e, 1)}</b>`);
    nota.textContent = `Cada cuadro es una alumna. De ${n} embarazos esperados se ${k === 1 ? "evita uno" : `evitan ${k}`}, en azul. Los demás, en negro, ocurren igual.`;
  };
  casos([mb, mr], [["Kenia", [5.4, 28]], ["Más embarazos", [12, 28]], ["Curso oficial", [5.4, 0]]]);
  c.dibuja(pinta);
};

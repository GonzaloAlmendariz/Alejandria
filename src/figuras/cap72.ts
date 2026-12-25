import { fijo, num, Phi } from "../comun/numeros";
import { C, casos, circ, cuenta, dato, dice, el, elige, filete, lin, mando, quebrada, rec, svg, txt, type Figura, type P2 } from "./kit";
import { parte } from "./notas";

const pc = (v: number) => `${Math.round(v * 100)} %`;
const uno = (v: number) => Math.round(v * 10) / 10;
const dos = (v: number) => Math.round(v * 100) / 100;
const miles = (v: number) => { const t = String(Math.round(Math.abs(v))); return (v < 0 ? "−" : "") + (t.length > 4 ? t.replace(/\B(?=(\d{3})+$)/g, " ") : t); };
const signo = (v: number, d = 1) => (v < 0 ? "−" : "") + num(Math.abs(v), d);
const cn = (html: string, v: number) => (v < 0 ? `(${html})` : html);
/** Un texto en varias líneas dentro de un ancho, y cuántas ocupó. */
const parrafo = (x: number, y: number, t: string, ancho: number, o: Parameters<typeof txt>[3] = {}): [string, number] => { const L = parte(t, Math.max(8, Math.floor(ancho / 8.2))); return [L.map((l, i) => txt(x, y + i * 20, l, o)).join(""), L.length]; };
/** Cajas una debajo de otra, unidas por una línea: rótulo y texto. La última va en negro. */
const pasos = (W: number, P: [string, string][], negra = true) => {
  let y = 2, s = "";
  P.forEach(([r, t], i) => {
    const n = negra && i === P.length - 1, [d, k] = parrafo(18, y + 48, t, W - 40, { w: 600, color: n ? "#fff" : C.tinta }), h = 36 + k * 20 + 8;
    if (i) s += lin([W / 2, y - 12], [W / 2, y], C.tinta, 4);
    s += rec(4, y, W - 8, h, n ? C.muestra : C.poblacion, filete) + txt(18, y + 24, r, { w: 700, t: 14, color: n ? "#fff" : C.tinta }) + d; y += h + 12;
  });
  return [s, y - 8] as const;
};

/** Lo que cobra un programa según lo que logró y el error de la medición. */
export const pagoResultados: Figura = (c) => {
  let m = 5, ee = 4, real = 0;
  const s = svg(c.raiz, "Campana de la mejora medida, con la parte que cobra"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const mm = mando(g, { rotulo: "Meta, en puntos", letra: "m", min: 1, max: 15, paso: 1, valor: m, alMover: (v) => { m = v; pinta(); } });
  const me = mando(g, { rotulo: "Error estándar", min: 1, max: 8, paso: 0.5, valor: ee, formato: (v) => num(v, 1), alMover: (v) => { ee = v; pinta(); } });
  const mr = mando(g, { rotulo: "Mejora verdadera", letra: "θ", min: 0, max: 15, paso: 1, valor: real, alMover: (v) => { real = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), H = 180, X = (v: number) => 4 + ((v + 12) / 40) * (W - 8), z = (v: number) => (v - real) / ee, Y = (v: number) => H - 28 - (H - 56) * Math.exp(-(z(v) ** 2) / 2), V = [...Array(201)].map((_, i) => -12 + i * 0.2), cobra = Phi((real - m) / ee);
    const area = V.filter((v) => v >= m).map((v): P2 => [X(v), Y(v)]);
    s.pon(W, H + 14, `<polygon points="${[[X(m), H - 28] as P2, [X(m), Y(m)] as P2, ...area, [X(28), H - 28] as P2].map((p) => p.map((v) => v.toFixed(1)).join(",")).join(" ")}" fill="${C.estimacion}"/>` + quebrada(V.map((v): P2 => [X(v), Y(v)]), C.tinta, 4) + lin([4, H - 28], [W - 4, H - 28], C.tinta, 1.8) + lin([X(m), 20], [X(m), H - 28], C.tinta, 3) + txt(X(m) + 6, 16, "cobra", { w: 700 }) + [-10, 0, 10, 20].map((v) => txt(X(v), H - 8, signo(v, 0), { a: "middle", t: 14 })).join("") + txt(W / 2, H + 10, "mejora medida, en puntos", { a: "middle", t: 14 }));
    cuenta(c.raiz, `= Φ((${dato(mr, real)} − ${dato(mm, m)}) / ${dato(me, num(ee, 1))}) = <b>${fijo(cobra)}</b>`);
    nota.textContent = real === 0 ? `Un programa que no logra nada cobra ${Math.round(cobra * 100)} de cada 100 veces, por el error de la medición.` : real === m ? "Logró justo la meta y cobra la mitad de las veces." : `Logró ${real} puntos y la meta es ${m}. Cobra ${Math.round(cobra * 100)} de cada 100 veces.`;
  };
  casos([mm, me, mr], [["No logra nada", [5, 4, 0]], ["Logra la meta", [5, 4, 5]], ["Muestra grande", [5, 2, 0]]]);
  c.dibuja(pinta);
};

/** Un supuesto: qué tan probable es que falle y cuánto importa. */
export const evaluacionDiseno: Figura = (c) => {
  let p = 0.5, i = 0.9;
  const O: [string, number, number][] = [["electricidad", 0.6, 1], ["que no se pierdan", 0.8, 0.5]];
  const s = svg(c.raiz, "Supuestos según la probabilidad de que fallen y su importancia"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const mp = mando(g, { rotulo: "Uso en clase, probabilidad", letra: "p", min: 0, max: 1, paso: 0.05, valor: p, formato: (v) => fijo(v), alMover: (v) => { p = dos(v); pinta(); } });
  const mi = mando(g, { rotulo: "Importancia", min: 0, max: 1, paso: 0.05, valor: i, formato: (v) => fijo(v), alMover: (v) => { i = dos(v); pinta(); } });
  const pinta = () => {
    const W = s.ancho(), H = 250, X = (v: number) => 14 + v * (W - 40), Y = (v: number) => H - 36 - (v / 1.12) * (H - 66), r = (1 - p) * i, orden = [...O.map(([n, a, b]) => [n, (1 - a) * b] as [string, number]), ["uso en clase", r] as [string, number]].sort((a, b) => b[1] - a[1]);
    const pt = (n: string, a: number, b: number, col: string) => circ(X(1 - a), Y(b), 9, col, filete) + (X(1 - a) > W * 0.55 ? txt(X(1 - a) - 15, Y(b) + 5, n, { a: "end", w: 600 }) : txt(X(1 - a) + 15, Y(b) + 5, n, { w: 600 }));
    s.pon(W, H, rec(X(0), Y(1.12), X(1) - X(0), Y(0) - Y(1.12), C.poblacion, filete) + rec(X(0), Y(i), X(1 - p) - X(0), Y(0) - Y(i), C.claro) + O.map(([n, a, b]) => pt(n, a, b, C.poblacion)).join("") + pt("uso en clase", p, i, C.estimacion) + txt(X(0), 16, "más importante ↑", { t: 14, w: 600 }) + txt(X(1), H - 12, "más probable que falle →", { a: "end", t: 14, w: 600 }));
    cuenta(c.raiz, `= (1 − ${dato(mp, fijo(p))}) × ${dato(mi, fijo(i))} = <b>${fijo(r)}</b>`);
    nota.textContent = `El área azul es el riesgo de que no se usen en clase. Se comprueba primero ${orden[0][0] === "uso en clase" ? "ese supuesto" : orden[0][0] === "electricidad" ? "el de la electricidad" : "el de las pérdidas"}, que tiene ${fijo(orden[0][1])}.`;
  };
  casos([mp, mi], [["El ejemplo", [0.5, 0.9]], ["Ya se comprobó", [0.95, 0.9]], ["Falla y no importa", [0.2, 0.1]]]);
  c.dibuja(pinta);
};

/** Probabilidad de ver un problema al menos una vez en n visitas. */
export const evaluacionRapida: Figura = (c) => {
  let p = 0.3, n = 10;
  const s = svg(c.raiz, "Probabilidad de encontrar el problema según el número de visitas"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const mp = mando(g, { rotulo: "Centros con el problema", letra: "p", min: 0.01, max: 0.6, paso: 0.01, valor: p, formato: pc, alMover: (v) => { p = dos(v); pinta(); } });
  const mn = mando(g, { rotulo: "Visitas", letra: "n", min: 1, max: 30, paso: 1, valor: n, alMover: (v) => { n = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), H = 200, X = (v: number) => 48 + (v / 30) * (W - 62), Y = (v: number) => H - 42 - v * (H - 62), f = (v: number) => 1 - (1 - p) ** v, r = f(n);
    s.pon(W, H, [0, 0.5, 1].map((v) => lin([X(0), Y(v)], [X(30), Y(v)], C.tinta, v ? 0.8 : 1.8, v ? 'stroke-dasharray="3 6"' : "") + txt(X(0) - 6, Y(v) + 5, pc(v), { a: "end", t: 14 })).join("") + quebrada([...Array(31)].map((_, i): P2 => [X(i), Y(f(i))]), C.tinta, 4) + lin([X(n), Y(0)], [X(n), Y(r)], C.estimacion, 4) + circ(X(n), Y(r), 9, C.estimacion, filete) + [0, 10, 20, 30].map((v) => txt(X(v), H - 22, v, { a: v === 30 ? "end" : "middle", t: 14 })).join("") + txt(X(15), H - 4, "visitas", { a: "middle", t: 14 }));
    cuenta(c.raiz, `= 1 − (1 − ${dato(mp, fijo(p))})<sup>${dato(mn, n)}</sup> = <b>${fijo(r)}</b>`);
    nota.textContent = `Con ${n} ${n === 1 ? "visita" : "visitas"} al azar hay ${Math.round(r * 100)} % de probabilidad de ver el problema al menos una vez. ${r > 0.9 ? "Es difícil que se escape." : p < 0.05 ? "Un problema raro casi siempre se escapa, aunque sea grave." : "Que no aparezca no prueba que no exista."}`;
  };
  casos([mp, mn], [["Frecuente", [0.3, 10]], ["Uno de cada diez", [0.1, 10]], ["Raro", [0.02, 10]]]);
  c.dibuja(pinta);
};

/** Las cuatro decisiones del registro. */
export const evaluacionDesarrollo: Figura = (c) => {
  const D: [string, string, string, string][] = [["Marzo", "De 40 que vienen al taller quedan 12", "Llamar a quienes dejaron de venir", "El programa todavía es solo un taller."], ["Abril", "19 de 28 trabajan a esa hora", "Pasar el taller a la noche", "El dato vino de una llamada, no de una encuesta."], ["Junio", "Siguen 22 y piden ayuda con trámites", "Un tutor para cada diez", "Esperaban que siguieran 25. Se escribió antes."], ["Septiembre", "Se matricularon 16", "Dejarlo fijo y escribir una guía", "Ya no cambia. Ahora se puede medir su efecto."]];
  let k = 0;
  elige(c.raiz, D.map(([t], i) => [i, t] as const), k, (v) => { k = v; pinta(); }, "Mes");
  const s = svg(c.raiz, "Lo que se vio y lo que se decidió en el mes elegido"), nota = dice(c.raiz);
  const pinta = () => {
    const W = s.ancho(), z = (W - 8) / 4, [d, h] = pasos(W, [["Lo que se vio", D[k][1]], ["Lo que se decidió", D[k][2]]]);
    s.pon(W, h + 34, d + lin([4 + z / 2, h + 18], [4 + 3.5 * z, h + 18], C.tinta, 4) + D.map((_, i) => circ(4 + (i + 0.5) * z, h + 18, 10, i < k ? C.muestra : i === k ? C.estimacion : C.poblacion, filete)).join(""));
    nota.textContent = D[k][3];
  };
  c.dibuja(pinta);
};

/** Los cinco tiempos, con el caso de los comités de agua. */
export const sistematizacion: Figura = (c) => {
  const D: [string, string, string][] = [["Partida", "Quienes estuvieron y qué registros quedan", "Actas de cinco comités, dos técnicos y tres dirigentes"], ["Preguntas", "Para qué, qué experiencia y qué aspecto", "Cómo se sostuvieron los comités de agua"], ["Lo vivido", "Los hechos en orden, sin interpretar todavía", "Dos comités fijaron la cuota en asamblea y siguen. En tres la fijó el proyecto y se deshicieron"], ["Reflexión", "Por qué pasó lo que pasó", "La cuota que se acuerda se siente propia. ¿O sigue uno porque el técnico volvía?"], ["Llegada", "Lo aprendido, para que otro lo use", "Acordar la cuota antes de la obra y tener dos personas por cargo"]];
  let k = 1;
  elige(c.raiz, D.map(([t], i) => [i, t] as const), k, (v) => { k = v; pinta(); }, "Tiempo");
  const s = svg(c.raiz, "Un tiempo de la sistematización con su ejemplo"), nota = dice(c.raiz);
  const pinta = () => {
    const W = s.ancho(), [d, h] = pasos(W, [["Qué se hace", D[k][1]], ["En los comités de agua", D[k][2]]]);
    s.pon(W, h, d);
    nota.textContent = ["Sin registros ni protagonistas, sale una historia armada desde los informes.", "El eje es un aspecto. Todo el proyecto no se termina nunca.", "Primero los hechos. La explicación viene después.", "La duda se deja escrita y se pregunta.", "Dice qué hacer el lunes, no que la participación es importante."][k];
  };
  c.dibuja(pinta);
};

/** Los actores según su poder y su posición. */
export const mapaActores: Figura = (c) => {
  let a = 3, b = -2;
  const F: [string, number, number][] = [["Alcalde", 3, 2], ["Bodegueros", 2, 1], ["Vecinos", 1, 1], ["Policía", 2, 0]];
  const s = svg(c.raiz, "Actores según su posición y su poder"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const ma = mando(g, { rotulo: "Poder de los ambulantes", min: 1, max: 3, paso: 1, valor: a, alMover: (v) => { a = v; pinta(); } });
  const mb = mando(g, { rotulo: "Su posición", min: -2, max: 2, paso: 1, valor: b, formato: (v) => signo(v, 0), alMover: (v) => { b = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), z = (W - 8) / 5, X = (v: number) => 4 + (v + 2.5) * z, Y = (v: number) => 24 + (3 - v) * 66 + 30, t = 9 + a * b, T: [string, number, number, string][] = [...F.map(([n, q, r]) => [n, q, r, C.poblacion] as [string, number, number, string]), ["Ambulantes", a, b, C.estimacion]], veces = new Map<string, number>();
    s.pon(W, 262, txt(4, 14, "más poder ↑", { t: 14, w: 600 }) + [3, 2, 1].map((v) => lin([4, Y(v) + 33], [W - 4, Y(v) + 33], C.tinta, v === 1 ? 1.8 : 0.8)).join("") + lin([X(0) - z / 2, 24], [X(0) - z / 2, 222], C.tinta, 0.8) + lin([X(0) + z / 2, 24], [X(0) + z / 2, 222], C.tinta, 0.8) + T.map(([n, q, r, col]) => { const k = `${q},${r}`, i = veces.get(k) ?? 0; veces.set(k, i + 1); const y = Y(q) - 14 + i * 30, e = r === 2 ? "end" : r === -2 ? "start" : "middle"; return circ(r === 2 ? W - 16 : r === -2 ? 16 : X(r), y - 4, 7, col, filete) + txt(r === 2 ? W - 6 : r === -2 ? 6 : X(r), y + 17, n, { a: e, t: 14, w: col === C.estimacion ? 700 : 600 }); }).join("") + txt(4, 244, "en contra", { t: 14 }) + txt(X(0), 244, "sin decidir", { a: "middle", t: 14 }) + txt(W - 4, 244, "a favor", { a: "end", t: 14 }));
    cuenta(c.raiz, `= 6 + 2 + 1 + 0 + ${dato(ma, a)} × ${cn(dato(mb, signo(b, 0)), b)} = <b>${signo(t, 0)}</b>`);
    nota.textContent = `El apoyo neto es ${signo(t, 0)}. ${a === 3 && b < 0 ? "Aun así, un solo grupo con mucho poder puede frenar la ordenanza." : b < 0 ? "Se oponen, con menos fuerza para frenarla. Pueden ser los que más pierden." : b === 0 ? "Ya no se oponen. Falta cumplir lo que se les ofreció." : "Ahora apoyan. Falta preguntar por los que no están en la asociación."}`;
  };
  casos([ma, mb], [["El ejemplo", [3, -2]], ["Con local y sin cobro", [3, 0]], ["Sin organización", [1, -2]]]);
  c.dibuja(pinta);
};

/** Una ronda: quienes aprueban, quienes no y quienes se fueron. */
export const delphi: Figura = (c) => {
  let a = 12, r = 16;
  const s = svg(c.raiz, "Veinte especialistas: quienes puntúan alto, quienes no y quienes no respondieron"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const ma = mando(g, { rotulo: "Puntúan 6 o 7", min: 0, max: 20, paso: 1, valor: a, alMover: (v) => { a = v; if (r < a) { r = a; mr.pon(r); } pinta(); } });
  const mr = mando(g, { rotulo: "Responden en la ronda", min: 5, max: 20, paso: 1, valor: r, alMover: (v) => { r = v; if (a > r) { a = r; ma.pon(a); } pinta(); } });
  const pinta = () => {
    const W = s.ancho(), q = Math.min((W - 8) / 10, 48), t = a / r;
    s.pon(W, 2 * q + 66, [...Array(20)].map((_, i) => circ(4 + ((i % 10) + 0.5) * q, 4 + (Math.floor(i / 10) + 0.5) * q, q * 0.38, i < a ? C.muestra : i < r ? C.poblacion : "none", i < r ? filete : `stroke="${C.tinta}" stroke-width="1.6" stroke-dasharray="3 4"`)).join("") + rec(4, 2 * q + 18, W - 8, 20, C.poblacion, filete) + rec(4, 2 * q + 18, (W - 8) * t, 20, C.estimacion, filete) + lin([4 + (W - 8) * 0.75, 2 * q + 12], [4 + (W - 8) * 0.75, 2 * q + 44], C.tinta, 4) + txt(4 + (W - 8) * 0.75, 2 * q + 60, "regla: 75 %", { a: "middle", t: 14, w: 600 }));
    cuenta(c.raiz, `= ${dato(ma, a)} / ${dato(mr, r)} = <b>${fijo(t)}</b>`);
    nota.textContent = `En negro, quienes puntúan alto. En blanco, quienes no${r < 20 ? `. Con línea punteada, ${20 - r === 1 ? "quien ya no respondió" : `los ${20 - r} que ya no respondieron`}` : ""}. ${t >= 0.75 ? (a < 15 ? `Se aprueba con ${a} de los 20 que empezaron. Hay que mirar quiénes se fueron.` : "Se aprueba.") : "No llega a la regla. El desacuerdo también se informa."}`;
  };
  casos([ma, mr], [["Ronda 1", [12, 20]], ["Ronda 2", [12, 16]], ["Acuerdo claro", [18, 20]]]);
  c.dibuja(pinta);
};

/** El mismo dinero en cada nivel. */
export const rastreoGasto: Figura = (c) => {
  let a = 0.9, b = 0.5;
  const s = svg(c.raiz, "Dinero que llega a cada nivel, en miles de soles"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const ma = mando(g, { rotulo: "Pasa la región", min: 0.1, max: 1, paso: 0.05, valor: a, formato: pc, alMover: (v) => { a = dos(v); pinta(); } });
  const mb = mando(g, { rotulo: "Pasa el distrito", min: 0.1, max: 1, paso: 0.05, valor: b, formato: pc, alMover: (v) => { b = dos(v); pinta(); } });
  const pinta = () => {
    const W = s.ancho(), D: [string, number, number][] = [["Sale del ministerio", 1000, 1000], ["Sale de la región", 1000 * a, 1000], ["Llega a las escuelas", 1000 * a * b, 1000 * a]], z = (W - 8) / 1000;
    s.pon(W, 3 * 58, D.map(([n, v, antes], i) => txt(4, i * 58 + 17, `${n}: ${miles(v)}`, { w: 600 }) + (antes > v ? rec(4, i * 58 + 25, antes * z, 26, C.poblacion, filete) : "") + rec(4, i * 58 + 25, v * z, 26, i === 2 ? C.estimacion : C.muestra, filete)).join(""));
    cuenta(c.raiz, `= ${dato(ma, fijo(a))} × ${dato(mb, fijo(b))} = <b>${fijo(a * b)}</b>`);
    const q = 1000 * (1 - a), d = 1000 * a * (1 - b);
    nota.textContent = `En blanco, lo que no pasó. De cada 100 soles llegan ${num(uno(a * b * 100), 1)}. ${q + d < 1 ? "Llega todo lo que salió." : `La mayor parte de lo que falta se queda en ${q > d ? "la región" : "el distrito"}. Hay que preguntar en qué se usó.`}`;
  };
  casos([ma, mb], [["El ejemplo", [0.9, 0.5]], ["Se queda en la región", [0.4, 0.95]], ["Llega casi todo", [0.95, 0.95]]]);
  c.dibuja(pinta);
};

/** El costo de tres exigencias, y lo que pasa al cambiar una. */
export const costoTramite: Figura = (c) => {
  let h = 3, v = 15, n = 40;
  const s = svg(c.raiz, "Costo al año de una exigencia, en tiempo y en gastos"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const mh = mando(g, { rotulo: "Horas por vez", min: 0, max: 8, paso: 0.5, valor: h, formato: (x) => num(x, 1), alMover: (x) => { h = x; pinta(); } });
  const mv = mando(g, { rotulo: "Valor de una hora, en soles", min: 5, max: 50, paso: 5, valor: v, alMover: (x) => { v = x; pinta(); } });
  const mn = mando(g, { rotulo: "Miles de veces al año", min: 5, max: 200, paso: 5, valor: n, alMover: (x) => { n = x; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), una = h * v + 20, t = una * n * 1000, tope = Math.max(10e6, t), z = (W - 8) / tope, a = h * v * n * 1000 * z, b = 20 * n * 1000 * z;
    s.pon(W, 112, txt(4, 17, "Costo al año, en soles", { w: 600 }) + rec(4, 26, W - 8, 40, C.poblacion, filete) + (a > 0 ? rec(4, 26, a, 40, C.muestra, filete) : "") + rec(4 + a, 26, b, 40, C.estimacion, filete) + txt(4, 88, "0", { t: 14 }) + txt(W - 4, 88, `${num(uno(tope / 1e6), 1)} millones`, { a: "end", t: 14 }) + txt(4, 108, "En negro, tiempo. En azul, tasa y pasaje.", { t: 14 }));
    cuenta(c.raiz, `= (${dato(mh, num(h, 1))} × ${dato(mv, v)} + 20) × ${dato(mn, n)} 000 = <b>${miles(t)}</b>`);
    nota.textContent = `Una vez cuesta ${num(una, 1)} soles. Repetido ${n} 000 veces, ${num(dos(t / 1e6), 2)} millones al año. ${h === 0 ? "Aunque no tome tiempo, queda la tasa." : h * v < 20 ? "Pesa más la tasa que el tiempo." : "Pesa más el tiempo que la tasa."}`;
  };
  casos([mh, mv, mn], [["El ejemplo", [3, 15, 40]], ["Por internet", [0.5, 15, 40]], ["En todo el país", [3, 15, 200]]]);
  c.dibuja(pinta);
};

/** El neto de una norma según cuántos la cumplen, frente a no hacer nada y a otra salida. */
export const impactoRegulatorio: Figura = (c) => {
  let q = 0.4, k = 30;
  const s = svg(c.raiz, "Beneficio neto de la norma según el cumplimiento, junto a otras dos opciones"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const mq = mando(g, { rotulo: "Cumplen la norma", min: 0, max: 1, paso: 0.05, valor: q, formato: pc, alMover: (v) => { q = dos(v); pinta(); } });
  const mk = mando(g, { rotulo: "Costo, en millones", min: 5, max: 50, paso: 5, valor: k, alMover: (v) => { k = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), H = 230, X = (v: number) => 44 + v * (W - 58), Y = (v: number) => 24 + ((60 - v) / 110) * (H - 64), t = 60 * q - k;
    s.pon(W, H, [-40, 0, 40].map((v) => txt(X(0) - 6, Y(v) + 5, signo(v, 0), { a: "end", t: 14 })).join("") + lin([X(0), Y(0)], [X(1), Y(0)], C.tinta, 2.4) + txt(X(1), Y(0) + 18, "no hacer nada", { a: "end", t: 14, w: 600 }) + lin([X(0), Y(12)], [X(1), Y(12)], C.tinta, 2, 'stroke-dasharray="6 5"') + txt(X(0) + 4, Y(12) - 7, "iluminar los cruces", { t: 14, w: 600 }) + lin([X(0), Y(-k)], [X(1), Y(60 - k)], C.estimacion, 4) + circ(X(q), Y(t), 9, C.estimacion, filete) + txt(4, 14, "neto, en millones", { t: 14, w: 600 }) + [0, 0.5, 1].map((v) => txt(X(v), H - 22, pc(v), { a: v === 1 ? "end" : "middle", t: 14 })).join("") + txt(X(0.5), H - 4, "cumplen", { a: "middle", t: 14 }));
    cuenta(c.raiz, `= 60 × ${dato(mq, fijo(q))} − ${dato(mk, k)} = <b>${signo(t, 0)}</b>`);
    nota.textContent = `El chaleco, en azul, ${t > 0 ? `gana ${num(uno(t), 1)} millones` : t < 0 ? `pierde ${num(uno(-t), 1)} millones` : "ni gana ni pierde"} frente a no hacer nada. ${t > 12 ? "Le gana también a iluminar los cruces." : k >= 60 ? "" : `Para superar a la iluminación tendría que cumplir más del ${Math.round(((k + 12) / 60) * 100)} %.`}`;
  };
  casos([mq, mk], [["El ejemplo", [0.4, 30]], ["Con fiscalización", [0.8, 40]], ["Todos cumplen", [1, 30]]]);
  c.dibuja(pinta);
};

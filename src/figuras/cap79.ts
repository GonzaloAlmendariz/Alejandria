import { fijo, num } from "../comun/numeros";
import { C, casos, circ, cuenta, dato, dice, el, filete, lin, mando, rec, svg, txt, type Figura } from "./kit";

const pc = (v: number) => `${Math.round(v * 100)} %`;
const dos = (v: number) => Math.round(v * 100) / 100;
const uno = (v: number) => Math.round(v * 10) / 10;
/** Barras una debajo de otra, con su rótulo encima. Lo que pasa del tope llena la barra. */
const barras = (W: number, D: [string, number, string][], tope: number) => D.map(([n, v, col], i) => txt(4, i * 56 + 17, n, { w: 600 }) + rec(4, i * 56 + 25, (Math.max(0, Math.min(v, tope)) / tope) * (W - 8), 24, col, filete)).join("");
/** Cien cosas en cinco filas, con un color para cada una. */
const cien = (W: number, color: (i: number) => string) => { const z = (W - 8) / 20; return [...Array(100)].map((_, i) => rec(4 + (i % 20) * z + z * 0.08, Math.floor(i / 20) * z + z * 0.08 + 2, z * 0.84, z * 0.84, color(i), filete)).join(""); };
const alto = (W: number) => (W - 8) / 4 + 6;

/** Puestos por tramo de sueldo, antes y después de subir el mínimo. */
export const politicaSalario: Figura = (c) => {
  let a = 2.1, b = 1.8;
  const s = svg(c.raiz, "Puestos por tramo de sueldo, con el nuevo mínimo marcado"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const ma = mando(G, { rotulo: "Aparecen encima, en %", letra: "a", min: 0, max: 3, paso: 0.1, valor: a, formato: (v) => num(v, 1), alMover: (v) => { a = uno(v); pinta(); } });
  const mb = mando(G, { rotulo: "Desaparecen debajo, en %", letra: "b", min: 0, max: 3, paso: 0.1, valor: b, formato: (v) => num(v, 1), alMover: (v) => { b = uno(v); pinta(); } });
  const pinta = () => {
    const W = s.ancho(), w = (W - 8) / 6, base = [2, 3, 3.5, 4, 4.5, 4], u = 20, y0 = 150, d = uno(a - b);
    const X = (i: number) => 4 + i * w + w * 0.08;
    s.pon(W, 176, base.map((v, i) => {
      const quita = i === 1 ? b : 0, pone = i === 2 ? a : 0;
      return rec(X(i), y0 - (v - quita) * u, w * 0.84, (v - quita) * u, C.muestra, filete) + (quita ? rec(X(i), y0 - v * u, w * 0.84, quita * u, C.poblacion, filete) : "") + (pone ? rec(X(i), y0 - (v + pone) * u, w * 0.84, pone * u, C.estimacion, filete) : "");
    }).join("") + lin([4 + 2 * w, 20], [4 + 2 * w, y0 + 6], C.tinta, 2.5) + txt(4 + 2 * w - 6, 32, "nuevo mínimo", { a: "end", t: 14, w: 600 }) + txt(4, 171, "sueldo bajo", { t: 14 }) + txt(W - 4, 171, "sueldo alto", { a: "end", t: 14 }));
    cuenta(c.raiz, `= ${dato(ma, num(a, 1))} − ${dato(mb, num(b, 1))} = <b>${num(d, 1)}</b>`);
    nota.textContent = `En blanco, los puestos que desaparecen debajo. En azul, los que aparecen encima. ${d === 0 ? "Se compensan: los mismos puestos pagan más." : d > 0 ? `Hay ${num(d, 1)} % más de puestos.` : `Se pierde ${num(-d, 1)} % de los puestos.`}`;
  };
  casos([ma, mb], [["Estados Unidos", [2.1, 1.8]], ["Se pierden todos", [0, 1.8]], ["Nadie cumple", [0, 0]]]);
  c.dibuja(pinta);
};

/** Del impuesto al precio y del precio a la venta. */
export const politicaBebidas: Figura = (c) => {
  let t = 10, p = 0.82;
  const s = svg(c.raiz, "Impuesto, alza del precio y baja de ventas"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const mt = mando(G, { rotulo: "Impuesto, en % del precio", letra: "t", min: 0, max: 25, paso: 1, valor: t, alMover: (v) => { t = v; pinta(); } });
  const mp = mando(G, { rotulo: "Pasa al precio", letra: "p", min: 0, max: 1, paso: 0.01, valor: p, formato: pc, alMover: (v) => { p = dos(v); pinta(); } });
  const pinta = () => {
    const W = s.ancho(), x = t * p, y = x * 1.59;
    s.pon(W, 168, barras(W, [[`Impuesto: ${t} %`, t, C.muestra], [`El precio sube: ${num(uno(x), 1)} %`, x, C.poblacion], [`Las ventas bajan: ${num(uno(y), 1)} %`, y, C.estimacion]], 40));
    cuenta(c.raiz, `= ${dato(mt, t)} × ${dato(mp, fijo(p))} × 1.59 = <b>${num(uno(y), 1)}</b>`);
    nota.textContent = y === 0 ? "Si el precio no se mueve, quien compra no se entera." : p < 0.5 ? "La empresa absorbe más de la mitad del impuesto, y las ventas casi no cambian." : `Cada 1 % que sube el precio baja las ventas 1.59 %. ${t > 15 ? "Con impuestos tan grandes la cuenta es menos segura." : ""}`;
  };
  casos([mt, mp], [["Impuesto de 10 %", [10, 0.82]], ["La empresa absorbe", [10, 0.3]], ["Impuesto de 20 %", [20, 0.82]]]);
  c.dibuja(pinta);
};

/** Lo que baja con sello y lo que vuelve sin él. */
export const politicaOctogonos: Figura = (c) => {
  let x = 33, b = 49;
  const s = svg(c.raiz, "Calorías que dejan de comprarse con sello y las que vuelven sin sello"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const ms = mando(G, { rotulo: "Suben sin sello, en calorías", letra: "s", min: 0, max: 80, paso: 1, valor: x, alMover: (v) => { x = v; pinta(); } });
  const mb = mando(G, { rotulo: "Bajan con sello, en calorías", letra: "b", min: 5, max: 80, paso: 1, valor: b, alMover: (v) => { b = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), u = (W - 8) / 80, r = x / b;
    s.pon(W, 112, txt(4, 17, `Bajan con sello: ${b}`, { w: 600 }) + rec(4, 25, b * u, 24, C.muestra, filete) + txt(4, 73, `Vuelven sin sello: ${x}`, { w: 600 }) + rec(4, 81, b * u, 24, C.poblacion, filete) + rec(4, 81, x * u, 24, C.estimacion, filete));
    cuenta(c.raiz, `= ${dato(ms, x)} / ${dato(mb, b)} = <b>${fijo(r)}</b>`);
    nota.textContent = x < b ? `En blanco, lo que no volvió: ${b - x} calorías menos por persona al día. ${x === 0 ? "Nada se reemplazó." : `Se reemplazó ${pc(r)}.`}` : x === b ? "Se reemplazó todo. En total se compra lo mismo." : `Se compró más que antes: ${x - b} calorías de sobra.`;
  };
  casos([ms, mb], [["Chile", [33, 49]], ["Nada se reemplaza", [0, 49]], ["Todo se reemplaza", [49, 49]]]);
  c.dibuja(pinta);
};

/** El ingreso promedio como área: cuántas trabajan por cuánto ganan. */
export const politicaBus: Figura = (c) => {
  let q = 0.7, w = 1200;
  const s = svg(c.raiz, "Ingreso promedio como área: parte que trabaja por ingreso de quien trabaja"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const mq = mando(G, { rotulo: "Trabaja", letra: "q", min: 0.3, max: 1, paso: 0.05, valor: q, formato: pc, alMover: (v) => { q = dos(v); pinta(); } });
  const mw = mando(G, { rotulo: "Gana quien trabaja, en soles", letra: "w", min: 600, max: 2000, paso: 50, valor: w, alMover: (v) => { w = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), A = W - 8, h = (v: number) => (130 * v) / 2000, y0 = 140, P = Math.round(q * w);
    s.pon(W, 166, rec(4, y0 - h(w), q * A, h(w), C.estimacion, filete) + `<rect x="4" y="${y0 - h(1200)}" width="${0.6 * A}" height="${h(1200)}" fill="none" stroke="${C.tinta}" stroke-width="2.5" stroke-dasharray="7 5"/>` + lin([4, y0], [W - 4, y0], C.tinta, 1.5) + txt(4, 160, "trabajan", { t: 14 }) + txt(W - 4, 160, "todas las mujeres", { a: "end", t: 14 }));
    cuenta(c.raiz, `= ${dato(mq, fijo(q))} × ${dato(mw, w)} = <b>${P}</b>`);
    nota.textContent = `La línea cortada es lo de antes: trabaja el 60 % con 1200, y el promedio es 720. ${P === 720 ? "El promedio no cambió." : q !== 0.6 && w === 1200 ? "Ahora cambió solo cuántas trabajan. El sueldo es el mismo." : q === 0.6 ? "Ahora cambió solo el sueldo. Trabajan las mismas." : "Ahora cambiaron las dos cosas."}`;
  };
  casos([mq, mw], [["Entran más", [0.7, 1200]], ["Mejor sueldo", [0.6, 1400]], ["Las dos cosas", [0.7, 1400]]]);
  c.dibuja(pinta);
};

/** El piso de una casa en cuadros y lo que cambia el programa. */
export const politicaPiso: Figura = (c) => {
  let f = 0.27, E = 78;
  const s = svg(c.raiz, "Piso de la casa en cien cuadros: ya tenía cemento, lo pone el programa o sigue de tierra"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const mf = mando(G, { rotulo: "Parte del piso que cambia", letra: "f", min: 0, max: 1, paso: 0.01, valor: f, formato: pc, alMover: (v) => { f = dos(v); pinta(); } });
  const mE = mando(G, { rotulo: "Efecto de cambiarlo todo, en %", letra: "E", min: 0, max: 90, paso: 1, valor: E, alMover: (v) => { E = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), n = Math.round(100 * f), x = f * E;
    s.pon(W, alto(W), cien(W, (i) => (i < n ? C.estimacion : C.poblacion)));
    cuenta(c.raiz, `= ${dato(mf, fijo(f))} × ${dato(mE, E)} = <b>${num(uno(x), 1)}</b>`);
    nota.textContent = `En azul, la parte del piso que pasa de tierra a cemento. ${x === 0 ? "No hay cambio que esperar." : f === 1 ? `Con todo el piso, el problema baja ${E} %.` : `El problema baja ${num(uno(x), 1)} %, no ${E} %.`}`;
  };
  casos([mf, mE], [["Parásitos", [0.27, 78]], ["Diarrea", [0.27, 49]], ["Casa toda de tierra", [1, 78]]]);
  c.dibuja(pinta);
};

/** Cien viviendas entregadas. */
export const politicaVivienda: Figura = (c) => {
  let n = 0.34, a = 0.32;
  const s = svg(c.raiz, "Cien viviendas entregadas: siguen ahí, se fueron o nunca se mudaron"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const mn = mando(G, { rotulo: "Nunca se mudó", letra: "n", min: 0, max: 0.5, paso: 0.01, valor: n, formato: pc, alMover: (v) => { n = dos(v); pinta(); } });
  const ma = mando(G, { rotulo: "Se mudó y se fue", letra: "a", min: 0, max: 0.45, paso: 0.01, valor: a, formato: pc, alMover: (v) => { a = dos(v); pinta(); } });
  const pinta = () => {
    const W = s.ancho(), q = dos(1 - n - a), k = Math.round(100 * q), f = Math.round(100 * a);
    s.pon(W, alto(W), cien(W, (i) => (i < k ? C.estimacion : i < k + f ? C.muestra : C.poblacion)));
    cuenta(c.raiz, `= 1 − ${dato(mn, fijo(n))} − ${dato(ma, fijo(a))} = <b>${fijo(q)}</b>`);
    nota.textContent = `De 100 casas, en ${k} sigue quien la ganó, en azul. En negro, ${f} familias que se fueron. En blanco, ${100 - k - f} que nunca llegaron. ${q < 0.99 ? `Cada casa que sigue ocupada cuesta ${num(uno(1 / q), 1)} veces su precio.` : ""}`;
  };
  casos([mn, ma], [["India", [0.34, 0.32]], ["Cerca del trabajo", [0.05, 0.1]], ["Se mudan y vuelven", [0.05, 0.45]]]);
  c.dibuja(pinta);
};

/** Lo que suben las casas y lo que cuesta la obra, con años de mantenimiento. */
export const politicaPistas: Figura = (c) => {
  let B = 12.3, y = 0;
  const s = svg(c.raiz, "Aumento de valor de las casas y costo de la obra"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const mB = mando(G, { rotulo: "Suben las casas, en millones", letra: "B", min: 0, max: 20, paso: 0.1, valor: B, formato: (v) => num(v, 1), alMover: (v) => { B = uno(v); pinta(); } });
  const my = mando(G, { rotulo: "Años de mantenimiento", min: 0, max: 20, paso: 1, valor: y, alMover: (v) => { y = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), k = uno(11.3 * (1 + 0.015 * y)), r = B / k, u = (W - 8) / 20;
    s.pon(W, 112, txt(4, 17, `Suben las casas: ${num(B, 1)}`, { w: 600 }) + rec(4, 25, B * u, 24, C.estimacion, filete) + txt(4, 73, `Cuesta: ${num(k, 1)}`, { w: 600 }) + rec(4, 81, 11.3 * u, 24, C.muestra, filete) + (k > 11.3 ? rec(4 + 11.3 * u, 81, (k - 11.3) * u, 24, C.poblacion, filete) : ""));
    cuenta(c.raiz, `= ${dato(mB, num(B, 1))} / ${dato(my, num(k, 1))} = <b>${fijo(r)}</b>`);
    nota.textContent = `En negro, la obra. ${y ? `En blanco, ${y === 1 ? "un año" : `${y} años`} de mantenimiento. ` : "Todavía sin mantenimiento. "}${r > 1.005 ? "Las casas suben más de lo que cuesta." : r < 0.995 ? "Las casas suben menos de lo que cuesta." : "Queda a la par."}`;
  };
  casos([mB, my], [["Solo la obra", [12.3, 0]], ["Con diez años", [12.3, 10]], ["Todas las calles a la vez", [6, 10]]]);
  c.dibuja(pinta);
};

/** Los años de estudio que se agregan y lo que rinden. */
export const politicaInicial: Figura = (c) => {
  let x = 0.48, r = 4.2;
  const s = svg(c.raiz, "Años de estudio con y sin aulas de inicial"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const ms = mando(G, { rotulo: "Años que se agregan", letra: "s", min: 0, max: 2, paso: 0.01, valor: x, formato: (v) => fijo(v), alMover: (v) => { x = dos(v); pinta(); } });
  const mr = mando(G, { rotulo: "Rinde cada año, en %", letra: "r", min: 0, max: 12, paso: 0.1, valor: r, formato: (v) => num(v, 1), alMover: (v) => { r = uno(v); pinta(); } });
  const pinta = () => {
    const W = s.ancho(), z = (W - 8) / 12, v = x * r;
    s.pon(W, 74, [...Array(12)].map((_, i) => { const f = Math.max(0, Math.min(1, 9.4 + x - i)), g = Math.max(0, Math.min(1, 9.4 - i)); return rec(4 + i * z + 1.5, 6, z - 3, 34, C.poblacion, filete) + (f > 0 ? rec(4 + i * z + 1.5, 6, f * (z - 3), 34, C.estimacion, filete) : "") + (g > 0 ? rec(4 + i * z + 1.5, 6, g * (z - 3), 34, C.muestra, filete) : ""); }).join("") + txt(4, 62, "1 año", { t: 14 }) + txt(W - 4, 62, "12 años de estudio", { a: "end", t: 14 }));
    cuenta(c.raiz, `= ${dato(ms, fijo(x))} × ${dato(mr, num(r, 1))} = <b>${num(uno(v), 1)}</b>`);
    nota.textContent = v === 0 ? "Sin años de más, o si no rinden nada, el sueldo no cambia." : `En negro, 9.4 años de estudio sin el programa. En azul, lo que se agrega. El sueldo sube ${num(uno(v), 1)} % durante toda la vida de trabajo.`;
  };
  casos([ms, mr], [["Argentina", [0.48, 4.2]], ["Cada año rinde la mitad", [0.48, 2.1]], ["Un año entero", [1, 4.2]]]);
  c.dibuja(pinta);
};

/** Los alumnos por aula según la regla de cuarenta. */
export const politicaAula: Figura = (c) => {
  let n = 84;
  const s = svg(c.raiz, "Alumnos por aula según los alumnos del grado, con un máximo de cuarenta"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const mn = mando(G, { rotulo: "Alumnos del grado", letra: "n", min: 10, max: 160, paso: 1, valor: n, alMover: (v) => { n = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), k = Math.ceil(n / 40), m = n / k, X = (v: number) => 34 + ((v - 1) / 159) * (W - 46), Y = (v: number) => 138 - v * 3;
    const tramos = [1, 2, 3, 4].map((j) => { const a = (j - 1) * 40 + 1, b = j * 40; return lin([X(a), Y(a / j)], [X(b), Y(40)], C.tinta, 3); }).join("");
    s.pon(W, 182, lin([34, 138], [W - 8, 138], C.tinta, 1.5) + lin([34, Y(40)], [W - 8, Y(40)], C.tinta, 1) + txt(28, Y(40) + 5, "40", { a: "end", t: 14 }) + txt(28, 143, "0", { a: "end", t: 14 }) + tramos + [40, 80, 120, 160].map((v) => txt(X(v), 156, String(v), { a: "middle", t: 14 })).join("") + txt(W / 2 + 13, 177, "alumnos del grado", { a: "middle", t: 14 }) + circ(X(n), Y(m), 8, C.estimacion, filete));
    cuenta(c.raiz, `= ${dato(mn, n)} / ${k} = <b>${num(uno(m), 1)}</b>`);
    const falta = 40 * k + 1 - n;
    nota.textContent = `Con ${n} alumnos ${k === 1 ? "hay un aula" : `hay ${k} aulas`} de ${num(uno(m), 1)}. ${falta === 1 ? `Con uno más serían ${k + 1} aulas de ${num(uno((n + 1) / (k + 1)), 1)}. Por eso alguien puede buscar a ese alumno.` : falta <= 4 ? `Con ${falta} más se abre otra aula.` : ""}`;
  };
  casos([mn], [["El ejemplo", [84]], ["Justo en el máximo", [40]], ["Uno más", [41]]]);
  c.dibuja(pinta);
};

/** Un presupuesto que no crece: lo que sube en un rubro baja en otro. */
export const politicaParticipativo: Figura = (c) => {
  let P = 40, d = 0.02;
  const s = svg(c.raiz, "Presupuesto antes y después: salud y agua, y los demás rubros"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const mP = mando(G, { rotulo: "Presupuesto, en millones", letra: "P", min: 5, max: 200, paso: 5, valor: P, alMover: (v) => { P = v; pinta(); } });
  const md = mando(G, { rotulo: "Cambia de rubro", letra: "d", min: 0, max: 0.1, paso: 0.01, valor: d, formato: pc, alMover: (v) => { d = dos(v); pinta(); } });
  const pinta = () => {
    const W = s.ancho(), A = W - 8, x = P * d;
    s.pon(W, 112, txt(4, 17, "Antes: salud y agua, 15 %", { w: 600 }) + rec(4, 25, A, 24, C.poblacion, filete) + rec(4, 25, 0.15 * A, 24, C.muestra, filete) + txt(4, 73, `Después: ${Math.round(100 * (0.15 + d))} %`, { w: 600 }) + rec(4, 81, A, 24, C.poblacion, filete) + rec(4, 81, 0.15 * A, 24, C.muestra, filete) + (d ? rec(4 + 0.15 * A, 81, d * A, 24, C.estimacion, filete) : ""));
    cuenta(c.raiz, `= ${dato(mP, P)} × ${dato(md, fijo(d))} = <b>${num(x, 2)}</b>`);
    nota.textContent = d === 0 ? "Si no cambia ningún rubro, hubo reunión y nada más." : `En azul, ${num(x, 2)} millones que pasan a salud y agua. Las dos barras miden lo mismo: ese dinero sale de los demás rubros.`;
  };
  casos([mP, md], [["El ejemplo", [40, 0.02]], ["Municipio chico", [5, 0.02]], ["No cambia nada", [40, 0]]]);
  c.dibuja(pinta);
};

/** Lo que se ve, partido en efecto y diferencia previa. */
export const politicaCarcel: Figura = (c) => {
  let e = -15, k = 25;
  const s = svg(c.raiz, "Diferencia que ya había, efecto y diferencia que se ve"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const me = mando(G, { rotulo: "Efecto, en puntos", letra: "e", min: -40, max: 20, paso: 1, valor: e, alMover: (v) => { e = v; pinta(); } });
  const ms = mando(G, { rotulo: "Diferencia que ya había", letra: "s", min: 0, max: 40, paso: 1, valor: k, alMover: (v) => { k = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), X = (v: number) => 4 + ((v + 40) / 100) * (W - 8), v = e + k;
    const fila = (i: number, n: string, a: number, b: number, col: string) => txt(4, i * 50 + 16, n, { w: 600 }) + (a === b ? "" : rec(X(Math.min(a, b)), i * 50 + 23, X(Math.max(a, b)) - X(Math.min(a, b)), 20, col, filete));
    s.pon(W, 158, fila(0, `Ya había: ${k}`, 0, k, C.muestra) + fila(1, `Efecto: ${e < 0 ? "−" : ""}${Math.abs(e)}`, k, v, C.estimacion) + fila(2, `Se ve: ${v < 0 ? "−" : ""}${Math.abs(v)}`, 0, v, C.poblacion) + lin([X(0), 20], [X(0), 150], C.tinta, 2));
    cuenta(c.raiz, `= ${dato(me, e < 0 ? `(−${-e})` : e)} + ${dato(ms, k)} = <b>${v < 0 ? "−" : ""}${Math.abs(v)}</b>`);
    nota.textContent = `La línea parada es el cero. ${k === 0 ? "Sin diferencia previa, lo que se ve es el efecto." : e < 0 && v > 0 ? "El efecto es bueno y lo que se ve parece malo." : e < 0 && v < 0 ? "Se ve una mejora, y es menor que la verdadera." : e < 0 ? "El efecto y la diferencia previa se anulan: parece que no pasó nada." : e === 0 ? "No hay efecto. Todo lo que se ve ya estaba." : "Lo que se ve exagera el daño."}`;
  };
  casos([me, ms], [["El ejemplo", [-15, 25]], ["Grupos iguales", [-15, 0]], ["Sin efecto", [0, 25]]]);
  c.dibuja(pinta);
};

/** Veinte años, los de sequía y el precio justo. */
export const politicaSeguroCampo: Figura = (c) => {
  let q = 0.2, L = 900;
  const s = svg(c.raiz, "Veinte años, con los de sequía marcados"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const mq = mando(G, { rotulo: "Años con sequía", letra: "q", min: 0.05, max: 0.5, paso: 0.05, valor: q, formato: pc, alMover: (v) => { q = dos(v); pinta(); } });
  const mL = mando(G, { rotulo: "Paga el seguro, en soles", letra: "L", min: 100, max: 3000, paso: 100, valor: L, alMover: (v) => { L = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), z = (W - 8) / 10, n = Math.round(20 * q), x = Math.round(q * L);
    const cual = new Set([...Array(n)].map((_, i) => Math.floor(((i + 0.5) * 20) / n)));
    s.pon(W, 2 * z + 6, [...Array(20)].map((_, i) => rec(4 + (i % 10) * z + z * 0.06, Math.floor(i / 10) * z + z * 0.06 + 2, z * 0.88, z * 0.88, cual.has(i) ? C.muestra : C.poblacion, filete)).join(""));
    cuenta(c.raiz, `= ${dato(mq, fijo(q))} × ${dato(mL, L)} = <b>${x}</b>`);
    nota.textContent = `De 20 años, ${n === 1 ? "1 es de sequía" : `${n} son de sequía`}, en negro. Pagando ${x} soles cada año se junta justo lo que el seguro entrega en esos ${n === 1 ? "casos" : `${n} años`}. Un seguro vendido cuesta más, por los gastos.`;
  };
  casos([mq, mL], [["El ejemplo", [0.2, 900]], ["Sequía rara", [0.05, 900]], ["Año por medio", [0.5, 900]]]);
  c.dibuja(pinta);
};

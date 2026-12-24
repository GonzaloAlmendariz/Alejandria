import { azar, fijo, media, num, sortea, suma, type Azar } from "../comun/numeros";
import { ciudad3d, DISTRITOS, MU, PARADAS, TODOS } from "./ciudad3d";
import { apunta, boton, C, casos, circ, dice, el, elige, entre, fila, filete, lin, mando, montana, quebrada, real, rec, recuerda, svg, txt, viajes, type Figura, type P2 } from "./kit";

const Y = PARADAS.mezclados;

/** Los que más gastan abren menos la puerta. */
export const noResponde: Figura = (c) => {
  let k = 1, n = 100, aj = false, sem = 1;
  const ciudad = ciudad3d(c, "En negro, los hogares sorteados que contestaron."), s = svg(c.raiz, "Promedios de 500 encuestas y el valor real"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Falta de respuesta de quien más gasta", min: 0, max: 2, paso: 0.1, valor: k, formato: (v) => (v ? fijo(v, 1) : "nada"), alMover: (v) => { k = v; pinta(); } });
  elige(c.raiz, [[100, "100 sorteados"], [400, "400 sorteados"]], n, (v) => { n = v; pinta(); }, "Tamaño");
  elige(c.raiz, [["no", "Sin ajustar"], ["si", "Ajustado por distrito"]], "no", (v) => { aj = v === "si"; pinta(); }, "Pesos");
  boton(fila(c.raiz), "Otra encuesta", () => { sem++; pinta(); }, true);
  // Quiénes salen sorteados y con qué suerte no depende de los mandos de abajo: solo se saca una vez por tamaño.
  const sorteadas = recuerda<{ i: number; u: number }[][]>(), barrio = new Int8Array(900);
  DISTRITOS.forEach((d, h) => d.forEach((i) => { barrio[i] = h; }));
  casos([m1], [["Responden por igual", [0]], ["Los de más gasto responden menos", [1]], ["Diferencia extrema", [2]]]);
  const pinta = () => {
    const fi = Y.map((v) => 1 / (1 + Math.exp((k * (v - MU)) / 9 - 0.3))), encuesta = (r: Azar) => sortea(TODOS, n, r).filter((i) => r() < fi[i]);
    const est = (l: { i: number; u: number }[]) => {
      const S = [0, 0, 0, 0], C = [0, 0, 0, 0];
      for (const { i, u } of l) if (u < fi[i]) { S[barrio[i]] += Y[i]; C[barrio[i]]++; }
      if (!aj) return suma(S) / suma(C);
      let a = 0, w = 0;
      S.forEach((x, h) => { if (C[h]) { a += (DISTRITOS[h].length * x) / C[h]; w += DISTRITOS[h].length; } });
      return a / w;
    };
    const v = sorteadas(String(n), () => { const r = azar(8); return [...Array(500)].map(() => sortea(TODOS, n, r).map((i) => ({ i, u: r() }))); }).map(est), cruda = (d: number[]) => suma(d.map((i) => fi[i] * Y[i])) / suma(d.map((i) => fi[i])), va = aj ? suma(DISTRITOS.map((d) => d.length * cruda(d))) / 900 : cruda(TODOS), z = encuesta(azar(sem * 31)), W = s.ancho(), H = 236, lo = 13, hi = 28, X = (x: number) => ((x - lo) / (hi - lo)) * W, cas = Math.round(W / 7), pila = Array<number>(cas).fill(0);
    for (const x of v) pila[Math.max(0, Math.min(cas - 1, Math.floor((X(x) / W) * cas)))]++;
    const cima = Math.max(...pila), alto = H - 28 - (126 * cima) / Math.max(60, cima);
    ciudad.pon(z, Y);
    s.pon(W, H, `<g transform="translate(0 56)">${montana(v, { w: W, h: H - 56, lo, hi, casillas: cas, minimo: 60 })}</g>` + lin([0, H - 28], [W, H - 28]) + real([X(MU), 52], [X(MU), H - 28], 3) + [15, 20, 25].map((x) => txt(X(x), H - 6, x, { a: "middle" })).join("")
      + apunta([W - 4, 18], [X(MU) + 5, 60], W < 560 ? ["el gasto real"] : ["el gasto real de la ciudad"], { a: "end", curva: -0.08 }) + apunta([4, 18], [X(va) - 6, alto - 6], W < 560 ? ["lo que se obtiene"] : ["lo que se obtiene con quienes abrieron"], { a: "start", curva: 0.08 }));
    const b = va - MU;
    nota.textContent = `De ${n} hogares sorteados contestaron ${z.length}. Los promedios se juntan alrededor de ${fijo(va, 1)}, y el real es ${fijo(MU, 1)}: un sesgo de ${num(b, 1)} soles. ${Math.abs(b) < 0.05 ? "Falta gente y no hay sesgo, porque contestar no depende del gasto." : aj ? "Ajustar por distrito quita una parte. Dentro de cada distrito, quien más gasta sigue abriendo menos." : n === 400 ? "Con más entrevistas la montaña se angosta en el mismo lugar equivocado." : "El azar no lo va a compensar."}`;
  };
  c.dibuja(pinta);
};

/** Raking en una tabla de dos por dos. */
export const calibracion: Figura = (c) => {
  const D = [400, 200, 300, 100], NOM = ["Mujeres, sede A", "Mujeres, sede B", "Hombres, sede A", "Hombres, sede B"];
  let w = [...D], ver = w, pasos = 0;
  const viaje = viajes(c);
  const s = svg(c.raiz, "Cuatro grupos con área según lo que pesan"), nota = dice(c.raiz), f = fila(c.raiz);
  const ajusta = (t: [number[], number][]) => { const antes = w, de = ver; w = [...w]; for (const [k, meta] of t) { const a = meta / suma(k.map((i) => w[i])); k.forEach((i) => (w[i] *= a)); } pasos++; viaje.va((u) => { ver = w.map((v, i) => entre(de[i], v, u)); pinta(antes); }); };
  boton(f, "Ajustar el sexo", () => ajusta([[[0, 1], 500], [[2, 3], 500]]), true);
  boton(f, "Ajustar la sede", () => ajusta([[[0, 2], 600], [[1, 3], 400]]), true);
  /** Los cuatro rectángulos para unos pesos: x, y, ancho y alto. */
  const cajas = (v: number[], x0: number, T: number) => { const tot = suma(v), arriba = ((v[0] + v[1]) / tot) * T; return [[0, 1, 82, arriba], [2, 3, 82 + arriba, T - arriba]].flatMap(([a, b, y, h]) => { const l = (v[a] / (v[a] + v[b])) * T; return [[x0, y, l, h], [x0 + l, y, T - l, h]]; }); };
  // El contorno cortado es el paso anterior. Lo que se ve va de un paso al otro; la frase ya da el resultado.
  const pinta = (antes?: number[]) => {
    const W = s.ancho(), T = Math.min(300, W * 0.72), x0 = (W - T) / 2, tot = suma(w), ok = (a: number, b: number) => Math.abs(a - b) < 0.5;
    const o = cajas(ver, x0, T).map(([x, y, l, h], i) => rec(x, y, l, h, [C.muestra, "#4a4f59", C.poblacion, C.poblacion][i], filete) + txt(x + l / 2, y + h / 2 + 5, Math.round(ver[i]), { a: "middle", w: 600, color: i > 1 ? C.tinta : "#fff" })).join("")
      + (antes ? cajas(antes, x0, T).map(([x, y, l, h], i) => rec(x, y, l, h, "none", `stroke="${i > 1 ? C.tinta : C.escena}" stroke-width="1.5" stroke-dasharray="4 5"`)).join("") : "");
    const filaT = (i: number, t: string, v: number, m: number) => { const y = 110 + T + i * 26; return txt(0, y, t, { w: 600 }) + txt(W * 0.62, y, `suma ${Math.round(v)}`, { a: "end" }) + txt(W, y, ok(v, m) ? `coincide con ${m}` : `debe ser ${m}`, { a: "end", w: ok(v, m) ? 600 : 500 }); };
    s.pon(W, T + 250, txt(x0, 18, "izquierda, sede A; derecha, sede B", { t: 14 }) + o + filaT(0, "Mujeres", ver[0] + ver[1], 500) + filaT(1, "Hombres", ver[2] + ver[3], 500) + filaT(2, "Sede A", ver[0] + ver[2], 600) + filaT(3, "Sede B", ver[1] + ver[3], 400)
      + apunta([x0, 48], [x0 + T * 0.4, 78], W < 560 ? ["área: lo que pesa el grupo"] : ["mientras más grande, más pesa el grupo"], { a: "start", curva: -0.1 }) + apunta([W - 4, T + 240], [W - 34, T + 196], W < 560 ? ["las cuatro, a la vez"] : ["las cuatro tienen que coincidir a la vez"], { a: "end", debajo: true }));
    const n = [40, 20, 30, 10], ne = tot ** 2 / suma(w.map((v, i) => (v * v) / n[i])), listo = ok(w[0] + w[1], 500) && ok(w[0] + w[2], 600);
    nota.textContent = `${pasos === 0 ? "Son 100 encuestados que representan a 1000. Arriba, mujeres; abajo, hombres. Ningún total coincide." : listo ? `Los cuatro totales coinciden después de ${pasos} pasos.` : "Al ajustar un total, el otro se movió."} Peso por persona: ${NOM.map((t, i) => `${t}, ${fijo(w[i] / n[i], 1)}`).join("; ")}. Los 100 casos equivalen a ${Math.round(ne)}.`;
  };
  c.dibuja(() => pinta());
};

/** Doce alumnos matriculados en una o más de seis aulas. */
export const variasAulas: Figura = (c) => {
  const M = [[0, 1, 2, 3, 4, 5], [0, 1, 2, 3, 5], [0, 2, 3, 4, 5], [1, 2, 3, 4], [0, 1, 4, 5], [0, 2, 4], [1, 3], [2, 5], [0], [3], [4], [1]], y = [1, 1, 1, 1, 0, 1, 1, 0, 0, 0, 0, 0], pares: number[][] = [];
  for (let a = 0; a < 6; a++) for (let b = a + 1; b < 6; b++) pares.push([a, b]);
  let par = [0, 3];
  const r = azar(12), s = svg(c.raiz, "Doce alumnos en filas y seis aulas en columnas; en negro, los cuestionarios de las aulas sorteadas"), nota = dice(c.raiz);
  boton(fila(c.raiz), "Sortear dos aulas", () => { par = pares[Math.floor(r() * 15)]; pinta(); }, true);
  const est = (p: number[], rep: boolean) => { let a = 0, b = 0; M.forEach((l, i) => l.forEach((g) => { if (p.includes(g)) { const w = rep ? 1 / l.length : 1; a += w * y[i]; b += w; } })); return (100 * a) / b; };
  const pinta = () => {
    const W = s.ancho(), h = 24, x0 = 74, u = Math.min(52, (W - x0 - 78) / 6), xs = x0 + 6 * u + 10, tot = (rep: boolean) => { let a = 0, b = 0; M.forEach((l, i) => { a += (rep ? 1 : l.length) * y[i]; b += rep ? 1 : l.length; }); return (100 * a) / b; };
    s.pon(W, 150 + 12 * h, '<g transform="translate(0 50)">' + txt(xs, 18, "cursos", { t: 14 }) + [...Array(6).keys()].map((g) => rec(x0 + g * u, 26, u - 4, 12 * h, par.includes(g) ? "rgba(255,255,255,.55)" : "transparent") + txt(x0 + g * u + u / 2 - 2, 18, g + 1, { a: "middle", w: par.includes(g) ? 700 : 500 })).join("") + M.map((l, i) => { const Yc = 26 + i * h + h / 2; return txt(0, Yc + 5, y[i] ? "satisfecho" : "no", { t: 14, w: y[i] ? 600 : 500 }) + l.map((g) => circ(x0 + g * u + u / 2 - 2, Yc, 8, par.includes(g) ? C.muestra : C.poblacion, filete)).join("") + txt(xs, Yc + 5, l.length, { w: 600 }); }).join("") + "</g>"
      + apunta([4, 18], [x0 + par[0] * u + u / 2 - 8, 54], W < 560 ? ["salieron estas dos"] : ["salieron estas dos aulas"], { a: "start" }) + apunta([W - 4, 134 + 12 * h], [xs + 4, 78 + 12 * h], W < 560 ? ["un curso: una sola vía"] : ["un curso, una sola vía. el de arriba tiene seis"], { a: "end", debajo: true }));
    const q = suma(M.map((l) => l.filter((g) => par.includes(g)).length)), dos = M.filter((l) => par.every((g) => l.includes(g))).length;
    nota.textContent = `Salieron las aulas ${par[0] + 1} y ${par[1] + 1}: ${q} cuestionarios, y ${dos} alumnos aparecen en las dos. Sin repartir, ${fijo(est(par, false), 0)} % de satisfechos. Repartiendo el peso entre sus cursos, ${fijo(est(par, true), 0)} %. El real es 50 %. Con todas las aulas, sin repartir da ${fijo(tot(false), 0)} % y repartiendo, 50 %.`;
  };
  c.dibuja(pinta);
};

/** Error total según el tope del peso. */
export const recorte: Figura = (c) => {
  let t = 40, d = 5;
  const s = svg(c.raiz, "Sesgo, varianza y error total según el tope"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  mando(g, { rotulo: "Tope del peso", min: 10, max: 50, paso: 1, valor: t, alMover: (v) => { t = v; pinta(); } });
  mando(g, { rotulo: "Diferencia real entre los grupos", min: 0, max: 20, paso: 1, valor: d, alMover: (v) => { d = v; pinta(); } });
  const vz = (k: number) => 100 * ((1 - k / 100) ** 2 / 90 + (k / 100) ** 2 / 10), sg = (k: number) => ((k / 100 - 0.5) * d) ** 2;
  const pinta = () => {
    const W = s.ancho(), H = 316, pie = H - 30, ks = [...Array(81).keys()].map((i) => 10 + i / 2), X = (k: number) => 8 + ((k - 10) / 40) * (W - 16), my = Math.max(3.2, Math.min(9, sg(10) + vz(10))), Yy = (v: number) => pie - Math.min(1, v / my) * (pie - 96), mejor = ks.reduce((a, k) => (vz(k) + sg(k) < vz(a) + sg(a) ? k : a), 50), cur = (f: (k: number) => number, col: string, w: number) => quebrada(ks.map((k) => [X(k), Yy(f(k))] as P2), col, w);
    const aqui: P2 = [X(t), 92], alla: P2 = [X(mejor), Yy(vz(mejor) + sg(mejor))], junto = Math.abs(aqui[0] - alla[0]) < 24, der = aqui[0] >= alla[0], ch = W < 560;
    const senala = (q: P2, t: string, d: boolean) => apunta([d ? W - 4 : 4, 68], [q[0] + (d ? 6 : -6), q[1] - 11], [t], { a: d ? "end" : "start", curva: d ? -0.04 : 0.04 });
    s.pon(W, H, cur(vz, C.poblacion, 4) + cur(sg, C.muestra, 3) + cur((k) => vz(k) + sg(k), C.estimacion, 5) + lin([X(t), 90], [X(t), pie], C.tinta, 2, 'stroke-dasharray="7 6"') + circ(X(t), Yy(vz(t) + sg(t)), 8, C.estimacion, filete) + lin([0, pie], [W, pie]) + [10, 20, 30, 40, 50].map((k) => txt(X(k), H - 8, k, { a: k === 10 ? "start" : k === 50 ? "end" : "middle" })).join("") + txt(0, 18, "blanco: varianza; negro: sesgo al cuadrado;", { t: 14, w: 600 }) + txt(0, 36, "azul: la suma", { t: 14, w: 600 })
      + (junto ? senala(aqui, ch ? "casi el mejor tope" : "casi el mejor tope posible", aqui[0] > W / 2) : circ(...alla, 6, "#fff", filete) + senala(aqui, "el tope", der) + senala(alla, ch ? "el mejor" : "el menor error posible", !der)));
    nota.textContent = `Con tope de ${t}, el error total es ${fijo(Math.sqrt(vz(t) + sg(t)), 2)}: varianza de ${fijo(vz(t), 2)} y sesgo de ${num((t / 100 - 0.5) * d, 1)}. Sin tope sería 1.67. El mejor tope aquí es ${Math.round(mejor)}. ${d === 0 ? "Si los grupos son iguales, ponderar no hace falta." : d >= 12 ? "Con grupos tan distintos, casi no conviene recortar." : ""} En una encuesta real la diferencia no se conoce, solo se estima.`;
  };
  c.dibuja(pinta);
};

/** Mil puertas y una segunda vuelta por sorteo. */
export const segundaVisita: Figura = (c) => {
  let m = 0, sem = 1;
  const r0 = azar(41), sinR = new Set(sortea([...Array(1000).keys()], 400, r0)), y = [...Array(1000).keys()].map((i) => (r0() < (sinR.has(i) ? 0.55 : 0.4) ? 1 : 0));
  const s = svg(c.raiz, "Mil casas: contestaron en la primera visita, en la segunda o nunca"), nota = dice(c.raiz);
  mando(c.raiz, { rotulo: "Casas visitadas de nuevo", min: 0, max: 200, paso: 10, valor: m, alMover: (v) => { m = v; pinta(); } });
  boton(fila(c.raiz), "Otro sorteo de esas casas", () => { sem++; pinta(); });
  const pinta = () => {
    const falta = [...sinR], z = new Set(sortea(falta, m, azar(sem * 9))), W = s.ancho(), col = 50, u = W / col, p1 = media(TODOS.concat([...Array(100).keys()].map((i) => i + 900)).filter((i) => !sinR.has(i)).map((i) => y[i])), p2 = m ? media([...z].map((i) => y[i])) : NaN, G = 48, H = 20 * u + 134 + G, X = (p: number) => 8 + ((p - 0.3) / 0.35) * (W - 16), est = m ? 0.6 * p1 + 0.4 * p2 : p1, e = 1.96 * Math.sqrt((est * (1 - est)) / 1000 + (m ? 0.16 * ((p2 * (1 - p2)) / m) * (1 - m / 400) : 0)), re = media(y), yb = 20 * u + 44 + G, i0 = m ? Math.min(...z) : Math.min(...sinR);
    s.pon(W, H, [...Array(1000).keys()].map((i) => rec((i % col) * u + 0.5, G + Math.floor(i / col) * u + 0.5, u - 1.5, u - 1.5, z.has(i) ? C.estimacion : sinR.has(i) ? C.poblacion : C.muestra)).join("") + lin([0, yb], [W, yb]) + rec(X(est - e), yb - 9, X(est + e) - X(est - e), 18, C.estimacion) + circ(X(est), yb, 7, "#fff", filete) + real([X(re), yb - 22], [X(re), yb + 22], 3) + [0.3, 0.4, 0.5, 0.6].map((p) => txt(X(p), yb + 46, `${Math.round(p * 100)} %`, { a: p === 0.3 ? "start" : "middle" })).join("")
      + apunta([4, 18], [((i0 % col) + 0.5) * u, G + Math.floor(i0 / col) * u - 1], [m ? `cada azul pesa ${num(400 / m, 1)}` : W < 560 ? "aquí nadie abrió" : "blanco: aquí nadie abrió"], { a: "start" }) + apunta([X(re), yb + 86], [X(re), yb + 26], [Math.abs(est - re) > e ? "el real quedó fuera" : "el real quedó dentro"], { debajo: true, curva: 0.05 }));
    nota.textContent = m ? `Las ${m} casas en azul representan a las 400 que faltaron: cada una pesa ${num(400 / m, 1)}. La estimación es ${fijo(est * 100, 1)} % y el real, ${fijo(re * 100, 1)} %. El margen es de ±${fijo(e * 100, 1)} puntos y ya no hay sesgo.` : `En negro, las 600 que contestaron; en blanco, las 400 que faltan. Con ellas solas sale ${fijo(p1 * 100, 1)} %, y el real es ${fijo(re * 100, 1)} %. El margen de ±${fijo(e * 100, 1)} no incluye ese sesgo.`;
  };
  c.dibuja(pinta);
};

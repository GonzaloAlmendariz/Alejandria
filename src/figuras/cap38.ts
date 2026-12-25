import { azar, num, suma } from "../comun/numeros";
import { C, casos, circ, dice, el, elige, filete, lin, mando, pol, quebrada, rec, recuerda, svg, txt, type Figura, type P2 } from "./kit";
import { conNotas } from "./notas";
import { plano } from "./plano";

const CORTADA = 'stroke-dasharray="7 6"', BORDE = 'stroke="#fff" stroke-width="1.5"', RAYA = `stroke="${C.tinta}" stroke-width="1.5"`;
const pct = (p: number, d = 0) => `${num(100 * p, d)}\u00a0%`, signo = (v: number, d = 0) => (v > 0 ? "+" : "") + num(v, d);

/** El nivel de una situación cuando cambian las entradas o la duración, mes a mes. */
export const incidencia: Figura = (c) => {
  const s = svg(c.raiz, "Prevalencia mes a mes, antes y después de un cambio"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz), P0 = 0.1 / 1.1;
  const mi = mando(g, { rotulo: "Entradas al mes, después del cambio", letra: "I", min: 0.5, max: 6, paso: 0.5, valor: 2, formato: (v) => `${num(v, 1)} %`, alMover: () => pinta() }), md = mando(g, { rotulo: "Duración, después del cambio", letra: "D", min: 1, max: 12, paso: 1, valor: 9, formato: (v) => `${v} ${v === 1 ? "mes" : "meses"}`, alMover: () => pinta() });
  casos([mi, md], [["Dura más", [2, 9]], ["Entra más gente", [4, 5]], ["Entra más y dura menos", [4, 2]]]);
  const pinta = () => {
    const I = mi.valor() / 100, D = md.valor(), fin = (I * D) / (1 + I * D), W = s.ancho(), H = 290, P = plano(W, H, { x: [0, 48], y: [0, 0.45], xs: [0, 12, 24, 36, 48], ys: [0, 0.1, 0.2, 0.3, 0.4], fy: (v) => pct(v), izq: 52, arr: 26, aba: 46, rx: "meses" });
    let p = P0;
    const l: P2[] = [...Array(49)].map((_, t) => { const q: P2 = [P.X(t), P.Y(p)]; if (t >= 12) p += I * (1 - p) - p / D; return q; });
    const N = conNotas(W, H, txt(0, 14, "parte que está en esa situación", { t: 14 }) + pol([[P.X(0), P.Y(0)], ...l, [P.X(48), P.Y(0)]], C.claro) + P.marco + lin([P.X(0), P.Y(P0)], [P.X(48), P.Y(P0)], C.tinta, 2, CORTADA) + lin([P.X(12), P.Y(0)], [P.X(12), P.Y(0.43)], C.tinta, 2) + txt(P.X(12) + 6, P.Y(0.43) + 10, "cambio", { t: 14, w: 600 }) + quebrada(l, "#fff", 9) + quebrada(l, C.estimacion, 5), {});
    s.pon(W, N.H, N.s);
    nota.textContent = `Entraba el 2 % al mes y duraba 5 meses: el nivel era ${pct(P0, 1)}. Ahora tiende a ${pct(fin, 1)}. ${I > 0.02 && fin < P0 - 1e-9 ? "Hay más casos nuevos y aun así el nivel baja, porque duran menos." : I < 0.02 && fin > P0 + 1e-9 ? "Hay menos casos nuevos y el nivel sube, porque duran más." : Math.abs(I - 0.02) < 1e-9 && D !== 5 ? "Los casos nuevos son los mismos: cambió la duración." : Math.abs(fin - P0) < 1e-9 ? "No cambió nada que mueva el nivel." : I < 0.02 && D < 5 ? "Hay menos casos nuevos y duran menos." : "El nivel tarda unos meses en acomodarse."}`;
  };
  c.dibuja(pinta);
};

/** La tasa de cada región según cuántos mayores tenga la población con que se pesa. */
export const ajusteEdad: Figura = (c) => {
  const s = svg(c.raiz, "Tasa de dos regiones según la parte de mayores de la población estándar"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const mw = mando(g, { rotulo: "Mayores en la población estándar", letra: "w_k", min: 0, max: 100, paso: 5, valor: 35, formato: (v) => `${v} %`, alMover: () => pinta() }), mt = mando(g, { rotulo: "Tasa de los menores en la sierra", min: 1, max: 8, paso: 1, valor: 2, formato: (v) => `${v} por mil`, alMover: () => pinta() });
  casos([mw, mt], [["Las dos regiones juntas", [35, 2]], ["Población joven", [10, 2]], ["Las tasas se cruzan", [35, 6]]]);
  const pinta = () => {
    const w = mw.valor() / 100, t = mt.valor(), A = (x: number) => 2 + 18 * x, B = (x: number) => t + (16 - t) * x, W = s.ancho(), H = 320, P = plano(W, H, { x: [0, 1], y: [0, 21], xs: [0, 0.25, 0.5, 0.75, 1], ys: [0, 5, 10, 15, 20], fx: (v) => pct(v), izq: 34, der: 22, arr: 26, aba: 48, rx: "mayores en la población" });
    const N = conNotas(W, H, txt(0, 14, "muertes por mil. Negro: costa. Blanco: sierra", { t: 14 }) + P.marco + lin([P.X(w), P.Y(0)], [P.X(w), P.Y(20.5)], C.estimacion, 4) + P.curva(A, C.muestra, 4) + P.curva(B, C.tinta, 6) + P.curva(B, C.poblacion, 3) + rec(P.X(0.2) - 7, P.Y(A(0.2)) - 7, 14, 14, C.muestra, BORDE) + rec(P.X(0.5) - 7, P.Y(B(0.5)) - 7, 14, 14, C.poblacion, filete) + circ(P.X(w), P.Y(A(w)), 9, C.muestra, BORDE) + circ(P.X(w), P.Y(B(w)), 9, C.poblacion, filete), {});
    s.pon(W, N.H, N.s);
    const d = A(w) - B(w), cruza = t > 2;
    nota.textContent = `Los cuadros son las tasas brutas: costa ${num(A(0.2), 1)} y sierra ${num(B(0.5), 1)}, cada una con sus propias edades. Con el mismo estándar, costa ${num(A(w), 1)} y sierra ${num(B(w), 1)}. ${cruza ? `Las líneas se cruzan: ${Math.abs(d) < 0.05 ? "aquí empatan" : `aquí la ${d > 0 ? "costa" : "sierra"} está peor`}, y con otro estándar cambia el orden.` : t < 2 ? "La sierra está mejor con cualquier estándar." : w === 0 ? "Sin mayores en el estándar, no hay diferencia." : "Con cualquier estándar que tenga mayores, la sierra está mejor."}`;
  };
  c.dibuja(pinta);
};

/** Distritos con el mismo riesgo y distinta población. */
export const distritosChicos: Figura = (c) => {
  const r = azar(38), T0 = 5e-4, pob = [...Array(110)].map(() => Math.round(10 ** (3.15 + 2.2 * r()))), u = pob.map(() => [...Array(5)].map(() => r())), guarda = recuerda<number[]>();
  const cae = (m: number, q: number) => { let k = 0, p = Math.exp(-m), F = p; while (F < q && k < 900) { k++; p *= m / k; F += p; } return k; }, tiene = (a: number) => guarda(`${a}`, () => pob.map((n, i) => suma(u[i].slice(0, a).map((q) => cae(n * T0, q)))));
  let que = "tal";
  const s = svg(c.raiz, "Tasa de cada distrito según su población, con los límites del azar"), nota = dice(c.raiz);
  elige(c.raiz, [["tal", "Tasa observada"], ["suave", "Tasa suavizada"]] as const, que, (v) => { que = v; pinta(); }, "Tasa que se dibuja");
  const m = mando(c.raiz, { rotulo: "Años que se juntan", min: 1, max: 5, paso: 1, valor: 1, alMover: () => pinta() });
  casos([m], [["Un año", [1]], ["Cinco años", [5]]]);
  const pinta = () => {
    const a = m.valor(), y = tiene(a), W = s.ancho(), H = 310, P = plano(W, H, { x: [3, 5.45], y: [0, 26], xs: [3, 4, 5], ys: [0, 5, 10, 15, 20, 25], fx: (v) => ["1000", "10\u00a0000", "100\u00a0000"][v - 3], izq: 34, der: 8, arr: 26, aba: 48, rx: "habitantes" });
    const t = pob.map((n, i) => (1e4 * (que === "suave" ? y[i] + 1e4 * T0 : y[i])) / (n * a + (que === "suave" ? 1e4 : 0))), lim = (z: number) => (x: number) => 5 + z * 1.96 * 1e4 * Math.sqrt(T0 / (10 ** x * a)), orden = t.map((v, i) => [v, pob[i]]).sort((p, q) => q[0] - p[0]);
    const N = conNotas(W, H, txt(0, 14, "casos por 10\u00a0000 al año", { t: 14 }) + P.marco + P.curva(lim(1), C.tinta, 2, CORTADA) + P.curva(lim(-1), C.tinta, 2, CORTADA) + lin([P.X(3), P.Y(5)], [P.X(5.45), P.Y(5)], C.real, 4) + pob.map((n, i) => circ(P.X(Math.log10(n)), P.Y(Math.min(25.6, t[i])), 5, que === "suave" ? C.estimacion : C.muestra, BORDE)).join(""), {});
    s.pon(W, N.H, N.s);
    const diez = [...orden.slice(0, 10), ...orden.slice(-10)].filter(([, n]) => n < 10000).length;
    nota.textContent = `Los 110 distritos tienen el mismo riesgo, 5 por 10\u00a0000. ${que === "suave" ? `Suavizadas, van de ${num(orden[109][0], 1)} a ${num(orden[0][0], 1)}: los chicos ya no se disparan.` : `De los diez primeros y los diez últimos, ${diez} tienen menos de 10\u00a0000 habitantes.`} ${a > 1 ? "Al juntar años, el embudo se angosta." : "La diferencia entre ellos es azar."}`;
  };
  c.dibuja(pinta);
};

/** Cuántos siguen vivos a cada edad; el área son los años vividos. */
export const tablaVida: Figura = (c) => {
  const base = [0.012, 0.0005, 0.003, 0.025, 0.12], x = [0, 1, 15, 60, 80], n = [1, 14, 45, 20], a = [0.1, 7, 22.5, 10];
  const s = svg(c.raiz, "Parte que sigue viva a cada edad"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz), veces = (v: number) => (v === 1 ? "igual" : `por ${num(v)}`);
  const M = ["Mortalidad del primer año", "Mortalidad de 15 a 59", "Mortalidad desde los 60"].map((rotulo, i) => mando(g, { rotulo, min: i ? 0.5 : 0.25, max: i ? 3 : 8, paso: 0.25, valor: 1, formato: veces, alMover: () => pinta() }));
  casos(M, [["Como en el ejemplo", [1, 1, 1]], ["Muchas muertes de niños", [8, 1, 1]], ["Los mayores viven más", [1, 1, 0.5]]]);
  const tabla = (k: number[]) => {
    const m = [base[0] * k[0], base[1], base[2] * k[1], base[3] * k[2], base[4] * k[2]], l = [1], L: number[] = [];
    for (let i = 0; i < 4; i++) { const q = (n[i] * m[i]) / (1 + (n[i] - a[i]) * m[i]), d = l[i] * q; L.push(n[i] * (l[i] - d) + a[i] * d); l.push(l[i] - d); }
    L.push(l[4] / m[4]);
    const v = (e: number) => { if (e >= 80) return l[4] * Math.exp(-m[4] * (e - 80)); const i = x.findLastIndex((u) => u <= e); return l[i] + ((l[i + 1] - l[i]) * (e - x[i])) / n[i]; };
    return { v, e0: suma(L), e60: (L[3] + L[4]) / l[3], l60: l[3] };
  };
  const pinta = () => {
    const T = tabla(M.map((m) => m.valor())), B = tabla([1, 1, 1]), W = s.ancho(), H = 300, P = plano(W, H, { x: [0, 110], y: [0, 1.02], xs: [0, 20, 40, 60, 80, 100], ys: [0, 0.25, 0.5, 0.75, 1], fy: (v) => pct(v), izq: 54, arr: 26, aba: 48, rx: "edad" }), es = [...Array(221)].map((_, i) => i / 2);
    const N = conNotas(W, H, txt(0, 14, "siguen vivos", { t: 14 }) + pol([[P.X(0), P.Y(0)], ...es.map((e): P2 => [P.X(e), P.Y(T.v(e))]), [P.X(110), P.Y(0)]], C.claro) + P.marco + P.curva(B.v, C.tinta, 2, CORTADA) + P.curva(T.v, "#fff", 8) + P.curva(T.v, C.estimacion, 5) + lin([P.X(T.e0), P.Y(0)], [P.X(T.e0), P.Y(1)], C.tinta, 3) + circ(P.X(60), P.Y(T.l60), 8, C.estimacion, BORDE), {});
    s.pon(W, N.H, N.s);
    nota.textContent = `El área celeste son los años vividos: ${num(T.e0, 1)} por persona, donde está la línea negra. Llega a 60 el ${pct(T.l60)}, y a ellos les quedan ${num(T.e60, 1)} años más: hasta los ${num(60 + T.e60, 0)}. ${M[0].valor() >= 4 && M[1].valor() === 1 && M[2].valor() === 1 ? "La esperanza al nacer bajó y la de los 60 sigue igual." : Math.abs(T.e0 - B.e0) < 1e-9 ? "" : "La línea cortada es la tabla del ejemplo."}`.trim();
  };
  c.dibuja(pinta);
};

/** Tasas por edad de la madre: el área son los hijos. */
export const fecundidad: Figura = (c) => {
  const s = svg(c.raiz, "Nacimientos por mil mujeres en cada grupo de edad"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz), ej = [40, 90, 100, 80, 50, 18, 2];
  const mh = mando(g, { rotulo: "Nivel de todas las edades", min: 50, max: 300, paso: 10, valor: 100, formato: (v) => `${v} %`, alMover: () => pinta() }), ma = mando(g, { rotulo: "Nacimientos de 15 a 24 que se postergan", min: 0, max: 100, paso: 10, valor: 0, formato: (v) => `${v} %`, alMover: () => pinta() });
  casos([mh, ma], [["El ejemplo", [100, 0]], ["Hace dos generaciones", [300, 0]], ["Muchas esperan", [100, 50]]]);
  const pinta = () => {
    const k = mh.valor() / 100, e = ma.valor() / 100, f = ej.map((v, i) => v * k * (i < 2 ? 1 - e : 1)), tot = (5 * suma(f)) / 1000, W = s.ancho(), H = 300, tope = Math.max(120, 100 * k * 1.08), P = plano(W, H, { x: [15, 50], y: [0, tope], xs: [15, 20, 25, 30, 35, 40, 45, 50], ys: k > 1.6 ? [0, 100, 200, 300] : [0, 50, 100], izq: 40, der: 14, arr: 26, aba: 48, rx: "edad de la madre" });
    const barra = (v: number, i: number, color: string, extra: string) => rec(P.X(15 + 5 * i) + 2, P.Y(v), P.X(20) - P.X(15) - 4, P.Y(0) - P.Y(v), color, extra);
    const N = conNotas(W, H, txt(0, 14, "nacimientos al año por mil mujeres", { t: 14 }) + ej.map((v, i) => (i < 2 && e ? barra(v * k, i, "none", `${RAYA} ${CORTADA}`) : "")).join("") + f.map((v, i) => barra(v, i, C.estimacion, "")).join("") + P.marco, {});
    s.pon(W, N.H, N.s);
    nota.textContent = `Las barras suman ${num(suma(f), 0)} por mil. Por cinco años en cada una: ${num(tot, 1)} hijos por mujer. ${e ? "Si quienes esperan tienen esos hijos después, la familia final no cambia, y aun así la tasa de este año baja." : tot < 2.1 ? "Está por debajo de 2.1, lo que hace falta para reemplazar a la generación." : "Está por encima de 2.1: cada generación deja otra más grande."}`;
  };
  c.dibuja(pinta);
};

/** Una población que crece sobre sí misma y otra que suma siempre lo mismo. */
export const crecimiento: Figura = (c) => {
  const s = svg(c.raiz, "Población a lo largo de 40 años"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const mr = mando(g, { rotulo: "Tasa de crecimiento al año", letra: "r", min: -2, max: 5, paso: 0.1, valor: 3.3, formato: (v) => `${num(v, 1)} %`, alMover: () => pinta() }), mt = mando(g, { rotulo: "Años", letra: "t", min: 1, max: 40, paso: 1, valor: 21, alMover: () => pinta() });
  casos([mr, mt], [["El distrito del ejemplo", [3.3, 21]], ["Perú, 1961 a 1972", [2.8, 25]], ["Perú, 2017 a 2025", [1.2, 40]], ["Se despuebla", [-1.5, 40]]]);
  const pinta = () => {
    const r = mr.valor() / 100, t = mt.valor(), f = (x: number) => Math.exp(r * x), rec1 = (x: number) => 1 + (Math.exp(r) - 1) * x, tope = f(40) > 4.6 ? 8 : f(40) > 2.2 ? 4.6 : 2.2, W = s.ancho(), H = 300, P = plano(W, H, { x: [0, 40], y: [0, tope], xs: [0, 10, 20, 30, 40], ys: tope > 5 ? [0, 2, 4, 6, 8] : tope > 3 ? [0, 1, 2, 3, 4] : [0, 1, 2], fy: (v) => `${v * 20}`, izq: 44, der: 14, arr: 26, aba: 48, rx: "años" });
    const N = conNotas(W, H, txt(0, 14, "miles de habitantes", { t: 14 }) + P.marco + lin([P.X(0), P.Y(2)], [P.X(40), P.Y(2)], C.tinta, 1.6, CORTADA) + txt(P.X(0) + 6, P.Y(2) - 7, "el doble", { t: 14 }) + P.curva(rec1, C.tinta, 2.5) + P.curva(f, "#fff", 8) + P.curva(f, C.estimacion, 5) + lin([P.X(t), P.Y(0)], [P.X(t), P.Y(f(t))], C.tinta, 2) + circ(P.X(t), P.Y(f(t)), 9, C.estimacion, BORDE), {});
    s.pon(W, N.H, N.s);
    const m = Math.round(20 * f(t) * 1000 / 100) * 100, dif = Math.round((20000 * (f(t) - rec1(t))) / 100) * 100, miles = (v: number) => num(v, 0).replace(/\B(?=(\d{3})+$)/g, "\u00a0");
    nota.textContent = `${t === 1 ? "Al año" : `A los ${t} años`}, unos ${miles(m)} habitantes. ${Math.abs(r) < 1e-9 ? "Con tasa cero no cambia." : `${r > 0 ? "Se duplica" : "Baja a la mitad"} en ${num(Math.LN2 / Math.abs(r), 0)} años.`} ${dif > 0 ? `Sumando cada año lo mismo que el primero saldrían ${miles(dif)} menos.` : ""}`.trim();
  };
  c.dibuja(pinta);
};

/** Pirámide de una población, con nacimientos y migración. */
export const dependencia: Figura = (c) => {
  const s = svg(c.raiz, "Pirámide de población: hombres a la izquierda y mujeres a la derecha"), nota = dice(c.raiz); let corte = 65;
  elige(c.raiz, [[65, "Mayores desde 65"], [60, "Mayores desde 60"]] as const, corte, (v) => { corte = v; pinta(); }, "Corte de edad");
  const g = el("div", "mandos", "", c.raiz), mg = mando(g, { rotulo: "Cada generación, frente a la anterior", min: -30, max: 100, paso: 10, valor: 30, formato: (v) => `${signo(v)} %`, alMover: () => pinta() }), mm = mando(g, { rotulo: "Hombres que llegan a trabajar", min: 0, max: 300, paso: 25, valor: 0, formato: (v) => `${signo(v)} %`, alMover: () => pinta() });
  casos([mg, mm], [["Base ancha", [90, 0]], ["Población que envejece", [-20, 0]], ["Distrito minero", [30, 250]]]);
  const viva = [1, 0.985, 0.982, 0.98, 0.975, 0.97, 0.963, 0.955, 0.945, 0.93, 0.91, 0.88, 0.84, 0.78, 0.69, 0.57, 0.42, 0.24];
  const pinta = () => {
    const q = 1 + mg.valor() / 100, z = 1 + mm.valor() / 100, mu = viva.map((l, i) => l / q ** ((5 * i) / 28)), ho = mu.map((v, i) => v * (i >= 4 && i <= 9 ? z : 1)), tot = suma(mu) + suma(ho), W = s.ancho(), H = 372, med = W / 2, hueco = 24, ancho = med - hueco - 4, tope = Math.max(...ho, ...mu), alto = 18, y = (i: number) => 26 + (17 - i) * alto, k = corte / 5, tipo = (i: number) => (i < 3 ? C.poblacion : i >= k ? C.estimacion : C.muestra);
    const barra = (v: number, i: number, lado: number) => { const w = (v / tope) * ancho; return rec(lado < 0 ? med - hueco - w : med + hueco, y(i), w, alto - 2, tipo(i), i < 3 ? RAYA : ""); };
    const N = conNotas(W, H, txt(med - hueco, 14, "hombres", { a: "end", t: 14 }) + txt(med + hueco, 14, "mujeres", { t: 14 }) + mu.map((v, i) => barra(ho[i], i, -1) + barra(v, i, 1) + (i % 3 ? "" : txt(med, y(i) + 14, 5 * i, { a: "middle", t: 14 }))).join(""), {});
    s.pon(W, N.H, N.s);
    const parte = (a: number, b: number) => (suma(mu.slice(a, b)) + suma(ho.slice(a, b))) / tot, ni = parte(0, 3), ma = parte(k, 18), ad = 1 - ni - ma;
    nota.textContent = `Por cada 100 adultos hay ${num((100 * ni) / ad, 0)} menores de 15 (blanco) y ${num((100 * ma) / ad, 0)} de ${corte} o más (azul): razón de ${num((100 * (ni + ma)) / ad, 0)}. ${z > 1.5 ? "Llegaron trabajadores sin su familia, y la razón baja sin que nadie viva mejor." : `Hay ${num((100 * ma) / ni, 0)} mayores por cada 100 niños.`}`;
  };
  c.dibuja(pinta);
};

/** Dos lugares como rectángulos: la mezcla es el ancho y la tasa, el alto. */
export const kitagawa: Figura = (c) => {
  const s = svg(c.raiz, "Pobreza urbana y rural de dos regiones, con el ancho según su población"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const mc = mando(g, { rotulo: "Región A: parte rural", letra: "c_k", min: 10, max: 90, paso: 5, valor: 60, formato: (v) => `${v} %`, alMover: () => pinta() }), mu = mando(g, { rotulo: "Región A: pobreza urbana", min: 5, max: 60, paso: 1, valor: 20, formato: (v) => `${v} %`, alMover: () => pinta() }), mr = mando(g, { rotulo: "Región A: pobreza rural", min: 5, max: 70, paso: 1, valor: 55, formato: (v) => `${v} %`, alMover: () => pinta() });
  casos([mc, mu, mr], [["El ejemplo", [60, 20, 55]], ["Solo cambia la mezcla", [60, 15, 45]], ["Bajan las tasas, sube el total", [50, 13, 42]]]);
  const pinta = () => {
    const ca = [1 - mc.valor() / 100, mc.valor() / 100], ta = [mu.valor(), mr.valor()], cb = [0.8, 0.2], tb = [15, 45], T = (q: number[], t: number[]) => q[0] * t[0] + q[1] * t[1], W = s.ancho(), H = 306, y0 = 258, alto = 200, Y = (v: number) => y0 - (v / 75) * alto, sep = 26, w = (W - sep) / 2;
    const uno = (x: number, q: number[], t: number[], n: string) => { const a = q[0] * w, tt = T(q, t); return txt(x, 16, n, { w: 600 }) + rec(x, Y(t[0]), a, y0 - Y(t[0]), C.claro, filete) + rec(x + a, Y(t[1]), w - a, y0 - Y(t[1]), C.poblacion, filete) + lin([x, y0], [x + w, y0], C.tinta, 2) + lin([x, Y(tt)], [x + w, Y(tt)], C.estimacion, 5) + txt(x, Y(Math.max(...t, tt)) - 10, `total ${num(tt, 0)}\u00a0%`, { w: 600 }) + txt(x, y0 + 20, `urbano ${pct(q[0])}`, { t: 14 }) + txt(x + w, y0 + 40, `rural ${pct(q[1])}`, { a: "end", t: 14 }); };
    const N = conNotas(W, H, uno(0, ca, ta, "Región A") + uno(w + sep, cb, tb, "Región B"), {});
    s.pon(W, N.H, N.s);
    const d = T(ca, ta) - T(cb, tb), tas = ((ca[0] + 0.8) / 2) * (ta[0] - 15) + ((ca[1] + 0.2) / 2) * (ta[1] - 45);
    nota.textContent = `El total de A menos el de B: ${signo(d, 1)} puntos. Por tasas distintas, ${signo(tas, 1)}. Por mezcla distinta, ${signo(d - tas, 1)}. ${ta[0] < 15 && ta[1] < 45 && d > 0 ? "En cada zona A está mejor, y en total, peor." : Math.abs(tas) < 0.05 && Math.abs(d) > 0.05 ? "Todo viene de cuánta gente hay en cada zona." : "La línea azul es el promedio, con el ancho como peso."}`;
  };
  c.dibuja(pinta);
};

/** Dos rectas de ingreso y el punto imaginario que separa las dos partes de la brecha. */
export const oaxaca: Figura = (c) => {
  const s = svg(c.raiz, "Ingreso según años de estudio, con una recta por grupo"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz), H1 = (x: number) => 600 + 100 * x;
  const mx = mando(g, { rotulo: "Estudios de las mujeres, en promedio", min: 8, max: 14, paso: 0.5, valor: 12, formato: (v) => `${num(v, 1)} años`, alMover: () => pinta() }), mb = mando(g, { rotulo: "Pago a las mujeres por año de estudio", min: 60, max: 110, paso: 5, valor: 90, formato: (v) => `${v} soles`, alMover: () => pinta() }), ma = mando(g, { rotulo: "Constante de las mujeres", min: 400, max: 700, paso: 50, valor: 500, formato: (v) => `${v} soles`, alMover: () => pinta() });
  casos([mx, mb, ma], [["El ejemplo", [12, 90, 500]], ["Mismo pago", [9, 100, 600]], ["Mismos estudios", [11, 85, 500]]]);
  const pinta = () => {
    const x = mx.valor(), b = mb.valor(), a = ma.valor(), M = (v: number) => a + b * v, W = s.ancho(), A = 320, P = plano(W, A, { x: [7, 15], y: [800, 2300], xs: [8, 10, 12, 14], ys: [1000, 1500, 2000], izq: 50, der: 10, arr: 26, aba: 48, rx: "años de estudio" });
    const N = conNotas(W, A, txt(0, 14, "soles al mes. Negro: hombres. Blanco: mujeres", { t: 14 }) + P.marco + P.curva(H1, C.muestra, 3.5) + P.curva(M, C.tinta, 6) + P.curva(M, C.poblacion, 3) + lin([P.X(x), P.Y(H1(x))], [P.X(x), P.Y(M(x))], C.estimacion, 5) + lin([P.X(11), P.Y(1700)], [P.X(x), P.Y(1700)], C.tinta, 2, CORTADA) + circ(P.X(11), P.Y(1700), 9, C.muestra, BORDE) + circ(P.X(x), P.Y(M(x)), 9, C.poblacion, filete) + circ(P.X(x), P.Y(H1(x)), 7, C.estimacion, BORDE), {});
    s.pon(W, N.H, N.s);
    const ex = 100 * (11 - x), no = H1(x) - M(x), t = 1700 - M(x);
    nota.textContent = `Los hombres ganan ${t < 0 ? `${num(-t, 0)} soles menos` : `${num(t, 0)} soles más`}. Explicado por los estudios: ${signo(ex)}. Con los mismos estudios (línea azul): ${signo(no)}. ${ex < 0 && no > 0 ? "Las mujeres estudiaron más, y eso esconde parte de la brecha." : Math.abs(no) < 0.5 ? "A igual educación no queda diferencia." : ex === 0 ? "Los estudios son iguales y no explican nada." : ""}`.trim();
  };
  c.dibuja(pinta);
};

/** La misma tabla contada con distintas mezclas de edad, periodo y generación. */
export const edadCohorte: Figura = (c) => {
  const s = svg(c.raiz, "Efecto de la edad, del año y de la generación que producen los mismos datos"), nota = dice(c.raiz), m = mando(c.raiz, { rotulo: "Puntos por 20 años más de edad", min: -10, max: 30, paso: 5, valor: 10, formato: (v) => signo(v), alMover: () => pinta() });
  casos([m], [["Todo es la edad", [10]], ["Nada es la edad", [0]], ["Doble de edad", [20]]]);
  const pinta = () => {
    const e = m.valor(), p = 10 - e, W = s.ancho(), H = 232, sep = 14, w = (W - 2 * sep) / 3, y0 = 118, k = 72 / 60;
    const uno = (i: number, n: string, l: string[], d: number) => { const x = i * (w + sep), pts = l.map((_, j): P2 => [x + 12 + (j * (w - 24)) / (l.length - 1), y0 - (j - (l.length - 1) / 2) * d * k]); return txt(x, 14, n, { w: 600 }) + rec(x, 26, w, 170, "none", RAYA) + lin([x, y0], [x + w, y0], C.tinta, 1.6, CORTADA) + quebrada(pts, C.estimacion, 5) + pts.map((q) => circ(q[0], q[1], 6, C.estimacion, BORDE)).join("") + txt(x, H - 14, l[0], { t: 14 }) + txt(x + w, H - 14, l[l.length - 1], { a: "end", t: 14 }); };
    const N = conNotas(W, H, uno(0, "Edad", ["20", "40", "60"], e) + uno(1, "Año", ["2005", "2025"], p) + uno(2, W < 480 ? "Nacidos" : "Generación", ["1945", "1965", "1985", "2005"], -p), {});
    s.pon(W, N.H, N.s);
    nota.textContent = `Veinte años más de edad: ${signo(e)}. Veinte años de calendario: ${signo(p)}. Nacer veinte años después: ${signo(-p)}. ${p === 0 ? "Aquí solo importa la edad." : ""} Con cualquier posición sale la misma tabla: 30, 40 y 50 en los dos años.`.replace("  ", " ");
  };
  c.dibuja(pinta);
};

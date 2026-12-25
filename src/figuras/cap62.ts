import { azar, num, suma } from "../comun/numeros";
import { C, casos, circ, dice, elige, el, filete, lin, mando, quebrada, rec, svg, txt, type Figura, type P2 } from "./kit";
import { conNotas } from "./notas";

const CORTADA = 'stroke-dasharray="7 6"', BORDE = 'stroke="#fff" stroke-width="1.5"';

/** Salir ahora o postergar, con lo que se haría si llueve. */
export const arbolEtapas: Figura = (c) => {
  let que = "si";
  const s = svg(c.raiz, "Árbol con la decisión de salir a campo o postergar"), nota = dice(c.raiz);
  elige(c.raiz, [["si", "Hay camionetas"], ["no", "No hay camionetas"]] as const, que, (v) => { que = v; pinta(); }, "Si llueve");
  const m = mando(c.raiz, { rotulo: "Probabilidad de lluvia", min: 0, max: 100, paso: 5, valor: 40, formato: (v) => `${v} %`, alMover: () => pinta() });
  const pinta = () => {
    const p = m.valor() / 100, hay = que === "si", ll = hay ? 18 : 30, sale = p * ll, va = sale <= 10, W = Math.min(s.ancho(), 560), H = 268, x0 = 16, x1 = W * 0.36, x2 = W * 0.62, fin = W - 4;
    const cuadro = (x: number, y: number) => rec(x - 9, y - 9, 18, 18, C.muestra), rama = (a: P2, b: P2, vive: boolean) => lin(a, b, C.tinta, vive ? 4 : 2, vive ? "" : 'opacity="0.4"'), hoja = (y: number, t: string, v: string, vive: boolean) => txt(fin, y - 6, t, { a: "end", t: 14 }) + txt(fin, y + 13, v, { a: "end", t: 16, w: 600, color: vive ? C.tinta : "#5b5030" });
    const Y = { sale: 128, posta: 236, seco: 190, lluvia: 74, camion: 40, espera: 108 }, hx = fin - 92;
    const N = conNotas(W, H, rama([x0, 182], [x1, Y.sale], va) + rama([x0, 182], [hx, Y.posta], !va) + rama([x1, Y.sale], [x2, Y.lluvia], true) + rama([x1, Y.sale], [hx, Y.seco], true) + (hay ? rama([x2, Y.lluvia], [hx, Y.camion], true) : "") + rama([x2, Y.lluvia], [hx, Y.espera], !hay)
      + cuadro(x0, 182) + circ(x1, Y.sale, 10, C.estimacion, BORDE) + cuadro(x2, Y.lluvia)
      + txt(x1, Y.sale - 34, "salir ahora", { a: "middle", t: 14 }) + txt(x1, Y.sale - 16, num(sale, 1), { a: "middle", t: 17, w: 600 }) + txt(x2 + 6, Y.lluvia - 34, `llueve, ${num(100 * p, 0)} %`, { a: "end", t: 14 }) + txt(x2 + 2, Y.lluvia - 16, `${ll}`, { a: "end", t: 17, w: 600 })
      + (hay ? hoja(Y.camion, "camionetas", "18", true) : "") + hoja(Y.espera, "esperar", "30", !hay) + hoja(Y.seco, "no llueve", "0", true) + hoja(Y.posta, "postergar", "10", !va) + txt(0, 16, "Miles de soles", { t: 14 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = `Si llueve, ${hay ? "se alquilan camionetas por 18" : "solo queda esperar, por 30"}. Salir cuesta en promedio ${num(sale, 1)} mil y postergar, 10 mil: ${Math.abs(sale - 10) < 0.01 ? "da lo mismo" : va ? "conviene salir" : "conviene postergar"}.`;
  };
  c.dibuja(pinta);
};

/** Una tabla de ganancias y tres reglas para elegir. */
export const arrepentimiento: Figura = (c) => {
  const O = ["Local fijo", "Virtual", "Mixto"], T = ["Poca", "Regular", "Mucha"], G = [[-40, 30, 90], [10, 20, 30], [-10, 35, 60]], M = T.map((_, j) => Math.max(...G.map((f) => f[j])));
  let que = "peor";
  const s = svg(c.raiz, "Ganancia de tres opciones según cuánta gente venga"), nota = dice(c.raiz);
  elige(c.raiz, [["peor", "Mejor de los peores"], ["lamento", "Menor lamento"], ["iguales", "Todos iguales"]] as const, que, (v) => { que = v; pinta(); }, "Regla");
  const pinta = () => {
    const lam = que === "lamento", V = lam ? G.map((f) => f.map((v, j) => M[j] - v)) : G, r = V.map((f) => (que === "peor" ? Math.min(...f) : lam ? Math.max(...f) : suma(f) / 3)), g = r.indexOf(lam ? Math.min(...r) : Math.max(...r)), W = s.ancho(), izq = 80, a = (W - izq - 72) / 3, h = 50, y0 = 50, H = y0 + 3 * h + 8, sg = (v: number, d = 0) => (v < 0 ? `−${num(-v, d)}` : num(v, d));
    const N = conNotas(W, H, txt(0, 16, lam ? "Lo que se lamentaría, en miles" : "Ganancia, en miles de soles", { t: 14 }) + T.map((t, j) => txt(izq + (j + 0.5) * a, 42, t, { a: "middle", t: 14 })).join("") + txt(W - 4, 42, que === "iguales" ? "promedio" : lam ? "el mayor" : "el menor", { a: "end", t: 14 })
      + V.map((f, i) => { const y = y0 + i * h; return (i === g ? rec(0, y, W, h - 4, "#ffffff", 'fill-opacity="0.75"') : "") + txt(6, y + 29, O[i], { t: 15, w: i === g ? 600 : 400 }) + f.map((v, j) => { const usa = que !== "iguales" && v === r[i]; return rec(izq + j * a + 3, y + 4, a - 6, h - 12, usa ? C.estimacion : C.poblacion, filete) + txt(izq + (j + 0.5) * a, y + 29, sg(v), { a: "middle", t: 16, w: usa ? 600 : 400, color: usa ? "#fff" : "#15171b" }); }).join("") + txt(W - 8, y + 30, sg(r[i], que === "iguales" ? 1 : 0), { a: "end", t: 19, w: 600, color: i === g ? "#15171b" : C.tinta }); }).join(""), {});
    s.pon(W, N.H, N.s);
    nota.textContent = que === "peor" ? "Se mira el peor caso de cada fila. Virtual es la única que nunca pierde." : lam ? "Cada casilla dice cuánto faltó para lo mejor de su columna. Mixto nunca queda a más de 30." : "Con los tres casos igual de probables, mixto gana por poco. Nadie dijo que lo fueran.";
  };
  c.dibuja(pinta);
};

/** Ingresos y costos según cuánta gente vaya. */
export const puntoEquilibrio: Figura = (c) => {
  const s = svg(c.raiz, "Ingresos y costos de un taller según los inscritos"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const mF = mando(g, { rotulo: "Costos fijos", min: 4000, max: 20000, paso: 1000, valor: 12000, formato: (v) => `${num(v, 0)} soles`, alMover: () => pinta() }), mp = mando(g, { rotulo: "Inscripción", min: 150, max: 400, paso: 10, valor: 250, formato: (v) => `${v} soles`, alMover: () => pinta() }), mn = mando(g, { rotulo: "Personas que se esperan", min: 10, max: 140, paso: 5, valor: 90, alMover: () => pinta() });
  casos([mF, mp, mn], [["Con margen", [12000, 250, 90]], ["Muy justo", [12000, 250, 65]], ["Pérdida", [18000, 200, 90]]]);
  const pinta = () => {
    const F = mF.valor(), p = mp.valor(), n = mn.valor(), e = F / (p - 50), tope = 40000, W = s.ancho(), H = 300, x0 = 44, X = (v: number) => x0 + (v / 140) * (W - x0 - 12), Y = (v: number) => H - 40 - (v / tope) * (H - 70), hasta = Math.min(140, tope / p), gana = n * (p - 50) - F, corta = (v: number) => Math.min(tope, v);
    const N = conNotas(W, H, txt(0, 14, "Miles de soles", { t: 14 }) + rec(x0, 30, W - x0 - 12, H - 70, C.poblacion) + [0, 10, 20, 30, 40].map((v) => txt(x0 - 7, Y(1000 * v) + 5, v, { a: "end", t: 14 })).join("") + [0, 50, 100].map((v) => txt(X(v), H - 20, v, { a: "middle", t: 14 })).join("") + txt(W - 12, H - 20, "personas", { a: "end", t: 14 })
      + lin([X(0), Y(F)], [X(140), Y(F + 50 * 140)], C.muestra, 4) + lin([X(0), Y(0)], [X(hasta), Y(corta(p * hasta))], C.estimacion, 4) + lin([X(n), Y(0)], [X(n), Y(corta(Math.max(p * n, F + 50 * n)))], gana >= 0 ? C.estimacion : C.real, 3, CORTADA)
      + (e <= 140 && p * e <= tope ? circ(X(e), Y(p * e), 9, C.tinta, BORDE) : "") + rec(x0 + 8, 38, 14, 14, C.estimacion) + txt(x0 + 28, 50, "ingresos", { t: 14, color: "#15171b" }) + rec(x0 + 8, 60, 14, 14, C.muestra) + txt(x0 + 28, 72, "costos", { t: 14, color: "#15171b" }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = `Se empata con ${Math.ceil(e - 1e-9)} personas. Con ${n} se ${gana === 0 ? "empata" : `${gana > 0 ? "ganan" : "pierden"} ${num(Math.abs(gana), 0)} soles`}.${gana > 0 ? ` Pueden faltar ${Math.floor(n - e + 1e-9)}.` : ""}`;
  };
  c.dibuja(pinta);
};

/** Un gráfico de tornado con tres supuestos que se mueven. */
export const sensibilidadSupuestos: Figura = (c) => {
  const costo = (v: number, t: number, f: number) => (1200 / t) * v + f;
  const s = svg(c.raiz, "Cuánto mueve cada supuesto el costo del campo"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const mv = mando(g, { rotulo: "Soles por visita", min: 12, max: 20, paso: 1, valor: 15, alMover: () => pinta() }), mt = mando(g, { rotulo: "Visitas con entrevista", min: 40, max: 60, paso: 5, valor: 50, formato: (v) => `${v} %`, alMover: () => pinta() }), mf = mando(g, { rotulo: "Gastos fijos", min: 27000, max: 35000, paso: 1000, valor: 30000, formato: (v) => `${num(v, 0)}`, alMover: () => pinta() });
  casos([mv, mt, mf], [["Lo previsto", [15, 50, 30000]], ["Todo a favor", [12, 60, 27000]], ["Todo en contra", [20, 40, 35000]]]);
  const pinta = () => {
    const F: [string, number, number, string, string][] = [["Costo por visita", costo(12, 0.5, 30000), costo(20, 0.5, 30000), "12", "20"], ["Visitas con entrevista", costo(15, 0.6, 30000), costo(15, 0.4, 30000), "60 %", "40 %"], ["Gastos fijos", costo(15, 0.5, 27000), costo(15, 0.5, 35000), "27 mil", "35 mil"]];
    const x = costo(mv.valor(), mt.valor() / 100, mf.valor()), W = s.ancho(), H = 260, X = (v: number) => 10 + ((v - 48000) / 50000) * (W - 20), h = 60;
    const N = conNotas(W, H, F.map(([n, a, b, ta, tb], i) => { const y = 14 + i * h; return txt(X(66000), y, n, { a: "middle", t: 14 }) + rec(X(a), y + 8, X(b) - X(a), 28, C.estimacion, filete) + txt(X(a) - 6, y + 28, ta, { a: "end", t: 14 }) + txt(X(b) + 6, y + 28, tb, { t: 14 }); }).join("") + F.map((_, i) => lin([X(66000), 22 + i * h], [X(66000), 50 + i * h], "#ffffff", 3)).join("") + lin([X(48000), 204], [X(98000), 204]) + [50, 60, 70, 80, 90].map((v) => txt(X(1000 * v), 222, v, { a: "middle", t: 14 })).join("") + circ(X(x), 204, 9, C.real, BORDE) + txt(0, 250, "Costo total, en miles de soles", { t: 14 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = `Con estos valores el campo cuesta ${num(x, 0)} soles. ${x === 95000 ? "Los tres en contra se multiplican entre sí: pasa del extremo de cualquier barra." : x === 66000 ? "La barra más ancha es el supuesto que más conviene averiguar." : `Son ${num(Math.abs(x - 66000), 0)} ${x > 66000 ? "más" : "menos"} de lo previsto.`}`;
  };
  c.dibuja(pinta);
};

/** Cuatro mil campos simulados y un presupuesto. */
export const simulacionMontecarlo: Figura = (c) => {
  const tri = (u: number, a: number, m: number, b: number) => (u < (m - a) / (b - a) ? a + Math.sqrt(u * (b - a) * (m - a)) : b - Math.sqrt((1 - u) * (b - a) * (b - m))), r = azar(3), U = [...Array(4000)].map(() => [r(), r()]);
  const S = { aparte: U.map(([u, v]) => tri(u, 20, 24, 40) * tri(v, 900, 1000, 1400)), juntos: U.map(([u]) => tri(u, 20, 24, 40) * tri(u, 900, 1000, 1400)) };
  let que: "aparte" | "juntos" = "aparte";
  const s = svg(c.raiz, "Costo de cuatro mil trabajos de campo simulados"), nota = dice(c.raiz);
  elige(c.raiz, [["aparte", "Por separado"], ["juntos", "Van juntos"]] as const, que, (v) => { que = v; pinta(); }, "Días y costo por día");
  const m = mando(c.raiz, { rotulo: "Presupuesto", min: 18, max: 56, paso: 1, valor: 24, formato: (v) => `${v} mil`, alMover: () => pinta() });
  casos([m], [["El más probable", [24]], ["El promedio", [31]], ["8 de cada 10", [36]]]);
  const pinta = () => {
    const B = 1000 * m.valor(), D = S[que], K = Array<number>(38).fill(0);
    D.forEach((x) => { K[Math.min(37, Math.max(0, Math.floor(x / 1000) - 18))]++; });
    const ok = D.filter((x) => x <= B).length / D.length, W = s.ancho(), H = 260, X = (v: number) => 8 + ((v - 18) / 38) * (W - 16), mx = 380;
    const N = conNotas(W, H, txt(0, 14, "Cuatro mil campos simulados", { t: 14 }) + K.map((n, i) => { const h = (n / mx) * (H - 80), x = X(18 + i); return n ? rec(x + 0.5, H - 44 - h, X(19) - X(18) - 1, h, 1000 * (19 + i) <= B ? C.estimacion : C.real) : ""; }).join("") + lin([X(18), H - 44], [X(56), H - 44]) + lin([X(B / 1000), 26], [X(B / 1000), H - 44], C.tinta, 3) + [20, 30, 40, 50].map((v) => txt(X(v), H - 24, v, { a: "middle", t: 14 })).join("") + txt(W - 8, H - 4, "miles de soles", { a: "end", t: 14 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = `Con ${m.valor()} mil soles alcanza en ${num(100 * ok, 0)} de cada 100. ${m.valor() === 24 ? "Es lo que da multiplicar los valores más probables." : que === "juntos" ? "Cuando un campo largo es también más caro por día, hay más casos extremos." : ok > 0.995 ? "Casi nunca falta, y quizá se reserva dinero de más." : "En rojo, los que se pasan."}`;
  };
  c.dibuja(pinta);
};

/** Tres meses de demanda y un tope de producción. */
export const promedioEnganoso: Figura = (c) => {
  const s = svg(c.raiz, "Sillas pedidas y vendidas en tres meses"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const mk = mando(g, { rotulo: "Sillas que se preparan", min: 50, max: 160, paso: 10, valor: 100, alMover: () => pinta() }), mv = mando(g, { rotulo: "Diferencia entre meses", min: 0, max: 80, paso: 10, valor: 50, alMover: () => pinta() });
  casos([mk, mv], [["Capacidad promedio", [100, 50]], ["Meses iguales", [100, 0]], ["Con holgura", [150, 50]]]);
  const pinta = () => {
    const k = mk.valor(), v = mv.valor(), D = [100 - v, 100, 100 + v], V = D.map((d) => Math.min(d, k)), m = suma(V) / 3, W = s.ancho(), H = 262, x0 = 6, a = (W - x0 - 4) / 3, Y = (q: number) => H - 32 - (q / 190) * (H - 62);
    const N = conNotas(W, H, D.map((d, i) => { const x = x0 + i * a + a * 0.18, w = a * 0.64; return rec(x, Y(d), w, Y(0) - Y(d), C.poblacion, filete) + rec(x, Y(V[i]), w, Y(0) - Y(V[i]), C.estimacion, filete) + txt(x + w / 2, Y(d) - 7, d, { a: "middle", t: 15, w: 600 }) + txt(x + w / 2, H - 12, ["mes flojo", "regular", "fuerte"][i], { a: "middle", t: 14 }); }).join("") + lin([0, Y(k)], [W, Y(k)], C.real, 3, CORTADA) + lin([0, Y(0)], [W, Y(0)]) + txt(0, 16, "Blanco: lo que piden. Azul: lo que se vende", { t: 14 }), {});
    s.pon(W, N.H, N.s);
    const plan = Math.min(100, k);
    nota.textContent = `Se venden ${num(m, 1)} en promedio. ${plan - m > 0.05 ? `El plan con la demanda promedio prometía ${plan}: lo que sobra un mes no se vende en otro.` : v === 0 ? "Sin diferencias entre meses, el promedio sirve." : "Aquí el tope no cambia nada y el promedio sirve."}`;
  };
  c.dibuja(pinta);
};

/** El puntaje que se espera según lo que uno dice y lo que cree. */
export const aciertoPronosticos: Figura = (c) => {
  const s = svg(c.raiz, "Puntaje de Brier esperado según la probabilidad que se dice"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const mr = mando(g, { rotulo: "Probabilidad real", min: 0, max: 100, paso: 5, valor: 60, formato: (v) => `${v} %`, alMover: () => pinta() }), md = mando(g, { rotulo: "La que se dice", min: 0, max: 100, paso: 5, valor: 90, formato: (v) => `${v} %`, alMover: () => pinta() });
  casos([mr, md], [["Exagerar", [60, 90]], ["Decir lo que se cree", [60, 60]], ["No comprometerse", [90, 50]]]);
  const pinta = () => {
    const r = mr.valor() / 100, d = md.valor() / 100, e = (x: number) => r * (x - 1) ** 2 + (1 - r) * x * x, W = s.ancho(), H = 270, x0 = 40, X = (v: number) => x0 + v * (W - x0 - 14), Y = (v: number) => H - 44 - v * (H - 74);
    const N = conNotas(W, H, txt(0, 14, "Puntaje esperado: menor es mejor", { t: 14 }) + rec(x0, 30, W - x0 - 14, H - 74, C.poblacion) + [0, 0.5, 1].map((v) => txt(x0 - 7, Y(v) + 5, num(v, 1), { a: "end", t: 14 }) + txt(X(v), H - 24, `${100 * v}`, { a: "middle", t: 14 })).join("") + quebrada([...Array(41)].map((_, i): P2 => [X(i / 40), Y(e(i / 40))]), C.muestra, 4) + lin([X(r), Y(0)], [X(r), Y(e(r))], C.real, 3, CORTADA) + circ(X(r), Y(e(r)), 6, C.real, BORDE) + circ(X(d), Y(e(d)), 9, C.estimacion, BORDE) + txt(W - 14, H - 4, "probabilidad que se dice, en %", { a: "end", t: 14 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = `Diciendo ${num(100 * d, 0)} % se espera un puntaje de ${num(e(d), 2)}. ${Math.abs(d - r) < 0.001 ? "Es el menor posible: conviene decir lo que se cree." : `El menor posible es ${num(e(r), 2)}, y sale al decir ${num(100 * r, 0)} %.`}`;
  };
  c.dibuja(pinta);
};

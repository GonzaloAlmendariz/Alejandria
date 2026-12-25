import { fijo, num } from "../comun/numeros";
import { C, casos, circ, cuenta, dato, dice, el, filete, lin, mando, quebrada, rec, svg, txt, type Figura, type P2 } from "./kit";

const redondo = (v: number, k = 2) => Math.round(v * 10 ** k) / 10 ** k;
const miles = (v: number) => { const t = String(Math.round(Math.abs(v))); return (v < 0 ? "−" : "") + (t.length > 4 ? t.replace(/\B(?=(\d{3})+$)/g, " ") : t); };
/** Barras una debajo de otra, con su rótulo encima. */
const barras = (W: number, D: [string, number, string][], tope: number) => D.map(([n, v, col], i) => txt(4, i * 56 + 17, n, { w: 600 }) + rec(4, i * 56 + 25, (Math.max(0, Math.min(v, tope)) / tope) * (W - 8), 24, col, filete)).join("");

/** Altas de cada año. El punto marca el momento en que ya lo usa la parte F. */
export const adopcionProducto: Figura = (c) => {
  let p = 0.03, q = 0.38, F = 0.46;
  const s = svg(c.raiz, "Altas de cada año de un producto nuevo"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const mp = mando(G, { rotulo: "Por cuenta propia", letra: "p", min: 0.01, max: 0.1, paso: 0.01, valor: p, formato: (v) => fijo(v), alMover: (v) => { p = redondo(v); pinta(); } });
  const mq = mando(G, { rotulo: "Imitación", letra: "q", min: 0.1, max: 0.6, paso: 0.01, valor: q, formato: (v) => fijo(v), alMover: (v) => { q = redondo(v); pinta(); } });
  const mF = mando(G, { rotulo: "Ya lo usa", letra: "F", min: 0, max: 0.98, paso: 0.01, valor: F, formato: (v) => fijo(v), alMover: (v) => { F = redondo(v); pinta(); } });
  const pinta = () => {
    const W = s.ancho(), usa = (t: number) => { const e = Math.exp(-(p + q) * t); return (1 - e) / (1 + (q / p) * e); }, altas = (f: number) => (p + q * f) * (1 - f);
    const t = -Math.log((1 - F) / (1 + (q / p) * F)) / (p + q), fin = Math.max(16, Math.ceil(t) + 1), X = (a: number) => 6 + (a / fin) * (W - 16), Y = (v: number) => 176 - (v / 0.2) * 150, v = altas(F), cima = q > p ? Math.log(q / p) / (p + q) : 0;
    s.pon(W, 212, lin([4, 176], [W - 4, 176]) + quebrada([...Array(81)].map((_, i): P2 => { const a = (i * fin) / 80; return [X(a), Y(altas(usa(a)))]; }), C.estimacion, 5) + circ(X(t), Y(v), 8, C.muestra) + txt(4, 202, "inicio", { t: 14 }) + txt(W - 4, 202, `año ${fin}`, { t: 14, a: "end" }));
    cuenta(c.raiz, `= (${dato(mp, fijo(p))} + ${dato(mq, fijo(q))} × ${dato(mF, fijo(F))}) × (1 − ${fijo(F)}) = <b>${num(v, 4)}</b>`);
    nota.textContent = `El punto es el año ${num(t, 1)}. En ese ritmo se suman ${num(100 * v, 1)} de cada 100 al año. ${Math.abs(t - cima) < 0.35 ? "Es el momento de más altas." : t < cima ? "Todavía faltan años para el máximo." : "El máximo ya pasó: quedan pocos por sumar."}`;
  };
  casos([mp, mq, mF], [["Recién lanzado", [0.03, 0.38, 0.03]], ["Punto más alto", [0.03, 0.38, 0.46]], ["Casi todos", [0.03, 0.38, 0.9]]]);
  c.dibuja(pinta);
};

/** Lo pendiente en seis meses, si cada mes entra y sale lo mismo. */
export const entradasSalidas: Figura = (c) => {
  let H = 450, e = 100, a = 90;
  const s = svg(c.raiz, "Expedientes pendientes durante seis meses"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const mH = mando(G, { rotulo: "Había", letra: "H", min: 0, max: 600, paso: 10, valor: H, alMover: (v) => { H = v; pinta(); } });
  const me = mando(G, { rotulo: "Entran al mes", letra: "e", min: 0, max: 200, paso: 5, valor: e, alMover: (v) => { e = v; pinta(); } });
  const ma = mando(G, { rotulo: "Salen al mes", letra: "s", min: 0, max: 200, paso: 5, valor: a, alMover: (v) => { a = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), n = 7, u = (W - 8) / n, v = [...Array(n)].map((_, i) => Math.max(0, H + i * (e - a))), tope = Math.max(600, ...v), d = e - a;
    s.pon(W, 212, v.map((x, i) => rec(4 + i * u + 3, 180 - (x / tope) * 150, u - 6, (x / tope) * 150, i === 0 ? C.poblacion : C.estimacion, filete) + txt(4 + i * u + u / 2, 172 - (x / tope) * 150, Math.round(x), { a: "middle", t: 14 })).join("") + lin([4, 180], [W - 4, 180]) + txt(4 + u / 2, 203, "hoy", { a: "middle", t: 14 }) + txt(W - 4, 203, "seis meses", { a: "end", t: 14 }));
    cuenta(c.raiz, `= ${dato(mH, H)} + ${dato(me, e)} − ${dato(ma, a)} = <b>${H + d}</b>`);
    nota.textContent = d > 0 ? `Entran ${d} más de los que salen, y la pila crece todos los meses.` : d === 0 ? "Entra lo mismo que sale. La pila no se mueve, tampoco baja." : `Salen ${-d} más de los que entran. ${H === 0 ? "No hay nada pendiente." : `La pila se acaba en ${num(H / -d, 0)} meses.`}`;
  };
  casos([mH, me, ma], [["Entran menos y sube", [450, 100, 90]], ["Empate", [450, 90, 90]], ["Ponerse al día", [460, 100, 130]]]);
  c.dibuja(pinta);
};

/** El día partido en dos: mientras hubo producto y cuando ya no. */
export const demandaOculta: Figura = (c) => {
  let V = 48, h = 0.6;
  const s = svg(c.raiz, "Ventas del día mientras hubo producto y ventas que faltaron"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const mV = mando(G, { rotulo: "Vendido", letra: "V", min: 5, max: 100, paso: 1, valor: V, alMover: (v) => { V = v; pinta(); } });
  const mh = mando(G, { rotulo: "Parte del día en que hubo", letra: "h", min: 0.2, max: 1, paso: 0.05, valor: h, formato: (v) => fijo(v), alMover: (v) => { h = redondo(v); pinta(); } });
  const pinta = () => {
    const W = s.ancho(), total = V / h, L = W - 8, falta = total - V;
    s.pon(W, 118, txt(4, 17, `Vendido: ${V}`, { w: 600 }) + rec(4, 28, L * h, 44, C.muestra, filete) + (h < 1 ? rec(4 + L * h, 28, L * (1 - h), 44, C.estimacion, filete) : "") + (h < 1 ? txt(W - 4, 17, `Faltó: ${num(falta, 0)}`, { a: "end", w: 600 }) : "") + txt(4, 96, "abre", { t: 14 }) + txt(W - 4, 96, "cierra", { t: 14, a: "end" }));
    cuenta(c.raiz, `= ${dato(mV, V)} / ${dato(mh, fijo(h))} = <b>${num(total, 1)}</b>`);
    nota.textContent = h === 1 ? "Hubo todo el día: la venta es lo que la gente quería." : `Se agotó con ${num(100 * (1 - h), 0)} % del día por delante. La gente quería unas ${num(total, 0)} y el registro dice ${V}.`;
  };
  casos([mV, mh], [["La farmacia", [48, 0.6]], ["Puesto de vacunas", [90, 0.75]], ["No se agotó", [48, 1]]]);
  c.dibuja(pinta);
};

/** Ventas inventadas y fijas de 30 meses, y los pedidos que salen de la regla. */
const VENTAS = [94, 99, 100, 105, 86, 100, 113, 101, 80, 94, 122, 110, 102, 98, 107, 97, 108, 100, 102, 97, 99, 89, 97, 104, 104, 102, 102, 104, 94, 98, 98, 98, 108, 85, 84, 105];
export const efectoLatigo: Figura = (c) => {
  let L = 2, m = 4;
  const s = svg(c.raiz, "Ventas al público y pedidos al proveedor, mes a mes"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const mL = mando(G, { rotulo: "Meses que tarda el pedido", letra: "L", min: 1, max: 6, paso: 1, valor: L, alMover: (v) => { L = v; pinta(); } });
  const mm = mando(G, { rotulo: "Meses que se promedian", letra: "m", min: 1, max: 12, paso: 1, valor: m, alMover: (v) => { m = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), r = L / m, v = (1 + r) ** 2 + r ** 2, n = 24, X = (i: number) => 6 + (i / (n - 1)) * (W - 12);
    const vende = VENTAS.slice(12), pide = vende.map((x, i) => x + r * (x - VENTAS[12 + i - m])), tope = Math.max(24, ...pide.map((x) => Math.abs(x - 100))), Y = (x: number) => 112 - ((x - 100) / tope) * 74;
    s.pon(W, 204, quebrada(pide.map((x, i): P2 => [X(i), Y(x)]), C.estimacion, 3) + quebrada(vende.map((x, i): P2 => [X(i), Y(x)]), C.muestra, 4) + txt(4, 18, "En azul, lo que pide la tienda", { w: 600 }) + txt(4, 200, "En negro, lo que compra el público", { w: 600 }));
    cuenta(c.raiz, `= (1 + ${dato(mL, L)} / ${dato(mm, m)})<sup>2</sup> + (${L} / ${m})<sup>2</sup> = <b>${num(v, 2)}</b>`);
    nota.textContent = `Las ventas son las mismas con cualquier regla. Con esta, los pedidos varían cerca de ${num(Math.sqrt(v), 1)} veces lo que varían las ventas.`;
  };
  casos([mL, mm], [["El ejemplo", [2, 4]], ["Espera larga", [6, 3]], ["Más historia", [2, 12]]]);
  c.dibuja(pinta);
};

/** Valor de los dos caminos según la probabilidad de que la demanda sea alta. */
export const opcionAmpliar: Figura = (c) => {
  let p = 0.5, k = 5;
  const s = svg(c.raiz, "Valor de construir grande hoy y de empezar en pequeño"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const mp = mando(G, { rotulo: "Probabilidad de demanda alta", letra: "p", min: 0, max: 1, paso: 0.05, valor: p, formato: (v) => fijo(v), alMover: (v) => { p = redondo(v); pinta(); } });
  const mk = mando(G, { rotulo: "Costo de ampliar", letra: "c", min: 3, max: 9, paso: 1, valor: k, alMover: (v) => { k = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), chico = (x: number) => x * (16 - k) + (1 - x) * 6 - 6, grande = (x: number) => 10 * x - 4, X = (x: number) => 8 + x * (W - 16), Y = (v: number) => 120 - v * 12.5, a = chico(p), b = grande(p);
    s.pon(W, 208, lin([4, Y(0)], [W - 4, Y(0)], C.tinta, 1.6, 'stroke-dasharray="5 5"') + quebrada([[X(0), Y(grande(0))], [X(1), Y(grande(1))]], C.muestra, 4) + quebrada([[X(0), Y(chico(0))], [X(1), Y(chico(1))]], C.estimacion, 5) + circ(X(p), Y(b), 8, C.muestra) + circ(X(p), Y(a), 8, C.estimacion, filete) + txt(4, 18, "Azul: pequeño y ampliable", { w: 600 }) + txt(4, 38, "Negro: grande hoy", { w: 600 }) + txt(4, 200, "nunca alta", { t: 14 }) + txt(W - 4, 200, "siempre alta", { t: 14, a: "end" }));
    cuenta(c.raiz, `= ${dato(mp, fijo(p))} × (16 − ${dato(mk, k)}) + (1 − ${fijo(p)}) × 6 − 6 = <b>${num(a, 2)}</b>`);
    nota.textContent = Math.abs(a - b) < 0.005 ? "Los dos caminos valen lo mismo." : a > b ? `Empezar en pequeño vale ${num(a, 2)} y hacerlo grande, ${num(b, 2)}. Poder decidir después vale ${num(a - b, 2)} millones.` : `Aquí gana hacerlo grande hoy: ${num(b, 2)} contra ${num(a, 2)}. Hay poca duda que despejar.`;
  };
  casos([mp, mk], [["El ejemplo", [0.5, 5]], ["Casi seguro", [0.9, 5]], ["Ampliar es caro", [0.5, 8]]]);
  c.dibuja(pinta);
};

/** Cien futuros: diez niveles de sequía por diez de demanda. */
export const planRobusto: Figura = (c) => {
  let g = 9, corrige = 0;
  const s = svg(c.raiz, "Cien futuros posibles, y en cuáles cumple el plan"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const mg = mando(G, { rotulo: "Agua de reserva en el plan", min: 0, max: 18, paso: 1, valor: g, alMover: (v) => { g = v; pinta(); } });
  const mc = mando(G, { rotulo: "Agua extra al revisarlo", min: 0, max: 8, paso: 1, valor: corrige, alMover: (v) => { corrige = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), u = Math.min(18, (W - 20) / 10), x0 = (W - 10 * u) / 2; let k = 0, d = "";
    for (let i = 0; i < 10; i++) for (let j = 0; j < 10; j++) { const bien = i + j <= g + corrige; if (bien) k++; d += rec(x0 + i * u + 1, 28 + (9 - j) * u + 1, u - 2, u - 2, bien ? C.estimacion : C.poblacion, filete); }
    s.pon(W, 56 + 10 * u, d + txt(W / 2, 17, "arriba, más sequía", { a: "middle", t: 14 }) + txt(W / 2, 48 + 10 * u, "a la derecha, más gente", { a: "middle", t: 14 }));
    cuenta(c.raiz, `= ${k} / 100 = <b>${fijo(k / 100)}</b>`);
    nota.textContent = k === 100 ? "Cumple en los cien futuros probados. Falta ver cuánto cuesta esa reserva." : `En azul, los ${k} futuros en que alcanza el agua. ${k > 0 ? "Falla en la esquina de arriba a la derecha, cuando coinciden sequía y mucha gente." : "No alcanza en ninguno."}`;
    void mg; void mc;
  };
  casos([mg, mc], [["Plan fijo", [9, 0]], ["Plan que se revisa", [9, 5]], ["Poca reserva", [3, 0]]]);
  c.dibuja(pinta);
};

/** Reservas separadas contra una sola. */
export const reservaConjunta: Figura = (c) => {
  let sigma = 2, n = 9, z = 0.84;
  const s = svg(c.raiz, "Reservas separadas y reserva común"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const mz = mando(G, { rotulo: "Seguridad pedida", letra: "z", min: 0, max: 2, paso: 0.01, valor: z, formato: (v) => fijo(v), alMover: (v) => { z = redondo(v); pinta(); } });
  const ms = mando(G, { rotulo: "Variación de cada proyecto", letra: "σ", min: 1, max: 5, paso: 1, valor: sigma, alMover: (v) => { sigma = v; pinta(); } });
  const mn = mando(G, { rotulo: "Proyectos", letra: "n", min: 1, max: 25, paso: 1, valor: n, alMover: (v) => { n = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), junta = z * sigma * Math.sqrt(n), aparte = z * sigma * n, tope = Math.max(aparte, 0.01), u = (W - 8) / n;
    s.pon(W, 116, barras(W, [[`Cada uno la suya: ${num(aparte, 1)}`, aparte, C.poblacion], [`Una para todos: ${num(junta, 1)}`, junta, C.estimacion]], tope) + (z > 0 ? [...Array(n - 1)].map((_, i) => lin([4 + (i + 1) * u, 25], [4 + (i + 1) * u, 49], C.tinta, 1.6)).join("") : ""));
    cuenta(c.raiz, `= ${dato(mz, fijo(z))} × ${dato(ms, sigma)} × √(${dato(mn, n)}) = <b>${num(junta, 2)}</b>`);
    nota.textContent = z === 0 ? "Sin reserva alcanza la mitad de las veces." : n === 1 ? "Con un solo proyecto no hay con quién compartir." : `Con una sola bastan ${num(junta, 1)} en lugar de ${num(aparte, 1)}, si los proyectos se pasan por razones distintas.`;
  };
  casos([mz, ms, mn], [["Nueve proyectos", [0.84, 2, 9]], ["Uno solo", [0.84, 2, 1]], ["Más seguridad", [1.64, 2, 9]]]);
  c.dibuja(pinta);
};

/** Lo que queda después de cada paso. */
export const cadenaCondiciones: Figura = (c) => {
  let p = 0.9, n = 7;
  const s = svg(c.raiz, "Probabilidad de que el plan siga en pie después de cada paso"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const mp = mando(G, { rotulo: "Probabilidad de cada paso", min: 0.5, max: 1, paso: 0.01, valor: p, formato: (v) => fijo(v), alMover: (v) => { p = redondo(v); pinta(); } });
  const mn = mando(G, { rotulo: "Pasos", min: 1, max: 12, paso: 1, valor: n, alMover: (v) => { n = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), u = (W - 8) / (n + 1), v = p ** n;
    s.pon(W, 206, [...Array(n + 1)].map((_, i) => { const x = p ** i; return rec(4 + i * u + 2, 174 - x * 140, u - 4, x * 140, i === 0 ? C.poblacion : i === n ? C.muestra : C.estimacion, filete); }).join("") + lin([4, 174], [W - 4, 174]) + txt(4, 198, "inicio", { t: 14 }) + txt(W - 4, 198, n === 1 ? "un paso" : `${n} pasos`, { t: 14, a: "end" }) + txt(W - 4, 20, `queda ${num(100 * v, 0)} %`, { a: "end", w: 600 }));
    cuenta(c.raiz, `= ${dato(mp, fijo(p))}<sup>${dato(mn, n)}</sup> = <b>${num(v, 3)}</b>`);
    nota.textContent = p === 1 ? "Si cada paso es seguro, el plan también." : `Cada paso sale ${num(100 * p, 0)} de cada 100 veces. ${n === 1 ? "Con un paso," : `Los ${n} juntos,`} ${num(100 * v, 0)} de cada 100.`;
  };
  casos([mp, mn], [["Siete pasos", [0.9, 7]], ["Un paso menos", [0.9, 6]], ["Pasos más firmes", [0.98, 7]]]);
  c.dibuja(pinta);
};

/** Dos listas de riesgos que se cruzan, y los que nadie escribió. */
export const fracasoImaginado: Figura = (c) => {
  let a = 12, b = 10, k = 5;
  const s = svg(c.raiz, "Riesgos escritos por dos grupos y riesgos que faltarían"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const ma = mando(G, { rotulo: "Escribió el primer grupo", letra: "a", min: 5, max: 20, paso: 1, valor: a, alMover: (v) => { a = v; pinta(); } });
  const mb = mando(G, { rotulo: "Escribió el segundo", letra: "b", min: 5, max: 20, paso: 1, valor: b, alMover: (v) => { b = v; pinta(); } });
  const mk = mando(G, { rotulo: "Están en las dos listas", letra: "c", min: 1, max: 20, paso: 1, valor: k, alMover: (v) => { k = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), j = Math.min(k, a, b), t = (a * b) / j, hay = a + b - j, falta = Math.max(0, Math.round(t - hay)), por = Math.floor((W - 8) / 26);
    const D = [...Array(a - j).fill(C.poblacion), ...Array(j).fill(C.muestra), ...Array(b - j).fill(C.estimacion)] as string[], f1 = Math.ceil(D.length / por), ver = Math.min(falta, por * 3);
    const y2 = 30 + f1 * 26 + 24, f2 = Math.ceil(ver / por);
    s.pon(W, y2 + Math.max(1, f2) * 26 + 8, txt(4, 17, `Escritos: ${hay}`, { w: 600 }) + D.map((col, i) => circ(16 + (i % por) * 26, 40 + Math.floor(i / por) * 26, 9, col, filete)).join("") + txt(4, y2, falta > ver ? `Faltarían: ${falta}, se dibujan ${ver}` : `Faltarían: ${falta}`, { w: 600 }) + [...Array(ver)].map((_, i) => circ(16 + (i % por) * 26, y2 + 20 + Math.floor(i / por) * 26, 9, "none", `stroke="${C.tinta}" stroke-width="2" stroke-dasharray="4 3"`)).join(""));
    cuenta(c.raiz, `= ${dato(ma, a)} × ${dato(mb, b)} / ${dato(mk, j)} = <b>${num(t, 1)}</b>`);
    nota.textContent = `En negro, los ${j} que están en las dos listas. ${j <= 2 ? "Con tan pocas coincidencias, la estimación es muy insegura." : falta === 0 ? "Los grupos coinciden tanto que casi no faltaría nada." : "Cuantos más coinciden, menos quedan por encontrar."}`;
  };
  casos([ma, mb, mk], [["El ejemplo", [12, 10, 5]], ["Casi completa", [12, 10, 9]], ["Falta mucho", [12, 10, 2]]]);
  c.dibuja(pinta);
};

/** Lo gastado queda fuera; se compara lo que falta con lo que valdrá. */
export const dineroGastado: Figura = (c) => {
  let V = 30, f = 40, ya = 80;
  const s = svg(c.raiz, "Lo ya gastado, lo que falta gastar y lo que se obtendrá"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const mV = mando(G, { rotulo: "Valdrá terminado", letra: "V", min: 0, max: 100, paso: 5, valor: V, alMover: (v) => { V = v; pinta(); } });
  const mf = mando(G, { rotulo: "Falta gastar", letra: "f", min: 0, max: 100, paso: 5, valor: f, alMover: (v) => { f = v; pinta(); } });
  const my = mando(G, { rotulo: "Ya se gastó", min: 0, max: 100, paso: 5, valor: ya, alMover: (v) => { ya = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), d = V - f;
    s.pon(W, 172, `<g opacity=".45">${rec(4, 25, (ya / 100) * (W - 8), 24, C.poblacion, filete + ' stroke-dasharray="6 5"')}</g>` + txt(4, 17, `Ya gastado: ${ya}, no vuelve`, { w: 600 }) + `<g transform="translate(0 56)">${barras(W, [[`Falta gastar: ${f}`, f, C.muestra], [`Valdrá: ${V}`, V, C.estimacion]], 100)}</g>`);
    cuenta(c.raiz, `= ${dato(mV, V)} − ${dato(mf, f)} = <b>${miles(d)}</b>`);
    nota.textContent = `${d > 0 ? `Conviene terminar: deja ${d} desde hoy.` : d < 0 ? `Conviene parar: seguir pierde ${-d} más.` : "Da igual terminar o parar."} Mueve lo ya gastado y verás que la respuesta no cambia.`;
    void my;
  };
  casos([mV, mf, my], [["El sistema", [30, 40, 80]], ["Falta poco", [30, 20, 80]], ["Recién empezado", [30, 40, 5]]]);
  c.dibuja(pinta);
};

/** Los dos límites sobre una recta de precios. */
export const zonaAcuerdo: Figura = (c) => {
  let M = 85, m = 58;
  const s = svg(c.raiz, "Límite de quien paga y límite de quien cobra"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const mM = mando(G, { rotulo: "Máximo de quien paga", letra: "M", min: 30, max: 120, paso: 1, valor: M, alMover: (v) => { M = v; pinta(); } });
  const mm = mando(G, { rotulo: "Mínimo de quien cobra", letra: "m", min: 30, max: 120, paso: 1, valor: m, alMover: (v) => { m = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), X = (v: number) => 10 + ((v - 30) / 90) * (W - 20), d = M - m;
    s.pon(W, 176, txt(4, 17, `Quien paga: hasta ${M}`, { w: 600 }) + rec(X(30), 26, X(M) - X(30), 26, C.estimacion, filete) + (d > 0 ? rec(X(m), 62, X(M) - X(m), 26, C.poblacion, filete) : "") + rec(X(m), 98, X(120) - X(m), 26, C.muestra, filete) + txt(4, 148, `Quien cobra: desde ${m}`, { w: 600 }) + (d > 0 ? "" : txt(W / 2, 81, "no hay zona de acuerdo", { a: "middle", t: 14 })));
    cuenta(c.raiz, `= ${dato(mM, M)} − ${dato(mm, m)} = <b>${miles(d)}</b>`);
    nota.textContent = d > 0 ? `En blanco, los precios que les convienen a los dos: de ${m} a ${M} mil soles.` : d === 0 ? `Solo hay un precio posible: ${m} mil soles.` : `Faltan ${-d} mil soles para que los dos ganen con el trato. Queda cambiar el alcance o no firmar.`;
  };
  casos([mM, mm], [["El ejemplo", [85, 58]], ["Tienes otro cliente mejor", [85, 78]], ["Sin trato", [48, 55]]]);
  c.dibuja(pinta);
};

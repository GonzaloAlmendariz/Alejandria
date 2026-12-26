import { azar, fijo, num } from "../comun/numeros";
import { boton, C, casos, circ, cuenta, dato, dice, elige, el, fila, filete, lin, mando, quebrada, rec, svg, txt, type Figura, type P2 } from "./kit";
import { conNotas } from "./notas";

const CORTADA = 'stroke-dasharray="7 6"', SUAVE = "rgba(22,25,31,.2)";
const pct = (v: number, d = 0) => `${fijo(100 * v, d)} %`;
const tope = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
type Lienzo = ReturnType<typeof svg>;
const pon = (s: Lienzo, W: number, H: number, d: string, o: Parameters<typeof conNotas>[3]) => { const N = conNotas(W, H, d, o); s.pon(N.W, N.H, N.s); };
const revuelve = (r: () => number, n: number) => [...Array(n).keys()].map((i) => [r(), i]).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
const eje = (x0: number, W: number, y: number, v: number[], X: (v: number) => number, t: (v: number) => string) => lin([x0, y], [W, y], C.tinta, 1.5) + v.map((q, i) => txt(X(q), y + 20, t(q), { a: i === v.length - 1 ? "end" : "middle", t: 14 })).join("");

/** Treinta comunidades por distancia y tamaño, y las que se visitan según la regla. */
export const seleccionCasos: Figura = (c) => {
  let que = "sorteo", k = 6, sem = 4;
  const s = svg(c.raiz, "Treinta comunidades según su distancia y su tamaño, con las elegidas"), nota = dice(c.raiz);
  elige(c.raiz, [["sorteo", "Sorteo"], ["variacion", "Máxima variación"], ["tipicos", "Casos típicos"]], que, (v) => { que = v; pinta(); }, "Regla");
  const g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Comunidades que visitas", letra: "k", min: 1, max: 12, paso: 1, valor: k, alMover: (v) => { k = v; pinta(); } });
  boton(fila(c.raiz), "Otro sorteo", () => { sem++; pinta(); }, true);
  // Veintisiete a menos de cuatro horas y tres más lejos.
  const r = azar(361), P = [...[...Array(27).keys()].map((i) => ({ h: 0.3 + (i / 27) * 3.4, f: Math.round(60 + 420 * r()) })), { h: 4.7, f: 110 }, { h: 5.3, f: 390 }, { h: 5.6, f: 170 }];
  const mh = P.reduce((a, q) => a + q.h, 0) / 30, mf = P.reduce((a, q) => a + q.f, 0) / 30, celda = (q: { h: number; f: number }) => (q.h > 4 ? 2 : q.h > 2 ? 1 : 0) * 2 + (q.f > 270 ? 1 : 0);
  const tipicas = [...P.keys()].sort((a, b) => Math.hypot((P[a].h - mh) / 1.4, (P[a].f - mf) / 125) - Math.hypot((P[b].h - mh) / 1.4, (P[b].f - mf) / 125));
  const variadas = (o: number[]) => { const van: number[] = []; for (let v = 0; v < 6 && van.length < 30; v++) for (const q of [4, 1, 5, 0, 2, 3]) { const i = o.filter((j) => celda(P[j]) === q)[v]; if (i !== undefined) van.push(i); } return van; };
  const pinta = () => {
    const o = revuelve(azar(sem * 37), 30), van = new Set((que === "sorteo" ? o : que === "tipicos" ? tipicas : variadas(o)).slice(0, k)), lejos = [...van].filter((i) => P[i].h > 4).length;
    const W = s.ancho(), H = 260, x0 = 44, X = (h: number) => x0 + (h / 6) * (W - x0 - 4), Y = (f: number) => H - (f / 520) * H, falta = 0.9 ** k;
    const d = rec(X(4), 0, W - X(4), H, C.claro, 'fill-opacity=".35"') + [2, 4].map((h) => lin([X(h), 0], [X(h), H], SUAVE, 1.4)).join("") + lin([x0, Y(270)], [W, Y(270)], SUAVE, 1.4) + [100, 300, 500].map((f) => txt(x0 - 6, Y(f) + 5, f, { a: "end", t: 14 })).join("") + lin([x0, 0], [x0, H], C.tinta, 1.5) + eje(x0, W, H, [0, 1, 2, 3, 4, 5, 6], X, (v) => num(v))
      + P.map((q, i) => circ(X(q.h), Y(q.f), van.has(i) ? 9 : 7, van.has(i) ? C.muestra : C.poblacion, van.has(i) ? 'stroke="#fff" stroke-width="2"' : filete)).join("") + txt((x0 + W) / 2, H + 42, "horas hasta el centro de salud", { a: "middle", t: 14 });
    const q0 = P[[...van][0]];
    pon(s, W, H + 48, d, { ry: "familias", arriba: [{ q: [X(q0.h), Y(q0.f) - 8], t: "en negro, se visita" }, { q: [X(5), 0], t: "las tres lejanas" }] });
    cuenta(c.raiz, `= (1 − 0.1)<sup>${dato(m1, k)}</sup> = <b>${fijo(falta, 3)}</b>`);
    nota.textContent = que === "sorteo" ? `Este sorteo trae ${lejos === 0 ? "ninguna comunidad lejana" : lejos === 1 ? "una comunidad lejana" : `${lejos} comunidades lejanas`}. Con ${k} ${k === 1 ? "visita" : "visitas"}, cerca del ${pct(falta)} de los sorteos no traen ninguna.` : que === "variacion" ? `Se elige una comunidad de cada recuadro${k < 6 ? `, y con ${k} no alcanza para los seis` : k > 6 ? " y después se repite la vuelta" : ""}. ${lejos ? "Las lejanas entran por la regla." : ""}` : `Son las más cercanas al promedio en las dos cosas. ${lejos ? "" : "Muestran lo común, y ninguna es lejana."}`;
  };
  c.dibuja(pinta);
};

/** Veinticuatro temas, de común a raro, y los que ya salieron. */
export const saturacion: Figura = (c) => {
  let n = 12, p = 0.1, sem = 2;
  const J = 24, T = Array.from({ length: J }, (_, j) => 0.8 * 0.86 ** j), TOPE = 40;
  const s = svg(c.raiz, "Temas ordenados de común a raro y temas vistos según las entrevistas"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Entrevistas", letra: "n", min: 1, max: TOPE, paso: 1, valor: n, alMover: (v) => { n = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Personas que mencionarían el tema que te importa", letra: "p", min: 0.03, max: 0.8, paso: 0.01, valor: p, formato: (v) => pct(v), alMover: (v) => { p = v; pinta(); } });
  casos([m1, m2], [["Doce entrevistas", [12, 0.1]], ["Tema que menciona la mitad", [8, 0.5]], ["Tema raro, 22 entrevistas", [22, 0.1]]]);
  boton(fila(c.raiz), "Otras personas", () => { sem++; pinta(); }, true);
  const pinta = () => {
    const r = azar(sem * 83), sale = T.map((q) => { let i = 1; while (i <= TOPE && r() >= q) i++; return i; }), visto = (m: number) => sale.filter((i) => i <= m).length, esp = (m: number) => T.reduce((a, q) => a + 1 - (1 - q) ** m, 0);
    const W = s.ancho(), x0 = 40, u = (W - x0) / J, h = 120, Y = (q: number) => h - (q / 0.8) * (h - 6), y1 = h + 66, h2 = 120, X = (m: number) => x0 + (m / TOPE) * (W - x0), Z = (v: number) => y1 + h2 - (v / J) * h2;
    const d = T.map((q, j) => rec(x0 + j * u + 1.5, Y(q), u - 3, h - Y(q), sale[j] <= n ? C.muestra : C.poblacion, filete)).join("") + lin([x0, Y(p)], [W, Y(p)], C.estimacion, 2, CORTADA) + txt(W, Y(p) + (p > 0.6 ? 18 : -7), "el tema que te importa", { a: "end", t: 14 }) + [0, 0.4, 0.8].map((q) => txt(x0 - 6, Y(q) + 5, num(100 * q), { a: "end", t: 14 })).join("") + txt((x0 + W) / 2, h + 20, "temas, del más común al más raro", { a: "middle", t: 14 })
      + [0, 12, 24].map((v) => lin([x0, Z(v)], [W, Z(v)], v ? SUAVE : C.tinta, v ? 1 : 1.5) + txt(x0 - 6, Z(v) + 5, v, { a: "end", t: 14 })).join("") + txt(x0 + 6, y1 - 10, "temas vistos", { t: 14 }) + quebrada([...Array(TOPE + 1).keys()].map((m) => [X(m), Z(esp(m))] as P2), C.estimacion, 3) + quebrada([...Array(n + 1).keys()].flatMap((m) => (m ? [[X(m), Z(visto(m - 1))], [X(m), Z(visto(m))]] : [[X(0), Z(0)]]) as P2[]), C.muestra, 3) + circ(X(n), Z(visto(n)), 7, C.muestra, 'stroke="#fff" stroke-width="2"') + [0, 10, 20, 30, 40].map((m) => txt(X(m), y1 + h2 + 20, m, { a: m === 40 ? "end" : "middle", t: 14 })).join("") + txt((x0 + W) / 2, y1 + h2 + 42, "entrevistas", { a: "middle", t: 14 });
    const falta = sale.findIndex((i) => i > n), v = 1 - (1 - p) ** n;
    pon(s, W, y1 + h2 + 48, d, { ry: "% que lo mencionaría", arriba: [{ q: [x0 + 1.5 * u, Y(T[1])], t: "en negro, ya salió" }, falta >= 0 && x0 + Math.max(falta, 6) * u < W - 175 && { q: [x0 + (Math.max(falta, 6) + 0.5) * u, Y(T[Math.max(falta, 6)])], t: "en blanco, falta" }] });
    cuenta(c.raiz, `= 1 − (1 − ${dato(m2, fijo(p, 2))})<sup>${dato(m1, n)}</sup> = <b>${fijo(v, 3)}</b>`);
    const nuevos = visto(n) - visto(Math.max(0, n - 3));
    nota.textContent = `Con ${n} ${n === 1 ? "entrevista" : "entrevistas"} salieron ${visto(n)} de los ${J} temas. ${n > 3 ? `Las tres últimas trajeron ${nuevos === 0 ? "ninguno nuevo" : nuevos === 1 ? "uno nuevo" : `${nuevos} nuevos`}${nuevos === 0 && visto(n) < J ? `, y todavía ${J - visto(n) === 1 ? "falta uno" : `faltan ${J - visto(n)}`}` : ""}.` : ""} Un tema que menciona el ${pct(p)} de la gente ya se vio con probabilidad ${pct(v)}.`;
  };
  c.dibuja(pinta);
};

/** De las horas grabadas a las horas de trabajo. */
export const entrevistaProfunda: Figura = (c) => {
  let k = 20, h = 1, t = 6, a = 3;
  const s = svg(c.raiz, "Horas de entrevista, transcripción y análisis, y semanas de trabajo"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Entrevistas", letra: "k", min: 1, max: 60, paso: 1, valor: k, alMover: (v) => { k = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Horas que dura cada una", letra: "d", min: 0.5, max: 2.5, paso: 0.25, valor: h, formato: (v) => num(v), alMover: (v) => { h = v; pinta(); } });
  const m3 = mando(g, { rotulo: "Transcribir una hora grabada", letra: "t", min: 0, max: 10, paso: 0.5, valor: t, formato: (v) => `${num(v)} h`, alMover: (v) => { t = v; pinta(); } });
  const m4 = mando(g, { rotulo: "Analizar una hora grabada", letra: "a", min: 1, max: 8, paso: 0.5, valor: a, formato: (v) => `${num(v)} h`, alMover: (v) => { a = v; pinta(); } });
  casos([m1, m2, m3, m4], [["Caso del ejemplo", [20, 1, 6, 3]], ["Con transcripción ya hecha", [20, 1, 0, 3]], ["Sesenta entrevistas", [60, 1, 6, 3]]]);
  const pinta = () => {
    const g0 = k * h, V = [g0, g0 * t, g0 * a], tot = V[0] + V[1] + V[2], W = s.ancho(), N = ["Conversar", "Transcribir", "Analizar"], K = [C.muestra, C.claro, C.estimacion], sem = tot / 40, col = W < 480 ? 10 : 20, filas = Math.ceil(Math.max(sem, 1) / col), u = Math.min(30, W / col), y2 = 190;
    const d = V.map((v, i) => txt(0, 14 + i * 54, N[i], { w: 600 }) + txt(W, 14 + i * 54, `${num(Math.round(10 * v) / 10)} horas`, { a: "end", w: 600 }) + rec(0, 22 + i * 54, (W * v) / Math.max(...V), 22, K[i], filete)).join("")
      + txt(0, y2 - 10, "Semanas de una persona, de 40 horas", { w: 600 }) + Array.from({ length: Math.ceil(sem - 1e-9) }, (_, i) => { const x = (i % col) * u, y = y2 + Math.floor(i / col) * u, p = Math.min(1, sem - i); return rec(x + 1, y + 1, u - 4, u - 4, C.poblacion, filete) + rec(x + 1, y + 1, (u - 4) * p, u - 4, C.muestra); }).join("");
    pon(s, W, y2 + filas * u + 4, d, { abajo: [{ q: [u / 2, y2 + filas * u], t: "un cuadro, una semana" }] });
    cuenta(c.raiz, `= ${dato(m1, k)} × ${dato(m2, num(h))} × (1 + ${dato(m3, num(t))} + ${dato(m4, num(a))}) = <b>${num(Math.round(10 * tot) / 10)}</b>`);
    nota.textContent = `Cada hora de conversación pide ${num(1 + t + a)} de trabajo. Son ${num(Math.round(tot))} horas, ${fijo(sem, 1)} semanas de una persona. ${t === 0 ? "Transcribir en cero supone que no hay nada que corregir, y siempre hay." : sem > 12 ? "Con menos entrevistas y mejor elegidas se llega a analizarlas." : ""}`;
  };
  c.dibuja(pinta);
};

/** Una mesa: a cada persona le toca un círculo del tamaño de lo que habla. */
export const gruposFocales: Figura = (c) => {
  let k = 8, q = 10, dom = 0;
  const TT = 90, INI = 20, s = svg(c.raiz, "Personas alrededor de una mesa, con el tiempo que habla cada una"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Personas", letra: "k", min: 3, max: 14, paso: 1, valor: k, alMover: (v) => { k = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Preguntas", letra: "q", min: 2, max: 16, paso: 1, valor: q, alMover: (v) => { q = v; pinta(); } });
  const m3 = mando(g, { rotulo: "Tiempo que acapara una persona", min: 0, max: 0.8, paso: 0.05, valor: dom, formato: (v) => pct(v), alMover: (v) => { dom = v; pinta(); } });
  casos([m1, m2, m3], [["Caso del ejemplo", [8, 10, 0]], ["Siete personas, cinco preguntas", [7, 5, 0]], ["Una persona domina", [7, 5, 0.6]]]);
  const pinta = () => {
    const util = TT - INI, m = util / (k * q), W = s.ancho(), R = Math.min(130, W * 0.36), da = Math.max(dom, 1 / k), otros = (1 - da) / (k - 1), rad = (p: number) => tope(Math.sqrt(p) * R * 0.78, 5, 200), sobra = Math.max(0, rad(da) - 40), H = 2 * R + 90 + sobra, cx = W / 2, cy = R + 45 + sobra, mo = (otros * util) / q;
    const lug = (i: number): P2 => { const w = -Math.PI / 2 + ((i + 0.5) / k) * 2 * Math.PI; return [cx + R * Math.cos(w), cy + R * Math.sin(w)]; }, ult = Math.max(1, Math.floor(k / 2));
    const d = circ(cx, cy, R * 0.62, C.poblacion, filete) + [...Array(k).keys()].map((i) => circ(lug(i)[0], lug(i)[1], rad(i ? otros : da), i ? C.muestra : dom > 1 / k ? C.estimacion : C.muestra, 'stroke="#fff" stroke-width="2"')).join("") + (W > 420 || R > 110 ? txt(cx, cy - 4, `${util} minutos`, { a: "middle", w: 600 }) + txt(cx, cy + 16, "de conversación", { a: "middle", t: 14 }) : "");
    pon(s, W, H, d, { arriba: [dom > 1 / k && { q: [lug(0)[0], lug(0)[1] - rad(da)], t: "habla de más" }], abajo: [{ q: [lug(ult)[0], lug(ult)[1] + rad(otros)], t: "tamaño: cuánto habla cada persona" }] });
    cuenta(c.raiz, `= (90 − 20) / (${dato(m1, k)} × ${dato(m2, q)}) = <b>${fijo(m, 2)}</b>`);
    nota.textContent = dom > 1 / k ? `Una persona usa el ${pct(dom)} del tiempo. A las demás les quedan ${fijo(mo, 1)} minutos por pregunta, y el resumen se parecerá a lo que dijo ella.` : `Cada persona tiene ${fijo(m, 1)} minutos por pregunta. ${m < 1 ? "Alcanza para una ronda de opiniones, y no para discutir." : m < 1.7 ? "Es justo." : "Alcanza para que se respondan entre sí."}`;
  };
  c.dibuja(pinta);
};

/** Higiene de manos con observador a la vista y sin él. Datos publicados, PMC6090841. */
export const observacion: Figura = (c) => {
  const D: Record<string, [number, number, number]> = { todos: [3047, 78.2, 54.6], enf: [2105, 84.2, 54.2], med: [619, 67.9, 57.4], uci: [880, 80.6, 69.2] };
  let que = "todos";
  const s = svg(c.raiz, "Porcentaje que cumple la higiene de manos con observador a la vista y sin saberlo"), nota = dice(c.raiz);
  elige(c.raiz, [["todos", "Todos"], ["enf", "Enfermería"], ["med", "Médicos"], ["uci", "Cuidados intensivos"]], que, (v) => { que = v; pinta(); }, "Grupo");
  const pinta = () => {
    const [n, v, o] = D[que], W = s.ancho(), y = [26, 92];
    const d = [v, o].map((q, i) => txt(0, y[i] - 8, i ? "Nadie sabía que lo miraban" : "Observador a la vista", { w: 600 }) + rec(0, y[i], W, 28, C.poblacion, filete) + rec(0, y[i], (W * q) / 100, 28, i ? C.muestra : C.estimacion) + txt(8, y[i] + 20, `${fijo(q, 1)} %`, { color: "#fff", w: 600 })).join("") + lin([(W * o) / 100, y[0] + 28], [(W * o) / 100, y[1]], C.tinta, 1.6, CORTADA) + lin([(W * v) / 100, y[0] + 28], [(W * v) / 100, y[1] + 28], C.tinta, 1.6, CORTADA);
    pon(s, W, 122, d, { abajo: [{ q: [(W * (v + o)) / 200, 112], t: `${fijo(v - o, 1)} puntos de diferencia` }] });
    cuenta(c.raiz, `= ${fijo(v, 1)} − ${fijo(o, 1)} = <b>${fijo(v - o, 1)}</b>`);
    nota.textContent = `Son ${num(n)} pares de oportunidades. ${que === "med" ? "Es el grupo que menos cambió. Sin saberlo, cumplía algo más que enfermería." : que === "enf" ? "Con observador a la vista, enfermería parece cumplir mucho más que los médicos. Sin saberlo, casi igual." : que === "uci" ? "Aquí cumplen más aunque nadie los mire, y cambian menos." : "Datos reales de un hospital de Taiwán, publicados en 2018."}`;
  };
  c.dibuja(pinta);
};

/** Veinte personas y cinco códigos: por fragmentos o por personas. */
export const codificacionTemas: Figura = (c) => {
  const F: { t: string; n: number[]; no: number }[] = [
    { t: "Cupos agotados", n: [12, 0, 6, 0, 4, 3, 0, 2, 2, 0, 2, 0, 2, 0, 1], no: 5 },
    { t: "Espera larga", n: [1, 1, 0, 2, 1, 1, 1, 0, 2, 1, 0, 1, 2, 0, 0, 1, 0, 2, 1, 0], no: 0 },
    { t: "Maltrato", n: [0, 14, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0], no: 8 },
    { t: "Costo del pasaje", n: [0, 0, 1, 0, 2, 0, 0, 1, 0, 0, 2, 0, 0, 0, 1, 0, 2, 0, 0, 1], no: 0 },
    { t: "Buena explicación", n: [0, 0, 1, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 1, 0, 1], no: 0 },
  ];
  let que = "frag";
  const s = svg(c.raiz, "Cinco códigos y las veinte personas que los mencionaron o no"), nota = dice(c.raiz);
  elige(c.raiz, [["frag", "Contar fragmentos"], ["per", "Contar personas"]], que, (v) => { que = v; pinta(); });
  const pinta = () => {
    const fr = que === "frag", M = F.map((f) => ({ ...f, suma: f.n.reduce((a, b) => a + b, 0), per: f.n.filter((x) => x).length })).sort((a, b) => (fr ? b.suma - a.suma : b.per / b.n.length - a.per / a.n.length)), W = s.ancho(), u = W / 20, alto = 34, paso = 66;
    const d = M.map((f, i) => { const y = 22 + i * paso; return txt(0, y - 7, f.t, { w: 600 }) + txt(W, y - 7, fr ? `${f.suma} fragmentos` : `${f.per} de ${f.n.length} personas`, { a: "end", w: 600 }) + [...Array(20).keys()].map((j) => { const x = j * u + 1.5, w = u - 3; if (j >= f.n.length) return rec(x, y, w, alto, "none", `stroke="${C.tinta}" stroke-width="1" stroke-dasharray="3 4"`); const v = f.n[j], h = fr ? (Math.min(v, 14) / 14) * alto : v ? alto : 0; return rec(x, y, w, alto, C.poblacion, `stroke="${C.tinta}" stroke-width="1"`) + (h ? rec(x, y + alto - h, w, h, C.muestra) : ""); }).join(""); }).join("");
    const im = M.findIndex((f) => f.t === "Maltrato"), y = 22 + (M.length - 1) * paso;
    pon(s, W, y + alto + 26, d + txt(0, y + alto + 22, "Con borde cortado, a quienes no se les preguntó", { t: 14 }), { arriba: [{ q: [9.5 * u, 20], t: "un cuadro por persona" }] });
    nota.textContent = fr ? `Maltrato es el tercero más repetido, con 15 fragmentos. Mira cuántas personas los dijeron: 14 son de una sola.` : `Maltrato pasa al ${im === 4 ? "último" : "penúltimo"} lugar: 2 de las 12 personas consultadas. Que lo diga poca gente no lo hace menos grave.`;
  };
  c.dibuja(pinta);
};

/** Comunidades alrededor de una recta y las que conviene visitar. */
export const metodosMixtos: Figura = (c) => {
  let que = "raras", k = 2;
  const r = azar(368), P = [{ x: 3, y: 88 }, { x: 3, y: 55 }, ...Array.from({ length: 22 }, (_, i) => { const x = 0.4 + (i / 21) * 5.2; return { x, y: 88 - 6 * x + 18 * (r() - 0.5) }; })].map((p) => ({ ...p, e: p.y - (88 - 6 * p.x) }));
  const s = svg(c.raiz, "Vacunación según la distancia en 24 comunidades, con la recta y las elegidas"), nota = dice(c.raiz);
  elige(c.raiz, [["raras", "Inesperadas"], ["tipicas", "Típicas"]], que, (v) => { que = v; pinta(); }, "Comunidades para visitar");
  const g = el("div", "mandos", "", c.raiz);
  mando(g, { rotulo: "Comunidades que visitas", min: 1, max: 6, paso: 1, valor: k, alMover: (v) => { k = v; pinta(); } });
  const pinta = () => {
    const orden = [...P.keys()].sort((a, b) => Math.abs(P[b].e) - Math.abs(P[a].e)), van = new Set((que === "raras" ? orden : orden.reverse()).slice(0, k)), W = s.ancho(), H = 260, x0 = 44, X = (v: number) => x0 + (v / 6) * (W - x0 - 4), Y = (v: number) => H - ((v - 40) / 60) * H;
    const d = [40, 60, 80, 100].map((v) => lin([x0, Y(v)], [W, Y(v)], v === 40 ? C.tinta : SUAVE, 1) + txt(x0 - 6, Y(v) + 5, v, { a: "end", t: 14 })).join("") + lin([X(0), Y(88)], [X(6), Y(52)], C.estimacion, 4) + [...van].map((i) => lin([X(P[i].x), Y(P[i].y)], [X(P[i].x), Y(P[i].y - P[i].e)], C.tinta, 2, CORTADA)).join("") + P.map((p, i) => circ(X(p.x), Y(p.y), van.has(i) ? 9 : 6.5, van.has(i) ? C.muestra : C.poblacion, van.has(i) ? 'stroke="#fff" stroke-width="2"' : filete)).join("") + eje(x0, W, H, [0, 1, 2, 3, 4, 5, 6], X, (v) => num(v)) + txt((x0 + W) / 2, H + 42, "horas hasta el centro de salud", { a: "middle", t: 14 });
    pon(s, W, H + 48, d, { ry: "% con vacunas al día", arriba: [van.has(0) && { q: [X(3), Y(88) - 9], t: "comunidad A" }, { q: [X(0.25), Y(86.5)], t: "lo esperado" }], abajo: [] });
    const i0 = [...van][0], e = P[i0].e;
    cuenta(c.raiz, `= ${fijo(P[i0].y, 0)} − ${fijo(P[i0].y - e, 0)} = <b>${fijo(e, 0)}</b>`);
    nota.textContent = que === "raras" ? `La que más se aparta tiene ${fijo(P[i0].y, 0)} %, y se esperaba ${fijo(P[i0].y - e, 0)}. ${k === 1 ? "Con una sola no hay con quién comparar." : "Hay una muy por encima y otra muy por debajo a la misma distancia: ahí se compara qué hacen distinto."}` : "Están casi sobre la recta. Muestran cómo ocurre lo común, y no explican por qué alguna se aparta.";
  };
  c.dibuja(pinta);
};

/** Personas a favor y en contra, y las citas del informe. */
export const calidadCualitativa: Figura = (c) => {
  let que = "solo", N = 12, f = 5, k = 3, sem = 1;
  const s = svg(c.raiz, "Personas entrevistadas, su posición y las que se citan"), nota = dice(c.raiz);
  elige(c.raiz, [["solo", "Citas escogidas"], ["azar", "Citas al azar"]], que, (v) => { que = v; pinta(); });
  const g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Personas entrevistadas", letra: "N", min: 6, max: 30, paso: 1, valor: N, alMover: (v) => { N = v; pinta(); } });
  const m2 = mando(g, { rotulo: "A favor", letra: "f", min: 0, max: 30, paso: 1, valor: f, alMover: (v) => { f = v; pinta(); } });
  const m3 = mando(g, { rotulo: "Citas en el informe", min: 1, max: 5, paso: 1, valor: k, alMover: (v) => { k = v; pinta(); } });
  casos([m1, m2, m3], [["Caso del ejemplo", [12, 5, 3]], ["Casi todos a favor", [12, 11, 3]], ["Dos citas", [10, 6, 2]]]);
  boton(fila(c.raiz), "Otras citas al azar", () => { sem++; pinta(); }, true);
  const pinta = () => {
    const F = Math.min(f, N), o = revuelve(azar(sem * 71), N), van = que === "azar" ? o.slice(0, k) : [...o.filter((i) => i < F), ...o.filter((i) => i >= F)].slice(0, k), fav = van.filter((i) => i < F).length; let p = 1; for (let i = 0; i < k; i++) p *= Math.max(0, F - i) / (N - i);
    const W = s.ancho(), col = W < 480 ? 10 : 15, u = Math.min(W / col, 44), filas = Math.ceil(N / col), y2 = filas * u + 40, set = new Set(van), lug = (i: number): P2 => [((i % col) + 0.5) * u, (Math.floor(i / col) + 0.5) * u], a = Math.min(W / k, 150);
    const d = [...Array(N).keys()].map((i) => circ(...lug(i), u * 0.33, i < F ? C.muestra : C.poblacion, set.has(i) ? `stroke="${C.estimacion}" stroke-width="5"` : filete)).join("") + txt(0, y2 - 10, "Lo que lee quien recibe el informe", { w: 600 }) + van.map((i, j) => rec(j * a + 1, y2, a - 8, 40, i < F ? C.muestra : C.poblacion, filete) + (a > 88 ? txt(j * a + (a - 6) / 2, y2 + 25, i < F ? "a favor" : "en contra", { a: "middle", w: 600, color: i < F ? "#fff" : C.tinta }) : "")).join("");
    pon(s, W, y2 + 44, d, { arriba: [F > 0 && { q: [lug(0)[0], 4], t: "en negro, a favor" }, { q: [lug(Math.max(...van.filter((i) => i < col), 0))[0], 4], t: "borde azul, citadas" }] });
    cuenta(c.raiz, `= ${Array.from({ length: k }, (_, i) => `(${i ? Math.max(0, F - i) : dato(m2, F)} / ${i ? N - i : dato(m1, N)})`).join(" × ")} = <b>${fijo(p, 3)}</b>`);
    nota.textContent = `Están a favor ${F} de ${N}. En el informe, ${fav} de ${k} ${k === 1 ? "cita es" : "citas son"} a favor. Que todas lo sean ocurre al azar el ${pct(p, 1)} de las veces${p < 0.1 && fav === k ? ": aquí alguien las escogió." : "."}`;
  };
  c.dibuja(pinta);
};

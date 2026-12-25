import { azar, fijo, num } from "../comun/numeros";
import { boton, C, casos, circ, cuenta, dato, dice, elige, el, fila, filete, lin, mando, quebrada, rec, svg, txt, type Figura, type P2 } from "./kit";
import { conNotas } from "./notas";

const CORTADA = 'stroke-dasharray="7 6"';
const pct = (v: number, d = 0) => `${fijo(100 * v, d)} %`;
type Lienzo = ReturnType<typeof svg>;
const pon = (s: Lienzo, W: number, H: number, d: string, o: Parameters<typeof conNotas>[3]) => { const N = conNotas(W, H, d, o); s.pon(N.W, N.H, N.s); };
/** Parte de una curva normal estándar por debajo de z (Abramowitz y Stegun, 26.2.17). */
const debajo = (z: number): number => { if (z > 0) return 1 - debajo(-z); const t = 1 / (1 - 0.2316419 * z); return (Math.exp((-z * z) / 2) / Math.sqrt(2 * Math.PI)) * t * (0.31938153 + t * (-0.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429)))); };
const normales = (r: () => number) => () => Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(2 * Math.PI * r());
const eje = (W: number, y: number, v: number[], X: (v: number) => number, t: (v: number) => string) => lin([0, y], [W, y], C.tinta, 1.5) + v.map((q, i) => txt(X(q), y + 20, t(q), { a: i === 0 ? "start" : i === v.length - 1 ? "end" : "middle", t: 14 })).join("");

/** De toda la base a los casos que sirven para tu grupo. */
export const evaluarBase: Figura = (c) => {
  let n = 12000, p = 0.04, r = 0.9, f = 2;
  const s = svg(c.raiz, "Personas en la base, en el grupo, con respuesta y equivalentes"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Personas en la base", letra: "n", min: 1000, max: 40000, paso: 1000, valor: n, alMover: (v) => { n = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Parte que es de tu grupo", letra: "p", min: 0.01, max: 0.5, paso: 0.01, valor: p, formato: (v) => pct(v), alMover: (v) => { p = v; pinta(); } });
  const m3 = mando(g, { rotulo: "De ellas, cuántas contestaron", letra: "r", min: 0.3, max: 1, paso: 0.05, valor: r, formato: (v) => pct(v), alMover: (v) => { r = v; pinta(); } });
  const m4 = mando(g, { rotulo: "Efecto de diseño", min: 1, max: 5, paso: 0.1, valor: f, formato: (v) => fijo(v, 1), alMover: (v) => { f = v; pinta(); } });
  casos([m1, m2, m3, m4], [["Jóvenes rurales", [12000, 0.04, 0.9, 2]], ["Todas las mujeres", [12000, 0.5, 0.9, 2]], ["Grupo muy chico", [12000, 0.01, 0.7, 2]]]);
  const pinta = () => {
    const W = s.ancho(), v = [n * p, n * p * r, (n * p * r) / f], mg = 98 / Math.sqrt(v[2]), T = ["De tu grupo", "Contestaron la pregunta", "Equivalen, por ser vecinos"];
    // La primera barra va entera; debajo, las otras tres en su propia escala, que es la del grupo.
    const d = txt(W, 14, `${num(n)} personas en la base`, { a: "end", w: 600 }) + rec(0, 22, W, 22, C.poblacion, filete) + rec(0, 22, Math.max(2, W * p), 22, C.muestra) + lin([0, 44], [0, 84], C.tinta, 1.2, CORTADA) + lin([Math.max(2, W * p), 44], [W, 84], C.tinta, 1.2, CORTADA)
      + v.map((x, i) => txt(0, 104 + i * 52, T[i], { w: 600 }) + txt(W, 104 + i * 52, num(Math.round(x)), { a: "end", w: 600 }) + rec(0, 112 + i * 52, (W * x) / v[0], 22, i === 2 ? C.estimacion : C.muestra)).join("");
    pon(s, W, 242, d, { arriba: [{ q: [Math.min(W - 10, Math.max(6, (W * p) / 2)), 24], t: "tu grupo, dentro de la base" }] });
    cuenta(c.raiz, `= ${dato(m1, n)} × ${dato(m2, fijo(p, 2))} × ${dato(m3, fijo(r, 2))} / ${dato(m4, fijo(f, 1))} = <b>${fijo(v[2], 0)}</b>`);
    nota.textContent = `De ${num(n)} personas quedan ${num(Math.round(v[1]))} respuestas de tu grupo, que informan como ${num(Math.round(v[2]))}. El margen de un porcentaje cerca de 50 es ±${fijo(mg, 1)} puntos. ${mg > 10 ? "Es demasiado para publicarlo." : mg > 5 ? "Alcanza para describir al grupo, no para partirlo más." : "Alcanza también para comparar partes del grupo."}`;
  };
  c.dibuja(pinta);
};

/** Tres hogares: ancho por factor, alto por miembros. */
export const enaho: Figura = (c) => {
  let que = "personas", mp = 5, fp = 200;
  const s = svg(c.raiz, "Tres hogares dibujados con su factor y sus miembros"), nota = dice(c.raiz);
  elige(c.raiz, [["hogares", "Contar hogares"], ["personas", "Contar personas"]], que, (v) => { que = v; pinta(); });
  const g = el("div", "mandos", "", c.raiz);
  mando(g, { rotulo: "Miembros del hogar pobre", min: 1, max: 8, paso: 1, valor: mp, alMover: (v) => { mp = v; pinta(); } });
  mando(g, { rotulo: "Factor del hogar pobre", min: 50, max: 500, paso: 50, valor: fp, alMover: (v) => { fp = v; pinta(); } });
  const pinta = () => {
    const H = [{ f: fp, m: mp, p: true, t: "A" }, { f: 300, m: 2, p: false, t: "B" }, { f: 250, m: 4, p: false, t: "C" }], W = s.ancho(), sf = H.reduce((a, h) => a + h.f, 0), sp = H.reduce((a, h) => a + h.f * h.m, 0), hog = que === "hogares", u = 24, base = 8 * u + 6; let x = 0;
    const lug: number[] = [], d = H.map((h) => { const w = (h.f / sf) * W, m = hog ? 1 : h.m, r = Array.from({ length: m }, (_, k) => rec(x + 1, base - (k + 1) * u, w - 2, u - 2, h.p ? C.muestra : C.poblacion, h.p ? "" : filete)).join("") + txt(Math.max(28, x + w / 2), base + 20, `Hogar ${h.t}`, { a: "middle", w: 600 }) + txt(Math.max(28, x + w / 2), base + 40, num(hog ? h.f : h.f * h.m), { a: "middle", t: 14 }); lug.push(x + w / 2); x += w; return r; }).join("") + lin([0, base], [W, base], C.tinta, 2), ph = fp / sf, pp = (fp * mp) / sp;
    pon(s, W, base + 48, d, { arriba: [{ q: [lug[0], base - (hog ? 1 : mp) * u], t: hog ? "ancho: a cuántos hogares representa" : "un piso por cada miembro" }] });
    nota.textContent = `${hog ? `Son pobres ${num(fp)} de ${num(sf)} hogares: ${pct(ph, 1)}.` : `Son pobres ${num(fp * mp)} de ${num(sp)} personas: ${pct(pp, 1)}.`} ${Math.abs(ph - pp) < 0.01 ? "Las dos cuentas casi coinciden, porque el hogar pobre tiene un tamaño parecido al resto." : `En ${hog ? "personas" : "hogares"} sería ${pct(hog ? pp : ph, 1)}.`}`;
  };
  c.dibuja(pinta);
};

/** Un hogar y a quién se le pregunta en cada archivo. */
export const endes: Figura = (c) => {
  let que = "salud";
  const s = svg(c.raiz, "Cinco personas de un hogar y a quiénes se entrevista según el tema"), nota = dice(c.raiz);
  elige(c.raiz, [["nino", "Anemia en la niñez"], ["mujer", "Embarazos"], ["salud", "Presión arterial"]], que, (v) => { que = v; pinta(); }, "Tema");
  const GENTE = [{ n: "Abuelo", e: 70 }, { n: "Madre", e: 34 }, { n: "Padre", e: 38 }, { n: "Hija", e: 16 }, { n: "Hijo", e: 3 }];
  const T: Record<string, { si: number[]; puede: number[]; peso: string; d: string }> = {
    nino: { si: [4], puede: [4], peso: "HV005", d: "Se mide a todos los menores de 5 años del hogar. Sirve el peso del hogar, HV005." },
    mujer: { si: [1, 3], puede: [1, 3], peso: "V005", d: "Se entrevista a todas las mujeres de 12 a 49 años. Cada una lleva su peso, V005." },
    salud: { si: [2], puede: [0, 1, 2, 3], peso: "PESO15_AMAS", d: "Cuatro personas tienen 15 años o más y se sortea una. Representa a las cuatro, y su peso, PESO15_AMAS, ya lo incluye." },
  };
  const pinta = () => {
    const W = s.ancho(), t = T[que], w = W / 5, d = GENTE.map((p, i) => { const x = (i + 0.5) * w, alto = 50 + Math.min(p.e, 20) * 3, si = t.si.includes(i), puede = t.puede.includes(i), y = 150 - alto, k = si ? C.muestra : C.poblacion, b = `stroke="${C.tinta}" stroke-width="2" ${puede ? "" : CORTADA}`; return circ(x, y, 15, k, b) + rec(x - 17, y + 20, 34, alto - 20, k, b) + txt(x, 172, p.n, { a: "middle", w: 600 }) + txt(x, 191, `${p.e} años`, { a: "middle", t: 14 }); }).join("") + lin([0, 150], [W, 150], C.tinta, 2), a = t.si[0], otro = t.puede.find((i) => !t.si.includes(i));
    pon(s, W, 200, d, { arriba: [{ q: [(a + 0.5) * w, 150 - 50 - Math.min(GENTE[a].e, 20) * 3 - 16], t: "a quien se entrevista o mide" }, otro !== undefined && { q: [(otro + 0.5) * w, 150 - 50 - Math.min(GENTE[otro].e, 20) * 3 - 16], t: "podía salir y no salió" }] });
    nota.textContent = t.d;
  };
  c.dibuja(pinta);
};

/** Cien personas de 14 años o más. */
export const empleo: Figura = (c) => {
  let O = 62, D = 4, q = 6;
  const s = svg(c.raiz, "Cien personas en edad de trabajar y tres tasas"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Trabajan", letra: "O", min: 30, max: 80, paso: 1, valor: O, alMover: (v) => { O = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Buscan trabajo", letra: "D", min: 0, max: 15, paso: 1, valor: D, alMover: (v) => { D = v; pinta(); } });
  const m3 = mando(g, { rotulo: "Quieren y no buscan", min: 0, max: 15, paso: 1, valor: q, alMover: (v) => { q = v; pinta(); } });
  casos([m1, m2, m3], [["Caso del ejemplo", [62, 4, 6]], ["Se cansan de buscar", [62, 2, 8]], ["Crisis", [52, 12, 10]]]);
  const pinta = () => {
    const W = s.ancho(), u = Math.min(W / 20, 32), W0 = (W - 20 * u) / 2, y = 5 * u + 44, tipo = (i: number) => (i < O ? 0 : i < O + D ? 1 : i < O + D + q ? 2 : 3), col = [C.muestra, C.estimacion, C.claro, C.poblacion], lug = (i: number): P2 => [W0 + (Math.floor(i / 5) + 0.5) * u, ((i % 5) + 0.5) * u];
    const barra = (k: number, v: number, t: string) => txt(0, y + k * 48 - 8, t, { w: 600 }) + txt(W, y + k * 48 - 8, pct(v, 1), { a: "end", w: 600 }) + rec(0, y + k * 48, W, 18, C.poblacion, filete) + rec(0, y + k * 48, W * v, 18, C.estimacion);
    const d = [...Array(100).keys()].map((i) => { const [x, z] = lug(i); return rec(x - u * 0.38, z - u * 0.38, u * 0.76, u * 0.76, col[tipo(i)], `stroke="${C.tinta}" stroke-width="1.4"`); }).join("") + barra(0, O / 100, "Ocupación, entre todas") + barra(1, D / (O + D), "Desempleo, entre la PEA") + barra(2, (D + q) / (O + D + q), "Con quienes no buscan");
    pon(s, W, y + 122, d, { arriba: [{ q: [lug(O / 2)[0], 2], t: "trabajan" }, D > 0 && { q: [lug(O + D / 2)[0], 2], t: "buscan" }, q > 0 && { q: [lug(O + D + q / 2)[0], 2], t: "quieren y no buscan" }] });
    cuenta(c.raiz, `= ${dato(m2, D)} / (${dato(m1, O)} + ${D}) = <b>${fijo(D / (O + D), 3)}</b>`);
    nota.textContent = `De cada 100, ${O} trabajan. El desempleo es ${pct(D / (O + D), 1)}; con quienes ya no buscan sería ${pct((D + q) / (O + D + q), 1)}. ${D <= 2 && q > 0 ? "El desempleo es bajo, y eso no quiere decir que haya trabajo." : "Pasa gente de buscar a no buscar y mira qué tasa baja."}`;
  };
  c.dibuja(pinta);
};

/** Cuarenta personas ordenadas por gasto y una línea que se mueve. */
export const pobreza: Figura = (c) => {
  let z = 450, a = 1, ayuda = "nadie";
  const s = svg(c.raiz, "Gasto de cuarenta personas, línea de pobreza y brechas"), nota = dice(c.raiz);
  elige(c.raiz, [["nadie", "Sin ayuda"], ["lejos", "Ayuda a los más pobres"], ["cerca", "Ayuda a quienes les falta menos"]], ayuda, (v) => { ayuda = v; pinta(); });
  elige(c.raiz, [[0, "Incidencia"], [1, "Brecha"], [2, "Severidad"]] as const, a, (v) => { a = v; pinta(); }, "Índice");
  mando(el("div", "mandos", "", c.raiz), { rotulo: "Línea de pobreza, soles al mes", letra: "z", min: 200, max: 900, paso: 10, valor: z, alMover: (v) => { z = v; pinta(); } });
  const Y0 = Array.from({ length: 40 }, (_, i) => Math.round(150 + 780 * Math.pow((i + 0.5) / 40, 1.25) + (i > 34 ? (i - 34) * 70 : 0)));
  /** Mil soles por repartir: a los más pobres, emparejando desde abajo; a los cercanos, completando la línea uno por uno. */
  const reparte = (): number[] => {
    const y = [...Y0]; let hay = 1000;
    if (ayuda === "cerca") for (let i = y.length - 1; i >= 0; i--) { const f = z - y[i]; if (f > 0 && f <= hay) { hay -= f; y[i] = z; } }
    if (ayuda === "lejos") for (; hay > 0; hay -= 5) { const m = Math.min(...y); if (m >= z) break; y[y.indexOf(m)] = Math.min(z, m + 5); }
    return y;
  };
  const indices = (y: number[]) => [0, 1, 2].map((k) => y.reduce((t, v) => t + (v < z ? Math.pow((z - v) / z, k) : 0), 0) / y.length);
  const pinta = () => {
    const y = reparte(), I = indices(y), I0 = indices(Y0), W = s.ancho(), w = W / 40, tope = 1400, alto = 210, Y = (v: number) => alto - (Math.min(v, tope) / tope) * alto;
    const d = y.map((v, i) => rec(i * w + 1, Y(v), w - 2, alto - Y(v), C.muestra) + (v > Y0[i] ? rec(i * w + 1, Y(v), w - 2, Y(Y0[i]) - Y(v), C.claro, filete) : "") + (v < z ? rec(i * w + 1, Y(z), w - 2, Y(v) - Y(z), a === 0 ? "none" : C.estimacion, a === 0 ? `stroke="${C.tinta}" stroke-width="1.2" stroke-dasharray="3 3"` : a === 2 ? `fill-opacity="${fijo(0.25 + 0.75 * ((z - v) / z), 2)}"` : "") : "")).join("") + lin([0, Y(z)], [W, Y(z)], C.tinta, 2.5) + lin([0, alto], [W, alto], C.tinta, 2);
    const pob = y.filter((v) => v < z).length;
    pon(s, W, alto + 4, d, { arriba: [pob > 0 && { q: [Math.max(1, pob / 2) * w, Y(z)], t: a === 0 ? "cuántos están debajo" : "lo que les falta" }], abajo: [{ q: [W * 0.12, alto + 2], t: "cada barra, el gasto de una persona" }] });
    nota.textContent = `Incidencia ${pct(I[0], 1)}, brecha ${pct(I[1], 1)}, severidad ${pct(I[2], 1)}. ${ayuda === "nadie" ? `Son pobres ${pob} de 40. Reparte mil soles de las dos maneras y compara.` : `Con mil soles repartidos, la incidencia cambió ${fijo(100 * (I0[0] - I[0]), 1)} puntos y la severidad, ${fijo(100 * (I0[2] - I[2]), 1)}. ${ayuda === "cerca" ? "Bajó el número de pobres, y los más pobres siguen igual." : "Mejoraron los que peor estaban, y casi nadie cruzó la línea."}`}`;
  };
  c.dibuja(pinta);
};

/** Doce hogares, seis carencias y un corte. */
export const pobrezaMultidimensional: Figura = (c) => {
  let k = 1 / 3, agua = false;
  const P = [1 / 3, 1 / 6, 1 / 6, 1 / 9, 1 / 9, 1 / 9], N = ["Salud", "Asiste", "Primaria", "Agua", "Luz", "Piso"], PE = [5, 3, 4, 8, 6, 2, 4, 5, 3, 6, 2, 4];
  const M = ["111110", "101110", "110100", "011111", "100101", "011100", "000111", "100000", "010100", "000101", "000001", "000000"].map((f) => [...f].map(Number));
  const s = svg(c.raiz, "Doce hogares con sus carencias, su puntaje y el corte de pobreza"), nota = dice(c.raiz);
  elige(c.raiz, [["no", "Como están"], ["si", "Con agua para todos"]], "no", (v) => { agua = v === "si"; pinta(); });
  mando(el("div", "mandos", "", c.raiz), { rotulo: "Corte para ser pobre", letra: "k", min: 0.1, max: 1, paso: 0.01, valor: 0.33, formato: (v) => fijo(v, 2), alMover: (v) => { k = Math.abs(v - 0.33) < 0.004 ? 1 / 3 : v; pinta(); } });
  const pinta = () => {
    const punt = M.map((f) => f.reduce((t, v, j) => t + (agua && j === 3 ? 0 : v * P[j]), 0)), pob = punt.map((v) => v >= k - 1e-9), n = PE.reduce((x, y) => x + y, 0), q = PE.reduce((t, v, i) => t + (pob[i] ? v : 0), 0), H = q / n, A = q ? PE.reduce((t, v, i) => t + (pob[i] ? v * punt[i] : 0), 0) / q : 0;
    const W = s.ancho(), u = 21, izq = W * 0.52, w = izq / 6, bx = izq + 14, bw = W - bx - 4, chico = W < 480;
    const d = N.map((t, j) => txt((j + 0.5) * w, 14, chico ? t.slice(0, 3) : t, { a: "middle", t: chico ? 13 : 14 })).join("") + M.map((f, i) => { const y = 24 + i * u; return f.map((v, j) => { const on = v && !(agua && j === 3); return rec(j * w + 1, y, w - 2, u - 3, on ? (pob[i] ? C.muestra : C.claro) : C.poblacion, `stroke="${C.tinta}" stroke-width="1"`); }).join("") + rec(bx, y, Math.max(1, bw * punt[i]), u - 3, pob[i] ? C.estimacion : C.claro); }).join("") + lin([bx + bw * k, 18], [bx + bw * k, 24 + 12 * u], C.tinta, 2.5);
    pon(s, W, 24 + 12 * u + 4, d, { arriba: [{ q: [bx + bw * k, 16], t: "el corte" }], abajo: [{ q: [w * 1.5, 24 + 12 * u], t: "una fila por hogar" }, { q: [bx + bw * 0.12, 24 + 12 * u], t: "su puntaje" }] });
    nota.textContent = `Es pobre el ${pct(H, 1)} de las personas (incidencia) y tiene, en promedio, el ${pct(A, 1)} de las carencias (intensidad). El índice es ${fijo(H, 3)} × ${fijo(A, 3)} = ${fijo(H * A, 3)}. ${agua ? "Compara con y sin agua: qué parte del cambio viene de cada factor." : ""}`;
  };
  c.dibuja(pinta);
};

/** Sesenta hogares de ciudad y campo, ordenados por su puntaje de bienes. */
export const indiceRiqueza: Figura = (c) => {
  let que = "pais", dif = 1.5;
  const s = svg(c.raiz, "Puntaje de bienes de hogares de ciudad y de campo, con los cortes en quintos"), nota = dice(c.raiz);
  elige(c.raiz, [["pais", "Quintos de todo el país"], ["area", "Quintos por área"]], que, (v) => { que = v; pinta(); });
  mando(el("div", "mandos", "", c.raiz), { rotulo: "Distancia entre ciudad y campo", min: 0, max: 2.5, paso: 0.1, valor: dif, formato: (v) => fijo(v, 1), alMover: (v) => { dif = v; pinta(); } });
  const r = azar(343), z = normales(r), CI = Array.from({ length: 40 }, () => z() * 0.75), CA = Array.from({ length: 24 }, () => z() * 0.58);
  const cortes = (v: number[]) => { const o = [...v].sort((a, b) => a - b); return [1, 2, 3, 4].map((k) => (o[Math.round((k * v.length) / 5) - 1] + o[Math.round((k * v.length) / 5)]) / 2); };
  const pinta = () => {
    const m = (24 * dif) / 64, ci = CI.map((v) => v + m), ca = CA.map((v) => v + m - dif), W = s.ancho(), X = (v: number) => ((Math.max(-3.2, Math.min(3.2, v)) + 3.4) / 6.8) * W, k0 = cortes([...ci, ...ca]), G = [{ t: "Ciudad", v: ci, k: que === "pais" ? k0 : cortes(ci) }, { t: "Campo", v: ca, k: que === "pais" ? k0 : cortes(ca) }];
    const d = G.map((g, i) => { const y = 74 + i * 104, puestos: P2[] = []; return txt(0, y - 54, g.t, { w: 600 }) + lin([0, y + 8], [W, y + 8], C.tinta, 1.5) + g.v.map((v) => { const x = X(v); let q = y; while (puestos.some((p) => Math.abs(p[0] - x) < 11 && Math.abs(p[1] - q) < 11)) q -= 11; puestos.push([x, q]); return circ(x, q, 5, v < g.k[0] ? C.estimacion : C.muestra, 'stroke="#fff" stroke-width="1"'); }).join("") + g.k.map((v) => lin([X(v), y - 40], [X(v), y + 14], C.tinta, 2, CORTADA)).join(""); }).join(""), en = (v: number[], k: number) => v.filter((x) => x < k).length / v.length;
    pon(s, W, 196, d, { arriba: [{ q: [X(G[0].k[3]), 34], t: "cortes en cinco partes iguales" }], abajo: [{ q: [X(Math.min(...ca)), 190], t: "en azul, el quinto con menos bienes" }] });
    nota.textContent = que === "pais" ? `Del campo, el ${pct(en(ca, k0[0]))} queda en el quinto más bajo; de la ciudad, el ${pct(en(ci, k0[0]))}. ${dif > 1 ? "Entre quintos se compara sobre todo ciudad con campo." : "Los dos grupos se mezclan."}` : "En cada área hay un 20 % en el quinto más bajo. Sirve para comparar vecinos, y ya no se puede juntar el quinto 1 de la ciudad con el del campo.";
  };
  c.dibuja(pinta);
};

/** El puntaje de trescientos estudiantes: lo que saben, un valor plausible y el promedio. */
export const valoresPlausibles: Figura = (c) => {
  let que = "uno", duda = 60, sem = 1;
  const s = svg(c.raiz, "Distribución de puntajes con valores plausibles o con el promedio por estudiante"), nota = dice(c.raiz);
  elige(c.raiz, [["uno", "Un valor plausible"], ["medio", "Promedio de cada estudiante"]], que, (v) => { que = v; pinta(); });
  mando(el("div", "mandos", "", c.raiz), { rotulo: "Duda sobre cada estudiante, en puntos", min: 0, max: 90, paso: 5, valor: duda, alMover: (v) => { duda = v; pinta(); } });
  boton(fila(c.raiz), "Otro sorteo", () => { sem++; pinta(); }, true);
  const N = 2000, CORTE = 400;
  const pinta = () => {
    const r = azar(sem * 59), z = normales(r), entre = Math.sqrt(100 * 100 - duda * duda), h = Array(24).fill(0) as number[]; let bajo = 0, s1 = 0, s2 = 0;
    for (let i = 0; i < N; i++) { const mu = 450 + entre * z(), v = que === "uno" ? mu + duda * z() : mu + (duda / Math.sqrt(10)) * z(); h[Math.max(0, Math.min(23, Math.floor((v - 150) / 25)))]++; if (v < CORTE) bajo++; s1 += v; s2 += v * v; }
    const W = s.ancho(), w = W / 24, alto = 180, tope = 0.135 * N, Y = (v: number) => alto - Math.min(1, v / tope) * (alto - 14), X = (v: number) => ((v - 150) / 600) * W, sd = Math.sqrt(s2 / N - (s1 / N) ** 2), verd = debajo((CORTE - 450) / 100), fina = [...Array(121).keys()].map((i) => { const v = 150 + i * 5, q = (v - 450) / 100; return [X(v), Y((N * 25 * Math.exp((-q * q) / 2)) / (100 * Math.sqrt(2 * Math.PI)))] as P2; });
    const d = h.map((n, i) => rec(i * w + 0.5, Y(n), w - 1, alto - Y(n), 150 + i * 25 < CORTE ? C.estimacion : C.muestra)).join("") + quebrada(fina, "var(--dato-real)", 3.5) + lin([X(CORTE), 0], [X(CORTE), alto + 6], C.tinta, 2, CORTADA) + eje(W, alto, [150, 300, 450, 600, 750], X, (v) => num(v));
    pon(s, W, alto + 28, d, { arriba: [{ q: [X(520), Y((N * 25 * Math.exp(-0.245)) / (100 * Math.sqrt(2 * Math.PI)))], t: "en rojo, lo que sabe el grupo" }], abajo: [{ q: [X(CORTE), alto + 8], t: "nivel básico" }] });
    nota.textContent = `Bajo el nivel básico sale el ${pct(bajo / N, 1)}; lo real es ${pct(verd, 1)}. La desviación sale ${fijo(sd, 0)} y la real es 100. ${duda < 15 ? "Con tan poca duda, las dos maneras dan casi lo mismo." : que === "medio" ? "Al promediar, los extremos se vacían." : "El valor plausible conserva la forma del grupo."}`;
  };
  c.dibuja(pinta);
};

/** La curva de una población sana, la del distrito y lo que agrega medir mal. */
export const tallaEdad: Figura = (c) => {
  let m = -1, e = 0.5;
  const s = svg(c.raiz, "Curvas de talla para la edad y parte por debajo de menos 2"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Promedio del distrito", letra: "z", min: -2, max: 0.5, paso: 0.1, valor: m, formato: (v) => fijo(v, 1), alMover: (v) => { m = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Error de medición", min: 0, max: 1.2, paso: 0.05, valor: e, formato: (v) => fijo(v, 2), alMover: (v) => { e = v; pinta(); } });
  casos([m1, m2], [["Caso del ejemplo", [-1, 0.5]], ["Bien medido", [-1, 0]], ["Población sana", [0, 0]]]);
  const pinta = () => {
    const W = s.ancho(), alto = 190, sd = Math.sqrt(1 + e * e), X = (v: number) => ((v + 5) / 8.5) * W, Y = (v: number) => alto - (v / 0.42) * (alto - 10), den = (v: number, a: number, b: number) => Math.exp(-((v - a) ** 2) / (2 * b * b)) / (b * Math.sqrt(2 * Math.PI)), cur = (a: number, b: number, q = 3.5) => [...Array(Math.round((q + 5) / 0.05) + 1).keys()].map((i) => { const v = -5 + i * 0.05; return [X(v), Y(den(v, a, b))] as P2; }), cola = cur(m, sd, -2), area = `<polygon points="${[[X(-5), alto] as P2, ...cola, [X(-2), alto] as P2].map((q) => q.map((v) => fijo(v, 1)).join(",")).join(" ")}" fill="${C.estimacion}"/>`, pr = debajo(-2 - m), pm = debajo((-2 - m) / sd);
    const d = area + quebrada(cur(0, 1), C.poblacion, 4) + (e > 0 ? quebrada(cur(m, 1), "var(--dato-real)", 3) : "") + quebrada(cur(m, sd), C.muestra, 4) + lin([X(-2), 0], [X(-2), alto + 6], C.tinta, 2, CORTADA) + eje(W, alto, [-5, -4, -3, -2, -1, 0, 1, 2, 3], X, (v) => String(v).replace("-", "−"));
    pon(s, W, alto + 28, d, { arriba: [{ q: [X(0.55), Y(den(0.55, 0, 1))], t: "en blanco, niños sanos" }, { q: [X(m - 0.5), Y(den(m - 0.5, m, sd))], t: "en negro, lo que mides" }], abajo: [{ q: [X(-2), alto + 26], t: "corte" }] });
    nota.textContent = `Debajo de −2 sale el ${pct(pm, 1)}. ${e > 0 ? `Bien medido sería ${pct(pr, 1)}: el error ${pm >= pr ? "agrega" : "quita"} ${fijo(100 * Math.abs(pm - pr), 1)} puntos.` : m === 0 ? "Es lo que se espera en una población sana." : "Aquí no hay error de medición."}`;
  };
  c.dibuja(pinta);
};

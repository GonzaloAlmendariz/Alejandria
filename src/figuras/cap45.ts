import { fijo, num } from "../comun/numeros";
import { C, casos, circ, cuenta, dato, dice, el, elige, filete, lin, mando, pol, quebrada, real, rec, svg, txt, type Figura, type P2 } from "./kit";
import { conNotas, parte } from "./notas";

const pc = (v: number) => `${Math.round(v * 100)} %`;
const dos = (v: number) => Math.round(v * 100) / 100;
/** Un texto en varias líneas dentro de un ancho. */
const parrafo = (x: number, y: number, t: string, ancho: number, o: Parameters<typeof txt>[3] = {}) => parte(t, Math.max(8, Math.floor(ancho / 8.2))).map((l, i) => txt(x, y + i * 20, l, o)).join("");

/** Lo que vale saber la verdad y lo que vale un estudio, según lo seguros que estén hoy. */
export const valorInformacion: Figura = (c) => {
  const G = 10, L = 6;
  let p = 0.5, poder = 0.8;
  const s = svg(c.raiz, "Valor de la información según la probabilidad de que el programa sirva"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const mp = mando(g, { rotulo: "Probabilidad de que sirva", letra: "p", min: 0, max: 1, paso: 0.05, valor: p, formato: pc, alMover: (v) => { p = dos(v); pinta(); } });
  const mb = mando(g, { rotulo: "Poder del estudio", min: 0.1, max: 0.95, paso: 0.05, valor: poder, formato: pc, alMover: (v) => { poder = dos(v); pinta(); } });
  const hoy = (q: number) => Math.max(q * G - (1 - q) * L, 0), verdad = (q: number) => Math.min(q * G, (1 - q) * L), estudio = (q: number) => Math.max(q * poder * G - (1 - q) * 0.05 * L, hoy(q)) - hoy(q);
  const pinta = () => {
    const W = s.ancho(), H = 240, x0 = 30, X = (q: number) => x0 + q * (W - x0 - 10), Y = (v: number) => H - 28 - (v / 4) * (H - 40), Q = [...Array(101)].map((_, i) => i / 100), v = verdad(p), e = estudio(p), ampliar = p * G - (1 - p) * L > 0;
    const N = conNotas(W, H, [0, 2, 4].map((t) => txt(x0 - 8, Y(t) + 5, t, { a: "end", t: 14 })).join("") + [0, 0.5, 1].map((t) => txt(X(t), H - 6, pc(t), { a: t === 0 ? "start" : t === 1 ? "end" : "middle", t: 14 })).join("") + pol([...Q.map((q): P2 => [X(q), Y(estudio(q))]), [X(1), Y(0)], [X(0), Y(0)]], C.claro) + quebrada(Q.map((q): P2 => [X(q), Y(estudio(q))]), C.estimacion, 4) + quebrada([[X(0), Y(0)], [X(L / (G + L)), Y(verdad(L / (G + L)))], [X(1), Y(0)]], C.tinta, 3.4) + lin([x0, Y(0)], [W - 6, Y(0)]) + lin([X(p), Y(0)], [X(p), Y(v)], C.tinta, 2, 'stroke-dasharray="4 5"') + circ(X(p), Y(v), 8, C.muestra) + circ(X(p), Y(e), 8, C.estimacion, filete), { arriba: [{ q: [X(L / (G + L)), Y(3.75) - 3], t: "la mayor duda" }, { q: [X(0.8), Y(1.2) - 3], t: "saber la verdad" }], ry: "millones de soles", izq: 5 });
    s.pon(N.W, N.H, N.s);
    cuenta(c.raiz, ampliar ? `= (1 − ${dato(mp, fijo(p))}) × 6 = <b>${fijo(v)}</b>` : `= ${dato(mp, fijo(p))} × 10 = <b>${fijo(v)}</b>`);
    nota.textContent = `Hoy ${ampliar ? "se ampliaría" : "no se ampliaría"}. Saber la verdad vale ${fijo(v)} millones y el estudio, en azul, ${fijo(e)}. ${e < 0.005 ? "Ningún resultado cambiaría la decisión." : "El estudio puede cambiar la decisión."}`;
  };
  casos([mp, mb], [["Casi seguro que no", [0.1, 0.8]], ["En duda", [0.5, 0.8]], ["Casi seguro que sí", [0.9, 0.8]], ["Estudio débil", [0.5, 0.3]]]);
  c.dibuja(pinta);
};

/** Tres maneras de comparar con las mismas rondas. */
export const variasMediciones: Figura = (c) => {
  let r = 0.3, m = 1, k = 3;
  const s = svg(c.raiz, "Varianza del efecto según las rondas de medición"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const mm = mando(g, { rotulo: "Mediciones antes", letra: "m", min: 0, max: 4, paso: 1, valor: m, alMover: (v) => { m = v; pinta(); } });
  const mr = mando(g, { rotulo: "Mediciones después", letra: "r", min: 1, max: 6, paso: 1, valor: k, alMover: (v) => { k = v; pinta(); } });
  const mc = mando(g, { rotulo: "Parecido entre rondas", letra: "ρ", min: 0, max: 0.9, paso: 0.05, valor: r, formato: (v) => fijo(v), alMover: (v) => { r = dos(v); pinta(); } });
  const pinta = () => {
    const W = s.ancho(), A = (1 + (k - 1) * r) / k, aj = A - (m * r * r) / (1 + (m - 1) * r), D = m ? (1 - r) * (1 / k + 1 / m) : NaN, z = (W - 64) / 2, F: [string, number, string][] = [["Solo los finales", A, C.poblacion], ["Restar el inicio", D, C.muestra], ["Ajustar por el inicio", aj, C.estimacion]];
    s.pon(W, 206, lin([4 + z, 0], [4 + z, 178], C.tinta, 1.6, 'stroke-dasharray="3 6"') + F.map(([t, v, col], i) => txt(2, i * 60 + 16, t, { w: 600, halo: C.escena }) + (Number.isNaN(v) ? txt(4, i * 60 + 43, "hace falta medir antes") : rec(4, i * 60 + 24, v * z, 26, col, filete) + txt(4 + v * z + 9, i * 60 + 43, fijo(v), { t: 17, w: 600, halo: C.escena }))).join("") + txt(4 + z, 200, "una sola medición final", { a: "middle", t: 14 }));
    cuenta(c.raiz, `= (1 + (${dato(mr, k)} − 1) × ${dato(mc, fijo(r))}) / ${k} − ${dato(mm, m)} × ${fijo(r)}<sup>2</sup> / (1 + (${m} − 1) × ${fijo(r)}) = <b>${fijo(aj)}</b>`);
    nota.textContent = `${m + k} encuestas por persona. ${m === 0 ? "Sin medir antes, solo se pueden comparar los finales." : D > A + 0.004 ? "Restar el inicio es peor que ignorarlo: agrega más ruido del que quita." : "Restar el inicio ayuda, y ajustar ayuda más."} Con ajuste rinde como ${num(Math.round(10 / aj) / 10, 1)} veces la gente de una sola medición.`;
  };
  casos([mm, mr, mc], [["Una y una", [1, 1, 0.3]], ["Dos después", [0, 2, 0.3]], ["Una y tres", [1, 3, 0.3]], ["Puntajes de prueba", [1, 1, 0.8]]]);
  c.dibuja(pinta);
};

const dens = (z: number) => Math.exp((-z * z) / 2) / Math.sqrt(2 * Math.PI);
/** Área a la izquierda de z, con la serie de la función de error. */
const area = (z: number) => { if (z < -7) return 0; if (z > 7) return 1; let t = z, a = z; for (let i = 1; i < 120; i++) { t *= (z * z) / (2 * i + 1); a += t; } return 0.5 + a * dens(z); };

/** Resultados posibles de un estudio y los que pasan el límite. */
export const efectoInflado: Figura = (c) => {
  let D = 5;
  const E = 5, z = 1.96, s = svg(c.raiz, "Resultados posibles de un estudio y los que salen significativos"), nota = dice(c.raiz);
  const m = mando(c.raiz, { rotulo: "Efecto real, en puntos", letra: "D", min: 2, max: 16, paso: 1, valor: D, alMover: (v) => { D = v; pinta(); } });
  const pinta = () => {
    const l = D / E, a = 1 - area(z - l), b = area(-z - l), poder = a + b, medio = ((dens(z - l) + l * a + dens(z + l) - l * b) / poder) * E, W = s.ancho(), H = 210, X = (v: number) => 6 + ((v + 16) / 50) * (W - 12), Y = (v: number) => H - 28 - (v / 0.42) * (H - 40), f = (v: number) => dens((v - D) / E);
    const tramo = (i: number, j: number) => [...Array(41)].map((_, k) => i + ((j - i) * k) / 40), lleno = (i: number, j: number) => pol([[X(i), Y(0)], ...tramo(i, j).map((v): P2 => [X(v), Y(f(v))]), [X(j), Y(0)]], C.estimacion);
    const N = conNotas(W, H, lleno(9.8, 34) + lleno(-16, -9.8) + quebrada([...tramo(-16, 34)].map((v): P2 => [X(v), Y(f(v))]), C.tinta, 3) + lin([4, Y(0)], [W - 4, Y(0)]) + [-10, 0, 10, 20, 30].map((v) => txt(X(v), H - 8, v, { a: "middle", t: 14 })).join("") + real([X(D), Y(0)], [X(D), Y(0.4)]) + lin([X(medio), Y(0)], [X(medio), Y(0.26)], C.tinta, 4), { arriba: [{ q: [X(D), Y(0.4)], t: "efecto real", x: X(D) - 50 }, { q: [X(medio), Y(0.26)], t: "promedio de los significativos", x: X(medio) + 50 }] });
    s.pon(N.W, N.H, N.s);
    cuenta(c.raiz, `= ${fijo(medio)} / ${dato(m, D)} = <b>${fijo(medio / D)}</b>`);
    nota.textContent = `El error estándar es de 5 puntos. En azul, los resultados significativos: ${pc(poder)} de los estudios. Muestran en promedio ${num(Math.round(medio * 10) / 10, 1)} puntos y el efecto real es ${D}.`;
  };
  casos([m], [["Poco poder", [3]], ["El piloto", [5]], ["Buen poder", [14]]]);
  c.dibuja(pinta);
};

/** Lo que dicen y lo que hacen los dos grupos. */
export const complacencia: Figura = (c) => {
  let e = 38;
  const con = 42, sin = 34, s = svg(c.raiz, "Lo que dicen y lo que hacen los dos grupos"), nota = dice(c.raiz);
  const m = mando(c.raiz, { rotulo: "Exceso al responder, con programa", min: 0, max: 50, paso: 2, valor: e, formato: (v) => `${v} puntos`, alMover: (v) => { e = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), k = (W - 74) / 100, F: [string, number, number][] = [["Con programa", con, e], ["Sin programa", sin, 16]];
    const N = conNotas(W, 148, F.map(([t, h, x], i) => txt(2, i * 74 + 18, t, { w: 600, t: 16 }) + rec(4, i * 74 + 28, h * k, 34, C.muestra, filete) + (x ? rec(4 + h * k, i * 74 + 28, x * k, 34, C.poblacion, filete) : "") + txt(4 + (h + x) * k + 9, i * 74 + 52, `${h + x} %`, { t: 18, w: 600 })).join(""), { abajo: [{ q: [4 + 17 * k, 138], t: "lo que hacen" }, { q: [4 + 42 * k, 138], t: "lo que dicen de más", x: 4 + 60 * k }] });
    s.pon(N.W, N.H, N.s);
    const d = con + e - sin - 16;
    nota.textContent = `El efecto declarado es de ${num(d, 0)} puntos y el real, de 8. ${e === 16 ? "Los dos grupos exageran igual, y la resta lo elimina." : e > 16 ? `Sobran ${e - 16} puntos, porque el grupo con programa exagera más.` : "El grupo con programa exagera menos, y el efecto parece más chico."}`;
  };
  casos([m], [["Nadie exagera más", [16]], ["El ejemplo", [38]]]);
  c.dibuja(pinta);
};

/** Contexto, mecanismo y resultado de un mismo mensaje. */
export const evaluacionRealista: Figura = (c) => {
  const K: Record<string, [string[], string]> = {
    abierto: [["El colegio recibe a los padres.", "El padre lee la falta y va a preguntar.", "La asistencia sube 6 puntos."], "El mensaje funciona porque hay alguien que atiende al padre."],
    cerrado: [["El colegio no recibe a los padres.", "El padre lee la falta y no tiene a quién preguntar.", "La asistencia sube 1 punto."], "Es el mismo mensaje. Cambia el lugar, y con él lo que hace el padre."],
    senal: [["No hay señal de celular.", "El mensaje no llega y nadie reacciona.", "La asistencia no cambia."], "Sin el recurso no hay reacción. Aquí falló la entrega, no la idea."],
  };
  let k = "abierto";
  elige(c.raiz, [["abierto", "Colegio abierto"], ["cerrado", "Colegio cerrado"], ["senal", "Sin señal"]], k, (v) => { k = v; pinta(); }, "Contexto");
  const s = svg(c.raiz, "Contexto, mecanismo y resultado"), nota = dice(c.raiz);
  const pinta = () => {
    const W = s.ancho(), ancho = W >= 560, w = ancho ? (W - 60) / 3 : W - 4, A = ancho ? 150 : 96, paso = ancho ? 0 : A + 26, [t, d] = K[k];
    s.pon(W, ancho ? A + 4 : 3 * A + 58, ["Contexto", "Mecanismo", "Resultado"].map((h, i) => { const x = ancho ? 2 + i * (w + 28) : 2, y = 2 + i * paso, o = i === 1; return rec(x, y, w, A, o ? C.muestra : C.poblacion, filete) + txt(x + 14, y + 28, h, { w: 700, t: 16, color: o ? "#fff" : C.tinta }) + parrafo(x + 14, y + 56, t[i], w - 26, { color: o ? "#fff" : C.tinta }) + (i < 2 ? (ancho ? lin([x + w, y + A / 2], [x + w + 28, y + A / 2], C.tinta, 4) : lin([x + w / 2, y + A], [x + w / 2, y + A + 26], C.tinta, 4)) : ""); }).join(""));
    nota.textContent = d;
  };
  c.dibuja(pinta);
};

/** Sesenta historias que pasan de un grupo a otro. */
export const cambioSignificativo: Figura = (c) => {
  let k = 0;
  elige(c.raiz, [[0, "Usuarias"], [1, "Equipo"], [2, "Financiador"]], k, (v) => { k = v; pinta(); }, "Quién lee");
  const elegidas = [3, 22, 38, 51], final = 22, s = svg(c.raiz, "Historias que lee y elige cada nivel"), nota = dice(c.raiz);
  const pinta = () => {
    const W = s.ancho(), p = Math.min(46, (W - 8) / 15), x0 = (W - 15 * p) / 2, y0 = 14, en = (i: number): P2 => [x0 + ((i % 15) + 0.5) * p, y0 + Math.floor(i / 15) * (p + 10) + p / 2];
    const lee = (i: number) => k === 0 || (k === 1 ? elegidas.includes(i) : i === final), sale = (i: number) => (k === 0 ? elegidas.includes(i) : i === final);
    const N = conNotas(W, y0 + 4 * (p + 10), [...Array(60)].map((_, i) => { const [x, y] = en(i); return sale(i) ? circ(x, y, p * 0.36, C.muestra, filete) : lee(i) ? circ(x, y, p * 0.36, C.poblacion, filete) : circ(x, y, p * 0.12, C.tinta); }).join(""), { arriba: [{ q: [en(k ? final : 3)[0], en(k ? final : 3)[1] - p * 0.36], t: ["una por distrito", "la que pasa", "la que llega"][k] }] });
    s.pon(N.W, N.H, N.s);
    nota.textContent = ["Cada fila es un distrito. Sus usuarias leen 15 historias y eligen una.", "El equipo lee 4 y elige una. Las demás quedan como puntos: no se borran y se pueden contar.", "El financiador lee una sola. Sabe que importa, no qué tan común es."][k];
  };
  c.dibuja(pinta);
};

/** Doce municipios: condiciones de alcalde, equipo y vecinos, y si hubo éxito. */
const MUN: [number, number, number, number][] = [[1, 1, 1, 1], [1, 1, 1, 1], [1, 1, 0, 1], [1, 1, 0, 1], [1, 1, 0, 1], [1, 0, 1, 0], [0, 1, 1, 0], [0, 0, 1, 1], [0, 0, 1, 1], [0, 0, 1, 0], [0, 0, 0, 0], [0, 0, 0, 0]];
export const comparacionCualitativa: Figura = (c) => {
  const K: Record<string, number[]> = { a: [0], e: [1], v: [2], ae: [0, 1], av: [0, 2] };
  let k = "ae";
  elige(c.raiz, [["a", "Alcalde"], ["e", "Equipo"], ["v", "Vecinos"], ["ae", "Alcalde y equipo"], ["av", "Alcalde y vecinos"]], k, (v) => { k = v; pinta(); }, "Condición");
  const s = svg(c.raiz, "Doce municipios con sus condiciones y su resultado"), nota = dice(c.raiz);
  const pinta = () => {
    const W = s.ancho(), x0 = 78, w = (W - x0 - 4) / 12, r = Math.min(13, w * 0.38), cumple = MUN.map((m) => K[k].every((i) => m[i])), n = cumple.filter(Boolean).length, a = MUN.filter((m, i) => cumple[i] && m[3]).length, y = (j: number) => 24 + j * 38 + (j === 3 ? 14 : 0);
    s.pon(W, 184, cumple.map((v, i) => (v ? rec(x0 + i * w + 1, 2, w - 2, 174, C.claro) : "")).join("") + ["Alcalde", "Equipo", "Vecinos", "Éxito"].map((t, j) => txt(2, y(j) + 5, t, { w: j === 3 ? 700 : 500 })).join("") + lin([2, 126], [W - 2, 126], C.tinta, 2) + MUN.map((m, i) => m.map((v, j) => circ(x0 + (i + 0.5) * w, y(j), r, v ? (j === 3 ? C.estimacion : C.muestra) : C.poblacion, filete)).join("")).join(""));
    cuenta(c.raiz, `= ${a} / ${n} = <b>${fijo(a / n)}</b>`);
    nota.textContent = `Con fondo, los ${n} municipios que cumplen. ${a === n ? "Todos tuvieron éxito." : a ? `Tuvieron éxito ${a}.` : "Ninguno tuvo éxito."} La cobertura es ${a} de los 7 éxitos: ${fijo(a / 7)}.`;
  };
  c.dibuja(pinta);
};

/** De todos los resultados de una búsqueda a los estudios que entran. */
export const revisionEstudios: Figura = (c) => {
  const F: [string, number, string][] = [["Encontrados", 640, "Tres buscadores, con las palabras exactas anotadas."], ["Sin repetidos", 500, "Salen 140 que aparecían en más de un buscador."], ["Tras los resúmenes", 60, "Salen 440 que no tratan el tema. Se leen solo el título y el resumen."], ["Tras leer completos", 12, "Salen 48, y el informe dice el motivo de cada uno: 30 sin grupo de comparación y 18 sin medir deserción."]];
  let k = 3;
  elige(c.raiz, F.map((f, i) => [i, f[0]] as [number, string]), k, (v) => { k = v; pinta(); }, "Paso");
  const s = svg(c.raiz, "Estudios que quedan en cada paso"), nota = dice(c.raiz);
  const pinta = () => {
    const W = s.ancho(), z = (W - 60) / 640;
    s.pon(W, 4 * 56, F.map(([t, v], i) => (i > k ? "" : txt(2, i * 56 + 16, t, { w: i === k ? 700 : 500 }) + rec(4, i * 56 + 24, v * z, 22, i === k ? C.muestra : C.poblacion, filete) + txt(4 + v * z + 9, i * 56 + 41, v, { t: 17, w: 600 }))).join(""));
    nota.textContent = F[k][2];
  };
  c.dibuja(pinta);
};

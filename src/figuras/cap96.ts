import { media, num, S2, suma, tCuantil } from "../comun/numeros";
import { C, circ, dice, elige, filete, lin, mando, rec, svg, txt, type Figura } from "./kit";
import { conNotas } from "./notas";

const FINO = 'stroke="#15171b" stroke-width="1.5"', TENUE = 'opacity="0.22"', NEGRO = "#15171b";
const serie = (n: number) => [...Array(n)].map((_, i) => i);
const leyenda = (x: number, y: number, col: string, t: string) => rec(x, y - 12, 13, 13, col, FINO) + txt(x + 19, y, t, { t: 14 });

/** Las mismas barras en tres órdenes. */
export const factoresR: Figura = (c) => {
  const M: [string, number][] = [["Distancia", 21], ["Espera", 38], ["Horario", 14], ["Otros", 19], ["Trato", 8]];
  let que: "abc" | "tam" | "fin" = "abc"; const s = svg(c.raiz, "Motivos para no usar la posta, en porcentaje"), nota = dice(c.raiz);
  elige(c.raiz, [["abc", "Alfabético"], ["tam", "De mayor a menor"], ["fin", "Con Otros al final"]] as const, que, (v) => { que = v; pinta(); }, "Orden");
  const pinta = () => {
    const W = s.ancho(), H = 218, O = [...M]; if (que !== "abc") O.sort((a, b) => b[1] - a[1]); if (que === "fin") O.sort((a, b) => +(a[0] === "Otros") - +(b[0] === "Otros"));
    const N = conNotas(W, H, O.map(([r, v], i) => { const y = 4 + i * 42, w = ((W - 130) * v) / 38; return txt(0, y + 24, r, { t: 15, w: 600 }) + rec(82, y, w, 36, r === "Otros" ? C.claro : C.estimacion) + txt(90 + w, y + 24, `${v} %`, { t: 15, w: 700 }); }).join(""), {});
    s.pon(W, N.H, N.s);
    nota.textContent = { abc: "Hay que recorrer toda la lista para saber cuál es el principal.", tam: "Se lee de arriba abajo. Otros quedó en medio, y no es un motivo.", fin: "Los motivos van en orden y Otros cierra la lista." }[que];
  };
  c.dibuja(pinta);
};

/** Quinientas personas y tres filtros. */
export const vaciosR: Figura = (c) => {
  const T = 500; let que: "si" | "no" | "todos" = "no"; const s = svg(c.raiz, "Quinientas personas según su zona, y las que deja un filtro"), nota = dice(c.raiz);
  elige(c.raiz, [["si", 'zona == "urbana"'], ["no", 'zona != "urbana"'], ["todos", 'zona != "urbana" | is.na(zona)']] as const, que, (v) => { que = v; pinta(); }, "Filtro");
  const m = mando(c.raiz, { rotulo: "Personas sin dato de zona", min: 0, max: 100, paso: 10, valor: 30, alMover: () => pinta() });
  const pinta = () => {
    const na = m.valor(), u = 300, r = T - u - na, W = s.ancho(), F = W < 500 ? 25 : 50, p = W / F, R = Math.min(p / 2 - 1, 6), alto = (T / F) * p, H = alto + 58, quedan = que === "si" ? u : que === "no" ? r : r + na;
    const N = conNotas(W, H, serie(T).map((i) => { const t = i < u ? 0 : i < u + r ? 1 : 2, si = que === "si" ? t === 0 : que === "no" ? t === 1 : t > 0; return circ((i % F) * p + p / 2, Math.floor(i / F) * p + p / 2, R, [C.muestra, C.estimacion, C.poblacion][t], `${t === 2 ? 'stroke="#15171b" stroke-width="1.2"' : ""} ${si ? "" : TENUE}`); }).join("") + leyenda(0, alto + 25, C.muestra, `urbana: ${u}`) + leyenda(W / 2, alto + 25, C.estimacion, `rural: ${r}`) + leyenda(0, alto + 50, C.poblacion, `sin dato: ${na}`) + txt(W, alto + 50, `quedan ${quedan}`, { a: "end", t: 16, w: 700 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = que === "todos" ? `Ahora sí quedan los ${na} sin dato. Hubo que pedirlos.` : na === 0 ? "Sin vacíos, los dos filtros suman las 500 personas." : `Los dos filtros simples suman ${u + r}. Los ${na} sin dato no salen en ninguno.`;
  };
  c.dibuja(pinta);
};

/** A qué grupo va cada edad según el lado del borde. */
export const recodificarR: Figura = (c) => {
  const K = [18, 35, 60], NOM = ["18 a 34", "35 a 59", "60 o más"], COL = [C.muestra, C.estimacion, C.claro]; let izq = false;
  const s = svg(c.raiz, "Edades y el grupo que les toca"), nota = dice(c.raiz);
  elige(c.raiz, [[0, "Por defecto"], [1, "right = FALSE"]] as const, 0, (v) => { izq = v === 1; pinta(); }, "cut");
  const m = mando(c.raiz, { rotulo: "Edad", min: 15, max: 85, paso: 1, valor: 35, formato: (v) => `${v} años`, alMover: () => pinta() });
  const grupo = (e: number) => (izq ? K.filter((k) => e >= k).length : K.filter((k) => e > k).length) - 1;
  const pinta = () => {
    const e = m.valor(), W = s.ancho(), H = 178, X = (v: number) => 14 + ((v - 15) / 70) * (W - 28), p = (W - 28) / 70, g = grupo(e);
    const N = conNotas(W, H, rec(0, 40, W, 58, C.poblacion) + serie(71).map((i) => { const a = 15 + i, t = grupo(a); return rec(X(a) - p / 2, 58, p + 0.3, 28, t < 0 ? C.poblacion : COL[t]); }).join("") + lin([0, 86], [W, 86], NEGRO, 2) + lin([X(e), 30], [X(e), 86], C.real, 4) + txt(Math.max(34, Math.min(W - 34, X(e))), 22, `${e} años`, { a: "middle", t: 16, w: 700 }) + K.map((k) => lin([X(k), 86], [X(k), 98], NEGRO, 3) + txt(X(k), 117, k, { a: "middle", t: 15, w: 700 })).join("") + NOM.map((t, i) => leyenda(i * (W / 3), 145, COL[i], t)).join("") + leyenda(0, 171, C.poblacion, "sin grupo"), {});
    s.pon(W, N.H, N.s);
    const debe = K.filter((k) => e >= k).length - 1;
    nota.textContent = g < 0 ? (e === 18 ? "Con 18 años justos queda sin grupo, y R no avisa." : `${e} años es menos que el primer corte: queda sin grupo.`) : g !== debe ? `${e} años cayó en "${NOM[g]}". El borde entró en el grupo de abajo.` : `${e} años va en "${NOM[g]}". ${K.includes(e) ? "El borde abre el grupo de arriba." : "Prueba con un borde: 18, 35 o 60."}`;
  };
  c.dibuja(pinta);
};

/** Un mismo conteo y tres totales. */
export const porcentajesGrupoR: Figura = (c) => {
  const T = [[90, 30], [20, 60]]; let que: "zona" | "internet" | "nada" = "zona"; const s = svg(c.raiz, "Tabla de zona por internet y el total que se usa"), nota = dice(c.raiz);
  elige(c.raiz, [["zona", "group_by(zona)"], ["internet", "group_by(internet)"], ["nada", "sin agrupar"]] as const, que, (v) => { que = v; pinta(); }, "Agrupación");
  const pinta = () => {
    const W = s.ancho(), H = 226, x0 = 66, w = (W - x0) / 2, tot = (i: number, j: number) => (que === "zona" ? suma(T[i]) : que === "internet" ? T[0][j] + T[1][j] : 200), dentro = (i: number, j: number) => (que === "zona" ? i === 0 : que === "internet" ? j === 0 : true);
    const N = conNotas(W, H, ["con internet", "sin internet"].map((t, j) => txt(x0 + (j + 0.5) * w, 16, t, { a: "middle", t: 14, w: 600 })).join("") + T.map((f, i) => txt(0, 26 + i * 84 + 45, i ? "rural" : "urbana", { t: 14, w: 600 }) + f.map((n, j) => { const x = x0 + j * w, y = 26 + i * 84, d = dentro(i, j), eje = i === 0 && j === 0, t = eje ? "#fff" : NEGRO; return rec(x + 3, y, w - 6, 78, eje ? C.estimacion : d ? C.claro : C.poblacion, filete) + txt(x + w / 2, y + 34, n, { a: "middle", t: 22, w: 700, color: t }) + txt(x + w / 2, y + 60, `${num((100 * n) / tot(i, j), 0)} %`, { a: "middle", t: 15, w: 600, color: t }); }).join("")).join("") + txt(0, 218, `90 entre ${tot(0, 0)}: ${num(9000 / tot(0, 0), 0)} %`, { t: 17, w: 700, color: C.estimacion }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = { zona: "De los hogares urbanos, el 75 % tiene internet. Cada fila suma 100.", internet: "De los hogares con internet, el 82 % es urbano. Cada columna suma 100.", nada: "De los 200 hogares, el 45 % es urbano y tiene internet. Las cuatro casillas suman 100." }[que];
  };
  c.dibuja(pinta);
};

/** Doce hogares y lo que R cree de ellos. */
export const declararDiseno: Figura = (c) => {
  const Y = [[[30, 26], [22, 18], [28, 26]], [[12, 16], [10, 8], [14, 12]]], P = [300, 100]; let que: "nada" | "pesos" | "todo" = "nada";
  const s = svg(c.raiz, "Ingreso de doce hogares y el intervalo según lo que se declara"), nota = dice(c.raiz);
  elige(c.raiz, [["nada", "Nada"], ["pesos", "Pesos y conglomerados"], ["todo", "También estratos"]] as const, que, (v) => { que = v; pinta(); }, "Se declara");
  const cuenta = () => {
    const todos = Y.flat(2).map((v) => v * 100);
    if (que === "nada") return { m: media(todos), e: Math.sqrt(S2(todos) / 12), gl: 11, k: 12 };
    const m = suma(Y.map((z, h) => 100 * P[h] * suma(z.flat()))) / 2400, z = Y.map((u, h) => u.map((h2) => (P[h] * suma(h2.map((v) => 100 * v - m))) / 2400)), v = (a: number[]) => a.length * S2(a);
    return que === "todo" ? { m, e: Math.sqrt(v(z[0]) + v(z[1])), gl: 4, k: 6 } : { m, e: Math.sqrt(v(z[0].map((a, i) => a + z[1][i]))), gl: 2, k: 3 };
  };
  const pinta = () => {
    const { m, e, gl, k } = cuenta(), t = tCuantil(0.975, gl), W = s.ancho(), H = 236, X = (v: number) => 14 + ((v - 600) / 2700) * (W - 28), a = m - t * e, b = m + t * e;
    const N = conNotas(W, H, rec(0, 0, W, 104, C.poblacion) + Y.map((z, h) => z.map((u, i) => { const y = 16 + h * 48 + i * 13, r = que === "nada" ? 6 : h ? 5 : 8; return (que === "nada" ? "" : lin([X(u[0] * 100), y], [X(u[1] * 100), y], C.claro, 5)) + u.map((v) => circ(X(v * 100), y, r, C.muestra, 'stroke="#fff" stroke-width="1"')).join(""); }).join("")).join("") + txt(X(2300), 86, "rurales", { t: 14 }) + txt(X(1500), 28, "urbanos", { a: "end", t: 14 }) + lin([X(a), 134], [X(b), 134], C.estimacion, 8) + lin([X(a), 124], [X(a), 144], C.estimacion, 4) + lin([X(b), 124], [X(b), 144], C.estimacion, 4) + circ(X(m), 134, 9, C.estimacion, 'stroke="#fff" stroke-width="2"') + lin([0, 160], [W, 160]) + [1000, 2000, 3000].map((v) => lin([X(v), 160], [X(v), 167]) + txt(X(v), 184, v, { a: "middle", t: 14 })).join("") + txt(0, 226, `promedio ${num(m, 0)}`, { t: 16, w: 700, color: C.estimacion }) + txt(W, 226, `error ${num(e, 0)}`, { a: "end", t: 16, w: 700 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = que === "nada" ? "R cree que son 12 hogares sueltos y que todos pesan igual." : que === "pesos" ? `El promedio ya es el correcto. Al faltar la zona, R ve ${k} conglomerados y no 6: el intervalo sale enorme.` : `R ve los ${k} conglomerados en sus dos estratos. Este es el intervalo que se informa.`;
  };
  c.dibuja(pinta);
};

/** Un gráfico que se arma capa por capa. */
export const graficoR: Figura = (c) => {
  const D: [string, number][] = [["Ica", 62], ["Loreto", 35], ["Puno", 41]], CAPA = ["ggplot(t, aes(p, region))", "+ geom_col()", "+ reorder(region, p)", "+ geom_errorbar()", "+ labs()"];
  const s = svg(c.raiz, "Un gráfico de barras que se completa por capas"), nota = dice(c.raiz), m = mando(c.raiz, { rotulo: "Capas", min: 1, max: 5, paso: 1, valor: 3, alMover: () => pinta() });
  const pinta = () => {
    const k = m.valor(), O = k >= 3 ? [...D].sort((a, b) => b[1] - a[1]) : [...D].reverse(), W = s.ancho(), H = 264, x0 = 62, X = (v: number) => x0 + (v / 80) * (W - x0 - 14), y0 = 34;
    const N = conNotas(W, H, rec(0, 0, W, 226, C.poblacion) + (k >= 5 ? txt(8, 22, "Hogares con internet, por región", { t: 15, w: 700 }) : "") + [0, 20, 40, 60, 80].map((v) => lin([X(v), y0], [X(v), y0 + 144], C.claro, 1.2) + txt(X(v), y0 + 162, v, { a: v === 80 ? "end" : "middle", t: 14 })).join("") + O.map(([r, v], i) => { const y = y0 + 8 + i * 46; return txt(x0 - 8, y + 23, r, { a: "end", t: 14 }) + (k >= 2 ? rec(X(0), y, X(v) - X(0), 34, C.estimacion) : "") + (k >= 4 ? lin([X(v - 5), y + 17], [X(v + 5), y + 17], "#fff", 6) + lin([X(v - 5), y + 17], [X(v + 5), y + 17], NEGRO, 3) + [v - 5, v + 5].map((q) => lin([X(q), y + 9], [X(q), y + 25], NEGRO, 3)).join("") : ""); }).join("") + (k >= 5 ? txt(8, 218, "Base: 1200 hogares. Rayas: intervalo al 95 %.", { t: 14 }) : "") + txt(0, 253, CAPA[k - 1], { t: 16, w: 700 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = ["Ya están los ejes y todavía no hay nada dibujado.", "Las barras salen en orden alfabético, de abajo hacia arriba.", "Ahora el orden lo da el porcentaje.", "Las rayas de Puno y Loreto se cruzan: la diferencia no es clara.", "Título, base y qué son las rayas. Listo para el informe."][k - 1];
  };
  c.dibuja(pinta);
};

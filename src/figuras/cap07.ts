import { azar, fijo, media, num, S2, sortea, suma, tCuantil, tFuera, type Azar } from "../comun/numeros";
import { MANZANAS, MU, PARADAS } from "./ciudad3d";
import { apunta, boton, C, circ, cuenta, dato, dice, el, elige, fila, filete, lin, mando, NOMBRE, real, rec, recuerda, svg, txt, type Figura } from "./kit";

const punteado = 'stroke-dasharray="7 6"', borde = `stroke="${C.tinta}" stroke-width="1.5"`;

/** Intervalos de sesenta encuestas de ocho manzanas, con y sin el conglomerado último. */
export const ultimo: Figura = (c) => {
  let bien = true, sem = 1;
  const y = PARADAS.mezclados, t7 = tCuantil(0.975, 7);
  elige(c.raiz, [["si", "Un número por manzana"], ["no", "Como 80 hogares independientes"]], "si", (v) => { bien = v === "si"; pinta(); }, "Cálculo del error");
  const s = svg(c.raiz, "Sesenta intervalos y el promedio real"), nota = dice(c.raiz);
  boton(fila(c.raiz), "Otras sesenta encuestas", () => { sem++; pinta(); }, true);
  const encuesta = (r: Azar) => { const z = sortea(MANZANAS, 8, r).map((m) => sortea(m, 10, r).map((k) => y[k])), a = z.map(media), m = media(a), d = bien ? t7 * Math.sqrt(S2(a) / 8) : 1.96 * Math.sqrt(S2(z.flat()) / 80); return [m - d, m + d] as const; };
  const falla = ([a, b]: readonly [number, number]) => a > MU || b < MU;
  const largas = recuerda<number>();
  const pinta = () => {
    const r = azar(sem * 13), v = [...Array(60)].map(() => encuesta(r)), mil = largas(String(bien), () => { const q = azar(5); return [...Array(1500)].filter(() => falla(encuesta(q))).length / 15; }), W = s.ancho(), G = 52, H = 60 * 5 + 40 + G, X = (x: number) => ((x - 6) / 32) * W, k0 = v.findIndex(falla), i0 = v[Math.max(0, k0)], izq = i0[1] < MU, ancha = v[0];
    s.pon(W, H, real([X(MU), G - 6], [X(MU), H - 34], 3) + v.map((i, k) => lin([Math.max(2, X(i[0])), G + 5 + k * 5], [Math.min(W - 2, X(i[1])), G + 5 + k * 5], falla(i) ? C.muestra : C.estimacion, falla(i) ? 4 : 2.4)).join("") + lin([0, H - 30], [W, H - 30]) + [10, 20, 30].map((x) => txt(X(x), H - 8, x, { a: "middle" })).join("")
      + (k0 < 0 ? "" : apunta([izq ? 4 : W - 4, 16], [izq ? Math.max(8, X(i0[0]) - 6) : Math.min(W - 8, X(i0[1]) + 6), G + 5 + k0 * 5], W < 560 ? ["esta falló"] : ["esta encuesta falló: no contiene el valor real"], { a: izq ? "start" : "end", curva: izq ? 0.12 : -0.12 })) + apunta([k0 < 0 || !izq ? 4 : W - 4, 16], [X(k0 < 0 || !izq ? ancha[0] : ancha[1]), G + 1], W < 560 ? ["una encuesta"] : ["cada línea, una encuesta"], { a: k0 < 0 || !izq ? "start" : "end", curva: k0 < 0 || !izq ? 0.05 : -0.05 }));
    nota.textContent = `Cada línea es una encuesta de 8 manzanas y 10 hogares en cada una. En negro, las que no contienen el valor real: ${v.filter(falla).length} de 60. Repetido 1500 veces falla el ${fijo(mil, 0)} %, y debería fallar cerca del 5 %. ${bien ? "Con un número por manzana, el intervalo es más ancho y cubre el 95 % anunciado." : "El cálculo trata a cada hogar como información independiente. Los intervalos resultan demasiado angostos y fallan más de lo anunciado."}`;
  };
  c.dibuja(pinta);
};

/** Jackknife con cuatro aulas. */
export const replicas: Figura = (c) => {
  let sin = 0;
  const m = [20, 30, 20, 30], si = [14, 15, 8, 23], th = 0.6, rep = m.map((v, g) => (60 - si[g]) / (100 - v));
  elige(c.raiz, [[0, "Con todas"], [1, "Sin la 1"], [2, "Sin la 2"], [3, "Sin la 3"], [4, "Sin la 4"]], 0, (v) => { sin = v; pinta(); }, "Qué aula se quita");
  const s = svg(c.raiz, "Cuatro aulas y el resultado al quitar cada una"), nota = dice(c.raiz);
  const pinta = () => {
    const W = s.ancho(), w = W / 4, u = Math.min(16, (w - 14) / 6), H = 332, X = (p: number) => ((p - 0.5) / 0.18) * (W - 40) + 20;
    const aulas = m.map((n, g) => `<g opacity="${sin === g + 1 ? 0.18 : 1}">${[...Array(n).keys()].map((k) => rec(g * w + 5 + (k % 6) * u, 30 + Math.floor(k / 6) * u, u - 2, u - 2, k < si[g] ? C.muestra : C.poblacion)).join("")}${txt(g * w + 5, 18, w > 118 ? `Aula ${g + 1}: ${si[g]} de ${n}` : `${si[g]} de ${n}`, { t: 14, w: 600 })}</g>`).join("");
    const y = 246, marcas = rep.map((p, g) => (sin === 0 || sin === g + 1 ? lin([X(th), y - 18 - g * 16], [X(p), y - 18 - g * 16], C.estimacion, 5) + circ(X(p), y - 18 - g * 16, 6, C.estimacion) : "")).join("");
    s.pon(W, H, aulas + lin([20, y], [W - 20, y]) + marcas + lin([X(th), y - 80], [X(th), y + 8], C.tinta, 3) + [0.5, 0.55, 0.6, 0.65].map((p) => txt(X(p), y + 26, `${Math.round(p * 100)} %`, { a: "middle" })).join("") + txt(X(th), y + 50, "con todas", { a: "middle", w: 600 })
      + (sin ? apunta([X(rep[sin - 1]) > W / 2 ? W - 4 : 4, y - 104], [(X(th) + X(rep[sin - 1])) / 2, y - 26 - (sin - 1) * 16], W < 560 ? ["lo que se movió"] : ["lo que se movió al quitarla"], { a: X(rep[sin - 1]) > W / 2 ? "end" : "start", curva: X(rep[sin - 1]) > W / 2 ? -0.1 : 0.1 }) : apunta([4, y - 104], [X(rep[3]) + 10, y - 76], W < 560 ? ["sin el aula 4, baja"] : ["sin el aula 4, que decía mucho que sí, baja"], { a: "start" }) + apunta([W - 4, y - 104], [X(rep[2]) - 8, y - 59], W < 560 ? ["sin el aula 3, sube"] : ["sin el aula 3, sube"], { a: "end" })));
    const g = sin - 1;
    nota.textContent = sin ? `Sin el aula ${sin} quedan ${60 - si[g]} síes de ${100 - m[g]}: ${fijo(rep[g] * 100, 1)} %. El resultado se mueve ${fijo((rep[g] - th) * 100, 1)} puntos.` : `Los cuatro movimientos, al cuadrado, suman ${fijo(suma(rep.map((p) => (p - th) ** 2)), 4)}. Por 3/4 y con raíz, el error estándar es ${fijo(100 * Math.sqrt(0.75 * suma(rep.map((p) => (p - th) ** 2))), 1)} puntos. Con cien alumnos independientes habría sido 4.9.`;
  };
  c.dibuja(pinta);
};

/** Una misma tabla, comparada entre aulas o dentro de cada aula. */
export const raoScott: Figura = (c) => {
  let por = "turno";
  const S = [16, 8, 12, 15, 9, 12, 4, 8, 11, 5], M = [9, 4, 8, 9, 5, 8, 3, 4, 8, 2];
  elige(c.raiz, [["turno", "Comparar por turno"], ["sexo", "Comparar por sexo"]], por, (v) => { por = v; pinta(); });
  const s = svg(c.raiz, "Diez aulas de veinte carpetas; en negro, quien dijo que sí"), nota = dice(c.raiz);
  const pinta = () => {
    const W = s.ancho(), w = W / 5, u = Math.min(18, (w - 12) / 5), sexo = por === "sexo", alto = 4 * u + 34, g1 = sexo ? M.map((v) => v / 10) : S.slice(0, 5).map((v) => v / 20), g2 = sexo ? M.map((v, i) => (S[i] - v) / 10) : S.slice(5).map((v) => v / 20);
    const v = sexo ? S2(g1.map((a, i) => a - g2[i])) / 10 : S2(g1) / 5 + S2(g2) / 5, d = v / 0.0048, F = 8 / d, gl = sexo ? 9 : 8, p = tFuera(Math.sqrt(F), gl), y0 = 26, yb = y0 + 2 * alto + 24, H = yb + 178;
    const aula = (i: number) => { const x = (i % 5) * w + 4, y = y0 + Math.floor(i / 5) * (alto + 12); return [...Array(20).keys()].map((k) => { const f = Math.floor(k / 5), q = k % 5, on = sexo ? (f < 2 ? k < M[i] : k - 10 < S[i] - M[i]) : k < S[i]; return rec(x + q * u, y + f * u + (sexo && f > 1 ? 6 : 0), u - 2, u - 2, on ? C.muestra : C.poblacion); }).join("") + txt(x, y + 4 * u + 24, sexo ? `${M[i]} y ${S[i] - M[i]}` : `${S[i]}`, { t: 14, w: 600 }); };
    const X = (q: number) => 12 + (Math.log10(q / 0.002) / Math.log10(500)) * (W - 24), marca = (q: number, y: number, t: string) => circ(X(q), yb + 60, 8, t[0] === "c" ? C.poblacion : C.estimacion, filete) + txt(X(q), y, `${t}: ${fijo(q, 3)}`, { a: X(q) < 80 ? "start" : X(q) > W - 90 ? "end" : "middle", w: 600 });
    s.pon(W, H, txt(4, 16, sexo ? "En cada aula: mujeres arriba, varones abajo" : "Arriba, mañana; abajo, noche", { w: 600 }) + S.map((_, i) => aula(i)).join("") + lin([0, yb + 60], [W, yb + 60]) + lin([X(0.05), yb + 44], [X(0.05), yb + 76], C.tinta, 3, punteado) + txt(X(0.05), yb + 36 - 24, "0.05", { a: "middle" }) + marca(0.0047, yb + 38, "común") + marca(p, yb + 96, "corregida") + txt(0, H - 6, "valor p, en escala que se estira cerca de cero", { t: 14 })
      + (W < 560 ? apunta([W / 2, yb + 146], [X(p), yb + 104], [p < 0.05 ? "la diferencia se sostiene" : "ya no es significativa"], { debajo: true }) : apunta([W - 4, yb + 146], [X(p) + 10, yb + 104], [p < 0.05 ? "sigue a la izquierda del corte: se sostiene" : "pasó el corte: puede deberse a las aulas"], { a: "end", debajo: true, curva: 0.1 })));
    nota.textContent = `La tabla es la misma: 60 de 100 contra 40 de 100, y la chi cuadrado común da 8.00. ${sexo ? "Dentro de cada aula se comparan mujeres con varones, y lo propio del aula se cancela." : "Son cinco aulas contra cinco, y entre aulas de un mismo turno hay de 8 a 16 síes."} Divisor: ${fijo(d, 2)}. Corregida: ${fijo(F, 2)}, con valor p de ${fijo(p, 3)}. ${p < 0.05 ? "La diferencia se sostiene." : "La diferencia puede deberse a las aulas y no al turno."}`;
  };
  c.dibuja(pinta);
};

/** Cien encuestas sin diferencia real. */
export const falsasAlarmas: Figura = (c) => {
  let rho = 0.1, por = "turno", sem = 1;
  elige(c.raiz, [["turno", "Comparar por turno"], ["sexo", "Comparar por sexo"]], por, (v) => { por = v; pinta(); });
  const s = svg(c.raiz, "Cien encuestas; en negro, las que detectan una diferencia que no existe"), nota = dice(c.raiz);
  mando(c.raiz, { rotulo: NOMBRE.icc("compañeros"), min: 0, max: 0.3, paso: 0.01, valor: rho, formato: (v) => fijo(v, 2), alMover: (v) => { rho = v; pinta(); } });
  boton(fila(c.raiz), "Otras cien encuestas", () => { sem++; pinta(); }, true);
  const corteF = (gl: number) => tCuantil(0.975, gl) ** 2, F18 = corteF(18), F19 = corteF(19);
  const una = (r: Azar) => {
    // Cada alumno copia a su aula con probabilidad √ρ; así dos compañeros tienen correlación ρ.
    const q = Math.sqrt(rho), A = [...Array(20)].map(() => { const a = r() < 0.5 ? 1 : 0, z = [0, 0]; for (let k = 0; k < 24; k++) z[k % 2] += r() < q ? a : r() < 0.5 ? 1 : 0; return z; }), sexo = por === "sexo";
    const [n1, n2] = sexo ? [suma(A.map((a) => a[0])), suma(A.map((a) => a[1]))] : [suma(A.slice(0, 10).flat()), suma(A.slice(10).flat())], p1 = n1 / 240, p2 = n2 / 240, p = (p1 + p2) / 2, d = p1 - p2, X2 = (d * d) / (p * (1 - p) * (2 / 240)), sue = (p1 * (1 - p1) + p2 * (1 - p2)) / 240;
    const v = sexo ? S2(A.map((a) => (a[0] - a[1]) / 12)) / 20 : (S2(A.slice(0, 10).map((a) => suma(a) / 24)) + S2(A.slice(10).map((a) => suma(a) / 24))) / 10;
    return [X2 > 3.841, (X2 * sue) / v > (sexo ? F19 : F18)];
  };
  const pinta = () => {
    const r = azar(sem * 101), v = [...Array(100)].map(() => una(r)), q = azar(77), mil = [...Array(1500)].map(() => una(q)), pc = (k: number) => mil.filter((x) => x[k]).length / 15, W = s.ancho(), an = W > 520, w = an ? (W - 40) / 2 : W, u = Math.min(22, w / 20), G = 46, bloque = (k: number, x: number, y: number, t: string) => txt(x, y + 16, t, { w: 600 }) + v.map((z, i) => rec(x + (i % 20) * u, y + 28 + Math.floor(i / 20) * u, u - 3, u - 3, z[k] ? C.muestra : C.poblacion, borde)).join("");
    const f0 = v.findIndex((z) => z[0]);
    s.pon(W, (an ? 5 * u + 36 : 10 * u + 86) + G, bloque(0, 0, 0, `Prueba común: ${v.filter((z) => z[0]).length} de 100`) + bloque(1, an ? w + 40 : 0, an ? 0 : 5 * u + 48, `Corregida: ${v.filter((z) => z[1]).length} de 100`)
      + (f0 < 0 ? "" : apunta([W / 2, (an ? 5 * u + 36 : 10 * u + 86) + G - 10], [((an ? 80 + (f0 % 20) : f0) % 20) * u + u / 2, an ? 5 * u + 32 : 10 * u + 80], ["cada cuadro negro: una encuesta que se equivocó"].map((l) => (an ? l : "en negro, las que se equivocan")), { debajo: true })));
    nota.textContent = `Son 20 aulas de 24, y los grupos son iguales de verdad. Toda alarma es falsa. En 1500 encuestas, la prueba común se equivoca el ${fijo(pc(0), 0)} % de las veces y la corregida, el ${fijo(pc(1), 0)} %. Lo correcto es 5. ${por === "sexo" ? "Por sexo, lo propio del aula se cancela, y aquí la brecha es la misma en todas." : rho > 0.04 ? "Por turno, unas pocas aulas distintas parecen un efecto del turno." : "Sin parecido, las dos pruebas dicen lo mismo."}`;
  };
  c.dibuja(pinta);
};

/** Manzanas sin nadie del subgrupo. */
export const subgrupos: Figura = (c) => {
  let borra = false;
  const Z = [40, 0, 60, 0, 50, 20, 0, 70, 30, 0];
  elige(c.raiz, [["no", "Con las diez manzanas"], ["si", "Borrando las vacías"]], "no", (v) => { borra = v === "si"; pinta(); });
  const s = svg(c.raiz, "Aporte de cada manzana al total del subgrupo"), nota = dice(c.raiz);
  const pinta = () => {
    const z = borra ? Z.filter((v) => v) : Z, n = z.length, m = media(z), W = s.ancho(), H = 262, w = W / 10, Y = (v: number) => H - 34 - v * 2.4, e = Math.sqrt(n * S2(z));
    s.pon(W, H, Z.map((v, i) => rec(i * w + 3, Y(v), w - 6, H - 34 - Y(v), C.muestra)).join("") + lin([0, Y(m)], [W, Y(m)], C.estimacion, 4) + Z.map((v, i) => (v ? txt(i * w + w / 2, Y(v) + 20, v, { a: "middle", w: 600, color: "#fff" }) : borra ? lin([i * w + 8, H - 24], [(i + 1) * w - 8, H - 8], C.tinta, 3) + lin([i * w + 8, H - 8], [(i + 1) * w - 8, H - 24], C.tinta, 3) : txt(i * w + w / 2, H - 42, "0", { a: "middle", w: 600 }))).join("") + lin([0, H - 34], [W, H - 34]) + txt(0, 18, `línea azul: promedio por manzana, ${num(m)}`, { w: 600 })
      + apunta([W * 0.1, 52], [w * 1.5, borra ? H - 40 : H - 60], borra ? ["borrada"] : [W < 560 ? "aquí no vive nadie" : "aquí no vive nadie del subgrupo"], { a: "start", curva: 0.1 }));
    nota.textContent = `El total estimado es ${suma(z)} en los dos casos. El error estándar es ${fijo(e, 1)}. ${borra ? "Las que quedaron se parecen más entre sí, y la cuenta olvidó que podían salir manzanas sin nadie del subgrupo." : "Los ceros son parte de lo que cambia de una muestra a otra."}`;
  };
  c.dibuja(pinta);
};

/** Coeficiente de variación de un porcentaje y de su complemento. */
export const publicable: Figura = (c) => {
  let p = 8, n = 400;
  const s = svg(c.raiz, "Intervalo y coeficiente de variación de quienes sí y de quienes no"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Porcentaje que dice que sí", letra: "hat(θ)", min: 1, max: 50, paso: 1, valor: p, formato: (v) => `${v} %`, alMover: (v) => { p = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Entrevistas", letra: "hat(SE)", min: 50, max: 2000, paso: 50, valor: n, alMover: (v) => { n = v; pinta(); } });
  const juicio = (cv: number) => (cv < 5 ? "muy buena" : cv < 10 ? "buena" : cv < 15 ? "aceptable" : "referencial");
  const pinta = () => {
    const e = Math.sqrt((p * (100 - p)) / n), W = s.ancho(), X = (v: number) => 14 + (Math.max(0, Math.min(100, v)) / 100) * (W - 28), una = (v: number, y: number, t: string) => { const cv = (100 * e) / v; return txt(0, y, `${t}: ${v} %`, { w: 600 }) + rec(14, y + 14, W - 28, 16, C.poblacion) + rec(X(v - 1.96 * e), y + 14, X(v + 1.96 * e) - X(v - 1.96 * e), 16, C.estimacion) + lin([X(v), y + 8], [X(v), y + 36], C.tinta, 3) + txt(W, y, `CV ${num(cv, 1)} %, ${juicio(cv)}`, { a: "end", w: 600 }); };
    s.pon(W, 208, una(p, 20, "Sí") + una(100 - p, 136, "No") + apunta([Math.min(X(p) + (W < 560 ? 20 : 60), W * (W < 560 ? 0.42 : 0.38)), 96], [X(p) + 4, 52], W < 560 ? ["el error es casi el dato"].map((l) => (100 * e / p > 15 ? l : "poco error para el dato")) : [100 * e / p > 15 ? "el azul es ancho comparado con el dato" : "el azul es angosto comparado con el dato"], { a: "start", debajo: true, curva: 0.06 }) + [0, 25, 50, 75, 100].map((v) => txt(X(v), 200, v, { a: v === 0 ? "start" : v === 100 ? "end" : "middle" })).join(""));
    cuenta(c.raiz, `= ${dato(m2, fijo(e, 3))} / ${dato(m1, p)} = <b>${fijo((100 * e) / p, 1)} %</b>`);
    nota.textContent = `Los dos tienen el mismo error estándar, ${fijo(e, 1)} puntos. El coeficiente de variación lo divide entre el dato, y por eso castiga al más chico. Las palabras son las de la ENDES 2022. La cuenta supone muestra simple.`;
  };
  c.dibuja(pinta);
};

/** Ficha técnica inventada que se toca línea por línea. */
export const fichaTecnica: Figura = (c) => {
  const L = [
    ["Población", "Personas de 18 a más años, zona urbana", "No habla del campo. En el Perú, cerca de una de cada cinco personas vive ahí. El titular dirá \"los peruanos\"."],
    ["Marco", "Manzanas del último censo", "Es una lista completa de lugares. Le faltan los barrios nuevos, que crecieron después del censo."],
    ["Selección", "Manzanas al azar; en la vivienda, por cuotas de sexo y edad", "Hay sorteo de manzanas, pero no de personas. El encuestador entrevista a quien encuentra y completa la cuota. La probabilidad de cada persona no se conoce."],
    ["Muestra", "1200 entrevistas en 120 manzanas", "Son 10 por manzana. Con una correlación intraclase de 0.08, el efecto de diseño es 1.72 y equivalen a 698."],
    ["Margen", "±2.8 puntos, 95 % de confianza", "98 entre la raíz de 1200 da 2.83: es el de una muestra simple. Con el efecto de diseño de 1.72 sería ±3.7, y eso sin contar las cuotas."],
    ["Respuesta", "No se informa", "Es lo que más falta. Si tocaron 4000 puertas para lograr 1200 entrevistas, quienes abrieron pueden ser distintos."],
    ["Ponderación", "Por región, sexo y edad", "Hace coincidir esos tres totales. No corrige lo que no está en la lista, como la educación o las ganas de contestar."],
  ];
  const guia = svg(c.raiz, "Toca cada renglón de la ficha"), caja = fila(c.raiz), nota = dice(c.raiz, "6.5em");
  c.dibuja(() => { const W = guia.ancho(); guia.pon(W, 62, apunta([4, 18], [Math.min(W * 0.35, 190), 60], [W < 560 ? "toca un renglón" : "toca un renglón para ver su detalle"], { a: "start", curva: 0.1 })); });
  L.forEach(([t, d, x], i) => { const b = boton(caja, `${t}: ${d}`, () => { caja.querySelectorAll("button").forEach((q) => q.setAttribute("aria-pressed", String(q === b))); nota.textContent = x; }); b.style.width = "100%"; b.style.textAlign = "left"; b.style.justifyContent = "flex-start"; b.setAttribute("aria-pressed", String(i === 4)); });
  nota.textContent = L[4][2];
};

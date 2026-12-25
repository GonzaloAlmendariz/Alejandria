import { fijo, num } from "../comun/numeros";
import { C, casos, circ, cuenta, dato, dice, el, filete, lin, mando, rec, svg, txt, type Figura } from "./kit";
import { conNotas } from "./notas";

const TINTA = `stroke="${C.tinta}" stroke-width="1.5"`;
const pct = (v: number, d = 0) => `${fijo(100 * v, d)} %`;
type Lienzo = ReturnType<typeof svg>;
const pon = (s: Lienzo, W: number, H: number, d: string, o: Parameters<typeof conNotas>[3] = {}) => { const N = conNotas(W, H, d, o); s.pon(N.W, N.H, N.s); };
const rotulo = (W: number, y: number, t: string, z: string) => txt(0, y - 8, t, { w: 600 }) + txt(W, y - 8, z, { a: "end", w: 600 });
/** Barra de 0 a `max` con su rótulo y su cifra arriba. */
const barra = (W: number, y: number, v: number, max: number, t: string, z: string, color: string) => rotulo(W, y, t, z) + rec(0, y, W, 22, C.poblacion, filete) + rec(0, y, W * Math.min(1, Math.max(0, v / max)), 22, color);
const leyenda = (X: number, y: number, z: string, t: string) => rec(X, y - 11, 14, 14, z, TINTA) + txt(X + 20, y, t, { t: 14 });

/** Dos grupos mientras el servicio se extiende y las tres medidas de su brecha. */
export const brechaGrupos: Figura = (c) => {
  let b = 25, t = 9;
  const s = svg(c.raiz, "Porcentaje de dos grupos mientras avanza un servicio, y tres medidas de la brecha"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Lo tienen en el campo", min: 2, max: 95, paso: 1, valor: b, formato: (v) => `${v} %`, alMover: (v) => { b = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Ventaja de la ciudad (razón de momios)", min: 1, max: 20, paso: 1, valor: t, alMover: (v) => { t = v; pinta(); } });
  casos([m1, m2], [["Al principio", [10, 9]], ["A la mitad", [25, 9]], ["Al final", [50, 9]]]);
  const ciudad = (q: number) => (t * q) / (1 - q + t * q);
  const pinta = () => {
    const q = b / 100, p = ciudad(q), W = s.ancho(), H = 190, y0 = 26, x0 = 2, X = (v: number) => x0 + v * (W - 4), Y = (v: number) => y0 + H * (1 - v), si = p / q, no = (1 - q) / (1 - p);
    // El eje es el avance: los momios del campo, en escala de logaritmo, de 2 % a 95 %.
    const L = (v: number) => Math.log(v / (1 - v)), av = (v: number) => (L(v) - L(0.02)) / (L(0.95) - L(0.02)), de = (a: number) => { const z = Math.exp(L(0.02) + a * (L(0.95) - L(0.02))); return z / (1 + z); };
    const curva = (f: (v: number) => number) => Array.from({ length: 60 }, (_, i) => `${i ? "L" : "M"}${X(i / 59).toFixed(1)} ${Y(f(de(i / 59))).toFixed(1)}`).join("");
    const x = X(av(q)), y = y0 + H + 20, tope = Math.max(20, si, no);
    pon(s, W, y + 176, rec(0, y0, W, H, C.poblacion, filete) + `<path d="${curva(ciudad)}" fill="none" stroke="${C.tinta}" stroke-width="4"/><path d="${curva((v) => v)}" fill="none" stroke="${C.estimacion}" stroke-width="4"/>` + lin([x, Y(p)], [x, Y(q)], C.real, 5) + circ(x, Y(p), 6, C.tinta) + circ(x, Y(q), 6, C.estimacion)
      + txt(0, 16, `Ciudad ${pct(p)}`, { w: 600 }) + txt(W, 16, `Campo ${pct(q)}`, { a: "end", w: 600, color: C.estimacion }) + txt(W, y - 2, "más avance del servicio", { a: "end", t: 13 })
      + barra(W, y + 34, p - q, 1, "En puntos", fijo(100 * (p - q), 0), C.real) + barra(W, y + 90, si - 1, tope - 1, "Veces los que tienen", fijo(si, 1), C.claro) + barra(W, y + 146, no - 1, tope - 1, "Veces los que no tienen", fijo(no, 1), C.muestra));
    const P = Number(fijo(p, 3)), Q = Number(fijo(q, 2));
    cuenta(c.raiz, `θ = (${fijo(P, 3)} / (1 − ${fijo(P, 3)})) / (${fijo(Q, 2)} / (1 − ${fijo(Q, 2)})) = <b>${fijo(P / (1 - P) / (Q / (1 - Q)), 1)}</b>`);
    nota.textContent = t === 1 ? "Sin ventaja no hay brecha, en ningún momento." : `La ventaja es la misma en todo el dibujo. Aquí la brecha es de ${fijo(100 * (p - q), 0)} puntos, ${fijo(si, 1)} veces los que tienen y ${fijo(no, 1)} veces los que no.`;
  };
  c.dibuja(pinta);
};

/** Mil trabajadores: negocio informal, empleo informal en empresas y empleo formal. */
export const empleoInformal: Figura = (c) => {
  let d = 480, f = 160;
  const s = svg(c.raiz, "Trabajadores según su negocio y según su empleo"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "En negocios informales", min: 100, max: 700, paso: 20, valor: d, alMover: (v) => { d = v; pinta(); } });
  const m2 = mando(g, { rotulo: "En empresas, sin beneficios", min: 0, max: 300, paso: 10, valor: f, alMover: (v) => { f = v; pinta(); } });
  casos([m1, m2], [["El ejemplo", [480, 160]], ["Nadie sin beneficios en empresas", [480, 0]], ["Menos negocios informales", [240, 160]]]);
  const pinta = () => {
    const W = s.ancho(), q = Math.min(14, W / 20), y = 10, n = 1000;
    const pts = Array.from({ length: n / 5 }, (_, i) => { const v = i * 5, z = v < d ? C.muestra : v < d + f ? C.estimacion : C.poblacion; return rec((i % 20) * (W / 20) + 1, y + Math.floor(i / 20) * (q + 4), W / 20 - 3, q + 1, z, filete); }).join(""), y1 = y + 10 * (q + 4) + 18;
    pon(s, W, y1 + 130, pts + leyenda(0, y1, C.muestra, `negocio informal, ${d}`) + leyenda(0, y1 + 24, C.estimacion, `empresa, sin beneficios, ${f}`) + leyenda(0, y1 + 48, C.poblacion, `empleo formal, ${n - d - f}`) + txt(0, y1 + 70, "Cada cuadro son 5 personas.", { t: 13 }) + barra(W, y1 + 106, (d + f) / n, 1, "Empleo informal", pct((d + f) / n), C.estimacion));
    cuenta(c.raiz, `= (${dato(m1, d)} + ${dato(m2, f)}) / 1000 = <b>${fijo((d + f) / n, 2)}</b>`);
    nota.textContent = f === 0 ? "Aquí todos los que trabajan en empresas tienen beneficios." : `De los ${n - d} que trabajan en empresas, el ${pct(f / (n - d))} no tiene beneficios. Registrar negocios no cambia su empleo.`;
  };
  c.dibuja(pinta);
};

/** Entre todos y entre los que trataron con un funcionario. */
export const soborno: Figura = (c) => {
  let tr = 0.4, p = 0.18;
  const s = svg(c.raiz, "Mil personas: trataron con un funcionario y les pidieron un pago"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Trataron con un funcionario", min: 0.1, max: 1, paso: 0.05, valor: tr, formato: (v) => pct(v), alMover: (v) => { tr = v; pinta(); } });
  const m2 = mando(g, { rotulo: "De ellos, pagaron o se lo pidieron", min: 0, max: 0.5, paso: 0.01, valor: p, formato: (v) => pct(v), alMover: (v) => { p = v; pinta(); } });
  casos([m1, m2], [["Ciudad A", [0.8, 0.1]], ["Ciudad B", [0.4, 0.18]], ["Casi sin trámites", [0.1, 0.18]]]);
  const pinta = () => {
    const C1 = Math.round(1000 * tr), B = Math.round(C1 * p), W = s.ancho(), X = (v: number) => (v / 1000) * W;
    pon(s, W, 262, rotulo(W, 24, "Entrevistados", "1000") + rec(0, 24, W, 40, C.poblacion, filete) + rec(0, 24, X(C1), 40, C.claro) + rec(0, 24, X(B), 40, C.muestra) + leyenda(0, 90, C.muestra, `pagaron o se lo pidieron, ${B}`) + leyenda(0, 114, C.claro, `trataron y no les pasó, ${C1 - B}`) + barra(W, 162, B / 1000, 0.5, "Entre todos", pct(B / 1000, 1), C.claro) + barra(W, 222, B / C1, 0.5, "Entre los que trataron", pct(B / C1, 1), C.estimacion));
    cuenta(c.raiz, `= ${B} / ${C1} = <b>${fijo(B / C1, 2)}</b>`);
    nota.textContent = tr === 1 ? "Todos trataron con alguno: las dos cifras son iguales." : `A ${1000 - C1} personas nadie pudo pedirles nada. Contarlas baja la cifra de ${pct(B / C1)} a ${pct(B / 1000, 1)}.`;
  };
  c.dibuja(pinta);
};

/** Hogares que necesitan otra vivienda y los que solo mejorarla. */
export const deficitVivienda: Figura = (c) => {
  let otra = 50, r = 1.33, amb = 10;
  const s = svg(c.raiz, "Mil hogares según lo que necesita su vivienda"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Necesitan otra vivienda", min: 0, max: 150, paso: 10, valor: otra, alMover: (v) => { otra = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Problemas por hogar con problemas", min: 1, max: 3, paso: 0.01, valor: r, formato: (v) => fijo(v, 2), alMover: (v) => { r = v; pinta(); } });
  const m3 = mando(g, { rotulo: "Hogares en los dos grupos", min: 0, max: 60, paso: 5, valor: amb, alMover: (v) => { amb = v; pinta(); } });
  casos([m1, m2, m3], [["El distrito", [50, 1.33, 10]], ["Tres problemas cada uno", [50, 3, 10]], ["Ninguno repetido", [50, 1, 0]]]);
  const pinta = () => {
    const W = s.ancho(), prob = 200, mej = Math.round(prob / r), dos = Math.min(amb, otra, mej), solo = mej - dos, tot = otra + solo, max = 400;
    const X = (v: number) => (v / max) * W;
    pon(s, W, 214, rotulo(W, 24, "Sumando problemas", num(otra + prob)) + rec(0, 24, W, 28, C.poblacion, filete) + rec(0, 24, X(otra), 28, C.muestra) + rec(X(otra), 24, X(prob), 28, C.claro) + rotulo(W, 92, "Contando hogares", num(tot)) + rec(0, 92, W, 28, C.poblacion, filete) + rec(0, 92, X(otra), 28, C.muestra) + rec(X(otra), 92, X(solo), 28, C.estimacion) + leyenda(0, 148, C.muestra, `necesitan otra vivienda, ${otra}`) + leyenda(0, 172, C.estimacion, `solo mejorarla, ${solo}`) + leyenda(0, 196, C.claro, "200 problemas de paredes, espacio y servicios"));
    cuenta(c.raiz, `= (${dato(m1, otra)} + ${solo}) / 1000 = <b>${fijo(tot / 1000, 3)}</b>`);
    nota.textContent = `El déficit es de ${pct(tot / 1000, 1)}. Sumando problemas saldría ${pct((otra + prob) / 1000, 1)}.${dos ? ` ${dos} hogares están en los dos grupos y se cuentan en el primero.` : ""}`;
  };
  c.dibuja(pinta);
};

/** Un hogar: lo básico, lo que queda y la salud. */
export const gastoSalud: Figura = (c) => {
  let G = 1800, S = 100, per = 4;
  const s = svg(c.raiz, "Gasto de un hogar: lo básico, la salud y lo demás"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Gasto total", letra: "G", min: 1000, max: 6000, paso: 100, valor: G, formato: num, alMover: (v) => { G = v; pinta(); } });
  const m2 = mando(g, { rotulo: "En salud", letra: "S", min: 0, max: 900, paso: 10, valor: S, formato: num, alMover: (v) => { S = v; pinta(); } });
  const m3 = mando(g, { rotulo: "Personas en el hogar", min: 1, max: 8, paso: 1, valor: per, alMover: (v) => { per = v; pinta(); } });
  casos([m1, m2, m3], [["Hogar A", [3000, 330, 4]], ["Hogar B", [1800, 100, 4]], ["Bajo la línea", [1500, 20, 4]]]);
  const pinta = () => {
    const L = 400 * per, q = G - L, W = s.ancho(), max = Math.max(G, L), X = (v: number) => (v / max) * W, r = q > 0 ? S / q : S > 0 ? 9 : 0, vieja = S / G, sb = Math.min(S, Math.max(0, q));
    pon(s, W, 288, rotulo(W, 24, "Gasto del hogar", `${num(G)} soles`) + rec(0, 24, W, 40, C.poblacion, filete) + rec(0, 24, X(Math.min(L, G)), 40, C.claro) + rec(X(Math.min(L, G)), 24, X(sb), 40, C.real) + leyenda(0, 90, C.claro, `lo básico, 400 por persona, ${num(L)}`) + leyenda(0, 114, C.real, `en salud, ${num(S)}`)
      + barra(W, 162, vieja, 1, "Del gasto total, con límite de 10 %", pct(vieja), vieja > 0.1 ? C.real : C.muestra) + lin([W * 0.1, 156], [W * 0.1, 190], C.tinta, 3) + barra(W, 232, q > 0 ? r : S > 0 ? 1 : 0, 1, "De lo que queda, con límite de 40 %", q > 0 ? pct(Math.min(9.99, r)) : "no queda", r > 0.4 ? C.real : C.muestra) + lin([W * 0.4, 226], [W * 0.4, 260], C.tinta, 3));
    cuenta(c.raiz, q > 0 ? `= ${dato(m2, S)} / (${dato(m1, G)} − ${L}) = <b>${fijo(S / q, 2)}</b>` : `Queda = ${dato(m1, G)} − ${L} = <b>${G - L}</b>`);
    nota.textContent = q <= 0 ? (S > 0 ? "El hogar no cubre lo básico. Cualquier gasto en salud cuenta como demasiado." : "El hogar no cubre lo básico y no gastó en salud. Puede que no se haya atendido.") : `${r > 0.4 ? "Pasa" : "No pasa"} del límite de 40 %. Con la regla anterior, ${vieja > 0.1 ? "pasa" : "no pasa"}.`;
  };
  c.dibuja(pinta);
};

/** Los que se fueron: contados, no mencionados y con todo el hogar. */
export const emigracionHogar: Figura = (c) => {
  let h = 0.2, r = 0.25;
  const s = svg(c.raiz, "Dos mil emigrantes según si alguien los mencionó"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Se fue con todo el hogar", letra: "h", min: 0, max: 0.7, paso: 0.05, valor: h, formato: (v) => pct(v), alMover: (v) => { h = v; pinta(); } });
  const m2 = mando(g, { rotulo: "De los demás, no mencionados", letra: "r", min: 0, max: 0.7, paso: 0.05, valor: r, formato: (v) => pct(v), alMover: (v) => { r = v; pinta(); } });
  casos([m1, m2], [["El ejemplo", [0.2, 0.25]], ["Viajan solos", [0.05, 0.25]], ["Huyen familias enteras", [0.7, 0.25]]]);
  const pinta = () => {
    const T = 2000, H = Math.round(T * h), R = Math.round((T - H) * r), v = T - H - R, W = s.ancho(), n = 200, q = W / 20;
    const alto = Math.min(20, q), d = Array.from({ length: n }, (_, i) => { const e = i * 10, z = e < v ? C.muestra : e < v + R ? C.claro : C.poblacion; return rec((i % 20) * q + 1, 26 + Math.floor(i / 20) * (alto + 2), q - 3, alto, z, filete); }).join(""), y = 26 + 10 * (alto + 2) + 18;
    pon(s, W, y + 74, rotulo(W, 22, "Se fueron", num(T)) + d + leyenda(0, y, C.muestra, `contados por su familia, ${num(v)}`) + leyenda(0, y + 24, C.claro, `nadie los mencionó, ${num(R)}`) + leyenda(0, y + 48, C.poblacion, `no queda nadie en casa, ${num(H)}`) + txt(0, y + 70, "Cada cuadro son 10 personas.", { t: 13 }));
    cuenta(c.raiz, `= ${v} / ((1 − ${dato(m1, fijo(h, 2))}) × (1 − ${dato(m2, fijo(r, 2))})) = <b>${fijo(v / ((1 - h) * (1 - r)), 0)}</b>`);
    nota.textContent = v === T ? "Todos dejaron a alguien que los mencionó. No falta nadie." : `La encuesta ve a ${num(v)} de 2000, el ${pct(v / T)}.`;
  };
  c.dibuja(pinta);
};

/** Viajes contados, olvidados y repartidos entre todos. */
export const viajesDia: Figura = (c) => {
  let V = 1100, gps = 1.2, casa = 100;
  const s = svg(c.raiz, "Viajes por persona según a quién se cuenta y si se corrige"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Viajes contados", letra: "V", min: 400, max: 2000, paso: 50, valor: V, formato: num, alMover: (v) => { V = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Corrección con GPS", letra: "g", min: 1, max: 1.8, paso: 0.05, valor: gps, formato: (v) => fijo(v, 2), alMover: (v) => { gps = v; pinta(); } });
  const m3 = mando(g, { rotulo: "No salieron, de 500", min: 0, max: 250, paso: 10, valor: casa, alMover: (v) => { casa = v; pinta(); } });
  casos([m1, m2, m3], [["El ejemplo", [1100, 1.2, 100]], ["Nadie olvida", [1100, 1, 100]], ["La mitad en casa", [1100, 1.2, 250]]]);
  const pinta = () => {
    const n = 500, W = s.ancho(), a = V / (n - casa), b = V / n, t = (V * gps) / n, max = Math.max(5, a, t);
    pon(s, W, 262, rotulo(W, 24, "Las 500 personas", `${casa} no salieron`) + rec(0, 24, W, 34, C.poblacion, filete) + rec(0, 24, W * (1 - casa / n), 34, C.muestra) + barra(W, 106, b, max, "Contados, entre todos", fijo(b, 2), C.claro) + barra(W, 164, a, max, "Contados, entre los que salieron", fijo(a, 2), C.muestra) + barra(W, 222, t, max, "Corregidos, entre todos", fijo(t, 2), C.estimacion));
    cuenta(c.raiz, `= ${dato(m1, V)} × ${dato(m2, fijo(gps, 2))} / 500 = <b>${fijo(t, 2)}</b>`);
    nota.textContent = `${gps > 1 ? `Por cada 100 viajes contados, el GPS vio ${fijo(100 * gps, 0)}.` : "El GPS vio los mismos que contó la gente."} ${casa ? "Quien no salió hace cero viajes y baja el promedio de la ciudad." : "Todos salieron: da igual entre quiénes se divida."}`;
  };
  c.dibuja(pinta);
};

/** Consumo declarado y ventas, con la corrección pareja en dos grupos. */
export const consumoVentas: Figura = (c) => {
  const H = 12, M = 4;
  let ch = 0.42, cm = 0.35;
  const s = svg(c.raiz, "Consumo real, declarado y corregido en dos grupos"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Hombres: parte que declaran", min: 0.2, max: 1, paso: 0.01, valor: ch, formato: (v) => pct(v), alMover: (v) => { ch = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Mujeres: parte que declaran", min: 0.2, max: 1, paso: 0.01, valor: cm, formato: (v) => pct(v), alMover: (v) => { cm = v; pinta(); } });
  casos([m1, m2], [["El ejemplo", [0.42, 0.35]], ["Todos igual", [0.4, 0.4]], ["Ellas callan más", [0.6, 0.2]]]);
  const pinta = () => {
    const a = H * ch, b = M * cm, enc = (a + b) / 2, ven = (H + M) / 2, k = enc / ven, W = s.ancho(), max = Math.max(16, a / k), X = (v: number) => (v / max) * W;
    const grupo = (y: number, t: string, real: number, dice1: number) => rotulo(W, y, t, `corregido, ${fijo(dice1 / k, 1)}`) + rec(0, y, W, 30, C.poblacion, filete) + rec(0, y, X(dice1 / k), 30, C.claro) + rec(0, y, X(dice1), 30, C.muestra) + lin([X(real), y - 5], [X(real), y + 35], C.real, 5);
    pon(s, W, 254, grupo(24, "Hombres", H, a) + grupo(100, "Mujeres", M, b) + leyenda(0, 160, C.muestra, "lo que declaran") + leyenda(0, 184, C.claro, "corregido igual para todos") + lin([7, 194], [7, 212], C.real, 5) + txt(20, 208, "lo que toman de verdad: 12 y 4 litros", { t: 14 }) + txt(0, 240, `La encuesta ve el ${pct(k)} de las ventas.`, { w: 600 }));
    cuenta(c.raiz, `= ${fijo(enc, 2)} / ${ven} = <b>${fijo(Number(fijo(enc, 2)) / ven, 2)}</b>`);
    nota.textContent = Math.abs(ch - cm) < 0.005 ? "Los dos declaran la misma parte. Corregir igual a todos da lo real." : `Corregido, ellos tomarían ${fijo(a / b, 1)} veces lo que ellas. En realidad son 3 veces.`;
  };
  c.dibuja(pinta);
};

/** Avisos según a cuál de los dos currículos llamaron. */
export const postulacionesFicticias: Figura = (c) => {
  let b = 42, d = 18, n = 400;
  const s = svg(c.raiz, "Avisos que llamaron a uno, a otro, a los dos o a ninguno"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Llamaron solo a A", letra: "b", min: 0, max: 80, paso: 1, valor: b, alMover: (v) => { b = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Llamaron solo a B", letra: "c", min: 0, max: 80, paso: 1, valor: d, alMover: (v) => { d = v; pinta(); } });
  const m3 = mando(g, { rotulo: "Avisos", letra: "n", min: 200, max: 1200, paso: 100, valor: n, alMover: (v) => { n = v; pinta(); } });
  casos([m1, m2, m3], [["El ejemplo", [42, 18, 400]], ["Trato igual", [30, 30, 400]], ["Pocos distinguen", [7, 3, 400]]]);
  const pinta = () => {
    const dif = (b - d) / n, ee = Math.sqrt(Math.max(0, b + d - (b - d) ** 2 / n)) / n, lo = dif - 1.96 * ee, hi = dif + 1.96 * ee, W = s.ancho(), cx = W / 2, u = (W / 2 - 8) / 80;
    const esc = Math.max(0.12, Math.abs(lo), Math.abs(hi)), X = (v: number) => cx + (v / esc) * (W / 2 - 8);
    pon(s, W, 216, txt(0, 16, `Solo a B, ${d}`, { w: 600 }) + txt(W, 16, `Solo a A, ${b}`, { a: "end", w: 600 }) + rec(0, 24, W, 40, C.poblacion, filete) + rec(cx - d * u, 24, d * u, 40, C.claro) + rec(cx, 24, b * u, 40, C.muestra) + lin([cx, 20], [cx, 68], C.tinta, 2)
      + txt(0, 92, `Los otros ${num(n - b - d)} avisos trataron igual a los dos.`, { t: 14 }) + txt(0, 128, "Diferencia, en puntos", { w: 600 }) + txt(W, 128, `${fijo(100 * lo, 1)} a ${fijo(100 * hi, 1)}`, { a: "end", w: 600 }) + lin([8, 162], [W - 8, 162], C.tinta, 1.5) + lin([cx, 146], [cx, 178], C.tinta, 2) + lin([X(lo), 162], [X(hi), 162], C.estimacion, 5) + circ(X(dif), 162, 8, C.estimacion) + txt(cx, 198, "0", { a: "middle", t: 14 }));
    cuenta(c.raiz, `= (${dato(m1, b)} − ${dato(m2, d)}) / ${dato(m3, n)} = <b>${fijo(dif, 3)}</b>`);
    nota.textContent = b === d ? "Hay tantos a favor de uno como del otro. No se ve trato distinto." : lo > 0 || hi < 0 ? `El intervalo no toca el cero: llaman más a ${b > d ? "A" : "B"}.` : "El intervalo incluye el cero: podría ser azar.";
  };
  c.dibuja(pinta);
};

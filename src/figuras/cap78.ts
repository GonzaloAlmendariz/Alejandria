import { fijo, num } from "../comun/numeros";
import { C, casos, circ, cuenta, dato, dice, el, filete, mando, rec, svg, txt, type Figura } from "./kit";

const pc = (v: number) => `${Math.round(v * 100)} %`;
const dos = (v: number) => Math.round(v * 100) / 100;
const uno = (v: number) => Math.round(v * 10) / 10;
const miles = (v: number) => { const t = String(Math.round(v)); return t.length > 4 ? t.replace(/\B(?=(\d{3})+$)/g, " ") : t; };
/** Barras una debajo de otra, con su rótulo encima. Lo que pasa del tope llena la barra. */
const barras = (W: number, D: [string, number, string][], tope: number) => D.map(([n, v, col], i) => txt(4, i * 56 + 17, n, { w: 600 }) + rec(4, i * 56 + 25, (Math.max(0, Math.min(v, tope)) / tope) * (W - 8), 24, col, filete)).join("");
/** Cien cosas en cinco filas, con un color para cada una. */
const cien = (W: number, color: (i: number) => string) => { const z = (W - 8) / 20; return [...Array(100)].map((_, i) => circ(4 + ((i % 20) + 0.5) * z, (Math.floor(i / 20) + 0.5) * z + 3, z * 0.38, color(i), filete)).join(""); };
const alto = (W: number) => (W - 8) / 4 + 6;

/** Lo que mejora y lo que cuesta, frente a la jornada completa. */
export const peruJornada: Figura = (c) => {
  let d = 0.08, k = 60;
  const s = svg(c.raiz, "Mejora por cada 100 dólares: jornada completa y otro programa"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const md = mando(G, { rotulo: "Mejora del otro programa", letra: "d", min: 0.01, max: 0.3, paso: 0.01, valor: d, formato: (v) => fijo(v), alMover: (v) => { d = dos(v); pinta(); } });
  const mk = mando(G, { rotulo: "Costo por estudiante, en dólares", letra: "c", min: 20, max: 600, paso: 10, valor: k, alMover: (v) => { k = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), v = (100 * d) / k, b = (100 * 0.185) / 571, r = v / b;
    s.pon(W, 112, barras(W, [[`Jornada completa: ${fijo(b, 3)} por 100 dólares`, b, C.muestra], [`Otro programa: ${fijo(v, 3)} por 100 dólares`, v, C.estimacion]], 0.2));
    cuenta(c.raiz, `= 100 × ${dato(md, fijo(d))} / ${dato(mk, k)} = <b>${fijo(v, 3)}</b>`);
    nota.textContent = `La jornada completa subió 0.185 y costó 571 dólares. ${r > 1.05 ? `El otro rinde ${num(uno(r), 1)} veces lo mismo por cada 100 dólares${d < 0.185 ? ", aunque sube menos." : " y además sube más."}` : r < 0.95 ? "El otro rinde menos por cada 100 dólares." : "Los dos rinden parecido por cada 100 dólares."}`;
  };
  casos([md, mk], [["Barato y chico", [0.08, 60]], ["Igual de caro", [0.19, 570]], ["Caro y chico", [0.05, 400]]]);
  c.dibuja(pinta);
};

/** De cien equipos entregados, los que funcionan y los que se usan. */
export const peruLaptops: Figura = (c) => {
  let f = 0.8, u = 0.25;
  const s = svg(c.raiz, "Cien equipos entregados: en uso, funcionan sin usarse o no funcionan"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const mf = mando(G, { rotulo: "Funcionan", letra: "f", min: 0, max: 1, paso: 0.05, valor: f, formato: pc, alMover: (v) => { f = dos(v); pinta(); } });
  const mu = mando(G, { rotulo: "Se usan en clase, de las que funcionan", letra: "u", min: 0, max: 1, paso: 0.05, valor: u, formato: pc, alMover: (v) => { u = dos(v); pinta(); } });
  const pinta = () => {
    const W = s.ancho(), n = Math.round(100 * f), x = 100 * f * u, q = Math.round(x);
    s.pon(W, alto(W), cien(W, (i) => (i < q ? C.estimacion : i < n ? C.muestra : C.poblacion)));
    cuenta(c.raiz, `= 100 × ${dato(mf, fijo(f))} × ${dato(mu, fijo(u))} = <b>${num(uno(x), 1)}</b>`);
    nota.textContent = `De 100 entregadas, ${q === 1 ? "se usa 1" : `se usan ${q}`}, en azul. En negro, ${n - q} que funcionan y no se usan. En blanco, ${100 - n} que no funcionan. ${n - q > 100 - n ? "Se pierde más por falta de uso que por fallas." : 100 - n > n - q ? "Se pierde más por fallas que por falta de uso." : ""}`;
  };
  casos([mf, mu], [["El ejemplo", [0.8, 0.25]], ["Sin soporte técnico", [0.4, 0.8]], ["Docentes que la usan", [0.9, 0.8]]]);
  c.dibuja(pinta);
};

/** El gasto propio antes y con seguro. */
export const peruSeguro: Figura = (c) => {
  let v = 5, q = 0.7;
  const s = svg(c.raiz, "Gasto propio en salud al año, antes del seguro y con él"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const mv = mando(G, { rotulo: "Atenciones al año, con seguro", letra: "v", min: 1, max: 10, paso: 1, valor: v, alMover: (x) => { v = x; pinta(); } });
  const mq = mando(G, { rotulo: "Cubre el seguro", letra: "s", min: 0, max: 1, paso: 0.05, valor: q, formato: pc, alMover: (x) => { q = dos(x); pinta(); } });
  const pinta = () => {
    const W = s.ancho(), g = v * 120 * (1 - q), t = v * 120, k = (W - 8) / 1200;
    s.pon(W, 112, txt(4, 17, "Antes: 1 atención, paga 120 soles", { w: 600 }) + rec(4, 25, 120 * k, 24, C.muestra, filete) + txt(4, 73, `Con seguro: ${v === 1 ? "1 atención" : `${v} atenciones`}, paga ${Math.round(g)} soles`, { w: 600 }) + rec(4, 81, t * k, 24, C.poblacion, filete) + rec(4, 81, g * k, 24, C.estimacion, filete));
    cuenta(c.raiz, `= ${dato(mv, v)} × 120 × (1 − ${dato(mq, fijo(q))}) = <b>${Math.round(g)}</b>`);
    nota.textContent = `En azul, lo que paga la familia. En blanco, lo que paga el seguro: ${Math.round(t - g)} soles. ${Math.round(g) > 120 ? "Gasta más que antes, porque se atiende más." : Math.round(g) === 120 ? "Gasta lo mismo que antes." : "Gasta menos que antes."}`;
  };
  casos([mv, mq], [["El ejemplo", [5, 0.7]], ["Sin cambiar visitas", [1, 0.7]], ["Cubre casi todo", [5, 0.95]]]);
  c.dibuja(pinta);
};

/** Diez hogares, los conectados y el cambio promedio. */
export const peruElectricidad: Figura = (c) => {
  let D = 1.3, k = 0.4;
  const s = svg(c.raiz, "Diez hogares, los conectados, y el cambio del distrito y de los conectados"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const mD = mando(G, { rotulo: "Cambio en el distrito, en puntos", letra: "D", min: 0, max: 5, paso: 0.1, valor: D, formato: (v) => num(v, 1), alMover: (v) => { D = uno(v); pinta(); } });
  const mk = mando(G, { rotulo: "Hogares conectados", letra: "c", min: 0.1, max: 1, paso: 0.1, valor: k, formato: pc, alMover: (v) => { k = dos(v); pinta(); } });
  const pinta = () => {
    const W = s.ancho(), z = Math.min(46, (W - 8) / 10), n = Math.round(10 * k), v = D / k;
    s.pon(W, z + 122, [...Array(10)].map((_, i) => rec(4 + i * z + z * 0.12, 4, z * 0.76, z * 0.76, i < n ? C.estimacion : C.poblacion, filete)).join("") + `<g transform="translate(0 ${z + 8})">${barras(W, [[`Todo el distrito: ${num(D, 1)} puntos`, D, C.muestra], [`Conectados: ${num(v, 2)} puntos`, v, C.estimacion]], 10)}</g>`);
    cuenta(c.raiz, `= ${dato(mD, num(D, 1))} / ${dato(mk, fijo(k))} = <b>${num(v, 2)}</b>`);
    nota.textContent = `En azul, ${n === 10 ? "los diez hogares conectados" : n === 1 ? "el hogar conectado, uno de diez" : `los ${n} hogares conectados de cada diez`}. ${n === 10 ? "Con todos conectados, las dos cifras son la misma." : v > 10 ? `Cada conectado tendría que cambiar ${num(uno(v), 1)} puntos. Es más de lo que cabe en la barra y difícil de creer.` : "Los demás bajan el promedio del distrito, porque se supone que no cambian."}`;
  };
  casos([mD, mk], [["El ejemplo", [1.3, 0.4]], ["Pocos conectados", [1.3, 0.1]], ["Todos conectados", [1.3, 1]]]);
  c.dibuja(pinta);
};

/** El cambio del pueblo como área: quienes usan y quienes no. */
export const peruCelulares: Figura = (c) => {
  let a = 20, b = 5;
  const s = svg(c.raiz, "Cambio del consumo en hogares con celular y sin él"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const ma = mando(G, { rotulo: "Mejoran con celular, en %", letra: "a", min: 0, max: 30, paso: 1, valor: a, alMover: (v) => { a = v; pinta(); } });
  const mb = mando(G, { rotulo: "Mejoran sin celular, en %", letra: "b", min: 0, max: 30, paso: 1, valor: b, alMover: (v) => { b = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), x = 0.4 * a + 0.6 * b, w = W - 8, y = (v: number) => 4 + 130 * (1 - v / 30);
    s.pon(W, 166, rec(4, y(a), 0.4 * w, 134 - y(a), C.estimacion, filete) + rec(4 + 0.4 * w, y(b), 0.6 * w, 134 - y(b), C.poblacion, filete) + `<path d="M4 ${y(x)}H${W - 4}" stroke="${C.tinta}" stroke-width="2.5" stroke-dasharray="7 5"/>` + txt(4 + 0.2 * w, 156, "con celular", { a: "middle", t: 14 }) + txt(4 + 0.7 * w, 156, "sin celular", { a: "middle", t: 14 }));
    cuenta(c.raiz, `= 0.40 × ${dato(ma, a)} + 0.60 × ${dato(mb, b)} = <b>${num(uno(x), 1)}</b>`);
    nota.textContent = `La raya es el cambio de todo el pueblo: ${num(uno(x), 1)} %. ${b === 0 ? "Solo mejoran quienes tienen celular." : a === b ? "Los vecinos mejoran igual: comparar entre ellos daría cero." : `Restar un grupo del otro da ${num(a - b)}, y no es el efecto de la señal.`}`;
  };
  casos([ma, mb], [["El ejemplo", [20, 5]], ["Nadie más gana", [20, 0]], ["Ganan todos igual", [12, 12]]]);
  c.dibuja(pinta);
};

/** El ingreso de un hogar cercano cuando la mina compra más en la zona. */
export const peruMina: Figura = (c) => {
  let g = 20;
  const s = svg(c.raiz, "Ingreso mensual de un hogar cercano, antes y después"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const mg = mando(G, { rotulo: "Suben las compras locales, en %", letra: "g", min: 0, max: 50, paso: 5, valor: g, alMover: (v) => { g = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), x = 0.17 * g, m = 9 * x, u = (W - 8) / 1000;
    s.pon(W, 112, txt(4, 17, "Antes: 900 soles", { w: 600 }) + rec(4, 25, 900 * u, 24, C.muestra, filete) + txt(4, 73, `Después: ${Math.round(900 + m)} soles`, { w: 600 }) + rec(4, 81, 900 * u, 24, C.muestra, filete) + (m > 0 ? rec(4 + 900 * u, 81, m * u, 24, C.estimacion, filete) : ""));
    cuenta(c.raiz, `= 0.17 × ${dato(mg, g)} = <b>${num(x, 2)}</b>`);
    nota.textContent = g === 0 ? "Sin más compras en la zona, el ingreso no se mueve." : `En azul, ${Math.round(m)} soles más al mes, ya sin contar el alza de precios. Las compras suben ${g} % y el ingreso, ${num(x, 2)} %.${g > 40 ? " Para aumentos mayores ya no se multiplica." : ""}`;
  };
  casos([mg], [["El ejemplo", [20]], ["Compra todo en Lima", [0]], ["Mucho más", [50]]]);
  c.dibuja(pinta);
};

/** Los casos y la parte que se denuncia. */
export const peruCentrosMujer: Figura = (c) => {
  let V = 376, r = 0.15;
  const s = svg(c.raiz, "Casos de violencia y parte denunciada, antes y con el centro"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const mV = mando(G, { rotulo: "Casos al año, con el centro", letra: "V", min: 200, max: 500, paso: 4, valor: V, alMover: (v) => { V = v; pinta(); } });
  const mr = mando(G, { rotulo: "Se denuncia", letra: "r", min: 0.05, max: 0.5, paso: 0.01, valor: r, formato: pc, alMover: (v) => { r = dos(v); pinta(); } });
  const pinta = () => {
    const W = s.ancho(), u = (W - 8) / 500, x = V * r, q = Math.round(x);
    s.pon(W, 112, txt(4, 17, "Antes: 400 casos, 40 denuncias", { w: 600 }) + rec(4, 25, 400 * u, 24, C.poblacion, filete) + rec(4, 25, 40 * u, 24, C.estimacion, filete) + txt(4, 73, `Ahora: ${V} casos, ${q} denuncias`, { w: 600 }) + rec(4, 81, V * u, 24, C.poblacion, filete) + rec(4, 81, x * u, 24, C.estimacion, filete));
    cuenta(c.raiz, `= ${dato(mV, V)} × ${dato(mr, fijo(r))} = <b>${num(x, 2)}</b>`);
    nota.textContent = `En azul, lo que llega a la comisaría. ${V < 400 && q > 40 ? "Hay menos violencia y más denuncias." : V > 400 && q < 40 ? "Hay más violencia y menos denuncias. La comisaría daría una buena noticia falsa." : V > 400 && q > 40 ? "Suben las dos cosas. Mirando solo la comisaría no se distingue del caso anterior." : V < 400 && q < 40 ? "Bajan las dos cosas." : "Una de las dos cifras queda igual que antes."}`;
  };
  casos([mV, mr], [["El ejemplo", [376, 0.15]], ["Más violencia", [480, 0.12]], ["Nadie confía", [440, 0.06]]]);
  c.dibuja(pinta);
};

/** Cien estudiantes: abandonan, siguen por el programa, siguen igual. */
export const peruVideos: Figura = (c) => {
  let N = 5000, d = 0.02;
  const s = svg(c.raiz, "Cien estudiantes: los que dejan la escuela y los que siguen por el programa"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const mN = mando(G, { rotulo: "Estudiantes", letra: "N", min: 500, max: 9500, paso: 500, valor: N, alMover: (v) => { N = v; pinta(); } });
  const md = mando(G, { rotulo: "Baja el abandono, en parte de uno", letra: "d", min: 0, max: 0.06, paso: 0.005, valor: d, formato: (v) => fijo(v, 3), alMover: (v) => { d = Math.round(v * 1000) / 1000; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), z = (W - 8) / 20, h = 100 * d, x = N * d;
    // Doce de cada cien dejarían la escuela. El último círculo puede quedar cortado a la mitad.
    s.pon(W, alto(W), cien(W, (i) => (i < 12 - Math.ceil(h) ? C.muestra : i < 12 ? C.estimacion : C.poblacion)) + (h % 1 ? `<path d="M${4 + (12 - Math.ceil(h) + 0.5) * z} ${0.5 * z + 3 - z * 0.38}a${z * 0.38} ${z * 0.38} 0 0 0 0 ${z * 0.76}z" fill="${C.muestra}"/>` : ""));
    cuenta(c.raiz, `= ${dato(mN, N)} × ${dato(md, fijo(d, 3))} = <b>${miles(x)}</b>`);
    nota.textContent = `De cada 100, 12 dejarían la escuela. ${d === 0 ? "El programa no cambia nada." : `En azul, los que siguen por el programa: ${num(h, 1)} de cada 100. En ${miles(N)} estudiantes son ${miles(x)}.`}`;
  };
  casos([mN, md], [["El ejemplo", [5000, 0.02]], ["Llega a pocos", [500, 0.02]], ["Efecto de medio punto", [9500, 0.005]]]);
  c.dibuja(pinta);
};

/** Una escalera en que cada peldaño duplica al anterior. */
export const peruMigracion: Figura = (c) => {
  let k = 2, e = 2.2;
  const s = svg(c.raiz, "La parte de migrantes, duplicada una y otra vez"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const mk = mando(G, { rotulo: "Veces que se duplica", letra: "k", min: 0, max: 4, paso: 1, valor: k, alMover: (v) => { k = v; pinta(); } });
  const me = mando(G, { rotulo: "Efecto de cada duplicación, en %", letra: "e", min: -3, max: 3, paso: 0.2, valor: e, formato: (v) => num(v, 1), alMover: (v) => { e = uno(v); pinta(); } });
  const pinta = () => {
    const W = s.ancho(), w = (W - 8) / 5, x = k * e;
    s.pon(W, 176, [0, 1, 2, 3, 4].map((i) => { const h = 8 * 2 ** i; return rec(4 + i * w + w * 0.12, 146 - h, w * 0.76, h, i === 0 ? C.muestra : i <= k ? C.estimacion : C.poblacion, filete) + txt(4 + (i + 0.5) * w, 166, `${2 ** i} %`, { a: "middle", t: 14 }); }).join(""));
    cuenta(c.raiz, `= ${dato(mk, k)} × ${dato(me, num(e, 1))} = <b>${num(uno(x), 1)}</b>`);
    nota.textContent = k === 0 ? "La parte de migrantes sigue en 1 %. No hay cambio que contar." : `De 1 a ${2 ** k} % hay ${k === 1 ? "una duplicación" : `${k} duplicaciones`}. El cambio total es ${num(uno(x), 1)} %. Cada barra suma lo mismo, aunque la última sea mucho más alta.`;
  };
  casos([mk, me], [["Ingreso del hogar", [2, 2.2]], ["Empleo", [2, 0.6]], ["Sin llegada", [0, 2.2]]]);
  c.dibuja(pinta);
};

/** Una hectárea en cien cuadros y la parte que pasa a tener riego. */
export const peruRiego: Figura = (c) => {
  let h = 0.16, m = 2500;
  const s = svg(c.raiz, "Una hectárea en cien cuadros, con la parte que pasa a tener riego"), nota = dice(c.raiz), G = el("div", "mandos", "", c.raiz);
  const mh = mando(G, { rotulo: "Hectáreas que pasan a tener riego", letra: "h", min: 0, max: 1, paso: 0.01, valor: h, formato: (v) => fijo(v), alMover: (v) => { h = dos(v); pinta(); } });
  const mm = mando(G, { rotulo: "Gana de más cada hectárea, en soles", letra: "m", min: 0, max: 8000, paso: 500, valor: m, alMover: (v) => { m = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), z = (W - 8) / 20, n = Math.round(100 * h);
    s.pon(W, 5 * z + 6, [...Array(100)].map((_, i) => rec(4 + (i % 20) * z + z * 0.06, Math.floor(i / 20) * z + z * 0.06 + 2, z * 0.88, z * 0.88, i < n ? C.estimacion : C.poblacion, filete)).join(""));
    cuenta(c.raiz, `= ${dato(mh, fijo(h))} × ${dato(mm, m)} = <b>${Math.round(h * m)}</b>`);
    nota.textContent = h * m === 0 ? "Sin terreno nuevo con agua, o sin mejor venta, el ingreso no cambia." : `En azul, el terreno que pasa a tener riego en una hectárea. Son ${Math.round(h * m)} soles más al año para el productor.${n === 16 ? " Es el terreno que halló la evaluación de Mi Riego." : ""}`;
  };
  casos([mh, mm], [["El ejemplo", [0.16, 2500]], ["Más terreno", [0.5, 2500]], ["Cultivo que paga más", [0.16, 7000]]]);
  c.dibuja(pinta);
};

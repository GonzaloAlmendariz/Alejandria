import { azar, fijo, media, num, sortea } from "../comun/numeros";
import { ciudad3d, DISTRITOS, distrito, EE, GASTO, MANZANAS, MU, PARADAS, TODOS } from "../figuras/ciudad3d";
import { boton, C, circ, dice, el, elige, fila, filete, lin, mando, real, rec, svg, txt, type Figura } from "../figuras/kit";
import { banco, grupo, marcas, soles, type Juego } from "./banco";
import { audita, brecha, COSTO, cuesta, dosEtapas, errorDeDos, errorDosEtapas, estudio, mejor, mide, NOMBRES, ordenaBien, promedio, PUEBLOS, repite, reparte, REPARTOS, visita, VISITAS, type Barrio, type Medida, type Reparto, type Visita } from "./cuentas";

const desvio = (l: { x: number }[]) => Math.sqrt(media(l.map((y) => (y.x - MU) ** 2)));

export const montana: Juego = (m) => {
  let n = 100, veces = 1000;
  m.mandos.hidden = true;
  const t = () => 2 * 1.96 * EE(n);
  elige(grupo(m, "Hogares en cada muestra"), [[25, "25"], [100, "100"], [400, "400"]], n, (v) => { n = v; b.rehace(); });
  elige(grupo(m, "Cuántas veces se repite"), [[1000, "Mil"], [10000, "Diez mil"]], veces, (v) => { veces = v; b.rehace(); });
  const b = banco(m, {
    rotulo: "Recta con los gastos promedio de muchas muestras.", eje: () => [Math.floor(MU - 6), Math.ceil(MU + 6)], pie: "Gasto promedio de la muestra, en soles", veces: () => veces,
    una: (r) => ({ x: promedio(GASTO, sortea(TODOS, n, r)) }), diceUno: (y) => `Tu primera muestra de ${n} hogares promedia ${soles(y.x)}. Otra muestra dará otro número.`,
    botones: ["Sacar una muestra", "Repetir mil veces"], linea: () => [MU, "Promedio real"], apuesta: (v) => [MU - v / 2, MU + v / 2], antes: true,
    cuenta: (l) => { const o = l.map((y) => y.x).sort((a, c) => a - c), k = o.length; return { real: t(), decision: `n=${n}`, dice: `Con ${n} hogares, 95 de cada 100 promedios cayeron en un tramo de ${soles(o[Math.floor(k * 0.975)] - o[Math.floor(k * 0.025)])}. La fórmula daba ${fijo(t(), 1)}.` }; },
  });
  return b;
};

export const inventa: Juego = (m) => {
  const c: Medida = { de: "extremos", signo: "abs", junta: "media" };
  let visto = false, sim: number[] = [];
  const cambia = () => { pinta(); };
  elige(grupo(m, "Qué distancia mides"), [["extremos", "De la casa mayor a la menor"], ["promedio", "De cada casa al promedio"]], c.de, (v) => { c.de = v; junta.hidden = v === "extremos"; cambia(); });
  elige(grupo(m, "Qué haces con ella"), [["abs", "La dejo igual"], ["cuad", "La elevo al cuadrado"]], c.signo, (v) => { c.signo = v; cambia(); });
  const junta = grupo(m, "Cómo juntas las cuatro");
  elige(junta, [["media", "Las promedio"], ["mayor", "Me quedo con la mayor"]], c.junta, (v) => { c.junta = v; cambia(); });
  junta.hidden = true;
  const s = svg(m.raiz, "Los cuatro pueblos, con el gasto de cada casa y la medida que inventaste."), habla = dice(m.raiz, "64px"), f = fila(m.raiz);
  f.hidden = true;
  const pinta = () => {
    const w = s.ancho(), corta = w < 620, alto = corta ? 156 : 92, x0 = corta ? 8 : 104, wd = corta ? w - 16 : (w - 104) * 0.46, X = (v: number) => x0 + 14 + (v / 10) * (wd - 28), tope = Math.max(...PUEBLOS.map((p) => mide(p.c, c)));
    let d = "";
    PUEBLOS.forEach((p, i) => {
      const y = 34 + i * alto, r = (corta ? 16 : 0) + y + 18, x1 = corta ? x0 : x0 + wd + 36, wb = (w - x1) * (corta ? 0.5 : 0.42), yb = corta ? y + 74 : y + 6, v = mide(p.c, c);
      d += txt(corta ? x0 : 0, corta ? y + 4 : r + 6, p.n, { w: 600, t: 17 }) + lin([X(0), r], [X(10), r], C.tinta, 1.5) + lin([X(5), r - 12], [X(5), r + 12], C.tinta, 1.5, 'stroke-dasharray="3 3"');
      const veces: Record<number, number> = {};
      for (const g of p.c) { const k = (veces[g] = (veces[g] ?? 0) + 1); d += circ(X(g), r - (k - 1) * 17, 9, "#fff", filete) + (k === p.c.filter((z) => z === g).length ? txt(X(g), r + 28, g, { a: "middle" }) : ""); }
      d += rec(x1, yb, (wb * v) / tope, 22, C.tinta) + txt(x1 + (wb * v) / tope + 8, yb + 17, `Tu medida: ${num(v)}`);
      if (visto) d += rec(x1, yb + 28, (wb * errorDeDos(p.c)) / 1.8, 22, C.estimacion) + txt(x1 + (wb * errorDeDos(p.c)) / 1.8 + 8, yb + 45, `Error: ${fijo(sim[i], 2)}`);
    });
    s.pon(w, 34 + 4 * alto + (corta ? 0 : 6), d);
    if (visto) habla.innerHTML = ordenaBien(c) ? "Tu medida pone los cuatro pueblos en el mismo orden que el error. Encontraste la que sirve." : `Tu medida ordena así: ${[...PUEBLOS].sort((a, b2) => mide(a.c, c) - mide(b2.c, c)).map((p) => p.n).join(", ")}. El error los ordena Alisos, Sauces, Cedros, Olmos. ${new Set(PUEBLOS.map((p) => mide(p.c, c).toFixed(6))).size < 4 ? "Además deja pueblos empatados. " : ""}Prueba otra.`;
  };
  const b = boton(f, "Visitar dos casas, mil veces en cada pueblo", () => {
    sim = PUEBLOS.map((p, i) => Math.sqrt(media(repite(4000, m.semilla + i, (r) => (media(sortea(p.c, 2, r)) - 5) ** 2))));
    visto = true; b.hidden = true; pinta();
    m.revela({ real: 0, decision: `${c.de} ${c.signo} ${c.junta}` });
  }, true);
  m.dibuja(pinta);
  return { alApostar() { f.hidden = false; } };
};

export const filtro: Juego = (m) => {
  let N = 90, si = 0.9, falsa = 0.15, paso = 0;
  m.mandos.hidden = true;
  const s = svg(m.raiz, "Los 900 hogares de La Ciudad según lo que contestaron."), habla = dice(m.raiz, "96px"), f = fila(m.raiz);
  const cuenta = () => { const a = Math.round(N * si), b = Math.round((900 - N) * falsa); return { a, b, p: (100 * N * si) / (N * si + (900 - N) * falsa) }; };
  const pinta = () => {
    const w = s.ancho(), cols = w < 620 ? 30 : 60, u = w / cols, { a, b, p } = cuenta(), solo = paso === 3, lista = solo ? a + b : 900, filas = Math.ceil(900 / cols);
    let d = "";
    if (paso < 2) d = rec(w / 2 - 45, 30, 90, 110, "#fff", filete) + rec(w / 2 - 14, 86, 28, 54, C.tinta) + txt(w / 2, 170, "Este hogar contestó que sí", { a: "middle", w: 600 });
    else for (let k = 0; k < lista; k++) {
      const recibe = k < (solo ? a : N), dijo = solo || (recibe ? k < a : k - N < b), x = (k % cols) * u, y = 8 + Math.floor(k / cols) * u, z = dijo ? u * 0.8 : u * 0.34;
      d += rec(x + (u - z) / 2, y + (u - z) / 2, z, z, recibe ? C.tinta : "#fff", recibe ? "" : `stroke="${C.tinta}" stroke-width="1.2"`);
    }
    s.pon(w, paso < 2 ? 184 : 12 + filas * u, d);
    if (paso === 2) habla.innerHTML = `Los ${N} negros reciben el programa y los ${900 - N} blancos no. Los cuadrados grandes contestaron que sí: ${a} negros y ${b} blancos.`;
    if (paso === 3) habla.innerHTML = `Quedan ${a + b} hogares que dijeron que sí. Reciben el programa ${a}: ${fijo(p, 0)} de cada 100.`;
  };
  const b = boton(f, "Preguntar en las 900 casas", () => {
    if (paso < 2) { paso = 2; b.textContent = "Quedarse solo con los que dijeron que sí"; return pinta(); }
    if (paso === 2) { paso = 3; pinta(); b.textContent = "Ver otra vez a los 900"; b.classList.add("dos"); m.revela({ real: cuenta().p }); return; }
    paso = 2; b.textContent = "Quedarse solo con los que dijeron que sí"; pinta();
  }, true);
  f.hidden = true;
  mando(m.mandos, { rotulo: "Lo reciben", min: 9, max: 450, paso: 9, valor: N, formato: (v) => `${v / 9} de cada 100`, alMover: (v) => { N = v; pinta(); } });
  mando(m.mandos, { rotulo: "Detecta", min: 50, max: 100, paso: 1, valor: 90, formato: (v) => `${v} de cada 100`, alMover: (v) => { si = v / 100; pinta(); } });
  mando(m.mandos, { rotulo: "Falsa alarma", min: 1, max: 40, paso: 1, valor: 15, formato: (v) => `${v} de cada 100`, alMover: (v) => { falsa = v / 100; pinta(); } });
  m.dibuja(pinta);
  return { alApostar() { f.hidden = false; } };
};

export const aQuien: Juego = (m) => {
  let como: Reparto = "pobres";
  const pone = () => { const e = new Set(reparte(como, GASTO, azar(m.semilla))); ciudad.pon(e, GASTO); };
  elige(grupo(m, "Quién recibe el programa"), REPARTOS, como, (v) => { como = v; pone(); b.rehace(); });
  const ciudad = ciudad3d(m, "La Ciudad: en negro, los 450 hogares que reciben el programa.");
  pone();
  const fija = () => como === "pobres" || como === "distritos";
  const b = banco(m, {
    rotulo: "Diferencias entre quienes recibieron el programa y quienes no.", eje: () => [-16, 16], pie: "Los que recibieron menos los que no, en soles",
    una: (r) => ({ x: brecha(GASTO, reparte(como, GASTO, r)) + 3 }), diceUno: (y) => `Los que recibieron el programa gastan ${soles(Math.abs(y.x))} ${y.x < 0 ? "menos" : "más"} que los demás.`,
    botones: ["Repartir y comparar", "Repetir mil veces"], linea: () => [3, "Efecto real"], apuesta: (v) => [v, v], antes: true,
    cuenta: (l) => {
      const r = media(l.map((y) => y.x)), o = l.map((y) => y.x).sort((a, c) => a - c);
      return { real: r, decision: como, dice: fija() ? `Con este reparto siempre entran los mismos, así que siempre sale ${fijo(r, 1)}. El programa aportó 3.` : `En promedio sale ${fijo(r, 1)}, y el programa aportó 3. Una sola vez puede dar entre ${fijo(o[25], 1)} y ${fijo(o[974], 1)}.` };
    },
  });
  return b;
};

export const publica: Juego = (m) => {
  let n = 200;
  elige(grupo(m, "Personas en cada estudio, entre los dos grupos"), [[50, "50"], [100, "100"], [200, "200"], [500, "500"]], n, (v) => { n = v; b.rehace(); });
  const b = banco(m, {
    rotulo: "Efectos que encontraron muchos equipos. En azul, los que publican.", eje: () => [-15, 25], pie: "Efecto que encontró cada equipo, en puntos",
    una: (r) => { const e = estudio(5, n, r); return { x: e.d, si: e.sale }; }, diceUno: (y) => `Tu equipo encontró ${fijo(y.x, 1)} puntos. ${y.si ? "Es significativo: publican." : "No es significativo: no lo publican."}`,
    botones: ["Hacer un estudio", "Mil equipos"], linea: () => [5, "Efecto real"], apuesta: (v) => [v, v], antes: true,
    cuenta: (l) => { const s = l.filter((y) => y.si), r = media(s.map((y) => y.x)); return { real: r, decision: `n=${n}`, dice: `Publican ${fijo((100 * s.length) / l.length, 0)} de cada 100 equipos, los azules. En promedio dicen ${fijo(r, 1)} puntos. El efecto real es 5.` }; },
  });
  return b;
};

type Respuesta = "alto" | "bajo" | "duda" | "nada" | "malo";
const CASOS: { ve: string; falta: string; r: Respuesta; sx?: 1 | -1; porque: string; x: string }[] = [
  { ve: "Donde hay más años de estudio, el hogar gasta más.", falta: "El distrito. En los distritos caros hay más estudios y también más gasto.", r: "alto", sx: 1, x: "los años de estudio", porque: "El distrito caro va con más estudios y sube el gasto. Parte de lo que le atribuyes a estudiar es del distrito." },
  { ve: "Mientras más bomberos van a un incendio, más daño queda.", falta: "El tamaño del incendio.", r: "alto", sx: 1, x: "los bomberos", porque: "Un incendio grande llama a más bomberos y hace más daño. Los bomberos reducen el daño, y el número dice lo contrario." },
  { ve: "Los alumnos que van a reforzamiento sacan casi la misma nota que los demás.", falta: "La nota que tenían antes. Van los que iban mal.", r: "bajo", sx: -1, x: "el reforzamiento", porque: "La nota de antes es menor entre quienes van, y una nota alta de antes sube la de ahora. Los signos son distintos: el reforzamiento sirve más de lo que parece." },
  { ve: "Donde hay más policías hay más delitos.", falta: "La delincuencia que ya había.", r: "alto", sx: 1, x: "los policías", porque: "Donde había más delincuencia mandaron más policías, y sigue habiendo más delitos. Parece que la policía los trae." },
  { ve: "Cada hora de estudio va con medio punto más de nota.", falta: "La dificultad del curso. Los cursos difíciles hacen estudiar más.", r: "bajo", sx: 1, x: "las horas de estudio", porque: "El curso difícil sube las horas y baja la nota. Los signos son distintos, así que estudiar vale más de medio punto." },
  { ve: "Quien ve más noticias confía menos en el Congreso.", falta: "El interés en la política.", r: "duda", x: "ver noticias", porque: "Quien se interesa ve más noticias. Pero el interés puede ir con más confianza o con menos. Sin ese signo no hay respuesta." },
  { ve: "Los hogares que recibieron una beca por sorteo gastan más en útiles.", falta: "Los años de estudio de los padres.", r: "nada", x: "la beca", porque: "La beca se sorteó, así que los estudios de los padres no van con ella. Agregarlos puede dar más precisión, pero no corrige ningún desvío." },
  { ve: "Cada año de estudio va con un salario mayor.", falta: "El puesto de trabajo que tiene hoy, y quieres saber cuánto cambia el salario por estudiar.", r: "malo", x: "los años de estudio", porque: "El puesto es una de las vías por las que estudiar sube el salario. Si lo agregas, borras parte de lo que buscas." },
];
const DICEN: [Respuesta, string][] = [["alto", "Sale más alto de lo que es"], ["bajo", "Sale más bajo de lo que es"], ["duda", "No se puede saber"], ["nada", "No se desvía en promedio"], ["malo", "No hay que agregar lo que falta"]];
export const subeBaja: Juego = (m) => {
  const orden = sortea([...CASOS.keys()], 8, azar(m.semilla)), caja = el("div", "caso", "", m.raiz), habla = dice(m.raiz, "96px"), f = fila(m.raiz);
  let i = 0, bien = 0, conX = 0, conY = 0;
  m.mandos.hidden = true;
  const caso = () => {
    const c = CASOS[orden[i]];
    caja.innerHTML = habla.innerHTML = f.innerHTML = "";
    el("p", "rotulo", `Caso ${i + 1} de 8`, caja); el("p", "entrada", c.ve, caja); el("p", "leer", `<b>Falta:</b> ${c.falta}`, caja);
    const sigue = () => boton(f, i < 7 ? "Siguiente caso" : "Ver cómo te fue", () => { i++; if (i < 8) caso(); else fin(); }, true);
    const op = fila(caja), bs = DICEN.map(([k, t]) => boton(op, t, () => {
      bs.forEach((b) => { b.disabled = true; }); bs[DICEN.findIndex(([x]) => x === k)].setAttribute("aria-pressed", "true");
      if (k === c.r) { bien++; habla.innerHTML = `<b>Bien.</b> ${c.porque}`; return void sigue(); }
      const cierto = DICEN.find(([x]) => x === c.r)![1].toLowerCase();
      if (!c.sx) { habla.innerHTML = `<b>No es esa: ${cierto}.</b> ${c.porque}`; return void sigue(); }
      habla.innerHTML = `No es esa. Busquemos qué signo se te cruzó. Lo que falta, ¿sube o baja con ${c.x}?`;
      for (const [v, t2] of [[1, "Sube"], [-1, "Baja"]] as const) boton(f, t2, () => { const okX = v === c.sx; if (okX) conY++; else conX++; f.innerHTML = ""; habla.innerHTML = `${okX ? "Ese signo lo tienes bien. Se cruzó el otro, el de lo que falta con el resultado." : "Ahí estaba el cruce."} ${c.porque}`; sigue(); });
    }));
  };
  const fin = () => {
    caja.innerHTML = f.innerHTML = ""; el("p", "dato", `${bien} de 8`, caja);
    habla.innerHTML = conX + conY === 0 ? "No cruzaste ningún signo." : conX > conY ? "El signo que más se te cruza es el de lo que falta con x. Pregúntate primero quiénes tienen x alto." : conY > conX ? "El signo que más se te cruza es el de lo que falta con el resultado. Pregúntate qué le haría a y si x no cambiara." : "Se te cruzaron los dos signos por igual. Escríbelos por separado antes de multiplicar.";
    m.revela({ real: bien, decision: `x${conX} y${conY}` });
  };
  habla.textContent = "Los casos aparecen cuando apuestes.";
  return { alApostar: caso };
};

export const encargo: Juego = (m) => {
  let barrio: Barrio = "mezclados", M = 6, K = 22, dist = false;
  const Y = () => PARADAS[barrio];
  elige(grupo(m, "Los vecinos de esta ciudad"), NOMBRES, barrio, (v) => { barrio = v; pone(); });
  const mm = mando(m.mandos, { rotulo: "Manzanas", min: 2, max: 32, paso: 1, valor: M, alMover: (v) => { M = v; ajusta(); } });
  mando(m.mandos, { rotulo: "Hogares en cada una", min: 1, max: 25, paso: 1, valor: K, alMover: (v) => { K = v; pone(); } });
  elige(grupo(m, "Cómo se sortean las manzanas"), [["no", "En toda la ciudad"], ["si", "Por igual en cada distrito"]], "no", (v) => { dist = v === "si"; ajusta(); });
  const gasto = el("p", "rotulo", "", m.mandos), ciudad = ciudad3d(m, "La Ciudad: en negro, los hogares de una encuesta con tu diseño.");
  const ajusta = () => { if (dist) M = Math.max(4, Math.round(M / 4) * 4); mm.pon(M); pone(); };
  const cabe = () => cuesta(M, K) <= COSTO.total;
  const pone = () => {
    gasto.textContent = `${M} manzanas y ${M * K} encuestas: S/ ${cuesta(M, K)} de ${COSTO.total}.${cabe() ? "" : " No alcanza."}`;
    ciudad.pon(dosEtapas(M, K, dist, azar(m.semilla)), Y());
    m.listo(cabe());
    if (cabe()) b.rehace();
  };
  const b = banco(m, {
    rotulo: "Promedios de muchas encuestas con tu diseño.", eje: () => [Math.floor(MU - 9), Math.ceil(MU + 9)], pie: "Gasto promedio de la encuesta, en soles",
    una: (r) => ({ x: promedio(Y(), dosEtapas(M, K, dist, r)) }), diceUno: (y) => `Esta encuesta da ${soles(y.x)}. ¿Es buena? Con una sola no se sabe.`,
    botones: ["Hacer la encuesta", "Repetir mil veces"], linea: () => [MU, "Promedio real"], apuesta: (v) => [MU - v, MU + v],
    cuenta: (l) => {
      const e = errorDosEtapas(Y(), M, K, dist), j = mejor(Y(), dist);
      return { real: e, decision: `${barrio} ${M}x${K}${dist ? " por distrito" : ""}`, dice: `Tu diseño se aleja ${fijo(desvio(l), 2)} soles en lo típico; la fórmula da ${fijo(e, 2)}. ${e <= j.e * 1.03 ? "Es de lo mejor que se puede hacer con ese dinero." : `Con el mismo dinero, ${j.m} manzanas de ${j.k} ${j.k === 1 ? "hogar" : "hogares"} dan ${fijo(j.e, 2)}.`}` };
    },
  });
  pone();
  return b;
};

export const auditoria: Juego = (m) => {
  let barrio: Barrio = "mezclados", cual: "malo" | "bueno" = "malo", visto = false, l: ReturnType<typeof audita>[] = [], tanda = 0;
  elige(grupo(m, "Los vecinos de esta ciudad"), NOMBRES, barrio, (v) => { barrio = v; if (visto) cien(); });
  const g = grupo(m, "Cómo se calcula el margen");
  elige(g, [["malo", "Como cien hogares sueltos"], ["bueno", "Con las cuatro manzanas"]], "malo", (v) => { cual = v; pinta(); });
  g.hidden = true;
  const s = svg(m.raiz, "Cien encuestas con su margen. Las que no contienen el promedio real van en negro."), habla = dice(m.raiz, "96px"), f = fila(m.raiz);
  const dentro = (x: (typeof l)[number]) => Math.abs(x.m - MU) < x[cual];
  const pinta = () => {
    const w = s.ancho(), paso = l.length > 1 ? 4.2 : 26, base = 38 + Math.max(l.length * paso, 60), lo = Math.floor(MU - 14), hi = Math.ceil(MU + 14), X = (v: number) => 12 + ((Math.max(lo, Math.min(hi, v)) - lo) / (hi - lo)) * (w - 24);
    let d = lin([12, base], [w - 12, base]) + marcas(lo, hi, w < 560 ? 5 : 8).map((x) => lin([X(x), base], [X(x), base + 7]) + txt(X(x), base + 25, x, { a: "middle" })).join("") + txt(w / 2, base + 48, "Gasto promedio, en soles", { a: "middle" });
    l.forEach((x, i) => { const y = l.length > 1 ? 34 + i * paso : base - 24, c = visto && !dentro(x) ? C.tinta : C.estimacion; d += lin([X(x.m - x[cual]), y], [X(x.m + x[cual]), y], c, l.length > 1 ? 2.2 : 6) + circ(X(x.m), y, l.length > 1 ? 2 : 8, c); });
    if (visto) d += real([X(MU), 6], [X(MU), base]) + txt(X(MU) + 8, 18, "Promedio real", { color: C.real, halo: "var(--escena)", w: 600 });
    s.pon(w, base + 56, d);
    if (visto) habla.innerHTML = `De estas 100 encuestas, ${l.filter(dentro).length} tienen el promedio real dentro de su margen. Repitiendo muchas más, son ${fijo(tasa(), 0)} de cada 100. ${cual === "malo" ? "La ficha prometía 95." : "Este margen usa las cuatro manzanas y se acerca a lo prometido."}`;
  };
  const tasa = () => (100 * repite(3000, 7, (r) => audita(PARADAS[barrio], r)).filter((x) => Math.abs(x.m - MU) < x[cual]).length) / 3000;
  const cien = () => { l = repite(100, m.semilla + 100 * ++tanda, (r) => audita(PARADAS[barrio], r)); pinta(); };
  const b1 = boton(f, "Ver la encuesta del informe", () => { l = repite(1, m.semilla, (r) => audita(PARADAS[barrio], r)); habla.innerHTML = `El informe dice ${soles(l[0].m)}, con un margen de ${fijo(l[0].malo, 1)} a cada lado. No dice si acertó.`; b1.hidden = true; b2.hidden = false; pinta(); }, true);
  const b2 = boton(f, "Hacer cien encuestas iguales", () => { const primera = !visto; visto = true; cien(); g.hidden = false; b2.textContent = "Otras cien"; b2.classList.add("dos"); if (primera) m.revela({ real: tasa(), decision: barrio }); }, true);
  f.hidden = b2.hidden = true;
  m.dibuja(pinta);
  return { alApostar() { f.hidden = false; } };
};

export const segunda: Juego = (m) => {
  let como: Visita = "una";
  const Y = PARADAS.mezclados;
  elige(grupo(m, "Cómo juntas las encuestas"), VISITAS, como, (v) => { como = v; pone(); b.rehace(); });
  const ciudad = ciudad3d(m, "La Ciudad: en negro, los hogares que contestaron."), pone = () => ciudad.pon(visita(como, Y, azar(m.semilla)).quien, Y);
  pone();
  const b = banco(m, {
    rotulo: "Promedios de muchas encuestas hechas de esta manera.", eje: () => [Math.floor(MU - 8), Math.ceil(MU + 6)], pie: "Gasto promedio de quienes contestaron, en soles",
    una: (r) => { const v = visita(como, Y, r); return { x: v.m, toques: v.toques, casos: v.quien.length }; }, diceUno: (y) => `Esta encuesta da ${soles(y.x)}. Se ve completa, y no avisa quién faltó.`,
    botones: ["Salir a campo", "Repetir mil veces"], linea: () => [MU, "Promedio real"], apuesta: (v) => [MU + v, MU + v],
    cuenta: (l) => { const r = media(l.map((y) => y.x)) - MU; return { real: r, decision: como, dice: `En promedio queda ${soles(Math.abs(r))} por ${r < 0 ? "debajo" : "encima"}. Cuesta unas ${fijo(media(l.map((y) => y.toques)), 0)} visitas y junta ${fijo(media(l.map((y) => y.casos)), 0)} encuestas.` }; },
  });
  return b;
};

const METODOS = [
  { n: "Un experimento", a: "A unas personas se les informó cuánto había bajado la multa, y a otras no. Quién recibía el aviso salió por sorteo.", r: "Informar la rebaja bajó la participación 3.1 puntos.", e: 0.21 },
  { n: "Una doble resta", a: "Distritos donde la multa bajó mucho contra distritos donde bajó poco, antes y después de la reforma.", r: "S/ 10 más de multa van con unos 0.5 puntos más de participación.", e: 0.03 },
  { n: "Una discontinuidad", a: "Distritos con casi la misma pobreza, a un lado y al otro del corte que fija la multa.", r: "Duplicar la multa sube la participación 1.2 puntos. El intervalo va de 0.1 a 2.1.", e: 0.015 },
];
export const multa: Juego = (m) => {
  let k = 0, ap = NaN;
  m.mandos.hidden = true;
  const caja = el("div", "tres-metodos", "", m.raiz), s = svg(m.raiz, "Cuánto cambia la participación según cada estudio."), habla = dice(m.raiz, "64px"), f = fila(m.raiz);
  const pinta = () => {
    const w = s.ancho(), corta = w < 620, x0 = corta ? 0 : 190, W = w - x0 - 60;
    if (!k) { s.pon(w, 1, ""); return; }
    let d = txt(0, 18, "Cuánto responde la gente: elasticidad", { w: 600 });
    METODOS.slice(0, k).forEach((x, i) => { const y = 34 + i * (corta ? 58 : 40); d += txt(0, corta ? y + 14 : y + 20, x.n) + rec(x0, corta ? y + 20 : y + 3, (W * x.e) / 0.21, 24, C.estimacion) + txt(x0 + (W * x.e) / 0.21 + 8, corta ? y + 38 : y + 21, x.e, { w: 600 }); });
    let h = 34 + k * (corta ? 58 : 40) + 10;
    if (k === 3) {
      const tope = Math.max(4, Math.min(30, Math.ceil(Math.abs(ap) * 1.15))), X = (v: number) => 14 + (Math.max(0, Math.min(tope, v)) / tope) * (w - 28), y = h + 84;
      d += txt(0, h + 26, "Si se duplica la multa, puntos de participación", { w: 600 }) + lin([14, y], [w - 14, y]) + marcas(0, tope, 6).map((x) => lin([X(x), y], [X(x), y + 7]) + txt(X(x), y + 25, x, { a: "middle" })).join("") + lin([X(0.1), y - 14], [X(2.1), y - 14], C.estimacion, 8) + circ(X(1.2), y - 14, 9, C.estimacion, filete);
      if (Number.isFinite(ap)) d += lin([X(ap), y], [X(ap), y - 30], C.tinta, 3) + txt(X(ap), y - 36, "Tu apuesta", { a: X(ap) < 60 ? "start" : X(ap) > w - 60 ? "end" : "middle", w: 600 });
      h = y + 34;
    }
    s.pon(w, h, d);
  };
  const b = boton(f, "Ver el primer estudio", () => {
    const x = METODOS[k++];
    el("div", "", `<h4>${x.n}</h4><p>${x.a}</p><p><b>${x.r}</b></p>`, caja);
    b.textContent = k === 1 ? "Ver el segundo" : "Ver el tercero"; b.hidden = k === 3; pinta();
    habla.innerHTML = k === 1 ? "Elasticidad 0.21 quiere decir que si la multa cambia 10 %, la participación cambia 2.1 %." : k === 2 ? "Mismo país y misma reforma, y un número siete veces menor. ¿Cuál crees que se equivoca?" : "Un dato más: cerca de 86 de cada 100 votos que se ganan con más multa son blancos o nulos. Las cifras del segundo estudio salen de su borrador de 2019, y la elasticidad del tercero la sacamos de sus resultados.";
    if (k === 3) m.revela({ real: 1.2 });
  }, true);
  f.hidden = true;
  m.dibuja(pinta);
  return { alApostar(v) { ap = v; f.hidden = false; } };
};

export const JUEGOS: Record<string, Juego> = { montana, inventa, filtro, "a-quien": aQuien, publica, "sube-baja": subeBaja, encargo, auditoria, segunda, multa };

/** La Ciudad para recorrer, sin preguntas. */
export const laCiudad: Figura = (c) => {
  let barrio: Barrio = "parecidos", ve = "nadie";
  const mandos = el("div", "mandos", "", c.raiz), d1 = el("div", "", "", mandos), d2 = el("div", "", "", mandos);
  el("p", "rotulo", "Los vecinos", d1);
  elige(d1, NOMBRES, barrio, (v) => { barrio = v; pone(); });
  el("p", "rotulo", "Qué pintar", d2);
  elige(d2, [["nadie", "Nada"], ["manzana", "Una manzana"], ["distrito", "Un distrito"], ["sorteo", "40 hogares al azar"]], ve, (v) => { ve = v; vuelta++; pone(); });
  let vuelta = 0;
  const ciudad = ciudad3d(c, "La Ciudad, con 900 hogares. La altura es el gasto de cada uno."), habla = dice(c.raiz, "64px");
  const pone = () => {
    const Y = PARADAS[barrio], r = azar(40 + vuelta), s = ve === "manzana" ? sortea(MANZANAS, 1, r)[0] : ve === "distrito" ? sortea(DISTRITOS, 1, r)[0] : ve === "sorteo" ? sortea(TODOS, 40, r) : [];
    ciudad.pon(s, Y);
    const g = s.map((k) => Y[k]);
    habla.innerHTML = s.length ? `Los ${s.length} hogares en negro gastan ${soles(media(g))} en promedio, y van de ${fijo(Math.min(...g), 0)} a ${fijo(Math.max(...g), 0)}. La ciudad promedia ${fijo(MU, 1)}.` : `Son 900 hogares en 36 manzanas y ${distrito(899) + 1} distritos. Los gastos son los mismos en las tres versiones: solo cambia quién vive al lado de quién.`;
  };
  pone();
};

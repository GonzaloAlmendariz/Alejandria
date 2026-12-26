import { azar, fijo, media, num, sortea, type Azar } from "../comun/numeros";
import { ciudad3d, DISTRITOS, distrito, EE, GASTO, MANZANAS, MU, PARADAS, TODOS } from "../figuras/ciudad3d";
import { boton, C, circ, dice, el, elige, fila, filete, lin, mando, real, rec, svg, txt, type Figura } from "../figuras/kit";
import { banco, grupo, marcas, oculto, soles, type Juego } from "./banco";
import { mirarAntes, peoresCentros, sinEncontrar, subgrupos, vecinos } from "./impacto";
import { aTiempo, fila as filaDeEspera, ganador } from "./empresa";
import { deEntrada, sieteTextos } from "./conducta";
import { ojo } from "./parcelas";
import { sinPrograma } from "./sinPrograma";
import { audita, brecha, cercanos, COSTO, cuesta, dosEtapas, encuestaRegiones, errorCuatro, errorDeDos, errorDosEtapas, errorRegion, estudio, mejor, mide, NOMBRES, ordenaBien, PILOTOS, promedio, PUEBLOS, REGIONES, repite, reparte, REPARTOS, segunPiloto, tramoDibujado, visita, VISITAS, type Barrio, type Medida, type Reparto, type Visita } from "./cuentas";

const desvio = (l: { x: number }[]) => Math.sqrt(media(l.map((y) => (y.x - MU) ** 2)));

export const montana: Juego = (m) => {
  let n = 100, veces = 1000;
  m.mandos.hidden = true;
  const t = () => 2 * 1.96 * EE(n);
  elige(grupo(m, "Hogares en cada muestra"), [[25, "25"], [100, "100"], [400, "400"]], n, (v) => { n = v; b.rehace(); });
  elige(grupo(m, "Repeticiones"), [[1000, "Mil"], [10000, "Diez mil"]], veces, (v) => { veces = v; b.rehace(); });
  // El dibujo: veinte columnas de 2 soles, con alturas de 0 a 9. Se guarda con la apuesta en dos números de diez cifras.
  const altura = Array<number>(20).fill(0), LO = 2, PASO = 2;
  const lee = () => { `${campos.map((c) => c.value.padStart(10, "0")).join("")}`.split("").forEach((x, i) => { altura[i] = Number(x); }); };
  const campos = [0, 1].map(() => oculto(m, 0, () => { lee(); b.pinta(); }));
  const guarda = () => campos.forEach((c, k) => { c.value = String(Number(altura.slice(k * 10, k * 10 + 10).join(""))); });
  const forma = el("div", "forma", "", m.raiz), dibujo = {
    lo: LO, paso: PASO, altura, activo: false,
    pon(i: number, h: number) { altura[i] = h; guarda(); const x = tramoDibujado(altura, PASO); b.previo(x || NaN); m.propone(x); },
  };
  el("p", "rotulo", "Forma de apostar", forma);
  const escribe = () => { dibujo.activo = false; altura.fill(0); guarda(); };
  const modo = elige(forma, [["ancho", "Escribir el ancho"], ["dibujo", "Dibujar la montaña"]], "ancho", (v) => { if (v === "dibujo") dibujo.activo = true; else escribe(); b.pinta(); });
  const centro = () => altura.reduce((s, y, i) => s + y * (LO + (i + 0.5) * PASO), 0) / altura.reduce((s, y) => s + y, 0);
  const b = banco(m, {
    rotulo: "Recta con los gastos promedio de muchas muestras.", eje: () => [Math.floor(MU - 6), Math.ceil(MU + 6)], pie: "Gasto promedio de la muestra, en soles", veces: () => veces,
    una: (r) => ({ x: promedio(GASTO, sortea(TODOS, n, r)) }), diceUno: (y) => `Esta muestra de ${n} hogares promedia ${soles(y.x)}. Otra daría otro valor.`,
    botones: ["Sacar una muestra", "Repetir mil veces"], linea: () => [MU, "Promedio real"], apuesta: (v) => [MU - v / 2, MU + v / 2], deRecta: (x) => 2 * Math.abs(x - MU), antes: true, dibujo,
    cuenta: (l) => { const o = l.map((y) => y.x).sort((a, c) => a - c), k = o.length; return { real: t(), decision: `n=${n}`, dice: `Con ${n} hogares, 95 de cada 100 promedios cayeron en un tramo de ${soles(o[Math.floor(k * 0.975)] - o[Math.floor(k * 0.025)])}. La fórmula daba ${fijo(t(), 1)}.${altura.some(Boolean) ? ` La línea punteada es el dibujo, con centro en ${fijo(centro(), 1)}. El promedio real es ${fijo(MU, 1)}.` : ""}` }; },
  });
  return { ...b, previo(v) { if (dibujo.activo) { escribe(); modo.pinta("ancho"); } b.previo(v); }, alApostar(v) { forma.hidden = true; b.alApostar(v); } };
};

export const inventa: Juego = (m) => {
  const c: Medida = { de: "extremos", signo: "abs", junta: "media" };
  let visto = false, sim: number[] = [];
  const cambia = () => { pinta(); };
  elige(grupo(m, "Distancia"), [["extremos", "Entre la casa mayor y la menor"], ["promedio", "De cada casa al promedio"]], c.de, (v) => { c.de = v; junta.hidden = v === "extremos"; cambia(); });
  elige(grupo(m, "Transformación"), [["abs", "Ninguna"], ["cuad", "Elevar al cuadrado"]], c.signo, (v) => { c.signo = v; cambia(); });
  const junta = grupo(m, "Resumen de las cuatro distancias");
  elige(junta, [["media", "Promedio"], ["mayor", "La mayor"]], c.junta, (v) => { c.junta = v; cambia(); });
  junta.hidden = true;
  const s = svg(m.raiz, "Los cuatro pueblos, con el gasto de cada casa y la medida que armaste."), habla = dice(m.raiz, "64px"), f = fila(m.raiz);
  f.hidden = true;
  const pinta = () => {
    const w = s.ancho(), corta = w < 620, alto = corta ? 156 : 92, x0 = corta ? 8 : 104, wd = corta ? w - 16 : (w - 104) * 0.46, X = (v: number) => x0 + 14 + (v / 10) * (wd - 28), tope = Math.max(...PUEBLOS.map((p) => mide(p.c, c)));
    let d = "";
    PUEBLOS.forEach((p, i) => {
      const y = 34 + i * alto, r = (corta ? 16 : 0) + y + 18, x1 = corta ? x0 : x0 + wd + 36, wb = (w - x1) * (corta ? 0.5 : 0.42), yb = corta ? y + 74 : y + 6, v = mide(p.c, c);
      d += txt(corta ? x0 : 0, corta ? y + 4 : r + 6, p.n, { w: 600, t: 17 }) + lin([X(0), r], [X(10), r], C.tinta, 1.5) + lin([X(5), r - 12], [X(5), r + 12], C.tinta, 1.5, 'stroke-dasharray="3 3"');
      const veces: Record<number, number> = {};
      for (const g of p.c) { const k = (veces[g] = (veces[g] ?? 0) + 1); d += circ(X(g), r - (k - 1) * 17, 9, "#fff", filete) + (k === p.c.filter((z) => z === g).length ? txt(X(g), r + 28, g, { a: "middle" }) : ""); }
      d += rec(x1, yb, (wb * v) / tope, 22, C.tinta) + txt(x1 + (wb * v) / tope + 8, yb + 17, `Medida: ${num(v)}`);
      if (visto) d += rec(x1, yb + 28, (wb * errorDeDos(p.c)) / 1.8, 22, C.estimacion) + txt(x1 + (wb * errorDeDos(p.c)) / 1.8 + 8, yb + 45, `Error: ${fijo(sim[i], 2)}`);
    });
    s.pon(w, 34 + 4 * alto + (corta ? 0 : 6), d);
    if (visto) habla.innerHTML = ordenaBien(c) ? "Esta medida pone los cuatro pueblos en el mismo orden que el error." : `Orden según esta medida: ${[...PUEBLOS].sort((a, b2) => mide(a.c, c) - mide(b2.c, c)).map((p) => p.n).join(", ")}. Orden según el error: Alisos, Sauces, Cedros, Olmos. ${new Set(PUEBLOS.map((p) => mide(p.c, c).toFixed(6))).size < 4 ? "Además deja pueblos empatados. " : ""}Prueba otra combinación.`;
  };
  const b = boton(f, "Simular visitas a dos casas en cada pueblo", () => {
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
    if (paso === 2) habla.innerHTML = `Los ${N} cuadrados negros reciben el programa y los ${900 - N} blancos no. Los grandes contestaron que sí: ${a} negros y ${b} blancos.`;
    if (paso === 3) habla.innerHTML = `De los ${a + b} hogares que contestaron que sí, ${a} reciben el programa: ${fijo(p, 0)} de cada 100.`;
  };
  const b = boton(f, "Preguntar en los 900 hogares", () => {
    if (paso < 2) { paso = 2; b.textContent = "Ver solo a los que contestaron que sí"; return pinta(); }
    if (paso === 2) { paso = 3; pinta(); b.textContent = "Ver otra vez a los 900"; b.classList.add("dos"); m.revela({ real: cuenta().p, decision: N === 90 && si === 0.9 && falsa === 0.15 ? "" : `${N / 9} ${num(si)} ${num(falsa)}` }); return; }
    paso = 2; b.textContent = "Ver solo a los que contestaron que sí"; pinta();
  }, true);
  f.hidden = true;
  mando(m.mandos, { rotulo: "Reciben el programa", min: 9, max: 450, paso: 9, valor: N, formato: (v) => `${v / 9} de cada 100`, alMover: (v) => { N = v; pinta(); } });
  mando(m.mandos, { rotulo: "Detección", min: 50, max: 100, paso: 1, valor: 90, formato: (v) => `${v} de cada 100`, alMover: (v) => { si = v / 100; pinta(); } });
  mando(m.mandos, { rotulo: "Falsa alarma", min: 1, max: 40, paso: 1, valor: 15, formato: (v) => `${v} de cada 100`, alMover: (v) => { falsa = v / 100; pinta(); } });
  m.dibuja(pinta);
  return { alApostar() { f.hidden = false; } };
};

export const aQuien: Juego = (m) => {
  let como: Reparto = "pobres", barrio: Barrio = "mezclados";
  const Y = () => PARADAS[barrio], pone = () => { ciudad.pon(new Set(reparte(como, Y(), azar(m.semilla))), Y()); };
  elige(grupo(m, "Hogares que reciben el programa"), REPARTOS, como, (v) => { como = v; pone(); b.rehace(); });
  // El parecido entre vecinos se explora después: antes serían dos cosas a la vez.
  const g = grupo(m, "Parecido entre vecinos");
  elige(g, NOMBRES, barrio, (v) => { barrio = v; pone(); b.rehace(); });
  g.hidden = true;
  const ciudad = ciudad3d(m, "La Ciudad: en negro, los 450 hogares que reciben el programa.");
  pone();
  const fija = () => como === "pobres" || como === "distritos";
  const b = banco(m, {
    rotulo: "Diferencias entre quienes recibieron el programa y quienes no.", eje: () => [-16, 16], pie: "Los que recibieron menos los que no, en soles",
    alRevelar: () => { g.hidden = false; }, una: (r) => ({ x: brecha(Y(), reparte(como, Y(), r)) + 3 }), diceUno: (y) => `Los que recibieron el programa gastan ${soles(Math.abs(y.x))} ${y.x < 0 ? "menos" : "más"} que los demás.`,
    botones: ["Repartir y comparar", "Repetir mil veces"], linea: () => [3, "Efecto real"], apuesta: (v) => [v, v], deRecta: (x) => x, antes: true,
    cuenta: (l) => {
      const r = media(l.map((y) => y.x)), o = l.map((y) => y.x).sort((a, c) => a - c);
      return { real: r, decision: como === "distritos" || como === "manzana" ? `${como} ${barrio}` : como, dice: fija() ? `Este reparto elige siempre a los mismos hogares, y la diferencia siempre es ${fijo(r, 1)}. El efecto del programa es 3.` : `La diferencia promedio es ${fijo(r, 1)} y el efecto del programa es 3. En un solo reparto, 95 de cada 100 veces queda entre ${fijo(o[Math.floor(o.length * 0.025)], 1)} y ${fijo(o[Math.floor(o.length * 0.975) - 1], 1)}.` };
    },
  });
  return b;
};

export const publica: Juego = (m) => {
  let n = 200;
  elige(grupo(m, "Personas en cada estudio, entre los dos grupos"), [[50, "50"], [100, "100"], [200, "200"], [500, "500"]], n, (v) => { n = v; b.rehace(); });
  const b = banco(m, {
    rotulo: "Efectos que encontraron muchos equipos. En azul, los publicados.", eje: () => [-15, 25], pie: "Efecto que encontró cada equipo, en puntos",
    una: (r) => { const e = estudio(5, n, r); return { x: e.d, si: e.sale }; }, diceUno: (y) => `El equipo encontró ${fijo(y.x, 1)} puntos. ${y.si ? "Es estadísticamente significativo y se publica." : "No es estadísticamente significativo y no se publica."}`,
    botones: ["Hacer un estudio", "Simular mil equipos"], linea: () => [5, "Efecto real"], apuesta: (v) => [v, v], deRecta: (x) => x, antes: true,
    cuenta: (l) => { const s = l.filter((y) => y.si), r = media(s.map((y) => y.x)); return { real: r, decision: `n=${n}`, dice: `Publican ${fijo((100 * s.length) / l.length, 0)} de cada 100 equipos, los azules. El efecto publicado promedia ${fijo(r, 1)} puntos y el real es 5.` }; },
  });
  return b;
};

type Respuesta = "alto" | "bajo" | "duda" | "nada" | "malo";
const CASOS: { ve: string; falta: string; r: Respuesta; sx?: 1 | -1; porque: string; x: string }[] = [
  { ve: "Donde hay más años de estudio, el hogar gasta más.", falta: "El distrito. En los distritos caros hay más estudios y también más gasto.", r: "alto", sx: 1, x: "los años de estudio", porque: "En los distritos caros hay más estudios y también más gasto. Parte de lo que se atribuye al estudio corresponde al distrito." },
  { ve: "Mientras más bomberos van a un incendio, más daño queda.", falta: "El tamaño del incendio.", r: "alto", sx: 1, x: "los bomberos", porque: "Un incendio grande llama a más bomberos y hace más daño. Los bomberos reducen el daño, aunque la relación observada sugiera lo contrario." },
  { ve: "Los alumnos que van a reforzamiento sacan casi la misma nota que los demás.", falta: "La nota que tenían antes. Van los que iban mal.", r: "bajo", sx: -1, x: "el reforzamiento", porque: "La nota de antes es menor entre quienes van, y una nota alta de antes sube la de ahora. Los signos son distintos: el reforzamiento sirve más de lo que parece." },
  { ve: "Donde hay más policías hay más delitos.", falta: "La delincuencia que ya había.", r: "alto", sx: 1, x: "los policías", porque: "Se enviaron más policías a donde ya había más delincuencia, y ahí sigue habiendo más delitos. Por eso parece que la policía los aumenta." },
  { ve: "Cada hora de estudio va con medio punto más de nota.", falta: "La dificultad del curso. Los cursos difíciles hacen estudiar más.", r: "bajo", sx: 1, x: "las horas de estudio", porque: "Un curso difícil aumenta las horas y baja la nota. Los signos son distintos: cada hora de estudio aporta más de medio punto." },
  { ve: "Quien ve más noticias confía menos en el Congreso.", falta: "El interés en la política.", r: "duda", x: "ver noticias", porque: "Quien se interesa en la política ve más noticias, pero ese interés puede ir con más confianza o con menos. Sin ese signo no se puede saber." },
  { ve: "Los hogares que recibieron una beca por sorteo gastan más en útiles.", falta: "Los años de estudio de los padres.", r: "nada", x: "la beca", porque: "La beca se sorteó, así que los estudios de los padres no van con ella. Agregarlos puede dar más precisión, pero no corrige ningún sesgo." },
  { ve: "Cada año de estudio va con un salario mayor.", falta: "El puesto de trabajo que tiene hoy, y quieres saber cuánto cambia el salario por estudiar.", r: "malo", x: "los años de estudio", porque: "El puesto es una de las vías por las que estudiar sube el salario. Al agregarlo se pierde parte del efecto que se quiere medir." },
];
const DICEN: [Respuesta, string][] = [["alto", "Sale más alto de lo que es"], ["bajo", "Sale más bajo de lo que es"], ["duda", "No se puede saber"], ["nada", "No se desvía en promedio"], ["malo", "No hay que agregar lo que falta"]];
export const subeBaja: Juego = (m) => {
  const orden = sortea([...CASOS.keys()], 8, azar(m.semilla)), caja = el("div", "caso", "", m.raiz), habla = dice(m.raiz, "96px"), f = fila(m.raiz);
  let i = 0, bien = 0, conX = 0, conY = 0, especiales = 0;
  m.mandos.hidden = true;
  const caso = () => {
    const c = CASOS[orden[i]];
    caja.innerHTML = habla.innerHTML = f.innerHTML = "";
    el("p", "rotulo", `Caso ${i + 1} de 8`, caja); el("p", "entrada", c.ve, caja); el("p", "leer", `<b>Falta:</b> ${c.falta}`, caja);
    const sigue = () => boton(f, i < 7 ? "Siguiente caso" : "Ver el resultado", () => { i++; if (i < 8) caso(); else fin(); }, true);
    const op = fila(caja), bs = DICEN.map(([k, t]) => boton(op, t, () => {
      bs.forEach((b) => { b.disabled = true; }); bs[DICEN.findIndex(([x]) => x === k)].setAttribute("aria-pressed", "true");
      if (k === c.r) { bien++; habla.innerHTML = `<b>Bien.</b> ${c.porque}`; return void sigue(); }
      const cierto = DICEN.find(([x]) => x === c.r)![1].toLowerCase();
      if (!c.sx) { especiales++; habla.innerHTML = `<b>No es esa: ${cierto}.</b> ${c.porque}`; return void sigue(); }
      // Se preguntan los dos signos antes de decir cuál falló. El sesgo es su producto.
      const sy = c.r === "alto" ? c.sx : -c.sx;
      const signo = (pregunta: string, alElegir: (v: 1 | -1) => void) => { f.innerHTML = ""; habla.innerHTML = pregunta; [[1, "Sube"], [-1, "Baja"]].forEach(([v, t2], n) => { const b = boton(f, String(t2), () => alElegir(v as 1 | -1)); if (!n) b.focus({ preventScroll: true }); }); };
      signo(`No es esa. Para ubicar el error: lo que falta, ¿sube o baja con ${c.x}?`, (vx) => signo("Y el resultado, ¿sube o baja con lo que falta?", (vy) => {
        const okX = vx === c.sx, okY = vy === sy;
        if (!okX) conX++;
        if (!okY) conY++;
        f.innerHTML = "";
        habla.innerHTML = `${okX && okY ? "Los dos signos son correctos. Faltó multiplicarlos." : okX ? `El error está en el segundo signo: el resultado ${sy > 0 ? "sube" : "baja"} con lo que falta.` : okY ? `El error está en el primer signo: lo que falta ${c.sx! > 0 ? "sube" : "baja"} con ${c.x}.` : "Los dos signos son los contrarios."} ${c.porque}`;
        sigue();
      }));
    }));
  };
  const fin = () => {
    caja.innerHTML = f.innerHTML = ""; el("p", "dato", `${bien} de 8`, caja);
    habla.innerHTML = (conX + conY === 0 ? "Ningún error de signo." : conX > conY ? "El error más frecuente fue el signo de lo que falta con x. Conviene pensar primero quiénes tienen x alto." : conY > conX ? "El error más frecuente fue el signo de lo que falta con el resultado. Conviene pensar cómo cambiaría y si x quedara fijo." : "Los errores se repartieron por igual entre los dos signos. Conviene escribirlos por separado antes de multiplicar.") + (especiales ? ` ${especiales === 1 ? "Falló un caso" : `Fallaron ${especiales} casos`} en que no se trata de signos: falta un dato, hubo sorteo o no conviene agregar lo que falta.` : "");
    m.revela({ real: bien, decision: `x${conX} y${conY}` });
  };
  habla.textContent = "Los casos aparecen después de la apuesta.";
  return { alApostar: caso };
};

export const encargo: Juego = (m) => {
  let barrio: Barrio = "mezclados", M = 6, K = 22, dist = false;
  const tope: Record<string, ReturnType<typeof mejor>> = {}; // el mejor diseño no cambia al mover los mandos
  const Y = () => PARADAS[barrio];
  elige(grupo(m, "Parecido entre vecinos"), NOMBRES, barrio, (v) => { barrio = v; pone(); });
  const mm = mando(m.mandos, { rotulo: "Manzanas", min: 2, max: 32, paso: 1, valor: M, alMover: (v) => { M = v; ajusta(); } });
  const mk = mando(m.mandos, { rotulo: "Hogares por manzana", min: 1, max: 25, paso: 1, valor: K, alMover: (v) => { K = v; pone(); } });
  elige(grupo(m, "Sorteo de las manzanas"), [["no", "En toda la ciudad"], ["si", "Por igual en cada distrito"]], "no", (v) => { dist = v === "si"; ajusta(); });
  const gasto = el("p", "rotulo", "", m.mandos), salidas = fila(m.mandos);
  /** Cuando no alcanza, los dos diseños más cercanos que sí: menos hogares por manzana o menos manzanas. */
  let caben: [number, number][] = [];
  const bs = [0, 1].map((i) => boton(salidas, "", () => { const x = caben[i]; if (!x) return; [M, K] = x; mm.pon(M); mk.pon(K); pone(); }));
  const ciudad = ciudad3d(m, "La Ciudad: en negro, los hogares de una encuesta con este diseño.");
  const ajusta = () => { if (dist) M = Math.max(4, Math.round(M / 4) * 4); mm.pon(M); pone(); };
  const cabe = () => cuesta(M, K) <= COSTO.total;
  const pone = () => {
    gasto.textContent = `${M} manzanas y ${M * K} entrevistas: S/ ${cuesta(M, K)} de ${COSTO.total}.${cabe() ? "" : ` Faltan S/ ${cuesta(M, K) - COSTO.total}. Diseños cercanos que sí alcanzan:`}`;
    caben = cabe() ? [] : cercanos(M, K, dist);
    salidas.hidden = !caben.length;
    bs.forEach((x, i) => { x.hidden = !caben[i]; if (caben[i]) x.textContent = `${caben[i][0]} manzanas de ${caben[i][1]}`; });
    ciudad.pon(dosEtapas(M, K, dist, azar(m.semilla)), Y());
    m.listo(cabe() ? "" : "El diseño supera el presupuesto. Cambia el número de manzanas o de hogares.");
    if (cabe()) b.rehace(); else b.noSimula(`Este diseño cuesta S/ ${cuesta(M, K)}, más de los ${COSTO.total} del presupuesto, y no se simula.`);
  };
  const b = banco(m, {
    rotulo: "Promedios de muchas encuestas con este diseño.", eje: () => [Math.floor(MU - 9), Math.ceil(MU + 9)], pie: "Gasto promedio de la encuesta, en soles",
    una: (r) => ({ x: promedio(Y(), dosEtapas(M, K, dist, r)) }), diceUno: (y) => `Esta encuesta da ${soles(y.x)}. Con una sola no se puede saber qué tan bueno es el diseño.`,
    botones: ["Hacer la encuesta", "Repetir mil veces"], linea: () => [MU, "Promedio real"], apuesta: (v) => [MU - v, MU + v],
    cuenta: (l) => {
      const e = errorDosEtapas(Y(), M, K, dist), j = (tope[`${barrio} ${dist}`] ??= mejor(Y(), dist));
      return { real: e, decision: `${barrio} ${M}x${K}${dist ? " por distrito" : ""}`, dice: `El diseño se aleja del valor real unos ${fijo(desvio(l), 2)} soles. La fórmula da ${fijo(e, 2)}. ${e <= j.e * 1.03 ? "Está entre los mejores diseños posibles con ese presupuesto." : `Con el mismo presupuesto, ${j.m} manzanas de ${j.k} ${j.k === 1 ? "hogar" : "hogares"} dan ${fijo(j.e, 2)}.`}` };
    },
  });
  pone();
  return b;
};

export const auditoria: Juego = (m) => {
  let barrio: Barrio = "mezclados", cual: "malo" | "bueno" = "malo", visto = false, l: ReturnType<typeof audita>[] = [], tanda = 0;
  elige(grupo(m, "Parecido entre vecinos"), NOMBRES, barrio, (v) => { barrio = v; if (visto) cien(); });
  const g = grupo(m, "Cálculo del margen");
  elige(g, [["malo", "Como muestra simple"], ["bueno", "Con las cuatro manzanas"]], "malo", (v) => { cual = v; pinta(); });
  g.hidden = true;
  const s = svg(m.raiz, "Cien encuestas con su margen. Las que no contienen el promedio real van en negro."), habla = dice(m.raiz, "96px"), f = fila(m.raiz);
  const dentro = (x: (typeof l)[number]) => Math.abs(x.m - MU) < x[cual];
  const pinta = () => {
    const w = s.ancho(), paso = l.length > 1 ? 4.2 : 26, base = 38 + Math.max(l.length * paso, 60), lo = Math.floor(MU - 14), hi = Math.ceil(MU + 14), X = (v: number) => 12 + ((Math.max(lo, Math.min(hi, v)) - lo) / (hi - lo)) * (w - 24);
    let d = lin([12, base], [w - 12, base]) + marcas(lo, hi, w < 560 ? 5 : 8).map((x) => lin([X(x), base], [X(x), base + 7]) + txt(X(x), base + 25, x, { a: "middle" })).join("") + txt(w / 2, base + 48, "Gasto promedio, en soles", { a: "middle" });
    l.forEach((x, i) => { const y = l.length > 1 ? 34 + i * paso : base - 24, c = visto && !dentro(x) ? C.tinta : C.estimacion; d += lin([X(x.m - x[cual]), y], [X(x.m + x[cual]), y], c, l.length > 1 ? 2.2 : 6) + circ(X(x.m), y, l.length > 1 ? 2 : 8, c); });
    if (visto) d += real([X(MU), 6], [X(MU), base]) + txt(X(MU) + 8, 18, "Promedio real", { color: C.real, halo: "var(--escena)", w: 600 });
    s.pon(w, base + 56, d);
    if (visto) habla.innerHTML = `De estas 100 encuestas, ${l.filter(dentro).length} tienen el promedio real dentro de su margen. En una simulación más larga son ${fijo(tasa(), 0)} de cada 100. ${cual === "malo" ? "La ficha técnica indica 95." : "Este margen usa las cuatro manzanas y se acerca a 95."}`;
  };
  const tasa = () => (100 * repite(3000, 7, (r) => audita(PARADAS[barrio], r)).filter((x) => Math.abs(x.m - MU) < x[cual]).length) / 3000;
  const cien = () => { l = repite(100, m.semilla + 100 * ++tanda, (r) => audita(PARADAS[barrio], r)); pinta(); };
  const b1 = boton(f, "Ver la encuesta del informe", () => { l = repite(1, m.semilla, (r) => audita(PARADAS[barrio], r)); habla.innerHTML = `El informe dice ${soles(l[0].m)}, con un margen de ${fijo(l[0].malo, 1)} a cada lado.`; b1.hidden = true; b2.hidden = false; pinta(); }, true);
  const b2 = boton(f, "Simular cien encuestas iguales", () => { const primera = !visto; visto = true; cien(); g.hidden = false; b2.textContent = "Simular otras cien"; b2.classList.add("dos"); if (primera) m.revela({ real: tasa(), decision: barrio }); }, true);
  f.hidden = b2.hidden = true;
  m.dibuja(pinta);
  return { alApostar() { f.hidden = false; } };
};

export const segunda: Juego = (m) => {
  let como: Visita = "una";
  const Y = PARADAS.mezclados;
  elige(grupo(m, "Trabajo de campo"), VISITAS, como, (v) => { como = v; pone(); b.rehace(); });
  const ciudad = ciudad3d(m, "La Ciudad: en negro, los hogares que contestaron."), pone = () => ciudad.pon(visita(como, Y, azar(m.semilla)).quien, Y);
  pone();
  const b = banco(m, {
    rotulo: "Promedios de muchas encuestas con este trabajo de campo.", eje: () => [Math.floor(MU - 8), Math.ceil(MU + 6)], pie: "Gasto promedio de quienes contestaron, en soles",
    una: (r) => { const v = visita(como, Y, r); return { x: v.m, toques: v.toques, casos: v.quien.length }; }, diceUno: (y) => `Esta encuesta da ${soles(y.x)}. El promedio no muestra quiénes faltaron.`,
    botones: ["Salir a campo", "Repetir mil veces"], linea: () => [MU, "Promedio real"], apuesta: (v) => [MU + v, MU + v],
    cuenta: (l) => { const r = media(l.map((y) => y.x)) - MU; return { real: r, decision: como, dice: `En promedio queda ${soles(Math.abs(r))} por ${r < 0 ? "debajo" : "encima"}. Requiere unas ${fijo(media(l.map((y) => y.toques)), 0)} visitas y reúne ${fijo(media(l.map((y) => y.casos)), 0)} entrevistas.` }; },
  });
  return b;
};

const METODOS = [
  { n: "Experimento", a: "A unas personas se les informó cuánto había bajado la multa, y a otras no. El grupo que recibió el aviso se decidió por sorteo.", r: "Informar la rebaja bajó la participación 3.1 puntos.", e: 0.21 },
  { n: "Doble resta", a: "Distritos donde la multa bajó mucho contra distritos donde bajó poco, antes y después de la reforma.", r: "S/ 10 más de multa van con unos 0.5 puntos más de participación.", e: 0.03 },
  { n: "Discontinuidad", a: "Distritos con casi la misma pobreza, a un lado y al otro del corte que fija la multa.", r: "Duplicar la multa sube la participación 1.2 puntos. El intervalo va de 0.1 a 2.1.", e: 0.015 },
];
export const multa: Juego = (m) => {
  let k = 0, ap = NaN;
  m.mandos.hidden = true;
  const caja = el("div", "tres-metodos", "", m.raiz), s = svg(m.raiz, "Cuánto cambia la participación según cada estudio."), habla = dice(m.raiz, "64px"), f = fila(m.raiz);
  const pinta = () => {
    const w = s.ancho(), corta = w < 620, x0 = corta ? 0 : 190, W = w - x0 - 60;
    if (!k) { s.pon(w, 1, ""); return; }
    let d = txt(0, 18, "Elasticidad de la participación", { w: 600 });
    METODOS.slice(0, k).forEach((x, i) => { const y = 34 + i * (corta ? 58 : 40); d += txt(0, corta ? y + 14 : y + 20, x.n) + rec(x0, corta ? y + 20 : y + 3, (W * x.e) / 0.21, 24, C.estimacion) + txt(x0 + (W * x.e) / 0.21 + 8, corta ? y + 38 : y + 21, x.e, { w: 600 }); });
    let h = 34 + k * (corta ? 58 : 40) + 10;
    if (k === 3) {
      const v0 = Number.isFinite(ap) ? ap : 0, tope = Math.max(4, Math.ceil(v0 * 1.15)), piso = Math.min(0, Math.floor(v0 * 1.15)), X = (v: number) => 14 + ((v - piso) / (tope - piso)) * (w - 28), y = h + 84;
      d += txt(0, h + 26, "Puntos de participación al duplicar la multa", { w: 600 }) + lin([14, y], [w - 14, y]) + marcas(piso, tope, 6).map((x) => lin([X(x), y], [X(x), y + 7]) + txt(X(x), y + 25, String(x).replace("-", "−"), { a: "middle" })).join("") + lin([X(0.1), y - 14], [X(2.1), y - 14], C.estimacion, 8) + circ(X(1.2), y - 14, 9, C.estimacion, filete);
      if (Number.isFinite(ap)) d += lin([X(ap), y], [X(ap), y - 30], C.tinta, 3) + txt(X(ap), y - 36, "Apuesta", { a: X(ap) < 60 ? "start" : X(ap) > w - 60 ? "end" : "middle", w: 600 });
      h = y + 34;
    }
    s.pon(w, h, d);
  };
  const b = boton(f, "Ver el primer estudio", () => {
    const x = METODOS[k++];
    el("div", "", `<h4>${x.n}</h4><p>${x.a}</p><p><b>${x.r}</b></p>`, caja);
    b.textContent = k === 1 ? "Ver el segundo estudio" : "Ver el tercer estudio"; b.hidden = k === 3; pinta();
    habla.innerHTML = k === 1 ? "Elasticidad 0.21 quiere decir que si la multa cambia 10 %, la participación cambia 2.1 %." : k === 2 ? "Es el mismo país y la misma reforma, y la elasticidad es siete veces menor." : "Según el segundo estudio, cerca de 86 de cada 100 votos que se ganan con más multa son blancos o nulos. Sus cifras salen de su borrador de 2019. La elasticidad del tercero se calculó a partir de sus resultados.";
    if (k === 3) m.revela({ real: 1.2 });
  }, true);
  f.hidden = true;
  m.dibuja(pinta);
  return { alApostar(v) { ap = v; f.hidden = false; } };
};

export const piloto: Juego = (m) => {
  let cual: keyof typeof PILOTOS = "iguales", k = 5;
  m.mandos.hidden = true;
  elige(grupo(m, "Distritos"), [["iguales", "Casi iguales"], ["distintos", "Muy distintos"]], cual, (v) => { cual = v; b.rehace(); });
  elige(grupo(m, "Hogares de la prueba piloto en cada distrito"), [[3, "3"], [5, "5"], [10, "10"]], k, (v) => { k = v; b.rehace(); });
  const igual = () => errorCuatro([25, 25, 25, 25], PILOTOS[cual]);
  const b = banco(m, {
    rotulo: "Error de muchos repartos. En azul, los que mejoran; en blanco, los que empeoran.", eje: () => (cual === "iguales" ? [0.7, 1.1] : [0.6, 1]), pie: "Error estándar del promedio, en soles",
    una: (r) => { const y = segunPiloto(PILOTOS[cual], k, r); return { x: y.x, n: y.n, si: y.x <= igual() + 1e-9 }; },
    diceUno: (y) => `La prueba piloto lleva a repartir ${y.n.join(", ")}. El error es ${fijo(y.x, 2)} soles, y con 25 en cada distrito sería ${fijo(igual(), 2)}.`,
    botones: ["Hacer una prueba piloto", "Repetir mil veces"], linea: () => [igual(), "Por igual"], comparada: true,
    cuenta: (l) => { const p = (100 * l.filter((y) => !y.si).length) / l.length, sube = (100 * (media(l.map((y) => y.x)) / igual() - 1)); return { real: p, decision: `${cual} k=${k}`, dice: `Seguir la prueba piloto da más error que repartir por igual ${fijo(p, 0)} de cada 100 veces. En promedio, el error ${sube > 0 ? "sube" : "baja"} ${fijo(Math.abs(sube), 0)} %.` }; },
  });
  return b;
};

export const regiones: Juego = (m) => {
  const P = REGIONES, N = "ABCDEFGHIJ", verdad = 4;
  let n = 100, visto = false, tanda = 0, y: number[] = [], orden: number[] = [], veces: number[] = [];
  m.mandos.hidden = true;
  elige(grupo(m, "Entrevistas en cada región"), [[100, "100"], [400, "400"], [1600, "1600"]], n, (v) => { n = v; cien(); });
  const error = (p: number) => errorRegion(p, n), una = (r: Azar) => encuestaRegiones(n, r), primera = (l: number[]) => l.indexOf(Math.max(...l));
  const s = svg(m.raiz, "Resultado de diez regiones, ordenado de mayor a menor."), habla = dice(m.raiz, "96px"), f = fila(m.raiz);
  const pinta = () => {
    if (!y.length) return void s.pon(s.ancho(), 1, "");
    const w = s.ancho(), corta = w < 560, H = corta ? 30 : 32, x0 = corta ? 28 : 92, x1 = visto ? w - (corta ? 92 : 190) : w - 14, X = (v: number) => x0 + ((Math.max(20, Math.min(70, v)) - 20) / 50) * (x1 - x0), alto = 32 + 10 * H;
    let d = [20, 30, 40, 50, 60, 70].map((v) => lin([X(v), 28], [X(v), alto], C.tinta, 1, 'opacity=".25"') + txt(X(v), alto + 20, v, { a: "middle" })).join("") + txt((x0 + x1) / 2, alto + 44, "Aprobación, de cada 100", { a: "middle" });
    if (visto) d += txt(w, 16, corta ? "Veces primera" : "Veces que sale primera", { a: "end" });
    orden.forEach((i, j) => {
      const c = 32 + j * H + 14, e = 1.96 * error(P[i]);
      d += txt(0, c + 5, corta ? N[i] : `Región ${N[i]}`, { w: visto && i === verdad ? 700 : 500 }) + lin([X(y[i] - e), c], [X(y[i] + e), c], C.estimacion, 3) + circ(X(y[i]), c, 7, C.estimacion, filete);
      if (visto) d += real([X(P[i]), c - 10], [X(P[i]), c + 10]) + rec(x1 + 24, c - 8, veces[i] * (corta ? 0.5 : 1.3), 16, C.tinta) + txt(w, c + 5, veces[i], { a: "end", w: i === verdad ? 700 : 500 });
    });
    s.pon(w, alto + 50, d);
    if (!visto) habla.innerHTML = `Salió primera la región ${N[orden[0]]}, con ${fijo(y[orden[0]], 0)} de cada 100. El círculo es el resultado y la línea, su margen.`;
    else habla.innerHTML = `La región E está primera de verdad, con 48, y sale primera ${veces[verdad]} de cada 100 veces. En esta encuesta ${orden[0] === verdad ? "salió primera" : `salió primera la ${N[orden[0]]}, que en realidad tiene ${P[orden[0]]}`}, con ${fijo(y[orden[0]], 0)}.`;
  };
  const saca = () => { y = una(azar(m.semilla + 31 * ++tanda)); orden = y.map((_, i) => i).sort((a, b) => y[b] - y[a]); };
  const cien = () => { const c = Array<number>(10).fill(0); for (const l of repite(4000, 12, una)) c[primera(l)]++; veces = c.map((x) => Math.round(x / 40)); saca(); pinta(); };
  const b1 = boton(f, "Ver el resultado de una encuesta", () => { saca(); b1.hidden = true; b2.hidden = false; pinta(); }, true);
  const b2 = boton(f, "Repetir la encuesta", () => { const antes = visto; visto = true; cien(); b2.textContent = "Ver otra encuesta"; b2.classList.add("dos"); if (!antes) m.revela({ real: veces[verdad], decision: `n=${n}` }); }, true);
  f.hidden = b2.hidden = true;
  m.dibuja(pinta);
  return { alApostar() { f.hidden = false; } };
};

export const JUEGOS: Record<string, Juego> = { montana, inventa, filtro, "a-quien": aQuien, publica, "sube-baja": subeBaja, encargo, auditoria, segunda, multa, piloto, regiones, ojo, "sin-programa": sinPrograma, peores: peoresCentros, vecinos, "sin-encontrar": sinEncontrar, subgrupos, "mirar-antes": mirarAntes, ganador, fila: filaDeEspera, "a-tiempo": aTiempo, "de-entrada": deEntrada, "siete-textos": sieteTextos };

/** La Ciudad para recorrer, sin preguntas. */
export const laCiudad: Figura = (c) => {
  let barrio: Barrio = "parecidos", ve = "nadie";
  const mandos = el("div", "mandos", "", c.raiz), d1 = el("div", "", "", mandos), d2 = el("div", "", "", mandos);
  el("p", "rotulo", "Parecido entre vecinos", d1);
  elige(d1, NOMBRES, barrio, (v) => { barrio = v; pone(); });
  el("p", "rotulo", "Hogares marcados", d2);
  elige(d2, [["nadie", "Ninguno"], ["manzana", "Una manzana"], ["distrito", "Un distrito"], ["sorteo", "40 hogares al azar"]], ve, (v) => { ve = v; vuelta++; pone(); });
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

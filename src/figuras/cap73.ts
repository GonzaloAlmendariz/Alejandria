import { fijo, num } from "../comun/numeros";
import { C, casos, circ, cuenta, dato, dice, el, elige, filete, lin, mando, rec, svg, txt, type Figura, type P2 } from "./kit";

const pc = (v: number) => `${Math.round(v * 100)} %`;
const dos = (v: number) => Math.round(v * 100) / 100;
const miles = (v: number) => { const t = String(Math.round(Math.abs(v))); return (v < 0 ? "−" : "") + (t.length > 4 ? t.replace(/\B(?=(\d{3})+$)/g, " ") : t); };
const signo = (v: number, d = 1) => (v < 0 ? "−" : "") + num(Math.abs(v), d);
const cn = (html: string, v: number) => (v < 0 ? `(${html})` : html);
/** Barras una debajo de otra, con su rótulo encima. Lo que se perdió frente a la anterior queda en blanco. */
const escalera = (W: number, D: [string, number][], tope: number, color: (i: number) => string, pierde = true) => D.map(([n, v], i) => {
  const z = (W - 8) / tope, y = i * 56, antes = i ? D[i - 1][1] : v;
  return txt(4, y + 17, n, { w: 600 }) + (pierde && antes > v ? rec(4, y + 25, antes * z, 24, C.poblacion, filete) : "") + rec(4, y + 25, v * z, 24, color(i), filete);
}).join("");

/** De lo que se reporta a lo que se agregó. */
export const adicionalidad: Figura = (c) => {
  let a = 0.4, f = 0.1, x = 0.25;
  const s = svg(c.raiz, "Contratos que quedan después de cada descuento"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const ma = mando(g, { rotulo: "Habría ocurrido igual", letra: "a", min: 0, max: 0.95, paso: 0.05, valor: a, formato: pc, alMover: (v) => { a = dos(v); pinta(); } });
  const mf = mando(g, { rotulo: "Fue a otra gente", letra: "f", min: 0, max: 0.9, paso: 0.05, valor: f, formato: pc, alMover: (v) => { f = dos(v); pinta(); } });
  const mx = mando(g, { rotulo: "Desplazó a alguien", letra: "x", min: 0, max: 0.9, paso: 0.05, valor: x, formato: pc, alMover: (v) => { x = dos(v); pinta(); } });
  const pinta = () => {
    const W = s.ancho(), q = 1000 * (1 - a), r = q * (1 - f), n = r * (1 - x);
    s.pon(W, 4 * 56, escalera(W, [["Reportados: 1000", 1000], [`No habrían ocurrido igual: ${miles(q)}`, q], [`Y fueron a quien debían: ${miles(r)}`, r], [`Y no desplazaron a nadie: ${miles(n)}`, n]], 1000, (i) => (i === 3 ? C.estimacion : C.muestra)));
    cuenta(c.raiz, `= 1000 × (1 − ${dato(ma, fijo(a))}) × (1 − ${dato(mf, fijo(f))}) × (1 − ${dato(mx, fijo(x))}) = <b>${miles(n)}</b>`);
    nota.textContent = `En blanco, lo que se quita en cada paso. De 1000 contratos, el programa agregó ${miles(n)}. ${a > 0.9 ? "Casi todo habría ocurrido sin él, como en los créditos de bosques." : `Cada uno costó ${miles(2e6 / n)} soles, no 2000.`}`;
  };
  casos([ma, mf, mx], [["El ejemplo", [0.4, 0.1, 0.25]], ["Bosques", [0.95, 0, 0]], ["Bien dirigido", [0.1, 0.05, 0.1]]]);
  c.dibuja(pinta);
};

/** Asistentes, los que aprenden y los que lo usan. */
export const evaluarCapacitacion: Figura = (c) => {
  let p = 0.75, q = 0.4;
  const s = svg(c.raiz, "Asistentes, quienes aprendieron y quienes lo usan"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const mp = mando(g, { rotulo: "Aprende", letra: "p", min: 0.1, max: 1, paso: 0.05, valor: p, formato: pc, alMover: (v) => { p = dos(v); pinta(); } });
  const mq = mando(g, { rotulo: "De esos, lo usa", letra: "q", min: 0.1, max: 1, paso: 0.05, valor: q, formato: pc, alMover: (v) => { q = dos(v); pinta(); } });
  const pinta = () => {
    const W = s.ancho(), n = 200 * p * q;
    s.pon(W, 3 * 56, escalera(W, [["Asistieron: 200", 200], [`Aprendieron: ${miles(200 * p)}`, 200 * p], [`Lo usan a los tres meses: ${miles(n)}`, n]], 200, (i) => (i === 2 ? C.estimacion : C.muestra)));
    cuenta(c.raiz, `= 200 × ${dato(mp, fijo(p))} × ${dato(mq, fijo(q))} = <b>${miles(n)}</b>`);
    nota.textContent = `El taller costó 90 000 soles: ${miles(90000 / n)} por cada persona que lo usa. ${1 - p > p * (1 - q) ? "Se pierde más gente en el aula que después. Conviene revisar el taller." : "Se pierde más gente después del taller que en el aula. Conviene ver qué les impide usarlo."}`;
  };
  casos([mp, mq], [["El ejemplo", [0.75, 0.4]], ["Mejor taller", [0.95, 0.4]], ["Con conexión", [0.75, 0.8]]]);
  c.dibuja(pinta);
};

/** Tres notas en la misma escala: antes, hoy y el antes visto desde hoy. */
export const antesRecordado: Figura = (c) => {
  let h = 3.6, r = 2.4;
  const s = svg(c.raiz, "Notas del primer día, de hoy y del antes recordado, del 1 al 5"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const mh = mando(g, { rotulo: "Nota de hoy", min: 1, max: 5, paso: 0.1, valor: h, formato: (v) => num(v, 1), alMover: (v) => { h = Math.round(v * 10) / 10; pinta(); } });
  const mr = mando(g, { rotulo: "Antes, recordado hoy", min: 1, max: 5, paso: 0.1, valor: r, formato: (v) => num(v, 1), alMover: (v) => { r = Math.round(v * 10) / 10; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), X = (v: number) => 14 + ((v - 1) / 4) * (W - 28), F: [string, number, string][] = [["Primer día: 3.8", 3.8, C.poblacion], [`Hoy: ${num(h, 1)}`, h, C.muestra], [`Antes, recordado hoy: ${num(r, 1)}`, r, C.estimacion]];
    s.pon(W, 206, F.map(([n, v, col], i) => txt(4, i * 58 + 17, n, { w: 600 }) + lin([X(1), i * 58 + 36], [X(5), i * 58 + 36], C.tinta, 1.8) + circ(X(v), i * 58 + 36, 10, col, filete)).join("") + [1, 2, 3, 4, 5].map((v) => txt(X(v), 200, v, { a: "middle", t: 14 })).join(""));
    cuenta(c.raiz, `= ${dato(mh, num(h, 1))} − ${dato(mr, num(r, 1))} = <b>${signo(h - r)}</b>`);
    const d = Math.round((h - 3.8) * 10) / 10, e = Math.round((h - r) * 10) / 10;
    nota.textContent = `Con la nota del primer día, el cambio es ${signo(d)}. Con el antes recordado, ${signo(e)}. ${r < 3.7 ? "Hoy se juzgan con más exigencia que el primer día." : r > 3.9 ? "Hoy creen que sabían más de lo que dijeron." : "La vara no cambió, y las dos cuentas dicen lo mismo."}`;
  };
  casos([mh, mr], [["El ejemplo", [3.6, 2.4]], ["Misma vara", [4.3, 3.8]], ["No mejoró", [2.6, 2.6]]]);
  c.dibuja(pinta);
};

/** Quien reconoce la campaña y quien la vio. */
export const evaluarCampana: Figura = (c) => {
  let R = 0.82, F = 0.21;
  const s = svg(c.raiz, "Cien personas: la vieron, dicen que sí sin verla y no la reconocen"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const mR = mando(g, { rotulo: "La reconoce, con campaña", letra: "R", min: 0.05, max: 0.95, paso: 0.01, valor: R, formato: pc, alMover: (v) => { R = dos(v); if (F > R) { F = R; mF.pon(F); } pinta(); } });
  const mF = mando(g, { rotulo: "La reconoce, sin campaña", letra: "F", min: 0, max: 0.9, paso: 0.01, valor: F, formato: pc, alMover: (v) => { F = dos(v); if (F > R) { R = F; mR.pon(R); } pinta(); } });
  const pinta = () => {
    const W = s.ancho(), v = (R - F) / (1 - F), z = (W - 8) / 20, a = Math.round(100 * v), b = Math.round(100 * R);
    s.pon(W, 5 * z + 34, [...Array(100)].map((_, i) => circ(4 + ((i % 20) + 0.5) * z, (Math.floor(i / 20) + 0.5) * z + 2, z * 0.38, i < a ? C.estimacion : i < b ? C.claro : C.poblacion, filete)).join("") + txt(4, 5 * z + 26, "100 personas de la zona con campaña", { t: 14, w: 600 }));
    cuenta(c.raiz, `= (${dato(mR, fijo(R))} − ${dato(mF, fijo(F))}) / (1 − ${dato(mF, fijo(F))}) = <b>${fijo(v)}</b>`);
    nota.textContent = `En azul oscuro, las ${a} que la vieron. ${b > a ? `En azul claro, ${b - a} que dicen reconocerla sin haberla visto. ` : ""}${F === 0 ? "Nadie dice que sí por decir, y se cree a todos." : v < 0.1 ? "Casi todo el reconocimiento es falso." : "En blanco, las que no la reconocen."}`;
  };
  casos([mR, mF], [["Burkina Faso", [0.82, 0.21]], ["Muchos sí falsos", [0.5, 0.4]], ["Sin sí falsos", [0.82, 0]]]);
  c.dibuja(pinta);
};

/** Doce referentes en dos años. */
export const incidenciaPolitica: Figura = (c) => {
  const D: [string, number[], string][] = [
    ["Primer año", [2, 2, 1, 1, 1, 0, 1, 1, 1, 0, 0, 0], "Solo dos lo mencionan sin que les pregunten, y los dos trabajan en agua."],
    ["Segundo año", [2, 2, 2, 2, 1, 1, 2, 2, 2, 1, 1, 0], "Ahora lo mencionan siete. Tres no trabajan en agua, y ahí se ve que el tema salió del sector."],
  ];
  let k = 0;
  elige(c.raiz, D.map(([t], i) => [i, t] as const), k, (v) => { k = v; pinta(); }, "Ronda");
  const s = svg(c.raiz, "Doce referentes según si mencionan el agua"), nota = dice(c.raiz);
  const pinta = () => {
    const W = s.ancho(), z = Math.min((W - 8) / 6, 84), V = D[k][1], col = [C.poblacion, C.claro, C.estimacion], n = (q: number) => V.filter((v) => v === q).length;
    const fila = (y: number, t: string, A: number[]) => txt(4, y + 16, t, { w: 600 }) + A.map((v, i) => circ(4 + (i + 0.5) * z, y + 48, 18, col[v], filete)).join("");
    s.pon(W, 254, fila(0, "Trabajan en agua", V.slice(0, 6)) + fila(84, "No trabajan en agua", V.slice(6)) + ([[2, "lo menciona sin que le pregunten"], [1, "lo conoce cuando le preguntan"], [0, "no lo conoce"]] as [number, string][]).map(([q, t], i) => circ(14, 184 + i * 28, 9, col[q], filete) + txt(32, 189 + i * 28, `${t}: ${n(q)}`, { t: 14, w: 600 })).join(""));
    nota.textContent = D[k][2];
  };
  c.dibuja(pinta);
};

/** Ocho instituciones y sus lazos. */
export const redOrganizaciones: Figura = (c) => {
  const N = ["Municipalidad", "Posta", "Comisaría", "Colegio", "Fiscalía", "Iglesia", "Emergencia", "Salud mental"], L: [number, number][] = [[0, 1], [0, 2], [0, 3], [0, 4], [0, 5], [0, 6], [1, 3], [2, 4], [5, 6]];
  let k = 0;
  elige(c.raiz, [[0, "Todas"], [1, "Sin la municipalidad"], [2, "Dos no respondieron"]] as const, k, (v) => { k = v; pinta(); }, "Red");
  const s = svg(c.raiz, "Red de ocho instituciones con los lazos entre ellas"), nota = dice(c.raiz);
  const pinta = () => {
    const W = s.ancho(), H = 292, rx = Math.min(W / 2 - 64, 190), P = N.map((_, i): P2 => (i === 0 ? [W / 2, 142] : [W / 2 + rx * Math.cos((2 * Math.PI * (i - 1)) / 7 - Math.PI / 2), 142 + 106 * Math.sin((2 * Math.PI * (i - 1)) / 7 - Math.PI / 2)]));
    const mudo = (i: number) => k === 2 && (i === 1 || i === 3), ve = L.filter(([a, b]) => !(k === 1 && a === 0) && !(mudo(a) && mudo(b)));
    s.pon(W, H, ve.map(([a, b]) => lin(P[a], P[b], C.tinta, 3)).join("") + (k === 2 ? lin(P[1], P[3], C.tinta, 2.4, 'stroke-dasharray="4 6"') : "") + N.map((t, i) => (k === 1 && i === 0 ? "" : circ(P[i][0], P[i][1], 11, mudo(i) ? C.poblacion : i === 0 ? C.estimacion : C.muestra, filete) + txt(P[i][0], P[i][1] + 28, t, { a: "middle", t: 14, w: 600, halo: "#fff" }))).join(""));
    const mas = Math.max(...N.map((_, i) => ve.filter((l) => l.includes(i)).length));
    cuenta(c.raiz, `= ${mas} / ${ve.length} = <b>${fijo(mas / ve.length)}</b>`);
    nota.textContent = ["Seis de los nueve lazos llegan a la municipalidad. Salud mental no trabaja con nadie.", "Sin ella quedan tres parejas sueltas. La mesa depende de quien la convoca.", "La posta y el colegio no respondieron. De esa pareja, con línea punteada, no se sabe nada. Las demás se conocen por la otra parte."][k];
  };
  c.dibuja(pinta);
};

/** Lo que sigue en pie con los años. */
export const despuesProyecto: Figura = (c) => {
  let r = 0.9, t = 5;
  const s = svg(c.raiz, "Parte que sigue funcionando según los años desde el cierre"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const mr = mando(g, { rotulo: "Pasa de un año al otro", min: 0.3, max: 1, paso: 0.05, valor: r, formato: pc, alMover: (v) => { r = dos(v); pinta(); } });
  const mt = mando(g, { rotulo: "Años", min: 0, max: 10, paso: 1, valor: t, alMover: (v) => { t = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), H = 206, z = (W - 56) / 11, Y = (v: number) => H - 42 - v * (H - 62), q = r ** t;
    s.pon(W, H, [0, 0.5, 1].map((v) => lin([48, Y(v)], [W - 8, Y(v)], C.tinta, v ? 0.8 : 1.8, v ? 'stroke-dasharray="3 6"' : "") + txt(42, Y(v) + 5, pc(v), { a: "end", t: 14 })).join("") + [...Array(11)].map((_, i) => rec(50 + i * z, Y(r ** i), z - 5, Y(0) - Y(r ** i), i === t ? C.estimacion : i < t ? C.muestra : C.poblacion, filete) + txt(50 + i * z + (z - 5) / 2, H - 22, i, { a: "middle", t: 14 })).join("") + txt(48 + (W - 56) / 2, H - 4, "años desde el cierre", { a: "middle", t: 14 }));
    cuenta(c.raiz, `= ${dato(mr, fijo(r))}<sup>${dato(mt, t)}</sup> = <b>${fijo(q)}</b>`);
    nota.textContent = t === 0 ? "El día del cierre funciona todo. Es el dato que suele ir en el informe." : `De 100 comités, siguen ${Math.round(100 * q)} a ${t === 1 ? "un año" : `los ${t} años`} del cierre. ${q < 0.5 ? "Se perdió más de la mitad." : r === 1 ? "No se pierde ninguno, y eso casi nunca pasa." : "Cada año se pierde un poco menos que el anterior, porque quedan menos."}`;
  };
  casos([mr, mt], [["El ejemplo", [0.9, 5]], ["Sin quien repare", [0.6, 3]], ["Al cierre", [0.9, 0]]]);
  c.dibuja(pinta);
};

/** Un promedio y los dos efectos que esconde. */
export const enfoqueGenero: Figura = (c) => {
  let m = -20, h = 220;
  const s = svg(c.raiz, "Efecto en mujeres, en hombres y en promedio"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const mm = mando(g, { rotulo: "Efecto en las mujeres, en soles", min: -100, max: 300, paso: 10, valor: m, formato: (v) => signo(v, 0), alMover: (v) => { m = v; pinta(); } });
  const mh = mando(g, { rotulo: "Efecto en los hombres, en soles", min: -100, max: 300, paso: 10, valor: h, formato: (v) => signo(v, 0), alMover: (v) => { h = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), X = (v: number) => 6 + ((v + 100) / 400) * (W - 12), p = 0.5 * m + 0.5 * h, F: [string, number, string][] = [["Mujeres", m, C.muestra], ["Hombres", h, C.muestra], ["Promedio", p, C.estimacion]];
    s.pon(W, 178, F.map(([n, v, col], i) => txt(4, i * 58 + 17, `${n}: ${signo(v, 0)}`, { w: 600 }) + rec(X(Math.min(0, v)), i * 58 + 25, Math.abs(X(v) - X(0)), 24, col, filete)).join("") + [0, 1, 2].map((i) => lin([X(0), i * 58 + 21], [X(0), i * 58 + 54], C.tinta, 3)).join(""));
    cuenta(c.raiz, `= 0.5 × ${cn(dato(mm, signo(m, 0)), m)} + 0.5 × ${cn(dato(mh, signo(h, 0)), h)} = <b>${signo(p, 0)}</b>`);
    const d = Math.abs(m - h);
    nota.textContent = `El informe diría ${signo(p, 0)} soles. ${m < 0 && h > 0 ? "No diría que las mujeres perdieron." : h < 0 && m > 0 ? "No diría que los hombres perdieron." : d >= 60 ? `No diría que entre unos y otras hay ${d} soles de diferencia.` : "Aquí el promedio describe bien a los dos."}`;
  };
  casos([mm, mh], [["Riego", [-20, 220]], ["Crédito", [60, 180]], ["Parejo", [100, 110]]]);
  c.dibuja(pinta);
};

/** Las etapas y qué puede decidir la gente en cada una. */
export const evaluacionParticipativa: Figura = (c) => {
  const D: [string, string[], string, string][] = [["Preguntas", ["Qué importa saber", "Qué falta en la lista"], "El equipo revisa que se puedan responder", "Aquí aparecen los problemas que el contrato no nombra."], ["Muestra", ["Qué barrios se olvidan", "Quién ya no viene"], "El sorteo lo hace el equipo", "La gente dice quién falta en la lista. El azar elige."], ["Datos", ["Cómo decir cada pregunta", "Qué hora es buena"], "Encuesta alguien de fuera, si el tema es delicado", "Frente a un vecino se contesta otra cosa."], ["Resultados", ["Por qué salió así", "Qué está mal contado"], "El equipo contrasta con los datos", "Si solo se abre una etapa, suele rendir más esta."], ["Uso", ["Qué se cambia primero", "Quién lo hará"], "El equipo anota los acuerdos", "Sin esta etapa, la gente no vuelve a la siguiente evaluación."]];
  let k = 3;
  elige(c.raiz, D.map(([t], i) => [i, t] as const), k, (v) => { k = v; pinta(); }, "Etapa");
  const s = svg(c.raiz, "Lo que decide la gente en la etapa elegida"), nota = dice(c.raiz);
  const pinta = () => {
    const W = s.ancho(), z = (W - 8) / 5, [, G, e, n] = D[k];
    s.pon(W, 176, lin([4 + z / 2, 16], [4 + 4.5 * z, 16], C.tinta, 4) + D.map((_, i) => circ(4 + (i + 0.5) * z, 16, 10, i === k ? C.estimacion : C.poblacion, filete)).join("") + rec(4, 40, W - 8, 82, C.poblacion, filete) + txt(16, 62, "La gente decide", { t: 14, w: 700 }) + G.map((t, i) => txt(16, 86 + i * 22, t, { w: 600 })).join("") + txt(4, 146, "El equipo", { t: 14, w: 700 }) + txt(4, 168, e.replace(/^El equipo /, "").replace(/^./, (x) => x.toUpperCase()), { t: W < 380 ? 13 : 15 }));
    nota.textContent = n;
  };
  c.dibuja(pinta);
};

/** Tres riesgos, ordenados por notas y por soles. */
export const matrizRiesgos: Figura = (c) => {
  let p = 0.1, k = 0;
  const s = svg(c.raiz, "Tres riesgos ordenados por puntaje o por pérdida esperada");
  elige(c.raiz, [[0, "Por puntaje"], [1, "Por soles"]] as const, k, (v) => { k = v; pinta(); }, "Orden");
  const nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const mp = mando(g, { rotulo: "Probabilidad de la filtración", letra: "p", min: 0.02, max: 0.9, paso: 0.02, valor: p, formato: pc, alMover: (v) => { p = dos(v); pinta(); } });
  const pinta = () => {
    const W = s.ancho(), nivel = Math.min(5, Math.max(1, Math.ceil(p / 0.2 - 1e-9))), R: [string, number, number][] = [["Se pierden tabletas", 8, 7000], ["Cambia el ministro", 8, 300000], ["Se filtra la base", nivel * 4, p * 1e6]], O = [...R].sort((a, b) => b[1 + k] as number - (a[1 + k] as number)), tope = Math.max(...R.map((x) => x[1 + k] as number));
    s.pon(W, 3 * 56, escalera(W, O.map((x) => [`${x[0]}: ${k ? `${miles(x[2])} soles` : `${x[1]} puntos`}`, x[1 + k] as number]), tope, (i) => (O[i][0] === "Se filtra la base" ? C.estimacion : C.muestra), false));
    cuenta(c.raiz, `= ${dato(mp, fijo(p))} × 1000000 = <b>${miles(p * 1e6)}</b>`);
    const v = (p * 1e6) / 7000;
    nota.textContent = k ? `La filtración cuesta en promedio ${num(v, v < 10 ? 1 : 0)} veces lo que las tabletas.` : `La filtración tiene ${nivel * 4} puntos y las tabletas, 8. ${nivel < 2 ? "Con notas parece el menor de los tres." : nivel === 2 ? "Con notas, los tres empatan." : "Con notas ya va primera."} En soles pesa ${num(v, v < 10 ? 1 : 0)} veces lo que las tabletas.`;
  };
  c.dibuja(pinta);
};

/** Tres formas de entregar 40 dólares. */
export const dineroEspecie: Figura = (c) => {
  const D: [string, number, number, string][] = [["Alimentos", 58.22, 21, "Es la que más sube las calorías y la que más cuesta entregar."], ["Vale", 43.27, 18, "Es la que más mejora la variedad de la comida, y cuesta casi lo mismo que el efectivo."], ["Efectivo", 42.99, 12, "Es la más barata de entregar y la que prefieren seguir recibiendo."]];
  let k = 0;
  elige(c.raiz, D.map(([t], i) => [i, t] as const), k, (v) => { k = v; pinta(); }, "Forma");
  const s = svg(c.raiz, "Costo de entregar 40 dólares y aumento de calorías"), nota = dice(c.raiz);
  const pinta = () => {
    const W = s.ancho(), z = (W - 8) / 60, [, t, q, n] = D[k];
    s.pon(W, 128, txt(4, 17, `Cuesta ${fijo(t)} dólares entregar 40`, { w: 600 }) + rec(4, 25, t * z, 28, C.poblacion, filete) + rec(4, 25, 40 * z, 28, C.estimacion, filete) + txt(4, 87, `Calorías por persona: ${q} % más`, { w: 600 }) + rec(4, 95, (q / 25) * (W - 8), 28, C.muestra, filete));
    cuenta(c.raiz, `= 40 / ${fijo(t)} = <b>${fijo(40 / t)}</b>`);
    nota.textContent = `En azul, lo que recibe la familia. En blanco, lo que se gasta en dárselo. ${n}`;
  };
  c.dibuja(pinta);
};

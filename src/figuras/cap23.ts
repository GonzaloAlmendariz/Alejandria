import { fijo, num } from "../comun/numeros";
import { C, casos, circ, cuenta, dato, dice, el, elige, filete, lin, mando, rec, svg, txt, type Figura } from "./kit";
import { conNotas, parte } from "./notas";

const pc = (v: number) => `${num(v, 0)} %`;
/** Un texto partido en renglones, que empieza en `y`. */
const parrafo = (x: number, y: number, t: string, ancho: number, o: Parameters<typeof txt>[3] = {}) => parte(t, Math.max(8, Math.floor(ancho / 7.8))).map((l, i) => txt(x, y + i * 19, l, o)).join("");

/** Cien personas y tres pasos: en cada uno se queda una parte. */
export const teoriaCambio: Figura = (c) => {
  const p = [80, 50, 60], n = ["Reciben", "Usan", "Mejoran"], s = svg(c.raiz, "Personas que quedan después de cada paso"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const ms = n.map((t, i) => mando(g, { rotulo: i ? `${t}, de quienes ${i === 1 ? "reciben" : "usan"}` : `${t}, del total`, letra: `p_${i + 1}`, min: 10, max: 100, paso: 5, valor: p[i], formato: pc, alMover: (v) => { p[i] = v; pinta(); } }));
  const pinta = () => {
    const W = s.ancho(), col = 25, izq = W > 520 ? 92 : 0, u = Math.min(20, (W - izq - 4) / col), alto = 4 * u + (izq ? 22 : 40), quedan = p.reduce<number[]>((a, v) => [...a, (a.at(-1)! * v) / 100], [100]), H = 4 * alto;
    const filas = quedan.map((q, k) => {
      const y = k * alto + (izq ? 4 : 24), nombre = ["Población", ...n][k];
      return (izq ? txt(0, y + 16, nombre, { w: 600 }) + txt(0, y + 38, num(q, 0), { t: 20, lectura: true }) : txt(0, y - 7, `${nombre}: ${num(q, 0)}`, { w: 600 })) + [...Array(100).keys()].map((i) => circ(izq + ((i % col) + 0.5) * u, y + (Math.floor(i / col) + 0.5) * u, u * 0.36, i < Math.round(q) ? (k === 3 ? C.estimacion : C.muestra) : C.poblacion, i < Math.round(q) ? "" : 'stroke="#15171b" stroke-width="1.2"')).join("");
    }).join("");
    cuenta(c.raiz, `= ${ms.map((m, i) => dato(m, fijo(p[i] / 100))).join(" × ")} = <b>${fijo((p[0] * p[1] * p[2]) / 1e6, 4)}</b>`);
    const fin = quedan[3], y3 = 3 * alto + (izq ? 4 : 24), N = conNotas(W, H, filas, { abajo: [{ q: [izq + Math.min(col - 0.5, Math.max(1, Math.min(fin, 25) / 2)) * u, y3 + Math.ceil(Math.min(100, Math.max(1, fin)) / col) * u + 2], t: "llegan hasta el final" }] });
    s.pon(N.W, N.H, N.s);
    const gana = p.map((v) => (fin * 100) / v), mejor = gana.indexOf(Math.max(...gana));
    nota.textContent = `De cada 100 personas, ${num(fin, 0)} llegan al resultado. ${p[mejor] < 100 ? `El paso donde más se pierde es "${n[mejor].toLowerCase()}": si se cumpliera por completo, llegarían ${num(gana[mejor], 0)}.` : "Todos los pasos se cumplen por completo."}`;
  };
  casos(ms, [["Falla la entrega", [20, 80, 80]], ["Falla el uso", [90, 20, 80]], ["Falla la idea", [90, 90, 10]]]);
  c.dibuja(pinta);
};

/** La matriz de cuatro filas, leída por filas o en zigzag. */
export const marcoLogico: Figura = (c) => {
  const F = [["Fin", "Menos anemia en la región", "% de niños con anemia", "Encuesta nacional", ""], ["Propósito", "Niños que consumen hierro", "% que lo consume cada semana", "Encuesta a hogares", "El suplemento basta sin otros cambios"], ["Componentes", "Suplementos entregados", "% de hogares con entrega", "Registro de entregas", "Las familias lo aceptan"], ["Actividades", "Comprar y distribuir", "Presupuesto ejecutado", "Informe contable", "Las vías están abiertas"]];
  let como: string = "vertical", k = 3;
  elige(c.raiz, [["vertical", "Lectura vertical"], ["horizontal", "Lectura horizontal"]], como, (v) => { como = v; pinta(); }, "Lectura");
  const e = elige(c.raiz, F.map((_, i) => [3 - i, F[3 - i][0]] as [number, string]), k, (v) => { k = v; pinta(); }, "Nivel");
  const s = svg(c.raiz, "Matriz de marco lógico de un proyecto inventado"), nota = dice(c.raiz);
  const pinta = () => {
    e.pinta(k);
    const W = s.ancho(), an = W >= 640, cols = an ? [0, 1, 2, 3, 4] : como === "vertical" ? [0, 1, 4] : [1, 2, 3], filas = an || como === "vertical" ? F : [F[k]], w = W / cols.length, A = an ? 84 : 118, H = 30 + filas.length * A, T = ["Nivel", an || como === "vertical" ? "Resumen" : F[k][0], "Indicador", "Verificación", "Supuesto"];
    const activa = (i: number, j: number) => (como === "horizontal" ? i === k && j > 0 && j < 4 : (i === k && (j === 1 || j === 4)) || (i === k - 1 && j === 1));
    const celdas = filas.map((f, i) => cols.map((j, q) => { const on = activa(F.indexOf(f), j), t = f[j] || (j === 4 ? "Nada más arriba" : ""); return rec(q * w + 1, 30 + i * A, w - 3, A - 3, on ? (j === 4 ? C.muestra : C.estimacion) : C.poblacion, filete) + parrafo(q * w + 9, 30 + i * A + 22, t, w - 18, { t: 14, w: j ? 500 : 600, color: on ? "#fff" : C.tinta }); }).join("")).join("");
    s.pon(W, H, cols.map((j, q) => txt(q * w + 2, 18, T[j], { w: 600, t: an ? 15 : 14 })).join("") + celdas);
    const f = F[k], sube = F[k - 1];
    nota.textContent = como === "horizontal" ? `${f[0]}: "${f[1]}" se comprueba con "${f[2]}", que sale de "${f[3]}".` : sube ? `Si se logra "${f[1]}" y se cumple el supuesto "${f[4]}", se pasa a "${sube[1]}".` : "El fin depende también de otros proyectos. Este solo aporta una parte.";
  };
  c.dibuja(pinta);
};

/** Las mismas personas atendidas, sobre tres totales. */
export const indicadores: Figura = (c) => {
  let a = 1900;
  const T: [string, number][] = [["Personas inscritas", 2400], ["Meta del programa", 2000], ["Personas que lo necesitan", 8000]], s = svg(c.raiz, "Cobertura de un programa según el total elegido"), nota = dice(c.raiz);
  const m = mando(c.raiz, { rotulo: "Personas atendidas", min: 200, max: 2400, paso: 100, valor: a, alMover: (v) => { a = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), k = (W - 4) / 8000, A = 74, H = 3 * A;
    const N = conNotas(W, H, T.map(([t, n], i) => { const y = i * A, r = Math.round((100 * a) / n); return txt(0, y + 16, `${t}: ${n}`, { w: 600 }) + rec(2, y + 25, n * k, 32, C.poblacion, filete) + rec(2, y + 25, Math.min(a, n) * k, 32, C.muestra) + (a > n ? rec(2 + n * k, y + 25, (a - n) * k, 32, C.claro, filete) : "") + txt(i < 2 ? Math.max(n, a) * k + 12 : W - 8, y + 48, `${r} %`, { t: 20, lectura: true, w: 600, a: i < 2 ? "start" : "end" }); }).join(""), { abajo: [{ q: [Math.max(8, (a * k) / 2), H - 15], t: "en negro, los mismos atendidos" }] });
    s.pon(N.W, N.H, N.s);
    const [x, y, z] = T.map(([, n]) => Math.round((100 * a) / n));
    nota.textContent = `Son ${a} personas en las tres barras. El programa puede decir que atendió al ${x} % de los inscritos, que cumplió el ${y} % de su meta o que cubre al ${z} % de quienes lo necesitan.`;
  };
  casos([m], [["Meta casi cumplida", [1900]], ["Meta superada", [2300]]]);
  c.dibuja(pinta);
};

/** Cada criterio mira una parte distinta de la cadena. */
export const criteriosEvaluacion: Figura = (c) => {
  const P = ["Problema", "Dinero", "Servicio", "Objetivo", "Cambio de fondo", "Años después"], K: [string, string, number[], string][] = [
    ["pert", "Pertinencia", [0, 2], "Compara lo que se ofrece con el problema. No necesita esperar resultados."],
    ["cohe", "Coherencia", [2], "Compara el servicio con lo que ya hacen otros en el mismo lugar."],
    ["efic", "Eficacia", [2, 3], "Mira si lo entregado alcanzó el objetivo escrito, y en qué grupos."],
    ["efin", "Eficiencia", [1, 3], "Compara lo gastado con lo logrado, y con otras maneras de lograrlo."],
    ["impa", "Impacto", [2, 4], "Pregunta qué cambió gracias al servicio. Es la única que siempre necesita un contrafactual."],
    ["sost", "Sostenibilidad", [4, 5], "Pregunta si el cambio seguirá cuando se acabe el dinero."],
  ];
  let q = "impa";
  elige(c.raiz, K.map((k) => [k[0], k[1]] as [string, string]), q, (v) => { q = v; pinta(); }, "Criterio");
  const s = svg(c.raiz, "Partes de un programa que mira cada criterio"), nota = dice(c.raiz);
  const pinta = () => {
    const W = s.ancho(), an = W >= 640, cols = an ? 6 : 2, w = W / cols, A = 84, G = 26, H = an ? A : 3 * A + 2 * G, [, , usa, d] = K.find((k) => k[0] === q)!;
    const lugar = (i: number) => [(i % cols) * w, Math.floor(i / cols) * (A + G)], caja = P.map((t, i) => { const [x, y] = lugar(i), on = usa.includes(i); return rec(x + 2, y + 2, w - 18, A - 4, on ? C.estimacion : C.poblacion, filete) + parrafo(x + 11, y + 26, t, w - 34, { w: 600, color: on ? "#fff" : C.tinta }) + ((i + 1) % cols && i < 5 ? lin([x + w - 16, y + A / 2], [x + w + 2, y + A / 2], C.tinta, 3) : ""); }).join("");
    s.pon(W, H, caja); nota.textContent = d;
  };
  c.dibuja(pinta);
};

/** El antes y después contra la comparación de cambios. */
export const lineaBase: Figura = (c) => {
  let igual = 50, efecto = 30, ver = "todo";
  elige(c.raiz, [["sin", "Solo participantes"], ["todo", "Con grupo de comparación"]], ver, (v) => { ver = v; pinta(); });
  const s = svg(c.raiz, "Ingreso antes y después del programa"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Cambio que habría ocurrido igual, en soles", min: -60, max: 100, paso: 10, valor: igual, formato: (v) => num(v), alMover: (v) => { igual = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Efecto del programa, en soles", min: 0, max: 80, paso: 10, valor: efecto, formato: (v) => num(v), alMover: (v) => { efecto = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), H = 270, x0 = 44, x1 = W - 70, Y = (v: number) => H - 40 - ((v - 820) / 280) * (H - 60), t = [900, 900 + igual + efecto], k = [880, 880 + igual], otro = ver === "todo";
    const d = lin([x0, 6], [x0, H - 28], C.tinta, 1.6) + lin([x1, 6], [x1, H - 28], C.tinta, 1.6) + txt(x0, H - 8, "antes", { a: "middle" }) + txt(x1, H - 8, "después", { a: "middle" })
      + (otro ? lin([x0, Y(k[0])], [x1, Y(k[1])], C.tinta, 3, 'stroke-dasharray="3 6"') + circ(x0, Y(k[0]), 7, C.poblacion, filete) + circ(x1, Y(k[1]), 7, C.poblacion, filete) + lin([x0, Y(900)], [x1, Y(900 + igual)], C.estimacion, 3, 'stroke-dasharray="8 7"') : "")
      + (otro && efecto ? lin([x1 + 16, Y(t[1])], [x1 + 16, Y(900 + igual)], C.estimacion, 7) + txt(x1 + 24, (Y(t[1]) + Y(900 + igual)) / 2 + 6, num(efecto), { w: 600, t: 18, lectura: true, color: C.estimacion }) : "")
      + lin([x0, Y(t[0])], [x1, Y(t[1])], C.muestra, 5) + circ(x0, Y(t[0]), 7, C.muestra) + circ(x1, Y(t[1]), 7, C.muestra);
    const N = conNotas(W, H, d, { arriba: [{ q: [x0 + (x1 - x0) * 0.45, Y(900 + (igual + efecto) * 0.45)], t: "los participantes" }], ...(otro && { abajo: [{ q: [x0 + (x1 - x0) * 0.3, Y(880 + igual * 0.3)], t: "el grupo de comparación" }] }) });
    s.pon(N.W, N.H, N.s);
    nota.textContent = otro ? `Los participantes cambian ${num(igual + efecto)} soles y el otro grupo, ${num(igual)}. La resta da ${num(efecto)}, el efecto. La línea azul cortada muestra a los participantes sin el programa, si habrían cambiado igual que los demás.` : `El ingreso cambió ${num(igual + efecto)} soles. Con estos datos no se sabe qué parte es del programa.`;
  };
  casos([m1, m2], [["Buen año sin efecto", [80, 0]], ["Mal año con efecto", [-40, 40]]]);
  c.dibuja(pinta);
};

/** Cobertura por efecto, contra lo que la encuesta puede ver. */
export const evaluabilidad: Figura = (c) => {
  let p = 30, e = 10, n = 800;
  const s = svg(c.raiz, "Diferencia esperada en el promedio y efecto mínimo detectable"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const m1 = mando(g, { rotulo: "Participación", min: 5, max: 100, paso: 5, valor: p, formato: pc, alMover: (v) => { p = v; pinta(); } });
  const m2 = mando(g, { rotulo: "Efecto en quien participa, en puntos", min: 1, max: 20, paso: 1, valor: e, alMover: (v) => { e = v; pinta(); } });
  const m3 = mando(g, { rotulo: "Personas encuestadas", min: 200, max: 6000, paso: 200, valor: n, alMover: (v) => { n = v; pinta(); } });
  const pinta = () => {
    const W = s.ancho(), itt = (p * e) / 100, emd = (2.8 * 50 * 2) / Math.sqrt(n), k = (W - 60) / 20, H = 196, si = itt >= emd;
    const N = conNotas(W, H, txt(0, 16, "Efecto en quien participa", { w: 600 }) + rec(2, 24, e * k, 30, C.poblacion, filete) + txt(e * k + 12, 46, num(e), { t: 19, lectura: true }) + txt(0, 86, "Diferencia esperada en el promedio", { w: 600 }) + rec(2, 94, Math.max(2, itt * k), 30, C.estimacion) + txt(itt * k + 12, 116, num(itt, 1), { t: 19, lectura: true }) + txt(0, 156, "Efecto mínimo detectable", { w: 600 }) + rec(2, 164, Math.min(emd, 20) * k, 30, C.muestra) + txt(Math.min(emd, 20) * k + 12, 186, num(emd, 1), { t: 19, lectura: true }), { abajo: [{ q: [Math.min(emd, 20) * k * 0.6, 196], t: si ? "la barra azul la alcanza" : "la barra azul no la alcanza" }] });
    s.pon(N.W, N.H, N.s);
    nota.textContent = si ? `El promedio subiría ${num(itt, 1)} puntos y la encuesta detecta desde ${num(emd, 1)}. Se puede evaluar así.` : `El promedio subiría ${num(itt, 1)} puntos y la encuesta detecta desde ${num(emd, 1)}. Harían falta unas ${Math.ceil((n * (emd / itt) ** 2) / 100) * 100} encuestas, o más participación.`;
  };
  casos([m1, m2, m3], [["Poca participación", [15, 10, 2000]], ["Muestra chica", [80, 10, 400]], ["Se puede evaluar", [80, 10, 2000]]]);
  c.dibuja(pinta);
};

/** Una pregunta por fila: qué le falta para poder responderse. */
export const terminosReferencia: Figura = (c) => {
  const P: [string, string, string[], string][] = [
    ["impacto", "Impacto en el ingreso", ["Ingreso mensual", "Encuesta propia", "", "6 meses"], "Falta el método: no hay grupo de comparación. Tal como está, la pregunta no se puede responder."],
    ["region", "Cobertura por región", ["% atendido", "1200 encuestas", "Proporción por región", "3 meses"], "Con 200 encuestas por región, el margen es de ±6.9 puntos en cada una. Hay que decirlo o pedir más muestra."],
    ["entrega", "Calidad de la entrega", ["Días de demora", "Registro del programa", "Promedio y casos extremos", "1 mes"], "La fila está completa: hay indicador, dato, método y plazo."],
    ["uso", "Uso de los materiales", ["% que los usa", "", "Proporción", "3 meses"], "Falta la fuente. El programa registra las entregas, no el uso: hay que observarlo o preguntarlo."],
  ], T = ["Indicador", "Fuente", "Método", "Plazo"];
  let q = "impacto";
  elige(c.raiz, P.map((p) => [p[0], p[1]] as [string, string]), q, (v) => { q = v; pinta(); }, "Pregunta de la evaluación");
  const s = svg(c.raiz, "Una fila de la matriz de evaluación"), nota = dice(c.raiz);
  const pinta = () => {
    const W = s.ancho(), cols = W >= 560 ? 4 : 2, w = W / cols, A = 116, f = P.find((p) => p[0] === q)!;
    s.pon(W, (4 / cols) * A, T.map((t, i) => { const x = (i % cols) * w, y = Math.floor(i / cols) * A, v = f[2][i]; return txt(x + 2, y + 17, t, { w: 600 }) + rec(x + 2, y + 26, w - 12, A - 38, v ? C.poblacion : C.muestra, filete) + parrafo(x + 12, y + 50, v || "Falta", w - 34, { w: v ? 500 : 600, color: v ? C.tinta : "#fff" }); }).join(""));
    nota.textContent = f[3];
  };
  c.dibuja(pinta);
};

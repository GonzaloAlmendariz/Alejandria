import { num, suma } from "../comun/numeros";
import { C, casos, circ, dice, elige, el, filete, lin, mando, rec, svg, txt, type Figura } from "./kit";
import { conNotas } from "./notas";

const CORTADA = 'stroke-dasharray="7 6"', BORDE = 'stroke="#fff" stroke-width="1.5"';

/** Barras con su nombre a la izquierda y su número a la derecha. */
const barras = (W: number, y0: number, izq: number, alto: number, filas: { n: string; v: number; r: string; color: string }[], mayor: number) =>
  filas.map((f, i) => { const y = y0 + i * alto, w = Math.max(0, (f.v / mayor) * (W - izq - 66)); return txt(izq - 8, y + alto / 2 + 4, f.n, { a: "end", t: 15 }) + (w ? rec(izq, y + 4, w, alto - 10, f.color, filete) : "") + txt(izq + w + 8, y + alto / 2 + 4, f.r, { t: 15, w: 600 }); }).join("") + lin([izq, y0], [izq, y0 + filas.length * alto]);

/** Las mismas menciones entre personas o entre menciones, y dos códigos juntos. */
export const variasMenciones: Figura = (c) => {
  const M: [string, number][] = [["Agua", 90], ["Seguridad", 70], ["Pistas", 60], ["Limpieza", 40]];
  let que = "personas";
  const s = svg(c.raiz, "Problemas del barrio que mencionaron doscientas personas"), nota = dice(c.raiz);
  elige(c.raiz, [["personas", "Entre personas"], ["menciones", "Entre menciones"], ["juntas", "Agua o limpieza"]] as const, que, (v) => { que = v; m.caja.hidden = v !== "juntas"; pinta(); }, "Cuenta");
  const m = mando(c.raiz, { rotulo: "Personas que dijeron las dos", min: 0, max: 40, paso: 5, valor: 15, alMover: () => pinta() });
  m.caja.hidden = true;
  const pinta = () => {
    const W = s.ancho(), izq = 84, base = que === "menciones" ? 260 : 200, H = que === "juntas" ? 196 : 230;
    let dentro = "";
    if (que === "juntas") {
      const x = m.valor(), u = (W - 8) / 140, X = (v: number) => 4 + v * u, junta = 130 - x;
      dentro = txt(4, 16, "Personas que dijeron cada cosa", { t: 14 }) + rec(X(0), 28, 90 * u, 44, C.estimacion, filete) + txt(X(0) + 10, 56, "agua: 90", { t: 15, w: 600, color: "#fff" }) + rec(X(90 - x), 78, 40 * u, 44, C.muestra, filete) + txt(X(90 - x) + 20 * u, 106, "40", { a: "middle", t: 15, w: 600, color: "#fff" }) + txt(X(90 - x) - 8, 106, "limpieza", { a: "end", t: 15 }) + lin([X(0), 142], [X(junta), 142], C.tinta, 4) + lin([X(0), 134], [X(0), 150], C.tinta, 3) + lin([X(junta), 134], [X(junta), 150], C.tinta, 3) + txt(X(0), 176, `Al menos una: ${junta} de 200`, { t: 15, w: 600 });
      nota.textContent = x ? `El ${num(junta / 2, 1)} % dijo al menos una. Sumar 45 y 20 daría 65 %, porque cuenta dos veces a ${x} personas.` : "Nadie dijo las dos cosas. Solo en este caso se pueden sumar: 45 + 20 = 65 %.";
    } else {
      dentro = txt(0, 16, que === "personas" ? "Dividido entre 200 personas" : "Dividido entre 260 menciones", { t: 14 }) + barras(W, 28, izq, 40, M.map(([n, v]) => ({ n, v: (100 * v) / base, r: `${num((100 * v) / base, 1)} %`, color: C.estimacion })), 45) + txt(izq, 212, `Suma: ${que === "personas" ? 130 : 100} %`, { t: 15, w: 600 });
      nota.textContent = que === "personas" ? "El 45 % de las personas mencionó el agua. La suma pasa de 100 porque cada una dio 1.3 respuestas en promedio." : "El agua es el 34.6 % de las menciones. Suma 100, y cuesta explicar qué significa para una persona.";
    }
    const N = conNotas(W, H, dentro, {});
    s.pon(W, N.H, N.s);
  };
  c.dibuja(pinta);
};

/** Diez respuestas contadas después de cada paso de limpieza. */
export const contarPalabras: Figura = (c) => {
  const R = ["No hay agua y los robos siguen", "El agua llega sucia, el agua huele", "Roban en la noche y no hay luz", "Falta agua, falta luz, falta todo", "Me robaron en la esquina", "No hay postes en la calle", "El agua de la tubería, agua marrón, agua mala", "Robo tras robo y nadie viene", "La calle no tiene luz", "Hay que esperar en la posta"];
  const VACIAS = new Set("no hay y los el la en de me que tras con del las".split(" ")), RAIZ: Record<string, string> = { robos: "robar", roban: "robar", robaron: "robar", robo: "robar" };
  let paso = "nada", como = "veces";
  const s = svg(c.raiz, "Palabras más frecuentes en diez respuestas"), nota = dice(c.raiz);
  elige(c.raiz, [["nada", "Sin limpiar"], ["vacias", "Sin palabras vacías"], ["raiz", "Y variantes juntas"]] as const, paso, (v) => { paso = v; pinta(); }, "Limpieza");
  elige(c.raiz, [["veces", "Veces"], ["personas", "Personas"]] as const, como, (v) => { como = v; pinta(); }, "Se cuentan");
  const pinta = () => {
    const cuenta = new Map<string, number>();
    R.forEach((r) => { let p = r.toLowerCase().match(/[a-záéíóúñ]+/g) ?? []; if (paso !== "nada") p = p.filter((w) => !VACIAS.has(w)) as typeof p; const q = paso === "raiz" ? p.map((w) => RAIZ[w] ?? w) : [...p]; (como === "personas" ? [...new Set(q)] : q).forEach((w) => cuenta.set(w, (cuenta.get(w) ?? 0) + 1)); });
    const top = [...cuenta].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], "es")).slice(0, 6), W = s.ancho(), H = 232;
    const N = conNotas(W, H, txt(0, 16, "Diez respuestas sobre el barrio", { t: 14 }) + barras(W, 28, 74, 33, top.map(([n, v]) => ({ n, v, r: `${v}`, color: n === "agua" || n === "robar" ? C.estimacion : C.muestra })), 9), {});
    s.pon(W, N.H, N.s);
    const a = cuenta.get("agua") ?? 0, b = cuenta.get("robar") ?? 0;
    nota.textContent = paso === "nada" ? "Arriba quedan palabras que no dicen de qué se habla." : paso === "vacias" ? `Ya se ve el agua, con ${a}. Los robos no aparecen juntos: "robo", "robos" y "roban" cuentan por separado. Y se perdió el "no" de "no hay agua".` : como === "veces" ? `El agua parece el tema principal, ${a} contra ${b}. Pero dos personas la repitieron.` : `Contando personas, el agua y los robos empatan: ${a} y ${b} de 10.`;
  };
  c.dibuja(pinta);
};

/** Palabras de cuatro grupos, ordenadas por frecuencia o por tf-idf. */
export const tfIdf: Figura = (c) => {
  const G = ["Norte", "Lima", "Sierra", "Selva"], P: Record<string, number[]> = { agua: [20, 22, 18, 24], gente: [15, 12, 16, 14], posta: [0, 0, 9, 12], creciente: [0, 0, 0, 6], helada: [0, 0, 11, 0], cisterna: [3, 10, 0, 0], cola: [0, 8, 0, 0], pesca: [9, 0, 0, 0] };
  let g = "3", que = "tf";
  const s = svg(c.raiz, "Palabras de cuatro grupos focales"), nota = dice(c.raiz);
  elige(c.raiz, G.map((n, i) => [`${i}`, n] as const), g, (v) => { g = v; pinta(); }, "Grupo focal");
  elige(c.raiz, [["tf", "Más usadas"], ["tfidf", "Más propias"]] as const, que, (v) => { que = v; pinta(); }, "Orden");
  const pinta = () => {
    const i = +g, tf = que === "tf", F = Object.entries(P).filter(([, v]) => v[i]).map(([n, v]) => { const k = v.filter(Boolean).length; return { n, k, v: (v[i] / 300) * (tf ? 1 : Math.log(4 / k)) }; }).sort((a, b) => b.v - a.v || a.k - b.k), W = s.ancho(), H = 200;
    const N = conNotas(W, H, txt(0, 16, tf ? "Veces por cada 100 palabras" : "Frecuencia por rareza, por 100", { t: 14 }) + barras(W, 28, 78, 40, F.map((f) => ({ n: f.n, v: f.v, r: num(100 * f.v, 1), color: f.k === 4 ? C.muestra : C.estimacion })), tf ? 0.08 : 0.052), {});
    s.pon(W, N.H, N.s);
    nota.textContent = tf ? `En los cuatro grupos la primera es "agua". No dice qué tiene de propio ${G[i] === "Lima" ? "Lima" : `el grupo ${G[i] === "Norte" ? "del norte" : `de la ${G[i].toLowerCase()}`}`}.` : `"Agua" y "gente" están en los cuatro grupos y bajan a cero. Sube${F.filter((f) => f.v > 0).length > 1 ? "n" : ""} ${F.filter((f) => f.v > 0).map((f) => `"${f.n}"`).join(" y ")}.`;
  };
  c.dibuja(pinta);
};

/** Qué clasifica el programa y qué lee una persona según la seguridad que se pide. */
export const clasificarTexto: Figura = (c) => {
  const s = svg(c.raiz, "Reparto de 5500 respuestas entre el programa y una persona"), nota = dice(c.raiz);
  const m = mando(c.raiz, { rotulo: "Seguridad mínima", min: 0.3, max: 0.95, paso: 0.05, valor: 0.6, formato: (v) => num(v, 2), alMover: () => pinta() });
  casos([m], [["Todo al programa", [0.3]], ["Solo si está seguro", [0.6]], ["Solo si casi no duda", [0.9]]]);
  const pinta = () => {
    // La seguridad se reparte por igual entre 0.3 y 1, y acierta tanto como dice.
    const t = m.valor(), parte = (1 - t) / 0.7, acierto = (1 + t) / 2, prog = Math.round(5500 * parte), mal = Math.round(prog * (1 - acierto)), bien = prog - mal, mano = 5500 - prog, W = s.ancho(), H = 236;
    const N = conNotas(W, H, txt(0, 16, "5500 respuestas por clasificar", { t: 14 }) + barras(W, 28, 132, 52, [{ n: "Programa, bien", v: bien, r: `${bien}`, color: C.estimacion }, { n: "Programa, mal", v: mal, r: `${mal}`, color: C.real }, { n: "Lee una persona", v: mano, r: `${mano}`, color: C.muestra }], 5500) + txt(0, 212, `Acierto del programa: ${num(100 * acierto, 0)} %`, { t: 15, w: 600 }), {});
    s.pon(W, N.H, N.s);
    nota.textContent = t < 0.32 ? "El programa clasifica todo y se equivoca en una de cada tres. Nadie las revisa." : `El programa se encarga del ${num(100 * parte, 0)} % y acierta en ${num(100 * acierto, 0)} de cada 100. ${t > 0.8 ? "Casi todo vuelve a manos del equipo." : "Pedir más seguridad baja los errores y sube el trabajo."}`;
  };
  c.dibuja(pinta);
};

/** Lo que marca un programa según lo que hay de verdad. */
export const corregirClasificacion: Figura = (c) => {
  const s = svg(c.raiz, "Porcentaje que marca un programa según el porcentaje real"), nota = dice(c.raiz), g = el("div", "mandos", "", c.raiz);
  const mp = mando(g, { rotulo: "Porcentaje real", min: 0, max: 100, paso: 2, valor: 14, formato: (v) => `${v} %`, alMover: () => pinta() }), ms = mando(g, { rotulo: "Sensibilidad", min: 0.5, max: 1, paso: 0.05, valor: 0.8, formato: (v) => num(v, 2), alMover: () => pinta() }), me = mando(g, { rotulo: "Especificidad", min: 0.5, max: 1, paso: 0.05, valor: 0.9, formato: (v) => num(v, 2), alMover: () => pinta() });
  casos([mp, ms, me], [["Tema raro", [2, 0.9, 0.9]], ["Se compensan", [50, 0.8, 0.8]], ["Programa perfecto", [40, 1, 1]]]);
  const pinta = () => {
    const p = mp.valor() / 100, Se = ms.valor(), Sp = me.valor(), J = Se + Sp - 1, q = p * Se + (1 - p) * (1 - Sp), W = s.ancho(), L = Math.min(W - 60, 300), x0 = Math.max(44, (W - L) / 2), y0 = 24, X = (v: number) => x0 + v * L, Y = (v: number) => y0 + L - v * L, H = y0 + L + 44;
    const N = conNotas(W, H, txt(x0 - 38, 14, "Marca el programa", { t: 14 }) + rec(x0, y0, L, L, C.poblacion) + lin([X(0), Y(0)], [X(1), Y(1)], C.tinta, 2, CORTADA) + lin([X(0), Y(1 - Sp)], [X(1), Y(Se)], C.estimacion, 4) + lin([X(p), Y(0)], [X(p), Y(Math.max(p, q))], C.real, 2) + lin([X(0), Y(q)], [X(p), Y(q)], C.estimacion, 2, CORTADA) + circ(X(p), Y(p), 7, C.real, BORDE) + circ(X(p), Y(q), 9, C.estimacion, BORDE) + [0, 0.5, 1].map((v) => txt(X(v), Y(0) + 18, `${100 * v}`, { a: "middle", t: 14 }) + txt(x0 - 8, Y(v) + 5, `${100 * v}`, { a: "end", t: 14 })).join("") + txt(X(1), Y(0) + 38, "porcentaje real", { a: "end", t: 14 }), {});
    s.pon(W, N.H, N.s);
    const d = 100 * (q - p);
    nota.textContent = J < 0.001 ? `El programa marca el ${num(100 * q, 0)} % haya lo que haya. No distingue nada y no se puede corregir.` : `Hay ${num(100 * p, 0)} % y el programa marca ${num(100 * q, 1)} %. ${Math.abs(d) < 0.05 ? (Se === 1 && Sp === 1 ? "No se equivoca." : "Aquí los errores se compensan, y solo aquí.") : d > 0 ? "Marca de más: pesan los que marcó por error." : "Marca de menos: pesan los que se le escaparon."}`;
  };
  c.dibuja(pinta);
};

/** Un texto como mezcla de dos temas. */
export const temasAutomaticos: Figura = (c) => {
  const T: [string, number, number][] = [["agua", 0.1, 0.01], ["horas", 0.06, 0.01], ["tubería", 0.05, 0], ["reclamo", 0.02, 0.05], ["recibo", 0, 0.08], ["cobro", 0, 0.07]];
  const s = svg(c.raiz, "Palabras esperadas en un texto que mezcla dos temas"), nota = dice(c.raiz);
  const m = mando(c.raiz, { rotulo: "Parte sobre cortes de agua", min: 0, max: 100, paso: 10, valor: 60, formato: (v) => `${v} %`, alMover: () => pinta() });
  casos([m], [["Solo cortes", [100]], ["Mitad y mitad", [50]], ["Solo cobros", [0]]]);
  const pinta = () => {
    const a = m.valor() / 100, W = s.ancho(), H = 290, izq = 74, u = (W - izq - 60) / 100;
    const filas = T.map(([n, x, y], i) => { const A = 1000 * a * x, B = 1000 * (1 - a) * y, Y0 = 62 + i * 37; return txt(izq - 8, Y0 + 20, n, { a: "end", t: 15 }) + (A ? rec(izq, Y0, A * u, 27, C.estimacion, filete) : "") + (B ? rec(izq + A * u, Y0, B * u, 27, C.muestra, filete) : "") + txt(izq + (A + B) * u + 8, Y0 + 19, num(A + B, 0), { t: 15, w: 600 }); }).join("");
    const N = conNotas(W, H, rec(1, 4, 14, 14, C.estimacion) + txt(22, 16, "por el tema de cortes", { t: 14 }) + rec(1, 28, 14, 14, C.muestra) + txt(22, 40, "por el tema de cobros", { t: 14 }) + filas + lin([izq, 56], [izq, 62 + T.length * 37]), {});
    s.pon(W, N.H, N.s);
    const agua = suma([1000 * a * 0.1, 1000 * (1 - a) * 0.01]);
    nota.textContent = `De cada 1000 palabras, ${num(agua, 0)} serían "agua". ${a === 1 || a === 0 ? "El texto habla de un solo tema." : "El programa ve estas cantidades y busca la mezcla que las explica."}`;
  };
  c.dibuja(pinta);
};

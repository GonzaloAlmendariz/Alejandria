import { fijo, num } from "../../../src/comun/numeros";
import { C, el, elige, filete, flechita, lin, mando, rec, svg, txt, type Caja } from "../../../src/figuras/kit";
import { entre, fase, recorrido, suave, turno } from "./recorrido";

const n = 12;
const casa = (x: number, y: number, a: number) => `M${x - a} ${y + a}V${y - a * 0.2}L${x} ${y - a * 1.1}L${x + a} ${y - a * 0.2}V${y + a}Z`;

export function deff(c: Caja) {
  let b = 4, ro = 0.25;
  const de = () => 1 + (b - 1) * ro, ef = () => n / de();
  const R = recorrido(c.raiz, {
    donde: "Capítulo 6: Efecto de diseño", titulo: "Lo que se repite entre vecinos",
    entrada: "Doce entrevistas y una tabla de doce por doce. La fórmula del efecto de diseño es lo que mide cada fila.",
    formula: [String.raw`\parte{deff}{\text{deff}}=\parte{uno}{1}+\parte{vecinos}{(b-1)}\,\parte{vecinos}{\rho}`, String.raw`\parte{ef}{n_{\text{ef}}}=\frac{n}{\parte{ef}{\text{deff}}}`],
    lee: "tú cuentas una vez, y cada vecino tuyo que también respondió repite una parte.",
    pasos: [
      { titulo: "Doce entrevistas", dice: () => `Vienen de ${n / b === 1 ? "una manzana" : `${n / b} manzanas`}, ${b === 1 ? "una en cada una" : `${b} en cada una`}. La tabla cruza cada entrevista con todas: ahí se mira cuánto se parecen dos respuestas.` },
      { titulo: "Cada una consigo misma", parte: "uno", ms: 1500, dice: () => "La diagonal: una respuesta se parece del todo a sí misma. En un sorteo simple solo cuenta esto, un cuadro lleno por fila." },
      { titulo: "Y con sus vecinos", parte: "vecinos", ms: 1700, dice: () => (b === 1 ? "Con una entrevista por manzana no hay vecinos en la muestra. No se agrega nada." : `Dos de la misma manzana se parecen en parte. Con ρ = ${num(ro)}, cada cuadro se llena hasta ${num(ro)}. En cada fila hay ${b - 1}. Entre manzanas distintas, nada.`) },
      { titulo: "Empujas cada fila", parte: "deff", ms: 1900, dice: () => `Un cuadro lleno${b === 1 ? "" : ` más ${b - 1} de ${num(ro)}`}: cada fila mide ${num(de())}. Ese largo es el efecto de diseño: la varianza del promedio es ${num(de())} veces la de un sorteo simple.` },
      { titulo: "Lo que vale tu muestra", parte: "ef", ms: 1200, dice: () => `${n} entre ${num(de())} es ${fijo(ef(), 1)}. Hiciste ${n} entrevistas y sabes lo mismo que con ${fijo(ef(), 1)} sorteadas de toda la ciudad.` },
    ],
    dibuja: (t) => pinta(t),
  });
  const s = svg(R.figura, "Tabla de doce por doce que cruza cada entrevista con las demás. Se llenan la diagonal y los cuadros entre vecinos.");
  elige(el("div", "", "<p class='rotulo sep'>Entrevistas por manzana, b</p>", R.mandos), [1, 2, 3, 4, 6, 12].map((v) => [v, String(v)] as const), b, (v) => { b = v; R.refresca(); }, "Entrevistas por manzana");
  mando(R.mandos, { rotulo: "Cuánto se parecen los vecinos, ρ", min: 0, max: 1, paso: 0.05, valor: ro, formato: (v) => fijo(v, 2), alMover: (v) => { ro = v; R.refresca(); } });

  const pinta = (t: number) => {
    const W = s.ancho(), corta = W < 480, G = Math.min(W - (corta ? 4 : 30), 444), z = G / n, x0 = corta ? 2 : (W - G) / 2, y0 = 92, H = y0 + G + 34;
    const a = fase(t, 0), v = fase(t, 1), f = fase(t, 2), e = suave(fase(t, 3)), X = (j: number) => x0 + j * z, Y = (i: number) => y0 + i * z, m = z * 0.09;
    let q = "";
    // Las doce entrevistas, agrupadas por manzana
    const vale = ef();
    for (let i = 0; i < n; i++) {
      const cx = X(i) + z / 2, k = z * 0.36, lleno = entre(1, Math.max(0, Math.min(1, vale - i)), e), d = casa(cx, 50, k), id = `r${i}-${Math.round(lleno * 1000)}`;
      q += `<path d="${d}" fill="${C.poblacion}"/><clipPath id="${id}"><rect x="${cx - k}" y="0" width="${2 * k * lleno}" height="100"/></clipPath><path d="${d}" fill="${C.muestra}" clip-path="url(#${id})"/><path d="${d}" fill="none" ${filete}/>`;
    }
    for (let g = 0; g < n / b; g++) q += lin([X(g * b) + 4, 74], [X((g + 1) * b) - 4, 74], C.tinta, 3);
    q += txt(x0, 22, e === 1 ? `Valen por ${fijo(vale, 1)}` : n / b === 1 ? "Una manzana" : `${n / b} manzanas`, { w: 600 });
    // La tabla
    const red = 1 - suave(Math.min(1, f * 2));
    if (red > 0) for (let i = 0; i <= n; i++) q += lin([X(0), Y(i)], [X(n), Y(i)], C.tinta, 1, `opacity="${0.35 * red}"`) + lin([X(i), Y(0)], [X(i), Y(n)], C.tinta, 1, `opacity="${0.35 * red}"`);
    if (red > 0) for (let g = 0; g < n / b; g++) q += rec(X(g * b), Y(g * b), z * b, z * b, "none", `stroke="${C.tinta}" stroke-width="2.4" opacity="${red}"`);
    for (let i = 0; i < n; i++) {
      const g = Math.floor(i / b) * b, u = turno(f, i, n, 0.85), ap = turno(a, i, n, 0.7);
      let orden = 0;
      for (let j = g; j < g + b; j++) {
        if (j === i) { if (ap) q += rec(entre(X(i) + m, X(0), u), Y(i) + m + ((1 - ap) * z) / 2, (entre(z - 2 * m, z, u)) * 1, (z - 2 * m) * ap, C.muestra); continue; }
        const lleno = turno(v, i, n, 0.7) * ro, dest = X(0) + z + orden * ro * z; orden++;
        if (lleno) q += rec(entre(X(j) + m, dest, u), Y(i) + m, lleno * entre(z - 2 * m, z, u), z - 2 * m, C.poblacion, `stroke="${C.tinta}" stroke-width="1.2"`);
      }
    }
    if (f > 0.6) {
      q += lin([X(1), Y(0) - 8], [X(1), Y(n) + 6], C.tinta, 2, 'stroke-dasharray="5 5"') + lin([X(0), Y(n) + 6], [X(0) + de() * z, Y(n) + 6], C.estimacion, 5);
      const fin = X(0) + de() * z + 8, cabe = fin + 110 < W;
      q += txt(cabe ? fin : W - 2, cabe ? Y(n) + 13 : Y(n) + 28, `deff = ${num(de())}`, { a: cabe ? "start" : "end", t: 18, w: 600, halo: C.escena });
      const largo = de() * z, xt = X(0) + largo + 34, hay = W - xt;
      if (f === 1 && hay > (corta ? 130 : 190)) q += nota(xt, Y(1.2), X(1) + 4, Y(0) - 4, corta ? ["sorteo simple:", "hasta aquí"] : ["con un sorteo simple", "la fila llega hasta aquí"], 0.25) + (b > 1 && ro > 0 ? nota(xt, Y(6), X(0) + largo + 5, Y(6) + z / 2, ["esto lo agregan", "los vecinos"]) : "");
    } else if (t >= 0.95 && t < 1.1) q += nota(X(7.1), Y(2.1), X(3) + z * 0.9, Y(3) + 3, corta ? ["ella consigo", "misma"] : ["ella consigo misma:", "cuadro lleno"]);
    else if (t >= 1.95 && t < 2.05 && b > 1 && b < 12 && ro > 0) q += nota(X(b === 6 ? 6.6 : 6.4), Y(1.5), X(b) - 2, Y(0) + z * 0.6, corta ? ["vecinos: se", "repiten un poco"] : [`vecinos: se repiten`, `un ${num(ro * 100, 0)} %`]);
    s.pon(W, H, q);
  };
  /** Nota sobre la tabla: lleva un fondo liso para que las rayas no crucen las letras. */
  const nota = (x: number, y: number, qx: number, qy: number, l: string[], curva = -0.12) => rec(x - 6, y - 18, Math.max(...l.map((k) => k.length)) * 9 + 10, l.length * 21 + 6, C.escena) + l.map((k, i) => `<text class="mano" x="${x}" y="${y + i * 21}" font-size="17">${k}</text>`).join("") + flechita([x - 8, y + 4], [qx, qy], curva);
  c.dibuja(() => R.refresca());
}

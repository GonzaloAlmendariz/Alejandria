import { fijo, num } from "../comun/numeros";
import { arrastra, boton, C, circ, dice, el, elige, fila, filete, lin, r1, svg, txt } from "../figuras/kit";
import { grupo, type Juego } from "./banco";

/** Resultado de los distritos sin programa y de los que lo recibieron en 2024, con dos historias previas. */
export const SIN = [16, 18, 20, 24], CON = { igual: [11, 13, 15, 22], mas: [7, 11, 15, 22] };
/** Dónde habrían terminado sin programa si hubieran cambiado lo mismo que los otros. */
export const paralelo = (con: number[]) => con[2] + SIN[3] - SIN[2];
/** Lo mismo, sumando la diferencia que ya había entre las dos subidas. */
export const conRitmo = (con: number[]) => paralelo(con) + (con[2] - con[1]) - (SIN[2] - SIN[1]);

const LO = 0, HI = 27;
export const sinPrograma: Juego = (m) => {
  let previa: keyof typeof CON = "igual", v: number | null = null, puesta = false, visto = false;
  m.mandos.hidden = true;
  elige(grupo(m, "Años anteriores al programa"), [["igual", "Los dos grupos subían igual"], ["mas", "El grupo con programa subía más"]], previa, (x) => { previa = x; pinta(); });
  const s = svg(el("div", "recta", "", m.raiz), "Resultado de dos grupos de distritos, de 2021 a 2024."), habla = dice(m.raiz, "96px"), f = fila(m.raiz);
  f.hidden = true;
  const punto = () => v ?? 15, cabe = (x: number) => Math.max(LO, Math.min(HI, x));
  const pinta = () => {
    const w = s.ancho(), corta = w < 560, h = corta ? 340 : 380, x0 = 34, x1 = w - (corta ? 128 : 190), X = (i: number) => x0 + ((x1 - x0) * i) / 3, Y = (y: number) => h - 40 - ((cabe(y) - LO) / (HI - LO)) * (h - 64), con = CON[previa], ritmo = visto && previa === "mas";
    const linea = (l: number[], color: string) => `<polyline points="${l.map((y, i) => `${r1(X(i))},${r1(Y(y))}`).join(" ")}" fill="none" stroke="${color}" stroke-width="4"/>`;
    let d = [0, 5, 10, 15, 20, 25].map((y) => lin([x0, Y(y)], [x1, Y(y)], C.tinta, 1, 'opacity=".2"') + txt(x0 - 10, Y(y) + 5, y, { a: "end" })).join("") + SIN.map((_, i) => txt(X(i), h - 10, 2021 + i, { a: "middle" })).join("");
    d += linea(SIN, C.tinta) + linea(visto ? con : con.slice(0, 3), C.estimacion);
    if (visto) for (const y of ritmo ? [paralelo(con), conRitmo(con)] : [paralelo(con)]) d += lin([X(2), Y(15)], [X(3), Y(y)], C.estimacion, 2.5, 'stroke-dasharray="3 5"');
    d += lin([X(2), Y(15)], [X(3), Y(punto())], C.tinta, 2.5, 'stroke-dasharray="7 5"');
    d += SIN.map((y, i) => circ(X(i), Y(y), 5, C.tinta)).join("") + (visto ? con : con.slice(0, 3)).map((y, i) => circ(X(i), Y(y), 6, C.estimacion)).join("");
    const asa = circ(X(3), Y(punto()), 11, "#fff", filete);
    d += puesta ? asa : `<g data-asa="0" class="tirar" tabindex="0" role="slider" aria-label="Resultado sin el programa" aria-valuemin="${LO}" aria-valuemax="${HI}" aria-valuenow="${punto()}">${circ(X(3), Y(punto()), 26, "transparent")}${asa}</g>`;
    // Los rótulos de la derecha se separan para que ninguno tape a otro.
    const rotulos: [number, string, string][] = [[24, `Sin programa: 24`, C.tinta], [punto(), v === null ? "Punto por mover" : `Apuesta: ${num(v)}`, C.tinta]];
    if (visto) rotulos.push([22, "Con programa: 22", C.estimacion], [paralelo(con), `Doble resta: ${paralelo(con)}`, C.estimacion]);
    if (ritmo) rotulos.push([conRitmo(con), `Con su ritmo: ${conRitmo(con)}`, C.estimacion]);
    let antes = -Infinity;
    for (const [y, t, color] of rotulos.sort((a, b) => b[0] - a[0])) { antes = Math.max(Y(y) + 5, antes + 19); d += txt(X(3) + 18, antes, t, { color, w: 600, t: corta ? 14 : 15 }); }
    s.pon(w, h, d);
    const efecto = (y: number) => fijo(22 - y, 1).replace(".0", "");
    habla.innerHTML = !visto ? "Los dos grupos subieron 2 puntos por año hasta 2023. En 2024 los distritos sin programa subieron 4."
      : `El grupo con programa llegó a 22. Con el punto apostado, el efecto es ${efecto(punto())}. La doble resta supone que sin programa habría subido 4, como el otro, y da ${efecto(paralelo(con))}.${ritmo ? ` Pero ese grupo ya subía 2 puntos más por año. Si eso seguía, habría llegado a ${conRitmo(con)} y el efecto es ${efecto(conRitmo(con))}.` : ""}`;
  };
  const propone = (x: number) => { if (puesta) return; v = Math.round(cabe(x) * 2) / 2; m.propone(v); pinta(); };
  arrastra(s.s, (_, [, y]) => { const h = s.s.viewBox.baseVal.height; propone(LO + ((h - 40 - y) / (h - 64)) * (HI - LO)); }, (_, dx, dy) => propone(punto() + (dx || dy) * 0.5));
  const b = boton(f, "Ver el resultado de 2024", () => { visto = true; b.hidden = true; f.hidden = true; pinta(); m.revela({ real: paralelo(CON.igual) }); }, true);
  m.dibuja(pinta);
  return { previo(x) { v = Number.isFinite(x) ? x : null; pinta(); }, alApostar(x) { v = x; puesta = true; f.hidden = false; pinta(); } };
};

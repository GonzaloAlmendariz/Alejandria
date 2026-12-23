import { azar, fijo, media, num, sortea } from "../../comun/numeros";
import { EE, GASTO, MU, N, SC, TODOS } from "../ciudad3d";
import { apunta, C, elige, lin, quebrada, real, rec, svg, txt, boton, fila, el, type Figura, type P2 } from "../kit";
import { casita, entre, fase, octagono, recorrido, suave, turno } from "../recorrido";

const CUANTOS = 200, LETRA: Record<number, string> = { 4: "cuatro", 9: "nueve", 25: "veinticinco" };

export const figura: Figura = (c) => {
  let n = 9, semilla = 15, x: number[] = [], otros: number[] = [], fantasma: { n: number; v: number[] } | null = null;
  const r = azar(77), promedios = (k: number) => [...Array(CUANTOS - 1)].map(() => media(sortea(TODOS, k, r).map((i) => GASTO[i])));
  const saca = () => { x = sortea(TODOS, n, azar(semilla * 97 + n)).map((k) => GASTO[k]); };
  const tipico = () => Math.sqrt(media([media(x), ...otros].map((m) => (m - MU) ** 2)));
  saca(); otros = promedios(n);

  const R = recorrido(c.raiz, {
    nombre: "Del hogar al promedio",
    formula: [String.raw`\parte{ee}{\operatorname{SE}(\bar y)}=\sqrt{\parte{fpc}{1-\frac nN}}\;\;\parte{todo}{\frac{\parte{S}{S}}{\parte{n}{\sqrt n}}}`],
    lee: "cuánto se alejan los hogares, repartido entre la raíz de cuántos sorteas.",
    pasos: [
      { titulo: "Gasto de los hogares", parte: "S", dice: () => `Arriba están los ${N} hogares, cada uno en lo que gasta. En lo típico, un hogar se aleja ${fijo(SC, 1)} soles del centro. Eso es S.` },
      { titulo: "Muestra al azar", parte: "n", ms: 1500, dice: () => `Salen ${LETRA[n]} casas. Cada una cae en su gasto: de ${num(Math.min(...x), 1)} a ${num(Math.max(...x), 1)} soles.` },
      { titulo: "Promedio de la muestra", parte: "n", ms: 1700, dice: () => `Las que gastan poco y las que gastan mucho se compensan. Las ${LETRA[n]} terminan en un solo punto: ${fijo(media(x), 1)} soles.` },
      { titulo: "Recta de los promedios", parte: "ee", ms: 1100, dice: () => "El octágono azul pasa a otra recta, con la misma escala. En esa recta ya no hay hogares: cada punto es una encuesta entera." },
      { titulo: "Promedios de 200 encuestas", parte: "ee todo fpc", ms: 3200, dice: () => `Son ${CUANTOS} encuestas de ${n} hogares. Sus promedios se alejan ${fijo(tipico(), 2)} soles en lo típico; la fórmula da ${fijo(EE(n), 2)}. Es ${fijo(SC, 1)} entre ${num(Math.sqrt(n))}, y apenas menos porque ya visitaste a ${n} de ${N}.` },
    ],
    dibuja: (t) => pinta(t),
  });
  const s = svg(R.figura, "Arriba, los gastos de 900 hogares. En medio, los hogares sorteados se juntan en su promedio. Abajo, los promedios de muchas encuestas, en la misma escala.");
  const mn = el("div", "", "<p class='rotulo sep'>Hogares por encuesta</p>", R.mandos);
  elige(mn, [[4, "4"], [9, "9"], [25, "25"]], n, (v) => { if (v === n) return; const lleno = R.t() >= 4; if (lleno) fantasma = { n, v: [media(x), ...otros] }; n = v; saca(); otros = promedios(n); R.refresca(); if (!lleno) R.ir(0); }, "Hogares por encuesta");
  boton(fila(R.mandos), "Sortear otros hogares", () => { semilla++; saca(); R.ir(0); R.refresca(); R.corre(3); });

  const hist = (v: number[], paso: number) => { const g = new Map<number, number>(); for (const q of v) { const b = Math.floor(q / paso); g.set(b, (g.get(b) ?? 0) + 1); } return g; };
  const pinta = (t: number) => {
    const W = s.ancho(), corta = W < 480, tope = 46, X = (v: number) => 4 + (v / tope) * (W - 8), y1 = 128, carril = 218, y3 = 478, H = 512, paso = corta ? 1.5 : 1;
    const a = fase(t, 0), b = suave(fase(t, 1)), d = suave(fase(t, 2)), e = fase(t, 3), m = media(x), lado = n > 9 ? 7 : corta ? 8 : 11;
    let q = "";
    // La ciudad
    const g = hist(GASTO, paso), alto = 84 / Math.max(...g.values());
    for (const [k, c2] of g) q += rec(X(k * paso) + 0.5, y1 - c2 * alto, X(paso) - X(0) - 1, c2 * alto, C.poblacion);
    q += lin([0, y1], [W, y1]) + txt(0, 18, "Los hogares", { w: 600 }) + txt(0, y3 - 150, "Los promedios", { w: 600 }) + lin([0, y3], [W, y3]);
    for (const v of W < 330 ? [0, 10, 20, 30] : [0, 10, 20, 30, 40]) q += txt(X(v), y3 + 22, v, { a: v ? "middle" : "start" });
    q += txt(W, y3 + 22, "soles", { a: "end" });
    q += real([X(MU), 26], [X(MU), y3], 3);
    // Los sorteados caen, se juntan y dejan su huella
    x.forEach((v, i) => {
      const u = turno(a, i, n, 0.8), fy = carril + ((i % 3) - 1) * (n > 9 ? 17 : 24), xx = entre(X(v), X(m), b), yy = entre(y1 - 14, fy, u) + (carril - fy) * b;
      if (!u) return;
      if (b > 0) q += lin([X(v), fy], [xx, yy], C.tinta, 1, 'opacity=".45"') + casita(X(v), fy, lado, "none", `stroke="${C.tinta}" stroke-width="1.2" opacity="${0.45 * Math.min(1, b * 3)}"`);
      if (b < 0.98) q += casita(xx, yy, lado * (1 - 0.35 * b), C.muestra, `stroke="${C.escena}" stroke-width="1.5"`);
    });
    // Los promedios
    const uno = 4.6, cel = X(paso / 2) - X(0), pila = new Map<number, number>(), lugar = (v: number): P2 => { const k = Math.floor(v / (paso / 2)), h = (pila.get(k) ?? 0) + 1; pila.set(k, h); return [X((k + 0.5) * (paso / 2)), y3 - uno * (h - 0.5) - 1]; }, rr = Math.min(cel * 0.5, 4.5);
    if (fantasma && fantasma.n !== n) { const f = hist(fantasma.v, paso * 1.5), ks = [...f.keys()], p: P2[] = [[X(Math.min(...ks) * paso * 1.5), y3]]; for (let k = Math.min(...ks); k <= Math.max(...ks); k++) { const h = ((f.get(k) ?? 0) / 3) * uno; p.push([X(k * paso * 1.5), y3 - h], [X((k + 1) * paso * 1.5), y3 - h]); } p.push([X((Math.max(...ks) + 1) * paso * 1.5), y3]); q += quebrada(p, C.tinta, 1.6, 'stroke-dasharray="4 4"'); q += `<text class="mano" x="${W}" y="${y3 - 118}" text-anchor="end" font-size="17">punteado: con ${fantasma.n}</text>`; }
    const mio = lugar(m);
    otros.slice(0, Math.round(e ** 1.6 * otros.length)).forEach((v) => { const p = lugar(v); q += octagono(p[0], p[1], rr, C.estimacion); });
    if (b > 0.6) { const u = Math.min(1, (b - 0.6) / 0.4), R0 = 17 * u, y = entre(carril, mio[1], d), xx = entre(X(m), mio[0], d), rad = entre(R0, 7, d); q += octagono(xx, y, rad, C.estimacion, `stroke="#fff" stroke-width="2"`); if (u === 1 && d > 0 && t <= 3) { const der = X(m) + 90 < W; q += txt(xx + (der ? 24 : -24), y + 6, `${fijo(m, 1)} soles`, { t: 17, w: 600, a: der ? "start" : "end", halo: C.escena }); } }
    // Dos anchos que se comparan: el de un hogar y el de un promedio
    const cota = (y: number, w: number, ro: string) => lin([X(MU - w), y], [X(MU + w), y], C.tinta, 3) + lin([X(MU - w), y - 7], [X(MU - w), y + 7], C.tinta, 3) + lin([X(MU + w), y - 7], [X(MU + w), y + 7], C.tinta, 3) + txt(X(MU + w) + 8, y + 5, ro, { t: 16, w: 600, halo: C.escena });
    if (t < 0.6 || t > 3.9) q += cota(y1 + 16, SC, `S = ${fijo(SC, 1)}`);
    if (t > 3.9) q += cota(y3 - 150, EE(n), `SE = ${fijo(EE(n), 1)}`);
    if (t < 0.1) q += apunta([X(MU) + (corta ? 34 : 90), corta ? 206 : 192], [X(MU) + 5, corta ? 176 : 166], [corta ? `centro: ${fijo(MU, 1)}` : `el centro real, ${fijo(MU, 1)}`], { a: "start", debajo: true, curva: 0.2 });
    if (t >= 1 && t < 1.3) q += apunta([corta ? 4 : 10, 290], [X(Math.min(...x)), carril + 44], corta ? ["cada una en su gasto"] : ["cada casa cae en lo que gasta"], { a: "start", debajo: true, curva: 0.15 });
    if (t >= 1.95 && t < 2.3) q += apunta([W - 4, 288], [X(m) + 14, carril + 22], corta ? ["un solo número:", `${fijo(m, 1)} soles`] : [`${LETRA[n]} casas, un solo`, `número: ${fijo(m, 1)} soles`], { a: "end", debajo: true, curva: 0.2 });
    if (t >= 2.95 && t < 3.2) q += apunta([corta ? W * 0.62 : W * 0.66, y3 - 74], [mio[0] + 12, mio[1] - 6], ["una encuesta"], { a: "start", curva: 0.2 });
    s.pon(W, H, q);
  };
  c.dibuja(() => R.refresca());
};

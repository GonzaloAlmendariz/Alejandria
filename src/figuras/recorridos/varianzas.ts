import { combina, fijo, media, num, suma } from "../../comun/numeros";
import { apunta, boton, C, el, elige, fila, filete, lin, real, rec, svg, txt, type Figura, type P2 } from "../kit";
import { casita, entre, fase, huella, octagono, recorrido, suave, turno } from "../recorrido";

const CASAS = [2, 4, 6, 8], PARES = combina(CASAS, 2), PROMEDIOS = PARES.map(media), N = 4, n = 2;
type Caso = "casas" | "muestra" | "promedios";

/** La misma receta, centro, distancia, cuadrado y reparto, aplicada a tres listas distintas. */
export const figura: Figura = (c) => {
  let caso: Caso = "casas", cual = 2;
  const lista = () => (caso === "casas" ? CASAS : caso === "muestra" ? PARES[cual] : PROMEDIOS);
  const entreQue = () => (caso === "casas" ? N - 1 : caso === "muestra" ? n - 1 : PROMEDIOS.length);
  const centro = () => media(lista()), areas = () => lista().map((v) => (v - centro()) ** 2), total = () => suma(areas()), V = () => total() / entreQue();
  const color = () => (caso === "muestra" ? C.muestra : C.poblacion), sobre = () => (caso === "muestra" ? "#fff" : C.tinta);
  const suCentro = () => (caso === "muestra" ? "el promedio de tu muestra" : "el promedio de todas");
  const formula = () => {
    const [v, r, s, y, m] = { casas: ["S^2", "N-1", "i=1", "y_i", "\\bar y_{\\mathcal U}"], muestra: ["s^2", "n-1", "i\\in\\mathcal S", "y_i", "\\bar y"], promedios: ["V(\\bar y)", "6", "\\text{muestras}", "\\bar y", "\\bar y_{\\mathcal U}"] }[caso];
    return `\\parte{var}{${v}}=\\parte{reparte}{\\frac{1}{${r}}}\\;\\parte{suma}{\\sum_{${s}}${caso === "casas" ? "^{N}" : ""}}\\;\\parte{cuadrado}{(\\parte{lista}{${y}}-\\parte{centro}{${m}})^2}`;
  };
  const R = recorrido(c.raiz, {
    nombre: "De la distancia a la varianza",
    formula: [formula],
    lee: () => `${{ casas: "lo que se aleja cada casa del promedio", muestra: "lo que se aleja cada casa que visitaste de su promedio", promedios: "lo que se aleja cada promedio posible del centro" }[caso]}, al cuadrado, sumado y repartido.`,
    pasos: [
      { titulo: "Valores de la lista", parte: "lista", dice: () => ({ casas: "Las cuatro casas gastan 2, 4, 6 y 8 soles. Es toda la población.", muestra: `Visitaste dos casas: gastan ${num(lista()[0])} y ${num(lista()[1])}. Las otras dos no las conoces.`, promedios: "Hay seis muestras posibles de dos casas. Cada octágono es el promedio de una. Dos muestras dan 5, y sus octágonos están uno sobre otro." })[caso] },
      { titulo: "Centro", parte: "centro", ms: 900, dice: () => `La raya marca ${suCentro()}: ${num(centro())}. Desde ahí se mide.` },
      { titulo: "Distancia al centro", parte: "cuadrado", ms: 1300, dice: () => `Las distancias son ${lista().map((v) => num(v - centro())).join(", ")}. Sumadas dan cero siempre: lo que falta de un lado sobra del otro.` },
      { titulo: "Distancia al cuadrado", parte: "cuadrado", ms: 1500, dice: () => `Cada distancia pasa a ser el lado de un cuadrado. Un área no tiene signo, así que ya no se cancelan: ${areas().map((v) => num(v)).join(", ")}.` },
      { titulo: "Suma de las áreas", parte: "suma", ms: 1900, dice: () => `Los cuadrados cambian de forma sin cambiar de área y quedan en una sola tira. Mide ${num(total())}.` },
      { titulo: "División del total", parte: "reparte", ms: 1200, dice: () => ({ casas: `${num(total())} entre 3 es ${num(V())}. Son cuatro casas, pero solo tres distancias libres: la cuarta sale de las otras.`, muestra: `Se divide entre n − 1, que aquí es 1. La tira queda igual: ${num(V())}.`, promedios: `Son las seis muestras que pueden salir, todas igual de fáciles. ${num(total())} entre 6 es ${num(V())}.` })[caso] },
      { titulo: "Varianza y desviación estándar", parte: "var", ms: 1500, dice: () => ({ casas: `Esa parte, vuelta cuadrado, es la varianza: ${num(V())}. Su lado, ${num(Math.sqrt(V()))} soles, es la desviación estándar.`, muestra: `Es s² = ${num(V())}, y su lado es s = ${num(Math.sqrt(V()))}. Con ella estimas la del promedio: 1/2 × ${num(V())} / 2 = ${num(V() / 4)}.`, promedios: `Mide ${num(V())}, cuatro veces menos que la de las casas. Su lado, ${num(Math.sqrt(V()))} soles, es el error estándar.` })[caso] },
    ],
    dibuja: (t) => pinta(t),
  });
  const s = svg(R.figura, "Una lista de números en una recta. La distancia de cada uno al centro es el lado de un cuadrado; las áreas se juntan y se reparten.");
  elige(el("div", "", "<p class='rotulo sep'>Lista de números</p>", R.mandos), [["casas", "Las cuatro casas"], ["muestra", "Tu muestra"], ["promedios", "Los promedios posibles"]] as const, caso as Caso, (v) => { caso = v; otra.hidden = v !== "muestra"; R.refresca(); }, "Lista de números");
  const otra = fila(R.mandos);
  otra.hidden = true;
  boton(otra, "Visitar otras dos casas", () => { cual = (cual + 1) % PARES.length; R.refresca(); });

  const pinta = (t: number) => {
    const W = s.ancho(), corta = W < 480, u = Math.min(56, (W - 40) / 10), x0 = (W - 10 * u) / 2, X = (v: number) => x0 + v * u, l = lista(), m = centro(), k = entreQue(), T = total(), v = V(), lado = Math.sqrt(v);
    const a = suave(fase(t, 0)), b = fase(t, 1), d = fase(t, 2), e = fase(t, 3), g = suave(fase(t, 4)), h = suave(fase(t, 5));
    const y1 = 44 + Math.max(3, lado) * u, y2 = y1 + 74, H = y2 + 2 * u + 44, borde = `stroke="${caso === "muestra" ? C.escena : C.tinta}" stroke-width="2"`;
    let q = "";
    // Los cuadrados crecen desde el centro y después se acuestan en la tira. La tira mide 2 de alto, en la misma escala.
    const orden = l.map((_, i) => i).filter((i) => Math.abs(l[i] - m) > 1e-9).sort((i, j) => Math.abs(l[j] - m) - Math.abs(l[i] - m));
    if (t > 3 && g === 0) q += lin([X(0), y2 + 2 * u], [X(10), y2 + 2 * u], C.tinta, 1.6);
    let largo = 0;
    orden.forEach((i, o) => {
      const z = l[i] - m, L = Math.abs(z), crece = turno(d, o, orden.length, 0.6), va = turno(e, o, orden.length, 0.6), alto = L ** (1 - va) * 2 ** va, w = (L * L) / alto, dest = largo;
      largo += (L * L) / 2;
      if (va > 0 && h === 0) q += rec(Math.min(X(l[i]), X(m)), y1 - L * u, L * u, L * u, "none", `${huella} opacity=".7"`);
      if (!crece || g > 0) return;
      const x = entre(Math.min(X(l[i]), X(m)), X(dest), va), y = entre(y1, y2 + 2 * u, va) - alto * u * crece;
      q += rec(x, y, w * u, alto * u * crece, color(), borde);
      if (crece > 0.95 && (va === 0 || va === 1)) {
        // Donde un cuadrado chico tapa al grande, el número va en la parte libre
        const tapa = va === 0 ? Math.max(0, ...orden.filter((j) => j !== i && Math.sign(l[j] - m) === Math.sign(z) && Math.abs(l[j] - m) < L).map((j) => Math.abs(l[j] - m))) : 0;
        q += txt(x + (w * u) / 2, y + ((alto - tapa) * u) / 2 + 7, num(L * L), { a: "middle", t: w * u < 24 ? 15 : 20, w: 600, lectura: true, color: sobre() });
      }
    });
    if (e === 1) q += txt(X(0), y2 - 12, h > 0 ? `${num(T)} entre ${k} es ${num(v)}` : `${orden.map((i) => num((l[i] - m) ** 2)).join(" + ")} = ${num(T)}`, { t: 18, w: 600, lectura: true });
    // Repartir: la tira se corta en partes iguales y una vuelve a la recta como cuadrado
    if (g > 0) {
      const an = T / 2 / k;
      for (let j = k - 1; j >= 0; j--) {
        const x = X(an * j) + Math.min(9, 40 / k) * g * j;
        if (j) { q += rec(x, y2, an * u, 2 * u, g > 0.6 ? "none" : color(), g > 0.6 ? huella : borde); continue; }
        const alto = 2 ** (1 - h) * lado ** h, w = v / alto;
        if (h > 0) q += rec(x, y2, an * u, 2 * u, "none", huella);
        q += rec(entre(x, X(m), h), entre(y2 + 2 * u, y1, h) - alto * u, w * u, alto * u, color(), borde);
        if ((g === 1 && h === 0) || h === 1) q += txt(entre(x, X(m), h) + (w * u) / 2, entre(y2 + 2 * u, y1, h) - (alto * u) / 2 + 7, w * u < 44 ? num(v, 1) : num(v), { a: "middle", t: w * u < 44 ? 16 : 21, w: 600, lectura: true, color: sobre() });
      }
    }
    // La recta y el centro
    q += lin([X(0), y1], [X(10), y1]);
    if (a > 0) { const y = entre(y1, 26, a), p: P2 = [X(m), y1 + 12], z: P2 = [X(m), y]; q += caso === "muestra" ? lin(p, z, C.estimacion, 4) : real(p, z, 3); if (a === 1) q += txt(X(m), 18, caso === "muestra" ? `tu promedio, ${num(m)}` : `centro, ${num(m)}`, { a: "middle", w: 600 }); }
    // Las distancias
    if (b > 0 && d < 1) orden.forEach((i, o) => {
      const nivel = orden.filter((j) => Math.sign(l[j] - m) === Math.sign(l[i] - m) && Math.abs(l[j] - m) < Math.abs(l[i] - m)).length, w = turno(b, orden.length - 1 - o, orden.length, 0.7), y = entre(y1 - 26 - 34 * nivel, y1, suave(Math.min(1, d * 3)));
      if (w) q += lin([X(m), y], [X(entre(m, l[i], w)), y], C.tinta, 4) + (w === 1 && d === 0 ? lin([X(l[i]), y - 7], [X(l[i]), y1], C.tinta, 1.6, 'stroke-dasharray="3 4"') + txt(X(l[i]) + (l[i] < m ? 6 : -6), y - 8, num(l[i] - m), { a: l[i] < m ? "start" : "end", t: 17, w: 600, lectura: true, halo: C.escena }) : "");
    });
    // Los números de la lista
    const van = new Map<number, number>();
    if (caso === "promedios") l.forEach((x) => { const j = van.get(x) ?? 0; van.set(x, j + 1); q += octagono(X(x), y1 - 18 * j, 9, C.estimacion, 'stroke="#fff" stroke-width="2"'); });
    else CASAS.forEach((x) => { const mia = l.includes(x); q += casita(X(x), y1, corta ? 9 : 11, caso === "muestra" && mia ? C.muestra : C.poblacion, caso === "muestra" && mia ? 'stroke="#fff" stroke-width="2"' : mia ? filete : `${filete} opacity=".45"`); });
    for (const x of caso === "promedios" ? [3, 4, 5, 6, 7] : CASAS) q += txt(X(x), y1 + 34, num(x), { a: "middle", t: 17, w: 600, lectura: true });
    // Notas
    if (t === 0) q += caso === "promedios" ? apunta([X(0), 60], [X(3) - 4, y1 - 14], corta ? ["la muestra 2 y 4", "promedia 3"] : ["si te tocan las de 2 y 4,", "el promedio es 3"], { a: "start" }) : apunta([X(0), 60], [X(l[0]) - 4, y1 - 18], caso === "casas" ? ["cada casa, en lo", "que gasta"] : ["una de las dos", "que visitaste"], { a: "start" });
    if (t === 4) q += T / 2 > 7 ? apunta([X(10), y2 + 2 * u + 38], [X(Math.min(T / 2 - 0.4, 8)), y2 + 2 * u + 5], ["misma área, otra forma"], { a: "end", debajo: true, curva: 0.2 }) : apunta([X(T / 2) + 40, y2 + 16], [X(T / 2) + 6, y2 + 1.7 * u], ["misma área,", "otra forma"], { a: "start", curva: -0.3 });
    if (t === 6) q += txt(X(m) + Math.max(8, (lado * u) / 2 - 36), y1 - lado * u - 9, `${fijo(lado)} soles`, { t: 17, w: 600, lectura: true });
    s.pon(W, H, q);
  };
  c.dibuja(() => R.refresca());
};

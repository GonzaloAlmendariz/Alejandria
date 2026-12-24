import { combina, media, num, S2, suma } from "../../comun/numeros";
import { apunta, C, el, elige, filete, lin, quebrada, real, rec, svg, txt, type Figura, type P2 } from "../kit";
import { casita, entre, fase, huella, octagono, recorrido, suave, turno } from "../recorrido";

/** Cuatro casas en dos calles. Lo que cambia es quién vive al lado de quién. */
const CALLES: Record<string, [string, [number, number][]]> = {
  parecidos: ["2 y 4, 6 y 8", [[2, 4], [6, 8]]],
  medios: ["2 y 6, 4 y 8", [[2, 6], [4, 8]]],
  distintos: ["2 y 8, 4 y 6", [[2, 8], [4, 6]]],
};
const TODAS = [2, 4, 6, 8], MU = media(TODAS), SIMPLE = (0.5 * S2(TODAS)) / 2;

export const figura: Figura = (c) => {
  let que = "parecidos";
  const calles = () => CALLES[que][1], s2 = () => calles().map((k) => S2(k)), porCalle = () => suma(s2().map((v) => 0.25 * 0.5 * v)), dentro = () => suma(s2());
  const junta = (p: number[]) => !calles().some((k) => k.includes(p[0]) && k.includes(p[1]));
  const salen = () => combina(TODAS, 2).filter((p) => !junta(p)).map(media).sort((a, b) => a - b);
  const R = recorrido(c.raiz, {
    nombre: "Muestra con una casa por calle",
    formula: [String.raw`\parte{V}{V(\bar y_{\text{str}})}=\parte{V}{\sum_h}\,\parte{W}{W_h^2}\,\parte{f}{\Bigl(1-\frac{n_h}{N_h}\Bigr)}\,\parte{dentro}{\frac{\parte{S}{S_h^2}}{\parte{n}{n_h}}}`],
    lee: "en cada calle, lo que varían sus propias casas; después se suman las calles.",
    pasos: [
      { titulo: "Cuatro casas, dos calles", parte: "W", dice: () => `Una calle tiene las casas de ${calles()[0].join(" y ")} soles; la otra, las de ${calles()[1].join(" y ")}. Cada una es la mitad de la población.` },
      { titulo: "Muestras posibles de dos casas", ms: 2200, dice: () => `Sin mirar las calles hay seis muestras posibles. Sus promedios van de 3 a 7, y su varianza es ${num(SIMPLE)}.` },
      { titulo: "Muestras con una casa por calle", parte: "n", ms: 1200, dice: () => { const [a, b] = salen(); return `Ya no pueden salir las dos casas de una misma calle. Se van los promedios ${a === b ? `de ${num(a)}` : `${num(a)} y ${num(b)}`}, ${que === "parecidos" ? "que eran los peores" : que === "medios" ? "que no eran los peores" : "que eran los mejores: daban justo en el centro"}.` } },
      { titulo: "Variación dentro de cada calle", parte: "S", ms: 2800, dice: () => `Medidas desde el promedio de todas, las áreas suman 20. Desde el de su propia calle, ${num(dentro())}. ${que === "distintos" ? "No baja nada, porque las dos calles tienen el mismo promedio." : "La diferencia entre calles deja de contar, porque visitas las dos."}` },
      { titulo: "Varianza del promedio por estratos", parte: "V W f dentro", ms: 1300, dice: () => { const [a, b] = s2(), p = (v: number) => `1/4 × 1/2 × ${num(v)} = ${num(v / 8)}`, v = porCalle(); return `${a === b ? `Cada calle aporta ${p(a)}.` : `Una calle aporta ${p(a)}. La otra, ${p(b)}.`} En total, ${num(v)}; sin calles era ${num(SIMPLE)}. ${v < SIMPLE ? "Ganaste precisión con las mismas dos visitas." : "Aquí las calles empeoran el promedio: conviene que las casas de un estrato se parezcan."}`; } },
    ],
    dibuja: (t) => pinta(t),
  });
  const s = svg(R.figura, "Cuatro casas en dos calles. Debajo, los promedios de las muestras posibles, con y sin una casa por calle.");
  elige(el("div", "", "<p class='rotulo sep'>Casas de cada calle</p>", R.mandos), Object.entries(CALLES).map(([k, v]) => [k, v[0]] as const), que, (v) => { que = v; R.refresca(); }, "Casas de cada calle");

  const pinta = (t: number) => {
    const W = s.ancho(), corta = W < 480, u = Math.min(46, (W - 30) / 10), x0 = (W - 10 * u) / 2, X = (v: number) => x0 + v * u, alto = 3 * u + 58, y = [alto, 2 * alto + 22], y3 = y[1] + 172, H = y3 + 104;
    const a = fase(t, 0), b = suave(fase(t, 1)), d = fase(t, 2), e = suave(fase(t, 3)), crece = suave(Math.min(1, d * 2.4)), corre = suave(Math.max(0, d * 2.4 - 1.4)), lado = corta ? 9 : 11;
    let q = "";
    // Los cuadrados, primero desde el promedio de todas y después desde el de cada calle
    calles().forEach((k, h) => {
      const m = media(k), cen = entre(MU, m, corre);
      q += txt(X(0), y[h] - 3 * u - 18, `Calle ${h + 1}`, { w: 600 });
      if (d > 0) {
        const o = [...k].sort((p, r) => Math.abs(r - cen) - Math.abs(p - cen));
        if (corre > 0) for (const v of k) q += rec(Math.min(X(v), X(MU)), y[h] - Math.abs(v - MU) * u, Math.abs(v - MU) * u, Math.abs(v - MU) * u, "none", `${huella} opacity=".7"`);
        for (const v of o) { const l = Math.abs(v - cen) * u * crece; q += rec(v < cen ? X(cen) - l : X(cen), y[h] - l, l, l, C.poblacion, filete); if ((corre === 1 || (crece === 1 && corre === 0)) && l > 26) { const tapa = Math.max(0, ...o.filter((r) => r !== v && Math.sign(r - cen) === Math.sign(v - cen) && Math.abs(r - cen) < Math.abs(v - cen)).map((r) => Math.abs(r - cen) * u)); q += txt(v < cen ? X(cen) - l / 2 : X(cen) + l / 2, y[h] - (l + tapa) / 2 + 7, num((v - cen) ** 2), { a: "middle", t: 18, w: 600, lectura: true }); } }
        q += lin([X(cen), y[h] + 10], [X(cen), y[h] - 3 * u - 6], C.tinta, 2, 'stroke-dasharray="7 6"');
        if (corre === 1) q += txt(X(10), y[h] - 3 * u - 18, `áreas: ${num(S2(k))}`, { a: "end", w: 600 });
      }
      q += lin([X(0), y[h]], [X(10), y[h]]);
    });
    // Cada muestra posible baja a su promedio
    const pila = new Map<number, number>(), M = combina(TODAS, 2), donde = (v: number): P2 => { const h = calles()[0].includes(v) ? 0 : 1; return [X(v), y[h]]; };
    const hebra = 1 - suave(Math.min(1, Math.max(0, t - 2) * 2.5));
    const lugares = M.map((p) => { const m = media(p), j = pila.get(m) ?? 0; pila.set(m, j + 1); return [X(m), y3 - 13 - 21 * j] as P2; });
    q += real([X(MU), y3 - 74], [X(MU), y3 + 8], 3);
    M.forEach((p, i) => {
      const w = turno(a, i, 6, 0.4), va = junta(p), z = lugares[i], o = va ? 1 : 1 - b;
      if (!w) return;
      if (hebra > 0 && o > 0) for (const v of p) { const f = donde(v); q += quebrada([f, [entre(f[0], z[0], w), entre(f[1], z[1], w)]], C.tinta, 1.3, `opacity="${0.4 * hebra * o}"`); }
      if (w < 1) return;
      q += va || b < 0.5 ? octagono(z[0], z[1], 9, C.estimacion, 'stroke="#fff" stroke-width="2"') : octagono(z[0], z[1], 9, "none", `stroke="${C.tinta}" stroke-width="1.6" stroke-dasharray="3 3"`);
      if (!va && b > 0) { const r = 10 * b; q += lin([z[0] - r, z[1] - r], [z[0] + r, z[1] + r], C.tinta, 2.4) + lin([z[0] - r, z[1] + r], [z[0] + r, z[1] - r], C.tinta, 2.4); }
    });
    // La recta de los promedios
    q += lin([X(0), y3], [X(10), y3]);
    q += txt(X(0), y3 - 58, corta ? "Promedios" : "Los promedios", { w: 600, halo: C.escena });
    for (const v of [3, 4, 5, 6, 7]) q += txt(X(v), y3 + 25, v, { a: "middle" });
    // Las casas, encima de todo
    calles().forEach((k, h) => k.forEach((v) => { q += casita(X(v), y[h], lado, C.poblacion) + txt(X(v), y[h] + 32, num(v), { a: "middle", t: 17, w: 600, lectura: true, halo: C.escena }); }));
    if (e > 0) {
      const cota = (yy: number, v: number, ro: string) => { const l = Math.sqrt(v) * e; return lin([X(MU - l), yy], [X(MU + l), yy], C.tinta, 3) + lin([X(MU - l), yy - 6], [X(MU - l), yy + 6], C.tinta, 3) + lin([X(MU + l), yy - 6], [X(MU + l), yy + 6], C.tinta, 3) + (e === 1 ? txt(X(MU + Math.sqrt(Math.max(SIMPLE, porCalle()))) + 12, yy + 5, ro, { t: 16, w: 600 }) : ""); };
      q += cota(y3 + 52, SIMPLE, corta ? `± ${num(Math.sqrt(SIMPLE))} simple` : `± ${num(Math.sqrt(SIMPLE))} sin calles`) + cota(y3 + 84, porCalle(), `± ${num(Math.sqrt(porCalle()))} ${corta ? "calles" : "por calles"}`);
    }
    // Notas
    if (t === 0) q += apunta([X(10), y[0] - 2.2 * u], [X(calles()[0][1]) + 6, y[0] - 16], ["un estrato: las casas", "de esta calle"], { a: "end", curva: 0.2 });
    if (t === 1) q += apunta([X(10), y3 - 62], [X(7) + 12, y3 - 18], ["la de 6 y 8"], { a: "end", curva: 0.1 });
    if (t === 2) { const m = salen()[1], z = lugares[M.findIndex((p) => !junta(p) && media(p) === m)]; q += apunta([X(10), y3 - 74], [z[0] + 14, z[1] - 4], ["ya no", "puede salir"], { a: "end", curva: 0.1 }); }
    s.pon(W, H, q);
  };
  c.dibuja(() => R.refresca());
};

/** El camino de cada flecha de cuaderno: sale de su nota y llega a lo que señala sin pasar por encima de ningún texto. */
export type P2 = readonly [number, number];
export type Caja = { x: number; y: number; r: number; b: number };
/** Un arco: de dónde sale, adónde llega y hacia qué punto tira. */
export type Arco = { p: P2; q: P2; c: P2 };

/** Cada cuántos píxeles se mira el arco: menos que el alto de una letra, para que ninguna se escape. */
const CADA = 6, DOBLECES = [0, 0.1, -0.1, 0.2, -0.2, 0.32, -0.32, 0.46, -0.46, 0.65, -0.65];
/** El punto hacia el que tira un arco que se dobla `k` veces su largo. */
export const tira = (p: P2, q: P2, k: number): P2 => [(p[0] + q[0]) / 2 - (q[1] - p[1]) * k, (p[1] + q[1]) / 2 + (q[0] - p[0]) * k];
const en = ({ p, q, c }: Arco, u: number): P2 => { const v = 1 - u; return [v * v * p[0] + 2 * u * v * c[0] + u * u * q[0], v * v * p[1] + 2 * u * v * c[1] + u * u * q[1]]; };

/** Cuántos puntos del arco caen sobre letras. `aire` es el margen que se les deja. */
export function tacha(a: Arco, letras: Caja[], aire = 0) {
  // Solo cuentan los textos que tocan la zona del arco.
  const x0 = Math.min(a.p[0], a.q[0], a.c[0]) - aire, x1 = Math.max(a.p[0], a.q[0], a.c[0]) + aire, y0 = Math.min(a.p[1], a.q[1], a.c[1]) - aire, y1 = Math.max(a.p[1], a.q[1], a.c[1]) + aire;
  const cerca = letras.filter((l) => l.x < x1 && l.r > x0 && l.y < y1 && l.b > y0);
  if (!cerca.length) return 0;
  const pasos = Math.max(8, Math.ceil((Math.hypot(a.c[0] - a.p[0], a.c[1] - a.p[1]) + Math.hypot(a.q[0] - a.c[0], a.q[1] - a.c[1])) / CADA));
  let n = 0;
  for (let i = 0; i <= pasos; i++) { const [x, y] = en(a, i / pasos); if (cerca.some((l) => x > l.x - aire && x < l.r + aire && y > l.y - aire && y < l.b + aire)) n++; }
  return n;
}

/**
 * Si el arco tacha un texto, busca otro que no: primero con otro doblez y, si hace falta, saliendo de otro lado de la nota o llegando por otro lado.
 * Entre los que no tachan nada gana el más parecido al original. Si ninguno queda limpio, gana el que menos tacha.
 */
export function despejado(a: Arco, letras: Caja[], o: { inicios?: P2[]; finales?: P2[]; tiran?: P2[]; marco?: Caja; aire?: number } = {}): Arco {
  if (!tacha(a, letras, o.aire)) return a;
  const inicios = [a.p, ...(o.inicios ?? [])], finales = [a.q, ...(o.finales ?? [])], largo = (p: P2, q: P2) => Math.hypot(q[0] - p[0], q[1] - p[1]);
  let mejor = a, menos = Infinity;
  inicios.forEach((p) => finales.forEach((q, j) => {
    const L = largo(p, q);
    if (L < 20) return;
    for (const c of [...DOBLECES.map((k) => tira(p, q, k)), ...(o.tiran ?? [])]) {
      const b = { p, q, c }, m = o.marco;
      let costo = largo(p, a.p) * 0.25 + (j ? 12 : 0) + largo(c, tira(p, q, 0)) * 0.35 + L * 0.2 + (c[0] === tira(p, q, 0)[0] && c[1] === tira(p, q, 0)[1] ? 30 : 0); // una flecha de cuaderno casi nunca es recta
      if (m && [0, 0.15, 0.3, 0.4, 0.5, 0.6, 0.7, 0.85].map((u) => en(b, u)).some(([x, y]) => x < m.x || x > m.r || y < m.y || y > m.b)) costo += 400;
      if (costo >= menos) continue;
      costo += tacha(b, letras) * 1000;
      if (costo < menos) costo += tacha(b, letras, 3) * 20;
      if (costo < menos) { menos = costo; mejor = b; }
    }
  }));
  return mejor;
}

/** Las cajas de letra dejan aire arriba y abajo: se cuenta solo lo que ocupa el trazo. */
const HUECO = 0.22;

/** Los lados por los que puede salir la flecha de una nota de varias líneas. */
export function salidas(lineas: Caja[]): P2[] {
  const x = Math.min(...lineas.map((l) => l.x)), r = Math.max(...lineas.map((l) => l.r)), y = Math.min(...lineas.map((l) => l.y)), b = Math.max(...lineas.map((l) => l.b));
  return [...[0.12, 0.3, 0.5, 0.7, 0.88].flatMap((k): P2[] => [[x + (r - x) * k, b + 8], [x + (r - x) * k, y - 7]]), ...lineas.flatMap((l): P2[] => [[l.r + 7, (l.y + l.b) / 2], [l.x - 7, (l.y + l.b) / 2]])];
}

/** Revisa las flechas de un dibujo ya puesto en la página y mueve solo las que tachan un texto. */
export function despeja(svg: SVGSVGElement) {
  const F = [...svg.querySelectorAll<SVGPathElement>(".flechita")], m = F.length ? svg.getScreenCTM() : null;
  if (!m?.a) return;
  const textos = [...svg.querySelectorAll("text")].map((t) => [t, t.getBoundingClientRect()] as const).filter(([, c]) => c.width);
  const cambios: [SVGPathElement, Arco][] = [];
  for (const f of F) {
    const g = f.getScreenCTM()!, n = (f.getAttribute("d")!.match(/-?[\d.]+/g) ?? []).map(Number), caja = (c: DOMRect): Caja => ({ x: (c.left - g.e) / g.a, r: (c.right - g.e) / g.a, y: (c.top + c.height * HUECO - g.f) / g.d, b: (c.bottom - c.height * HUECO - g.f) / g.d });
    const a: Arco = { p: [n[0], n[1]], c: [n[2], n[3]], q: [n[4], n[5]] }, letras = textos.map(([, c]) => caja(c));
    if (!tacha(a, letras)) continue;
    const suyas: Caja[] = [];
    let e = f.previousElementSibling;
    while (e?.matches(".flechita")) e = e.previousElementSibling; // dos flechas pueden salir de la misma nota
    for (; e?.matches("text.mano"); e = e.previousElementSibling) { const i = textos.findIndex(([t]) => t === e); if (i >= 0) suyas.push(letras[i]); }
    // La punta puede quedarse un poco antes: basta con que se vea adónde va.
    const D = Math.hypot(a.q[0] - a.c[0], a.q[1] - a.c[1]) || 1, antes = [8, 16, 24, 36].map((k): P2 => [a.q[0] - ((a.q[0] - a.c[0]) / D) * k, a.q[1] - ((a.q[1] - a.c[1]) / D) * k]);
    const b = despejado(a, letras, { inicios: suyas.length ? salidas(suyas) : [], finales: antes, marco: caja(svg.getBoundingClientRect()) });
    if (b !== a) cambios.push([f, b]);
  }
  for (const [f, a] of cambios) f.setAttribute("d", trazo(a));
}

const r1 = (x: number) => Math.round(x * 10) / 10;
/** El arco y su punta abierta. */
export function trazo({ p, q, c }: Arco) {
  const a = Math.atan2(q[1] - c[1], q[0] - c[0]), k = Math.min(11, Math.hypot(q[0] - p[0], q[1] - p[1]) * 0.4), ala = (g: number) => `${r1(q[0] - k * Math.cos(a + g))} ${r1(q[1] - k * Math.sin(a + g))}`;
  return `M${r1(p[0])} ${r1(p[1])}Q${r1(c[0])} ${r1(c[1])} ${r1(q[0])} ${r1(q[1])}M${ala(0.5)}L${r1(q[0])} ${r1(q[1])}L${ala(-0.42)}`;
}

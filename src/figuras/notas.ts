import { flechita, txt, type P2 } from "./kit";

/** Una nota a mano: qué señala (`q`, en las coordenadas del dibujo) y qué dice. `x` es dónde va el texto si no puede ir sobre lo que señala. */
export type Nota = { q: P2; t: string; x?: number; curva?: number };
const LETRA = 17, ALTO = 21, ANCHO = 9;

/** Parte un texto en el menor número de líneas que caben, lo más parejas posible. */
export function parte(t: string, max: number) {
  const corta = (m: number) => t.split(" ").reduce<string[]>((l, p) => { const u = l[l.length - 1]; if (u !== undefined && `${u} ${p}`.length <= m) l[l.length - 1] = `${u} ${p}`; else l.push(p); return l; }, []);
  const n = corta(max).length;
  let m = Math.ceil(t.length / n);
  while (corta(m).length > n) m++;
  return corta(m);
}

/**
 * Agrega al dibujo una franja con notas arriba, abajo o en los dos lados, y sus flechas.
 * Las notas se ordenan como lo que señalan y se separan solas, así no se pisan cuando la figura cambia.
 * `ry` es el rótulo del eje vertical: va sobre las notas para que ninguna flecha lo cruce.
 */
export function conNotas(W: number, H: number, dibujo: string, o: { arriba?: (Nota | false)[]; abajo?: (Nota | false)[]; ry?: string; izq?: number; evita?: number; alto?: number }) {
  const acomoda = (N: (Nota | false)[] = []) => {
    const v = N.filter((n): n is Nota => !!n).sort((a, b) => a.q[0] - b.q[0]), max = Math.max(9, Math.min(26, Math.floor((W / (v.length || 1) - 12) / ANCHO)));
    const c = v.map((n) => { const l = parte(n.t, max), a = Math.max(...l.map((x) => x.length)) * ANCHO; return { n, l, a, x: Math.max(a / 2 + 2, Math.min(W - a / 2 - 2, n.x ?? n.q[0] + (n.q[0] < W / 2 ? 34 : -34))) }; });
    if (o.evita !== undefined) for (const k of c) if (Math.abs(k.x - o.evita) < k.a / 2 + 8) { const i = o.evita - k.a / 2 - 10; k.x = i > k.a / 2 && o.evita > W / 2 ? i : o.evita + k.a / 2 + 10; }
    for (let i = 1; i < c.length; i++) c[i].x = Math.max(c[i].x, c[i - 1].x + (c[i - 1].a + c[i].a) / 2 + 14);
    let tope = W - 2; for (let i = c.length - 1; i >= 0; i--) { c[i].x = Math.min(c[i].x, tope - c[i].a / 2); tope = c[i].x - c[i].a / 2 - 14; }
    return { c, lineas: Math.max(0, ...c.map((k) => k.l.length)) };
  };
  const A = acomoda(o.arriba), B = acomoda(o.abajo), sobre = (o.ry ? 20 : 0) + (o.arriba ? Math.max(A.lineas, 2) * ALTO + 26 : 0), dy = Math.max(sobre, o.alto ?? 0);
  const una = (k: (typeof A.c)[number], sube: boolean) => {
    const y0 = sube ? H + 44 : -22 - (k.l.length - 1) * ALTO, p: P2 = [k.x, sube ? y0 - LETRA : -11], [dx, dz] = [k.n.q[0] - p[0], k.n.q[1] - p[1]], L = Math.hypot(dx, dz) || 1, m = Math.min(9, L / 3);
    return k.l.map((l, i) => `<text class="mano" x="${k.x.toFixed(1)}" y="${y0 + i * ALTO}" text-anchor="middle" font-size="${LETRA}" fill="currentColor">${l}</text>`).join("") + flechita(p, [k.n.q[0] - (dx / L) * m, k.n.q[1] - (dz / L) * m], k.n.curva ?? (dx > 0 === sube ? 0.14 : -0.14));
  };
  return { W, H: H + dy + (B.lineas ? B.lineas * ALTO + 36 : 0), dy, s: `<g transform="translate(0 ${dy})">${dibujo}${A.c.map((k) => una(k, false)).join("")}${B.c.map((k) => una(k, true)).join("")}</g>${o.ry ? txt((o.izq ?? 44) - 5, 14, o.ry, { t: 14 }) : ""}` };
}

/** Las mismas notas sobre un dibujo que no se mueve de su sitio, como las escenas que se giran. Si al girar algo queda detrás del texto, su nota se calla. */
export const encima = (W: number, arriba: (Nota | false)[]) => { const { dy } = conNotas(W, 0, "", { arriba }); return conNotas(W, 0, "", { arriba: arriba.map((v) => v && v.q[1] > dy && { ...v, q: [v.q[0], v.q[1] - dy] as P2 }), alto: dy }).s; };

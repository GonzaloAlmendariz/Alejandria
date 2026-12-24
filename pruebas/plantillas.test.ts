import path from "node:path";
import { describe, expect, it } from "vitest";
import { todo } from "../scripts/contenido.mjs";
import { PARA_REPASO } from "../src/ejercicios/repaso.mjs";
import { variante } from "../src/ejercicios/variantes";
import type { Ficha } from "../src/tipos";

const suma = (a: number[]) => a.reduce((s, x) => s + x, 0), media = (a: number[]) => suma(a) / a.length, r = (x: number, d: number) => Number(x.toFixed(d));
/** La misma respuesta por otro camino. No comparte ninguna cuenta con la plantilla. */
const OTRA: Record<string, (p: any) => number> = {
  "areas-p1": ({ a, d, s }) => (a / s[0] ** 2 + (a + d) / s[1] ** 2) / (1 / s[0] ** 2 + 1 / s[1] ** 2),
  "boot-no-p1": ({ n }) => 100 * Math.sqrt(1 / n) / Math.sqrt(1 / (n - 1)),
  "conglomerados-p1": ({ M, m, v }) => Math.sqrt(v / m - v / M),
  "cuantos-manzana-p1": ({ c1, c2, icc }) => { let b = [1, 1e99]; for (let m = 1; m < 120; m += 0.001) { const k = (c1 + c2 * m) * (icc + (1 - icc) / m); if (k < b[1]) b = [m, k] } return b[0] },
  "derrames-p1": ({ b, v }) => (b + v) - b,
  "filtraciones-p1": ({ p0, s, y }) => 100 * y / ((p0 + s) - p0),
  "horvitz-p1": ({ y, p }) => y.reduce((s, v, i) => s + v * (1 / p[i]), 0),
  "independencia-p1": ({ p, k }) => { let s = 0; for (let i = 1; i < 2 ** k; i++) { const u = i.toString(2).split('1').length - 1; s += p ** u * (1 - p) ** (k - u) } return s },
  "limite-central-p1": ({ s, n, d }) => 100 / (d / (s / Math.sqrt(n))) ** 2,
  "modo-p1": ({ m, q }) => (m + m * (m - 1) * q) / m,
  "no-es-no-p1": ({ b, s }) => (b / s + 1.645) * s,
  "otro-lugar-p1": ({ e, q }) => e[1] + (e[0] - e[1]) * q / 100,
  "perdidos-p1": ({ n, x, b, y }) => (x - y - (n - b)) / (n / 100),
  "razon-p1": ({ g, h }) => suma(g.map((v, i) => v / h[i] * h[i] / suma(h))),
  "reparto-p1": ({ N, S, n }) => { let b = [0, 1e99]; for (let k = 1; k < n; k += 0.01) { const v = (N[0] * S[0]) ** 2 / k + (N[1] * S[1]) ** 2 / (n - k); if (v < b[1]) b = [k, v] } return b[0] },
  "segunda-visita-p1": ({ n, q, a, d }) => (n * q * a + (n - n * q) / 30 * 30 * (a + d)) / n,
  "sistematico-p1": ({ y }) => { const m = [0, 1, 2].map(i => (y[i] + y[i + 3]) / 2); return Math.sqrt(media(m.map(x => x * x)) - media(m) ** 2) },
  "sortear-manzanas-p1": ({ G, m, s, icc }) => 2.8 * Math.sqrt(2 * (icc * s * s + (1 - icc) * s * s / m) / (G / 2)),
  "subgrupos-p1": ({ x }) => Math.sqrt((4 * suma(x.map(a => a * a)) - suma(x) ** 2) / 3),
  "t-no-z-p1": ({ k, s }) => Math.sqrt(k[1] ** 2 * s * s / k[0]),
  "debil-p1": ({ b, e }) => b * b / (e * e),
  "desiguales-p1": ({ w }) => 4 / (1 + suma(w.map(x => (x - media(w)) ** 2)) / 4 / media(w) ** 2),
  "interaccion-p1": ({ a, b, z }) => { const y = x => 20 + a * x + 0.5 * z - b * x * z; return y(8) - y(7) },
  "log-p1": ({ b }) => { let t = 1, s = 0; for (let k = 1; k < 30; k++) { t *= b / k; s += t } return 100 * s },
  "muchas-p1": ({ m, a }) => { let s = 0; for (let i = 0; i < m; i++) s += a * (1 - a / 100) ** i; return s },
  "publicable-p1": ({ p, e }) => 100 / (p / e),
  "rao-dentro-p1": ({ d, x }) => 3 * x / suma(d),
  "referidos-p1": ({ n, k, p }) => { let a = 0, b = 0; for (const i of [0, 1]) for (let j = 0; j < n[i]; j++) { a += p[i] / k[i]; b += 1 / k[i] } return a / b },
  "sensible-p1": ({ v }) => (r((100 + 4 * v) / 6, 1) / 100 - 1 / 6) / (4 / 6) * 100,
  "svd-p2": ({ d }) => 100 - 100 * (d[1] ** 2 + d[2] ** 2) / suma(d.map(x => x * x)),
  "peso-idea-p1": ({ N, n, y }) => N * (y / n),
  "aguanta-p1": ({ b, s, m }) => b / m - 1.96 * s / m,
  "ficha-tecnica-p1": ({ n, k, q }) => 196 * Math.sqrt(0.25 * (1 + (n / k - 1) * q) / n),
  "se-puede-sortear-p1": ({ g, t, a }) => { let n = 0; for (let i = a + 1; i <= t; i++) n += g; return n },
  "validez-p1": ({ r0 }) => r0 ** 0.5,
  "panel-p1": ({ x, y }) => (3 * suma(x.map((v, i) => v * y[i])) - suma(x) * suma(y)) / (3 * suma(x.map(v => v * v)) - suma(x) ** 2),
};
/** Las que redondean por el camino admiten una diferencia mayor. */
const HOLGURA: Record<string, number> = { "sensible-p1": 0.12 };
const fichas = todo(path.resolve(import.meta.dirname, "..")).fichas as Ficha[];
const todas = (P: Record<string, any[]>): any[] => Object.entries(P).reduce<any[]>((L, [k, v]) => L.flatMap((o) => v.map((x) => ({ ...o, [k]: x }))), [{}]);

describe("problemas del Repaso con otros números", () => {
  it.each(PARA_REPASO.map((e) => [e.id, e] as const))("%s", (id, e) => {
    const [, ficha, n] = /^(.+)-p(\d+)$/.exec(id)!, p = fichas.find((f) => f.id === ficha)!.secciones.find((s) => s.tipo === "problemas")!.problemas![Number(n) - 1], c = e.calcula(e.original), v = e.respuesta!(c);
    expect(Math.abs(p.respuesta!.valor - v), "con los números de la ficha da su respuesta").toBeLessThanOrEqual(Math.max(p.respuesta!.tol, 0.011));
    for (const x of e.errores!) if (/^−?-?[\d.]+$/.test(x.id)) {
      const suyo = p.errores.find((y) => String(y.valor) === x.id);
      expect(suyo, `el error ${x.id} sigue en la ficha`).toBeDefined(); expect(Math.abs(x.valor(e.original, c) - suyo!.valor)).toBeLessThanOrEqual(Math.max(0.0006, Math.abs(suyo!.valor) * 0.006));
    }
    const ps = todas(e.parametros).filter((x) => e.valido?.(x) ?? true);
    expect(ps.length).toBeGreaterThanOrEqual(4);
    for (const x of ps) {
      const k = e.calcula(x), da = e.respuesta!(k);
      expect(Math.abs(OTRA[id](x) - da), JSON.stringify(x)).toBeLessThanOrEqual(HOLGURA[id] ?? 0.012);
      expect([e.enunciado(x, k), ...e.solucion(x, k), ...e.errores!.map((y) => y.dice(x, k))].join(" "), JSON.stringify(x)).not.toMatch(/NaN|undefined|Infinity|\d\.\d{6}/);
    }
    expect(new Set(Array.from({ length: 30 }, (_, s) => variante(id, s + 2).enunciado)).size, "cambia de un repaso a otro").toBeGreaterThan(2);
  });
});

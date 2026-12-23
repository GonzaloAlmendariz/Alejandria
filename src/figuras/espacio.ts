import { num } from "../comun/numeros";
import { arrastra, boton, C, circ, el, fila, flecha, lin, pol, svg, txt, type Caja, type P2 } from "./kit";

export type V3 = readonly [number, number, number];
export type Matriz = number[][];
export const ROJO = "#c23421", AZUL = C.estimacion;
/** Color de cada columna en fichas sin datos: roja, azul y negra. */
export const COL = [ROJO, AZUL, C.tinta];
export const mv = (M: Matriz, v: readonly number[]) => M.map((r) => r.reduce((s, a, k) => s + a * v[k], 0));
export const mm = (A: Matriz, B: Matriz): Matriz => A.map((r) => B[0].map((_, j) => r.reduce((s, a, k) => s + a * B[k][j], 0)));
export const id = (n: number): Matriz => [...Array(n)].map((_, i) => [...Array(n)].map((_, j) => (i === j ? 1 : 0)));
export const det = (M: Matriz): number => (M.length === 2 ? M[0][0] * M[1][1] - M[0][1] * M[1][0] : M[0].reduce((s, a, j) => s + (j % 2 ? -1 : 1) * a * det(M.slice(1).map((r) => r.filter((_, k) => k !== j))), 0));
export const pun = (a: readonly number[], b: readonly number[]) => a.reduce((s, v, i) => s + v * b[i], 0);
export const largo = (a: readonly number[]) => Math.sqrt(pun(a, a));
export const menos = (a: readonly number[], b: readonly number[]) => a.map((v, i) => v - b[i]);
export const cruz = (a: readonly number[], b: readonly number[]) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];

export type Camara = { y: number; p: number };
/** Gira un punto y devuelve derecha, arriba y profundidad. */
export const giro = (p: readonly number[], c: Camara): V3 => { const y = Math.cos(c.y), s = Math.sin(c.y), k = Math.cos(c.p), n = Math.sin(c.p), a = p[0] * y - p[1] * s, b = p[0] * s + p[1] * y; return [a, p[2] * k + b * n, b * k - p[2] * n]; };
export type Vista3 = { P: (v: readonly number[]) => P2; g: (v: readonly number[]) => V3; W: number; H: number; cam: Camara };

/** Escena en tres dimensiones que se gira con el dedo, los botones o las flechas del teclado. */
export function espacio3d(c: Caja, padre: HTMLElement, rotulo: string, o: { vistas: [string, Camara][]; centro: V3; alcance: number; H?: number }) {
  const s = svg(padre, `${rotulo} Gírala arrastrando, con los botones o con las flechas del teclado.`, "tirar corta"), D = 9;
  s.s.tabIndex = 0;
  let cam = { ...o.vistas[0][1] }, hace: (v: Vista3) => string = () => "", centro = o.centro, alcance = o.alcance;
  const pinta = () => {
    const W = s.ancho(), H = o.H ?? Math.min(420, Math.max(300, W * 0.72)), K = (Math.min(W, H * 1.15) * 0.45) / alcance;
    const g = (v: readonly number[]) => giro(menos(v, centro), cam), P = (v: readonly number[]): P2 => { const q = g(v), f = (D * alcance) / (D * alcance + 2 * q[2]); return [W / 2 + q[0] * f * K, H / 2 - q[1] * f * K]; };
    s.pon(W, H, `<rect width="${W}" height="${H}" fill="transparent"/>${hace({ P, g, W, H, cam })}`);
  };
  const mueve = (dy: number, dp: number) => { cam = { y: cam.y + dy, p: Math.max(-0.2, Math.min(1.5, cam.p + dp)) }; pinta(); };
  let u: P2 | null = null;
  s.s.addEventListener("pointerdown", (e) => { u = [e.clientX, e.clientY]; s.s.setPointerCapture(e.pointerId); });
  s.s.addEventListener("pointermove", (e) => { if (!u) return; mueve((e.clientX - u[0]) * 0.009, (e.clientY - u[1]) * 0.007); u = [e.clientX, e.clientY]; });
  for (const t of ["pointerup", "pointercancel"] as const) s.s.addEventListener(t, () => { u = null; });
  s.s.addEventListener("keydown", (e) => { const d = ({ ArrowLeft: [-0.12, 0], ArrowRight: [0.12, 0], ArrowUp: [0, -0.1], ArrowDown: [0, 0.1] } as Record<string, P2>)[e.key]; if (d) { e.preventDefault(); mueve(d[0], d[1]); } });
  const f = fila(padre);
  boton(f, "Girar", () => mueve(0.35, 0)).classList.add("chico");
  o.vistas.forEach(([n, v]) => boton(f, n, () => { cam = { ...v }; pinta(); }).classList.add("chico"));
  c.dibuja(pinta);
  return { pon(f2: typeof hace, a?: { centro?: V3; alcance?: number }) { hace = f2; if (a?.centro) centro = a.centro; if (a?.alcance) alcance = a.alcance; pinta(); }, rotulo: s.rotulo, vista(v: Camara) { cam = { ...v }; pinta(); } };
}

/** Números de una matriz, por columnas, para escribir a mano. */
export function editor(padre: HTMLElement, M: Matriz, cambio: () => void, o: { lim?: number; colores?: string[]; nombre?: string } = {}) {
  const lim = o.lim ?? 3, caja = el("div", "mat", "", padre), I: [HTMLInputElement, number, number][] = [];
  caja.setAttribute("role", "group");
  caja.setAttribute("aria-label", o.nombre ?? "Matriz");
  M[0].forEach((_, j) => { const d = el("div", "", "", caja); if (o.colores) d.style.setProperty("--c", o.colores[j]); M.forEach((_, i) => { const e = el("input", "", "", d); e.type = "number"; e.step = "0.5"; e.min = String(-lim); e.max = String(lim); e.setAttribute("aria-label", `Fila ${i + 1}, columna ${j + 1}`); I.push([e, i, j]); }); });
  const pinta = (salvo?: HTMLInputElement) => I.forEach(([e, i, j]) => { if (e !== salvo) e.value = String(Math.round(M[i][j] * 100) / 100); });
  I.forEach(([e, i, j]) => { e.addEventListener("input", () => { const v = Number(e.value); if (e.value === "" || !isFinite(v)) return; M[i][j] = Math.max(-lim, Math.min(lim, v)); pinta(e); cambio(); }); e.addEventListener("blur", () => pinta()); });
  pinta();
  return pinta;
}

/** Hoja cuadriculada movida por una matriz de dos por dos, con las puntas de sus flechas para arrastrar. */
const FARO: P2[] = [[0.12, 0], [0.88, 0], [0.78, 0.5], [0.66, 0.5], [0.62, 0.78], [0.72, 0.78], [0.72, 0.98], [0.5, 1.18], [0.28, 0.98], [0.28, 0.78], [0.38, 0.78], [0.34, 0.5], [0.22, 0.5]], PUERTA: P2[] = [[0.36, 0], [0.36, 0.2], [0.5, 0.27], [0.5, 0]];
export function hoja(M: Matriz, W: number, H: number, o: { u?: number; meta?: Matriz; asas?: boolean; faro?: boolean; encima?: (P: (x: number, y: number) => P2, E: (x: number, y: number) => P2) => string; nombres?: [string, string]; origen?: P2; area?: boolean } = {}) {
  const u = o.u ?? Math.min(W / 5.6, H / 4.6), O: P2 = o.origen ?? [W * 0.42, H * 0.58], E = (x: number, y: number): P2 => [O[0] + x * u, O[1] - y * u], P = (x: number, y: number, N = M): P2 => { const p = mv(N, [x, y]); return E(p[0], p[1]); };
  let s = "";
  const n = Math.ceil(Math.max(W, H) / u);
  for (let i = -n; i <= n; i++) s += lin(E(i, -n), E(i, n), C.tinta, 1, 'opacity=".2"') + lin(E(-n, i), E(n, i), C.tinta, 1, 'opacity=".2"');
  for (let i = -9; i <= 9; i++) s += lin(P(i, -9), P(i, 9), C.tinta, 1.6, 'opacity=".6"') + lin(P(-9, i), P(9, i), C.tinta, 1.6, 'opacity=".6"');
  s += pol([P(0, 0), P(1, 0), P(1, 1), P(0, 1)], "#fff", `opacity="${o.area ? 0.85 : 0.45}"`);
  const F = (a: P2[], N = M) => a.map((p) => P(p[0], p[1], N));
  if (o.faro) s += pol(F(FARO), "#fff", `stroke="${C.tinta}" stroke-width="2.5" stroke-linejoin="round"`) + pol(F(PUERTA), ROJO);
  if (o.meta) s += pol(F(FARO, o.meta), "none", `stroke="${C.tinta}" stroke-width="4" stroke-dasharray="9 7"`);
  const c = P(0, 0), t = [P(1, 0), P(0, 1)], ex = (q: P2): P2 => { const d = [q[0] - c[0], q[1] - c[1]], L = Math.hypot(...d) || 1; return [q[0] + (d[0] / L) * 20, q[1] + (d[1] / L) * 20 + 5]; };
  s += o.encima?.((x, y) => P(x, y), E) ?? "";
  s += flecha(c, t[0], ROJO, 7) + flecha(c, t[1], AZUL, 7) + circ(c[0], c[1], 5, C.tinta) + txt(...ex(t[0]), o.nombres?.[0] ?? "i", { a: "middle", t: 20, w: 600, lectura: true, color: ROJO, halo: "#fff" }) + txt(...ex(t[1]), o.nombres?.[1] ?? "j", { a: "middle", t: 20, w: 600, lectura: true, color: AZUL, halo: "#fff" });
  if (o.asas) s += t.map((p, j) => `<circle cx="${p[0]}" cy="${p[1]}" r="26" fill="transparent" tabindex="0" role="button" data-asa="${j}" style="cursor:grab;touch-action:none" aria-label="Punta de la flecha ${j ? "azul" : "roja"}: (${num(M[0][j])}, ${num(M[1][j])})"/>`).join("");
  return { s, u, O };
}
/** Conecta las asas de una hoja con la matriz. */
export function toma(s: SVGSVGElement, M: Matriz, escala: () => { u: number; O: P2 }, cambio: () => void, lim = 3) {
  const r = (v: number) => Math.max(-lim, Math.min(lim, Math.round(v * 4) / 4));
  arrastra(s, (j, p) => { const { u, O } = escala(); M[0][j] = r((p[0] - O[0]) / u); M[1][j] = r((O[1] - p[1]) / u); cambio(); }, (j, dx, dy) => { M[0][j] = r(M[0][j] + dx / 4); M[1][j] = r(M[1][j] + dy / 4); cambio(); });
}

/** Tres ejes, uno por persona, desde el origen. */
export function ejes({ P, W, H }: Vista3, L: number, rotulos: [string, string, string]) {
  const e: V3[] = [[L, 0, 0], [0, L, 0], [0, 0, L]];
  return e.map((v, i) => { const q = P(v), o = P([0, 0, 0]), d = [q[0] - o[0], q[1] - o[1]], l = Math.hypot(...d) || 1; return lin(o, q, C.tinta, 1.6, 'opacity=".55"') + (l > 26 ? txt(Math.max(34, Math.min(W - 34, q[0] + (d[0] / l) * 14)), Math.max(16, Math.min(H - 6, q[1] + (d[1] / l) * 14 + 5)), rotulos[i], { a: "middle", t: 14, halo: "var(--escena)" }) : ""); }).join("");
}

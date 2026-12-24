import datos from "./ciudad.json";
import { azar, media, normal, S2 } from "../comun/numeros";
import { boton, C, el, fila, NOMBRE, type Caja } from "./kit";

/* La Ciudad: 900 hogares, 36 manzanas de 25, 4 distritos de 9 manzanas. Los gastos están congelados en ciudad.json. */
export const N = 900;
export const GASTO: number[] = datos.parecidos;
export const PARADAS: Record<"parecidos" | "mezclados" | "revueltos", number[]> = datos;
export const TODOS = [...Array(N).keys()];
export const MU = media(GASTO), S2C = S2(GASTO), SC = Math.sqrt(S2C);
export const EE = (n: number) => Math.sqrt(((1 - n / N) * S2C) / n);
export const distrito = (k: number) => Math.floor(k / 450) * 2 + Math.floor((k % 30) / 15);
export const manzana = (k: number) => Math.floor(k / 150) * 6 + Math.floor((k % 30) / 5);
export const DISTRITOS = [0, 1, 2, 3].map((d) => TODOS.filter((k) => distrito(k) === d));
export const MANZANAS = [...Array(36).keys()].map((m) => TODOS.filter((k) => manzana(k) === m));
/** Años de estudio de quien sostiene el hogar. Dependen del distrito y, dentro de él, del gasto. */
export const ESTUDIOS = (() => { const r = azar(88), m = DISTRITOS.map((d) => media(d.map((k) => GASTO[k]))); return GASTO.map((g, k) => Math.max(0, Math.min(18, Math.round(6.2 + 2.2 * distrito(k) + 0.3 * (g - m[distrito(k)]) + 2.2 * normal(r))))); })();

type Camara = { y: number; p: number };
const VISTAS: [string, Camara][] = [["Esquina", { y: 0.62, p: 0.6 }], ["De frente", { y: 0, p: 0.42 }], ["Desde arriba", { y: 0, p: 1.3 }]];
const lugar = (c: number) => c + Math.floor(c / 5) * 0.8 + Math.floor(c / 15) * 1.4 - 17.7;
const NEGRO = ["#4a4f59", C.muestra, "#2b2e35"], BLANCO = [C.poblacion, "#b8a67c", "#e6dcc2"];

/** Ciudad en 3D con mandos de giro, tres vistas y su plano al lado. */
export function ciudad3d(caja: Caja, rotulo: string, padre: HTMLElement = caja.raiz) {
  const marco = el("div", "ciudad-marco", "", padre), lienzo = el("canvas", "ciudad tirar", "", marco), plano = el("canvas", "ciudad-plano", "", marco);
  lienzo.tabIndex = 0;
  lienzo.setAttribute("role", "img");
  lienzo.setAttribute("aria-label", `${rotulo} Gírala arrastrando, con los botones o con las flechas del teclado.`);
  plano.setAttribute("role", "img");
  plano.setAttribute("aria-label", "La misma ciudad en plano, vista desde arriba: los cuadrados negros son los hogares elegidos.");
  let cam = { ...VISTAS[0][1] }, sel = new Set<number>(), alto: ArrayLike<number> = GASTO, pend = 0;

  const prepara = (c: HTMLCanvasElement) => {
    const w = c.clientWidth, h = c.clientHeight, g = c.getContext("2d");
    if (!w || !h || !g) return null;
    const d = Math.min(2, devicePixelRatio || 1);
    if (c.width !== Math.round(w * d) || c.height !== Math.round(h * d)) { c.width = Math.round(w * d); c.height = Math.round(h * d); }
    g.setTransform(d, 0, 0, d, 0, 0);
    g.clearRect(0, 0, w, h);
    return { g, w, h };
  };
  const pinta = () => {
    const L = prepara(lienzo);
    if (L) {
      const { g, w, h } = L, cy = Math.cos(cam.y), sy = Math.sin(cam.y), cp = Math.cos(cam.p), sp = Math.sin(cam.p);
      const nec = 50.5 * sp + 10.5 * cp, K = Math.min(w / 52, (h / nec) * 0.98), ox = w / 2, oy = h - (h - nec * K) / 2 - 25.2 * sp * K;
      const P = (a: number, b: number, z: number): [number, number] => [ox + (a * cy - b * sy) * K, oy - (z * cp + (a * sy + b * cy) * sp) * K];
      const cara = (p: [number, number][], f: string, filo = true) => { g.beginPath(); p.forEach((a, i) => (i ? g.lineTo(...a) : g.moveTo(...a))); g.closePath(); g.fillStyle = f; g.fill(); if (filo) g.stroke(); };
      g.lineWidth = 0.6; g.strokeStyle = "rgba(21,23,27,.45)";
      for (const [i, j] of [[0, 0], [0, 1], [1, 0], [1, 1]]) { const a = lugar(i * 15) - 0.5, b = lugar(j * 15) - 0.5, l = 17.46; cara([P(a, b, 0), P(a + l, b, 0), P(a + l, b + l, 0), P(a, b + l, 0)], "rgba(21,23,27,.13)", false); }
      const orden = TODOS.map((k) => { const a = lugar(k % 30), b = lugar(Math.floor(k / 30)); return [a * sy + b * cy, k, a, b]; }).sort((u, v) => v[0] - u[0]);
      const q = 0.86;
      for (const [, k, a, b] of orden) {
        const z = alto[k] * 0.24, c = sel.has(k) ? NEGRO : BLANCO, a0 = sy > 0 ? a : a + q, b0 = cy > 0 ? b : b + q;
        cara([P(a0, b, 0), P(a0, b + q, 0), P(a0, b + q, z), P(a0, b, z)], c[1]);
        cara([P(a, b0, 0), P(a + q, b0, 0), P(a + q, b0, z), P(a, b0, z)], c[2]);
        cara([P(a, b, z), P(a + q, b, z), P(a + q, b + q, z), P(a, b + q, z)], c[0]);
      }
    }
    const M = prepara(plano);
    if (M) {
      const { g, w } = M, u = w / 36.4;
      for (const k of TODOS) { const x = (lugar(k % 30) + 17.9) * u, y = (17.9 - lugar(Math.floor(k / 30))) * u; g.fillStyle = sel.has(k) ? C.muestra : C.poblacion; g.fillRect(x, y, u * 0.86, u * 0.86); }
    }
  };
  const pide = () => { if (!pend) pend = requestAnimationFrame(() => { pend = 0; pinta(); }); };
  const gira = (dy: number, dp: number) => { cam = { y: cam.y + dy, p: Math.max(0.3, Math.min(1.3, cam.p + dp)) }; pide(); };
  let desde: [number, number] | null = null;
  lienzo.addEventListener("pointerdown", (e) => { desde = [e.clientX, e.clientY]; lienzo.setPointerCapture(e.pointerId); });
  lienzo.addEventListener("pointermove", (e) => { if (!desde) return; gira((e.clientX - desde[0]) * 0.008, (e.clientY - desde[1]) * 0.006); desde = [e.clientX, e.clientY]; });
  for (const t of ["pointerup", "pointercancel"] as const) lienzo.addEventListener(t, () => { desde = null; });
  lienzo.addEventListener("keydown", (e) => { const d = ({ ArrowLeft: [-0.12, 0], ArrowRight: [0.12, 0], ArrowUp: [0, -0.08], ArrowDown: [0, 0.08] } as Record<string, number[]>)[e.key]; if (d) { e.preventDefault(); gira(d[0], d[1]); } });
  const f = fila(marco);
  f.classList.add("vistas");
  boton(f, "Girar a la izquierda", () => gira(-0.35, 0)).classList.add("chico");
  boton(f, "Girar a la derecha", () => gira(0.35, 0)).classList.add("chico");
  VISTAS.forEach(([n, v]) => boton(f, n === "Esquina" ? NOMBRE.vista : n, () => { cam = { ...v }; pide(); }).classList.add("chico"));
  caja.alSalir(() => cancelAnimationFrame(pend));
  caja.dibuja(pinta);
  return { pon(s: Iterable<number>, alturas: ArrayLike<number> = alto) { sel = new Set(s); alto = alturas; pide(); }, pinta };
}

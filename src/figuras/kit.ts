import { CAMBIA, CAMBIO, curva, FIGURA } from "../comun/tiempos";

export { CAMBIO, FIGURA } from "../comun/tiempos";
/** Piezas para dibujar figuras sin librerías: SVG como texto, mandos y redibujo al cambiar de tamaño. */
export type Caja = {
  raiz: HTMLElement;
  /** Se llama al montar y cada vez que cambia el ancho. */
  dibuja(f: () => void): void;
  alSalir(f: () => void): void;
};
export type Figura = (c: Caja) => void;

export const C = {
  tinta: "#15171b", poblacion: "#ffffff", muestra: "#15171b", estimacion: "#1d4a94", real: "var(--dato-real)", escena: "var(--escena)", claro: "#9fb2d3",
  /** Ejes: solo en álgebra y cálculo. */
  eje1: "var(--eje-1)", eje2: "#1d4a94", eje3: "#15171b",
};
export type P2 = readonly [number, number];
export const r1 = (x: number) => Math.round(x * 10) / 10;
export const quieto = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

export const lin = (p: P2, q: P2, color: string = C.tinta, w = 2.4, extra = "") => `<line x1="${r1(p[0])}" y1="${r1(p[1])}" x2="${r1(q[0])}" y2="${r1(q[1])}" stroke="${color}" stroke-width="${w}" ${extra}/>`;
export const pol = (p: P2[], relleno: string, extra = "") => `<polygon points="${p.map((a) => `${r1(a[0])},${r1(a[1])}`).join(" ")}" fill="${relleno}" ${extra}/>`;
export const quebrada = (p: P2[], color: string, w = 4, extra = "") => `<polyline points="${p.map((a) => `${r1(a[0])},${r1(a[1])}`).join(" ")}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linejoin="round" ${extra}/>`;
export const rec = (x: number, y: number, w: number, h: number, relleno: string, extra = "") => `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(Math.max(0, w))}" height="${r1(Math.max(0, h))}" fill="${relleno}" ${extra}/>`;
export const circ = (x: number, y: number, r: number, relleno: string, extra = "") => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(r)}" fill="${relleno}" ${extra}/>`;
export const filete = `stroke="${C.tinta}" stroke-width="2"`;
type Letra = { a?: "start" | "middle" | "end"; t?: number; w?: number; color?: string; lectura?: boolean; halo?: string };
export const txt = (x: number, y: number, s: string | number, { a = "start", t = 15, w = 500, color = C.tinta, lectura = false, halo }: Letra = {}) =>
  `<text x="${r1(x)}" y="${r1(y)}" text-anchor="${a}" font-size="${t}" font-weight="${w}" fill="${color}"${lectura ? ` font-family="var(--lectura)"` : ""}${halo ? ` style="paint-order:stroke;stroke:${halo};stroke-width:5px;stroke-linejoin:round"` : ""}>${s}</text>`;
/** El valor real: rojo hondo con halo blanco, siempre con rótulo. */
export const real = (p: P2, q: P2, w = 4) => lin(p, q, "#fff", w + 4) + lin(p, q, C.real, w);
export function flecha(p: P2, q: P2, color: string, w = 6) {
  const dx = q[0] - p[0], dy = q[1] - p[1], L = Math.hypot(dx, dy);
  if (L < 3) return circ(q[0], q[1], w, color);
  const u = [dx / L, dy / L], h = Math.min(w * 3.1, L * 0.6), a = w * 1.55, m = [q[0] - u[0] * h, q[1] - u[1] * h];
  return lin(p, [q[0] - u[0] * h * 0.9, q[1] - u[1] * h * 0.9], color, w) + pol([q, [m[0] - u[1] * a, m[1] + u[0] * a], [m[0] + u[1] * a, m[1] - u[0] * a]], color);
}

/** Flecha de cuaderno: un arco con la punta abierta. `curva` es cuánto se dobla y hacia qué lado, o el punto hacia el que tira. */
export function flechita(p: P2, q: P2, curva: number | P2 = 0.18, color = "currentColor") {
  const dx = q[0] - p[0], dy = q[1] - p[1], L = Math.hypot(dx, dy) || 1, c: P2 = typeof curva !== "number" ? [curva[0], curva[1]] : [(p[0] + q[0]) / 2 - dy * curva, (p[1] + q[1]) / 2 + dx * curva], a = Math.atan2(q[1] - c[1], q[0] - c[0]), k = Math.min(11, L * 0.4);
  const ala = (g: number) => `${r1(q[0] - k * Math.cos(a + g))} ${r1(q[1] - k * Math.sin(a + g))}`;
  return `<path class="flechita" d="M${r1(p[0])} ${r1(p[1])}Q${r1(c[0])} ${r1(c[1])} ${r1(q[0])} ${r1(q[1])}M${ala(0.5)}L${r1(q[0])} ${r1(q[1])}L${ala(-0.42)}" fill="none" stroke="${color}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>`;
}
/** Una nota a mano con su flecha. `p` es donde empieza el texto; `debajo`, si la flecha sale hacia arriba. */
export function apunta(p: P2, q: P2, lineas: string[], o: { a?: "start" | "middle" | "end"; curva?: number; debajo?: boolean; color?: string; t?: number } = {}) {
  const { a = "middle", debajo = false, color = "currentColor", t = 17 } = o, alto = t * 1.25, largo = Math.max(...lineas.map((l) => l.length)) * t * 0.52, cx = a === "middle" ? p[0] : a === "start" ? p[0] + Math.min(largo * 0.4, 60) : p[0] - Math.min(largo * 0.4, 60);
  const letras = lineas.map((l, i) => `<text class="mano" x="${r1(p[0])}" y="${r1(p[1] + i * alto)}" text-anchor="${a}" font-size="${t}" fill="${color}">${l}</text>`).join("");
  return letras + flechita([cx, debajo ? p[1] - t - 2 : p[1] + (lineas.length - 1) * alto + 7], q, o.curva ?? (cx < q[0] ? -0.16 : 0.16), color);
}

export function el<K extends keyof HTMLElementTagNameMap>(etiqueta: K, clase = "", dentro: string | Node[] = "", padre?: HTMLElement) {
  const e = document.createElement(etiqueta);
  if (clase) e.className = clase;
  if (typeof dentro === "string") e.innerHTML = dentro; else e.append(...dentro);
  padre?.append(e);
  return e;
}

/** Lienzo SVG. `pon` recibe el dibujo hecho para el ancho disponible. */
export function svg(padre: HTMLElement, rotulo: string, clase = "") {
  const s = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  s.setAttribute("role", "img");
  s.setAttribute("aria-label", rotulo);
  s.setAttribute("class", `lienzo ${clase}`);
  padre.append(s);
  return {
    s, ancho: (min = 280) => Math.max(min, Math.round(padre.clientWidth || 600)),
    pon(w: number, h: number, dentro: string) { s.setAttribute("viewBox", `0 0 ${w} ${h}`); s.innerHTML = dentro; },
    rotulo(t: string) { s.setAttribute("aria-label", t); },
  };
}

/** Recuerda lo ya calculado para cada combinación de mandos. */
export const recuerda = <T,>() => { const m = new Map<string, T>(); return (clave: string, f: () => T): T => { if (!m.has(clave)) m.set(clave, f()); return m.get(clave)!; }; };

export const fila = (padre: HTMLElement) => el("div", "fila", "", padre);
export const dice = (padre: HTMLElement, alto = "") => { const p = el("p", "dice", "", padre); p.setAttribute("aria-live", "polite"); if (alto) p.style.minHeight = alto; return p; };

/** El botón que se está atendiendo y los que tienen un movimiento a medias, con cómo terminarlo. */
let tocado: HTMLElement | null = null;
const enCurso = new Map<HTMLElement, () => void>();

export function boton(padre: HTMLElement, texto: string, alTocar: () => void, principal = false) {
  const b = el("button", principal ? "b" : "b dos", "", padre);
  b.type = "button";
  b.textContent = texto;
  b.addEventListener("click", () => {
    const acaba = enCurso.get(b);
    if (acaba) return acaba(); // tocar otra vez lleva al final
    tocado = b;
    try { alTocar(); } finally { tocado = null; }
  });
  return b;
}

/** Botones de los que hay uno elegido. */
export function elige<T extends string | number>(padre: HTMLElement, opciones: readonly (readonly [T, string])[], valor: T, alCambiar: (v: T) => void, rotulo = "") {
  const f = fila(padre);
  f.setAttribute("role", "group");
  if (rotulo) f.setAttribute("aria-label", rotulo);
  const bs = opciones.map(([v, t]) => [v, boton(f, t, () => { pinta(v); alCambiar(v); })] as const);
  const pinta = (x: T) => bs.forEach(([v, b]) => b.setAttribute("aria-pressed", String(v === x)));
  pinta(valor);
  return { pinta, f };
}

/** Los mandos y botones que hacen lo mismo se llaman igual en todas las figuras. */
export const NOMBRE = {
  icc: (entre = "vecinos") => `Correlación intraclase, entre ${entre}`,
  porManzana: "Entrevistas por manzana",
  llegar: "Costo de llegar a una manzana",
  otraMuestra: "Otra muestra",
  vista: "Vista inicial",
  reinicia: "Reiniciar la figura",
  copia: "Copiar la figura",
};

/** Con el dedo, un mando responde en toda su línea: un toque lo lleva a ese punto y un gesto de lado lo arrastra.
 *  Un gesto hacia arriba o abajo desplaza la página y deja el valor como estaba. Con ratón y teclado manda el navegador. */
export function tocable(i: HTMLInputElement) {
  if (!matchMedia("(any-pointer: coarse)").matches) return;
  const caja = el("div", "toque"), capa = el("i", "", "", caja), RADIO = 14;
  i.before(caja); caja.prepend(i);
  let g: { x: number; y: number; d: number; arrastra: boolean } | null = null;
  const centro = () => { const r = i.getBoundingClientRect(), lo = Number(i.min); return r.left + RADIO + ((Number(i.value) - lo) / (Number(i.max) - lo || 1)) * (r.width - 2 * RADIO); };
  const lleva = (x: number) => {
    const r = i.getBoundingClientRect(), lo = Number(i.min), u = Math.min(1, Math.max(0, (x - r.left - RADIO) / (r.width - 2 * RADIO))), antes = i.value;
    i.value = String(lo + u * (Number(i.max) - lo)); // el navegador lo ajusta al paso
    if (i.value !== antes) i.dispatchEvent(new Event("input", { bubbles: true }));
  };
  capa.addEventListener("pointerdown", (e) => { const d = centro() - e.clientX; g = { x: e.clientX, y: e.clientY, d: Math.abs(d) < 24 ? d : 0, arrastra: false }; });
  capa.addEventListener("pointermove", (e) => {
    if (!g) return;
    const dx = Math.abs(e.clientX - g.x);
    if (!g.arrastra && dx > 5 && dx > Math.abs(e.clientY - g.y)) { g.arrastra = true; capa.setPointerCapture(e.pointerId); }
    if (g.arrastra) lleva(e.clientX + g.d);
  });
  capa.addEventListener("pointerup", (e) => { if (g && !g.arrastra && !g.d && Math.abs(e.clientY - g.y) < 8) lleva(e.clientX); g = null; });
  capa.addEventListener("pointercancel", () => { g = null; });
}

let serie = 0;
export function mando(padre: HTMLElement, o: { rotulo: string; /** El símbolo que mueve en la fórmula de la ficha, como lo nombra src/comun/simbolos.ts: "b", "ρ", "w_i", "hat(θ)". */ letra?: string; min: number; max: number; paso: number; valor: number; formato?: (v: number) => string; alMover: (v: number) => void }) {
  const d = el("div", "regla", "", padre), id = `m-${++serie}`;
  const l = el("label", "", "", d), n = el("span", "", o.rotulo, l), s = el("output", "", "", l), i = el("input", "", "", d);
  l.htmlFor = id; i.id = id; i.type = "range";
  if (o.letra) d.dataset.letra = o.letra;
  i.min = String(o.min); i.max = String(o.max); i.step = String(o.paso); i.value = String(o.valor);
  const f = o.formato ?? String, pinta = (v: number) => { s.textContent = f(v); i.setAttribute("aria-valuetext", f(v)); };
  pinta(o.valor);
  i.addEventListener("input", () => {
    const y = i.getBoundingClientRect().top;
    pinta(Number(i.value)); o.alMover(Number(i.value));
    // Si el dibujo de arriba cambió de alto, la página se corre lo mismo y el mando no se mueve del dedo.
    const d = i.getBoundingClientRect().top - y;
    if (Math.abs(d) > 0.5 && y > 0 && y < innerHeight) scrollBy({ top: d, behavior: "instant" });
  });
  tocable(i);
  return { pon(v: number) { i.value = String(v); pinta(v); }, valor: () => Number(i.value), lleva(v: number) { i.value = String(v); i.dispatchEvent(new Event("input", { bubbles: true })); }, rotulo(t: string) { n.innerHTML = t; }, limite(max: number) { i.max = String(max); }, caja: d };
}

export type Mando = ReturnType<typeof mando>;
/** Un número de la cuenta que sale de un mando. */
export const dato = (m: Mando, t: string | number) => `<button type="button" class="dato" data-mando="${m.caja.querySelector("input")!.id}">${t}</button>`;
/** La fórmula de la ficha con los números de la figura. La muestra src/pantallas/Cuenta.tsx; si la figura no la da, la ficha queda sin ella. */
export function cuenta(raiz: HTMLElement, html: string) { raiz.dataset.cuenta = html; raiz.dispatchEvent(new Event("cuenta", { bubbles: true })); }
/** Casos con nombre: cada botón lleva los mandos a unos valores que conviene mirar. Van sobre los mandos. */
export function casos(ms: Mando[], lista: [string, number[]][]) {
  const f = el("div", "fila"), igual = (v: number[]) => ms.every((m, i) => Math.abs(m.valor() - v[i]) < 1e-9), primero = ms[0].caja;
  f.setAttribute("role", "group"); f.setAttribute("aria-label", "Casos");
  (primero.closest(".mandos") ?? primero).before(f);
  const bs = lista.map(([t, v]) => [boton(f, t, () => ms.forEach((m, i) => m.lleva(v[i]))), v] as const), marca = () => bs.forEach(([b, v]) => b.setAttribute("aria-pressed", String(igual(v))));
  ms.forEach((m) => m.caja.addEventListener("input", marca));
  marca();
}

const alCambiar = curva(...CAMBIA);
/** Anima de 0 a 1 en `ms`, que es uno de los tiempos de src/comun/tiempos.ts: casi siempre FIGURA. Con movimiento reducido salta al final.
 *  Si lo inició un botón, tocarlo otra vez lleva al final. Devuelve cómo pararlo. */
export function anima(ms: number, paso: (u: number) => void) {
  if (quieto()) { paso(1); return () => {}; }
  let id = 0;
  const t0 = performance.now(), de = tocado;
  const para = () => { cancelAnimationFrame(id); if (de && enCurso.get(de) === acaba) enCurso.delete(de); }, acaba = () => { para(); paso(1); };
  const f = (t: number) => { const u = Math.min(1, Math.max(0, (t - t0) / ms)); if (u === 1) return acaba(); paso(alCambiar(u)); id = requestAnimationFrame(f); };
  if (de) enCurso.set(de, acaba);
  id = requestAnimationFrame(f);
  return para;
}

/** Las mismas piezas pasan de un estado al otro. Las tres primeras veces se ve el recorrido entero; después, uno corto. Empezar otro o mover un mando corta el anterior. */
export function viajes(c: Caja) {
  let n = 0, para = () => {};
  const corta = () => { para(); para = () => {}; };
  c.alSalir(corta);
  return { va(paso: (u: number) => void) { corta(); para = n++ < 3 ? anima(FIGURA, paso) : anima(CAMBIO, paso); }, corta };
}
export const entre = (a: number, b: number, u: number) => a + (b - a) * u;

/** Posición del puntero en unidades del dibujo. */
export const punto = (s: SVGSVGElement, e: PointerEvent): P2 => {
  const r = s.getBoundingClientRect(), v = s.viewBox.baseVal;
  return [((e.clientX - r.left) * v.width) / r.width, ((e.clientY - r.top) * v.height) / r.height];
};

/** Arrastre de elementos marcados con data-asa, también con flechas del teclado. */
export function arrastra(s: SVGSVGElement, mueve: (asa: number, p: P2) => void, teclas?: (asa: number, dx: number, dy: number) => void) {
  let asa = -1;
  s.addEventListener("touchstart", (e) => { if ((e.target as Element).closest("[data-asa]")) e.preventDefault(); }, { passive: false });
  s.addEventListener("pointerdown", (e) => { const g = (e.target as Element).closest<SVGElement>("[data-asa]"); if (!g) return; asa = Number(g.dataset.asa); s.setPointerCapture(e.pointerId); e.preventDefault(); });
  s.addEventListener("pointermove", (e) => { if (asa >= 0) mueve(asa, punto(s, e)); });
  for (const t of ["pointerup", "pointercancel"] as const) s.addEventListener(t, () => { asa = -1; });
  s.addEventListener("keydown", (e) => {
    const g = (e.target as Element).closest<SVGElement>("[data-asa]"), d = ({ ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] } as Record<string, number[]>)[e.key];
    if (!g || !d || !teclas) return;
    e.preventDefault();
    const n = Number(g.dataset.asa);
    teclas(n, d[0], d[1]);
    s.querySelector<SVGElement>(`[data-asa="${n}"]`)?.focus();
  });
}

type Montana = { w: number; h: number; lo: number; hi: number; casillas: number; color?: string; puntos?: boolean; pie?: number; cae?: boolean; minimo?: number };
/** Dónde va cada punto de una montaña de puntos, y su radio. */
export function sitios(v: number[], o: Montana) {
  const pie = o.pie ?? 28, G: number[] = [], bw = o.w / o.casillas, orden: P2[] = [];
  let mx = o.minimo ?? 8;
  for (const x of v) { const b = Math.floor(((Math.min(o.hi - 1e-9, Math.max(o.lo, x)) - o.lo) / (o.hi - o.lo)) * o.casillas); G[b] = (G[b] ?? 0) + 1; mx = Math.max(mx, G[b]); orden.push([b, G[b]]); }
  const u = (o.h - pie - 26) / mx, a = Math.min(bw, u);
  return { G, bw, u, pie, r: Math.max(1.5, Math.min(bw, Math.max(a, 5)) * 0.44), p: orden.map(([b, n]): P2 => [(b + 0.5) * bw, o.h - pie - a * (n - 0.5)]) };
}
/** Montaña de resultados: cuenta valores por casillero y los dibuja como barras o puntos. */
export function montana(v: number[], o: Montana) {
  const { G, bw, u, pie, r, p } = sitios(v, o), color = o.color ?? C.estimacion;
  if (o.puntos) return p.map(([x, y], i) => circ(x, y, r, color, o.cae && i === p.length - 1 ? 'class="cae"' : "")).join("");
  return G.map((n, b) => rec(b * bw + 0.6, o.h - pie - n * u, bw - 1.2, n * u, color)).join("");
}

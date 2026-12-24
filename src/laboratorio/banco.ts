import { azar, fijo, type Azar } from "../comun/numeros";
import { anima, boton, C, CAMBIO, circ, dice, el, fila, FIGURA, filete, lin, real, rec, svg, txt, type Caja } from "../figuras/kit";

export type Salida = { real: number; decision?: string };
/** Lo que recibe una dinámica: la caja de dibujo, los mandos que se congelan al apostar y cómo avisar a la página.
 *  Los mandos vacíos o escondidos aparecen al revelar, para explorar. */
export type Mesa = Caja & { semilla: number; mandos: HTMLFieldSetElement; listo(si: boolean): void; revela(s: Salida): void };
export type Juego = (m: Mesa) => { alApostar(v: number): void; previo?(v: number): void };

/** Marcas redondas para un eje. */
export function marcas(lo: number, hi: number, cuantas = 6) {
  const p = 10 ** Math.floor(Math.log10((hi - lo) / cuantas)), paso = [1, 2, 5, 10].map((k) => k * p).find((k) => (hi - lo) / k <= cuantas)!, r: number[] = [];
  for (let x = Math.ceil(lo / paso - 1e-9) * paso; x <= hi + 1e-9; x += paso) r.push(Math.round(x / paso) * paso);
  return r;
}

type Uno = { x: number; si?: boolean };
type Opciones<U extends Uno> = {
  rotulo: string; eje: () => [number, number]; pie: string;
  /** Una repetición. `si` separa los resultados en dos colores. */
  una: (r: Azar) => U; diceUno: (u: U) => string; botones: [string, string];
  cuenta: (l: U[]) => Salida & { dice: string }; linea: () => [number, string]; apuesta: (v: number) => [number, number];
  /** La apuesta se dibuja antes de repetir solo si no delata el valor real. */
  antes?: boolean; veces?: () => number;
};

/** Primero un resultado, después mil. La línea del valor real no aparece hasta el final. */
export function banco<U extends Uno>(m: Mesa, o: Opciones<U>) {
  const lienzo = svg(m.raiz, o.rotulo), habla = dice(m.raiz, "96px"), f = fila(m.raiz);
  let apuesta: number | null = null, uno: U | null = null, l: U[] = [], u = 1, visto = false, tanda = 0, para = () => {};
  const b1 = boton(f, o.botones[0], () => { uno = o.una(azar(m.semilla + 17 * ++tanda)); habla.innerHTML = o.diceUno(uno); b1.textContent = "Repetir"; b1.classList.add("dos"); b2.hidden = false; pinta(); }, true);
  const b2 = boton(f, o.botones[1], () => mil(), true);
  f.hidden = b2.hidden = true;
  /** La recta de la dinámica, más ancha si la apuesta no cabe: recortarla la haría parecer otro número. */
  const recta = (): [number, number] => {
    const [lo, hi] = o.eje();
    if (apuesta === null || !(o.antes || visto)) return [lo, hi];
    const [p, q] = o.apuesta(apuesta), aire = (Math.max(hi, p, q) - Math.min(lo, p, q)) * 0.04;
    return [Math.min(p, q) < lo ? Math.min(p, q) - aire : lo, Math.max(p, q) > hi ? Math.max(p, q) + aire : hi];
  };
  const pinta = () => {
    // Sin apuesta no hay nada que mirar: la recta aparece al escribirla.
    lienzo.s.style.display = apuesta === null ? "none" : ""; habla.hidden = !uno && !visto;
    if (apuesta === null) return;
    const w = lienzo.ancho(), h = w < 560 ? 250 : 310, pie = 52, [lo, hi] = recta(), X = (x: number) => ((Math.max(lo, Math.min(hi, x)) - lo) / (hi - lo)) * (w - 24) + 12, n = Math.min(60, Math.round(w / 12)), a = (w - 24) / n;
    const todos = Array<number>(n).fill(0), si = Array<number>(n).fill(0);
    for (const y of l) { const k = Math.min(n - 1, Math.floor((X(y.x) - 12) / a)); todos[k]++; if (y.si !== false) si[k]++; }
    const alto = (h - pie - 62) / Math.max(8, ...todos), base = h - pie, algun = l.some((y) => y.si === false);
    let s = l.length ? todos.map((t, k) => (algun ? rec(12 + k * a + 0.6, base - t * alto * u, a - 1.2, t * alto * u, "#fff", t ? `stroke="${C.tinta}" stroke-width="1"` : "") : "") + rec(12 + k * a + 0.6, base - si[k] * alto * u, a - 1.2, si[k] * alto * u, C.estimacion)).join("") : "";
    s += lin([12, base], [w - 12, base]) + marcas(lo, hi, w < 560 ? 5 : 8).map((x) => lin([X(x), base], [X(x), base + 7]) + txt(X(x), base + 25, String(x).replace("-", "−"), { a: "middle" })).join("") + txt(w / 2, h - 5, o.pie, { a: "middle" });
    if (uno && !l.length) s += circ(X(uno.x), base - 10, 9, uno.si === false ? "#fff" : C.estimacion, filete);
    if (visto) { const [x, t] = o.linea(), der = X(x) > w * 0.5; s += real([X(x), base], [X(x), 40]) + txt(X(x) + (der ? -8 : 8), 54, t, { a: der ? "end" : "start", color: C.real, halo: "var(--escena)", w: 600 }); }
    if (apuesta !== null && (o.antes || visto)) {
      const [p, q] = o.apuesta(apuesta), xp = X(p), xq = X(q), medio = (xp + xq) / 2, ancla = medio < 80 ? "start" : medio > w - 80 ? "end" : "middle";
      s += lin([xp, 26], [xq, 26], C.tinta, 3) + [xp, xq].map((x) => lin([x, 20], [x, base], C.tinta, 2, 'stroke-dasharray="4 5"')).join("") + txt(ancla === "start" ? 12 : ancla === "end" ? w - 12 : medio, 14, "Apuesta", { a: ancla, w: 600 });
    }
    lienzo.pon(w, h, s);
  };
  const mil = () => {
    const r = azar(m.semilla + 1000 * ++tanda), primera = !visto, n = o.veces?.() ?? 1000, van: U[] = [];
    para();
    // Por tandas cortas, para que la pantalla responda y la montaña se vea crecer.
    const sigue = () => {
      const t = performance.now();
      while (van.length < n && performance.now() - t < 40) van.push(o.una(r));
      const seguido = van.length === n && l !== van;
      l = van;
      if (van.length < n) { u = 1; pinta(); const k = requestAnimationFrame(sigue); para = () => cancelAnimationFrame(k); } else acaba(primera, seguido);
    };
    sigue();
  };
  const acaba = (primera: boolean, seguido: boolean) => {
    visto = true;
    const s = o.cuenta(l);
    habla.innerHTML = s.dice; b1.hidden = true; b2.textContent = "Repetir la simulación"; b2.classList.add("dos");
    if (seguido) para = anima(primera ? FIGURA : CAMBIO, (x) => { u = x; pinta(); }); else pinta();
    if (primera) m.revela(s);
  };
  m.alSalir(() => para());
  m.dibuja(pinta);
  return {
    previo(v: number) { apuesta = Number.isFinite(v) ? v : null; pinta(); },
    alApostar(v: number) { apuesta = v; f.hidden = false; pinta(); },
    /** El diseño de los mandos no se puede simular: la figura sigue con el anterior y lo dice. */
    noSimula(porque: string) { b1.disabled = b2.disabled = true; if (visto) habla.innerHTML = `${porque} La figura muestra el diseño anterior.`; },
    /** Cambió una decisión: después de revelar se ve al momento. */
    rehace() { b1.disabled = b2.disabled = false; if (visto) mil(); else pinta(); },
  };
}
export const soles = (x: number, d = 1) => `${fijo(x, d)} soles`;
export const grupo = (m: Mesa, rotulo: string) => { const d = el("div", "", "", m.mandos); el("p", "rotulo", rotulo, d); return d; };

import { azar, fijo, type Azar } from "../comun/numeros";
import { anima, arrastra, boton, C, CAMBIO, circ, dice, el, fila, FIGURA, filete, lin, r1, real, rec, svg, txt, type Caja } from "../figuras/kit";

export type Salida = { real: number; decision?: string };
/** Lo que recibe una dinámica: la caja de dibujo, los mandos que se congelan al apostar y cómo avisar a la página.
 *  Los mandos vacíos o escondidos aparecen al revelar, para explorar. */
export type Mesa = Caja & { semilla: number; mandos: HTMLFieldSetElement; listo(si: boolean): void; revela(s: Salida): void;
  /** La apuesta se movió con el dedo o con las flechas sobre la figura. */
  propone(v: number): void;
  /** La simulación del caso anterior, en una segunda apuesta: se ve como contorno. */
  previa: unknown[] };
export type Juego = (m: Mesa) => { alApostar(v: number): void; previo?(v: number): void; vista?(): unknown[] };

/** Marcas redondas para un eje. */
export function marcas(lo: number, hi: number, cuantas = 6) {
  const p = 10 ** Math.floor(Math.log10((hi - lo) / cuantas)), paso = [1, 2, 5, 10].map((k) => k * p).find((k) => (hi - lo) / k <= cuantas)!, r: number[] = [];
  for (let x = Math.ceil(lo / paso - 1e-9) * paso; x <= hi + 1e-9; x += paso) r.push(Number((Math.round(x / paso) * paso).toPrecision(10)));
  return r;
}

type Uno = { x: number; si?: boolean };
type Opciones<U extends Uno> = {
  rotulo: string; eje: () => [number, number]; pie: string;
  /** Una repetición. `si` separa los resultados en dos colores. */
  una: (r: Azar) => U; diceUno: (u: U) => string; botones: [string, string];
  cuenta: (l: U[]) => Salida & { dice: string }; linea: () => [number, string];
  /** La línea compara dos formas de hacerlo: va en negro, porque el rojo es solo del valor real. */
  comparada?: boolean;
  /** Dónde se marca la apuesta sobre la recta. Falta si se apostó sobre otra cosa. */
  apuesta?: (v: number) => [number, number];
  /** La apuesta se dibuja antes de repetir solo si no delata el valor real. */
  antes?: boolean; veces?: () => number;
  /** De un punto de la recta a la apuesta, si se puede arrastrar. Solo donde la recta no delata la respuesta. */
  deRecta?: (x: number) => number;
  /** Se llama una vez, al salir el resultado. */
  alRevelar?: () => void;
};

/** Cuántos resultados sueltos caben en la recta, y cuánto espera un mando quieto antes de repetir mil veces. */
const SUELTOS = 6, PAUSA = 200;

/** Primero un resultado, después mil. La línea del valor real no aparece hasta el final. */
export function banco<U extends Uno>(m: Mesa, o: Opciones<U>) {
  const lienzo = svg(el("div", "recta", "", m.raiz), o.rotulo), habla = dice(m.raiz, "96px"), f = fila(m.raiz);
  let apuesta: number | null = null, l: U[] = [], u = 1, visto = false, tanda = 0, para = () => {};
  /** Los primeros resultados, uno por uno, y lo que le falta por caer al último. */
  const sueltos: U[] = [];
  let cae = 1;
  /** La última simulación completa, la que quedó como contorno y el aviso de que un mando se sigue moviendo. */
  let buena: U[] = [], contorno = m.previa as U[], quieto = 0;
  /** Mientras no se registra, la apuesta se arrastra. Al tomarla, la recta no cambia de escala hasta soltarla. */
  let puesta = false, fija: [number, number] | null = null;
  const b1 = boton(f, o.botones[0], () => {
    const y = o.una(azar(m.semilla + 17 * ++tanda));
    sueltos.push(y); habla.innerHTML = o.diceUno(y);
    b1.textContent = "Otra vez"; b1.classList.add("dos"); b1.hidden = sueltos.length === SUELTOS; b2.hidden = false;
    para(); para = anima(CAMBIO, (x) => { cae = x; pinta(); });
  }, true);
  const b2 = boton(f, o.botones[1], () => mil(), true);
  f.hidden = b2.hidden = true;
  if (contorno.length) habla.textContent = "El contorno es la simulación del primer caso.";
  /** La recta de la dinámica, más ancha si la apuesta no cabe: recortarla la haría parecer otro número. */
  const recta = (): [number, number] => {
    const [lo, hi] = o.eje();
    if (fija) return fija;
    if (apuesta === null || !o.apuesta || !(o.antes || visto)) return [lo, hi];
    const [p, q] = o.apuesta(apuesta), aire = (Math.max(hi, p, q) - Math.min(lo, p, q)) * 0.04;
    return [Math.min(p, q) < lo ? Math.min(p, q) - aire : lo, Math.max(p, q) > hi ? Math.max(p, q) + aire : hi];
  };
  const propone = (v: number) => { apuesta = Math.round(v * 10) / 10; m.propone(apuesta); pinta(); };
  const pinta = () => {
    // Sin apuesta no hay nada que mirar: la recta aparece al escribirla.
    const hay = apuesta !== null || !!contorno.length;
    lienzo.s.style.display = hay ? "" : "none"; habla.hidden = !sueltos.length && !visto && !contorno.length;
    if (!hay) return;
    const w = lienzo.ancho(), h = w < 560 ? 250 : 310, pie = 52, [lo, hi] = recta(), X = (x: number) => ((Math.max(lo, Math.min(hi, x)) - lo) / (hi - lo)) * (w - 24) + 12, n = Math.min(60, Math.round(w / 12)), a = (w - 24) / n;
    const todos = Array<number>(n).fill(0), si = Array<number>(n).fill(0);
    for (const y of l) { const k = Math.min(n - 1, Math.floor((X(y.x) - 12) / a)); todos[k]++; if (y.si !== false) si[k]++; }
    const antes = Array<number>(n).fill(0);
    for (const y of contorno) antes[Math.min(n - 1, Math.floor((X(y.x) - 12) / a))]++;
    // Cada montaña a su escala: una puede tener doscientas repeticiones y la otra mil.
    const parte = contorno.length ? (l.length || contorno.length) / contorno.length : 1, alto = (h - pie - 62) / Math.max(8, ...todos, ...antes.map((t) => t * parte)), base = h - pie, algun = l.some((y) => y.si === false);
    let s = l.length ? todos.map((t, k) => (algun ? rec(12 + k * a + 0.6, base - t * alto * u, a - 1.2, t * alto * u, "#fff", t ? `stroke="${C.tinta}" stroke-width="1"` : "") : "") + rec(12 + k * a + 0.6, base - si[k] * alto * u, a - 1.2, si[k] * alto * u, C.estimacion)).join("") : "";
    s += lin([12, base], [w - 12, base]) + marcas(lo, hi, w < 560 ? 5 : 8).map((x) => lin([X(x), base], [X(x), base + 7]) + txt(X(x), base + 25, String(x).replace("-", "−"), { a: "middle" })).join("") + txt(w / 2, h - 5, o.pie, { a: "middle" });
    if (contorno.length) s += `<path d="M12 ${base}${antes.map((t, k) => `V${r1(base - t * parte * alto)}H${r1(12 + (k + 1) * a)}`).join("")}V${base}" fill="none" stroke="${C.tinta}" stroke-width="2"/>`;
    if (!l.length && !visto) sueltos.forEach((y, i) => {
      const debajo = sueltos.slice(0, i).filter((z) => Math.abs(X(z.x) - X(y.x)) < 18).length, fin = base - 10 - 19 * debajo;
      s += circ(X(y.x), i === sueltos.length - 1 ? 40 + (fin - 40) * cae : fin, 9, y.si === false ? "#fff" : C.estimacion, filete);
    });
    if (apuesta !== null && o.apuesta && (o.antes || visto)) {
      const [p, q] = o.apuesta(apuesta), xp = X(p), xq = X(q), medio = (xp + xq) / 2, ancla = medio < 80 ? "start" : medio > w - 80 ? "end" : "middle";
      s += lin([xp, 26], [xq, 26], C.tinta, 3) + [xp, xq].map((x) => lin([x, 20], [x, base], C.tinta, 2, 'stroke-dasharray="4 5"')).join("") + txt(ancla === "start" ? 12 : ancla === "end" ? w - 12 : medio, 14, "Apuesta", { a: ancla, w: 600 });
      if (o.deRecta && !puesta) s += [...new Set([xp, xq])].map((x, i) => `<g data-asa="${i}" class="tirar" tabindex="0" role="slider" aria-label="Apuesta" aria-valuenow="${apuesta}">${rec(x - 22, 4, 44, base - 4, "transparent")}${circ(x, 26, 11, "#fff", filete)}</g>`).join("");
    }
    if (visto) { const [x, t] = o.linea(), der = X(x) > w * 0.5; s += (o.comparada ? lin([X(x), base], [X(x), 40], C.tinta, 3, 'stroke-dasharray="7 5"') : real([X(x), base], [X(x), 40])) + txt(X(x) + (der ? -8 : 8), 54, t, { a: der ? "end" : "start", color: o.comparada ? C.tinta : C.real, halo: "var(--escena)", w: 600 }); }
    lienzo.pon(w, h, s);
  };
  /** Con `pocas`, doscientas repeticiones: es lo que se ve mientras un mando se arrastra. */
  const mil = (pocas = false) => {
    const r = azar(m.semilla + 1000 * ++tanda), primera = !visto, n = pocas ? 200 : (o.veces?.() ?? 1000), van: U[] = [];
    para();
    // Por tandas cortas, para que la pantalla responda y la montaña se vea crecer.
    const sigue = () => {
      const t = performance.now();
      while (van.length < n && performance.now() - t < 40) van.push(o.una(r));
      const seguido = van.length === n && l !== van;
      l = van;
      if (van.length < n) { u = 1; pinta(); const k = requestAnimationFrame(sigue); para = () => cancelAnimationFrame(k); } else { if (!pocas) buena = van; acaba(primera, seguido); }
    };
    sigue();
  };
  const acaba = (primera: boolean, seguido: boolean) => {
    visto = true;
    const s = o.cuenta(l);
    habla.innerHTML = s.dice; b1.hidden = true; b2.textContent = "Repetir la simulación"; b2.classList.add("dos");
    if (seguido) para = anima(primera ? FIGURA : CAMBIO, (x) => { u = x; pinta(); }); else pinta();
    if (primera) { o.alRevelar?.(); m.revela(s); }
  };
  m.alSalir(() => { para(); clearTimeout(quieto); });
  /** Lo que había antes de empezar a mover un mando queda como contorno. */
  const empieza = () => { if (!quieto) contorno = buena; clearTimeout(quieto); quieto = 0; };
  m.dibuja(pinta);
  if (o.deRecta) {
    const deX = (x: number) => { const [lo, hi] = recta(), w = lienzo.ancho(); return lo + ((x - 12) / (w - 24)) * (hi - lo); };
    lienzo.s.addEventListener("pointerdown", (e) => { if ((e.target as Element).closest("[data-asa]")) fija = recta(); });
    arrastra(lienzo.s, (_, [x]) => { const [lo, hi] = recta(); propone(o.deRecta!(Math.max(lo, Math.min(hi, deX(x))))); }, (i, dx, dy) => propone(o.deRecta!(o.apuesta!(apuesta!)[i] + (dx || dy) * 0.1)));
    for (const t of ["pointerup", "pointercancel"] as const) lienzo.s.addEventListener(t, () => { if (fija) { fija = null; pinta(); } });
  }
  return {
    vista: () => buena.slice(0, 1000),
    previo(v: number) { apuesta = Number.isFinite(v) ? v : null; pinta(); },
    alApostar(v: number) { apuesta = v; puesta = true; f.hidden = false; pinta(); },
    /** El diseño de los mandos no se puede simular: la figura sigue con el anterior y lo dice. */
    noSimula(porque: string) {
      b1.disabled = b2.disabled = true;
      if (!visto) return;
      para(); empieza(); l = []; quieto = window.setTimeout(() => { quieto = 0; }, PAUSA);
      habla.innerHTML = `${porque} El contorno es el diseño anterior.`; pinta();
    },
    /** Cambió una decisión: después de revelar se ve al momento. */
    rehace() {
      b1.disabled = b2.disabled = false;
      if (!visto) return pinta();
      empieza(); mil(true); quieto = window.setTimeout(() => { quieto = 0; mil(); }, PAUSA);
    },
  };
}
export const soles = (x: number, d = 1) => `${fijo(x, d)} soles`;
export const grupo = (m: Mesa, rotulo: string) => { const d = el("div", "", "", m.mandos); el("p", "rotulo", rotulo, d); return d; };

import { anima, boton, C, circ, dice, el, fila, FIGURA, lin, mando, svg, txt, type Figura, type P2 } from "./kit";

/** Maneras de acertar 4, 3, 2, 1 y 0 tazas al adivinar. Suman 70. */
const FORMAS = [1, 16, 36, 16, 1];
/** La taza de perfil. Lo que se sirvió primero queda abajo. */
const TAZA = `<svg viewBox="0 0 64 52" aria-hidden="true"><g class="servido"><path class="abajo" d="M12.6 27h34.8l-1.8 12a7 7 0 0 1-7 6H21.4a7 7 0 0 1-7-6z"/><path class="arriba" d="M10.5 13h39l-2.1 14H12.6z"/></g><path d="M9 6h42l-5 33a7 7 0 0 1-7 6H21a7 7 0 0 1-7-6zM50 14c13-3 13 17-3 15" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/></svg>`;

/** Se eligen cuatro tazas y se ve cuántas maneras hay de acertar lo mismo. Los intentos se borran al salir. */
export const tazas: Figura = ({ raiz }) => {
  el("p", "dice", "En cuatro tazas se sirvió primero la leche. Elige cuatro.", raiz);
  const mesa = el("div", "tazas", "", raiz), botones = fila(raiz), dicho = dice(raiz, "64px"), cuenta = el("div", "aciertos", "", raiz), intentos = el("p", "menor", "", raiz);
  mesa.setAttribute("role", "group"); mesa.setAttribute("aria-label", "Ocho tazas");
  let orden: boolean[] = [], elegidas = new Set<number>(), visto = false;
  const veces = [0, 0, 0, 0, 0];
  const piezas = Array.from({ length: 8 }, (_, i) => {
    const b = el("button", "taza", `${TAZA}<small></small>`, mesa);
    b.type = "button";
    b.addEventListener("click", () => { if (visto) return; if (!elegidas.delete(i) && elegidas.size < 4) elegidas.add(i); pinta(); });
    return b;
  });
  const ver = boton(botones, "", () => { if (visto) return nuevo(); visto = true; veces[4 - bien()]++; pinta(); }, true);
  el("p", "menor", "Las 70 maneras de elegir cuatro tazas, según los aciertos", cuenta);
  const barras = FORMAS.map((f, i) => { const d = el("div", "", `<span>${4 - i} de 4</span><i><b style="width:${(100 * f) / 36}%"></b></i><span>${f} de 70</span>`, cuenta); return d; });
  const bien = () => [...elegidas].filter((i) => orden[i]).length;
  function pinta() {
    piezas.forEach((b, i) => {
      const que = visto ? (orden[i] ? "Leche primero" : "Té primero") : "";
      b.setAttribute("aria-pressed", String(elegidas.has(i)));
      b.setAttribute("aria-label", `Taza ${i + 1}${que ? `, ${que.toLowerCase()}` : ""}`);
      b.dataset.primero = visto ? (orden[i] ? "leche" : "te") : "";
      b.querySelector("small")!.textContent = que;
    });
    ver.disabled = elegidas.size !== 4; ver.textContent = visto ? "Otro intento" : "Ver el orden real";
    const k = bien();
    barras.forEach((d, i) => d.classList.toggle("actual", visto && 4 - i === k));
    dicho.textContent = !visto ? `Tazas elegidas: ${elegidas.size} de 4` : `${k} de 4 correctas. ${k === 4 ? "Por suerte ocurre 1 vez de cada 70." : k === 3 ? "Por suerte, acertar al menos tres ocurre 17 veces de cada 70." : "Es un resultado frecuente al adivinar."}`;
    const n = veces.reduce((a, b) => a + b);
    intentos.textContent = n ? `Intentos: ${n}. Con cuatro correctas: ${veces[0]}. Con tres: ${veces[1]}.` : "";
  }
  function nuevo() {
    orden = [true, true, true, true, false, false, false, false];
    for (let i = 7; i; i--) { const j = Math.floor(Math.random() * (i + 1)); [orden[i], orden[j]] = [orden[j], orden[i]]; }
    if (visto) piezas[0].focus({ preventScroll: true });
    elegidas = new Set(); visto = false; pinta();
  }
  nuevo();
};

/** Se estima el dato que falta y después se compara con el histórico. `alVer` avisa si el resultado está a la vista. */
export const snow = (alVer: (visto: boolean) => void): Figura => ({ raiz, dibuja, alSalir }) => {
  const miles = (v: number) => `${Math.floor(v / 1000)}\u00a0${String(v % 1000).padStart(3, "0")}`, ESPERA = 4245, HUBO = 2547;
  el("p", "dice", "Estima cuántas muertes habría habido en 1854 en la segunda zona sin el cambio de agua.", raiz);
  const s = svg(raiz, "Muertes por cólera en 1849 y 1854 en las dos zonas");
  let u = 0, visto = false, para = () => {};
  const m = mando(raiz, { rotulo: "Muertes estimadas para 1854", min: 2000, max: 5000, paso: 5, valor: 3905, formato: miles, alMover: () => pinta() });
  const entrada = m.caja.querySelector("input")!;
  const b = boton(fila(raiz), "Comparar con los datos", () => {
    visto = !visto; entrada.disabled = visto; para();
    b.textContent = visto ? "Estimar de nuevo" : "Comparar con los datos";
    alVer(visto);
    if (visto) para = anima(FIGURA, (x) => { u = x; pinta(); }); else { u = 0; pinta(); }
  }, true);
  el("p", "menor", "Datos: Snow, 1855, tabla XII. Son muertes y no tasas.", raiz);
  function pinta() {
    const w = s.ancho(), h = 320, x0 = 92, x1 = w - 142, y = (v: number) => 280 - ((v - 1800) / 3300) * 262, p = (x: number, v: number): P2 => [x, y(v)], a = m.valor(), hasta = (v: number) => p(x0 + (x1 - x0) * u, 3905 + (v - 3905) * u);
    const raya = `stroke-dasharray="7 6"`, borde = `stroke="${C.tinta}" stroke-width="2"`, cerca = !visto && Math.abs(y(a) - y(2458)) < 20;
    let d = [2000, 3000, 4000, 5000].map((v) => txt(46, y(v) + 5, miles(v), { a: "end" }) + lin([54, y(v)], [60, y(v)], C.tinta, 1)).join("") + lin([60, 12], [60, 290], C.tinta, 1) + lin([60, 290], [x1 + 20, 290], C.tinta, 1) + txt(x0, 312, "1849", { a: "middle" }) + txt(x1, 312, "1854", { a: "middle" });
    d += lin(p(x0, 2261), p(x1, 2458), C.tinta, 3) + circ(...p(x0, 2261), 7, C.tinta) + circ(...p(x1, 2458), 7, C.tinta) + txt(x1 + 14, y(2458) + (visto || cerca ? 22 : 5), `${miles(2458)}, sin cambio`);
    d += lin(p(x0, 3905), p(x1, a), C.tinta, 2.4, raya);
    if (visto) d += lin(p(x0, 3905), hasta(HUBO), C.tinta, 3) + lin(p(x0, 3905), hasta(ESPERA), C.estimacion, 3, raya);
    d += circ(...p(x0, 3905), 7, C.tinta) + circ(...p(x1, a), 7, C.poblacion, borde);
    if (!visto || [ESPERA, HUBO].every((v) => Math.abs(y(a) - y(v)) > 26)) d += txt(x1 + 14, y(a) + (cerca && a <= 2458 ? 40 : cerca ? -4 : 5), "Estimación");
    if (visto && u === 1) d += circ(...p(x1, HUBO), 7, C.tinta) + txt(x1 + 14, y(HUBO) - 3, `${miles(HUBO)}, Lambeth`) + circ(...p(x1, ESPERA), 7, C.estimacion) + txt(x1 + 14, y(ESPERA) + 5, `${miles(ESPERA)}, esperadas`, { color: C.estimacion });
    s.pon(w, h, d);
    s.rotulo(`Sin cambio de agua, las muertes pasaron de 2261 a 2458. En la otra zona partieron de 3905. Estimación: ${a}.${visto ? ` Esperadas: ${ESPERA}. Observadas: ${HUBO}.` : ""}`);
  }
  dibuja(pinta); alSalir(() => para());
};

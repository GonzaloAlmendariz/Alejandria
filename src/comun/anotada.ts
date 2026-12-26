import { bocetos } from "../figuras/bocetos";
import { flechita } from "../figuras/kit";
import { escala, sigue } from "./cabe";
import { despeja, despejado, salidas, tira, type P2 } from "./flechas";

/** <nota-formula>: una fórmula o una frase con notas a mano y flechas hacia sus partes.
 *  El compilador deja la fórmula con trozos marcados (data-n) y la lista de notas; aquí solo se colocan.
 *  Si las notas no caben alrededor, quedan como lista con números, que es como se lee en el teléfono. */
type Caja = { x: number; y: number; r: number; b: number };
type Nota = { li: HTMLElement; lado: string; c: Caja; t: Caja[]; x: number; y: number; w: number; h: number };
const SVG = "http://www.w3.org/2000/svg", AIRE = 46, CALLE = 20;

class Anotada extends HTMLElement {
  private mira?: ResizeObserver;
  private ancho = 0;
  connectedCallback() {
    this.mira = new ResizeObserver(() => { if (Math.abs(this.clientWidth - this.ancho) > 1) this.coloca(); });
    this.mira.observe(this);
    void document.fonts.load('18px "Architects Daughter"').then(() => document.fonts.ready).then(() => {
      // Si todavía no se ha acomodado su sección, la coloca el ResizeObserver cuando aparezca, ya con las letras cargadas.
      if (this.isConnected && (this.ancho || (this.checkVisibility?.({ contentVisibilityAuto: true }) ?? true))) this.coloca();
    });
  }
  disconnectedCallback() { this.mira?.disconnect(); }

  private partes(n: Nota) { return [...this.querySelectorAll(`.anota-ec [data-n="${n.li.dataset.nota}"]`)]; }

  /** El sitio que ocupa un trozo marcado, letra por letra: las cajas de KaTeX son más altas que lo que se ve. */
  private trozo(e: Element, o: DOMRect): Caja {
    const c = { x: Infinity, y: Infinity, r: -Infinity, b: -Infinity }, suma = (q: DOMRect, enc: number) => { if (!q.width) return; c.x = Math.min(c.x, q.left - o.left); c.r = Math.max(c.r, q.right - o.left); c.y = Math.min(c.y, q.top - o.top + q.height * enc); c.b = Math.max(c.b, q.bottom - o.top - q.height * enc); };
    const w = document.createTreeWalker(e, NodeFilter.SHOW_TEXT), r = document.createRange();
    while (w.nextNode()) { if (!w.currentNode.textContent!.replace(/\u200b/g, "").trim()) continue; r.selectNodeContents(w.currentNode); for (const q of r.getClientRects()) suma(q, 0.14); }
    e.querySelectorAll(".frac-line").forEach((l) => suma(l.getBoundingClientRect(), 0));
    return c;
  }

  private renglones(ec: HTMLElement, hueco = 0.3): Caja[] {
    const o = this.getBoundingClientRect(), w = document.createTreeWalker(ec, NodeFilter.SHOW_TEXT), r = document.createRange(), l: Caja[] = [];
    while (w.nextNode()) { if (w.currentNode.parentElement!.closest(".katex-mathml,.oculto")) continue; r.selectNodeContents(w.currentNode); for (const q of r.getClientRects()) if (q.width > 1) l.push({ x: q.left - o.left, r: q.right - o.left, y: q.top - o.top + q.height * hueco, b: q.bottom - o.top - q.height * hueco }); }
    return l;
  }

  /** Una nota que señala el numerador va arriba y una que señala el denominador, abajo: así su flecha no cruza la otra mitad de la fracción. */
  private alLadoLibre(notas: Nota[], W: number) {
    const o = this.getBoundingClientRect(), letras = this.renglones(this.querySelector<HTMLElement>(".anota-ec")!);
    for (const n of notas) {
      if (n.lado === "derecha") continue;
      const c = this.trozo(this.partes(n)[0], o), m = (c.x + c.r) / 2, otro = n.lado === "arriba" ? "abajo" : "arriba", fila = notas.filter((x) => x.lado === otro).length;
      const tapa = (lado: string) => letras.some((l) => l.x < m + 5 && l.r > m - 5 && (lado === "arriba" ? l.b < c.y + 4 : l.y > c.b - 4));
      if (tapa(n.lado) && !tapa(otro) && (W - CALLE * fila) / (fila + 1) >= 150) n.lado = otro;
    }
  }

  coloca() {
    const W = (this.ancho = this.clientWidth), ec = this.querySelector<HTMLElement>(".anota-ec")!, lis = [...this.querySelectorAll<HTMLElement>(".anota-notas>li")];
    if (!W) return;
    this.querySelector(":scope>svg")?.remove();
    this.classList.remove("numerada"); this.classList.add("flechas");
    ec.removeAttribute("style"); ec.classList.remove("larga", "hay-mas"); this.querySelectorAll(".anota-num").forEach((x) => x.remove());
    lis.forEach((l) => l.removeAttribute("style"));
    const notas: Nota[] = lis.map((li) => ({ li, lado: li.dataset.lado!, c: { x: 0, y: 0, r: 0, b: 0 }, t: [], x: 0, y: 0, w: 0, h: 0 }));
    const de = (l: string) => notas.filter((n) => n.lado === l), der = de("derecha"), dentro = ec.firstElementChild as HTMLElement;
    let ancho = dentro.getBoundingClientRect().width;
    const letra = parseFloat(getComputedStyle(ec).fontSize), k = dentro.matches("p") ? 1 : escala(ancho, W, letra);
    if (k < 1) { ec.style.fontSize = `${k * letra}px`; ancho = dentro.getBoundingClientRect().width; }
    if (k === 1 && !dentro.matches("p")) this.alLadoLibre(notas, W);
    const filas = [de("arriba"), de("abajo")], cabe = Math.min(...filas.map((f) => (f.length ? (W - CALLE * (f.length - 1)) / f.length : 999)), der.length ? W - ancho - 72 : 999);
    if (ancho > W + 1 || cabe < 118) return this.lista(notas);
    if (!der.length) ec.style.marginLeft = `${Math.max(0, Math.min((W - ancho) / 2, 200))}px`;
    const tope = Math.min(der.length ? 300 : 216, cabe), mide = () => { const o = this.getBoundingClientRect(); for (const n of notas) {
      // Una frase puede ocupar dos renglones y un símbolo puede repetirse: se marca todo. En la frase, la flecha va al más cercano; en la fórmula, al primero.
      const es = this.partes(n), enFormula = !!es[0].closest(".katex");
      n.t = es.flatMap((e) => (e.closest(".katex") ? [this.trozo(e, o)] : [...e.getClientRects()].map((q) => ({ x: q.left - o.left, r: q.right - o.left, y: q.top - o.top, b: q.bottom - o.top }))));
      n.c = n.t[n.lado === "abajo" && !enFormula ? n.t.length - 1 : 0];
    } };
    for (const n of notas) { n.li.style.maxWidth = `${tope}px`; const q = n.li.getBoundingClientRect(); n.w = Math.ceil(q.width) + 1; n.h = q.height; n.li.style.width = `${n.w}px`; }
    mide();
    // En una frase de varios renglones, la flecha solo llega sin cruzar texto al primero desde arriba y al último desde abajo.
    const p = ec.querySelector<HTMLElement>(":scope>p");
    if (p) { const o = this.getBoundingClientRect().top, q = p.getBoundingClientRect(), alto = parseFloat(getComputedStyle(p).lineHeight); if (notas.some((n) => (n.lado === "arriba" ? n.c.y > q.top - o + alto : n.c.b < q.bottom - o - alto))) return this.lista(notas); }
    for (const f of filas) {
      f.sort((a, b) => a.c.x + a.c.r - b.c.x - b.c.r);
      let x = 0;
      for (const n of f) { n.x = Math.max(x, Math.min(W - n.w, (n.c.x + n.c.r - n.w) / 2)); x = n.x + n.w + CALLE; }
      let fin = W;
      for (const n of [...f].reverse()) { n.x = Math.min(n.x, fin - n.w); fin = n.x - CALLE; }
    }
    const alto = (f: Nota[]) => Math.max(0, ...f.map((n) => n.h)), q0 = ec.getBoundingClientRect(), y0 = q0.top - this.getBoundingClientRect().top;
    ec.style.marginTop = filas[0].length ? `${alto(filas[0]) + AIRE}px` : "";
    mide();
    const arriba = filas[0].length ? alto(filas[0]) : y0, base = arriba + (filas[0].length ? AIRE : 0) + q0.height;
    for (const n of filas[0]) n.y = arriba - n.h;
    for (const n of filas[1]) n.y = base + AIRE - 8;
    der.sort((a, b) => a.c.y - b.c.y);
    let y = -Infinity;
    for (const n of der) { n.x = ancho + 72; n.y = Math.max(y, (n.c.y + n.c.b - n.h) / 2, 0); y = n.y + n.h + 14; }
    const H = Math.max(base, ...notas.map((n) => n.y + n.h));
    ec.style.marginBottom = `${H - base}px`;
    let marca = "", flecha = "";
    for (const n of notas) n.li.style.transform = `translate(${n.x}px,${n.y}px)`;
    const letras = this.renglones(ec), escritas = notas.map((n) => this.renglones(n.li, 0.22)), todo = [...letras, ...escritas.flat()], marco = { x: 0, r: W, y: -16, b: H + 24 };
    notas.forEach((n, i) => {
      const c = n.c, mx = (c.x + c.r) / 2, my = (c.y + c.b) / 2, cx = n.x + n.w / 2;
      for (const q of n.t) marca += `<path class="marca" d="M${q.x - 4} ${q.y + 2}L${q.r + 5} ${q.y - 1}L${q.r + 3} ${q.b + 2}L${q.x - 5} ${q.b}Z"/>`;
      const s = Math.max(n.x + 10, Math.min(n.x + n.w - 10, mx + (cx - mx) * 0.6));
      let p: P2, q: P2, t: P2;
      if (n.lado === "derecha") {
        // Si después de la parte hay más fórmula, la flecha pasa por debajo del renglón.
        const tapa = letras.some((l) => l.x > c.r + 3 && l.y < c.b && l.b > c.y);
        p = [n.x - 8, tapa ? Math.min(n.y + n.h - 4, c.b + 2) : n.y + Math.min(13, n.h / 2)]; q = tapa ? [mx, c.b + 5] : [c.r + 9, my]; t = tapa ? [mx + 14, c.b + 32] : tira(p, q, -0.1);
      }
      else if (n.lado === "arriba") { p = [s, n.y + n.h + 3]; q = [mx, c.y - 6]; t = tira(p, q, cx < mx ? -0.16 : 0.16); }
      else { p = [s, n.y - 3]; q = [mx, c.b + 7]; t = tira(p, q, cx < mx ? 0.16 : -0.16); }
      // Si algo de la fórmula queda en medio, la flecha llega por otro lado de la parte, o da la vuelta por debajo o por encima.
      const a = despejado({ p, q, c: t }, todo, { inicios: escritas[i].length ? salidas(escritas[i]) : [], finales: [[c.r + 9, my], [c.x - 9, my], [mx, c.b + 7], [mx, c.y - 6], [c.r + 14, my], [c.r + 7, c.b + 2], [c.x - 7, c.b + 2]], tiran: [20, 32, 46, 60].flatMap((k): P2[] => [[mx + 14, c.b + k], [mx + 14, c.y - k]]), marco, aire: 1.5 });
      flecha += flechita(a.p, a.q, a.c);
    });
    const s = document.createElementNS(SVG, "svg");
    s.setAttribute("aria-hidden", "true"); s.setAttribute("width", String(W)); s.setAttribute("height", String(H));
    s.innerHTML = marca + flecha;
    this.prepend(s);
  }

  /** Sin sitio para flechas: un número sobre cada parte y el mismo número en su nota. */
  private lista(notas: Nota[]) {
    this.classList.remove("flechas"); this.classList.add("numerada");
    const ec = this.querySelector<HTMLElement>(".anota-ec")!, o = ec.getBoundingClientRect();
    for (const n of notas) n.li.removeAttribute("style");
    for (const n of notas) for (const e of this.partes(n).filter((x, i, l) => !x.closest("pre") || i === (n.lado === "abajo" ? l.length - 1 : 0))) {
      const s = document.createElement("span");
      s.className = "anota-num"; s.textContent = n.li.dataset.nota!; s.setAttribute("aria-hidden", "true");
      if (!e.closest(".katex,pre")) { s.classList.add("seguido"); e.after(s); continue; } // en una frase, el número va detrás de sus palabras
      const c = this.trozo(e, o);
      s.style.left = `${(c.x + c.r) / 2 + ec.scrollLeft}px`; s.style.top = `${n.lado === "abajo" ? c.b + 11 : c.y - 11}px`;
      ec.append(s);
    }
    sigue(ec);
  }
}

/** <nota-boceto>: un dibujo explicado, hecho con las mismas flechas. */
class Boceto extends HTMLElement {
  private mira?: ResizeObserver;
  connectedCallback() {
    let w = 0;
    const pinta = () => { w = this.clientWidth; if (w) this.innerHTML = bocetos[this.dataset.cual!](w, this.dataset.con!.split(" ").map(Number)); const s = this.querySelector("svg"); if (s) despeja(s); };
    this.mira = new ResizeObserver(() => { if (Math.abs(this.clientWidth - w) > 1) pinta(); });
    this.mira.observe(this);
  }
  disconnectedCallback() { this.mira?.disconnect(); }
}

/* En papel la página mide otra cosa: antes de imprimir se colocan las flechas para el ancho de una hoja, y después se devuelven. */
const HOJA = 620, COLUMNA = 290, todas = () => document.querySelectorAll<Anotada>("nota-formula");
addEventListener("beforeprint", () => todas().forEach((n) => { n.style.width = `${n.closest(".columnas") ? COLUMNA : HOJA}px`; n.coloca(); const e = n.querySelector<HTMLElement>(".anota-ec")!; if (e.scrollWidth > e.clientWidth + 1) { e.style.zoom = String((0.98 * e.clientWidth) / e.scrollWidth); e.style.maxWidth = "none"; } }));
addEventListener("afterprint", () => todas().forEach((n) => { n.style.width = ""; n.coloca(); }));

/* Las letras de una fórmula se piden cuando su sección se acomoda, que puede ser después de colocar sus notas: al llegar, se mide otra vez. */
document.fonts.addEventListener("loadingdone", () => todas().forEach((n) => { if (n.matches(".flechas,.numerada") && n.clientWidth) n.coloca(); }));

customElements.define("nota-formula", Anotada);
customElements.define("nota-boceto", Boceto);

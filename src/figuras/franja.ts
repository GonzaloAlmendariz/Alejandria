/** Dibujo y mando a la vez. Si los dos no caben en la pantalla, el último mando usado queda fijo abajo mientras se ve la figura (`.franja` en figuras.css).
 *  Vale para las fichas y para el Laboratorio. En las figuras por pasos manda el recorrido, que ya tiene su propia línea. */
export function franja(raiz: HTMLElement) {
  let uso: HTMLElement | null = null;
  const lugar = (e: Element) => e.getBoundingClientRect(), alto = (s: string, si = (_: CSSStyleDeclaration) => true) => { const e = document.querySelector<HTMLElement>(s); return e && si(getComputedStyle(e)) ? e.offsetHeight : 0; };
  let mira: IntersectionObserver | undefined;
  const mide = () => {
    const ms = [...raiz.querySelectorAll<HTMLElement>(".regla")];
    mira?.disconnect();
    delete raiz.dataset.franja;
    ms.forEach((m) => m.classList.remove("franja", "fija"));
    const dibujos = [...raiz.querySelectorAll("svg.lienzo,canvas.ciudad")].map(lugar).filter((r) => r.height > 60);
    if (!ms.length || !dibujos.length || raiz.querySelector(".rec")) return;
    // Un mando que está antes del dibujo no se puede fijar abajo: al bajar, ya quedó arriba.
    const inicio = Math.min(...dibujos.map((r) => r.top)), abajo = ms.filter((m) => lugar(m).top > inicio);
    if (!uso || !abajo.includes(uso)) uso = abajo[0] ?? null;
    if (!uso) return;
    const menu = alto(".nav", (e) => e.position === "fixed"), atajos = document.querySelector(".salta"), libre = innerHeight - alto(".cab") - menu - (atajos && atajos.compareDocumentPosition(raiz) & Node.DOCUMENT_POSITION_FOLLOWING ? alto(".salta") : 0);
    if (Math.max(...abajo.map((m) => lugar(m).bottom)) - inicio <= libre) return;
    raiz.dataset.franja = "";
    uso.classList.add("franja");
    raiz.style.setProperty("--menu", `${menu}px`);
    // La línea y el fondo de la franja solo se ven mientras está fija.
    mira = new IntersectionObserver(([e]) => e.target.classList.toggle("fija", e.intersectionRatio < 1 && e.boundingClientRect.top > innerHeight / 2), { rootMargin: `0px 0px -${menu + 1}px 0px`, threshold: [0, 0.5, 1] });
    mira.observe(uso);
  };
  const usa = (e: Event) => { const m = (e.target as Element).closest<HTMLElement>(".regla"); if (m && m !== uso) { uso = m; mide(); } };
  // Hay figuras que rehacen su mando al elegir otra opción.
  const rehecho = () => { if (uso && !uso.isConnected) mide(); };
  raiz.addEventListener("click", rehecho);
  raiz.addEventListener("pointerdown", usa);
  raiz.addEventListener("keydown", usa);
  mide();
  // Al llegar las letras, el texto puede ocupar otro alto. Desde que alguien toca la figura ya no se vuelve a medir sola, para que nada se mueva bajo el dedo.
  const alto0 = new ResizeObserver(() => mide());
  alto0.observe(raiz);
  const tocada = () => alto0.disconnect();
  raiz.addEventListener("pointerdown", tocada, { once: true });
  raiz.addEventListener("keydown", tocada, { once: true });
  return { mide, quita() { alto0.disconnect(); mira?.disconnect(); raiz.removeEventListener("click", rehecho); raiz.removeEventListener("pointerdown", usa); raiz.removeEventListener("keydown", usa); delete raiz.dataset.franja; } };
}

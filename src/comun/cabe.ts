/* Una fórmula ancha se achica lo justo para verse entera, hasta 75 % de su tamaño o hasta 18 px, lo que sea menor. Si aun así no cabe, una nota dice que sigue a la derecha, y se desliza con el dedo. */
/** Cuánto achicar una fórmula que mide `mide`, con letra de `letra` px, para que entre en `sitio`. */
export const escala = (mide: number, sitio: number, letra: number) => (mide > sitio + 1 ? Math.max(Math.min(0.75, 18 / letra), Math.floor((sitio / mide) * 1000) / 1000) : 1);

/** Marca si la fórmula no cabe entera y si queda algo por ver a la derecha. */
export function sigue(e: HTMLElement) { e.classList.toggle("larga", e.scrollWidth - e.clientWidth > 3); e.classList.toggle("hay-mas", e.scrollWidth - e.clientWidth - e.scrollLeft > 3); }
document.addEventListener("scroll", (x) => { const e = x.target; if (e instanceof HTMLElement && e.matches(".ec,.anota-ec")) sigue(e); }, { capture: true, passive: true });

/** Ajusta las fórmulas sin notas de una pantalla, y otra vez cuando cambia su ancho. Las que llevan notas se ajustan solas, en anotada.ts. */
export function ajustaFormulas(raiz: HTMLElement) {
  const anchos = new WeakMap<Element, number>();
  const ajusta = (l: HTMLElement[]) => {
    l.forEach((e) => { e.style.fontSize = ""; e.classList.remove("larga", "hay-mas"); });
    const nueva = l.map((e) => { const letra = parseFloat(getComputedStyle(e).fontSize); const k = escala(e.scrollWidth, e.clientWidth, letra); return k < 1 ? letra * k : 0; });
    l.forEach((e, i) => { if (nueva[i]) e.style.fontSize = `${nueva[i]}px`; });
    l.forEach(sigue);
  };
  const mira = new ResizeObserver((l) => ajusta(l.filter((x) => x.contentRect.width && Math.abs((anchos.get(x.target) ?? 0) - x.contentRect.width) > 1).map((x) => { anchos.set(x.target, x.contentRect.width); return x.target as HTMLElement; })));
  const todas = [...raiz.querySelectorAll<HTMLElement>(".ec:not(:has(nota-formula))")];
  todas.forEach((e) => mira.observe(e));
  // Las letras de una fórmula llegan después de su caja y cambian lo que mide.
  const letras = () => ajusta(todas.filter((e) => anchos.has(e) && e.isConnected));
  document.fonts.addEventListener("loadingdone", letras);
  return () => { mira.disconnect(); document.fonts.removeEventListener("loadingdone", letras); };
}

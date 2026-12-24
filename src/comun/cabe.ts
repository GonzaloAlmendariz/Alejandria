/* Una fórmula ancha se achica lo justo para verse entera, hasta 75 % de su tamaño. Si aun así no cabe, su borde se desvanece para indicar que sigue y se desliza con el dedo. */
const MINIMO = 0.75;

/** Cuánto achicar algo que mide `mide` para que entre en `sitio`. */
export const escala = (mide: number, sitio: number) => (mide > sitio + 1 ? Math.max(MINIMO, Math.floor((sitio / mide) * 1000) / 1000) : 1);

/** Marca si queda fórmula por ver a la derecha. */
export function sigue(e: HTMLElement) { e.classList.toggle("sigue", e.scrollWidth - e.clientWidth - e.scrollLeft > 3); }
document.addEventListener("scroll", (x) => { const e = x.target; if (e instanceof HTMLElement && e.matches(".ec,.anota-ec")) sigue(e); }, { capture: true, passive: true });

/** Ajusta las fórmulas sin notas de una pantalla, y otra vez cuando cambia su ancho. Las que llevan notas se ajustan solas, en anotada.ts. */
export function ajustaFormulas(raiz: HTMLElement) {
  const anchos = new WeakMap<Element, number>();
  const ajusta = (l: HTMLElement[]) => {
    l.forEach((e) => { e.style.fontSize = ""; });
    const k = l.map((e) => escala(e.scrollWidth, e.clientWidth));
    l.forEach((e, i) => { if (k[i] < 1) e.style.fontSize = `${k[i] * parseFloat(getComputedStyle(e).fontSize)}px`; });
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

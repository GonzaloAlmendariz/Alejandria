import { useLayoutEffect, type RefObject } from "react";

const PARTES = ["calc", "formula", "vecinas"], AIRE = 48;

/** Junto a una figura alta sobra espacio: suben a ocuparlo, si caben, la calculadora, la fórmula y las fichas vecinas.
 *  Se decide al dibujarse la figura y al cambiar el ancho, nunca mientras alguien mueve un mando. */
export function useReparto(ref: RefObject<HTMLDivElement | null>, id: string) {
  useLayoutEffect(() => {
    const fic = ref.current, figura = fic?.querySelector<HTMLElement>(":scope>.escena>.figura"), txt = fic?.querySelector(":scope>.txt");
    if (!fic || !figura || !txt) return;
    let ancho = 0, fuera = false;
    const reparte = () => {
      delete fic.dataset.sube;
      if (!matchMedia("(min-width:961px)").matches) return;
      let sube: string[] = [];
      for (const p of PARTES) {
        if (!txt.querySelector(`:scope>.${p}`)) continue;
        // Si las dos listas de vecinas no caben, se prueba solo con la primera.
        for (const q of p === "vecinas" ? [p, "vecina"] : [p]) {
          fic.dataset.sube = [...sube, q].join(" ");
          if (figura.parentElement!.clientHeight - 64 - figura.offsetHeight <= AIRE) { sube = [...sube, q]; break; }
        }
      }
      if (sube.length) fic.dataset.sube = sube.join(" "); else delete fic.dataset.sube;
    };
    const mira = new ResizeObserver(() => {
      if (figura.offsetHeight < 80 || innerWidth === ancho) return;
      ancho = innerWidth;
      // Se reparte antes de pintar, para que nadie vea moverse las piezas, y otra vez si faltaba llegar alguna letra.
      reparte();
      if (document.fonts.status !== "loaded") void document.fonts.ready.then(() => requestAnimationFrame(() => { if (!fuera) reparte(); }));
    });
    mira.observe(figura);
    return () => { fuera = true; mira.disconnect(); delete fic.dataset.sube; };
  }, [ref, id]);
}

import { useLayoutEffect, type RefObject } from "react";

const PARTES = ["calc", "vecinas"], AIRE = 48;

/** La fórmula va junto a la idea, a la vista al abrir, salvo que ahí se corte o pierda sus flechas.
 *  Junto a una figura alta sobra espacio: suben a ocuparlo, si caben, la calculadora y las fichas vecinas.
 *  Si la figura es más baja que el texto, la calculadora o las fichas vecinas pasan debajo de ella.
 *  Se decide al dibujarse la figura y al cambiar el ancho, nunca mientras alguien mueve un mando. */
export function useReparto(ref: RefObject<HTMLDivElement | null>, id: string) {
  useLayoutEffect(() => {
    const fic = ref.current, figura = fic?.querySelector<HTMLElement>(":scope>.escena>.figura"), txt = fic?.querySelector(":scope>.txt");
    if (!fic || !figura || !txt) return;
    let ancho = 0, fuera = false;
    const reparte = () => {
      delete fic.dataset.sube; delete fic.dataset.bajo; fic.style.removeProperty("--bajo");
      if (!matchMedia("(min-width:961px)").matches) return;
      let sube: string[] = [];
      const formula = txt.querySelector<HTMLElement>(":scope>.formula");
      if (formula) {
        const nota = formula.querySelector<HTMLElement & { coloca(): void }>("nota-formula"), sola = nota?.matches(".numerada");
        fic.dataset.sube = "formula";
        nota?.coloca();
        const ec = nota?.querySelector(".anota-ec>*") ?? formula, corta = [ec, ...ec.querySelectorAll(".katex-display")].some((x) => x.scrollWidth > (nota ?? formula).clientWidth + 1);
        if (corta || (!sola && nota?.matches(".numerada"))) { delete fic.dataset.sube; nota?.coloca(); } else sube = ["formula"];
      }
      for (const p of PARTES) {
        if (!txt.querySelector(`:scope>.${p}`)) continue;
        // Si las dos listas de vecinas no caben, se prueba solo con la primera.
        for (const q of p === "vecinas" ? [p, "vecina"] : [p]) {
          fic.dataset.sube = [...sube, q].join(" ");
          if (figura.parentElement!.clientHeight - 64 - figura.offsetHeight <= AIRE) { sube = [...sube, q]; break; }
        }
      }
      if (sube.length) fic.dataset.sube = sube.join(" "); else delete fic.dataset.sube;
      const libre = (): number => figura.parentElement!.clientHeight - 64 - figura.offsetHeight - parseFloat(fic.style.getPropertyValue("--bajo") || "0");
      for (const p of ["calc", "vecinas", "acciones"]) {
        // Los botones solo bajan cuando, con lo demás, todavía queda un vacío grande.
        const antes: string = fic.dataset.bajo ?? "";
        if (!txt.querySelector(`:scope>.${p}`) || sube.some((x) => p.startsWith(x)) || (p === "vecinas" && antes) || libre() < (p === "acciones" ? 200 : 120)) continue;
        const alto = figura.parentElement!.clientHeight;
        fic.dataset.bajo = `${antes} ${p}`.trim();
        guarda();
        // Si lo de abajo alarga la entrada, el vacío solo cambia de lado.
        if (figura.parentElement!.clientHeight > alto + AIRE) { if (antes) fic.dataset.bajo = antes; else delete fic.dataset.bajo; guarda(); }
      }
    };
    // Lo que va debajo puede crecer, como el resultado de la calculadora: la figura le guarda siempre el sitio que ocupa.
    const guarda = () => {
      const alto = (p: string) => (fic.dataset.bajo?.includes(p) ? txt.querySelector<HTMLElement>(`:scope>.${p}`)!.offsetHeight : 0), a = alto("acciones");
      fic.style.setProperty("--bajo-botones", `${a}px`); fic.style.setProperty("--bajo", `${a + alto("calc") + alto("vecinas")}px`);
    };
    const debajo = new ResizeObserver(guarda);
    txt.querySelectorAll(":scope>:is(.calc,.vecinas,.acciones)").forEach((e) => debajo.observe(e));
    const mira = new ResizeObserver(() => {
      if (figura.offsetHeight < 80 || innerWidth === ancho) return;
      ancho = innerWidth;
      // Se reparte antes de pintar, para que nadie vea moverse las piezas, y otra vez si faltaba llegar alguna letra.
      reparte();
      if (document.fonts.status !== "loaded") void document.fonts.ready.then(() => requestAnimationFrame(() => { if (!fuera) reparte(); }));
    });
    mira.observe(figura);
    // Una letra que llega tarde cambia lo que mide la fórmula. Después de abrir ya no se mueve nada.
    const letras = () => { if (ancho) reparte(); }, n = setTimeout(() => document.fonts.removeEventListener("loadingdone", letras), 3000);
    document.fonts.addEventListener("loadingdone", letras);
    return () => { fuera = true; clearTimeout(n); document.fonts.removeEventListener("loadingdone", letras); mira.disconnect(); debajo.disconnect(); delete fic.dataset.sube; delete fic.dataset.bajo; };
  }, [ref, id]);
}

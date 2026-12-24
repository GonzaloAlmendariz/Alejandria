import { useLayoutEffect, useRef } from "react";
import { claves, donde } from "../comun/simbolos";
import { quieto } from "../comun/piezas";

const FORMULA = ".fic .formula", regla = (e: Element) => e.closest<HTMLElement>(".fic .regla[data-letra]");

/** El mando que mueve un símbolo de la fórmula, si la figura lo anotó. */
export const mandoDe = (simbolo: Element) => { const l = claves(simbolo); return [...document.querySelectorAll<HTMLElement>(".fic .regla[data-letra]")].find((r) => l.includes(r.dataset.letra!))?.querySelector("input") ?? null; };

/** Lleva a un mando. La página solo se desplaza si no se ve. */
export function mueve(mando: HTMLElement) {
  const r = mando.closest(".regla")!.getBoundingClientRect(), arriba = document.querySelector<HTMLElement>(".cab")?.offsetHeight ?? 0;
  if (r.top < arriba || r.bottom > innerHeight - 80) mando.scrollIntoView({ block: "center", behavior: quieto() ? "instant" : "smooth" });
  mando.focus({ preventScroll: true });
}

/** La fórmula principal con los números de la figura (`cuenta` en src/figuras/kit.ts). Se escribe sin pasar por React, porque cambia en cada paso del mando.
 *  Mientras se usa un mando, su letra y sus números quedan marcados. Tocar un número lleva a su mando. */
export function Cuenta() {
  const aqui = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    const ficha = aqui.current!.closest<HTMLElement>(".fic")!, formula = ficha.querySelector<HTMLElement>(FORMULA)!, caja = document.createElement("div");
    caja.className = "con-numeros";
    let usado: HTMLElement | null = null, letras: HTMLElement[] = [];
    const marca = () => caja.querySelectorAll<HTMLElement>(".dato").forEach((d) => d.classList.toggle("movido", d.dataset.mando === usado?.id));
    const pon = () => {
      const html = ficha.querySelector<HTMLElement>("[data-cuenta]")?.dataset.cuenta;
      if (!html) return;
      caja.innerHTML = html;
      caja.querySelectorAll<HTMLElement>(".dato").forEach((d) => d.setAttribute("aria-label", `${d.textContent}. ${ficha.querySelector(`label[for="${d.dataset.mando}"]>span`)?.textContent ?? ""}`));
      if (!caja.isConnected) formula.append(caja);
      marca();
    };
    const usa = (m: HTMLElement | null) => {
      if (m === usado) return;
      usado = m;
      letras.forEach((e) => e.classList.remove("movido"));
      const l = m && regla(m)?.dataset.letra;
      letras = l ? donde(formula, l) : [];
      letras.forEach((e) => e.classList.add("movido"));
      marca();
    };
    const mano = (e: Event) => { const t = e.target as HTMLElement; if (t.matches(".escena .regla>input")) usa(t); };
    const toca = (e: Event) => {
      const t = e.target as Element, d = t.closest<HTMLElement>(".con-numeros .dato"), m = d && document.getElementById(d.dataset.mando!);
      if (m) { usa(m); mueve(m); } else if (!t.closest(".regla") && document.activeElement !== usado) usa(null);
    };
    const sale = (e: Event) => { if (e.target === usado) usa(null); };
    pon();
    ficha.addEventListener("cuenta", pon); ficha.addEventListener("input", mano); ficha.addEventListener("focusin", mano); ficha.addEventListener("focusout", sale); document.addEventListener("click", toca);
    return () => { usa(null); caja.remove(); ficha.removeEventListener("cuenta", pon); ficha.removeEventListener("input", mano); ficha.removeEventListener("focusin", mano); ficha.removeEventListener("focusout", sale); document.removeEventListener("click", toca); };
  }, []);
  return <span ref={aqui} hidden />;
}

import { useEffect, useRef, useState, type ReactNode } from "react";

/* Atajos para practicar una serie de problemas con el teclado, en el Repaso y en los problemas mezclados. Se apagan en Ajustes, en cada equipo. */
const CLAVE = "alejandria-atajos";
let encendidos = true;
try { encendidos = localStorage.getItem(CLAVE) !== "no"; } catch { /* quedan encendidos */ }
export const conAtajos = () => encendidos;
export function ponAtajos(si: boolean) { encendidos = si; try { localStorage.setItem(CLAVE, si ? "si" : "no"); } catch { /* vale hasta cerrar */ } }

const ESCRIBE = "input,textarea,select,[contenteditable=true]";

/** Las letras van a la opción y los números, a la seguridad de la respuesta. Donde tocar una opción ya responde, la letra solo la marca con el foco y Enter la confirma.
 *  Con `sigue`, Enter después de responder pasa al problema siguiente. */
export function Atajos({ children, directa = false, sigue }: { children: ReactNode; /** Elegir una opción todavía no responde. */ directa?: boolean; sigue?: () => void }) {
  const ref = useRef<HTMLDivElement>(null), lista = useRef<HTMLDetailsElement>(null), [hay] = useState(conAtajos), pasa = useRef(sigue);
  pasa.current = sigue;
  useEffect(() => {
    if (!hay) return;
    const oye = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement, raiz = ref.current!;
      if (e.defaultPrevented || e.repeat || e.ctrlKey || e.metaKey || e.altKey || document.querySelector("dialog[open]") || !(t === document.body || raiz.contains(t))) return;
      if (e.key === "Enter") {
        // Desde el campo ya comprobado o desde la opción elegida. En cualquier otro botón, Enter hace lo de siempre.
        const listo = t === document.body || (t.matches(".resp input") && raiz.querySelector(".pro .dicho")) || t.matches(".opciones [aria-pressed=true]");
        if (pasa.current && listo) { e.preventDefault(); pasa.current(); }
        return;
      }
      if (t.matches(ESCRIBE)) return;
      if (e.key === "?") { e.preventDefault(); lista.current!.open = !lista.current!.open; if (lista.current!.open) lista.current!.scrollIntoView({ block: "nearest" }); return; }
      // Un número escrito fuera del campo empieza la respuesta en él.
      const campo = raiz.querySelector<HTMLInputElement>(".resp input");
      if (!directa && campo && /^[\d(√−-]$/.test(e.key)) return campo.focus();
      const letra = /^[a-e]$/i.test(e.key) ? e.key.toLowerCase().charCodeAt(0) - 97 : -1;
      const b = letra >= 0 ? raiz.querySelectorAll<HTMLButtonElement>(".opciones .b")[letra] : /^[1-4]$/.test(e.key) ? raiz.querySelectorAll<HTMLButtonElement>(".rep-seguridad .b")[Number(e.key) - 1] : undefined;
      if (!b || b.disabled) return;
      e.preventDefault(); b.focus(); if (directa || letra < 0) b.click();
    };
    document.addEventListener("keydown", oye);
    return () => document.removeEventListener("keydown", oye);
  }, [hay, directa]);
  return <div ref={ref} className={hay ? "con-atajos" : undefined}>{children}{hay && <details ref={lista} className="atajos"><summary>Atajos de teclado</summary><dl>
    <div><dt><kbd>A</kbd> a <kbd>E</kbd></dt><dd>{directa ? "Elegir una opción" : "Ir a una opción. Enter la confirma"}</dd></div>
    {directa && <div><dt><kbd>1</kbd> a <kbd>4</kbd></dt><dd>Seguridad de la respuesta, en el orden de los botones</dd></div>}
    <div><dt><kbd>Enter</kbd></dt><dd>Comprobar y, después de responder, pasar al siguiente</dd></div>
    <div><dt><kbd>?</kbd></dt><dd>Abrir o cerrar esta lista</dd></div></dl><p className="menor">Se apagan en <a href="#/ajustes">Ajustes</a>.</p></details>}</div>;
}

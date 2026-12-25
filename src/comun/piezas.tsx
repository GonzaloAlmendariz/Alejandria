import { useEffect, useRef, useState, type ReactNode } from "react";
import { abiertas, capituloDe, porId, traeFicha } from "../catalogo";
import type { Estado } from "../avance/eventos";

export const Html = ({ html, clase = "leer", como: E = "div" }: { html: string; clase?: string; como?: "div" | "p" | "span" | "dd" | "dt" | "h3" | "h4" | "b" }) => <E className={clase || undefined} dangerouslySetInnerHTML={{ __html: html }} />;
/** El texto de un título, con sus fórmulas en letras corrientes. */
export const llano = (html: string) => { if (!html.includes("<")) return html; const b = new DOMParser().parseFromString(html, "text/html").body; b.querySelectorAll(".katex-html,annotation").forEach((x) => x.remove()); return b.textContent!.replace(/\s+/g, " ").trim(); };
/** El dibujo de cada capítulo, sin su etiqueta `<svg>`: mide 400 por 283. */
const PORTADAS = import.meta.glob<string>("../figuras/portadas/*.svg", { eager: true, query: "?raw", import: "default" });
export const Portada = ({ n }: { n: number }) => <svg viewBox="0 0 400 283" aria-hidden="true" dangerouslySetInnerHTML={{ __html: PORTADAS[`../figuras/portadas/${String(n).padStart(2, "0")}.svg`] ?? "" }} />;
export const Boton = ({ children, principal, ...r }: { children: ReactNode; principal?: boolean } & React.ButtonHTMLAttributes<HTMLButtonElement>) => <button type="button" {...r} className={`${principal ? "b" : "b dos"} ${r.className ?? ""}`}>{children}</button>;

/** El avance de una ficha en un cuadro. Siempre va con su nombre escrito al lado o en la misma fila. */
export const Marca = ({ estado }: { estado: Estado }) => <i className={`bloque ${estado === "vista" ? "abierta" : estado.replace(" ", "-")}`} aria-hidden="true" />;

export function ve(ruta: string) { location.hash = ruta; }
/** Abre el buscador desde cualquier pantalla. */
export const abreBuscador = () => dispatchEvent(new Event("buscar"));
export const quieto = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Al tocar un término dentro de un texto se abre su idea en una frase, sin salir de la página. */
export function VistaBreve() {
  const [id, pon] = useState<string | null>(null), ref = useRef<HTMLDialogElement>(null), f = id ? porId.get(id) : undefined, formula = id ? abiertas.get(id)?.formula : undefined;
  useEffect(() => {
    // La fórmula viene con la ficha: se trae antes de abrir el cuadro, para que no crezca a media lectura.
    const abre = (t: string) => void traeFicha(t).catch(() => null).then(() => pon(t));
    const oye = (e: MouseEvent) => { const t = (e.target as Element).closest<HTMLElement>("[data-termino]"); if (t) abre(t.dataset.termino!); };
    const tecla = (e: KeyboardEvent) => { const t = e.target as HTMLElement; if ((e.key === "Enter" || e.key === " ") && t.dataset?.termino) { e.preventDefault(); abre(t.dataset.termino); } };
    document.addEventListener("click", oye); document.addEventListener("keydown", tecla);
    return () => { document.removeEventListener("click", oye); document.removeEventListener("keydown", tecla); };
  }, []);
  useEffect(() => { if (f && !ref.current?.open) ref.current?.showModal(); }, [f]);
  return <dialog ref={ref} onClose={() => pon(null)} onClick={(e) => { if (e.target === ref.current) ref.current.close(); }} aria-label={f?.titulo}>
    {f && <div className="vista">
      <p className="menor">Capítulo {f.cap}, {capituloDe(f.cap).titulo}</p>
      <h3>{f.titulo}</h3>
      {f.escrita ? <Html html={f.respuesta} /> : <p className="leer">Esta ficha todavía no está escrita.</p>}
      {formula && <Html html={formula} clase="ec" />}
      <div className="fila" style={{ marginTop: 16 }}><Boton principal onClick={() => { ref.current?.close(); ve(`/ficha/${f.id}`); }}>Abrir la ficha</Boton><EnOtraVentana id={f.id} alAbrir={() => ref.current?.close()} /><Boton onClick={() => ref.current?.close()}>Seguir leyendo</Boton></div>
    </div>}
  </dialog>;
}

/** Solo en la app de escritorio: la ficha se abre en otra ventana, para leer dos a la vez. */
export const EnOtraVentana = ({ id, alAbrir }: { id: string; alAbrir?: () => void }) => { const abre = window.alejandriaEscritorio?.abreOtra; return abre ? <Boton aria-label={`Abrir ${porId.get(id)?.titulo} en otra ventana`} onClick={() => { void abre(id); alAbrir?.(); }}>Abrir en otra ventana</Boton> : null; };

export function Copiable({ texto, rotulo }: { texto: string; rotulo: string }) {
  const [dicho, pon] = useState("");
  return <div className="fila" style={{ alignItems: "center", marginTop: 8 }}><Boton onClick={() => navigator.clipboard.writeText(texto).then(() => pon("Copiado."), () => pon("No se pudo copiar. Selecciónalo y cópialo con el teclado."))}>{rotulo}</Boton><span className="menor" aria-live="polite">{dicho}</span></div>;
}

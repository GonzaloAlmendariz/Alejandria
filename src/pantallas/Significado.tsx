import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Boton, Html, quieto, ve } from "../comun/piezas";
import { useDespues } from "../comun/ritmo";
import { llega } from "../comun/salto";
import { citado, enunciado, type Citado } from "../comun/citado";
import { ajustaFormulas } from "../comun/cabe";
import { mandoDe, mueve } from "./Cuenta";
import { traeFicha } from "../catalogo";
import { definidos, tabla } from "../comun/simbolos";
import type { Ficha } from "../tipos";

type Suelto = { e: HTMLElement; clave: string };
type Abierto = { clave: string; citado?: Citado; margen: HTMLElement | null };
const FORMULA = ".anota-ec,.ec,.katex", AJENO = "button,a,input,summary,.termino,.escena,.nota dt,.significado,.con-numeros", CERCA = 22;

/** El margen empieza debajo del título de la sección, que queda fijo al bajar. El título reserva el alto del margen para que al final los dos suban juntos. */
const mideTitulo = (ancho: HTMLElement, h2: HTMLElement) => {
  ancho.style.setProperty("--alto-titulo", `${h2.offsetHeight + 16}px`);
  ancho.style.setProperty("--alto-margen", `${Math.max(0, ...[...ancho.querySelectorAll<HTMLElement>(":scope>.al-margen")].map((x) => x.offsetHeight))}px`);
};

/** Un símbolo se explica donde se está leyendo: en el margen del título, o en una hoja abajo si no hay margen.
 *  Vale con el dedo, con el puntero y con el teclado: cada fórmula es una parada y las flechas recorren sus símbolos. */
export function Significado({ f, modo }: { f: Ficha; modo: string }) {
  const T = useMemo(() => tabla(f.secciones.flatMap((s) => (s.tipo === "notacion" ? [...(s.filas ?? []), ...(s.previas ?? [])] : []))), [f]);
  const [abierto, pon] = useState<Abierto | null>(null), hoja = useRef<HTMLElement>(null), tocado = useRef<HTMLElement | null>(null), listas = useRef(new Map<Element, Suelto[]>());

  /** Prepara una fórmula la primera vez que hace falta. */
  const de = (x: Element) => {
    let l = listas.current.get(x);
    if (!l) {
      l = definidos(x, T).filter((s) => !s.e.closest(AJENO));
      listas.current.set(x, l);
      l.forEach((s) => s.e.classList.add("definido"));
      if (l.length && x.matches(".anota-ec,.ec")) { const h = x as HTMLElement; h.tabIndex = 0; h.setAttribute("role", "group"); h.setAttribute("aria-label", "Fórmula. Las flechas recorren sus símbolos y Enter muestra su significado."); }
    }
    return l;
  };
  const formulas = () => [...document.querySelectorAll("[data-ficha] :is(.anota-ec,.ec,.katex)")].filter((x) => !x.parentElement!.closest(FORMULA) && !x.closest(AJENO));

  const faltan = useRef<Element[] | null>(null);
  useEffect(() => { faltan.current = null; const l = listas.current; return () => { l.clear(); pon(null); }; }, [f, modo]);
  useDespues(() => { const x = (faltan.current ??= formulas()).shift(); if (x) de(x); return !x; }, `${f.id} ${modo}`);

  const conTeclado = useRef(false);
  const abre = (s: Suelto, c?: Citado) => {
    const ancho = s.e.closest<HTMLElement>(".ancho"), h2 = ancho?.querySelector<HTMLElement>(":scope>h2");
    tocado.current = s.e;
    if (ancho && h2) mideTitulo(ancho, h2);
    pon({ clave: s.clave, citado: c, margen: h2 && matchMedia("(min-width:1200px)").matches && getComputedStyle(h2).position === "sticky" ? ancho : null });
  };

  /** Al cerrar, el teclado vuelve a lo que se tocó. */
  const cierra = () => { if (hoja.current?.contains(document.activeElement)) tocado.current?.focus({ preventScroll: true }); pon(null); };

  /** Una cita de esta ficha, o la regla que un paso toma de otra. */
  const muestra = async (e: HTMLElement) => {
    const { regla, cita } = e.dataset, otra = regla ? await traeFicha(regla).catch(() => null) : null, c = regla ? otra && enunciado(otra, cita) : citado(f, cita!);
    if (!e.isConnected) return; // mientras llegaba, se pasó a otra página
    if (c) abre({ e, clave: "" }, c); else if (regla) ve(`/ficha/${regla}`);
  };

  useEffect(() => {
    const marca = (l: Suelto[], i: number) => { l.forEach((s, k) => s.e.classList.toggle("elegido", k === i)); if (i >= 0) l[i].e.scrollIntoView({ block: "nearest", inline: "nearest" }); };
    const toca = (e: MouseEvent) => {
      const t = e.target as Element;
      if (t.closest(".significado")) return;
      const c = t.closest<HTMLElement>("[data-cita],[data-regla]");
      if (c) { conTeclado.current = !e.detail; if (c === tocado.current?.closest(".tocado")) pon(null); else void muestra(c); return; }
      const x = t.closest("[data-ficha]") && !t.closest(AJENO) && (t.closest(".anota-ec,.ec") ?? t.closest(".katex"));
      let s: Suelto | undefined, d = CERCA;
      // El más cercano al dedo: en una fracción, el punto tocado puede caer en una capa vacía.
      if (x && !getSelection()?.toString()) for (const y of de(x)) {
        const a = y.e.getBoundingClientRect(), v = Math.hypot(Math.max(a.left - e.clientX, 0, e.clientX - a.right), Math.max(a.top - e.clientY, 0, e.clientY - a.bottom)) + 0.01 * Math.hypot(e.clientX - (a.left + a.right) / 2, e.clientY - (a.top + a.bottom) / 2);
        if (v < d) { d = v; s = y; }
      }
      if (s) abre(s); else pon(null);
    };
    const tecla = (e: KeyboardEvent) => {
      if (e.key === "Escape") { cierra(); return; }
      const x = e.target as HTMLElement, paso = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      if (x.matches?.(".cita") && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); x.click(); return; }
      if (!x.matches?.("[data-ficha] :is(.anota-ec,.ec)") || (!paso && e.key !== "Enter" && e.key !== " ")) return;
      const l = de(x), i = l.findIndex((s) => s.e.classList.contains("elegido"));
      if (!l.length) return;
      e.preventDefault();
      if (paso) marca(l, Math.max(0, Math.min(l.length - 1, i + paso))); else if (i >= 0) abre(l[i]); else marca(l, 0);
    };
    const sale = (e: FocusEvent) => { const x = e.target as HTMLElement; if (x.matches?.(".anota-ec,.ec")) marca(listas.current.get(x) ?? [], -1); };
    document.addEventListener("click", toca); document.addEventListener("keydown", tecla); document.addEventListener("focusout", sale);
    return () => { document.removeEventListener("click", toca); document.removeEventListener("keydown", tecla); document.removeEventListener("focusout", sale); };
  }, [T, f]);

  // El tocado se resalta y los demás lugares donde sale quedan subrayados.
  useEffect(() => {
    if (!abierto) return;
    const e = tocado.current!, otros = (abierto.citado ? [] : formulas().flatMap(de)).filter((s) => s.clave === abierto.clave && s.e !== e).map((s) => s.e);
    if (abierto.citado && conTeclado.current) hoja.current!.focus({ preventScroll: true });
    const ajuste = ajustaFormulas(hoja.current!);
    e.classList.add("tocado"); otros.forEach((o) => o.classList.add("tambien"));
    const alto = abierto.margen; if (alto) mideTitulo(alto, alto.querySelector<HTMLElement>(":scope>h2")!);
    if (!abierto.margen) { const b = e.getBoundingClientRect(), y = hoja.current!.getBoundingClientRect().top; if (b.bottom > y - 12) scrollBy({ top: b.bottom - y + 40, behavior: quieto() ? "auto" : "smooth" }); }
    return () => { ajuste(); e.classList.remove("tocado"); otros.forEach((o) => o.classList.remove("tambien")); };
  }, [abierto]);
  // Al cerrarlo, el título vuelve a reservar solo lo que ocupan los pasos.
  const margen = abierto?.margen;
  useEffect(() => (margen ? () => mideTitulo(margen, margen.querySelector<HTMLElement>(":scope>h2")!) : undefined), [margen]);

  const r = abierto && T.get(abierto.clave), c = abierto?.citado;
  if (!abierto || (!r && !c)) return null;
  const mando = r && !tocado.current?.closest("section") && mandoDe(tocado.current!);
  return createPortal(<aside ref={hoja} tabIndex={-1} className={`significado ${abierto.margen ? "al-margen" : "abajo"}`} role="status">
    <div className="titulo"><Html html={c ? c.titulo : r!.simbolo} clase="" como="div" /><Boton className="chico" onClick={cierra}>Cerrar</Boton></div>
    {c ? <>{c.partes.map((p, i) => <div className="resultado" key={i}>{p.titulo && <Html html={p.titulo} como="h4" clase="" />}<Html html={p.html} /></div>)}{c.ficha && <Boton className="chico" onClick={() => ve(`/ficha/${c.ficha}`)}>Abrir la ficha</Boton>}</> : <>
      <Html html={r!.que} />
      {r!.casas.replace(/<[^>]*>/g, "").trim() && <div className="valor"><p className="rotulo">En el ejemplo de la ficha</p><Html html={r!.casas} clase="" /></div>}
      {mando && <Boton className="chico" onClick={() => { pon(null); mueve(mando); }}>Mover en la figura</Boton>}
    </>}
  </aside>, abierto.margen ?? document.body);
}

/** Los pasos de una demostración, en el margen: cuántos son y en cuál se está. */
export function Pasos({ titulos }: { titulos: string[] }) {
  const ref = useRef<HTMLElement>(null), [aqui, pon] = useState(0);
  const pasos = () => [...ref.current!.closest(".ancho")!.querySelectorAll<HTMLElement>(":scope>.paso")].filter((x) => x.querySelector("h3"));
  useEffect(() => {
    let n = 0;
    const ancho = ref.current!.closest<HTMLElement>(".ancho")!, h2 = ancho.querySelector<HTMLElement>(":scope>h2")!, titulo = new ResizeObserver(() => mideTitulo(ancho, h2));
    titulo.observe(h2); titulo.observe(ref.current!);
    const mira = () => { n = 0; if (ref.current?.offsetParent) pon(Math.max(0, pasos().findLastIndex((x) => x.getBoundingClientRect().top < innerHeight * 0.4))); }, f = () => { n ||= requestAnimationFrame(mira); };
    f(); addEventListener("scroll", f, { passive: true }); addEventListener("resize", f);
    return () => { titulo.disconnect(); cancelAnimationFrame(n); removeEventListener("scroll", f); removeEventListener("resize", f); };
  }, []);
  return <nav ref={ref} className="al-margen pasos" aria-label="Pasos de la demostración"><ol>{titulos.map((t, i) => <li key={i}><button type="button" aria-current={i === aqui ? "step" : undefined} onClick={() => llega(pasos()[i])}><span>{i + 1}</span><Html html={t.replace(/^\s*\d+\.\s*/, "")} como="span" clase="" /></button></li>)}</ol></nav>;
}

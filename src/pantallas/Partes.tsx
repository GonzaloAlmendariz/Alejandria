import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Boton } from "../comun/piezas";
import type { Lugar } from "../comun/ritmo";
import { baja, vuelve, type Salto } from "../comun/salto";
import type { Ficha } from "../tipos";

const TEORIA: Record<string, string> = { notacion: "Notación", supuestos: "Definición", teorema: "Teorema", demostracion: "Demostración", amano: "A mano", ejemplo: "Ejemplo", problemas: "Problemas", idea: "La idea" };
const TRABAJO: Record<string, string> = { novale: "Límites", r: "Código en R", informe: "Texto para el informe" };
/** Tiempo en que se ofrece volver después de un salto, en milésimas. */
const OFRECE = 30_000;

/** La parte que se lee: la última que pasó bajo la barra. En una fila de dos, la primera que tiene botón. */
function actual() {
  const linea = Math.max(190, innerHeight * 0.25);
  let y = -Infinity, id = "";
  for (const e of document.querySelectorAll<HTMLElement>("[data-ficha]>section,#s-uso section")) {
    const t = e.getBoundingClientRect().top;
    if (t > linea || t < y - 4) continue;
    if (t > y + 4 || !id) id = e.id;
    y = t;
  }
  return id.slice(2);
}

/** La barra de partes de la ficha: marca dónde se está, salta y ofrece volver al renglón que se leía. */
export function Partes({ f }: { f: Ficha }) {
  const barra = useRef<HTMLElement>(null), [aqui, pon] = useState(""), [origen, ponOrigen] = useState<(Lugar & { nombre: string }) | null>(null), leida = useRef(""), tocada = useRef("");
  const hay = (R: Record<string, string>) => [...new Set(f.secciones.map((s) => s.tipo))].filter((t) => R[t]).map((t) => [t, R[t]] as const);
  const teoria = hay(TEORIA), trabajo = Object.entries(TRABAJO).filter(([t]) => f.secciones.some((s) => s.tipo === t));

  useEffect(() => {
    let n = 0, llegada = 0, origenVivo = false, fin = 0;
    const marca = (t: string) => { leida.current = t; pon(t); };
    const mira = () => { n = 0; if (!tocada.current) marca(actual()); };
    const f = () => { n ||= requestAnimationFrame(mira); };
    // La parte tocada queda marcada hasta que la persona se mueve, aunque comparta la fila con otra o la página no baje más.
    const suelta = () => { tocada.current = ""; origenVivo = false; };
    const mueve = (e: Event) => { if (performance.now() - llegada > 100 && !(e.target as Element).closest?.(".salta,.regreso")) suelta(); };
    const salta = (e: Event) => {
      const { de, a, lejos } = (e as CustomEvent<Salto>).detail, nombre = TEORIA[leida.current] ?? TRABAJO[leida.current];
      // Varios saltos seguidos, sin leer entre ellos, conservan el primer lugar.
      if (lejos && !origenVivo) ponOrigen({ ...de, nombre: scrollY < innerHeight / 2 ? "Volver al inicio" : nombre ? `Volver a ${nombre}` : "Volver a la lectura" });
      if (lejos) { origenVivo = true; clearTimeout(fin); fin = window.setTimeout(() => { origenVivo = false; ponOrigen(null); }, OFRECE); }
      llegada = performance.now(); tocada.current = a.slice(2); marca(tocada.current);
    };
    f();
    addEventListener("scroll", f, { passive: true }); addEventListener("resize", f); addEventListener("salto", salta);
    const GESTOS = ["wheel", "touchmove", "pointerdown", "keydown"] as const;
    GESTOS.forEach((g) => addEventListener(g, mueve, { passive: true }));
    return () => { cancelAnimationFrame(n); clearTimeout(fin); removeEventListener("scroll", f); removeEventListener("resize", f); removeEventListener("salto", salta); GESTOS.forEach((g) => removeEventListener(g, mueve)); };
  }, []);

  // En el teléfono la barra se desliza sola para que la parte marcada quede a la vista.
  useEffect(() => {
    const b = barra.current!, x = b.querySelector<HTMLElement>("[aria-current]");
    if (!x || b.scrollWidth <= b.clientWidth) return;
    b.scrollTo({ left: x.offsetLeft - (b.clientWidth - x.offsetWidth) / 2, behavior: "instant" });
  }, [aqui]);

  const boton = ([t, n]: readonly [string, string]) => <Boton key={t} className="chico" aria-current={t === aqui ? "location" : undefined} onClick={() => baja(`s-${t}`)}>{n}</Boton>;
  return <>
    <nav className="salta" aria-label="Partes de la ficha" ref={barra}><div className="fila">{teoria.map(boton)}<span className="trabajo">{trabajo.length ? trabajo.map(boton) : <Boton className="chico" onClick={() => baja("s-uso")}>Uso</Boton>}{boton(["continuacion", "Continuación"])}</span></div></nav>
    {/* Fuera de la ficha: entre la barra y la primera sección cambiaría su espacio. */}
    {origen && createPortal(<div className="regreso"><Boton onClick={() => { const o = origen; tocada.current = ""; ponOrigen(null); vuelve(o); }}>{origen.nombre}</Boton></div>, document.body)}
  </>;
}

import { useEffect, useRef, useState } from "react";
import { porId } from "../catalogo";
import { Boton, ve } from "../comun/piezas";
import { camino } from "../comun/ritmo";

/** Las fichas recorridas, desde la segunda. Tocar una vuelve al punto donde se dejó. */
export function Camino({ id }: { id: string }) {
  const [{ l, n }] = useState(() => { const c = camino(); return { ...c, l: c.l.filter((p) => porId.has(p.id)) }; }), fila = useRef<HTMLDivElement>(null);
  useEffect(() => { const f = fila.current, a = f?.querySelector<HTMLElement>("[aria-current]"); if (f && a) f.scrollLeft = a.offsetLeft - (f.clientWidth - a.offsetWidth) / 2; }, []);
  if (l.length < 2 || !l.some((p) => p.id === id)) return null;
  const va = (p: (typeof l)[number]) => {
    // Con dos cambios muy seguidos el historial puede tener una parada de más: ahí se abre la ficha por su dirección.
    addEventListener("hashchange", () => { if (!location.hash.startsWith(`#/ficha/${p.id}`)) ve(`/ficha/${p.id}`); }, { once: true });
    history.go(p.n - n);
  };
  return <nav className="camino-consulta" aria-label="Fichas recorridas"><div className="fila" ref={fila}>{l.map((p) => (p.id === id ? <span key={p.k} aria-current="page">{porId.get(p.id)?.titulo}</span> : <Boton key={p.k} className="chico" onClick={() => va(p)}>{porId.get(p.id)?.titulo}</Boton>))}</div></nav>;
}

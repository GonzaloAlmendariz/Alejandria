import { useEffect, useMemo, useRef } from "react";
import { mezcla } from "../comun/numeros";
import { Boton, Html } from "../comun/piezas";
import { useRecuerdo } from "../comun/ritmo";
import type { Ficha, Seccion } from "../tipos";
import { Marca } from "./Problemas";
import { UnaSeccion } from "./Secciones";

/** La demostración de a un paso: los anteriores quedan a la vista y antes del último hay algo que completar. "Ver todos los pasos" la muestra entera. */
export function DemostracionPorPasos({ s, f }: { s: Seccion; f: Ficha }) {
  const total = s.partes!.length, [n, pon] = useRecuerdo("pasos-vistos", 1), [toca, ponToca] = useRecuerdo("completa", -1), ref = useRef<HTMLDivElement>(null), antes = useRef(n);
  const orden = useMemo(() => mezcla(s.completa!.opciones.length), [s]), parcial = useMemo(() => ({ ...s, partes: s.partes!.slice(0, n) }), [s, n]), pregunta = n === total - 1 || toca >= 0;
  // Al avanzar de a uno, el lector de pantalla y la vista van al paso nuevo.
  useEffect(() => {
    if (n === antes.current + 1 && toca < 0) { const h = [...ref.current!.querySelectorAll<HTMLElement>(".paso h3")].at(-1); if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); h.scrollIntoView({ block: "center" }); } }
    antes.current = n;
  }, [n, toca]);
  const elige = (i: number) => { ponToca(i); pon(total); };
  return <div className="por-pasos" ref={ref}>
    <UnaSeccion s={parcial} f={f} />
    <section className="banda" aria-label="Avance de la demostración" style={{ paddingTop: 0 }}><div className="ancho">
      {pregunta && <><Html html={s.completa!.html} /><div className="opciones">{orden.map((i) => <button key={i} type="button" className={`b dos ${toca >= 0 && i === 0 ? "buena" : ""}`} aria-pressed={toca === i} disabled={toca >= 0} onClick={() => elige(i)}><span className="o" dangerouslySetInnerHTML={{ __html: s.completa!.opciones[i].html }} />{toca >= 0 && (i === 0 || i === toca) && <Marca bien={i === 0} />}</button>)}</div>
        <div aria-live="polite">{toca >= 0 && <div className="dicho" style={{ maxWidth: 592 }}><b>{toca === 0 ? "Correcto" : "Incorrecto"}</b><Html html={s.completa!.opciones[toca].dice} clase="aviso" /></div>}</div></>}
      {n < total && <div className="fila" style={{ marginTop: 24 }}>{n < total - 1 && <Boton principal onClick={() => pon(n + 1)}>Paso {n + 1} de {total}</Boton>}<Boton onClick={() => pon(total)}>Ver todos los pasos</Boton></div>}
    </div></section>
  </div>;
}

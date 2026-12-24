import { useEffect, useRef, useState } from "react";
import { alDia } from "../avance/almacen";
import { Buscador } from "../buscador/Buscador";
import { CAPITULOS, porId, traeFicha } from "../catalogo";
import type { Ficha } from "../tipos";
import { Boton, Copiable, Html } from "../comun/piezas";
import { datosDados } from "./Calculadora";

/** La consulta desde otra app: el buscador en su propia ventana. Una ficha se lee aquí mismo; lo demás se abre en la ventana principal. */
export const enConsulta = typeof location !== "undefined" && location.search === "?consulta";

export function Consulta() {
  const puente = window.alejandriaEscritorio?.consulta, [abierto, pon] = useState(false), [ficha, ponFicha] = useState<Ficha | null>(null), calculada = useRef(""), boton = useRef<HTMLDivElement>(null);
  useEffect(() => { puente?.alAbrir(() => { ponFicha(null); pon(true); void alDia(); }); }, [puente]);
  useEffect(() => { const f = (e: Event) => { calculada.current = (e as CustomEvent<string>).detail; }; addEventListener("llena-calculadora", f); return () => removeEventListener("llena-calculadora", f); }, []);
  useEffect(() => { const f = (e: KeyboardEvent) => { if (e.key === "Escape" && ficha) puente?.cierra(); }; addEventListener("keydown", f); return () => removeEventListener("keydown", f); }, [ficha, puente]);
  useEffect(() => { if (ficha) boton.current?.querySelector("button")?.focus(); }, [ficha]);
  // El buscador se cierra y después cambia la dirección: si no cambió, fue Escape.
  const cierra = () => { pon(false); setTimeout(() => {
    const ruta = location.hash.slice(1), cual = calculada.current;
    calculada.current = ""; history.replaceState(null, "", "#");
    if (!ruta) { puente?.cierra(); return; }
    const id = /^\/ficha\/([^/]+)$/.exec(ruta)?.[1];
    if (cual || !id) { puente?.abre(ruta, cual ? { cual, x: datosDados(cual) ?? {} } : undefined); return; }
    void traeFicha(id).catch(() => null).then((f) => { if (f) ponFicha(f); else puente?.abre(ruta); });
  }); };
  const f = ficha && porId.get(ficha.id);
  return <div className="consulta"><Buscador abierto={abierto} cierra={() => { if (abierto) cierra(); }} />
    {ficha && f && <div className="vista" ref={boton}>
      <p className="menor">Capítulo {f.cap}, {CAPITULOS[f.cap - 1].titulo}</p>
      <h1>{f.titulo}</h1>
      <Html html={f.respuesta} />
      {ficha.formula && <Html html={ficha.formula} clase="ec" />}
      <div className="fila acciones"><Boton principal onClick={() => puente?.abre(`/ficha/${f.id}`)}>Abrir en Alejandría</Boton><Boton onClick={() => { ponFicha(null); pon(true); }}>Otra consulta</Boton><Copiable texto={`${f.titulo}: ${f.respuestaLlana}`} rotulo="Copiar" /></div>
    </div>}
  </div>;
}

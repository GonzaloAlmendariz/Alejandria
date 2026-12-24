import { useRef, useState } from "react";
import { anota, recupera, useAvance } from "../avance/almacen";
import type { Nota, PasoDeNota } from "../avance/eventos";
import { Boton } from "../comun/piezas";
import { useBorrador } from "../comun/ritmo";
import { Borrador, CLASES, Clases, type ClaseDeNota } from "./Notas";

const borrador = (ficha: string, p: PasoDeNota, id = "nueva") => `${ficha}:${p.en}:${p.titulo}:${id}`;

/** Una nota nueva, o la corrección de otra: la anterior se anula y no se reescribe. */
function Escribe({ ficha, paso, antes, foco, cierra }: { ficha: string; paso: PasoDeNota; antes?: Nota; foco: boolean; cierra: () => void }) {
  const [guardado, pon] = useBorrador(borrador(ficha, paso, antes?.id)), [tocado, ponTocado] = useState(Boolean(guardado)), [clase, ponClase] = useState<ClaseDeNota>(antes?.clase ?? "duda");
  const texto = tocado ? guardado : antes?.texto ?? "", limpio = texto.trim();
  const sale = () => { pon(""); cierra(); };
  const guarda = () => {
    if (!limpio) return;
    if (limpio !== antes?.texto || clase !== antes.clase) { anota({ tipo: "nota", ficha, clase, texto: limpio, paso }); if (antes) anota({ tipo: "anula", de: antes.id }); }
    sale();
  };
  return <div className="escribe">
    <textarea autoFocus={foco} aria-label={`Nota sobre ${paso.titulo}`} value={texto} onChange={(e) => { ponTocado(true); pon(e.target.value); }} />
    <Clases k={clase} pon={ponClase} />
    <div className="fila"><Boton principal className="chico" onClick={guarda}>Guardar la nota</Boton><Boton className="chico" onClick={sale}>Cancelar</Boton></div><Borrador texto={texto} />
  </div>;
}

/** Las notas propias de un paso, al lado de él. Son las mismas de la lista del final, con el paso anotado. */
export function NotaPaso({ ficha, paso }: { ficha: string; paso: PasoDeNota }) {
  const { eventos } = useAvance(), [pendiente] = useBorrador(borrador(ficha, paso));
  const [abierta, abre] = useState<{ id: string; foco: boolean } | null>(pendiente ? { id: "nueva", foco: false } : null), [quitada, ponQuitada] = useState(""), raiz = useRef<HTMLDivElement>(null);
  const suyas = eventos.filter((e): e is Nota => e.tipo === "nota" && e.ficha === ficha && e.paso?.en === paso.en && e.paso.titulo === paso.titulo);
  const alBoton = () => requestAnimationFrame(() => raiz.current?.querySelector<HTMLElement>(".anotar")?.focus({ preventScroll: true }));
  const escribe = (antes?: Nota) => <Escribe key={antes?.id ?? "nueva"} ficha={ficha} paso={paso} antes={antes} foco={abierta!.foco} cierra={() => { abre(null); alBoton(); }} />;
  return <div className="nota-paso" ref={raiz}>
    {suyas.map((e) => (e.id === abierta?.id ? escribe(e) : <div className="propia" key={e.id}><p className="menor">Nota: {CLASES[e.clase].toLowerCase()}</p><p className="dice">{e.texto}</p>
      {!abierta && <div className="fila"><Boton className="chico" onClick={() => { ponQuitada(""); abre({ id: e.id, foco: true }); }}>Editar</Boton><Boton className="chico" onClick={() => { anota({ tipo: "anula", de: e.id }); ponQuitada(e.id); alBoton(); }}>Quitar</Boton></div>}</div>))}
    {abierta?.id === "nueva" && escribe()}
    <div aria-live="polite">{quitada && <div className="fila quitada"><p className="menor">Nota quitada.</p><Boton className="chico" onClick={() => { recupera([quitada]); ponQuitada(""); alBoton(); }}>Deshacer</Boton></div>}</div>
    {!abierta && <Boton className="chico anotar" aria-label={`Anotar este paso: ${paso.titulo}`} onClick={() => { ponQuitada(""); abre({ id: "nueva", foco: true }); }}>Anotar este paso</Boton>}
  </div>;
}

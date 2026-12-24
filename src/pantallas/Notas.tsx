import { useEffect, useRef, useState } from "react";
import { anota, recupera, useAvance } from "../avance/almacen";
import type { PasoDeNota } from "../avance/eventos";
import { Boton } from "../comun/piezas";
import { useBorrador } from "../comun/ritmo";
import { llega } from "../comun/salto";

/** Avisa que lo escrito ya está a salvo, un momento después de dejar de escribir. */
export function Borrador({ texto }: { texto: string }) {
  const [dicho, pon] = useState(""), primero = useRef(texto);
  useEffect(() => { pon(""); if (!texto || texto === primero.current) return; const n = setTimeout(() => pon("Borrador guardado"), 800); return () => clearTimeout(n); }, [texto]);
  return <span className="menor" role="status" style={{ marginLeft: 16 }}>{dicho}</span>;
}

export const CLASES = { duda: "Duda", ejemplo: "Ejemplo propio", correccion: "Corrección", explicacion: "Explicación propia" } as const;
export type ClaseDeNota = keyof typeof CLASES;
export const Clases = ({ k, pon }: { k: ClaseDeNota; pon: (c: ClaseDeNota) => void }) => <div className="fila" role="group" aria-label="Clase de nota">{(Object.keys(CLASES) as ClaseDeNota[]).map((c) => <Boton key={c} aria-pressed={k === c} onClick={() => pon(c)}>{CLASES[c]}</Boton>)}</div>;
/** Va al paso de una nota, si la página abierta todavía lo tiene. */
const pasoEnPagina = (p: PasoDeNota) => [...document.querySelectorAll<HTMLElement>(`#s-${p.en} .paso[data-titulo-paso]`)].find((x) => x.dataset.tituloPaso === p.titulo);

export function Notas({ ficha, clase, lista }: { ficha: string; clase?: keyof typeof CLASES; /** Solo las ya guardadas. */ lista?: boolean }) {
  const { eventos } = useAvance(), [texto, pon] = useBorrador(`${ficha}:${clase ?? "nota"}`), [k, ponK] = useState<keyof typeof CLASES>(clase ?? "duda");
  const [quitada, ponQuitada] = useState<string | null>(null);
  const suyas = eventos.filter((e) => e.tipo === "nota" && e.ficha === ficha && (!clase || e.clase === clase));
  const [hay, ponHay] = useState<(p: PasoDeNota) => boolean>(() => () => false);
  useEffect(() => ponHay(() => (p: PasoDeNota) => Boolean(pasoEnPagina(p))), [ficha]);
  return <div className="notas">
    {!clase && <Clases k={k} pon={ponK} />}
    {!lista && <><textarea style={{ marginTop: 12 }} aria-label="Texto de la nota" value={texto} onChange={(e) => pon(e.target.value)} />
    <Boton principal style={{ marginTop: 8 }} onClick={() => { if (texto.trim()) { anota({ tipo: "nota", ficha, clase: k, texto: texto.trim() }); pon(""); } }}>Guardar la nota</Boton><Borrador texto={texto} /></>}
    <ul style={{ marginTop: 16 }}>{suyas.map((e) => e.tipo === "nota" && <li key={e.id}><span className="menor">{CLASES[e.clase]}<br />{new Date(e.t).toLocaleDateString("es-PE", { timeZone: "America/Lima" })}</span><div>{e.paso && <p className="menor del-paso">En "{e.paso.titulo}"</p>}<p>{e.texto}</p></div><div className="fila">{e.paso && hay(e.paso) && <Boton onClick={() => llega(pasoEnPagina(e.paso!)!)}>Ver el paso</Boton>}<Boton onClick={() => { anota({ tipo: "anula", de: e.id }); ponQuitada(e.id); }}>Quitar</Boton></div></li>)}</ul>
    <div aria-live="polite">{quitada && <div className="fila" style={{ marginTop: 16, alignItems: "center" }}><p className="menor">Nota quitada.</p><Boton onClick={() => { recupera([quitada]); ponQuitada(null); }}>Deshacer</Boton></div>}</div>
  </div>;
}

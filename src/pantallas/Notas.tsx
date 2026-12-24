import { useEffect, useRef, useState } from "react";
import { anota, useAvance } from "../avance/almacen";
import { Boton } from "../comun/piezas";
import { useBorrador } from "../comun/ritmo";

/** Avisa que lo escrito ya está a salvo, un momento después de dejar de escribir. */
export function Borrador({ texto }: { texto: string }) {
  const [dicho, pon] = useState(""), primero = useRef(texto);
  useEffect(() => { pon(""); if (!texto || texto === primero.current) return; const n = setTimeout(() => pon("Borrador guardado"), 800); return () => clearTimeout(n); }, [texto]);
  return <span className="menor" role="status" style={{ marginLeft: 16 }}>{dicho}</span>;
}

const CLASES = { duda: "Duda", ejemplo: "Ejemplo propio", correccion: "Corrección", explicacion: "Explicación propia" } as const;
export function Notas({ ficha, clase, lista }: { ficha: string; clase?: keyof typeof CLASES; /** Solo las ya guardadas. */ lista?: boolean }) {
  const { eventos } = useAvance(), [texto, pon] = useBorrador(`${ficha}:${clase ?? "nota"}`), [k, ponK] = useState<keyof typeof CLASES>(clase ?? "duda");
  const [quitada, ponQuitada] = useState<{ clase: keyof typeof CLASES; texto: string } | null>(null);
  const suyas = eventos.filter((e) => e.tipo === "nota" && e.ficha === ficha && (!clase || e.clase === clase));
  return <div className="notas">
    {!clase && <div className="fila" role="group" aria-label="Clase de nota">{(Object.keys(CLASES) as (keyof typeof CLASES)[]).map((c) => <Boton key={c} aria-pressed={k === c} onClick={() => ponK(c)}>{CLASES[c]}</Boton>)}</div>}
    {!lista && <><textarea style={{ marginTop: 12 }} aria-label="Texto de la nota" value={texto} onChange={(e) => pon(e.target.value)} />
    <Boton principal style={{ marginTop: 8 }} onClick={() => { if (texto.trim()) { anota({ tipo: "nota", ficha, clase: k, texto: texto.trim() }); pon(""); } }}>Guardar la nota</Boton><Borrador texto={texto} /></>}
    <ul style={{ marginTop: 16 }}>{suyas.map((e) => e.tipo === "nota" && <li key={e.id}><span className="menor">{CLASES[e.clase]}<br />{new Date(e.t).toLocaleDateString("es-PE", { timeZone: "America/Lima" })}</span><p>{e.texto}</p><Boton onClick={() => { anota({ tipo: "anula", de: e.id }); ponQuitada({ clase: e.clase, texto: e.texto }); }}>Quitar</Boton></li>)}</ul>
    <div aria-live="polite">{quitada && <div className="fila" style={{ marginTop: 16, alignItems: "center" }}><p className="menor">Nota quitada.</p><Boton onClick={() => { anota({ tipo: "nota", ficha, ...quitada }); ponQuitada(null); }}>Deshacer</Boton></div>}</div>
  </div>;
}

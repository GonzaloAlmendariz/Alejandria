import { useEffect, useId, useRef, useState } from "react";
import { useAvance } from "../avance/almacen";
import { avanceDe } from "../avance/eventos";
import { pendientes, sabidas } from "../avance/siguiente";
import { fichas, porId, soloDemostracion } from "../catalogo";
import type { Resumen } from "../tipos";
import { Boton, Html, Marca, ve } from "./piezas";

/** Todo lo que falta estudiar antes de una ficha, en orden. No bloquea nada: la ficha se abre igual. */
export function VerCamino({ id, rotulo }: { id: string; rotulo: string }) {
  const [abierto, pon] = useState(false);
  return <><button type="button" className="ver-camino" onClick={() => pon(true)}>{rotulo}</button>{abierto && <Camino id={id} cierra={() => pon(false)} />}</>;
}

function Camino({ id, cierra }: { id: string; cierra: () => void }) {
  const ref = useRef<HTMLDialogElement>(null), titulo = useId(), { eventos } = useAvance(), f = porId.get(id)!;
  useEffect(() => { const d = ref.current!; if (!d.open) d.showModal(); d.scrollTop = 0; }, []);
  const sabe = sabidas(eventos), van = pendientes(id, fichas, sabe), estado = (x: Resumen) => avanceDe(x.id, eventos, x.clases).estado;
  const directas = f.necesita.map((x) => porId.get(x)!), flojas = directas.filter((x) => estado(x) === "por afirmar"), listas = directas.filter((x) => sabe.has(x.id) && !flojas.includes(x)), demuestra = soloDemostracion(id).map((x) => porId.get(x)!);
  const aqui = location.hash === `#/ficha/${id}`, abre = (x: string) => { ref.current!.close(); ve(`/ficha/${x}`); };
  const Fila = ({ x, directa }: { x: Resumen; directa?: boolean }) => <a className="fil" href={`#/ficha/${x.id}`} onClick={() => ref.current!.close()}><Marca estado={estado(x)} /><span>{directa ? <b>{x.titulo}</b> : x.titulo}{directa && <span className="menor">Se usa directamente</span>}</span></a>;
  return <dialog ref={ref} aria-labelledby={titulo} onClose={cierra} onClick={(e) => { if (e.target === ref.current) ref.current.close(); }}><div className="camino">
    <p className="menor">Capítulo {f.cap}</p><h2 id={titulo}>{f.titulo}</h2><Html html={f.respuesta} />
    <h3>{van.length ? `Fichas previas por estudiar: ${van.length}` : "Fichas previas estudiadas"}</h3>
    {van.length > 0 && <ol>{[...new Set(van.map((x) => x.cap))].map((c) => <li key={c}><span className="num"><span className="oculto">Capítulo </span>{c}</span><div>{van.filter((x) => x.cap === c).map((x) => <Fila key={x.id} x={x} directa={f.necesita.includes(x.id)} />)}</div></li>)}</ol>}
    {listas.length > 0 && <p className="leer">Ya estudiadas: {listas.map((x) => x.titulo).join(", ")}.</p>}
    {flojas.length > 0 && <><h3>Por consolidar: {flojas.length}</h3>{flojas.map((x) => <Fila key={x.id} x={x} />)}</>}
    {demuestra.length > 0 && <><h3>Fichas usadas solo en la demostración</h3>{demuestra.map((x) => <Fila key={x.id} x={x} />)}</>}
    <div className="fila">{van[0] && <Boton principal onClick={() => abre(van[0].id)}>Empezar por {van[0].titulo}</Boton>}{!aqui && <Boton principal={!van[0]} onClick={() => abre(id)}>Abrir la ficha</Boton>}<Boton onClick={() => ref.current!.close()}>Cerrar</Boton></div>
  </div></dialog>;
}

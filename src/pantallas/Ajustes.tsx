import { useMemo, useState } from "react";
import { anota, elige, enIpad, muestra, puedeElegir, trae, useAvance } from "../avance/almacen";
import { asignadas } from "../avance/eventos";
import { sinResultado } from "../buscador/Buscador";
import { edicionLohr, fichas, porId } from "../catalogo";
import { Boton, ve } from "../comun/piezas";
import { EnElIpad, registros, sacaCopia } from "./Ipad";

export function Ajustes() {
  const a = useAvance(), [dicho, pon] = useState(""), [tema, ponTema] = useState(() => { try { return localStorage.getItem("alejandria-tema") ?? "sistema"; } catch { return "sistema"; } });
  const cambia = (t: string) => { ponTema(t); if (t === "sistema") delete document.documentElement.dataset.theme; else document.documentElement.dataset.theme = t; try { localStorage.setItem("alejandria-tema", t); } catch { /* sin almacenamiento */ } window.dispatchEvent(new Event("tema")); };
  const anotadas = [...new Set(a.eventos.flatMap((e) => (e.tipo === "busqueda" ? [e.texto] : [])))].join("\n");
  const sinHallar = useMemo(() => (anotadas ? anotadas.split("\n").filter(sinResultado) : []), [anotadas]);
  return <div className="banda"><div className="ancho ajustes"><h1>Ajustes</h1>
    <section><h2>Ubicación del avance</h2>{enIpad ? <p className="leer">Las respuestas y las notas se guardan en este iPad y se copian a la carpeta de la Mac.</p> : a.enCarpeta || a.carpeta ? <><p className="leer">{a.enCarpeta ? "Las respuestas y las notas se guardan en esta carpeta y en el navegador. Si se borran los datos del navegador, la app las recupera de la carpeta." : "Las respuestas y las notas están guardadas en este equipo. Falta copiarlas a esta carpeta, y la app lo sigue intentando."}</p><p style={{ marginTop: 12 }}><code>{a.carpeta}</code></p></> : <p className="leer">Las respuestas y las notas se guardan solo en este navegador. Para guardarlas también en una carpeta, abre Alejandría como app o descarga una copia.</p>}
      <p className="menor" style={{ marginTop: 12 }}>{registros(a.eventos.length + a.futuros)}. {a.futuros ? `${registros(a.futuros)} con una fecha futura, que no cuentan hasta ese día.` : ""} {a.danadas ? `${a.danadas === 1 ? "Una línea dañada" : `${a.danadas} líneas dañadas`} en los archivos.` : ""} {a.pendientes ? `${a.pendientes} por copiar a la carpeta.` : ""} {enIpad ? "" : a.problema}</p>
      <div className="fila">{puedeElegir && <><Boton onClick={() => void muestra()}>Abrir la carpeta</Boton><Boton onClick={() => void elige()}>Elegir otra carpeta</Boton></>}
        <Boton onClick={() => void sacaCopia()}>Descargar una copia</Boton>
        <label className="b dos" tabIndex={0} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); e.currentTarget.querySelector("input")!.click(); } }}>Cargar una copia<input type="file" hidden accept=".jsonl" onChange={async (e) => { const f = e.target.files?.[0]; if (f) { const n = await trae(await f.text()); pon(!n.leidos ? "El archivo está vacío o no es una copia del avance." : [n.agregados ? `Registros agregados: ${n.agregados}.` : "Los registros de esta copia ya estaban.", n.sinReconocer ? `Líneas que no se reconocen: ${n.sinReconocer}. Esas no se agregaron.` : ""].join(" ").trim()); } e.target.value = ""; }} /></label></div><p className="aviso" aria-live="polite">{dicho}</p></section>
    <EnElIpad />
    <section><h2>Tema</h2><div className="fila" role="group" aria-label="Tema">{([["sistema", "Automático"], ["light", "Claro"], ["dark", "Oscuro"]] as const).map(([k, t]) => <Boton key={k} aria-pressed={tema === k} onClick={() => cambia(k)}>{t}</Boton>)}</div></section>
    <section><h2>Edición de Lohr</h2><p className="leer">Las secciones y páginas citadas son de la {edicionLohr}.ª edición. Para usar otra edición, se cambian los números en <code>contenido/lohr.yml</code>.</p></section>
    <section><h2>Guía de diseño</h2><p className="leer">Significado de los colores, uso de las flechas y reglas de escritura.</p><div className="fila"><Boton onClick={() => ve("/diseno")}>Abrir la guía</Boton></div></section>
    <section><h2>Búsquedas sin resultado</h2>{sinHallar.length ? <ul className="lista">{sinHallar.map((t) => <Asigna key={t} t={t} />)}</ul> : <p className="leer">No hay búsquedas pendientes. Cuando una no dé resultados, aquí podrás asignarle una ficha.</p>}</section>
  </div></div>;
}

function Asigna({ t }: { t: string }) {
  const { eventos } = useAvance(), ya = asignadas(eventos).get(t);
  return <li><div className="item"><b>{t}</b><label className="menor">{ya ? `Ficha asignada: ${porId.get(ya)?.titulo}` : "Ficha que corresponde"}<select className="campo" style={{ height: 48, fontSize: 16 }} value={ya ?? ""} onChange={(e) => anota({ tipo: "ajuste", clave: `alias:${t}`, valor: e.target.value })}><option value="" disabled={!ya}>{ya ? "Ninguna" : "Elige una"}</option>{fichas.map((f) => <option key={f.id} value={f.id}>{f.titulo}</option>)}</select></label></div></li>;
}

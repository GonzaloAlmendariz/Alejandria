import { useState } from "react";
import { completo, equipos, quita, recupera, useAvance } from "../avance/almacen";
import { cuando } from "../avance/estado";
import { filas, type Fila, type Filtro } from "../avance/historial";
import { dinamicas, porId } from "../catalogo";
import { Boton } from "../comun/piezas";

const FILTROS: [Filtro, string][] = [["todo", "Todo"], ["respuestas", "Respuestas"], ["notas", "Notas"], ["quitados", "Quitados"]];
const TANDA = 100;
const nombres = { ficha: (id: string) => porId.get(id)?.titulo ?? id, dinamica: (id: string) => dinamicas.find((d) => d.id === id)?.titulo ?? id };

export function Historial() {
  const { listo } = useAvance(), [filtro, pon] = useState<Filtro>("todo"), [tope, ponTope] = useState(TANDA), [cambio, ponCambio] = useState<{ id: string; quitado: boolean } | null>(null);
  const c = completo(), nombre = equipos(), todas = filas(c.eventos, c.quitados, filtro, nombres), ve = todas.slice(0, tope);
  const grupos: [string, Fila[]][] = [];
  for (const f of ve) { const g = f.futuro ? "Fecha futura" : cuando(f.t).split(",")[0]; const u = grupos.at(-1); if (u?.[0] === g) u[1].push(f); else grupos.push([g, [f]]); }
  const haz = (id: string, quitado: boolean) => { if (quitado) recupera([id]); else quita([id]); ponCambio({ id, quitado: !quitado }); };
  return <div className="banda"><div className="ancho historial"><div><p className="menor"><a href="#/ajustes">Ajustes</a></p><h1>Historial del avance</h1>
    <p className="leer">Al quitar una respuesta se vuelve a calcular el repaso de su ficha. Lo quitado se conserva y se puede recuperar.</p>
    <div className="fila" role="group" aria-label="Registros a la vista" style={{ marginTop: 24 }}>{FILTROS.map(([k, t]) => <Boton key={k} aria-pressed={filtro === k} onClick={() => { pon(k); ponTope(TANDA); ponCambio(null); }}>{t}</Boton>)}</div>
    <div aria-live="polite">{cambio && <div className="fila" style={{ marginTop: 16, alignItems: "center" }}><p className="menor">{cambio.quitado ? "Registro quitado." : "Registro recuperado."}</p><Boton onClick={() => { if (cambio.quitado) recupera([cambio.id]); else quita([cambio.id]); ponCambio(null); }}>Deshacer</Boton></div>}</div></div>
    {grupos.map(([g, l]) => <section key={g}><h2>{g}</h2><ul>{l.map((f) => <li key={f.id}>
      <time className="menor" dateTime={new Date(f.t).toISOString()}>{f.futuro ? cuando(f.t) : cuando(f.t).split(", ")[1]}</time>
      <div><p>{f.que}</p>{f.mas && <p className="menor">{f.mas}</p>}{f.futuro && <p className="menor">El reloj del equipo estaba adelantado. No cuenta para el repaso hasta esa fecha.</p>}</div>
      <span className="menor">{nombre.get(f.aparato) ?? ""}</span><Boton onClick={() => haz(f.id, f.quitado)} aria-label={`${f.quitado ? "Recuperar" : "Quitar"}: ${f.que}`}>{f.quitado ? "Recuperar" : "Quitar"}</Boton></li>)}</ul></section>)}
    {listo && !todas.length && <p className="leer">{filtro === "quitados" ? "No hay registros quitados." : "No hay registros."}</p>}
    {todas.length > tope && <div className="fila"><Boton onClick={() => ponTope(tope + TANDA)}>Ver más registros</Boton></div>}
  </div></div>;
}

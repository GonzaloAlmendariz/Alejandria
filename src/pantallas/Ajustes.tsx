import { useEffect, useMemo, useRef, useState } from "react";
import { alDia, anota, deshaceCarga, elige as eligeCarpeta, enIpad, muestra, puedeElegir, resuelveEquipoNuevo, trae, useAvance } from "../avance/almacen";
import { asignadas, FUERA, quitadas, SIN_ABRIR, sinAbrir, type Evento } from "../avance/eventos";
import { cuando, estadoDe, registros, type Estado } from "../avance/estado";
import { resumen } from "../avance/historial";
import { notasEnTexto, tablaDeRespuestas } from "../avance/salidas";
import { llano } from "../buscador/buscar";
import { sinResultado } from "../buscador/filas";
import { edicionLohr, fichas, porId } from "../catalogo";
import { conAtajos, ponAtajos } from "../comun/Atajos";
import { elige, guardada, LETRAS } from "../comun/letra";
import { Boton, ve } from "../comun/piezas";
import { EnLaMac, Renglon, saca, sacaCopia, SinInternet, useIpad } from "./Ipad";

export function Ajustes() {
  const estado = useIpad();
  return <div className="banda"><div className="ancho ajustes"><h1>Ajustes</h1>
    <Avance visto={estado.e?.visto?.t} />
    {enIpad ? <SinInternet /> : estado.e && <EnLaMac {...estado} e={estado.e} />}
    <Apariencia />
    <DesdeOtraApp />
    <Busquedas />
    <Acerca iPad={estado.e?.activo ? estado.e.visto?.version : undefined} />
  </div></div>;
}

const SIGNO = { bien: <path d="M14 25l7 7 14-15" />, espera: <><circle cx="24" cy="24" r="10" /><path d="M24 18v7l5 3" /></>, mal: <path d="M24 13v14M24 32v4" /> };
const Octagono = ({ clase }: { clase: Estado["clase"] }) => <svg className={`octagono ${clase}`} viewBox="0 0 48 48" aria-hidden="true"><polygon points="14,1 34,1 47,14 47,34 34,47 14,47 1,34 1,14" />{SIGNO[clase]}</svg>;

function Avance({ visto }: { visto?: number }) {
  const a = useAvance(), [dicho, pon] = useState(""), [ultima, ponUltima] = useState<string[]>([]), [va, ponVa] = useState(false), [saca3, ponSaca3] = useState(false);
  const lugar = enIpad ? "ipad" : a.enCarpeta || a.carpeta || puedeElegir ? "mac" : "navegador", e = estadoDe(a, lugar);
  if (!a.listo) return <section><h2>Avance</h2><p className="leer espera" role="status" /></section>;
  const llego = (v: Evento[], mas = "") => { ponUltima(v.map((x) => x.id)); pon([v.length ? resumen(v) : "Los registros de esta copia ya estaban.", mas].join(" ").trim()); if (v.length) resuelveEquipoNuevo(); };
  const carga = async (f: File) => { const n = await trae(await f.text()); if (!n.leidos) { ponUltima([]); pon("El archivo está vacío o no es una copia del avance."); } else llego(n.agregados, n.sinReconocer ? `Líneas que no se reconocen: ${n.sinReconocer}. Esas no se agregaron.` : ""); };
  const otra = async () => { const v = await eligeCarpeta(); if (v.length) llego(v); };
  const abre = <label className="b dos" tabIndex={0} role="button" onKeyDown={(x) => { if (x.key === "Enter" || x.key === " ") { x.preventDefault(); x.currentTarget.querySelector("input")!.click(); } }}>Cargar una copia<input type="file" hidden accept=".jsonl" onChange={async (x) => { const f = x.target.files?.[0]; if (f) await carga(f); x.target.value = ""; }} /></label>;
  return <section><h2>Avance</h2>
    <div className="estado-avance"><Octagono clase={e.clase} /><div role="status"><h3>{e.titulo}</h3><p className="leer">{e.dice}</p></div></div>
    {e.accion && <div className="fila">{e.accion === "descargar" ? <Boton principal onClick={() => void sacaCopia()}>Descargar una copia</Boton> : <Boton principal disabled={va} onClick={() => { ponVa(true); void alDia().finally(() => ponVa(false)); }}>{va ? "Copiando" : "Copiar ahora"}</Boton>}</div>}
    {a.equipoNuevo && <div className="descargas" role="group" aria-label="Avance de otra Mac">
      <Renglon rotulo="Avance en otra carpeta" dice="Si guardabas el avance fuera de la carpeta habitual, elígela aquí."><Boton onClick={() => void otra()}>Elegir la carpeta</Boton></Renglon>
      <Renglon rotulo="Copia descargada" dice="Un archivo que descargaste desde Ajustes en otro equipo.">{abre}</Renglon>
      <Renglon rotulo="Avance en iCloud Drive" dice="En una Mac nueva, iCloud puede tardar en traer la carpeta."><Boton disabled={va} onClick={() => { ponVa(true); void alDia().finally(() => ponVa(false)); }}>{va ? "Buscando" : "Volver a buscar"}</Boton></Renglon>
      <Renglon rotulo="Primera vez en Alejandría" dice="El avance se puede cargar después: se suma y no reemplaza nada."><Boton onClick={resuelveEquipoNuevo}>Empezar sin registros</Boton></Renglon>
    </div>}
    <details className="detalles"><summary>Detalles</summary>
      {a.carpeta && !enIpad && <Renglon rotulo="Carpeta" dice={<code>{a.carpeta}</code>}>{puedeElegir && <><Boton onClick={() => void muestra()}>Abrir</Boton><Boton onClick={() => void otra()}>Elegir otra</Boton></>}</Renglon>}
      {a.carpeta.includes("com~apple~CloudDocs") && <Renglon rotulo="Carpeta siempre en esta Mac" dice={'iCloud puede quitar archivos de la Mac para liberar espacio. Para evitarlo, abre la carpeta que contiene "Alejandría" en el Finder, haz clic en ella con la tecla Control presionada y elige "Conservar la descarga".'} />}
      {visto && <Renglon rotulo="Última conexión del iPad" dice={cuando(visto)} />}
      <Renglon rotulo="Contenido" dice={[`${registros(a.eventos.length + a.futuros)}.`, a.futuros ? `${registros(a.futuros)} con una fecha futura, que no cuentan hasta ese día.` : "", a.danadas ? `${a.danadas === 1 ? "Una línea dañada" : `${a.danadas} líneas dañadas`} en los archivos.` : ""].filter(Boolean).join(" ")} />
    </details>
    <div className="fila"><Boton aria-expanded={saca3} aria-controls="descargas" onClick={() => ponSaca3(!saca3)}>Descargar</Boton>
      {!a.equipoNuevo && abre}<Boton onClick={() => ve("/ajustes/historial")}>Ver el historial</Boton></div>
    {saca3 && <div id="descargas" className="descargas">
      <Renglon rotulo="Copia del avance" dice="Todos los registros, para cargarlos en otro equipo."><Boton onClick={() => void sacaCopia()}>Descargar la copia</Boton></Renglon>
      <Renglon rotulo="Notas" dice="Un texto ordenado por capítulo y ficha."><Boton disabled={!a.eventos.some((x) => x.tipo === "nota")} onClick={() => void saca("notas-alejandria", "md", notasEnTexto(a.eventos, fichas))}>Descargar las notas</Boton></Renglon>
      <Renglon rotulo="Respuestas" dice="Una tabla para R o Excel, con una fila por respuesta."><Boton disabled={!a.eventos.some((x) => x.tipo === "respuesta")} onClick={() => void saca("respuestas-alejandria", "csv", tablaDeRespuestas(a.eventos, fichas))}>Descargar las respuestas</Boton></Renglon>
    </div>}
    <div aria-live="polite">{dicho && <p className="aviso">{dicho}</p>}{ultima.length > 0 && <div className="fila"><Boton onClick={() => { deshaceCarga(ultima); ponUltima([]); pon("Se quitaron los registros agregados. Si vuelves a cargar la copia, regresan."); }}>Deshacer</Boton></div>}</div>
  </section>;
}

function Apariencia() {
  const [tema, pon] = useState(() => { try { return localStorage.getItem("alejandria-tema") ?? "sistema"; } catch { return "sistema"; } });
  const [tamano, ponTamano] = useState(guardada), [atajos, ponLosAtajos] = useState(conAtajos);
  const cambia = (t: string) => { pon(t); try { localStorage.setItem("alejandria-tema", t); } catch { document.documentElement.dataset.theme = t; } window.dispatchEvent(new Event("tema")); };
  return <section><h2>Apariencia</h2><div className="renglon"><p id="r-tema">Tema</p><div className="fila" role="group" aria-labelledby="r-tema">{([["sistema", "Automático"], ["light", "Claro"], ["dark", "Oscuro"]] as const).map(([k, t]) => <Boton key={k} aria-pressed={tema === k} onClick={() => cambia(k)}>{t}</Boton>)}</div></div>
    <div className="renglon"><p id="r-atajos">Atajos de teclado en el Repaso y los problemas mezclados</p><div className="fila" role="group" aria-labelledby="r-atajos">{([[true, "Encendidos"], [false, "Apagados"]] as const).map(([v, t]) => <Boton key={t} aria-pressed={atajos === v} onClick={() => { ponLosAtajos(v); ponAtajos(v); }}>{t}</Boton>)}</div></div>
    <div className="renglon"><p id="r-letra">Tamaño de letra</p><div className="fila" role="group" aria-labelledby="r-letra">{LETRAS.map(([k, t]) => <Boton key={k} aria-pressed={tamano === k} onClick={() => { ponTamano(k); elige(k); }}>{t}</Boton>)}</div></div>
    <p className="leer muestra-letra">El error estándar mide cuánto varía una estimación de una muestra a otra.</p></section>;
}

const ATAJOS = [["", "Desactivado"], ["Control+Alt+A", "Control Opción A"], ["Control+Shift+Space", "Control Mayúsculas Espacio"]] as const;
function DesdeOtraApp() {
  const puente = window.alejandriaEscritorio?.consulta, [atajo, pon] = useState<string | null>(null), [fallo, ponFallo] = useState("");
  useEffect(() => { void puente?.estado().then((r) => pon(r.atajo ?? "")); }, [puente]);
  if (!puente || atajo === null) return null;
  const cambia = async (a: string) => { const r = await puente.pon(a); ponFallo(r.ok ? "" : r.mensaje ?? "No se pudo cambiar el atajo."); if (r.ok) pon(r.atajo ?? ""); };
  return <section><h2>Consulta desde otra app</h2><div><p className="leer">Un atajo abre el buscador encima del programa que estés usando. Con Escape se cierra.</p>
    <div className="renglon"><p id="r-atajo">Atajo</p><div className="fila" role="group" aria-labelledby="r-atajo">{ATAJOS.map(([k, t]) => <Boton key={k} aria-pressed={atajo === k} onClick={() => void cambia(k)}>{t}</Boton>)}</div></div><p className="aviso" aria-live="polite">{fallo}</p></div></section>;
}

function Acerca({ iPad }: { iPad?: string }) {
  const fecha = VERSION_APP && new Date(VERSION_APP).toLocaleDateString("es-PE", { timeZone: "America/Lima", dateStyle: "long" });
  return <section><h2>Acerca de Alejandría</h2><div>
    {fecha && <Renglon rotulo={`Versión del ${fecha}`} dice={iPad ? (iPad === VERSION_APP ? "El iPad tiene la misma." : "En su última conexión, el iPad tenía otra versión. Al abrirla ahí, un aviso permite actualizarla.") : undefined} />}
    <Renglon rotulo="Citas de Lohr" dice={`Secciones y páginas de la ${edicionLohr}.ª edición.`} />
    <Renglon rotulo="Guía de diseño" dice="Significado de los colores, uso de las flechas y reglas de escritura."><Boton onClick={() => ve("/diseno")}>Abrir la guía</Boton></Renglon>
  </div></section>;
}

/** Las búsquedas que no encontraron nada y las que se cerraron sin abrir ningún resultado. */
function Busquedas() {
  const { eventos } = useAvance(), fuera = quitadas(eventos), cerradas = sinAbrir(eventos);
  const anotadas = [...new Set(eventos.flatMap((e) => (e.tipo === "busqueda" ? [e.texto] : [])))].join("\n");
  const vacias = useMemo(() => (anotadas ? anotadas.split("\n").filter(sinResultado) : []), [anotadas]);
  return <><Grupo titulo="Búsquedas sin resultado" textos={vacias} fuera={(t) => fuera.has(t)} quita={(t, si) => anota({ tipo: "ajuste", clave: `${FUERA}${t}`, valor: si ? "1" : "" })} />
    <Grupo titulo="Búsquedas sin ficha abierta" textos={cerradas.filter((t) => !vacias.includes(t))} fuera={(t) => !cerradas.includes(t)} quita={(t, si) => anota({ tipo: "ajuste", clave: `${SIN_ABRIR}${t}`, valor: si ? "" : "1" })} /></>;
}

function Grupo({ titulo, textos, fuera, quita }: { titulo: string; textos: string[]; fuera: (t: string) => boolean; quita: (t: string, si: boolean) => void }) {
  const { eventos } = useAvance(), con = asignadas(eventos), [reciente, ponReciente] = useState<string[]>([]);
  // Lo que se acaba de cambiar se queda a la vista, para poder deshacerlo.
  const todas = [...new Set([...textos, ...reciente])], quedan = todas.filter((t) => reciente.includes(t) || (!con.get(t) && !fuera(t))), hechas = todas.filter((t) => con.get(t) && !reciente.includes(t));
  if (!quedan.length && !hechas.length) return null;
  const una = (t: string) => <Busqueda key={t} t={t} ficha={con.get(t)} quitada={fuera(t)} abierta={abiertaTras(t, eventos)} quita={(si) => quita(t, si)} alCambiar={() => ponReciente((r) => (r.includes(t) ? r : [...r, t]))} />;
  return <section><h2>{titulo}</h2>
    {quedan.length > 0 ? <div>{quedan.map(una)}</div> : <p className="leer">No hay búsquedas pendientes.</p>}
    {hechas.length > 0 && <details className="detalles"><summary>{hechas.length === 1 ? "1 búsqueda asignada" : `${hechas.length} búsquedas asignadas`}</summary>{hechas.map(una)}</details>}
  </section>;
}

/** La primera ficha que se abrió en los diez minutos siguientes, en el mismo equipo y antes de otra búsqueda. */
function abiertaTras(t: string, eventos: ReturnType<typeof useAvance>["eventos"]) {
  const i = eventos.findLastIndex((e) => (e.tipo === "busqueda" && e.texto === t) || (e.tipo === "ajuste" && e.clave === SIN_ABRIR + t && e.valor !== "")), b = eventos[i];
  if (!b) return undefined;
  for (const e of eventos.slice(i + 1)) {
    if (e.aparato !== b.aparato) continue;
    if (e.t - b.t > 600_000 || e.tipo === "busqueda") return undefined;
    if (e.tipo === "abrio") return porId.get(e.ficha);
  }
  return undefined;
}

function Busqueda({ t, ficha, quitada, abierta, quita: alQuitar, alCambiar }: { t: string; ficha?: string; quitada: boolean; abierta?: (typeof fichas)[number]; quita: (si: boolean) => void; alCambiar: () => void }) {
  const [q, pon] = useState(""), [elige, ponElige] = useState(false), campo = useRef<HTMLInputElement>(null);
  const da = (valor: string) => { alCambiar(); ponElige(false); pon(""); anota({ tipo: "ajuste", clave: `alias:${t}`, valor }); };
  const quita = (si: boolean) => { alCambiar(); alQuitar(si); };
  if (ficha) return <Renglon rotulo={`"${t}"`} dice={`Ficha asignada: ${porId.get(ficha)?.titulo ?? ficha}`}><Boton onClick={() => da("")}>Deshacer</Boton></Renglon>;
  if (quitada) return <Renglon rotulo={`"${t}"`} dice="Quitada de la lista."><Boton onClick={() => quita(false)}>Deshacer</Boton></Renglon>;
  const p = llano(q).split(/\s+/).filter(Boolean), hay = p.length ? fichas.filter((f) => { const n = llano(`${f.titulo} ${f.en}`); return p.every((x) => n.includes(x)); }).slice(0, 5) : [];
  return <div className="busqueda"><Renglon rotulo={`"${t}"`} dice={abierta && !elige ? `Después abriste "${abierta.titulo}".` : undefined}>
    {abierta && !elige && <Boton onClick={() => da(abierta.id)}>Asignar esa ficha</Boton>}
    <Boton aria-expanded={elige} onClick={() => { ponElige(!elige); if (!elige) requestAnimationFrame(() => campo.current?.focus()); }}>{abierta ? "Elegir otra" : "Elegir una ficha"}</Boton><Boton onClick={() => quita(true)}>Quitar de la lista</Boton></Renglon>
    {elige && <div className="elige-ficha"><label className="etiqueta">Nombre de la ficha<input ref={campo} className="campo" value={q} autoComplete="off" onChange={(x) => pon(x.target.value)} /></label>
      <div className="fila" role="group" aria-label="Fichas que coinciden">{hay.map((f) => <Boton key={f.id} onClick={() => da(f.id)}>{f.titulo}</Boton>)}</div>
      <p className="menor" role="status">{p.length > 0 && !hay.length ? "Ninguna ficha tiene ese nombre." : ""}</p></div>}
  </div>;
}

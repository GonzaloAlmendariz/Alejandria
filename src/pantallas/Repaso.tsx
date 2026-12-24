import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { anota, useAvance } from "../avance/almacen";
import { avanceDe, ESCALERA, masParaHoy, type Avance, type Evento } from "../avance/eventos";
import { fecha, fichasDe, gemeloDe, motivoDe, preguntaDe, quitadas, sesionDe } from "../avance/repaso";
import { siguientes } from "../avance/siguiente";
import { CAPITULOS, cargas, dinamicas, fichas, guias, parteDe, porId } from "../catalogo";
import { Aviso, Espera, NoEncontrada } from "../comun/Aviso";
import { Atajos } from "../comun/Atajos";
import { Boton, Html, ve } from "../comun/piezas";
import { useHoy } from "../comun/ritmo";
import { conNumeros, seMuestra } from "../ejercicios/variantes";
import { claveGemelo } from "../laboratorio/apuestas";
import type { Ficha, Problema } from "../tipos";
import { EleccionMetodo } from "./EleccionMetodo";
import { problemaDe } from "./Problemas";
import { PreguntaRepaso, Solucion, type Contestada } from "./PreguntaRepaso";

const MAS = ["", "Una más", "Dos más", "Tres más", "Cuatro más", "Cinco más"], escritas = fichas.filter((x) => x.escrita);
/** Lo que pasó con cada problema de la sesión. Sin `evento`, quedó para otra. */
type Hecho = { ficha: string; evento?: string; bien?: boolean };

/** Los cinco plazos. El cuadro negro es el que toca ahora; la línea de abajo marca el anterior. */
const Plazos = ({ ahora, antes }: { ahora: number; antes?: number }) => <div className="rep-plazos" role="img" aria-label={antes === undefined ? `Plazos: ${ESCALERA.join(", ")} días` : `Plazo anterior: ${ESCALERA[antes]} días. Plazo actual: ${ESCALERA[ahora]} días.`}>{ESCALERA.map((d, k) => <span key={d} className={`${k === ahora ? "es" : ""} ${k === antes && antes !== ahora ? "era" : ""}`}>{d} días</span>)}</div>;

/** Con `guia`, un problema de cada ficha que enlaza esa guía y ya se abrió. Responder antes de tiempo no mueve las fechas. */
export function Repaso({ guia }: { guia?: string }) {
  const g = guias.find((x) => x.id === guia);
  return !guia ? <Sesion /> : g ? <Sesion g={g} /> : <NoEncontrada titulo="Guía no encontrada" causa="Ninguna guía de trabajo tiene esta dirección." />;
}

/** Hasta cinco problemas al día, de fichas ya respondidas. Al terminar se pueden pedir más. */
function Sesion({ g }: { g?: (typeof guias)[number] }) {
  const { eventos, listo } = useAvance(), hoy = useHoy(), [cola, pon] = useState<string[] | null>(null), [i, ponI] = useState(0), [hechos, ponHechos] = useState<Hecho[]>([]);
  const suyas = useMemo(() => (g ? fichasDe(g).filter((x) => escritas.some((f) => f.id === x)) : null), [g]), abiertas = new Set(eventos.flatMap((e) => (e.tipo === "abrio" || e.tipo === "respuesta" ? [e.ficha] : []))), sinAbrir = suyas?.filter((x) => !abiertas.has(x)) ?? [];
  useEffect(() => { if (listo && !cola) pon(suyas ? suyas.filter((x) => abiertas.has(x)) : sesionDe(escritas, dinamicas, eventos, hoy).map((x) => x.id)); }, [listo, cola, eventos, hoy]);
  // Mientras la carpeta contesta se ve lo que ya hay en el equipo.
  if (!cola) return <div className="banda"><div className="ancho"><h1>Repaso</h1><Espera>Leyendo el avance.</Espera>{eventos.length > 0 && <Mapa eventos={eventos} />}</div></div>;
  const id = cola[i], pasa = (h: Hecho) => { ponHechos([...hechos, h]); ponI(i + 1); };
  const debe = fichas.flatMap((x) => { const d = avanceDe(x.id, eventos, x.clases).debe; return d === null ? [] : [{ x, d }]; }).sort((a, b) => a.d - b.d);
  const mas = masParaHoy(escritas, eventos, hoy, cola).map((x) => x.id);
  return <div className="banda"><div className="ancho">{g && <nav className="migas" aria-label="Ubicación"><a href={`#/guia/${g.id}`}>Guía: {g.titulo}</a></nav>}<h1>{g ? "Repaso de la guía" : "Repaso"}</h1>
    {id ? <Atajos directa><Turno key={id} id={id} conGemelo={!g} n={i} total={cola.length} pasa={pasa} /></Atajos>
      : cola.length ? <Resumen hechos={hechos} eventos={eventos} hoy={hoy} mas={g ? 0 : mas.length} seguir={() => { pon([...cola, ...mas]); }} />
        : g ? <div className="rep-cierre"><p className="leer">Las fichas de esta guía todavía no se han abierto. Después de leerlas, aquí sale un problema de cada una.</p></div>
        : debe.length ? <div className="rep-cierre"><p className="leer">No hay problemas para hoy.{debe[0].d > hoy && ` El próximo repaso es el ${fecha(debe[0].d)}.`}</p>{mas.length > 0 && <div className="fila"><Boton principal onClick={() => pon(mas)}>{MAS[mas.length]}</Boton></div>}</div>
          : <Inicio eventos={eventos} />}
    {!id && sinAbrir.length > 0 && <section className="rep-fechas"><h2>Fichas sin abrir</h2><div className="fila">{sinAbrir.map((x) => <Boton key={x} onClick={() => ve(`/ficha/${x}`)}>{porId.get(x)!.titulo}</Boton>)}</div></section>}
    {!id && !g && (debe.length > 0 || quitadas(eventos).length > 0) && <Fechas debe={debe} hoy={hoy} fuera={quitadas(eventos)} />}
    {!id && !g && <EleccionMetodo />}
    {!id && !g && debe.length > 0 && <Mapa eventos={eventos} />}
  </div></div>;
}

/** Un problema de la sesión, con su resultado, la próxima fecha y el motivo. */
function Turno({ id, conGemelo, n, total, pasa }: { id: string; conGemelo: boolean; n: number; total: number; pasa: (h: Hecho) => void }) {
  const { eventos } = useAvance(), hoy = useHoy(), [f, ponF] = useState<Ficha | null>(null), [falla, ponFalla] = useState(0), [vez, ponVez] = useState(0), [r, ponR] = useState<(Contestada & { antes: Avance }) | null>(null);
  const caja = useRef<HTMLDivElement>(null), sigue = useRef<HTMLButtonElement>(null);
  useEffect(() => { let vale = true; void cargas[id]().then((m) => { if (vale) ponF(m.default); }, () => { if (vale) ponFalla((k) => Math.max(1, k)); }); return () => { vale = false; }; }, [id, falla]);
  // El problema queda fijo mientras se responde, también al deshacer.
  const q = useMemo((): { p: Problema; clave: string } | null => {
    const d = f && conGemelo ? gemeloDe(dinamicas, eventos, hoy) : null;
    if (d?.fichas[0] === id) return { p: d.gemelo, clave: claveGemelo(d.id) };
    const ps = f?.secciones.find((s) => s.tipo === "problemas")?.problemas ?? [], x = f && preguntaDe(f.id, f.ejercicios.filter(seMuestra), ps, eventos, conNumeros);
    if (!x) return null;
    if ("p" in x) return { p: x.p, clave: `${id}-p${x.k + 1}` };
    // Una versión con otros números se responde en la misma unidad que el problema de la ficha.
    const p = problemaDe(x.e, x.semilla), unidad = ps.find((_, k) => x.e === `${id}-p${k + 1}`)?.respuesta?.unidad;
    return { p: p.respuesta && unidad ? { ...p, respuesta: { ...p.respuesta, unidad } } : p, clave: `${x.e}@${x.semilla}` };
  }, [f]);
  useEffect(() => {
    if (!r) return;
    sigue.current?.focus({ preventScroll: true });
    if (innerWidth < 1000) caja.current?.scrollIntoView({ block: "start" });
  }, [r]);
  const luego = () => pasa({ ficha: id }), clases = f ? porId.get(id)!.clases : undefined, a = r && avanceDe(id, eventos, clases);
  return <>
    <div className="rep-cuenta"><p className="menor">Problema {n + 1} de {total}</p><div aria-hidden="true">{Array.from({ length: total }, (_, k) => <i key={k} className={k < n || (k === n && r) ? "ya" : ""} />)}</div>{!r && <Boton onClick={luego}>Para otra sesión</Boton>}</div>
    {!f ? (falla ? <Aviso titulo="No se pudo abrir este problema" causa="La ficha de donde sale no cargó. Se puede reintentar o seguir con el siguiente."><Boton principal onClick={() => ponFalla(falla + 1)}>Reintentar</Boton></Aviso> : <div className="rep-turno"><Espera>Abriendo el problema.</Espera></div>)
      : !q ? <Aviso titulo="Ficha sin problemas" causa={<>La ficha <a href={`#/ficha/${id}`}>{f.titulo}</a> todavía no tiene problemas.</>}><Boton principal onClick={luego}>Siguiente</Boton></Aviso>
        : <section className="rep-turno"><PreguntaRepaso key={vez} f={f} p={q.p} clave={q.clave} enfoca={n + vez > 0} alResponder={(c) => ponR({ ...c, antes: avanceDe(id, eventos, clases) })} />
          {r && a && <div className="rep-resultado" ref={caja}>
            <div id="rep-dicho"><h3>{r.titulo}</h3>{r.html && <Html html={r.html} />}</div>
            {r.abre && <Solucion f={f} p={q.p} />}
            <p className="menor rep-origen">{q.p.html.trim() && <>Problema: <span dangerouslySetInnerHTML={{ __html: q.p.titulo }} /><br /></>}Ficha: <a href={`#/ficha/${id}`}>{f.titulo}</a></p>
            {a.debe === null ? <p className="leer" style={{ marginTop: 16 }}>La ficha está fuera del repaso. La respuesta queda registrada.</p> : <><Plazos ahora={a.escalon} antes={r.antes.ultimo === null ? undefined : r.antes.escalon} />
              <p className="leer"><b>Próximo repaso: {fecha(a.debe)}.</b> {motivoDe(r.antes, a, r.evento, hoy)}</p></>}
            <div className="fila"><button ref={sigue} type="button" className="b" aria-describedby="rep-dicho" onKeyDown={(e) => { if (e.repeat) e.preventDefault(); }} onClick={() => pasa({ ficha: id, evento: r.evento.id, bien: r.evento.bien })}>{n + 1 < total ? "Siguiente" : "Ver el resumen"}</button><Boton onClick={() => { anota({ tipo: "anula", de: r.evento.id }); ponR(null); ponVez(vez + 1); }}>Deshacer la respuesta</Boton></div>
          </div>}</section>}
  </>;
}

/** Lo que salió y cuándo vuelve cada ficha. */
function Resumen({ hechos, eventos, hoy, mas, seguir }: { hechos: Hecho[]; eventos: Evento[]; hoy: number; mas: number; seguir: () => void }) {
  const ref = useRef<HTMLParagraphElement>(null), vale = new Set(eventos.map((e) => e.id)), dichas = hechos.filter((h) => h.evento && vale.has(h.evento));
  useEffect(() => { ref.current?.focus({ preventScroll: true }); scrollTo({ top: 0, behavior: "instant" }); }, []);
  return <section className="rep-cierre"><p className="leer" ref={ref} tabIndex={-1}>{dichas.length ? `Correctas: ${dichas.filter((h) => h.bien).length} de ${dichas.length}` : "Sin respuestas en esta sesión"}</p>
    <ul className="lista">{hechos.map((h, k) => { const f = porId.get(h.ficha)!, si = h.evento && vale.has(h.evento), d = avanceDe(h.ficha, eventos, f.clases).debe; return <li key={k}><a className="item" href={`#/ficha/${h.ficha}`}><b>{f.titulo}</b><span className="r">{si ? (h.bien ? "Correcta" : "Incorrecta") : h.evento ? "Respuesta anulada" : "Para otra sesión"}</span><span className="menor">{d === null ? "Fuera del repaso" : d > hoy ? fecha(d) : "Pendiente"}</span></a>{si ? <Boton aria-label={`Deshacer la respuesta de ${f.titulo}`} onClick={() => anota({ tipo: "anula", de: h.evento! })}>Deshacer</Boton> : null}</li>; })}</ul>
    <div className="fila"><Boton principal onClick={() => ve("/")}>Continuar estudiando</Boton>{mas > 0 && <Boton onClick={seguir}>{MAS[mas]}</Boton>}</div></section>;
}

/** La primera visita: cómo son los plazos y por dónde empezar. */
function Inicio({ eventos }: { eventos: Evento[] }) {
  const s = siguientes(fichas, eventos)[0], f = porId.get(s?.id ?? fichas[0].id)!;
  return <section className="rep-cierre"><p className="leer">Las fichas respondidas vuelven aquí con un problema. El plazo crece con cada acierto. Después de un error, el problema vuelve en {`${ESCALERA[0]}\u00a0días`}.</p><Plazos ahora={0} />
    <div className="fila"><Boton principal onClick={() => ve(`/ficha/${f.id}`)}>Primera ficha: {f.titulo}</Boton></div></section>;
}

const TRAMOS: [string, number, number][] = [["Pendientes", -Infinity, 0], ["Esta semana", 1, 7], ["Este mes", 8, 30], ["Más adelante", 31, Infinity]];
/** Los próximos repasos, agrupados. Cada grupo se abre para ver sus fichas. */
function Fechas({ debe, hoy, fuera }: { debe: { x: { id: string; titulo: string }; d: number }[]; hoy: number; fuera: string[] }) {
  const fila = (id: string, titulo: string, d?: number) => <li key={id}><a href={`#/ficha/${id}`}>{titulo}</a>{d !== undefined && d > hoy && <span className="menor">{fecha(d)}</span>}<Boton className="chico" aria-label={`${d === undefined ? "Agregar" : "Quitar"} ${titulo}`} onClick={() => anota({ tipo: "ajuste", clave: `repaso:${id}`, valor: d === undefined ? "dentro" : "fuera" })}>{d === undefined ? "Agregar" : "Quitar"}</Boton></li>;
  const grupo = (t: string, n: number, filas: ReactNode) => n > 0 && <details key={t}><summary><b>{t}</b><span>{n === 1 ? "1 ficha" : `${n} fichas`}</span></summary><ul>{filas}</ul></details>;
  return <section className="rep-fechas"><h2>Próximos repasos</h2><div className="rep-grupos">{TRAMOS.map(([t, de, al]) => { const l = debe.filter((y) => y.d - hoy >= de && y.d - hoy <= al); return grupo(t, l.length, l.map(({ x, d }) => fila(x.id, x.titulo, d))); })}
    {grupo("Fuera del repaso", fuera.length, fuera.flatMap((id) => { const f = porId.get(id); return f ? [fila(id, f.titulo)] : []; }))}</div></section>;
}

const DICE = { "sin ver": "sin abrir", vista: "vista", "en marcha": "en curso", "por afirmar": "por consolidar", dominada: "dominada" };
/** Cada bloque es una ficha: contorno si no la abriste, a medio llenar si va en marcha, lleno si ya es tuya. */
function Mapa({ eventos }: { eventos: Evento[] }) {
  return <section style={{ marginTop: 64 }}><h2>Mapa de avance</h2><p className="leer" style={{ margin: "12px 0 8px" }}>Cada bloque es una ficha: vacío si no tiene respuestas, a medias si está en curso y lleno si está dominada. Para dominarla hacen falta aciertos en tres días distintos, uno de ellos después de tres semanas.</p>
    <div className="mapa">{CAPITULOS.map((c) => <div key={c.n}><a href={`#/capitulo/${c.n}`}>{c.n}. {c.titulo}</a><div>{c.fichas.map((f) => { const e = avanceDe(f.id, eventos, f.clases).estado; return <a key={f.id} className={`bloque ${parteDe(c.n).clave} ${e === "vista" ? "abierta" : e.replace(" ", "-")}`} href={`#/ficha/${f.id}`} title={`${f.titulo}: ${DICE[e]}`} aria-label={`${f.titulo}, ${DICE[e]}`} />; })}</div></div>)}</div></section>;
}

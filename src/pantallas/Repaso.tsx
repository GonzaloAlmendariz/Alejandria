import { useEffect, useMemo, useState } from "react";
import { useAvance } from "../avance/almacen";
import { avanceDe, dia, masParaHoy, paraHoy, POR_DIA, type Evento } from "../avance/eventos";
import { preguntaDe } from "../avance/repaso";
import { CAPITULOS, cargas, fichas, parteDe } from "../catalogo";
import { Aviso, Espera } from "../comun/Aviso";
import { Boton, ve } from "../comun/piezas";
import { useFoco } from "../comun/ritmo";
import { seMuestra } from "../ejercicios/variantes";
import type { Ficha } from "../tipos";
import { EleccionMetodo } from "./EleccionMetodo";
import { ConVariantes, UnProblema } from "./Problemas";

/** Hasta cinco preguntas al día, de fichas ya respondidas. Al terminar se pueden pedir más. */
export function Repaso() {
  const { eventos, listo } = useAvance(), [cola, pon] = useState<string[] | null>(null), [i, ponI] = useState(0), [f, ponF] = useState<Ficha | null>(null), [hecho, ponHecho] = useState(false), [falla, ponFalla] = useState(0);
  useEffect(() => { if (listo && !cola) pon(paraHoy(fichas.filter((x) => x.escrita), eventos, dia(Date.now())).map((x) => x.id)); }, [listo, cola, eventos]);
  const id = cola?.[i];
  useEffect(() => {
    let vale = true;
    ponF(null); ponHecho(false);
    if (id) void cargas[id]().then((m) => { if (vale) { ponF(m.default); ponFalla(0); } }, () => { if (vale) ponFalla((n) => Math.max(1, n)); });
    return () => { vale = false; };
  }, [id, falla]);
  const pregunta = useMemo(() => {
    if (!f) return null;
    return preguntaDe(f.id, f.ejercicios.filter(seMuestra), f.secciones.find((s) => s.tipo === "problemas")?.problemas ?? [], eventos);
  }, [f]); // la pregunta queda fija mientras la respondes
  const foco = useFoco<HTMLParagraphElement>(id && pregunta ? id : "");
  // Mientras la carpeta contesta se ve lo que ya hay en el equipo.
  if (!cola) return <div className="banda"><div className="ancho"><h1>Repaso</h1><Espera>Leyendo el avance.</Espera>{eventos.length > 0 && <Mapa eventos={eventos} />}</div></div>;
  const debe = fichas.map((x) => ({ x, a: avanceDe(x.id, eventos, x.clases) })).filter((y) => y.a.debe !== null).sort((a, b) => a.a.debe! - b.a.debe!), hoy = dia(Date.now());
  const mas = masParaHoy(fichas.filter((x) => x.escrita), eventos, hoy, cola).map((x) => x.id);
  return <div className="banda"><div className="ancho"><h1>Repaso</h1>
    {id && pregunta ? <><p ref={foco} className="menor" style={{ marginTop: 16 }}>Pregunta {i + 1} de {cola.length}. La ficha de origen aparece al responder.</p><ol className="pro">{"e" in pregunta ? <ConVariantes key={id} id={pregunta.e} ficha={id} n={i + 1} semilla={pregunta.semilla} alResponder={() => ponHecho(true)} /> : <UnProblema key={id} de={f!} p={pregunta.p} n={i + 1} ficha={id} clave={`${id}-p${pregunta.k + 1}`} alResponder={() => ponHecho(true)} />}</ol><div className="fila">{hecho && <Boton principal onClick={() => ponI(i + 1)}>{i + 1 < cola.length ? "Siguiente" : "Terminar"}</Boton>}<Boton onClick={() => ve(`/ficha/${id}`)}>{hecho ? `Ficha: ${f!.titulo}` : "Abrir la ficha"}</Boton>{!hecho && <Boton onClick={() => ponI(i + 1)}>Para otra sesión</Boton>}</div></>
      : id && falla > 0 && !f ? <Aviso titulo="No se pudo abrir esta pregunta" causa="La ficha de donde sale no cargó. Se puede reintentar o seguir con la siguiente."><Boton principal onClick={() => ponFalla(falla + 1)}>Reintentar</Boton><Boton onClick={() => ponI(i + 1)}>Siguiente</Boton></Aviso>
      : id && f ? <p className="leer" style={{ marginTop: 16 }}>Esta ficha no tiene problemas. <Boton onClick={() => ponI(i + 1)}>Seguir</Boton></p>
        : !id && <p className="leer" style={{ marginTop: 16 }}>{cola.length || (mas.length && !cola.length) ? `Repaso de hoy terminado.${mas.length ? " Quedan otras fichas pendientes." : ""}` : debe.length ? "No hay preguntas para hoy." : `Los problemas que respondas en las fichas vuelven aquí a los 2, 7, 21, 60 y 120 días, con un máximo de ${POR_DIA} por día.`}</p>}
    {!id && mas.length > 0 && <div className="fila"><Boton onClick={() => pon([...cola, ...mas])}>Seguir con {mas.length === 1 ? "una más" : `${mas.length} más`}</Boton></div>}
    {!id && debe.length > 0 && <section style={{ marginTop: 48 }}><h2>Próximos repasos</h2><ul className="lista">{debe.map(({ x, a }) => <li key={x.id}><a className="item" href={`#/ficha/${x.id}`}><b>{x.titulo}</b><span className="r">{a.debe! <= hoy ? "Pendiente" : a.debe! - hoy === 1 ? "Mañana" : `En ${a.debe! - hoy} días`}</span><span className="menor">{a.estado === "por afirmar" ? "Por consolidar" : a.estado === "dominada" ? "Dominada" : "En curso"}</span></a></li>)}</ul></section>}
    {!id && <EleccionMetodo />}
    <Mapa eventos={eventos} />
  </div></div>;
}

const DICE = { "sin ver": "sin abrir", vista: "vista", "en marcha": "en curso", "por afirmar": "por consolidar", dominada: "dominada" };
/** Cada bloque es una ficha: contorno si no la abriste, a medio llenar si va en marcha, lleno si ya es tuya. */
function Mapa({ eventos }: { eventos: Evento[] }) {
  return <section style={{ marginTop: 64 }}><h2>Mapa de avance</h2><p className="leer" style={{ margin: "12px 0 8px" }}>Cada bloque es una ficha: vacío si no tiene respuestas, a medias si está en curso y lleno si está dominada. Para dominarla hacen falta aciertos en tres días distintos, uno de ellos después de tres semanas.</p>
    <div className="mapa">{CAPITULOS.map((c) => <div key={c.n}><a href={`#/capitulo/${c.n}`}>{c.n}. {c.titulo}</a><div>{c.fichas.map((f) => { const e = avanceDe(f.id, eventos, f.clases).estado; return <a key={f.id} className={`bloque ${parteDe(c.n).clave} ${e === "vista" ? "abierta" : e.replace(" ", "-")}`} href={`#/ficha/${f.id}`} title={`${f.titulo}: ${DICE[e]}`} aria-label={`${f.titulo}, ${DICE[e]}`} />; })}</div></div>)}</div></section>;
}

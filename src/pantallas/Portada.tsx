import { useEffect, useMemo, useState, type ReactNode } from "react";
import { alDia, anota, useAvance } from "../avance/almacen";
import { conocidas, dia, guardadas } from "../avance/eventos";
import { avances, consultas, DE_GUIA, estudio, luzDe } from "../avance/inicio";
import { corregidas } from "../avance/correcciones";
import { deFuera, delObjetivo, objetivoElegido, OBJETIVOS } from "../avance/objetivo";
import { sesionDe } from "../avance/repaso";
import { pendientes as previas, sabidas, siguientes } from "../avance/siguiente";
import { CAPITULOS, capituloDe, dinamicas, fichas, guias, lista, PARTES, porId } from "../catalogo";
import { Aviso, Espera } from "../comun/Aviso";
import { Faro } from "../comun/faro";
import { useHoy } from "../comun/ritmo";
import { Boton, Html, Portada as Lamina, ve } from "../comun/piezas";

const SIN_MARCAR: ReadonlySet<number> = new Set();
/** Las luces de la última vez que se vio la Portada. Solo sirve para encender una vez las que se ganaron desde entonces. */
let vistas: Map<number, number> | null = null;

const leidas = fichas.filter((f) => f.escrita);
/** Con diez o más fichas pendientes, el repaso va antes que una ficha nueva. */
const MUCHO = 10;
const fecha = (d: number) => new Date((d + 0.5) * 86_400_000).toLocaleDateString("es-PE", { day: "numeric", month: "long", timeZone: "UTC" });

export function Portada({ abreBuscador }: { abreBuscador: () => void }) {
  const { eventos, listo, sinLeer } = useAvance(), hoy = useHoy();
  const guardo = guardadas(eventos).filter((x) => porId.has(x)), dudas = eventos.filter((e) => e.tipo === "nota" && e.clase === "duda" && porId.has(e.ficha)).reverse();
  const estados = useMemo(() => avances(eventos, fichas), [eventos]), repaso = useMemo(() => sesionDe(leidas, dinamicas, eventos, hoy), [eventos, hoy]);
  const cuales = CAPITULOS.map((c) => luzDe(c.fichas.map((f) => estados.get(f.id)!.estado))).join(""), luces = useMemo(() => new Map(CAPITULOS.map((c, i) => [c.n, Number(cuales[i])])), [cuales]);
  const nuevas = useMemo(() => (listo && vistas ? new Set([...luces].flatMap(([n, l]) => (l > vistas!.get(n)! ? [n] : []))) : SIN_MARCAR), [luces, listo]);
  useEffect(() => { if (listo) vistas = luces; }, [luces, listo]);
  const corrige = useMemo(() => corregidas(eventos), [eventos]);
  const objetivo = objetivoElegido(eventos), fuera = useMemo(() => deFuera(objetivo, fichas), [objetivo]);
  const m = useMemo(() => {
    const { curso, otra, visitas } = estudio(eventos, porId), va = curso && !curso.terminada && !conocidas(eventos).has(curso.f.id) ? curso : null;
    const prefiere = delObjetivo(eventos, fichas), s = siguientes(fichas, eventos, { desde: curso?.f.id, prefiere }).find((x) => !prefiere || prefiere.has(x.id)), f = s && porId.get(s.id)!, sabe = sabidas(eventos);
    // Una previa de otro capítulo dice para qué ficha del objetivo hace falta.
    const para = f && prefiere && !objetivo.caps.includes(f.cap) && fichas.find((x) => objetivo.caps.includes(x.cap) && !sabe.has(x.id) && previas(x.id, fichas, sabe).includes(f));
    const sigue = f && { f, motivo: para ? `Hace falta para ${para.titulo}.` : s.motivos[0] };
    const cierra = curso && !va && capituloDe(curso.f.cap).fichas.every((x) => sabe.has(x.id)) ? curso.f.cap : 0;
    // Debajo de la ficha en curso queda otra a medias o, si ya va por la mitad, la siguiente.
    const aparte = otra ? { f: otra.f, dice: otra.paso ? `También en curso. Paso ${otra.paso.va} de ${otra.paso.de}` : "También en curso" } : va && sigue && va.hechos * 2 >= va.total ? { f: sigue.f, dice: "Ficha siguiente" } : null;
    return { curso, va, sigue, cierra, aparte, vio: consultas(new Map([...visitas].filter(([x]) => porId.has(x) || guiaDe(x))), [va?.f.id, aparte?.f.id], hoy) };
  }, [eventos, hoy, objetivo]);
  const plazos = [...estados.values()].flatMap((x) => (x.debe === null ? [] : [x.debe])), pendientes = plazos.filter((x) => x <= hoy).length;
  const antes = repaso.length > 0 && pendientes >= MUCHO && !m.va, sinAvance = !eventos.length && (sinLeer || !listo);

  const elRepaso = repaso.length > 0 ? <Renglon rotulo="Repaso de hoy" boton={<Boton principal={antes} onClick={() => ve("/repaso")}>Repasar</Boton>}><p className="menor">{repaso.length === 1 ? "Un problema" : `${repaso.length} problemas`} de fichas ya estudiadas</p></Renglon>
    : plazos.length > 0 && !pendientes && <Renglon rotulo="Próximo repaso"><p className="menor">{fecha(Math.min(...plazos))}</p></Renglon>;

  return <>
    <div className="port"><div className="txt">
      <div><h1>Alejandría</h1>{!eventos.length && <p className="entrada">Encuestas, evaluación de impacto y la matemática que usan, en {CAPITULOS.length} capítulos.</p>}</div>
      <div><button type="button" className="campo" aria-label="Buscar un concepto, un símbolo o una pregunta" onClick={abreBuscador}><span>Concepto, símbolo o pregunta</span></button>
        {m.vio.length > 0 && <section className="consultas"><h2 className="rotulo">Consultas</h2><div className="pares">{m.vio.map((x) => <Consulta key={x} id={x} />)}</div></section>}</div>
      {sinAvance ? sinLeer ? <Aviso titulo="No se pudo leer el avance" causa="El temario, las guías y el buscador están disponibles."><Boton principal onClick={() => void alDia()}>Reintentar</Boton></Aviso> : <Espera>Leyendo el avance.</Espera>
        : <>{antes && elRepaso}{elEstudio()}{!antes && elRepaso}</>}
    </div>
      <div className="cartel"><div className="marco"><Faro luces={luces} nuevas={nuevas} />{[["10%", "Laboratorio"], ["24%", "Evaluación de impacto"], ["38%", "Encuestas"], ["54.5%", "Estadística"], ["67%", "Matemática"]].map(([y, t]) => <p key={t} className="rot" style={{ top: y }}>{t === "Laboratorio" ? <a href="#/laboratorio">{t}</a> : t}</p>)}</div></div></div>
    <Filas titulo="Fichas leídas que se corrigieron" n={4} todas="fichas" l={[...corrige].filter(([x]) => porId.has(x)).map(([x, c]) => <a key={x} href={`#/ficha/${x}`}><span><span data-titulo>{porId.get(x)!.titulo}</span><small className="menor">{[...new Set(c.map((y) => y.parte))].join(" y ")}</small></span></a>)} />
    <Filas titulo="Dudas anotadas" todas="dudas" l={dudas.map((e) => e.tipo === "nota" && <a key={e.id} href={`#/ficha/${e.ficha}`}><span><span className="port-corta">{e.texto}</span><small className="menor">{porId.get(e.ficha)!.titulo}{e.paso && `, ${e.paso.titulo}`}</small></span></a>)} n={4} />
    {guias.length > 0 && <Filas titulo="Guías de trabajo" l={guias.map((g) => <a key={g.id} href={`#/guia/${g.id}`}>{g.titulo}</a>)} />}
    <Filas titulo="Fichas guardadas" todas="fichas" l={[...guardo].reverse().map((x) => <a key={x} href={`#/ficha/${x}`}><span><span data-titulo>{porId.get(x)!.titulo}</span><small className="menor">Capítulo {porId.get(x)!.cap}</small></span></a>)} n={8} pie={<Boton onClick={() => ve("/formulario")}>Formulario para imprimir</Boton>} />
    <div className="banda" id="temario"><div className="ancho"><h2>Temario</h2>
      <div className="objetivo"><div className="fila" role="group" aria-label="Objetivo de estudio">{OBJETIVOS.map((o) => <Boton key={o.clave} className="dos" aria-pressed={o === objetivo} onClick={() => { if (o !== objetivo) anota({ tipo: "ajuste", clave: "objetivo", valor: o.clave }); }}>{o.titulo}</Boton>)}</div>
        <p className="menor" aria-live="polite">{objetivo.caps.length ? `${objetivo.caps.length} capítulos${fuera.length ? ` y ${fuera.length} ${fuera.length === 1 ? "ficha" : "fichas"} de otros capítulos` : ""}.` : `${CAPITULOS.length} capítulos. Los capítulos 18, 19 y 20 son opcionales.`}{[...luces.values()].some(Boolean) && " Ventana a medias: capítulo con respuestas. Ventana entera: la mitad de sus fichas dominadas."}</p></div>
      <div className="partes">{PARTES.map((p) => <article key={p.clave}><Lamina n={p.caps[0]} /><h3 style={{ marginTop: 16 }}>{p.titulo}</h3><ol className="caps">{p.caps.map((n) => <Capitulo key={n} n={n} luz={luces.get(n)!} va={!objetivo.caps.length || objetivo.caps.includes(n)} faltan={fuera.filter((f) => f.cap === n).map((f) => f.titulo)} />)}</ol></article>)}</div>
    </div></div>
  </>;

  /** La ficha en curso, la que sigue o, para quien solo consulta, un renglón. */
  function elEstudio() {
    const { va, curso, sigue } = m, f = va?.f ?? sigue?.f;
    if (!f) {
      const firmes = leidas.filter((x) => (!objetivo.caps.length || objetivo.caps.includes(x.cap)) && estados.get(x.id)!.estado === "por afirmar").slice(0, 4);
      return <section className="fin"><h2 className="rotulo">{objetivo.caps.length ? "Objetivo completo" : "Temario completo"}{firmes.length > 0 && ". Fichas por consolidar"}</h2>{firmes.length > 0 && <div className="pares">{firmes.map((x) => <a key={x.id} href={`#/ficha/${x.id}`}>{x.titulo}</a>)}</div>}</section>;
    }
    if (!curso && m.vio.length > 2) {
      const g = guardo.map((x) => porId.get(x)!).find((x) => x.escrita), x = g ?? f;
      return <Renglon rotulo={g ? "Guardada para estudiar" : "Primera ficha para estudiar"} boton={<Boton onClick={() => abreFicha(x.id)}>Abrir la ficha</Boton>}><h3><Titulo f={x} /></h3><p className="menor">Capítulo {x.cap}: {capituloDe(x.cap).titulo}</p></Renglon>;
    }
    const lugar = va ? (va.hechos ? `. Problemas respondidos: ${va.hechos} de ${va.total}` : va.paso ? `. Paso ${va.paso.va} de ${va.paso.de}` : "") : curso && !sigue!.motivo.startsWith("Sigue en el capítulo") ? `. ${sigue!.motivo.replace(/\.$/, "")}` : `: ${capituloDe(f.cap).titulo}`;
    const suyas = dudas.filter((e) => e.tipo === "nota" && e.ficha === f.id).length;
    return <div className="sigue"><Lamina n={f.cap} /><div><h2 className="rotulo">{va ? "Estudio en curso" : curso ? "Ficha siguiente" : "Primera ficha"}</h2><h3><Titulo f={f} /></h3>
      {va && hoy - dia(va.ultimo) > 7 && <Html html={f.respuesta} como="p" />}
      <p className="menor">Capítulo {f.cap}{lugar}{suyas > 0 && `. Dudas anotadas: ${suyas}`}</p>
      <div className="fila"><Boton principal={!antes} onClick={() => (va?.paso ? ve(`/ficha/${f.id}/estudiar`) : abreFicha(f.id))}>{va ? "Continuar" : "Abrir la ficha"}</Boton>{m.cierra > 0 && <Boton onClick={() => ve(`/capitulo/${m.cierra}/mezcla`)}>Problemas del capítulo {m.cierra}</Boton>}</div>
      {m.aparte && <a className="port-aparte" href={`#/ficha/${m.aparte.f.id}`}><span data-titulo>{m.aparte.f.titulo}</span><small className="menor">{m.aparte.dice}</small></a>}</div></div>;
  }
}

/** El título abre la ficha y viaja hasta ella (src/comun/paso.ts). El botón toca ese mismo enlace, para que los dos hagan lo mismo. */
const Titulo = ({ f }: { f: { id: string; titulo: string } }) => <a href={`#/ficha/${f.id}`} data-abre={f.id}>{f.titulo}</a>;
const abreFicha = (id: string) => document.querySelector<HTMLElement>(`[data-abre="${id}"]`)?.click();

const guiaDe = (id: string) => guias.find((x) => DE_GUIA + x.id === id);

function Consulta({ id }: { id: string }) {
  const g = guiaDe(id);
  return g ? <a href={`#/guia/${g.id}`}><span>{g.titulo}<small className="menor">Guía de trabajo</small></span></a> : porId.has(id) ? <a href={`#/ficha/${id}`}>{porId.get(id)!.titulo}</a> : null;
}

const LUZ = ["Sin respuestas", "Con respuestas", "La mitad de sus fichas, dominada"];
/** Un capítulo del temario. Fuera del objetivo queda en gris, y dice qué fichas suyas hacen falta. */
function Capitulo({ n, luz, va, faltan }: { n: number; luz: number; va: boolean; faltan: string[] }) {
  const c = capituloDe(n), h = c.fichas.filter((f) => f.escrita && !f.borrador).length;
  return <li className={va ? undefined : "fuera"}><a href={`#/capitulo/${n}`}><span className="n">{n}</span><span>{c.titulo}{faltan.length > 0 && <small className="menor">{faltan.length > 3 ? `${faltan.length} fichas necesarias` : faltan.join(", ")}</small>}</span>
    {!lista(c) && <span className="et">{h ? `${h} de ${c.fichas.length}` : "Por escribir"}</span>}{va && <i className={`luz l${luz}`} role="img" aria-label={LUZ[luz]} title={LUZ[luz]} />}</a></li>;
}

const Renglon = ({ rotulo, boton, children }: { rotulo: string; boton?: ReactNode; children: ReactNode }) => <section className="port-renglon"><div><h2 className="rotulo">{rotulo}</h2>{children}</div>{boton}</section>;

/** Una sección de enlaces en columnas. Con `n`, se ven los primeros y un botón muestra el resto. Si sobra una sola fila, se ven todos. */
function Filas({ titulo, l, n = Infinity, todas, pie }: { titulo: string; l: ReactNode[]; n?: number; todas?: string; pie?: ReactNode }) {
  const [abierta, pon] = useState(false), hay = l.length > n + 4;
  return l.length ? <div className="banda"><div className="ancho"><h2>{titulo}</h2><div className="guias">{hay && !abierta ? l.slice(0, n) : l}</div>{(hay || pie) && <div className="fila">{hay && <Boton aria-expanded={abierta} onClick={() => pon(!abierta)}>{abierta ? "Ver menos" : `Ver las ${l.length} ${todas}`}</Boton>}{pie}</div>}</div></div> : null;
}

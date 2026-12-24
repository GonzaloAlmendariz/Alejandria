import { useMemo, useState, type ReactNode } from "react";
import { alDia, useAvance } from "../avance/almacen";
import { conocidas, dia, guardadas } from "../avance/eventos";
import { avances, consultas, DE_GUIA, estudio } from "../avance/inicio";
import { sesionDe } from "../avance/repaso";
import { siguientes } from "../avance/siguiente";
import { CAPITULOS, dinamicas, fichas, guias, lista, PARTES, porId } from "../catalogo";
import { Aviso, Espera } from "../comun/Aviso";
import { Faro } from "../comun/faro";
import { useHoy } from "../comun/ritmo";
import { Boton, Html, Portada as Lamina, ve } from "../comun/piezas";

const RUTAS: [string, number[], string][] = [
  ["Evaluación de impacto", [1, 2, 3, 11, 13, 14], "Para calcular poder hace falta también el capítulo 4."],
  ["Diseño y ponderación de encuestas", [1, 2, 5, 6, 8, 9, 10], "El capítulo 7 necesita además chi cuadrado y bootstrap, que están en el 4."],
  ["Preparación para una maestría en estadística", [1, 2, 4, 11, 15, 16], "Incluye también la ficha de buenos estimadores del capítulo 20."],
];
/** Las fichas de otros capítulos que hacen falta en un recorrido, según el temario. */
const deFuera = (ns: number[]) => {
  const v = new Set<string>(), entra = (id: string) => { if (v.has(id)) return; v.add(id); porId.get(id)!.necesita.forEach(entra); };
  fichas.filter((f) => ns.includes(f.cap)).forEach((f) => entra(f.id));
  return fichas.filter((f) => v.has(f.id) && !ns.includes(f.cap));
};
const Caps = ({ ns }: { ns: number[] }) => <ol className="caps">{ns.map((n) => { const c = CAPITULOS[n - 1], h = c.fichas.filter((f) => f.escrita && !f.borrador).length; return <li key={n}><a href={`#/capitulo/${n}`}><span className="n">{n}</span>{c.titulo}<span className="et">{lista(c) ? (c.estante ? "Opcional" : "") : h ? `${h} de ${c.fichas.length}` : "Por escribir"}</span></a></li>; })}</ol>;

const leidas = fichas.filter((f) => f.escrita);
/** Con diez o más fichas pendientes, el repaso va antes que una ficha nueva. */
const MUCHO = 10;
const fecha = (d: number) => new Date((d + 0.5) * 86_400_000).toLocaleDateString("es-PE", { day: "numeric", month: "long", timeZone: "UTC" });

export function Portada({ abreBuscador }: { abreBuscador: () => void }) {
  const { eventos, listo, sinLeer } = useAvance(), hoy = useHoy();
  const guardo = guardadas(eventos).filter((x) => porId.has(x)), dudas = eventos.filter((e) => e.tipo === "nota" && e.clase === "duda" && porId.has(e.ficha)).reverse();
  const estados = useMemo(() => avances(eventos, fichas), [eventos]), repaso = useMemo(() => sesionDe(leidas, dinamicas, eventos, hoy), [eventos, hoy]);
  const encendido = useMemo(() => Object.fromEntries(PARTES.map((p) => { const suyas = fichas.filter((x) => p.caps.includes(x.cap)); return [p.clave, suyas.filter((x) => estados.get(x.id)!.estado === "dominada").length / suyas.length]; })) as Record<"matematica" | "estadistica" | "muestreo" | "impacto", number>, [estados]);
  const m = useMemo(() => {
    const { curso, otra, visitas } = estudio(eventos, porId), va = curso && !curso.terminada && !conocidas(eventos).has(curso.f.id) ? curso : null;
    const [s] = siguientes(fichas, eventos, { desde: curso?.f.id }), sigue = s && { f: porId.get(s.id)!, motivo: s.motivos[0] };
    // Debajo de la ficha en curso queda otra a medias o, si ya va por la mitad, la siguiente.
    const aparte = otra ? { f: otra.f, dice: otra.paso ? `También en curso. Paso ${otra.paso.va} de ${otra.paso.de}` : "También en curso" } : va && sigue && va.hechos * 2 >= va.total ? { f: sigue.f, dice: "Ficha siguiente" } : null;
    return { curso, va, sigue, aparte, vio: consultas(new Map([...visitas].filter(([x]) => porId.has(x) || guiaDe(x))), [va?.f.id, aparte?.f.id], hoy) };
  }, [eventos, hoy]);
  const plazos = [...estados.values()].flatMap((x) => (x.debe === null ? [] : [x.debe])), pendientes = plazos.filter((x) => x <= hoy).length;
  const antes = repaso.length > 0 && pendientes >= MUCHO && !m.va, sinAvance = !eventos.length && (sinLeer || !listo);

  const elRepaso = repaso.length > 0 ? <Renglon rotulo="Repaso de hoy" boton={<Boton principal={antes} onClick={() => ve("/repaso")}>Repasar</Boton>}><p className="menor">{repaso.length === 1 ? "Un problema" : `${repaso.length} problemas`} de fichas ya estudiadas</p></Renglon>
    : plazos.length > 0 && !pendientes && <Renglon rotulo="Próximo repaso"><p className="menor">{fecha(Math.min(...plazos))}</p></Renglon>;

  return <>
    <div className="port"><div className="txt">
      <div><h1>Alejandría</h1>{!eventos.length && <p className="entrada">Encuestas, evaluación de impacto y la matemática que usan, en veinte capítulos.</p>}</div>
      <div><button type="button" className="campo" aria-label="Buscar un concepto, un símbolo o una pregunta" onClick={abreBuscador}><span>Concepto, símbolo o pregunta</span></button>
        {m.vio.length > 0 && <section className="consultas"><h2 className="rotulo">Consultas</h2><div className="pares">{m.vio.map((x) => <Consulta key={x} id={x} />)}</div></section>}</div>
      {sinAvance ? sinLeer ? <Aviso titulo="No se pudo leer el avance" causa="El temario, las guías y el buscador están disponibles."><Boton principal onClick={() => void alDia()}>Reintentar</Boton></Aviso> : <Espera>Leyendo el avance.</Espera>
        : <>{antes && elRepaso}{elEstudio()}{!antes && elRepaso}</>}
    </div>
      <div className="cartel"><div className="marco"><Faro encendido={encendido} />{([["9.5%", "La luz", "Laboratorio"], ["23.5%", "El cilindro", "Evaluación de impacto"], ["37.5%", "El octágono", "Encuestas"], ["54%", "El cuadrado", "Estadística"], ["75%", "La roca", "Matemática"]] as const).map(([y, a, b]) => <p key={a} className="rot" style={{ top: y }}><b>{a}</b>{b}</p>)}</div></div></div>
    <Filas titulo="Dudas anotadas" todas="dudas" l={dudas.map((e) => e.tipo === "nota" && <a key={e.id} href={`#/ficha/${e.ficha}`}><span><span className="port-corta">{e.texto}</span><small className="menor">{porId.get(e.ficha)!.titulo}</small></span></a>)} n={4} />
    {guias.length > 0 && <Filas titulo="Guías de trabajo" l={guias.map((g) => <a key={g.id} href={`#/guia/${g.id}`}>{g.titulo}</a>)} />}
    <Filas titulo="Fichas guardadas" todas="fichas" l={[...guardo].reverse().map((x) => <a key={x} href={`#/ficha/${x}`}><span>{porId.get(x)!.titulo}<small className="menor">Capítulo {porId.get(x)!.cap}</small></span></a>)} n={8} />
    <div className="banda" id="temario"><div className="ancho"><h2>Temario</h2><p className="leer" style={{ marginTop: 12 }}>Veinte capítulos en cuatro partes. Ninguno necesita contenidos de un capítulo posterior. Los tres últimos son opcionales.</p>
      <div className="partes">{PARTES.map((p) => <article key={p.clave}><Lamina n={p.caps[0]} /><h3 style={{ marginTop: 16 }}>{p.titulo}</h3><Caps ns={p.caps} /></article>)}</div>
    </div></div>
    <div className="banda recorridos"><div className="ancho"><h2>Recorridos por objetivo</h2><p className="leer" style={{ marginTop: 12 }}>Cada recorrido reúne los capítulos de ese objetivo y las fichas de otros capítulos que hacen falta.</p>
      <div className="partes">{RUTAS.map(([t, ns, x]) => <article key={t}><h3>{t}</h3><p className="menor" style={{ marginBottom: 12 }}>{x}</p><Caps ns={ns} /><p className="menor" style={{ marginTop: 16 }}>Fichas de otros capítulos: {deFuera(ns).map((x, k) => <span key={x.id}>{k ? ", " : ""}<a href={`#/ficha/${x.id}`} style={{ color: "inherit", textUnderlineOffset: 3 }}>{x.titulo}</a> ({x.cap})</span>)}.</p></article>)}</div>
    </div></div>
  </>;

  /** La ficha en curso, la que sigue o, para quien solo consulta, un renglón. */
  function elEstudio() {
    const { va, curso, sigue } = m, f = va?.f ?? sigue?.f;
    if (!f) {
      const firmes = leidas.filter((x) => estados.get(x.id)!.estado === "por afirmar").slice(0, 4);
      return <section className="fin"><h2 className="rotulo">Temario completo{firmes.length > 0 && ". Fichas por consolidar"}</h2>{firmes.length > 0 && <div className="pares">{firmes.map((x) => <a key={x.id} href={`#/ficha/${x.id}`}>{x.titulo}</a>)}</div>}</section>;
    }
    if (!curso && m.vio.length > 2) {
      const g = guardo.map((x) => porId.get(x)!).find((x) => x.escrita), x = g ?? f;
      return <Renglon rotulo={g ? "Guardada para estudiar" : "Primera ficha para estudiar"} boton={<Boton onClick={() => ve(`/ficha/${x.id}`)}>Abrir la ficha</Boton>}><h3>{x.titulo}</h3><p className="menor">Capítulo {x.cap}: {CAPITULOS[x.cap - 1].titulo}</p></Renglon>;
    }
    const lugar = va ? (va.hechos ? `. Problemas respondidos: ${va.hechos} de ${va.total}` : va.paso ? `. Paso ${va.paso.va} de ${va.paso.de}` : "") : curso && !sigue.motivo.startsWith("Sigue en el capítulo") ? `. ${sigue.motivo.replace(/\.$/, "")}` : `: ${CAPITULOS[f.cap - 1].titulo}`;
    const suyas = dudas.filter((e) => e.tipo === "nota" && e.ficha === f.id).length;
    return <div className="sigue"><Lamina n={f.cap} /><div><h2 className="rotulo">{va ? "Estudio en curso" : curso ? "Ficha siguiente" : "Primera ficha"}</h2><h3>{f.titulo}</h3>
      {va && hoy - dia(va.ultimo) > 7 && <Html html={f.respuesta} como="p" />}
      <p className="menor">Capítulo {f.cap}{lugar}{suyas > 0 && `. Dudas anotadas: ${suyas}`}</p>
      <Boton principal={!antes} onClick={() => ve(`/ficha/${f.id}${va?.paso ? "/estudiar" : ""}`)}>{va ? "Continuar" : "Abrir la ficha"}</Boton>
      {m.aparte && <a className="port-aparte" href={`#/ficha/${m.aparte.f.id}`}>{m.aparte.f.titulo}<small className="menor">{m.aparte.dice}</small></a>}</div></div>;
  }
}

const guiaDe = (id: string) => guias.find((x) => DE_GUIA + x.id === id);

function Consulta({ id }: { id: string }) {
  const g = guiaDe(id);
  return g ? <a href={`#/guia/${g.id}`}><span>{g.titulo}<small className="menor">Guía de trabajo</small></span></a> : porId.has(id) ? <a href={`#/ficha/${id}`}>{porId.get(id)!.titulo}</a> : null;
}

const Renglon = ({ rotulo, boton, children }: { rotulo: string; boton?: ReactNode; children: ReactNode }) => <section className="port-renglon"><div><h2 className="rotulo">{rotulo}</h2>{children}</div>{boton}</section>;

/** Una sección de enlaces en columnas. Con `n`, se ven los primeros y un botón muestra el resto. Si sobra una sola fila, se ven todos. */
function Filas({ titulo, l, n = Infinity, todas }: { titulo: string; l: ReactNode[]; n?: number; todas?: string }) {
  const [abierta, pon] = useState(false), hay = l.length > n + 4;
  return l.length ? <div className="banda"><div className="ancho"><h2>{titulo}</h2><div className="guias">{hay && !abierta ? l.slice(0, n) : l}</div>{hay && <div className="fila"><Boton aria-expanded={abierta} onClick={() => pon(!abierta)}>{abierta ? "Ver menos" : `Ver las ${l.length} ${todas}`}</Boton></div>}</div></div> : null;
}

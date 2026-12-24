import { useMemo } from "react";
import { alDia, useAvance } from "../avance/almacen";
import { avanceDe, guardadas } from "../avance/eventos";
import { sesionDe } from "../avance/repaso";
import { CAPITULOS, dinamicas, fichas, guias, lista, PARTES, porId } from "../catalogo";
import { Aviso, Espera } from "../comun/Aviso";
import { Faro } from "../comun/faro";
import { useHoy } from "../comun/ritmo";
import { Boton, Portada as Lamina, ve } from "../comun/piezas";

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

export function Portada({ abreBuscador }: { abreBuscador: () => void }) {
  const { eventos, listo, sinLeer } = useAvance(), fecha = useHoy();
  const hoy = sesionDe(fichas.filter((f) => f.escrita), dinamicas, eventos, fecha);
  const ultima = [...eventos].reverse().find((e) => e.tipo === "abrio" && porId.get(e.ficha)?.escrita), f = porId.get(ultima?.tipo === "abrio" ? ultima.ficha : "poblacion")!;
  const guardo = guardadas(eventos).filter((x) => porId.has(x));
  const encendido = useMemo(() => Object.fromEntries(PARTES.map((p) => { const suyas = fichas.filter((x) => p.caps.includes(x.cap)); return [p.clave, suyas.filter((x) => avanceDe(x.id, eventos).estado === "dominada").length / suyas.length]; })) as Record<"matematica" | "estadistica" | "muestreo" | "impacto", number>, [eventos]);
  return <>
    <div className="port"><div className="txt">
      <div><h1>Alejandría</h1><p className="entrada">Encuestas, evaluación de impacto y la matemática que usan, en veinte capítulos.</p></div>
      <div><span className="etiqueta" id="q-et">Buscar un concepto</span><button type="button" className="campo" aria-labelledby="q-et" onClick={abreBuscador}><span style={{ color: "var(--tinta-2)" }}>varianza, variance o S²</span></button></div>
      {hoy.length > 0 && <div><p className="rotulo">Repaso de hoy: {hoy.length === 1 ? "una pregunta" : `${hoy.length} preguntas`}</p><p className="menor" style={{ margin: "4px 0 12px" }}>{hoy.map((x) => porId.get(x.id)!.titulo).join(", ")}</p><Boton principal onClick={() => ve("/repaso")}>Repasar</Boton></div>}
      {!ultima && (sinLeer || !listo) ? sinLeer ? <Aviso titulo="No se pudo leer el avance" causa="El temario, las guías y el buscador están disponibles."><Boton principal onClick={() => void alDia()}>Reintentar</Boton></Aviso> : <Espera>Leyendo el avance.</Espera>
      : <div className="sigue"><Lamina n={f.cap} /><div><h3>{f.titulo}</h3><p className="menor">{ultima ? "Última ficha abierta" : "Primera ficha"}, capítulo {f.cap}: {CAPITULOS[f.cap - 1].titulo}</p><Boton principal={hoy.length === 0} onClick={() => ve(`/ficha/${f.id}`)}>{ultima ? "Seguir" : "Abrir la ficha"}</Boton></div></div>}
    </div>
      <div className="cartel"><div className="marco"><Faro encendido={encendido} />{([["9.5%", "La luz", "Laboratorio"], ["23.5%", "El cilindro", "Evaluación de impacto"], ["37.5%", "El octágono", "Encuestas"], ["54%", "El cuadrado", "Estadística"], ["75%", "La roca", "Matemática"]] as const).map(([y, a, b]) => <p key={a} className="rot" style={{ top: y }}><b>{a}</b>{b}</p>)}</div></div></div>
    {guias.length > 0 && <div className="banda"><div className="ancho"><h2>Guías de trabajo</h2><p className="leer" style={{ marginTop: 12 }}>Pasos para tareas frecuentes de una encuesta o una evaluación, con enlaces a las fichas que los explican.</p><div className="guias">{guias.map((g) => <a key={g.id} href={`#/guia/${g.id}`}>{g.titulo}</a>)}</div></div></div>}
    {guardo.length > 0 && <div className="banda"><div className="ancho"><h2>Fichas guardadas</h2><div className="fila" style={{ marginTop: 20 }}>{guardo.map((x) => <Boton key={x} onClick={() => ve(`/ficha/${x}`)}>{porId.get(x)!.titulo}</Boton>)}</div></div></div>}
    <div className="banda" id="temario"><div className="ancho"><h2>Temario</h2><p className="leer" style={{ marginTop: 12 }}>Veinte capítulos en cuatro partes. Ninguno necesita contenidos de un capítulo posterior. Los tres últimos son opcionales.</p>
      <div className="partes">{PARTES.map((p) => <article key={p.clave}><Lamina n={p.caps[0]} /><h3 style={{ marginTop: 16 }}>{p.titulo}</h3><Caps ns={p.caps} /></article>)}</div>
    </div></div>
    <div className="banda recorridos"><div className="ancho"><h2>Recorridos por objetivo</h2><p className="leer" style={{ marginTop: 12 }}>Cada recorrido reúne los capítulos de ese objetivo y las fichas de otros capítulos que hacen falta.</p>
      <div className="partes">{RUTAS.map(([t, ns, x]) => <article key={t}><h3>{t}</h3><p className="menor" style={{ marginBottom: 12 }}>{x}</p><Caps ns={ns} /><p className="menor" style={{ marginTop: 16 }}>Fichas de otros capítulos: {deFuera(ns).map((x, k) => <span key={x.id}>{k ? ", " : ""}<a href={`#/ficha/${x.id}`} style={{ color: "inherit", textUnderlineOffset: 3 }}>{x.titulo}</a> ({x.cap})</span>)}.</p></article>)}</div>
    </div></div>
  </>;
}

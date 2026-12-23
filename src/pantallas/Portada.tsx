import { useMemo } from "react";
import { useAvance } from "../avance/almacen";
import { avanceDe, dia, guardadas, paraHoy } from "../avance/eventos";
import { CAPITULOS, fichas, guias, lista, PARTES, porId } from "../catalogo";
import { Faro } from "../comun/faro";
import { Boton, Html, Portada as Lamina, ve } from "../comun/piezas";

const RUTAS: [string, number[], string][] = [
  ["Llegar pronto a la evaluación de impacto", [1, 2, 3, 11, 13, 14], "El 4 entra cuando quieras calcular poder."],
  ["Diseñar y ponderar mejor tus encuestas", [1, 2, 5, 6, 8, 9, 10], "El 7 pide además chi cuadrado y bootstrap, que están en el 4."],
  ["Prepararte para una maestría en estadística", [1, 2, 4, 11, 15, 16], "Más la ficha de buenos estimadores del 20."],
];
const Caps = ({ ns }: { ns: number[] }) => <ol className="caps">{ns.map((n) => { const c = CAPITULOS[n - 1], h = c.fichas.filter((f) => f.escrita && !f.borrador).length; return <li key={n}><a href={`#/capitulo/${n}`}><span className="n">{n}</span>{c.titulo}<span className="et">{lista(c) ? (c.estante ? "Estante" : "") : h ? `${h} de ${c.fichas.length}` : "Por escribir"}</span></a></li>; })}</ol>;

export function Portada({ abreBuscador }: { abreBuscador: () => void }) {
  const { eventos } = useAvance();
  const hoy = paraHoy(fichas.filter((f) => f.escrita), eventos, dia(Date.now()));
  const ultima = [...eventos].reverse().find((e) => e.tipo === "abrio" && porId.get(e.ficha)?.escrita), f = porId.get(ultima?.tipo === "abrio" ? ultima.ficha : "error-estandar")!;
  const guardo = guardadas(eventos).filter((x) => porId.has(x));
  const encendido = useMemo(() => Object.fromEntries(PARTES.map((p) => { const suyas = fichas.filter((x) => p.caps.includes(x.cap)); return [p.clave, suyas.filter((x) => avanceDe(x.id, eventos).estado === "dominada").length / suyas.length]; })) as Record<"matematica" | "estadistica" | "muestreo" | "impacto", number>, [eventos]);
  return <>
    <div className="port"><div className="txt">
      <div><h1>Alejandría</h1><p className="entrada">Encuestas, evaluación de impacto y la matemática que las sostiene. Por capítulos, o buscando lo que necesitas.</p></div>
      <div><span className="etiqueta" id="q-et">Busca un concepto</span><button type="button" className="campo" aria-labelledby="q-et" onClick={abreBuscador}><span style={{ color: "var(--tinta-2)" }}>varianza, variance o S²</span></button></div>
      {hoy.length > 0 && <div><p className="rotulo">Para hoy, {hoy.length === 1 ? "una pregunta" : `${hoy.length} preguntas`}</p><p className="menor" style={{ margin: "4px 0 12px" }}>{hoy.map((x) => porId.get(x.id)!.titulo).join(", ")}</p><Boton principal onClick={() => ve("/repaso")}>Repasar</Boton></div>}
      <div className="sigue"><Lamina n={f.cap} /><div><h3>{f.titulo}</h3><p className="menor">{ultima ? "Lo último que abriste" : "Para empezar"}, capítulo {f.cap}: {CAPITULOS[f.cap - 1].titulo}</p><Boton principal={hoy.length === 0} onClick={() => ve(`/ficha/${f.id}`)}>{ultima ? "Seguir" : "Abrir la ficha"}</Boton></div></div>
    </div>
      <div className="cartel"><div className="marco"><Faro encendido={encendido} />{([["9.5%", "La luz", "El laboratorio"], ["23.5%", "El cilindro", "Evaluación de impacto"], ["37.5%", "El octágono", "Encuestas"], ["54%", "El cuadrado", "Estadística"], ["75%", "La roca", "Matemática"]] as const).map(([y, a, b]) => <p key={a} className="rot" style={{ top: y }}><b>{a}</b>{b}</p>)}</div></div></div>
    {guias.length > 0 && <div className="banda"><div className="ancho"><h2>¿Qué necesitas hacer?</h2><p className="leer" style={{ marginTop: 12 }}>Guías cortas para dudas de trabajo. Cada paso abre la ficha que lo explica.</p><div className="fila" style={{ marginTop: 20 }}>{guias.map((g) => <Boton key={g.id} onClick={() => ve(`/guia/${g.id}`)}>{g.titulo}</Boton>)}</div></div></div>}
    {guardo.length > 0 && <div className="banda"><div className="ancho"><h2>Guardaste para estudiar</h2><div className="fila" style={{ marginTop: 20 }}>{guardo.map((x) => <Boton key={x} onClick={() => ve(`/ficha/${x}`)}>{porId.get(x)!.titulo}</Boton>)}</div></div></div>}
    <div className="banda" id="temario"><div className="ancho"><h2>Temario</h2><p className="leer" style={{ marginTop: 12 }}>Veinte capítulos en cuatro partes. El número es el orden: ninguno pide algo que venga después. Los tres últimos son un estante, para una maestría o por gusto.</p>
      <div className="partes">{PARTES.map((p) => <article key={p.clave}><Lamina n={p.caps[0]} /><h3 style={{ marginTop: 16 }}>{p.titulo}</h3><Caps ns={p.caps} /></article>)}</div>
      <h2 style={{ marginTop: 64 }}>Tres recorridos</h2><p className="leer" style={{ marginTop: 12 }}>Si no quieres ir en fila, cada uno llega antes a lo que buscas.</p>
      <div className="partes" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,300px),1fr))" }}>{RUTAS.map(([t, ns, x]) => <article key={t}><h3>{t}</h3><Html html={x} clase="menor" como="p" /><div style={{ height: 12 }} /><Caps ns={ns} /></article>)}</div>
    </div></div>
  </>;
}

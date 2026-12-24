import { useEffect, useMemo, useState } from "react";
import { avanceActual } from "../avance/almacen";
import { cargas, fichas, porId } from "../catalogo";
import { Atajos } from "../comun/Atajos";
import { azar, sortea } from "../comun/numeros";
import { useFoco } from "../comun/ritmo";
import { Boton, ve } from "../comun/piezas";
import { seMuestra } from "../ejercicios/variantes";
import type { Ficha, Problema } from "../tipos";
import { ConVariantes, UnProblema } from "./Problemas";

type Uno = { ficha: string; p?: Problema; f?: Ficha; k: number; e?: string };

/** Problemas del capítulo y de lo que ese capítulo usa, sin decir de qué tema son. Reconocer el tema es parte del ejercicio. */
export function Mezcla({ cap }: { cap: number }) {
  const [vuelta, pon] = useState(0), [cola, ponCola] = useState<Uno[]>([]), [i, ponI] = useState(0), [hecho, ponHecho] = useState(false), [sinAbrir, ponSinAbrir] = useState(false), [solas, ponSolas] = useState<Record<string, boolean>>({});
  const antes = useMemo(() => [...new Set(fichas.filter((f) => f.cap === cap).flatMap((f) => [...f.necesita, ...f.mejor]))].filter((x) => porId.get(x)!.cap < cap), [cap]);
  useEffect(() => {
    if (!vuelta) return;
    let vale = true;
    // Un error en una ficha sin abrir la pondría en el Repaso sin haberla estudiado. Con menos de tres abiertas se usan todas, y se dice.
    const vistas = new Set(avanceActual().eventos.flatMap((e) => (e.tipo === "abrio" ? [e.ficha] : []))), delCap = fichas.filter((f) => f.cap === cap && f.escrita).map((f) => f.id);
    const alcanza = [...delCap, ...antes].filter((x) => vistas.has(x)).length >= 3, elige = (l: string[]) => (alcanza ? l.filter((x) => vistas.has(x)) : l);
    const r = azar(Date.now() % 1_000_000_007), suyas = elige(delCap), previas = elige(antes), de = sortea(previas, Math.min(Math.max(2, 3 - suyas.length), previas.length), r);
    const van = sortea([...sortea(suyas, Math.min(6 - de.length, suyas.length), r), ...de], Math.min(6, suyas.length + de.length), r);
    void Promise.all(van.map(async (id): Promise<Uno[]> => {
      const f = (await cargas[id]()).default, ps = (f.secciones.find((s) => s.tipo === "problemas")?.problemas ?? []).map((p, k) => ({ ficha: id, p, f, k })).filter((x) => x.p.respuesta || x.p.opciones);
      const todos: Uno[] = [...ps, ...f.ejercicios.filter(seMuestra).map((e, k) => ({ ficha: id, e, k }))];
      return todos.length ? sortea(todos, 1, r) : [];
    })).then((l) => { if (vale) { ponCola(l.flat()); ponSinAbrir(l.flat().some((x) => !vistas.has(x.ficha))); ponI(0); ponHecho(false); ponSolas({}); } });
    return () => { vale = false; };
  }, [vuelta, cap, antes]);
  const foco = useFoco<HTMLParagraphElement>(cola.length ? `${vuelta}-${i}` : "");
  const sigue = () => { ponI(i + 1); ponHecho(false); };
  const x = cola[i], alResponder = (r: { bien: boolean; ayuda: boolean }) => { ponHecho(true); ponSolas((y) => (x.ficha in y ? y : { ...y, [x.ficha]: r.bien && !r.ayuda })); }; // cuenta la primera respuesta
  return <section className="prob" id="mezcla"><div className="banda"><div className="ancho"><h2>Problemas mezclados</h2>
    <p className="leer" style={{ marginTop: 12 }}>Hasta seis problemas del capítulo{antes.length ? " y de capítulos anteriores" : ""}. La ficha de origen aparece al responder, para practicar también cómo reconocer el tema.</p>
    {!cola.length ? <Boton principal style={{ marginTop: 20 }} onClick={() => pon(1)}>Empezar los problemas</Boton>
      : x ? <Atajos sigue={hecho ? sigue : undefined}><p ref={foco} className="menor" style={{ marginTop: 24 }}>Problema {i + 1} de {cola.length}.{sinAbrir ? " Incluye fichas sin abrir." : ""}</p><ol className="pro">{x.e ? <ConVariantes key={`${vuelta}-${i}`} id={x.e} ficha={x.ficha} n={i + 1} semilla={vuelta * 10 + i + 3} alResponder={alResponder} /> : <UnProblema key={`${vuelta}-${i}`} de={x.f} p={x.p!} n={i + 1} ficha={x.ficha} clave={`${x.ficha}-p${x.k + 1}`} alResponder={alResponder} />}</ol>
        {hecho && <div className="fila"><Boton principal onClick={sigue}>{i + 1 < cola.length ? "Siguiente problema" : "Terminar"}</Boton><Boton onClick={() => ve(`/ficha/${x.ficha}`)}>Ficha: {porId.get(x.ficha)!.titulo}</Boton></div>}</Atajos>
        : <div style={{ marginTop: 24 }}><p ref={foco} className="leer">Resueltos sin ayuda: {cola.filter((y) => solas[y.ficha]).length} de {cola.length}.</p>
          {([[false, "Fichas para estudiar con más detalle"], [true, "Fichas resueltas"]] as const).map(([v, t]) => { const l = cola.filter((y) => solas[y.ficha] === v); return l.length > 0 && <div key={t} style={{ marginTop: 20 }}><p className="rotulo">{t}</p><div className="fila" style={{ marginTop: 8 }}>{l.map((y) => <Boton key={y.ficha} principal={!v} onClick={() => ve(`/ficha/${y.ficha}`)}>{porId.get(y.ficha)!.titulo}</Boton>)}</div></div>; })}
          <div className="fila" style={{ marginTop: 24 }}><Boton onClick={() => { ponCola([]); pon(vuelta + 1); }}>Mezclar de nuevo</Boton></div></div>}
  </div></div></section>;
}

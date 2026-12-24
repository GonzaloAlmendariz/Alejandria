import { useEffect, useRef } from "react";
import { anota, avanceActual } from "../avance/almacen";
import { DE_GUIA } from "../avance/inicio";
import { guias } from "../catalogo";
import { NoEncontrada } from "../comun/Aviso";
import { RepasoDeGuia } from "../comun/EnRepaso";
import { Copiable, Html } from "../comun/piezas";
import { llega } from "../comun/salto";
import type { Guia as GuiaT } from "../tipos";
import { MODELOS } from "../guias";
import { CodigoR } from "./CodigoR";
import { Calculadora } from "./Calculadora";
import { PasosConDatos } from "./PanelGuia";

/** La guía abierta queda entre las consultas de la Portada. */
const useConsulta = (id: string) => useEffect(() => { const ficha = DE_GUIA + id, u = avanceActual().eventos.findLast((e) => e.tipo === "abrio"); if (guias.some((x) => x.id === id) && (u?.tipo !== "abrio" || u.ficha !== ficha)) anota({ tipo: "abrio", ficha }); }, [id]);

export function Guia({ id, paso }: { id: string; paso: number }) {
  useConsulta(id);
  // Desde una ficha se llega al paso que la usa. Al volver atrás manda el lugar donde estaba.
  const hoja = useRef<HTMLElement>(null);
  useEffect(() => { const e = paso && !scrollY ? hoja.current?.querySelectorAll<HTMLElement>(".paso")[paso - 1] : undefined; if (e) llega(e); }, [paso]);
  const g = guias.find((x) => x.id === id);
  return g ? <article className="banda" ref={hoja}><div className="ancho"><h1>{g.titulo}</h1><div className="intro" style={{ marginTop: 16 }}><Html html={g.html} /></div>{MODELOS[g.id] ? <PasosConDatos key={g.id} g={g} /> : <Pasos g={g} />}{g.codigo && <details className="codigo-guia"><summary>Código de R</summary><CodigoR s={{ titulo: "Código de R", html: g.codigo }} /></details>}<RepasoDeGuia g={g} /></div></article> : <NoEncontrada titulo="Guía no encontrada" causa="Ninguna guía de trabajo tiene esta dirección." />;
}

const Pasos = ({ g }: { g: GuiaT }) => <div className="pasos-guia">{g.pasos.map((p, i) => <section className="paso" key={i}><div><h2>{i + 1}. {p.titulo}</h2><Html html={p.html} />{p.copia && <><p className="codigo copia">{p.copia}</p><Copiable rotulo="Copiar el texto" texto={p.copia} /></>}</div>{p.calculadora && <div><Calculadora cual={p.calculadora.cual} datos={p.calculadora.datos} /></div>}</section>)}</div>;

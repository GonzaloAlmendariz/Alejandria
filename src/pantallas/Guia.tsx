import { useEffect } from "react";
import { anota, avanceActual } from "../avance/almacen";
import { DE_GUIA } from "../avance/inicio";
import { guias } from "../catalogo";
import { NoEncontrada } from "../comun/Aviso";
import { RepasoDeGuia } from "../comun/EnRepaso";
import { Copiable, Html } from "../comun/piezas";
import type { Guia as GuiaT } from "../tipos";
import { MODELOS } from "../guias";
import { CodigoR } from "./CodigoR";
import { Calculadora } from "./Calculadora";
import { PasosConDatos } from "./PanelGuia";

/** La guía abierta queda entre las consultas de la Portada. */
const useConsulta = (id: string) => useEffect(() => { const ficha = DE_GUIA + id, u = avanceActual().eventos.findLast((e) => e.tipo === "abrio"); if (guias.some((x) => x.id === id) && (u?.tipo !== "abrio" || u.ficha !== ficha)) anota({ tipo: "abrio", ficha }); }, [id]);

export function Guia({ id }: { id: string }) {
  useConsulta(id);
  const g = guias.find((x) => x.id === id);
  return g ? <article className="banda"><div className="ancho"><h1>{g.titulo}</h1><div className="intro" style={{ marginTop: 16 }}><Html html={g.html} /></div>{MODELOS[g.id] ? <PasosConDatos key={g.id} g={g} /> : <Pasos g={g} />}{g.codigo && <details className="codigo-guia"><summary>Código de R</summary><CodigoR s={{ titulo: "Código de R", html: g.codigo }} /></details>}<RepasoDeGuia g={g} /></div></article> : <NoEncontrada titulo="Guía no encontrada" causa="Ninguna guía de trabajo tiene esta dirección." />;
}

const Pasos = ({ g }: { g: GuiaT }) => <div className="pasos-guia">{g.pasos.map((p, i) => <section className="paso" key={i}><div><h2>{i + 1}. {p.titulo}</h2><Html html={p.html} />{p.copia && <><p className="codigo copia">{p.copia}</p><Copiable rotulo="Copiar el texto" texto={p.copia} /></>}</div>{p.calculadora && <div><Calculadora cual={p.calculadora.cual} datos={p.calculadora.datos} /></div>}</section>)}</div>;

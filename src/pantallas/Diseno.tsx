import { useState } from "react";
import { diseno } from "../catalogo";
import { Recuadro } from "../comun/Sugerencia";
import { Boton, Html } from "../comun/piezas";

const COLORES = [
  ["--dato-poblacion", "Blanco", "La población. Siempre con borde negro."], ["--dato-muestra", "Negro", "La muestra, y todo lo impreso."], ["--dato-estimacion", "Azul", "Los resultados calculados con la muestra."],
  ["--dato-real", "Rojo hondo", "El valor real, que casi nunca se conoce. Con borde blanco y su nombre."], ["--escena", "Amarillo", "El fondo de las figuras que se mueven."], ["--marcador", "Marcador", "La parte a la que apunta una flecha."],
] as const;
const LETRAS = [
  ["var(--lectura)", "Newsreader", "Lectura: teoría, títulos y números."], ["var(--interfaz)", "Schibsted Grotesk", "Interfaz: botones, mandos y rótulos."], ["var(--mano)", "Architects Daughter", "Explicación: notas y flechas."],
] as const;

/** Una sugerencia de muestra. No se anota en el avance. */
function Muestra() {
  const [dicho, pon] = useState("");
  return <Recuadro botones={dicho ? <Boton onClick={() => pon("")}>Deshacer</Boton> : <><Boton onClick={() => pon("Proporción cambiada a 50 %.")}>Usar 50 %</Boton><Boton onClick={() => pon("Sugerencia descartada por hoy.")}>Ahora no</Boton></>}>{dicho ? <p>{dicho}</p> : <><p><b>Proporción de 50 %</b></p><p>El campo está en porcentaje, y 0.5 se lee como menos de 1 de cada 100.</p></>}</Recuadro>;
}

/** La guía de diseño vive en contenido/diseno.md. Aquí se le suman las muestras de color, letra y piezas. */
export function Diseno() {
  return <article className="guia"><div className="banda"><div className="ancho"><h1>{diseno.titulo}</h1><p className="entrada" style={{ marginTop: 16 }}>{diseno.entrada}</p></div></div>
    {diseno.partes.map((p) => <section className="banda" key={p.titulo}><div className="ancho"><h2>{p.titulo}</h2><div style={{ marginTop: 16 }}><Html html={p.html} /></div>
      {p.titulo === "Color" && <ul className="muestras">{COLORES.map(([v, n, q]) => <li key={v}><i style={{ background: `var(${v})` }} /><b>{n}</b><p>{q}</p></li>)}</ul>}
      {p.titulo === "Letras" && <ul className="muestras letras">{LETRAS.map(([f, n, q]) => <li key={n}><p style={{ fontFamily: f }}>Promedio de cuatro casas</p><b>{n}</b><p>{q}</p></li>)}</ul>}
      {p.titulo === "Sugerencias" && <Muestra />}
      {p.titulo === "Piezas" && <div className="fila" style={{ marginTop: 24 }}><Boton principal>Acción principal</Boton><Boton>Acción secundaria</Boton><Boton aria-pressed>Opción elegida</Boton></div>}
    </div></section>)}</article>;
}

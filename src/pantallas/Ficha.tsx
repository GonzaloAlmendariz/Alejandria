import { EnRepaso } from "../comun/EnRepaso";
import { useEffect, useRef, useState } from "react";
import { anota, avanceActual, useAvance } from "../avance/almacen";
import { abiertas, capituloDe, dinamicas, fichas, guiasDe, historias, porId, traeFicha } from "../catalogo";
import { pasoGuardado } from "../avance/estudio";
import { guardadas } from "../avance/eventos";
import { Aviso, Espera, NoEncontrada } from "../comun/Aviso";
import { ajustaFormulas } from "../comun/cabe";
import { ContinuacionDeFicha, lugarEnCapitulo } from "../comun/Continuacion";
import { VerCamino } from "../comun/VerCamino";
import { SeccionSiguiente } from "../comun/FichaSiguiente";
import { abreBuscador, Boton, Copiable, Html, ve } from "../comun/piezas";
import { baja } from "../comun/salto";
import { usePorPartes, useRecuerdo } from "../comun/ritmo";
import { Figura } from "../figuras";
import type { Ficha as F, Seccion } from "../tipos";
import { CUENTAS } from "../comun/cuentas";
import { Calculadora } from "./Calculadora";
import { Estudiar, TITULO_DE_PASO } from "./Estudiar";
import { CodigoR } from "./CodigoR";
import { FRASES } from "../comun/frases";
import { FraseViva } from "./FraseViva";
import { Notas } from "./Notas";
import { Parecidos } from "./Parecidos";
import { Partes } from "./Partes";
import { useReparto } from "./reparto";
import { grupoDe, MismoCaso } from "./MismoCaso";
import { nombre, UnaSeccion } from "./Secciones";
import { Camino } from "./Camino";
import { Corregida } from "./Corregida";
import { Cuenta } from "./Cuenta";
import { Significado } from "./Significado";

/** El texto para el informe, sin las notas a mano. */
const sinNotas = (html: string) => { const b = new DOMParser().parseFromString(html, "text/html").body; b.querySelectorAll(".anota-notas,.anota-lee").forEach((x) => x.remove()); return b.textContent!.trim(); };

const Bloque = ({ s }: { s: Seccion }) => <section id={`s-${s.tipo}`}><h2>{s.titulo}</h2><Html html={s.html} />{s.tipo === "informe" && <Copiable rotulo="Copiar el texto" texto={sinNotas(s.html)} />}</section>;

/** Un símbolo de la cabecera, con sus subíndices: "x_g" se ve como x con una g abajo. */
const Signo = ({ texto }: { texto: string }) => <>{texto.split(/_(\(\w+\)|[\p{L}\d]+)/u).map((t, i) => (i % 2 ? <sub key={i}>{t}</sub> : t))}</>;

const TEORIA = ["idea", "notacion", "figura", "supuestos", "teorema", "demostracion", "amano", "ejemplo"];

export function Ficha({ id }: { id: string }) {
  const base = porId.get(id), [f, pon] = useState<F | null>(() => abiertas.get(id) ?? null), [modo, ponModo] = useRecuerdo<"consultar" | "estudiar">("modo", /\/estudiar$/.test(location.hash) ? "estudiar" : "consultar"), hoja = useRef<HTMLElement>(null), [llegada] = useState(() => Date.now()), [falla, ponFalla] = useState(false), [vez, ponVez] = useState(0);
  const { eventos } = useAvance();
  useEffect(() => {
    let vale = true;
    void traeFicha(id).then((m) => { if (!vale || !m) return; pon(m); const u = avanceActual().eventos.findLast((e) => e.tipo === "abrio"); if (u?.tipo !== "abrio" || u.ficha !== id) anota({ tipo: "abrio", ficha: id }); }, () => { if (vale) ponFalla(true); });
    return () => { vale = false; };
  }, [id, vez]);
  usePorPartes(hoja, modo + Boolean(f));
  useEffect(() => (hoja.current ? ajustaFormulas(hoja.current) : undefined), [modo, f]);
  if (!base) return <NoEncontrada titulo="Ficha no encontrada" causa="Ninguna ficha tiene esta dirección. Es posible que haya cambiado de nombre." />;
  const cap = capituloDe(base.cap), despues = fichas.filter((x) => x.necesita.includes(id)), lugar = lugarEnCapitulo(base);
  const migas = <nav className="migas" aria-label="Ubicación"><a href={`#/capitulo/${cap.n}`}>Capítulo {cap.n}: {cap.titulo}</a><span>Ficha {lugar.va} de {lugar.de}</span></nav>;
  if (!base.escrita) return <div className="banda"><div className="ancho">{migas}<h1>{base.titulo}</h1><div className="borrador" style={{ marginTop: 24, maxWidth: 592 }}><b>Ficha sin escribir</b><p className="aviso">Está en el temario y todavía no tiene contenido.</p></div>{base.necesita.length > 0 && <><p className="rotulo" style={{ marginBottom: 8 }}>Fichas previas</p><div className="fila">{base.necesita.map((x) => <Boton key={x} onClick={() => ve(`/ficha/${x}`)}>{nombre(x)}</Boton>)}</div></>}</div></div>;
  if (!f && falla) return <Aviso pagina titulo={base.titulo} causa="No se pudo abrir la ficha."><Boton principal onClick={() => { ponFalla(false); ponVez(vez + 1); }}>Reintentar</Boton><Boton onClick={abreBuscador}>Buscar</Boton></Aviso>;
  if (!f) return <div className="banda"><div className="ancho">{migas}<h1>{base.titulo}</h1><Espera>Abriendo la ficha.</Espera></div></div>;
  const s = (t: string) => f.secciones.find((x) => x.tipo === t), teoria = f.secciones.filter((x) => TEORIA.includes(x.tipo)), veces = eventos.filter((e) => e.tipo === "respuesta" && e.ficha === id).length;
  const seguir = modo === "consultar" && TITULO_DE_PASO[pasoGuardado(id, eventos)?.nombre ?? ""];
  const modos = <div className="fila modo" role="group" aria-label="Modo"><Boton aria-pressed={modo === "consultar"} onClick={() => ponModo("consultar")}>Consultar</Boton><Boton aria-pressed={modo === "estudiar"} onClick={() => ponModo("estudiar")}>{seguir ? `Seguir en ${seguir}` : "Estudiar"}</Boton></div>;
  const grupo = grupoDe(id), aviso = <Corregida id={id} desde={llegada} />;
  if (modo === "estudiar") return <><Camino id={id} /><Estudiar f={f} modos={modos} migas={<>{migas}{aviso}</>} /><Significado f={f} modo={modo} /></>;
  return <><Camino id={id} /><article data-ficha={id} data-por-partes="" ref={hoja}>
    <Entrada f={f}>
      {f.figura && <div className="escena"><Figura nombre={f.figura} cap={f.cap} /></div>}
      <div className="txt">{migas}
        {f.borrador && <div className="borrador"><b>Borrador</b><p className="aviso">{f.falta || "Falta terminarla y comprobarla."}</p></div>}
        {aviso}
        {modos}<h1>{f.titulo}</h1><p className="nombres"><span lang="en">{f.en}</span>{f.simbolos.length > 0 && <>, se escribe {f.simbolos.slice(0, 3).map((x, i) => <span key={x}>{i > 0 && ", "}<Signo texto={x} /></span>)}</>}</p>
        <Html html={f.respuesta} como="p" clase="entrada" />
        {f.formula && <Html html={f.formula} clase="ec formula" />}{f.formula && f.figura && <Cuenta />}
        <div className="fila acciones">{teoria.length > 0 && <Boton principal onClick={() => baja(`s-${teoria[0].tipo}`)}>Ver la teoría</Boton>}{s("problemas") && <Boton onClick={() => baja("s-problemas")}>Ir a los problemas</Boton>}<Boton aria-pressed={guardadas(eventos).includes(id)} onClick={() => anota({ tipo: "ajuste", clave: `guardada:${id}`, valor: guardadas(eventos).includes(id) ? "" : "si" })}>{guardadas(eventos).includes(id) ? "Guardada para estudiar" : "Guardar para estudiar"}</Boton><Boton onClick={() => print()}>Imprimir</Boton></div>
        {(f.necesita.length > 0 || despues.length > 0) && <nav className="vecinas" aria-label="Fichas relacionadas"><Vecinas rotulo="Fichas previas" ids={f.necesita}><VerCamino id={id} rotulo="Camino hasta esta ficha" /></Vecinas><Vecinas rotulo="Fichas que la usan" ids={despues.map((x) => x.id)} /></nav>}
        {f.calculadora && CUENTAS[f.calculadora] && <Calculadora key={f.calculadora} cual={f.calculadora} />}
      </div>
    </Entrada>
    <Partes key={id} f={f} />
    {teoria.map((x, i) => <UnaSeccion key={i} s={x} f={f} />)}
    {f.calculadora && FRASES[f.calculadora] && <FraseViva key={id} cual={f.calculadora} />}
    {s("problemas") && <UnaSeccion s={s("problemas")!} f={f} />}
    {s("problemas") && <EnRepaso key={`repaso-${id}`} id={id} />}
    {grupo && <MismoCaso key={grupo.id} g={grupo} id={id} />}
    <div className="banda" id="s-uso"><div className="ancho cuatro">
      {s("novale") && <Bloque s={s("novale")!} />}
      <Parecidos key={id} f={f} />
      {s("r") && <CodigoR key={id} s={s("r")!} cual={f.calculadora} />}
      {s("informe") && <Bloque s={s("informe")!} />}
      <section><h2>Fichas relacionadas</h2>{f.necesita.length > 0 && <><p className="rotulo">Fichas previas</p><div className="fila" style={{ margin: "8px 0 16px" }}>{f.necesita.map((x) => <Boton key={x} onClick={() => ve(`/ficha/${x}`)}>{nombre(x)}</Boton>)}</div><p style={{ marginBottom: 16 }}><VerCamino id={id} rotulo="Camino hasta esta ficha" /></p></>}{despues.length > 0 && <><p className="rotulo">Fichas que la usan</p><div className="fila" style={{ marginTop: 8 }}>{despues.map((x) => <Boton key={x.id} onClick={() => ve(`/ficha/${x.id}`)}>{x.titulo}</Boton>)}</div></>}{guiasDe(id).length > 0 && <><p className="rotulo" style={{ marginTop: 16 }}>Guías de trabajo</p><div className="fila" style={{ marginTop: 8 }}>{guiasDe(id).map((g) => <Boton key={g.id} onClick={() => ve(`/guia/${g.id}${g.paso ? `/${g.paso}` : ""}`)}>{g.titulo}{g.paso ? `, paso ${g.paso}` : ""}</Boton>)}</div></>}</section>
      {s("lecturas") && <Bloque s={s("lecturas")!} />}
      {historias.filter((h) => h.fichas.includes(id)).map((h) => <section key={h.id}><h2>Historia, {h.cuando}</h2><p className="aviso">{h.linea}</p><Boton style={{ marginTop: 12 }} onClick={() => ve(`/historia/${h.id}`)}>{h.titulo}</Boton></section>)}
      {dinamicas.filter((d) => d.fichas.includes(id)).map((d) => <section key={d.id}><h2>Laboratorio</h2><p className="aviso">{d.linea}</p><Boton style={{ marginTop: 12 }} onClick={() => ve(`/laboratorio/${d.id}`)}>{d.titulo}</Boton></section>)}
      {s("explica") && <Bloque s={s("explica")!} />}
      <section><h2>Notas</h2>{veces > 0 && <p className="menor" style={{ marginBottom: 12 }}>Has respondido {veces} {veces === 1 ? "problema" : "problemas"} de esta ficha.</p>}<Notas ficha={id} /></section>
    </div></div>
    <ContinuacionDeFicha f={f} />
    {veces > 0 && <SeccionSiguiente key={id} id={id} />}
  </article><Significado f={f} modo={modo} /></>;
}

const Vecinas = ({ rotulo, ids, children }: { rotulo: string; ids: string[]; children?: React.ReactNode }) => (ids.length ? <div><p className="rotulo" style={{ marginBottom: 8 }}>{rotulo}</p>{ids.slice(0, 3).map((x) => <a key={x} href={`#/ficha/${x}`}>{nombre(x)}</a>)}{children}</div> : null);

/** La figura y la idea lado a lado. */
function Entrada({ f, children }: { f: F; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useReparto(ref, f.id);
  return <div className={`fic ${f.figura ? "" : "sola"}`} ref={ref}>{children}</div>;
}

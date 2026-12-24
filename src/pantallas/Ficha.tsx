import { useEffect, useMemo, useRef, useState } from "react";
import { anota, avanceActual, useAvance } from "../avance/almacen";
import { abiertas, CAPITULOS, dinamicas, fichas, historias, parteDe, porId, traeFicha } from "../catalogo";
import { guardadas } from "../avance/eventos";
import { Aviso, Espera, NoEncontrada } from "../comun/Aviso";
import { FichaSiguiente } from "../comun/FichaSiguiente";
import { abreBuscador, baja, Boton, Copiable, Html, ve } from "../comun/piezas";
import { useBorrador, usePorPartes, useRecuerdo } from "../comun/ritmo";
import { esRecorrido, Figura } from "../figuras";
import type { Ficha as F, Lado, Parte, Seccion } from "../tipos";
import { Calculadora, CUENTAS } from "./Calculadora";
import { seMuestra } from "../ejercicios/variantes";
import { ConVariantes, UnProblema } from "./Problemas";
import { useReparto } from "./reparto";

/** El texto para el informe, sin las notas a mano. */
const sinNotas = (html: string) => { const b = new DOMParser().parseFromString(html, "text/html").body; b.querySelectorAll(".anota-notas,.anota-lee").forEach((x) => x.remove()); return b.textContent!.trim(); };
const nombre = (id: string) => porId.get(id)?.titulo ?? id;

const Lados = ({ l }: { l: Lado[] }) => <aside>{l.map((x, i) => <div key={i} className={`lado l-${x.tipo}`}><Html html={x.titulo} como="h4" clase="" /><Html html={x.html} clase="" />{x.ficha && <Boton onClick={() => ve(`/ficha/${x.ficha}`)}>{nombre(x.ficha)}</Boton>}</div>)}</aside>;
const Paso = ({ p }: { p: Parte }) => <section className="paso"><div><Html html={p.titulo} como="h3" clase="" /><Html html={p.html} /></div><Lados l={p.lados} /></section>;
const Libre = ({ s }: { s: Seccion }) => (s.html || s.lados?.length ? <div className="paso libre"><Html html={s.html} /><Lados l={s.lados ?? []} /></div> : null);

/** Las partes de un teorema, en columnas. La que lleva una fórmula larga se ensancha y las demás ceden sitio. Si aun así no caben, hay menos columnas. */
function Tres({ partes }: { partes: Parte[] }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const t = ref.current!;
    let ancho = 0;
    const reparte = () => {
      t.style.gridTemplateColumns = "";
      const n = getComputedStyle(t).gridTemplateColumns.split(" ").length, cols = [...t.children] as HTMLElement[];
      for (let k = Math.min(n, cols.length); k > 0; k--) {
        if (k < n) t.style.gridTemplateColumns = `repeat(${k},minmax(0,1fr))`;
        // Lo que mide la fórmula más ancha de cada columna.
        const mide = Array<number>(k).fill(0);
        cols.forEach((c, i) => c.querySelectorAll(".katex-display .katex-html").forEach((e) => { const b = [...e.children].map((x) => x.getBoundingClientRect()); mide[i % k] = Math.max(mide[i % k], Math.ceil(Math.max(...b.map((x) => x.right)) - Math.min(...b.map((x) => x.left))) + 6); }));
        const sitio = t.clientWidth - parseFloat(getComputedStyle(t).columnGap) * (k - 1), fijas = new Set<number>();
        const resto = () => (sitio - [...fijas].reduce((a, i) => a + mide[i], 0)) / (k - fijas.size);
        // Al ensanchar una, las demás se angostan y otra puede dejar de caber: se repasa hasta que no cambie.
        for (let i = 0; i < k; i++) if (!fijas.has(i) && mide[i] > resto()) { fijas.add(i); i = -1; }
        if (!fijas.size) return;
        // Ninguna columna queda más angosta que 220 px, para que su texto se pueda leer.
        if (fijas.size < k && resto() >= 220) { t.style.gridTemplateColumns = mide.map((x, i) => (fijas.has(i) ? `${x}px` : "minmax(0,1fr)")).join(" "); return; }
      }
    };
    const mira = new ResizeObserver(() => { if (Math.abs(t.clientWidth - ancho) > 1) { ancho = t.clientWidth; reparte(); } });
    mira.observe(t);
    document.fonts.addEventListener("loadingdone", reparte);
    return () => { mira.disconnect(); document.fonts.removeEventListener("loadingdone", reparte); };
  }, [partes]);
  return <div ref={ref} className="tres">{partes.map((p, i) => <div key={i}><Html html={p.titulo} como="h3" clase="" /><Html html={p.html} /></div>)}</div>;
}

function UnaSeccion({ s, f }: { s: Seccion; f: F }) {
  const id = `s-${s.tipo}`;
  if (s.tipo === "figura" && esRecorrido(s.figura!)) return <section className="recorrido"><div className="banda"><div className="ancho"><h2>{s.titulo}</h2><Html html={s.html} /></div></div><Figura nombre={s.figura!} cap={f.cap} /></section>;
  if (s.tipo === "figura") return <section className="escena"><div className="banda"><div className="ancho"><h2>{s.titulo}</h2><Html html={s.html} /><Figura nombre={s.figura!} cap={f.cap} /></div></div></section>;
  if (s.tipo === "teorema") {
    const letra = /^[a-e]\. /, dentro = (s.partes ?? []).filter((p) => letra.test(p.titulo)), fuera = (s.partes ?? []).filter((p) => !letra.test(p.titulo));
    return <section id={id}><div className={`teorema ${parteDe(f.cap).clave}`}><div className="banda"><div className="ancho"><h2>Teorema</h2><Html html={s.html} />{dentro.length > 0 && <Tres partes={dentro} />}</div></div></div>
      {(fuera.length > 0 || (s.lados?.length ?? 0) > 0) && <div className="banda"><div className="ancho">{(s.lados?.length ?? 0) > 0 && <Lados l={s.lados!} />}{fuera.map((p, i) => <Paso key={i} p={p} />)}</div></div>}</section>;
  }
  if (s.tipo === "problemas") {
    const varia = f.ejercicios.filter(seMuestra), base = s.problemas!.length;
    return <section id={id} className="prob"><div className="banda"><div className="ancho"><h2>Problemas</h2><Html html={s.html} /><ol className="pro">{s.problemas!.map((p, i) => <UnProblema key={i} p={p} n={i + 1} ficha={f.id} clave={`${f.id}-p${i + 1}`} />)}{varia.map((e, i) => <ConVariantes key={e} id={e} ficha={f.id} n={base + i + 1} />)}</ol></div></div></section>;
  }
  return <section id={id} className="banda"><div className="ancho"><h2>{s.titulo}</h2>
    {s.tipo === "notacion" ? <><div style={{ marginTop: 16 }}><Html html={s.html} /></div><dl className="nota">{s.filas!.map((x, i) => <div key={i}><Html html={x[0]} como="dt" clase="" /><Html html={x[1]} como="dd" clase="" /><Html html={x[2]} como="dd" clase="" /></div>)}</dl></>
      : s.lados?.length ? <Libre s={s} /> : <div style={{ marginTop: 16 }}><Html html={s.html} /></div>}
    {s.partes?.map((p, i) => <Paso key={i} p={p} />)}</div></section>;
}

const Bloque = ({ s, codigo }: { s: Seccion; codigo?: boolean }) => <section id={`s-${s.tipo}`}><h2>{s.titulo}</h2><Html html={s.html} />{codigo && <Copiable rotulo="Copiar el código" texto={[...new DOMParser().parseFromString(s.html, "text/html").querySelectorAll("pre")].map((p) => p.textContent).join("\n\n")} />}{s.tipo === "informe" && <Copiable rotulo="Copiar el texto" texto={sinNotas(s.html)} />}</section>;

const CLASES = { duda: "Duda", ejemplo: "Ejemplo propio", correccion: "Corrección", explicacion: "Explicación propia" } as const;
export function Notas({ ficha, clase }: { ficha: string; clase?: keyof typeof CLASES }) {
  const { eventos } = useAvance(), [texto, pon] = useBorrador(`${ficha}:${clase ?? "nota"}`), [k, ponK] = useState<keyof typeof CLASES>(clase ?? "duda");
  const [quitada, ponQuitada] = useState<{ clase: keyof typeof CLASES; texto: string } | null>(null);
  const suyas = eventos.filter((e) => e.tipo === "nota" && e.ficha === ficha && (!clase || e.clase === clase));
  return <div className="notas">
    {!clase && <div className="fila" role="group" aria-label="Clase de nota">{(Object.keys(CLASES) as (keyof typeof CLASES)[]).map((c) => <Boton key={c} aria-pressed={k === c} onClick={() => ponK(c)}>{CLASES[c]}</Boton>)}</div>}
    <textarea style={{ marginTop: 12 }} aria-label="Texto de la nota" value={texto} onChange={(e) => pon(e.target.value)} />
    <Boton principal style={{ marginTop: 8 }} onClick={() => { if (texto.trim()) { anota({ tipo: "nota", ficha, clase: k, texto: texto.trim() }); pon(""); } }}>Guardar la nota</Boton>
    <ul style={{ marginTop: 16 }}>{suyas.map((e) => e.tipo === "nota" && <li key={e.id}><span className="menor">{CLASES[e.clase]}<br />{new Date(e.t).toLocaleDateString("es-PE", { timeZone: "America/Lima" })}</span><p>{e.texto}</p><Boton onClick={() => { anota({ tipo: "anula", de: e.id }); ponQuitada({ clase: e.clase, texto: e.texto }); }}>Quitar</Boton></li>)}</ul>
    <div aria-live="polite">{quitada && <div className="fila" style={{ marginTop: 16, alignItems: "center" }}><p className="menor">Nota quitada.</p><Boton onClick={() => { anota({ tipo: "nota", ficha, ...quitada }); ponQuitada(null); }}>Deshacer</Boton></div>}</div>
  </div>;
}

const TEORIA = ["idea", "notacion", "figura", "supuestos", "teorema", "demostracion", "amano", "ejemplo"];
const ATAJOS: Record<string, string> = { notacion: "Notación", supuestos: "Definición", teorema: "Teorema", demostracion: "Demostración", amano: "A mano", ejemplo: "Ejemplo", problemas: "Problemas", idea: "La idea" };

export function Ficha({ id }: { id: string }) {
  const base = porId.get(id), [f, pon] = useState<F | null>(() => abiertas.get(id) ?? null), [modo, ponModo] = useRecuerdo<"consultar" | "estudiar">("modo", "consultar"), hoja = useRef<HTMLElement>(null), [falla, ponFalla] = useState(false), [vez, ponVez] = useState(0);
  const { eventos } = useAvance();
  useEffect(() => {
    let vale = true;
    void traeFicha(id).then((m) => { if (!vale || !m) return; pon(m); const u = avanceActual().eventos.findLast((e) => e.tipo === "abrio"); if (u?.tipo !== "abrio" || u.ficha !== id) anota({ tipo: "abrio", ficha: id }); }, () => { if (vale) ponFalla(true); });
    return () => { vale = false; };
  }, [id, vez]);
  usePorPartes(hoja, modo + Boolean(f));
  if (!base) return <NoEncontrada titulo="Ficha no encontrada" causa="Ninguna ficha tiene esta dirección. Es posible que haya cambiado de nombre." />;
  const cap = CAPITULOS[base.cap - 1], despues = fichas.filter((x) => x.necesita.includes(id));
  const migas = <nav className="migas" aria-label="Ubicación"><a href={`#/capitulo/${cap.n}`}>Capítulo {cap.n}: {cap.titulo}</a></nav>;
  if (!base.escrita) return <div className="banda"><div className="ancho">{migas}<h1>{base.titulo}</h1><div className="borrador" style={{ marginTop: 24, maxWidth: 592 }}><b>Ficha sin escribir</b><p className="aviso">Está en el temario y todavía no tiene contenido.</p></div>{base.necesita.length > 0 && <><p className="rotulo" style={{ marginBottom: 8 }}>Fichas previas</p><div className="fila">{base.necesita.map((x) => <Boton key={x} onClick={() => ve(`/ficha/${x}`)}>{nombre(x)}</Boton>)}</div></>}</div></div>;
  if (!f && falla) return <Aviso pagina titulo={base.titulo} causa="No se pudo abrir la ficha."><Boton principal onClick={() => { ponFalla(false); ponVez(vez + 1); }}>Reintentar</Boton><Boton onClick={abreBuscador}>Buscar</Boton></Aviso>;
  if (!f) return <div className="banda"><div className="ancho">{migas}<h1>{base.titulo}</h1><Espera>Abriendo la ficha.</Espera></div></div>;
  const s = (t: string) => f.secciones.find((x) => x.tipo === t), teoria = f.secciones.filter((x) => TEORIA.includes(x.tipo)), veces = eventos.filter((e) => e.tipo === "respuesta" && e.ficha === id).length;
  const modos = <div className="fila modo" role="group" aria-label="Modo"><Boton aria-pressed={modo === "consultar"} onClick={() => ponModo("consultar")}>Consultar</Boton><Boton aria-pressed={modo === "estudiar"} onClick={() => ponModo("estudiar")}>Estudiar</Boton></div>;
  if (modo === "estudiar") return <Estudiar f={f} modos={modos} migas={migas} />;
  return <article data-ficha={id} data-por-partes="" ref={hoja}>
    <Entrada f={f}>
      {f.figura && <div className="escena"><Figura nombre={f.figura} cap={f.cap} /></div>}
      <div className="txt">{migas}
        {f.borrador && <div className="borrador"><b>Borrador</b><p className="aviso">{f.falta || "Falta terminarla y comprobarla."}</p></div>}
        {modos}<h1>{f.titulo}</h1><p className="nombres"><span lang="en">{f.en}</span>{f.simbolos.length > 0 && `, se escribe ${f.simbolos.slice(0, 3).join(", ")}`}</p>
        <Html html={f.respuesta} como="p" clase="entrada" />
        {f.formula && <Html html={f.formula} clase="ec formula" />}
        <div className="fila acciones">{teoria.length > 0 && <Boton principal onClick={() => baja(`s-${teoria[0].tipo}`)}>Ver la teoría</Boton>}{s("problemas") && <Boton onClick={() => baja("s-problemas")}>Ir a los problemas</Boton>}<Boton aria-pressed={guardadas(eventos).includes(id)} onClick={() => anota({ tipo: "ajuste", clave: `guardada:${id}`, valor: guardadas(eventos).includes(id) ? "" : "si" })}>{guardadas(eventos).includes(id) ? "Guardada para estudiar" : "Guardar para estudiar"}</Boton><Boton onClick={() => print()}>Imprimir</Boton></div>
        {(f.necesita.length > 0 || despues.length > 0) && <nav className="vecinas" aria-label="Fichas relacionadas"><Vecinas rotulo="Fichas previas" ids={f.necesita} /><Vecinas rotulo="Fichas siguientes" ids={despues.map((x) => x.id)} /></nav>}
        {f.calculadora && CUENTAS[f.calculadora] && <Calculadora key={f.calculadora} cual={f.calculadora} />}
      </div>
    </Entrada>
    <nav className="salta" aria-label="Partes de la ficha"><div className="fila">{f.secciones.filter((x) => ATAJOS[x.tipo]).map((x) => <Boton key={x.tipo} className="chico" onClick={() => baja(`s-${x.tipo}`)}>{ATAJOS[x.tipo]}</Boton>)}<Boton className="chico" onClick={() => baja("s-uso")}>Uso</Boton></div></nav>
    {teoria.map((x, i) => <UnaSeccion key={i} s={x} f={f} />)}
    {s("problemas") && <UnaSeccion s={s("problemas")!} f={f} />}
    {veces > 0 && <Siguiente key={id} id={id} />}
    <div className="banda" id="s-uso"><div className="ancho cuatro">
      {s("novale") && <Bloque s={s("novale")!} />}
      {f.confunde.length > 0 && <section><h2>Conceptos parecidos</h2><div className="liga">{f.confunde.map((x) => <div key={x.con}><Html html={x.dice} /><Boton style={{ marginTop: 8 }} onClick={() => ve(`/ficha/${x.con}`)}>{nombre(x.con)}</Boton></div>)}</div></section>}
      {s("r") && <Bloque s={s("r")!} codigo />}
      {s("informe") && <Bloque s={s("informe")!} />}
      <section><h2>Fichas relacionadas</h2>{f.necesita.length > 0 && <><p className="rotulo">Fichas previas</p><div className="fila" style={{ margin: "8px 0 16px" }}>{f.necesita.map((x) => <Boton key={x} onClick={() => ve(`/ficha/${x}`)}>{nombre(x)}</Boton>)}</div></>}{despues.length > 0 && <><p className="rotulo">Fichas siguientes</p><div className="fila" style={{ marginTop: 8 }}>{despues.map((x) => <Boton key={x.id} onClick={() => ve(`/ficha/${x.id}`)}>{x.titulo}</Boton>)}</div></>}</section>
      {s("lecturas") && <Bloque s={s("lecturas")!} />}
      {historias.filter((h) => h.fichas.includes(id)).map((h) => <section key={h.id}><h2>Historia, {h.cuando}</h2><p className="aviso">{h.linea}</p><Boton style={{ marginTop: 12 }} onClick={() => ve(`/historia/${h.id}`)}>{h.titulo}</Boton></section>)}
      {dinamicas.filter((d) => d.fichas.includes(id)).map((d) => <section key={d.id}><h2>Laboratorio</h2><p className="aviso">{d.linea}</p><Boton style={{ marginTop: 12 }} onClick={() => ve(`/laboratorio/${d.id}`)}>{d.titulo}</Boton></section>)}
      {s("explica") && <Bloque s={s("explica")!} />}
      <section><h2>Notas</h2>{veces > 0 && <p className="menor" style={{ marginBottom: 12 }}>Has respondido {veces} {veces === 1 ? "problema" : "problemas"} de esta ficha.</p>}<Notas ficha={id} /></section>
    </div></div>
  </article>;
}

/** Al terminar los problemas, qué ficha conviene después. No aparece al consultar una ficha sin respuestas. */
const Siguiente = ({ id }: { id: string }) => <FichaSiguiente desde={id} envuelve={(x) => <section className="banda" id="s-siguiente"><div className="ancho"><h2>Ficha siguiente</h2>{x}</div></section>} />;

const Vecinas = ({ rotulo, ids }: { rotulo: string; ids: string[] }) => (ids.length ? <div><p className="rotulo" style={{ marginBottom: 8 }}>{rotulo}</p>{ids.slice(0, 3).map((x) => <a key={x} href={`#/ficha/${x}`}>{nombre(x)}</a>)}</div> : null);

/** La figura y la idea lado a lado. */
function Entrada({ f, children }: { f: F; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useReparto(ref, f.id);
  return <div className={`fic ${f.figura ? "" : "sola"}`} ref={ref}>{children}</div>;
}

/** El mismo contenido, de a un paso: apuesta, figura, teoría, problemas y contarlo con tus palabras. */
function Estudiar({ f, modos, migas }: { f: F; modos: React.ReactNode; migas: React.ReactNode }) {
  const [i, pon] = useRecuerdo("paso", 0), [voto, ponVoto] = useRecuerdo("voto", -1);
  const pasos = useMemo(() => {
    const S = (...t: string[]) => f.secciones.filter((x) => t.includes(x.tipo));
    return [f.apuesta && { t: "Apuesta", s: [] as Seccion[] }, f.figura && { t: "Figura", s: [] }, { t: "Idea y notación", s: S("idea", "notacion", "figura") }, { t: "Supuestos y teorema", s: S("supuestos", "teorema") }, { t: "Demostración", s: S("demostracion", "amano") }, { t: "Ejemplo", s: S("ejemplo") }, { t: "Problemas", s: S("problemas") }, { t: "Explicación propia", s: S("explica") }]
      .filter((x): x is { t: string; s: Seccion[] } => Boolean(x) && (["Apuesta", "Figura", "Explicación propia"].includes((x as { t: string }).t) || (x as { s: Seccion[] }).s.length > 0));
  }, [f]);
  const p = pasos[i], pasa = (n: number) => { pon(n); window.scrollTo({ top: 0 }); };
  const orden = useMemo(() => (f.apuesta?.o ?? []).map((_, k) => k).sort((a, b) => ((a + f.id.length) % 3) - ((b + f.id.length) % 3)), [f]);
  return <article data-ficha={f.id} data-modo="estudiar">
    <div className="banda" style={{ paddingBottom: 24 }}><div className="ancho">{migas}{modos}<h1>{f.titulo}</h1><p className="menor" style={{ margin: "16px 0 8px" }}>Paso {i + 1} de {pasos.length}: {p.t}</p><div className="pasos-estudio" aria-hidden="true">{pasos.map((_, k) => <i key={k} className={k <= i ? "hecho" : ""} />)}</div>
      {p.t === "Apuesta" && <><Html html={f.apuesta!.p} clase="entrada" /><div className="opciones">{orden.map((k) => <button key={k} type="button" className="b dos" disabled={voto >= 0} aria-pressed={voto === k} onClick={() => ponVoto(k)} dangerouslySetInnerHTML={{ __html: f.apuesta!.o[k] }} />)}</div><div aria-live="polite">{voto >= 0 && <div className="dicho" style={{ maxWidth: 592 }}><b>{voto === 0 ? "Bien" : "No es esa"}</b><Html html={`${voto === 0 ? "" : `La respuesta: ${f.apuesta!.o[0]}. `}${f.apuesta!.x}`} clase="aviso" /></div>}</div></>}
      {p.t === "Explicación propia" && <><p className="leer" style={{ marginBottom: 16 }}>Escribe la explicación sin mirar la ficha, como para alguien del trabajo que no conoce el tema.</p><Notas ficha={f.id} clase="explicacion" /></>}
    </div></div>
    {p.t === "Figura" && <div className="escena"><div className="banda"><div className="ancho"><Figura nombre={f.figura!} cap={f.cap} /></div></div></div>}
    {p.s.map((s, k) => <UnaSeccion key={k} s={s} f={f} />)}
    {i === pasos.length - 1 && <Siguiente id={f.id} />}
    <div className="banda" style={{ paddingTop: 16 }}><div className="ancho fila">{i > 0 && <Boton onClick={() => pasa(i - 1)}>Paso anterior</Boton>}{i < pasos.length - 1 && <Boton principal disabled={p.t === "Apuesta" && voto < 0} onClick={() => pasa(i + 1)}>{p.t === "Apuesta" && voto < 0 ? "Elige una respuesta para seguir" : `Seguir: ${pasos[i + 1].t}`}</Boton>}</div></div>
  </article>;
}

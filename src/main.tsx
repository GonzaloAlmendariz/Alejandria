import "@fontsource-variable/newsreader/opsz.css";
import "@fontsource-variable/newsreader/opsz-italic.css";
import "@fontsource-variable/schibsted-grotesk/index.css";
import "katex/dist/katex.min.css";
import "@fontsource/architects-daughter/index.css";
import "./estilos/mano.css";
import "./estilos/variables.css";
import "./estilos/app.css";
import "./estilos/maqueta.css";
import "./estilos/ficha.css";
import "./estilos/significado.css";
import "./estilos/problemas.css";
import "./estilos/nota-paso.css";
import "./estilos/repite.css";
import "./estilos/parecidos.css";
import "./estilos/guias.css";
import "./estilos/portada.css";
import "./estilos/indice.css";
import "./estilos/capitulo.css";
import "./estilos/historias.css";
import "./estilos/repaso.css";
import "./estilos/laboratorio.css";
import "./estilos/ajustes.css";
import "./estilos/diseno.css";
import "./estilos/figuras.css";
import "./estilos/anotada.css";
import "./estilos/buscador.css";
import "./estilos/formulario.css";
import "./estilos/impresion.css";
import "./estilos/recorrido.css";
import "./estilos/fluidez.css";
import "./estilos/consulta.css";
import "./estilos/baja.css";
import "./estilos/letra.css";
import "./estilos/atajos.css";
import { Component, StrictMode, useEffect, useLayoutEffect, useState, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import "./comun/anotada";
import { inicia } from "./avance/almacen";
import { preparaSinInternet } from "./avance/sinInternet";
import { Buscador } from "./buscador/Buscador";
import { CAPITULOS, dinamicas, traeFicha, guias, historias, porId } from "./catalogo";
import { Aviso } from "./comun/Aviso";
import { abreBuscador, Boton, VistaBreve } from "./comun/piezas";
import { esRecorrido, traeFiguras, traeRecorrido } from "./figuras";
import { guardada } from "./comun/letra";
import { pasa } from "./comun/paso";
import { cambia, enUnRato, nuevoCamino, ponLugar } from "./comun/ritmo";
import { Ajustes } from "./pantallas/Ajustes";
import { Capitulo } from "./pantallas/Capitulo";
import { llenaCalculadora } from "./pantallas/Calculadora";
import { Consulta, enConsulta } from "./pantallas/Consulta";
import { Diseno } from "./pantallas/Diseno";
import { Ficha } from "./pantallas/Ficha";
import { Formulario } from "./pantallas/Formulario";
import { Guia } from "./pantallas/Guia";
import { Historia } from "./pantallas/Historias";
import { Historial } from "./pantallas/Historial";
import { Indice } from "./pantallas/Indice";
import { Laboratorio, UnaDinamica } from "./pantallas/Laboratorio";
import { AvisoGuardado, sacaCopia } from "./pantallas/Ipad";
import { Portada } from "./pantallas/Portada";
import { Repaso } from "./pantallas/Repaso";

const oscuro = matchMedia("(prefers-color-scheme: dark)");
function luz() {
  let t = "sistema";
  try { t = localStorage.getItem("alejandria-tema") ?? t; } catch { /* sin almacenamiento */ }
  const d = document.documentElement.dataset;
  if (t === "sistema") { if (oscuro.matches) d.theme = "dark"; else delete d.theme; } else d.theme = t;
}
luz();
oscuro.addEventListener("change", luz);
addEventListener("tema", luz);
function letra() { const t = guardada(), d = document.documentElement.dataset; if (t === "normal") delete d.letra; else d.letra = t; }
letra();
addEventListener("letra", letra);

const ruta = () => location.hash.replace(/^#\/?/, "").split("/").map((x) => { try { return decodeURIComponent(x); } catch { return x; } });
const MENU = [["", "Portada"], ["indice", "Índice"], ["laboratorio", "Laboratorio"], ["repaso", "Repaso"], ["ajustes", "Ajustes"]] as const;
/** Las pantallas que no están en el menú, y la opción a la que pertenecen. */
const DENTRO: Record<string, string> = { ficha: "indice", capitulo: "indice", guia: "indice", historia: "indice", formulario: "indice", diseno: "ajustes" };

function App() {
  const [r, pon] = useState(ruta), [busca, ponBusca] = useState(false);
  useEffect(() => {
    let turno = 0, esta = ruta();
    const f = async () => {
      const mio = ++turno, va = ruta();
      // La pantalla de antes se queda hasta que la ficha esté lista; si tarda, entra con su aviso.
      if (va[0] === "ficha") await Promise.race([Promise.all([traeFicha(va[1] ?? "").then((f) => Promise.all((f?.secciones ?? []).map((x) => x.figura && esRecorrido(x.figura) && traeRecorrido(x.figura)))), traeFiguras(porId.get(va[1])?.cap ?? 0)]).catch(() => null), new Promise((s) => setTimeout(s, 400))]);
      if (mio === turno) { pasa(esta, va, () => { if (mio !== turno) return; cambia(scrollY); pon(va); }); esta = va; }
    };
    addEventListener("hashchange", f);
    return () => { turno = -1; removeEventListener("hashchange", f); };
  }, []);
  useLayoutEffect(ponLugar, [r]);
  useEffect(() => {
    const f = (e: KeyboardEvent) => { const escribe = (e.target as Element).matches?.("input,textarea,select"); if ((e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey)) || (e.key === "/" && !escribe)) { e.preventDefault(); ponBusca(true); } };
    const abre = () => ponBusca(true);
    addEventListener("keydown", f); addEventListener("buscar", abre);
    return () => { removeEventListener("keydown", f); removeEventListener("buscar", abre); };
  }, []);
  const [p = "", x = "", y = ""] = r;
  const titulo = p === "ficha" ? porId.get(x)?.titulo : p === "capitulo" ? CAPITULOS[Number(x) - 1]?.titulo : p === "guia" ? guias.find((g) => g.id === x)?.titulo : p === "historia" ? historias.find((h) => h.id === x)?.titulo : p === "laboratorio" && x ? dinamicas.find((d) => d.id === x)?.titulo : p === "formulario" ? "Formulario" : MENU.find(([k]) => k === p && k)?.[1];
  useEffect(() => { document.title = titulo ? `${titulo}, Alejandría` : "Alejandría"; }, [titulo]);
  return <>
    <header className="cab"><div>
      <a className="marca" href="#/" style={{ color: "inherit", textDecoration: "none" }}><svg viewBox="0 0 30 30" aria-hidden="true"><rect width="30" height="30" fill="var(--tinta)" /><polygon points="10.2,3.5 19.8,3.5 26.5,10.2 26.5,19.800 19.8,26.5 10.2,26.5 3.5,19.8 3.5,10.2" fill="var(--papel)" /><circle cx="15" cy="15" r="6" fill="var(--tinta)" /></svg>Alejandría</a>
      <nav className="nav" aria-label="Pantallas">{MENU.map(([k, t]) => <a key={k} href={`#/${k}`} aria-current={p === k ? "page" : DENTRO[p] === k ? "true" : undefined}>{t}</a>)}</nav>
      <button type="button" className="buscar-b" onClick={() => ponBusca(true)}>Buscar <kbd>{/Mac/.test(navigator.userAgent) ? "Cmd K" : "Ctrl K"}</kbd></button>
    </div></header>
    <main><Red key={r.join("/")}>{p === "ficha" ? <Ficha id={x} key={x} /> : p === "capitulo" ? <Capitulo n={Number(x)} key={x} /> : p === "indice" ? <Indice /> : p === "formulario" ? <Formulario /> : p === "repaso" ? <Repaso guia={x} key={x} /> : p === "guia" ? <Guia id={x} paso={Number(y)} key={x} /> : p === "historia" ? <Historia id={x} key={x} /> : p === "laboratorio" ? (x ? <UnaDinamica id={x} key={x} /> : <Laboratorio />) : p === "diseno" ? <Diseno /> : p === "ajustes" ? (x === "historial" ? <Historial /> : <Ajustes />) : <Portada abreBuscador={abreBuscador} />}</Red></main>
    <AvisoGuardado enAjustes={p === "ajustes"} />
    <Buscador abierto={busca} cierra={() => ponBusca(false)} /><VistaBreve />
  </>;
}

class Red extends Component<{ children: ReactNode }, { error?: Error }> {
  override state: { error?: Error } = {};
  static getDerivedStateFromError(error: Error) { return { error }; }
  override render() { return this.state.error ? <Aviso pagina titulo="Error al mostrar la página" causa={<>Las demás pantallas siguen disponibles. Detalle del error: {this.state.error.message}</>}><Boton principal onClick={() => { location.hash = "#/"; location.reload(); }}>Ir a la Portada</Boton><Boton onClick={() => void sacaCopia()}>Descargar una copia del avance</Boton></Aviso> : this.props.children; }
}

window.alejandriaEscritorio?.alMenu?.((a) => { if (a === "buscar") abreBuscador(); else if (a === "imprimir") print(); else if (a.startsWith("llena:")) { const { cual, x } = JSON.parse(a.slice(6)) as { cual: string; x: Record<string, string> }; llenaCalculadora(cual, x); } else if (a.startsWith("ir:")) { nuevoCamino(a.slice(3)); location.hash = a.slice(3); }; });
void inicia();
void preparaSinInternet();
// Las letras de las fórmulas y de las notas se piden desde el principio: si llegan con la ficha ya a la vista, la mueven.
enUnRato(() => { for (const [f, t] of [["Architects Daughter", "a"], ["Numeros a Mano", "1"], ["KaTeX_Main", "a"], ["KaTeX_Math", "a"], ["KaTeX_Size1", "("], ["KaTeX_Size2", "("]]) void document.fonts.load(`${f === "KaTeX_Math" ? "italic " : ""}18px "${f}"`, t); });
createRoot(document.getElementById("raiz")!).render(<StrictMode><Red>{enConsulta ? <Consulta /> : <App />}</Red></StrictMode>);

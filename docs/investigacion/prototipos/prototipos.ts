import "@fontsource-variable/newsreader/opsz.css";
import "@fontsource-variable/schibsted-grotesk/index.css";
import "katex/dist/katex.min.css";
import "@fontsource/architects-daughter/index.css";
import "../../../src/estilos/mano.css";
import "../../../src/estilos/variables.css";
import "../../../src/estilos/app.css";
import "./prototipos.css";
import { monta } from "../../../src/figuras/index";
import { el, type Figura } from "../../../src/figuras/kit";
import { covarianza } from "./covarianza";
import { deff } from "./deff";
import { promedio } from "./promedio";

const d = document.documentElement.dataset, oscuro = matchMedia("(prefers-color-scheme: dark)");
if (!d.theme) { const luz = () => { if (oscuro.matches) d.theme = "dark"; else delete d.theme; }; luz(); oscuro.addEventListener("change", luz); }

const raiz = document.getElementById("raiz")!;
el("div", "banda pro-cab", `<div class="ancho"><h1>Tres figuras que llegan a su fórmula</h1><p class="entrada">Avanzan por pasos, se pueden retroceder y encienden la parte de la fórmula que están dibujando. Son prototipos: todavía no están dentro de la app.</p></div>`, raiz);
for (const f of [promedio, covarianza, deff] satisfies Figura[]) monta(el("div", "", "", raiz), f);

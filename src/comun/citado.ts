/** Lo que se muestra al tocar "(b)", "paso 4" o el botón de un cuadro "Usa". */
import type { Ficha, Parte } from "../tipos";

export type Citado = { titulo: string; /** Cada resultado, con su nombre si hay varios. */ partes: { titulo?: string; html: string }[]; /** Para abrirla. */ ficha?: string };

const lee = (html: string) => new DOMParser().parseFromString(html, "text/html").body;
/** En el margen, una fórmula con notas va sin sus flechas. */
function sinNotas(html: string) {
  const b = lee(html);
  b.querySelectorAll("nota-formula").forEach((n) => { const e = n.querySelector(".anota-ec")!; e.className = e.querySelector(".katex-display") ? "ec" : ""; n.replaceWith(e); });
  b.querySelectorAll("[data-n]").forEach((x) => x.removeAttribute("data-n"));
  b.querySelectorAll(".cita,.ec").forEach((x) => { x.removeAttribute("role"); x.removeAttribute("tabindex"); x.removeAttribute("aria-label"); x.removeAttribute("data-cita"); x.classList.remove("cita"); });
  return b;
}
const partes = (f: Ficha, tipo: string) => f.secciones.find((s) => s.tipo === tipo)?.partes ?? [];
const letra = (f: Ficha, x: string) => partes(f, "teorema").find((p) => p.titulo.startsWith(`${x}. `));

/** El resultado de un paso: lo que dice haber probado, o su última fórmula. Si no tiene fórmulas, su último párrafo. */
function deUnPaso(f: Ficha, p: Parte): Citado["partes"] {
  const cierre = lee(p.html).textContent!.match(/[Pp]robados? ((?:\([a-e]\)[, y]*)+)/)?.[1];
  const van = [...(cierre?.matchAll(/[a-e]/g) ?? [])].map(([x]) => letra(f, x)).filter((x) => x !== undefined);
  if (van.length) return van.map((x) => ({ titulo: van.length > 1 ? x.titulo : undefined, html: sinNotas(x.html).innerHTML }));
  const b = sinNotas(p.html), e = [...b.querySelectorAll(".ec")].at(-1) ?? [...b.querySelectorAll("p")].at(-1);
  return [{ html: e?.outerHTML ?? b.innerHTML }];
}

export function citado(f: Ficha, x: string): Citado | null {
  const r = letra(f, x), p = partes(f, "demostracion").find((y) => y.titulo.startsWith(`${x}. `));
  return r ? { titulo: r.titulo, partes: [{ html: sinNotas(r.html).innerHTML }] } : p ? { titulo: p.titulo, partes: deUnPaso(f, p) } : null;
}

/** Lo que otra ficha enuncia: el resultado pedido, todo su teorema, o su respuesta si no tiene teorema. */
export function enunciado(f: Ficha, x?: string): Citado {
  const una = x && citado(f, x), t = f.secciones.find((s) => s.tipo === "teorema");
  if (una) return { titulo: f.titulo, partes: una.partes.map((p) => ({ ...p, titulo: una.titulo })), ficha: f.id };
  const de = [...(t?.html ? [{ html: sinNotas(t.html).innerHTML }] : []), ...(t?.partes ?? []).filter((p) => t!.partes!.every((y) => !/^[a-e]\. /.test(y.titulo)) || /^[a-e]\. /.test(p.titulo)).map((p) => ({ titulo: p.titulo, html: sinNotas(p.html).innerHTML }))];
  return { titulo: f.titulo, partes: de.length ? de : [{ html: f.respuesta }, ...(f.formula ? [{ html: sinNotas(f.formula.includes("nota-formula") ? f.formula : `<div class="ec">${f.formula}</div>`).innerHTML }] : [])], ficha: f.id };
}

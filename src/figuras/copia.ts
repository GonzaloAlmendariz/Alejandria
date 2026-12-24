/** La figura como imagen para un informe: fondo blanco, título, valores elegidos y la nota "Datos inventados". */
const MARGEN = 24, ESCALA = 3, TINTA = "#15171b";

const enTexto = (b: Blob) => new Promise<string>((si, no) => { const l = new FileReader(); l.onload = () => si(l.result as string); l.onerror = no; l.readAsDataURL(b); });
let letras: Promise<string> | undefined;
/** Una imagen no ve las letras de la página, así que van dentro. Bastan las del español. */
const traeLetras = () => letras ??= (async () => {
  const reglas = [...document.styleSheets].flatMap((h) => [...h.cssRules]).filter((r): r is CSSFontFaceRule => r instanceof CSSFontFaceRule);
  const van = reglas.filter((r) => {
    const f = r.style.getPropertyValue("font-family"), u = r.style.getPropertyValue("unicode-range"), inclinada = r.style.getPropertyValue("font-style") === "italic";
    return !inclinada && (/Numeros a Mano/.test(f) || (/Schibsted|Newsreader|Architects/.test(f) && (!u || /U\+0{0,4}-0*FF\b/i.test(u))));
  });
  return (await Promise.all(van.map(async (r) => {
    const src = r.style.getPropertyValue("src"), dir = /url\("?([^")]+)"?\)/.exec(src)?.[1];
    if (!dir) return "";
    const datos = await enTexto(await (await fetch(new URL(dir, r.parentStyleSheet?.href ?? location.href))).blob());
    return r.cssText.replace(/src:[^;]+;/, `src:url("${datos}");`);
  }))).join("");
})().catch(() => { letras = undefined; return ""; });

const blanco = (c: string | null) => !!c && /^(#fff(fff)?|white)$/i.test(c.trim());
const gemela = (a: Element, b: Element | null) => !!b && ["d", "points", "x1", "y1", "x2", "y2"].every((k) => a.getAttribute(k) === b.getAttribute(k));
/** Copia suelta de un dibujo: sin clases ni variables de la página, y con contorno en lo que era blanco sobre amarillo. */
function suelto(s: SVGSVGElement, w: number, h: number, css: string) {
  const c = s.cloneNode(true) as SVGSVGElement, de = [s, ...s.querySelectorAll("*")], a = [c, ...c.querySelectorAll("*")], raiz = getComputedStyle(document.documentElement);
  a.forEach((e, i) => {
    const vivo = getComputedStyle(de[i]);
    for (const { name, value } of [...e.attributes]) if (value.includes("var(")) e.setAttribute(name, value.replace(/var\((--[\w-]+)\)/g, (_, n: string) => n === "--escena" ? "#ffffff" : raiz.getPropertyValue(n).trim()));
    if (e.tagName === "text" || e.tagName === "tspan") (e as SVGElement).style.fontFamily = vivo.fontFamily;
    if (/^rgba\(255, ?255, ?255/.test(e.getAttribute("fill") ?? "")) { e.setAttribute("fill", "#eceef0"); e.setAttribute("stroke", TINTA); }
    if (/^(rect|circle|path|polygon|ellipse)$/.test(e.tagName) && blanco(e.getAttribute("fill")) && !e.getAttribute("stroke")) { e.setAttribute("stroke", TINTA); e.setAttribute("stroke-width", "1"); }
    e.removeAttribute("class");
  });
  // Una línea blanca es un dato si no lleva encima otra igual de color. Se le pone un contorno para que se vea en el papel.
  for (const e of a) if (blanco(e.getAttribute("stroke")) && e.getAttribute("fill") !== "none" === (e.tagName === "line") && !gemela(e, e.nextElementSibling)) {
    const o = e.cloneNode() as Element;
    o.setAttribute("stroke", TINTA); o.setAttribute("stroke-width", String(Number(e.getAttribute("stroke-width") ?? 1) + 2));
    e.before(o);
  }
  const v = s.viewBox.baseVal, m = (MARGEN * v.width) / w;
  c.setAttribute("xmlns", "http://www.w3.org/2000/svg");
  c.setAttribute("viewBox", `${v.x - m} ${v.y - m} ${v.width + 2 * m} ${v.height + 2 * m}`);
  c.setAttribute("width", String((w + 2 * MARGEN) * ESCALA)); c.setAttribute("height", String((h + 2 * MARGEN) * ESCALA));
  c.setAttribute("style", `color:${TINTA};font-family:${getComputedStyle(s).fontFamily}`);
  const e = document.createElementNS("http://www.w3.org/2000/svg", "style");
  e.textContent = css;
  c.prepend(e);
  return new XMLSerializer().serializeToString(c);
}
async function abre(svg: string) {
  const i = new Image();
  i.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
  await i.decode();
  // La primera vez, el navegador puede pintar el dibujo antes de tener sus letras: se pinta aparte y se espera un momento.
  document.createElement("canvas").getContext("2d")!.drawImage(i, 0, 0, 1, 1);
  await new Promise((s) => setTimeout(s, 120));
  return i;
}

const enRenglones = (g: CanvasRenderingContext2D, t: string, w: number) => {
  const r: string[] = [];
  for (const p of t.split(" ")) { const u = r.at(-1); if (u !== undefined && g.measureText(`${u} ${p}`).width <= w) r[r.length - 1] = `${u} ${p}`; else r.push(p); }
  return r;
};
/** Los mandos con su valor y las opciones elegidas, como en la pantalla. */
const valores = (raiz: HTMLElement) => [
  ...[...raiz.querySelectorAll(".regla label")].map((l) => `${l.querySelector("span")!.textContent}: ${l.querySelector("output")!.textContent}`),
  ...[...raiz.querySelectorAll('.fila:not([aria-label="Casos"]) .b[aria-pressed=true]')].map((b) => { const g = b.parentElement!.getAttribute("aria-label"), t = b.textContent!; return g ? `${g}: ${t}` : /[a-z]/i.test(t) ? t : ""; }).filter(Boolean),
].map((t) => `${t.replace(/\.$/, "")}.`).join(" ");
const titulo = (raiz: HTMLElement) => (raiz.closest(".ancho")?.querySelector("h2") ?? document.querySelector("main h1"))?.textContent ?? "";
const dibujos = (raiz: HTMLElement) => [...raiz.querySelectorAll<SVGSVGElement | HTMLCanvasElement>("svg.lienzo,canvas")].filter((d) => d.getBoundingClientRect().height > 0);

/** Solo se ofrece cuando toda la figura es un dibujo: lo hecho con tablas o botones quedaría fuera de la imagen. */
export const sePuedeCopiar = (raiz: HTMLElement) => dibujos(raiz).some((d) => d.getBoundingClientRect().height > 80) && !raiz.querySelector(".tabla-viva,.mat");

export async function imagen(raiz: HTMLElement): Promise<Blob> {
  const css = await traeLetras(), borde = raiz.getBoundingClientRect(), ancho = borde.width;
  // Los dibujos conservan su lugar a lo ancho y se juntan a lo alto, sin el sitio que ocupan los botones.
  const filas: { alto: number; de: number; a: number; van: { d: SVGSVGElement | HTMLCanvasElement; r: DOMRect }[] }[] = [];
  for (const d of dibujos(raiz)) {
    const r = d.getBoundingClientRect(), f = filas.find((x) => r.top < x.a && r.bottom > x.de);
    if (f) { f.van.push({ d, r }); f.de = Math.min(f.de, r.top); f.a = Math.max(f.a, r.bottom); } else filas.push({ alto: 0, de: r.top, a: r.bottom, van: [{ d, r }] });
  }
  const c = document.createElement("canvas"), g = c.getContext("2d")!, est = getComputedStyle(document.documentElement), lectura = est.getPropertyValue("--lectura"), interfaz = est.getPropertyValue("--interfaz");
  const T = `500 22px ${lectura}`, N = `400 14px ${interfaz}`;
  g.font = T; const cabeza = enRenglones(g, titulo(raiz), ancho);
  g.font = N; const pie = enRenglones(g, `${valores(raiz)} Datos inventados.`.trim(), ancho);
  const alto = MARGEN * 2 + cabeza.length * 28 + filas.reduce((a, f) => a + f.a - f.de + 20, 16) + pie.length * 20;
  c.width = Math.round((ancho + 2 * MARGEN) * ESCALA); c.height = Math.round(alto * ESCALA);
  g.scale(ESCALA, ESCALA);
  g.fillStyle = "#fff"; g.fillRect(0, 0, ancho + 2 * MARGEN, alto);
  let y = MARGEN;
  g.textBaseline = "top"; g.fillStyle = TINTA; g.font = T;
  cabeza.forEach((l) => { g.fillText(l, MARGEN, y); y += 28; });
  y += 16;
  for (const f of filas) {
    for (const { d, r } of f.van) {
      const x = MARGEN + r.left - borde.left, arriba = y + r.top - f.de;
      if (d instanceof HTMLCanvasElement) g.drawImage(d, x, arriba, r.width, r.height);
      else {
        const i = await abre(suelto(d, r.width, r.height, css));
        g.save();
        if (d.classList.contains("corta")) { g.beginPath(); g.rect(x, arriba, r.width, r.height); g.clip(); }
        g.drawImage(i, x - MARGEN, arriba - MARGEN, r.width + 2 * MARGEN, r.height + 2 * MARGEN);
        g.restore();
      }
    }
    y += f.a - f.de + 20;
  }
  g.font = N; g.fillStyle = TINTA;
  pie.forEach((l) => { g.fillText(l, MARGEN, y); y += 20; });
  return new Promise((si, no) => c.toBlob((b) => (b ? si(b) : no(new Error("Sin imagen"))), "image/png"));
}

/** Copia la figura. Si el navegador no deja copiar imágenes, la descarga. Devuelve lo que pasó, para decirlo junto al botón. */
export async function copia(raiz: HTMLElement) {
  const hecha = imagen(raiz);
  try {
    // Safari pide la imagen como promesa: así cuenta como respuesta al toque.
    await navigator.clipboard.write([new ClipboardItem({ "image/png": hecha })]);
    return "Copiada como imagen.";
  } catch {
    const a = document.createElement("a"), u = URL.createObjectURL(await hecha);
    a.href = u; a.download = `${titulo(raiz).replace(/[\\/:*?"<>|]/g, "") || "Figura"}.png`; a.click();
    setTimeout(() => URL.revokeObjectURL(u), 10000);
    return "Descargada como imagen.";
  }
}

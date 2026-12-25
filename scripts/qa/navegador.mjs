// Recorre la app en Chromium: cada ficha escrita, cada capítulo, en escritorio y teléfono, de día y de noche.
// Toca todos los botones y mandos de cada figura y responde los problemas. Falla si hay un error en consola,
// si la página se desborda, si algo se sale del borde común, si queda un hueco grande junto a la figura, si una fórmula se sale o si una respuesta correcta no se acepta.
// Uso: npm run qa:navegador  |  node scripts/qa/navegador.mjs --solo=cap01 (o el id de una ficha, o "comunes": lo que no es ficha ni capítulo)  |  --letra=grande o --letra=muy-grande
import { spawn } from "node:child_process";
import fs from "node:fs";
import { createRequire } from "node:module";
import os from "node:os";
import path from "node:path";
import { todo } from "../contenido.mjs";

const { chromium } = createRequire(import.meta.url)("playwright");
const raiz = path.resolve(import.meta.dirname, "../.."), port = Number(process.env.PORT) || 5390, url = `http://127.0.0.1:${port}/`, url2 = `http://127.0.0.1:${port + 1}/`;
const solo = process.argv.find((a) => a.startsWith("--solo="))?.slice(7), fotos = process.argv.find((a) => a.startsWith("--fotos="))?.slice(8), letra = process.argv.find((a) => a.startsWith("--letra="))?.slice(8);
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "alejandria-qa-"));
// Cada aparato tiene su servidor y su carpeta de avance: si los comparten, lo que responde uno cambia lo que ve el otro.
// Los dos solo sirven lo ya compilado, así que pueden convivir: por eso se omite el bloqueo de Vite.
const sirven = [0, 1].map((k) => spawn(process.execPath, ["node_modules/vite/bin/vite.js", "preview", "--bypass-lock"], { cwd: raiz, env: { ...process.env, PORT: String(port + k), ALEJANDRIA_CARPETA: path.join(tmp, `c${k}`), ALEJANDRIA_ESPEJO: path.join(tmp, `e${k}`) }, stdio: ["ignore", "ignore", "inherit"] }));
const fallas = [], falla = (donde, que) => { fallas.push(`${donde}: ${que}`); console.log(`  FALLA ${donde}: ${que}`); };
const { fichas, capitulos, guias, historias, dinamicas } = todo(raiz);
const van = fichas.filter((f) => !solo || f.id === solo || solo === `cap${String(f.cap).padStart(2, "0")}`);

async function pagina(b, op) {
  const c = await b.newContext({ reducedMotion: "reduce", ...op });
  if (letra) await c.addInitScript((t) => localStorage.setItem("alejandria-letra", t), letra);
  const p = await c.newPage();
  p.setDefaultTimeout(8000);
  p.donde = ""; p.url0 = op.hasTouch ? url2 : url;
  p.on("console", (m) => { if (m.type() === "error") falla(p.donde, `consola: ${m.text()}`); });
  p.on("pageerror", (e) => falla(p.donde, `error: ${e.message}`));
  return p;
}
const abre = async (p, ruta, espera, state = "visible") => { p.donde = ruta; await p.goto(`${p.url0}#${ruta}`); await p.waitForSelector(espera, { state }); await p.waitForFunction(() => !document.querySelector("[data-por-partes]")); await p.evaluate(() => document.fonts.ready.then(() => new Promise((s) => requestAnimationFrame(() => requestAnimationFrame(s))))); };
async function mide(p) {
  const r = await p.evaluate(() => {
    const ancho = document.documentElement.clientWidth, fuera = [];
    if (document.documentElement.scrollWidth > ancho + 1) fuera.push(`se desborda ${document.documentElement.scrollWidth - ancho}px`);
    for (const e of document.querySelectorAll("main button, main a:not(p a, li a), main input")) { const c = e.getBoundingClientRect(); if (c.width && c.height && (c.height < 24 || c.width < 24)) fuera.push(`control chico: ${e.textContent.slice(0, 30)} ${Math.round(c.width)}x${Math.round(c.height)}`); }
    for (const t of document.querySelectorAll(".lienzo text")) { const c = t.getBoundingClientRect(), s = t.ownerSVGElement.getBoundingClientRect(); if (c.width && (c.left < s.left - 6 || c.right > s.right + 6)) fuera.push(`letrero cortado en la figura: ${t.textContent}`); }
    // Con letra grande una fórmula larga se desliza dentro de su renglón, como en el teléfono.
    if (ancho > 900 && !document.documentElement.dataset.letra) for (const h of document.querySelectorAll(".ec, .ec .katex-display, .ec .katex")) if (h.scrollWidth > h.clientWidth + 3) fuera.push(`fórmula cortada: ${h.textContent.slice(0, 40)}`);
    if (ancho <= 900) for (const h of document.querySelectorAll("[data-ficha] .ec:not(:has(nota-formula)),.anota-ec")) if (h.clientWidth && h.scrollWidth > h.clientWidth + 3) { if (h.closest(".fic")) fuera.push(`fórmula principal cortada: ${h.textContent.slice(0, 40)}`); else if (!h.classList.contains("hay-mas")) fuera.push(`fórmula cortada sin aviso: ${h.textContent.slice(0, 40)}`); }
    for (const h of document.querySelectorAll(".nota dt")) { const d = h.getBoundingClientRect(); for (const b of h.querySelectorAll(".katex-html .base")) if (b.getBoundingClientRect().right > d.right + 9) { fuera.push(`símbolo encimado: ${h.textContent.slice(0, 30)}`); break; } }
    const margen = document.documentElement.dataset.letra ? 6 : 3; // con letra grande una nota puede asomar un poco en la calle, que está vacía
    for (const f of document.querySelectorAll("nota-formula.flechas")) {
      const m = f.getBoundingClientRect(), l = [...f.querySelectorAll(".anota-notas>li,.anota-lee,.anota-ec>*")].map((e) => [e, e.getBoundingClientRect()]).filter(([, c]) => c.width);
      if (!m.width) continue;
      l.forEach(([e, c], i) => { if (c.left < m.left - margen || c.right > m.right + margen) fuera.push(`nota fuera de su sitio: ${e.textContent.slice(0, 40)}`); for (const [g, d] of l.slice(i + 1)) if (c.left < d.right - 2 && d.left < c.right - 2 && c.top < d.bottom - 4 && d.top < c.bottom - 4) fuera.push(`dos notas se pisan: ${e.textContent.slice(0, 30)} / ${g.textContent.slice(0, 30)}`); });
    }
    // Retícula: toda sección empieza y termina en las mismas dos líneas.
    const borde = Math.max(20, ancho * 0.05, ancho / 2 - 608);
    for (const e of document.querySelectorAll("main .ancho, .cab > div > :first-child")) { const c = e.getBoundingClientRect(); if (c.width && Math.abs(c.left - borde) > 1.5) fuera.push(`empieza en ${Math.round(c.left)} y el borde común está en ${Math.round(borde)}: ${e.textContent.slice(0, 30)}`); if (c.width && e.matches(".ancho") && Math.abs(ancho - c.right - borde) > 1.5) fuera.push(`termina fuera del borde común: ${e.textContent.slice(0, 30)}`); }
    for (const d of document.querySelectorAll(".nota dt")) { const c = d.getBoundingClientRect(); if (c.width) for (const k of d.querySelectorAll(".katex")) { const s = k.getBoundingClientRect(); if (s.right > c.right + 1) fuera.push(`un símbolo de Notación se sale ${Math.round(s.right - c.right)}px: ${k.textContent.slice(0, 30)}`); } }
    for (const h of document.querySelectorAll(".katex-error")) fuera.push(`fórmula rota: ${h.textContent}`);
    return fuera;
  });
  r.forEach((x) => falla(p.donde, x));
}
/** El vacío junto a la figura o en la columna del texto, al abrir la ficha. */
async function huecos(p) {
  await p.waitForFunction(() => { const f = document.querySelector(".fic>.escena>.figura"); return !f || f.offsetHeight > 80; }).catch(() => {});
  await p.waitForTimeout(150); // el reparto se decide en el cuadro siguiente a dibujarse la figura
  const r = await p.evaluate(() => {
    const e = document.querySelector(".fic>.escena"); if (!e) return [];
    const m = e.getBoundingClientRect(), l = [...document.querySelectorAll(".fic>.txt>*")].map((x) => x.getBoundingClientRect()).filter((c) => c.height && c.left >= m.right - 1 && c.top < m.bottom).sort((a, b) => a.top - b.top);
    let texto = 0, fin = l[0]?.bottom ?? 0;
    for (const c of l.slice(1)) { texto = Math.max(texto, c.top - fin - 32); fin = Math.max(fin, c.bottom); }
    return [["junto a la figura", e.clientHeight - 64 - e.firstElementChild.offsetHeight - (parseFloat(e.parentElement.style.getPropertyValue("--bajo")) || 0)], ["en la columna del texto", texto]].filter(([, n]) => n > 240).map(([d, n]) => `quedan ${Math.round(n)}px vacíos ${d}`);
  });
  r.forEach((x) => falla(p.donde, x));
}
async function mueve(p) {
  for (const f of await p.$$("[data-figura]")) {
    const nombre = await f.getAttribute("data-figura");
    await p.waitForFunction((e) => e.childElementCount > 0, f).catch(() => falla(p.donde, `la figura ${nombre} no se dibujó`));
    // Lo que se ve y el valor de cada mando. Los identificadores cambian cada vez que la figura se monta, y un mando queda fijo según lo que se haya bajado.
    const foto = () => f.evaluate((e) => e.innerHTML.replace(/[a-z]+-\d+| fija/g, "") + [...e.querySelectorAll("input")].map((i) => i.value)), antes = await foto();
    for (const m of await f.$$("input[type=range]")) for (const k of ["min", "max", "medio"]) await m.evaluate((e, k) => { e.value = k === "medio" ? (Number(e.min) + Number(e.max)) / 2 : e[k]; e.dispatchEvent(new Event("input", { bubbles: true })); }, k);
    const n = await f.$$eval("button", (l) => l.length);
    for (let i = 0; i < n; i++) await f.evaluate((e, i) => e.querySelectorAll("button")[i]?.click(), i);
    const t = await f.innerText();
    if (/NaN|undefined|Infinity|∞/.test(t) || (await f.innerHTML()).includes("NaN")) falla(p.donde, `la figura ${nombre} muestra un valor roto`);
    // La letra de la figura se lee, y con cada mando en sus extremos ningún rótulo queda fuera del dibujo.
    const mal = await f.evaluate((e, sinTope) => {
      const r = new Set(), mira = (cuando) => { for (const s of e.querySelectorAll("svg.lienzo")) {
        const m = s.getBoundingClientRect(), k = m.width / s.viewBox.baseVal.width;
        if (!m.width) continue;
        for (const t of s.querySelectorAll("text")) {
          const c = t.getBoundingClientRect(), z = parseFloat(getComputedStyle(t).fontSize) * k, q = t.textContent.slice(0, 24);
          if (!c.width || !q.trim()) continue;
          if (z < 11.5) r.add(`letra de ${z.toFixed(1)}px: ${q}`);
          if (!sinTope && (c.left < m.left - 12 || c.right > m.right + 12 || c.top < m.top - 12 || c.bottom > m.bottom + 12)) r.add(`rótulo fuera del dibujo ${cuando}: ${q}`);
        }
      } };
      for (const i of e.querySelectorAll("input[type=range]")) { const antes = i.value; for (const v of [i.min, i.max, antes]) { i.value = v; i.dispatchEvent(new Event("input", { bubbles: true })); mira(`con ${i.closest(".regla")?.querySelector("span").textContent} en ${v}`); } }
      mira("al abrir");
      return [...r];
    }, ["inversa", "producto"].includes(nombre)); // Al combinar matrices, las flechas crecen sin límite: eso es lo que muestran.
    mal.slice(0, 4).forEach((x) => falla(p.donde, `figura ${nombre}, ${x}`));
    if (await f.evaluate((e) => [...e.querySelectorAll("[aria-live]")].some((x) => x.textContent === "No se pudo copiar."))) falla(p.donde, `la figura ${nombre} no se pudo copiar`);
    // La cuenta bajo la fórmula se rehace con los números que muestra, y la letra del mando está en la fórmula.
    const cuentas = await f.evaluate((e) => {
      const r = new Set(), formula = document.querySelector(".fic .formula");
      // El área de la campana a la izquierda de z, sumando franjas.
      const area = (z) => { let t = 0; for (let i = 0; i < 4000; i++) { const x = -9 + ((i + 0.5) * (z + 9)) / 4000; t += Math.exp(-x * x / 2); } return (t * (z + 9)) / 4000 / Math.sqrt(2 * Math.PI); };
      if (!e.dataset.cuenta || !location.hash.startsWith("#/ficha/")) return [];
      if (!formula?.querySelector(".con-numeros")) return ["la fórmula no muestra la cuenta"];
      for (const i of e.querySelectorAll(".regla[data-letra]>input")) { const antes = i.value; for (const v of [i.min, (Number(i.min) + 3 * Number(i.max)) / 4, i.max, antes]) {
        i.value = v; i.dispatchEvent(new Event("input", { bubbles: true }));
        const letra = i.closest(".regla").dataset.letra, [, ex, res] = e.dataset.cuenta.replace(/<sup>(.*?)<\/sup>/g, "**($1)").replace(/<[^>]+>/g, "").replace(/(\d) (?=\d{3})/g, "$1").split(/[=≈]/), q = parseFloat(res) / (res.includes("%") ? 100 : 1);
        const sale = Function("Φ", `return ${ex.replace(/×/g, "*").replace(/−/g, "-").replace(/√/g, "Math.sqrt")}`)(area), dec = (res.match(/\.(\d+)/)?.[1].length ?? 0) + (res.includes("%") ? 2 : 0);
        if (Math.abs(sale - q) > Math.max(0.6 * 10 ** -dec, Math.abs(sale) * 0.004)) r.add(`la cuenta dice ${res} y da ${sale}: ${ex}`);
        if (!formula.querySelector(".katex-html .movido")) r.add(`la letra ${letra} no está en la fórmula`);
        if (!formula.querySelector(".dato.movido")) r.add(`${letra} no tiene número en la cuenta`);
      } }
      document.querySelector("h1").click();
      if (formula.querySelector(".movido")) r.add("la marca queda después de soltar el mando");
      return [...r];
    });
    cuentas.slice(0, 4).forEach((x) => falla(p.donde, `figura ${nombre}, ${x}`));
    const vuelve = await f.evaluate((e) => { const b = [...e.querySelectorAll("button")].find((x) => x.textContent === "Reiniciar la figura"); b?.click(); return Boolean(b); });
    const luego = vuelve ? await foto() : antes;
    if (luego !== antes) { let i = 0; while (luego[i] === antes[i]) i++; falla(p.donde, `la figura ${nombre} no vuelve a su estado inicial al reiniciarla: "${antes.slice(i - 30, i + 30)}" y después "${luego.slice(i - 30, i + 30)}"`); }
  }
}

let b;
try {
  for (let i = 0; ; i++) { try { await fetch(url); await fetch(url2); break; } catch { if (i > 80) throw new Error("no abrió el servidor"); await new Promise((s) => setTimeout(s, 100)); } }
  b = await chromium.launch();
  const trabajos = van.map((f) => async (p, tel) => {
    await abre(p, `/ficha/${f.id}`, `[data-ficha="${f.id}"]`);
    if (!tel) await huecos(p);
    await mueve(p);
    await mide(p);
    if (fotos) await p.screenshot({ path: path.join(fotos, `${f.id}-${tel ? "tel" : "esc"}.png`), fullPage: true });
    if (tel) return;
    const c = f.secciones.find((s) => s.repite)?.repite;
    if (c) for (let i = 1; i < c.filas[0].celdas.length; i++) {
      // Primero un error previsto, después lo correcto. En cada caso se mide la tabla: es cuando más ancha está.
      const t = p.locator(".repite"), pide = c.filas.map((x) => x.celdas[i]).filter((x) => x.valor !== undefined), mal = pide[0].errores[0];
      if ((await t.locator("input").count()) !== pide.length) falla(p.donde, `el caso ${i} no pide ${pide.length} pasos`);
      if (mal) { await t.locator("input").first().fill(String(mal.valor)); await t.getByText("Comprobar", { exact: true }).click(); if (!(await t.locator(".dicho .aviso").innerText())) falla(p.donde, `el caso ${i} no explica el error previsto`); }
      for (const [k, x] of pide.entries()) await t.locator("input").nth(k).fill(x.ve);
      await mide(p);
      await t.getByText("Comprobar", { exact: true }).click();
      if ((await t.locator(".dicho b").innerText()) !== "Correcto") falla(p.donde, `el caso ${i} no acepta sus pasos`);
      if (i < c.filas[0].celdas.length - 1) await t.getByText("Siguiente caso").click();
    }
    const ps = f.secciones.find((s) => s.tipo === "problemas")?.problemas ?? [];
    for (const [i, x] of ps.entries()) {
      const li = p.locator("#s-problemas .pro > li").nth(i);
      if (x.respuesta) { await li.locator("input").fill(String(x.respuesta.valor)); await li.locator("form button:not(.dos)").click(); if ((await li.locator(".dicho b").innerText()) !== "Correcto") falla(p.donde, `no acepta la respuesta de "${x.titulo}"`); }
      if (x.opciones) { const h = await li.locator(".opciones button .o").evaluateAll((l, bien) => { const t = document.createElement("div"); t.innerHTML = bien; const k = l.findIndex((e) => e.innerHTML === t.innerHTML); l[k]?.closest("button").click(); return k; }, x.opciones[0].html); if (h < 0 || (await li.locator(".dicho b").innerText()) !== "Correcto") falla(p.donde, `no acepta la opción correcta de "${x.titulo}"`); }
      await li.getByText("Ver la solución").click();
    }
    await p.locator(".modo button").nth(1).click();
    for (let k = 0; k < 10; k++) { const op = p.locator("[data-modo=estudiar] .opciones button:not([disabled])"); if (k === 0 && (await op.count())) await op.first().click(); await mide(p); const s = p.locator("[data-modo=estudiar] .b:not(.dos)", { hasText: "Seguir:" }); if (!(await s.count())) break; await s.click(); }
  });
  for (const c of capitulos.filter((c) => !solo || solo === `cap${String(c.n).padStart(2, "0")}`)) trabajos.push(async (p) => { await abre(p, `/capitulo/${c.n}`, `[data-capitulo="${c.n}"]`); await mueve(p); await mide(p);
    await p.getByText("Empezar los problemas").click(); await p.waitForSelector("#mezcla .pro > li"); await mide(p);
    if (!/^Problema 1 de [3-6]\./.test(await p.locator("#mezcla p.menor").first().innerText())) falla(p.donde, "la mezcla salió corta");
    // Los casos para elegir el método, del primero al último. Hasta responder no se señala el dato que decide.
    if (await p.locator("#metodo").count()) {
      await p.getByText("Empezar los casos").click();
      for (let sigue = true; sigue; ) {
        if (await p.locator("#metodo mark").count()) falla(p.donde, "el dato que decide se ve antes de responder");
        await p.locator("#metodo .opciones button").first().click(); await mide(p);
        if (!(await p.locator("#metodo mark").count()) || !(await p.locator("#metodo .buena").count())) falla(p.donde, "el caso no muestra la respuesta");
        sigue = (await p.locator("#metodo .fila .b").first().innerText()) !== "Terminar"; await p.locator("#metodo .fila .b").first().click();
      }
      if (!/^Aciertos: \d de \d$/.test(await p.locator("#metodo p.leer").innerText())) falla(p.donde, "los casos no terminan"); await mide(p);
    }
  });
  if (!solo || solo === "comunes") for (const r of ["/", "/indice", "/formulario", "/repaso", "/ajustes", "/diseno", ...guias.map((g) => `/guia/${g.id}`), ...historias.map((h) => `/historia/${h.id}`)]) trabajos.push(async (p) => { await abre(p, r, "main h1"); await mide(p); if (r === "/indice") for (const t of await p.$$("main .listas button")) { await t.click(); await p.waitForSelector("#lista-indice li"); await mide(p); for (const c of await p.$$("#lista-indice .chico")) { await c.click(); await mide(p); await c.click(); } } });
  // Un símbolo tocado muestra su significado, también con el teclado, y Escape lo cierra.
  if (!solo || solo === "comunes") trabajos.push(async (p, tel) => {
    await abre(p, "/ficha/error-estandar", "[data-ficha=error-estandar]"); await p.waitForSelector("#s-demostracion .definido", { state: "attached" });
    const paso = p.locator("#s-demostracion .paso").nth(3), hay = () => p.locator(".significado").count(), s = paso.locator(".anota-ec .definido").first();
    await s.scrollIntoViewIfNeeded(); const q = await s.boundingBox(), x = q.x + q.width / 2, y = q.y + q.height / 2;
    await (tel ? p.touchscreen.tap(x, y) : p.mouse.click(x, y)); await p.waitForTimeout(100);
    if (!(await hay())) falla(p.donde, "tocar un símbolo no muestra su significado"); else { await mide(p); if (await p.locator(".significado").evaluate((e) => getComputedStyle(e).position) !== (tel ? "fixed" : "sticky")) falla(p.donde, "el significado no sale en su sitio"); }
    await p.keyboard.press("Escape"); if (await hay()) falla(p.donde, "Escape no cierra el significado");
    await paso.locator(".anota-ec").first().focus(); await p.keyboard.press("ArrowRight"); await p.keyboard.press("ArrowRight"); await p.keyboard.press("Enter"); await p.waitForTimeout(100);
    if (!(await hay())) falla(p.donde, "con el teclado no se ve el significado de un símbolo");
    await p.keyboard.press("Escape");
    if (!tel) { await p.locator(".pasos button").nth(5).click(); await p.waitForTimeout(200); if ((await p.locator(".pasos [aria-current]").innerText()).trim()[0] !== "6") falla(p.donde, "los pasos del margen no marcan el actual"); }
  });
  // La barra marca la parte tocada, el teclado sigue desde ahí y el botón de volver regresa al mismo renglón.
  if (!solo || solo === "comunes") trabajos.push(async (p) => {
    await abre(p, "/ficha/deff", "[data-ficha=deff] .salta"); await p.evaluate(() => document.querySelector("#s-notacion").scrollIntoView({ behavior: "instant" })); await p.waitForTimeout(300);
    const salta = (t) => p.evaluate((t) => [...document.querySelectorAll(".salta button")].find((x) => x.textContent === t).click(), t), ve = () => p.evaluate(() => ({ y: scrollY, en: document.querySelector(".salta [aria-current]")?.textContent, foco: document.activeElement.textContent }));
    const antes = await ve(); if (antes.en !== "Notación") falla(p.donde, `la barra marca ${antes.en} al leer Notación`);
    for (const t of ["Problemas", "Código en R", "Texto para el informe"]) { await salta(t); await p.waitForTimeout(500); const v = await ve(); if (v.en !== t || v.foco !== t) falla(p.donde, `al saltar a ${t} la barra marca ${v.en} y el teclado queda en ${v.foco.slice(0, 30)}`); }
    await mide(p); await p.getByRole("button", { name: "Volver a Notación" }).click(); await p.waitForTimeout(300);
    const v = await ve(); if (Math.abs(v.y - antes.y) > 3 || v.en !== "Notación") falla(p.donde, `volver del salto dejó la página en ${v.y} y estaba en ${antes.y}; marca ${v.en}`);
  });
  // Al final de la demostración, los pasos del margen suben junto con el título y no quedan encima.
  if (!solo || solo === "comunes") trabajos.push(async (p, tel) => {
    if (tel) return;
    await abre(p, "/ficha/error-estandar", "[data-ficha=error-estandar] .pasos");
    const junto = await p.evaluate(async () => { const s = document.querySelector("#s-demostracion"), y = s.getBoundingClientRect().bottom + scrollY; let m = Infinity; for (let d = 900; d > 0; d -= 60) { scrollTo({ top: y - d, behavior: "instant" }); await new Promise((r) => requestAnimationFrame(r)); m = Math.min(m, s.querySelector(".pasos").getBoundingClientRect().top - s.querySelector("h2").getBoundingClientRect().bottom); } return m; });
    if (junto < 8) falla(p.donde, `los pasos del margen quedan a ${junto} px del título`);
  });
  // Una cita y la regla de otra ficha se leen sin moverse del renglón, y al cerrar el teclado vuelve.
  if (!solo || solo === "comunes") trabajos.push(async (p) => {
    await abre(p, "/ficha/error-estandar", "[data-ficha=error-estandar] #s-demostracion .cita");
    for (const [q, dice] of [["#s-demostracion .cita[data-cita='2']", "2. "], ["#s-demostracion [data-regla=covarianza]", "Covarianza"]]) {
      await p.locator(q).first().focus(); await p.keyboard.press("Enter"); await p.waitForSelector(".significado .resultado");
      if (!(await p.locator(".significado .titulo").innerText()).startsWith(dice)) falla(p.donde, `al tocar ${q} no se ve su resultado`);
      await mide(p); await p.keyboard.press("Escape"); await p.waitForTimeout(100);
      if (await p.locator(".significado").count() || !(await p.evaluate((q) => document.activeElement === document.querySelector(q), q))) falla(p.donde, `al cerrar, el teclado no vuelve a ${q}`);
    }
  });
  // Al girar, el renglón que se lee sigue en su sitio. En una ventana baja solo queda fija la barra de partes.
  if (!solo || solo === "comunes") trabajos.push(async (p) => {
    const v = p.viewportSize(); await p.setViewportSize({ width: 820, height: 1180 });
    try {
      await abre(p, "/ficha/icc", "[data-ficha=icc] #s-uso"); await p.evaluate(() => scrollTo({ top: document.body.scrollHeight * 0.5, behavior: "instant" })); await p.waitForTimeout(500);
      await p.evaluate(() => { globalThis.leo = [...document.querySelectorAll("main p,main li,main h3,main .ec,main .anota-ec")].find((e) => { const r = e.getBoundingClientRect(); return r.height && r.top >= 130; }); globalThis.leoY = globalThis.leo.getBoundingClientRect().top; });
      for (const [width, height] of [[1000, 1000], [1180, 820], [820, 1180]]) { await p.setViewportSize({ width, height }); const corre = () => p.evaluate(() => Math.round(globalThis.leo.getBoundingClientRect().top - globalThis.leoY)); let d; for (let i = 0; i < 8; i++) { await p.waitForTimeout(300); d = await corre(); if (Math.abs(d) <= 30) break; } if (Math.abs(d) > 30) falla(p.donde, `al girar a ${width}x${height} el renglón se corrió ${d} px`); }
      if (await p.evaluate(() => [...document.querySelectorAll(".mismo .unidad")].some((e) => getComputedStyle(e).position === "absolute"))) falla(p.donde, "la unidad del mismo caso flota sobre la página");
      await p.setViewportSize({ width: 844, height: 390 }); await p.waitForTimeout(300); await mide(p);
      const fijo = await p.evaluate(() => { scrollTo({ top: 3000, behavior: "instant" }); return [...document.querySelectorAll(".cab,.nav,.salta")].reduce((a, e) => { const r = e.getBoundingClientRect(); return a + Math.max(0, Math.min(r.bottom, innerHeight) - Math.max(r.top, 0)); }, 0); });
      if (fijo > 60) falla(p.donde, `en una ventana de 390 de alto las barras tapan ${fijo} px`);
    } finally { await p.setViewportSize(v); }
  });
  // Volver atrás deja la página donde estaba, y saltar a una sección recién abierta la ficha cae en su sitio.
  if (!solo || solo === "comunes") trabajos.push(async (p) => {
    await abre(p, "/indice", "main h1"); await p.waitForSelector("#lista-indice li"); await p.getByRole("button", { name: "Capítulos", exact: true }).click(); await p.waitForTimeout(300); await p.evaluate(() => scrollTo(0, 3000)); await p.waitForTimeout(100);
    const antes = await p.evaluate(() => scrollY); if (antes !== 3000) falla(p.donde, `el índice no se quedó en 3000 antes de salir: ${antes}`);
    await p.evaluate(() => { location.hash = "/ficha/varianzas"; }); await p.waitForSelector("[data-ficha=varianzas]"); await p.getByText("Ir a los problemas").click(); await p.waitForTimeout(800);
    const y = await p.evaluate(() => Math.round(document.querySelector("#s-problemas").getBoundingClientRect().top)); if (y < 60 || y > 170) falla(p.donde, `el salto a los problemas cayó a ${y} px`);
    await p.goBack(); await p.waitForSelector("#lista-indice li"); await p.waitForTimeout(300);
    const v = await p.evaluate(() => scrollY); if (Math.abs(v - 3000) > 2) falla(p.donde, `al volver al índice quedó en ${v} y estaba en 3000`);
  });
  // El laboratorio se juega entero: mandos, apuesta, revelar, explicar y el gemelo.
  if (!solo || solo === "laboratorio") {
    trabajos.push(async (p) => { await abre(p, "/laboratorio", "[data-figura] .ciudad"); await mueve(p); await mide(p); });
    for (const d of dinamicas) trabajos.push(async (p, tel) => {
      await abre(p, `/laboratorio/${d.id}`, "#mesa .decision", "attached");
      const roto = async () => { if (/NaN|undefined|Infinity/.test(await p.locator("#mesa").innerHTML())) falla(p.donde, "muestra un valor roto"); };
      const mandos = () => p.locator("#mesa .decision").evaluate((e) => {
        for (const m of e.querySelectorAll("input")) for (const v of [m.max, m.min]) { m.value = v; m.dispatchEvent(new Event("input", { bubbles: true })); }
        for (const f of e.querySelectorAll(".fila")) { const l = [...f.children]; l.forEach((b) => b.click()); l[0].click(); }
      });
      if (await p.getByText("Promedio real").count()) falla(p.donde, "el valor real se ve antes de apostar");
      await mandos(); await roto(); await mide(p);
      if (d.apuesta.o) await p.locator(".apuesta .fila").first().locator("button").first().click(); else await p.locator(".cifra input").fill("3,5");
      await p.locator("[data-seguridad=seguro]").click();
      for (let i = 0; i < 40 && !(await p.locator("#despues").count()); i++) await p.locator("#mesa .figura > .fila button:visible, #mesa .caso button:enabled").last().click();
      if (!(await p.locator("#despues").count())) return falla(p.donde, "no reveló el resultado");
      await mandos(); await roto(); await mide(p);
      if (fotos) await p.screenshot({ path: path.join(fotos, `lab-${d.id}-${tel ? "tel" : "esc"}.png`), fullPage: true });
      await p.locator("#frase").fill("Porque el azar se compensa.");
      await p.getByText("Guardar y comparar").click();
      await p.getByText("Resolverlo ahora").click();
      if (d.gemelo.respuesta) { await p.locator(".resp input").fill(String(d.gemelo.respuesta.valor)); await p.locator(".resp button:not(.dos)").click(); if ((await p.locator(".dicho b").innerText()) !== "Correcto") falla(p.donde, "no acepta la respuesta del gemelo"); }
      await mide(p);
    });
  }
  const cola = trabajos.flatMap((t) => [[t, false], [t, true]]);
  await Promise.all([...Array(Math.min(4, os.cpus().length))].map(async () => {
    const esc = await pagina(b, { viewport: { width: 1440, height: 932 } }), tel = await pagina(b, { viewport: { width: 390, height: 844 }, colorScheme: "dark", hasTouch: true });
    for (let t; (t = cola.shift()); ) { const p = t[1] ? tel : esc; try { await t[0](p, t[1]); } catch (e) { falla(p.donde, e.message.split("\n")[0]); } }
  }));
  console.log(`${van.length} fichas, ${trabajos.length} pantallas por dos aparatos: ${fallas.length ? `${fallas.length} fallas` : "sin fallas"}`);
} finally {
  await b?.close();
  sirven.forEach((x) => x.kill());
  fs.rmSync(tmp, { recursive: true, force: true });
}
process.exitCode = fallas.length ? 1 : 0;

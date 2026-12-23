// Recorre los tres prototipos ya construidos: cada paso, cada mando, en PC, iPad y teléfono, de día y de noche.
// Uso: node docs/investigacion/prototipos/revisar.cjs [carpeta para fotos]
const path = require("node:path");
const { pathToFileURL } = require("node:url");
const { chromium } = require("playwright");

const pagina = pathToFileURL(path.resolve(__dirname, "../../../out/prototipos/index.html")).href, fotos = process.argv[2];
let mal = 0;
const falla = (...x) => { mal++; console.log("FALLA", ...x); };

const mide = (p) => p.evaluate(() => {
  const o = [];
  if (document.documentElement.scrollWidth > innerWidth) o.push("la página se desborda");
  if (/NaN|undefined|Infinity|width="-/.test(document.querySelector("main").innerHTML)) o.push("valor roto");
  for (const s of document.querySelectorAll("svg.lienzo")) {
    const c = s.getBoundingClientRect(), l = [...s.querySelectorAll("text")].map((t) => [t.textContent, t.getBoundingClientRect()]);
    l.forEach(([t, a], i) => {
      if (a.left < c.left - 3 || a.right > c.right + 3) o.push(`cortado: ${t}`);
      for (const [u, d] of l.slice(i + 1)) if (a.left < d.right - 2 && d.left < a.right - 2 && a.top < d.bottom - 6 && d.top < a.bottom - 6) o.push(`se pisan: ${t} / ${u}`);
    });
  }
  return [...new Set(o)];
});

async function recorre(b, [width, height, colorScheme]) {
  const p = await b.newPage({ viewport: { width, height }, colorScheme, reducedMotion: "reduce" });
  p.on("console", (m) => m.type() === "error" && falla(m.text()));
  p.on("pageerror", (e) => falla(e.message));
  await p.goto(pagina);
  await p.evaluate(() => document.fonts.ready);
  const recs = await p.$$(".rec");
  const toca = (r, texto) => r.$$eval("button", (l, t) => l.find((x) => x.textContent === t).click(), texto);
  const pasos = async (r, donde) => {
    const n = await r.$$eval(".rec-pasos button", (l) => l.length);
    for (let k = 0; k < n; k++) { await r.$$eval(".rec-pasos button", (l, i) => l[i].click(), k); for (const x of await mide(p)) falla(width, colorScheme, donde, `paso ${k + 1}`, x); }
  };
  for (const v of ["4", "9", "25"]) { await toca(recs[0], v); await pasos(recs[0], `promedio con ${v}`); }
  await toca(recs[0], "Sortear otros hogares"); await pasos(recs[0], "otros hogares");
  for (const v of ["Uno sube y el otro baja", "Sin relación", "Suben juntos"]) { await toca(recs[1], v); await pasos(recs[1], v); }
  for (const ro of ["0", "0.1", "0.6", "1", "0.25"]) {
    await recs[2].$eval(".regla input", (e, v) => { e.value = v; e.dispatchEvent(new Event("input")); }, ro);
    for (const v of ["1", "2", "3", "6", "12", "4"]) { await toca(recs[2], v); await pasos(recs[2], `b = ${v}, rho = ${ro}`); }
  }
  // El avance entero, arrastrando el mando
  for (const r of recs) if (await r.$eval(".avance input", (e) => { let roto = false; for (let v = 0; v <= Number(e.max); v += 0.13) { e.value = v; e.dispatchEvent(new Event("input")); roto ||= /NaN|Infinity|width="-/.test(e.closest(".rec").innerHTML); } return roto; })) falla(width, "valor roto a medio camino");
  if (fotos) await p.screenshot({ path: path.join(fotos, `${width}-${colorScheme}.png`), fullPage: true });
  await p.close();
}

(async () => {
  const b = await chromium.launch();
  await Promise.all([[1360, 900, "light"], [1360, 900, "dark"], [820, 1180, "light"], [390, 844, "light"], [390, 844, "dark"]].map((x) => recorre(b, x)));
  // Teclado, arrastre y movimiento de verdad
  const p = await b.newPage({ viewport: { width: 1360, height: 900 } });
  await p.goto(pagina);
  const recs = await p.$$(".rec"), avance = (r) => r.$eval(".avance input", (e) => Number(e.value)), igual = (a, c, q) => { if (a !== c) falla(q, a, "y se esperaba", c); };
  await recs[1].$eval('[data-asa="4"]', (e) => e.focus()); await p.keyboard.press("ArrowDown");
  igual(await recs[1].$eval('[data-asa="4"]', (e) => /gasto (\d+)/.exec(e.getAttribute("aria-label"))[1]), "8", "mover con teclado");
  const c = await (await recs[1].$('[data-asa="0"]')).boundingBox();
  await p.mouse.move(c.x + 22, c.y + 22); await p.mouse.down(); await p.mouse.move(c.x + 160, c.y - 90, { steps: 5 }); await p.mouse.up();
  if ((await recs[1].$eval('[data-asa="0"]', (e) => e.getAttribute("aria-label"))).includes("ingreso 2, gasto 3")) falla("el punto no se arrastra");
  await recs[2].$eval(".avance input", (e) => e.focus()); await p.keyboard.press("ArrowRight"); igual(await avance(recs[2]), 1, "avance con teclado");
  await recs[2].$$eval(".avance button", (l) => l[0].click()); await p.waitForTimeout(600);
  const medio = await avance(recs[2]); if (!(medio > 1 && medio < 2)) falla("no se ve el movimiento", medio);
  await p.waitForTimeout(1600); igual(await avance(recs[2]), 2, "fin del movimiento");
  await recs[0].$eval("[data-parte=S]", (e) => e.click()); igual(await avance(recs[0]), 0, "tocar la fórmula");
  if (fotos) for (const [i, v] of [[0, 0.5], [0, 1.5], [0, 2.6], [0, 3.6], [1, 1.5], [1, 2.4], [1, 3.5], [2, 1.5], [2, 2.4]]) { await recs[i].$eval(".avance input", (e, x) => { e.value = x; e.dispatchEvent(new Event("input")); }, v); await (await recs[i].$("svg.lienzo")).screenshot({ path: path.join(fotos, `medio-${i}-${v}.png`) }); }
  await b.close();
  console.log(mal ? `${mal} fallas` : "Los tres prototipos pasan.");
  process.exitCode = mal ? 1 : 0;
})();

// Antes y después de la propuesta, sin tocar la app.
// Primero: npm run build && npx vite preview --port 4391
// node comparar.cjs mide [ancho]     mide los huecos de la entrada en todas las fichas
// node comparar.cjs fotos <carpeta>  guarda la ficha y la portada en cuatro tamaños
const { chromium } = require("playwright");
const fs = require("node:fs"), path = require("node:path");
const BASE = `http://127.0.0.1:${process.env.PORT || 4391}/#/`, css = fs.readFileSync(path.join(__dirname, "propuesta.css"), "utf8");
const [, , que, dato] = process.argv, fichas = fs.readdirSync(path.join(__dirname, "../../../contenido/fichas")).filter((x) => x.endsWith(".md")).map((x) => x.slice(0, -3));

/** Pone la propuesta. Si a la derecha de la figura sobra sitio, sube lo que quepa: primero la calculadora, después la fórmula. */
async function propone(p) {
  await p.addStyleTag({ content: css });
  await p.evaluate(async () => {
    const f = document.querySelector(".fic"), t = f?.querySelector(".txt"), g = f?.querySelector(":scope>.escena>.figura"); if (!t || !g || innerWidth < 961) return;
    const pausa = () => new Promise((r) => setTimeout(r, 120)), pone = (l) => { if (l.length) f.dataset.sube = l.join(" "); else delete f.dataset.sube; };
    await document.fonts.ready; await pausa();
    let sube = [];
    for (const parte of ["calc", "formula"]) {
      if (!t.querySelector(`:scope>.${parte}`)) continue;
      pone([...sube, parte]); await pausa();
      // Cabe si la figura todavía ocupa casi todo el alto del panel.
      if (g.parentElement.clientHeight - 64 - g.offsetHeight <= 48) sube = [...sube, parte]; else pone(sube);
    }
  });
}
async function abre(p, ruta, propuesta) {
  await p.goto("about:blank"); await p.goto(BASE + ruta);
  if (ruta.startsWith("ficha")) { await p.waitForSelector(".salta"); if (await p.$(".fic>.escena")) await p.waitForSelector(".fic>.escena>.figura>*"); }
  if (propuesta) await propone(p);
  await p.waitForTimeout(300);
}
const mira = () => {
  const caja = (e) => e.getBoundingClientRect(), f = document.querySelector(".fic"), g = f.querySelector(":scope>.escena>.figura"), t = f.querySelector(".txt");
  const izq = g ? caja(g.parentElement).height - 64 - caja(g).height : 0, hijos = [...t.children].map(caja).filter((c) => c.height), arriba = g ? hijos.filter((c) => c.left >= caja(g.parentElement).right - 1 && c.top < caja(g.parentElement).bottom).sort((a, b) => a.top - b.top) : [];
  let der = 0; arriba.forEach((c, i) => { if (i) der = Math.max(der, c.top - Math.max(...arriba.slice(0, i).map((x) => x.bottom)) - 32); });
  if (g && arriba.length) der = Math.max(der, caja(g.parentElement).bottom - Math.max(...arriba.map((c) => c.bottom)) - 48);
  return { figura: Boolean(g), izq: Math.max(0, izq), der, numeradas: document.querySelectorAll("nota-formula.numerada").length, notas: document.querySelectorAll("nota-formula").length, desborda: document.documentElement.scrollWidth > innerWidth, alta: "sube" in f.dataset };
};
(async () => {
  const b = await chromium.launch();
  if (que === "mide") {
    const cola = fichas.flatMap((id) => [[id, 0], [id, 1]]), sale = [{}, {}];
    await Promise.all([1, 2, 3, 4].map(async () => { const p = await b.newPage({ viewport: { width: Number(dato) || 1440, height: 900 } }); for (let x; (x = cola.shift());) { await abre(p, `ficha/${x[0]}`, x[1]); sale[x[1]][x[0]] = await p.evaluate(mira); } }));
    sale.forEach((s, k) => {
      const v = Object.entries(s), f = v.filter(([, x]) => x.figura), media = (c) => Math.round(f.reduce((a, [, x]) => a + x[c], 0) / f.length);
      console.log(k ? "propuesta" : "hoy", { fichas: v.length, conFigura: f.length, huecoBajoLaFigura: media("izq"), masDe150: f.filter(([, x]) => x.izq > 150).length, huecoEnElTexto: media("der"), textoMasDe150: f.filter(([, x]) => x.der > 150).length, desbordan: v.filter(([, x]) => x.desborda).length, conAlgoArriba: v.filter(([, x]) => x.alta).length, formulas: v.reduce((a, [, x]) => a + x.notas, 0), sinFlechas: v.filter(([, x]) => x.numeradas).map(([i, x]) => `${i} ${x.numeradas}`).join(", ") });
      console.log("  peores:", f.sort(([, a], [, c]) => Math.max(c.izq, c.der) - Math.max(a.izq, a.der)).slice(0, 8).map(([i, x]) => `${i} ${Math.round(x.izq)}/${Math.round(x.der)}`).join(", "));
    });
  } else {
    fs.mkdirSync(dato, { recursive: true });
    const tam = { escritorio: [1440, 900], mediana: [1100, 760], ipad: [820, 1180], telefono: [390, 844] };
    await Promise.all([0, 1].flatMap((k) => Object.entries(tam).map(async ([t, [width, height]]) => {
      const c = await b.newContext({ viewport: { width, height }, deviceScaleFactor: 2 }), p = await c.newPage();
      for (const [n, ruta] of [["portada", ""], ["ficha", "ficha/varianzas"], ["error-estandar", "ficha/error-estandar"]]) {
        await abre(p, ruta, k); await p.waitForTimeout(700); const f = path.join(dato, `${n}-${t}-${k ? "despues" : "antes"}`);
        await p.screenshot({ path: `${f}.png` }); if (t === "escritorio") await p.screenshot({ path: `${f}-entera.png`, fullPage: true });
      }
    })));
  }
  await b.close();
})();

// Mide la fluidez en Chromium: abrir, pasar de ficha, volver, buscar, desplazarse y mover las figuras.
// Escritorio a velocidad normal y teléfono con el procesador cuatro veces más lento.
// Uso: npm run build && node scripts/qa/fluidez.mjs [--dist=carpeta] [--json=archivo] [--aparato=telefono] [--figuras]
// Con --figuras mide solo las figuras, en el teléfono y repartidas entre tres ventanas.
import { spawn } from "node:child_process";
import fs from "node:fs";
import { createRequire } from "node:module";
import os from "node:os";
import path from "node:path";

const { chromium } = createRequire(import.meta.url)("playwright");
const op = (n) => process.argv.find((a) => a.startsWith(`--${n}=`))?.slice(n.length + 3);
const raiz = path.resolve(import.meta.dirname, "../.."), port = Number(op("puerto") ?? 5391), url = `http://127.0.0.1:${port}/`, dist = path.resolve(op("dist") ?? path.join(raiz, "dist"));
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "alejandria-fluidez-"));
const sirve = spawn(process.execPath, ["node_modules/vite/bin/vite.js", "preview", "--outDir", dist], { cwd: raiz, env: { ...process.env, PORT: String(port), ALEJANDRIA_CARPETA: path.join(tmp, "c"), ALEJANDRIA_ESPEJO: path.join(tmp, "e") }, stdio: ["ignore", "ignore", "inherit"] });
const mediana = (l) => [...l].sort((a, b) => a - b)[Math.floor(l.length / 2)], r = (x) => Math.round(x * 10) / 10, VECES = 5;
const APARATOS = { escritorio: [{ viewport: { width: 1440, height: 932 } }, 1], telefono: [{ viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, hasTouch: true, isMobile: true }, 4] };
const FICHAS = ["error-estandar", "varianzas", "sorteo", "recta"], CAP = { "error-estandar": 1, varianzas: 1, sorteo: 3, recta: 11 };

/** Se instala antes que la app: saltos de la página y tareas largas, con su hora. */
const espia = () => {
  window.__m = { saltos: [], largas: [], lcp: 0 };
  new PerformanceObserver((l) => l.getEntries().forEach((e) => { if (!e.hadRecentInput) __m.saltos.push([e.startTime, e.value]); })).observe({ type: "layout-shift", buffered: true });
  new PerformanceObserver((l) => l.getEntries().forEach((e) => __m.largas.push([e.startTime, e.duration]))).observe({ type: "longtask", buffered: true });
  new PerformanceObserver((l) => l.getEntries().forEach((e) => { __m.lcp = e.startTime; })).observe({ type: "largest-contentful-paint", buffered: true });
};
const calma = (p) => p.evaluate(() => new Promise((s) => { let t = performance.now(); const o = new MutationObserver(() => { t = performance.now(); }); o.observe(document.body, { subtree: true, childList: true, attributes: true }); const f = () => (performance.now() - t > 400 ? (o.disconnect(), s()) : setTimeout(f, 50)); f(); }));

const figuras = process.argv.includes("--figuras"), sale = {};
let b;
try {
  for (let i = 0; ; i++) { try { await fetch(url); break; } catch { if (i > 80) throw new Error("no abrió el servidor"); await new Promise((s) => setTimeout(s, 100)); } }
  b = await chromium.launch();
  const partes = figuras ? 3 : 1;
  await Promise.all(Object.entries(APARATOS).filter(([a]) => !op("aparato") || a === op("aparato")).filter(([a]) => !figuras || op("aparato") || a === "telefono").flatMap(([a, x]) => [...Array(partes).keys()].map((n) => [a, x, n])).map(async ([aparato, [opc, freno], parte]) => {
    const m = (sale[aparato] ??= {}), nueva = async () => { const c = await b.newContext(opc), p = await c.newPage(), cdp = await c.newCDPSession(p); await p.addInitScript(espia); await cdp.send("Emulation.setCPUThrottlingRate", { rate: freno }); await cdp.send("Performance.enable"); return { c, p, cdp }; };
    const gasto = async (cdp) => Object.fromEntries((await cdp.send("Performance.getMetrics")).metrics.map((x) => [x.name, x.value * 1000]));

    const { c, p, cdp } = await nueva();
    if (!figuras) {
    // 1. Abrir en frío la portada y una ficha.
    for (const [n, ruta, espera] of [["portada", "/", ".port h1"], ["ficha", "/ficha/error-estandar", "[data-ficha]"]]) {
      const l = [];
      for (let i = 0; i < VECES; i++) {
        const { c, p } = await nueva();
        await p.goto(`${url}#${ruta}`); await p.waitForSelector(espera); await calma(p);
        l.push(await p.evaluate(() => { const q = performance.getEntriesByType("resource"); return { pintura: performance.getEntriesByName("first-contentful-paint")[0].startTime, principal: __m.lcp, trabado: __m.largas.reduce((s, [, d]) => s + Math.max(0, d - 50), 0), salto: __m.saltos.reduce((s, [, v]) => s + v, 0), kb: q.reduce((s, x) => s + x.decodedBodySize, 0) / 1024 }; }));
        await c.close();
      }
      m[`abrir ${n}`] = Object.fromEntries(Object.keys(l[0]).map((k) => [k, k === "salto" ? Math.round(mediana(l.map((x) => x[k])) * 1000) / 1000 : r(mediana(l.map((x) => x[k])))]));
    }

    // 2. Del capítulo a la ficha y de vuelta.
    m["pasar a ficha"] = {};
    for (const id of FICHAS) {
      const l = [];
      for (let i = 0; i < 3; i++) {
        await p.goto("about:blank"); await p.goto(`${url}#/capitulo/${CAP[id]}`); await p.waitForSelector("[data-capitulo]"); await calma(p);
        const y0 = await p.evaluate((id) => { const a = [...document.querySelectorAll(`main a[href="#/ficha/${id}"]`)].at(-1); a.scrollIntoView({ block: "center" }); return scrollY; }, id);
        await calma(p);
        const x = await p.evaluate((id) => new Promise((s) => {
          const t0 = performance.now(); let vacia = 0, u = t0;
          [...document.querySelectorAll(`main a[href="#/ficha/${id}"]`)].at(-1).click();
          const f = () => { const t = performance.now(); if (document.querySelector(`[data-ficha="${id}"]`)) requestAnimationFrame(() => s({ lista: performance.now() - t0, vacia, t0 })); else { if (/Abriendo la ficha/.test(document.querySelector("main").innerText)) vacia += t - u; u = t; requestAnimationFrame(f); } };
          requestAnimationFrame(f);
        }), id);
        await calma(p);
        const q = await p.evaluate((t0) => ({ peor: Math.max(0, ...__m.largas.filter(([t]) => t >= t0 - 5).map(([, d]) => d)), salto: __m.saltos.filter(([t]) => t >= t0).reduce((s, [, v]) => s + v, 0) }), x.t0);
        await p.goBack(); await p.waitForSelector("[data-capitulo]"); await calma(p);
        l.push({ lista: x.lista, vacia: x.vacia, ...q, "se pierde al volver": Math.abs((await p.evaluate(() => scrollY)) - y0) });
      }
      m["pasar a ficha"][id] = Object.fromEntries(Object.keys(l[0]).map((k) => [k, k === "salto" ? Math.round(mediana(l.map((x) => x[k])) * 1000) / 1000 : r(mediana(l.map((x) => x[k])))]));
    }

    // 3. Buscar: abrir el cuadro y cada letra.
    await p.goto("about:blank"); await p.goto(url); await p.waitForSelector(".port h1"); await calma(p);
    const pinta = (f, a) => p.evaluate(([f, a]) => new Promise((s) => { const t = performance.now(); new Function("a", f)(a); requestAnimationFrame(() => { const c = new MessageChannel(); c.port1.onmessage = () => s(performance.now() - t); c.port2.postMessage(0); }); }), [f, a]);
    const recien = await pinta("document.querySelector('.buscar-b').click()"); await p.keyboard.press("Escape"); await p.reload(); await p.waitForSelector(".port h1"); await p.waitForTimeout(4000);
    const abrir = await pinta("document.querySelector('.buscar-b').click()"), teclas = [];
    await calma(p);
    const frase = "cuanta gente encuesto";
    for (let i = 1; i <= frase.length; i++) { teclas.push(await pinta("const e=document.querySelector('.buscador input');Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set.call(e,a);e.dispatchEvent(new Event('input',{bubbles:true}))", frase.slice(0, i))); await p.waitForTimeout(60); }
    m.buscar = { "abrir recién entrando": r(recien), abrir: r(abrir), "letra típica": r(mediana(teclas)), "peor letra": r(Math.max(...teclas)) };

    // 4. Recorrer una ficha de arriba abajo: trabajo por cuadro.
    m.recorrer = {};
    for (const id of FICHAS) {
      await p.goto("about:blank"); await p.goto(`${url}#/ficha/${id}`); await p.waitForSelector("[data-ficha]"); await calma(p);
      const g0 = await gasto(cdp);
      const x = await p.evaluate(() => new Promise((s) => { const d = [], n0 = __m.largas.length; let u = performance.now(); const f = (t) => { d.push(t - u); u = t; scrollBy(0, 120); if (scrollY + innerHeight < document.documentElement.scrollHeight - 2) requestAnimationFrame(f); else setTimeout(() => s({ cuadros: d.length, lentos: d.slice(2).filter((x) => x > 34).length, peor: Math.max(...d.slice(2)), largas: __m.largas.length - n0, nodos: document.querySelectorAll("*").length }), 100); }; requestAnimationFrame(f); }));
      const g1 = await gasto(cdp);
      m.recorrer[id] = { ...x, peor: r(x.peor), "trabajo por cuadro": r((g1.TaskDuration - g0.TaskDuration) / x.cuadros) };
    }

    }

    // 5. Cada figura: lo que tarda en responder a un mando, un botón o un giro.
    if (figuras) {
      const F = (m.figuras ??= {}), ids = (await p.goto(url), await p.waitForSelector(".port h1"), await p.evaluate(async () => { location.hash = "/indice"; await new Promise((s) => setTimeout(s, 500)); [...document.querySelectorAll("main button")].find((x) => x.textContent === "Capítulos").click(); await new Promise((s) => setTimeout(s, 500)); return [...document.querySelectorAll('main a[href^="#/ficha/"]')].map((a) => a.getAttribute("href").slice(8)); }));
      for (const id of [...new Set(ids)].filter((_, i) => i % partes === parte)) {
        await p.goto(`${url}#/ficha/${id}`); await p.waitForSelector(`[data-ficha="${id}"]`).catch(() => {}); await calma(p);
        for (const f of await p.$$("[data-figura]")) {
          const x = await f.evaluate(async (e) => {
            const cuadro = (h) => new Promise((s) => requestAnimationFrame(() => { const t = performance.now(); h(); requestAnimationFrame(() => { const c = new MessageChannel(); c.port1.onmessage = () => s(performance.now() - t); c.port2.postMessage(0); }); })), hecho = (h) => { const t = performance.now(); h(); e.getBoundingClientRect(); return performance.now() - t; };
            e.scrollIntoView({ block: "center" });
            const l = { mando: 0, boton: 0, giro: 0, nodos: 0 };
            for (const i of e.querySelectorAll("input[type=range]")) for (let k = 0; k <= 6; k++) { l.mando = Math.max(l.mando, hecho(() => { i.value = Number(i.min) + ((Number(i.max) - Number(i.min)) * k) / 6; i.dispatchEvent(new Event("input", { bubbles: true })); })); await cuadro(() => {}); }
            for (let i = 0; i < e.querySelectorAll("button").length; i++) { l.boton = Math.max(l.boton, hecho(() => e.querySelectorAll("button")[i]?.click())); await new Promise((s) => setTimeout(s, 30)); }
            for (const t of e.querySelectorAll(".tirar")) for (let k = 0; k < 5; k++) l.giro = Math.max(l.giro, hecho(() => t.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowLeft", bubbles: true })))); 
            l.nodos = e.querySelectorAll("*").length;
            return l;
          });
          F[`${id}/${await f.getAttribute("data-figura")}`] = Object.fromEntries(Object.entries(x).map(([k, v]) => [k, r(v)]));
        }
      }
    }
    await c.close();
  }));
} finally { await b?.close(); sirve.kill(); fs.rmSync(tmp, { recursive: true, force: true }); }
if (op("json")) fs.writeFileSync(op("json"), JSON.stringify(sale, null, 1));
for (const [a, m] of Object.entries(sale)) {
  console.log(`\n${a}`);
  for (const [k, v] of Object.entries(m)) if (k === "figuras") { console.log("figuras más lentas"); console.table(Object.fromEntries(Object.entries(v).sort(([, x], [, y]) => Math.max(y.mando, y.boton, y.giro) - Math.max(x.mando, x.boton, x.giro)).slice(0, 15))); } else { console.log(k); console.table(Object.values(v).every((x) => typeof x === "object") ? v : [v]); }
}

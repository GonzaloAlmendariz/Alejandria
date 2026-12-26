// Mira cada nota a mano: que su flecha no pase por encima de un texto, y que la nota no quede encima de otro.
// Abre fichas, capítulos, guías, historias, dinámicas y la guía de diseño en computadora, iPad y teléfono, y en cada figura prueba los mandos en sus extremos y todos los botones.
// Uso: npm run qa:flechas  |  node scripts/qa/flechas.mjs --solo=cap01 (o el id de una ficha)  |  --ancho=1440  |  --rutas=/ficha/a,/capitulo/1  |  --json=archivo
import { spawn } from "node:child_process";
import fs from "node:fs";
import { createRequire } from "node:module";
import os from "node:os";
import path from "node:path";
import { todo } from "../contenido.mjs";

const { chromium } = createRequire(import.meta.url)("playwright");
const raiz = path.resolve(import.meta.dirname, "../.."), port = Number(process.env.PORT) || 5490, url = `http://127.0.0.1:${port}/`;
const pide = (n) => process.argv.find((a) => a.startsWith(`--${n}=`))?.slice(n.length + 3), solo = pide("solo"), json = pide("json");
const anchos = pide("ancho") ? [Number(pide("ancho"))] : [1440, 820, 390];
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "alejandria-flechas-"));
const sirve = spawn(process.execPath, ["node_modules/vite/bin/vite.js", "preview", "--bypass-lock"], { cwd: raiz, env: { ...process.env, PORT: String(port), ALEJANDRIA_CARPETA: path.join(tmp, "c"), ALEJANDRIA_ESPEJO: path.join(tmp, "e") }, stdio: ["ignore", "ignore", "inherit"] });
const { fichas, capitulos, guias, historias, dinamicas } = todo(raiz), nn = (n) => `cap${String(n).padStart(2, "0")}`;
const rutas = pide("rutas")?.split(",") ?? [
  ...fichas.filter((f) => !solo || f.id === solo || nn(f.cap) === solo).map((f) => `/ficha/${f.id}`),
  ...capitulos.filter((c) => !solo || nn(c.n) === solo).map((c) => `/capitulo/${c.n}`),
  ...(!solo || solo === "comunes" ? ["/", "/diseno", "/formulario", ...guias.map((g) => `/guia/${g.id}`), ...historias.map((h) => `/historia/${h.id}`), ...dinamicas.map((d) => `/laboratorio/${d.id}`)] : []),
];

/** Corre en la página: deja en `window` lo que mide y mueve cada figura. */
function prepara() {
  // La letra ocupa menos que su caja: se recorta arriba y abajo para contar solo lo que se ve.
  const tapado = (e) => { for (; e && !e.matches("svg,nota-formula"); e = e.parentElement) if (getComputedStyle(e).clipPath.startsWith("inset")) return true; return false; }; // lo que solo oye un lector de pantalla
  const cajas = (e) => { const r = document.createRange(), l = [], w = document.createTreeWalker(e, NodeFilter.SHOW_TEXT);
    while (w.nextNode()) { const n = w.currentNode; if (!n.textContent.replace(/\u200b/g, "").trim() || n.parentElement.closest(".katex-mathml") || tapado(n.parentElement)) continue; r.selectNodeContents(n); for (const q of r.getClientRects()) if (q.width > 1) l.push({ x: q.left, r: q.right, y: q.top + q.height * 0.24, b: q.bottom - q.height * 0.24, t: n.textContent.trim(), e }); }
    return l; };
  const visible = (e) => e.checkVisibility({ opacityProperty: true, visibilityProperty: true });
  const puntos = (p) => { const n = p.getAttribute("d").match(/-?[\d.]+(?:e-?\d+)?/g).map(Number), m = p.getScreenCTM(), l = []; // M x y Q cx cy x y
    const N = Math.max(12, Math.ceil((Math.hypot(n[2] - n[0], n[3] - n[1]) + Math.hypot(n[4] - n[2], n[5] - n[3])) / 4));
    for (let i = 0; i <= N; i++) { const u = i / N, v = 1 - u, x = v * v * n[0] + 2 * u * v * n[2] + u * u * n[4], y = v * v * n[1] + 2 * u * v * n[3] + u * u * n[5]; l.push([m.a * x + m.c * y + m.e, m.b * x + m.d * y + m.f]); }
    return l; };
  const cruza = (P, c) => P.filter(([x, y]) => x > c.x + 1 && x < c.r - 1 && y > c.y && y < c.b).length;
  window.miraFlechas = (raiz) => {
    const mal = new Set();
    for (const s of raiz.matches("svg.lienzo") ? [raiz] : raiz.querySelectorAll("svg.lienzo")) {
      const F = [...s.querySelectorAll(".flechita")].filter(visible), N = [...s.querySelectorAll("text.mano")].filter(visible);
      if (!F.length && !N.length) continue;
      const T = [...s.querySelectorAll("text")].filter(visible).flatMap(cajas), marco = s.getBoundingClientRect();
      for (const f of F) { const P = puntos(f); for (const c of T) if (cruza(P, c)) mal.add(`una flecha tacha "${c.t}"`); if (P.some(([x, y]) => x < marco.left - 12 || x > marco.right + 12 || y < marco.top - 12 || y > marco.bottom + 12)) { let a = f.previousElementSibling; mal.add(`la flecha de "${a?.textContent}" se sale del dibujo`); } }
      const M = T.filter((c) => c.e.matches(".mano"));
      for (const a of M) for (const c of T) if (c.e !== a.e && (!c.e.matches(".mano") || a.t < c.t) && Math.min(a.r, c.r) - Math.max(a.x, c.x) > 2 && Math.min(a.b, c.b) - Math.max(a.y, c.y) > 1) mal.add(`la nota "${a.t}" pisa "${c.t}"`);
    }
    for (const n of raiz.matches("nota-formula") ? [raiz] : raiz.querySelectorAll("nota-formula.flechas")) {
      const T = [...cajas(n.querySelector(".anota-ec")), ...[...n.querySelectorAll(".anota-notas>li,.anota-lee")].flatMap(cajas)];
      for (const f of n.querySelectorAll(":scope>svg .flechita")) { const P = puntos(f); for (const c of T) if (cruza(P, c) > 1) mal.add(`en la fórmula, una flecha tacha "${c.t.slice(0, 40)}" (${n.querySelector(".anota-notas").textContent.slice(0, 40)})`); }
    }
    return [...mal];
  };
  window.mueveFiguras = async () => {
    const mal = [], anota = (donde, cuando, l) => { for (const x of l) if (!mal.some((m) => m.donde === donde && m.que === x)) mal.push({ donde, cuando, que: x }); };
    anota("página", "al abrir", window.miraFlechas(document.querySelector("main")));
    const cuadro = () => new Promise((s) => requestAnimationFrame(s));
    for (const f of document.querySelectorAll("[data-figura]")) {
      const nombre = f.dataset.figura, mira = (cuando) => anota(nombre, cuando, window.miraFlechas(f));
      for (let i = 0; i < 40 && !f.childElementCount; i++) await cuadro();
      mira("al abrir");
      const mandos = (cuando) => { for (const i of f.querySelectorAll("input[type=range]")) { const antes = i.value, q = i.closest(".regla")?.querySelector("span")?.textContent ?? "mando"; for (const v of [i.min, i.max, (Number(i.min) + Number(i.max)) / 2, (3 * Number(i.min) + Number(i.max)) / 4, antes]) { i.value = v; i.dispatchEvent(new Event("input", { bubbles: true })); mira(`${cuando}con ${q} en ${v}`); } } };
      mandos("");
      const n = f.querySelectorAll("button").length;
      for (let i = 0; i < n; i++) { const b = f.querySelectorAll("button")[i]; if (!b || b.disabled || /Reiniciar|Copiar/.test(b.textContent)) continue; const t = b.textContent; b.click(); mira(`tras "${t}"`); await cuadro(); mira(`tras "${t}"`); if (f.querySelectorAll("button").length > n + 20) break; if (i < 6) mandos(`tras "${t}", `); }
    }
    return mal;
  };
}

const fallas = [];
let b;
try {
  for (let i = 0; ; i++) { try { await fetch(url); break; } catch { if (i > 80) throw new Error("no abrió el servidor"); await new Promise((s) => setTimeout(s, 100)); } }
  b = await chromium.launch();
  const cola = anchos.flatMap((w) => rutas.map((r) => [w, r])), total = cola.length;
  await Promise.all([...Array(Math.max(2, Math.min(6, os.cpus().length + 1)))].map(async () => {
    let p, w0;
    for (let t; (t = cola.shift()); ) {
      const [w, r] = t;
      try {
        if (w !== w0) { await p?.context().close(); const c = await b.newContext({ viewport: { width: w, height: w < 500 ? 844 : 1000 }, reducedMotion: "reduce", hasTouch: w < 900 }); p = await c.newPage(); p.setDefaultTimeout(8000); await p.addInitScript(prepara); await p.goto(`${url}#/ajustes`); await p.waitForSelector("main h1"); await p.addStyleTag({ content: "*{content-visibility:visible!important}" }); w0 = w; }
        await p.evaluate((r) => { location.hash = r; }, r);
        await p.waitForSelector(r.startsWith("/ficha/") ? `[data-ficha="${r.slice(7)}"]` : r.startsWith("/capitulo/") ? `[data-capitulo="${r.slice(10)}"]` : "main h1", { state: "attached" });
        await p.waitForFunction(() => !document.querySelector("[data-por-partes]") && [...document.querySelectorAll("nota-formula")].every((n) => !n.clientWidth || n.matches(".flechas,.numerada")));
        await p.evaluate(() => document.fonts.ready.then(() => new Promise((s) => requestAnimationFrame(() => requestAnimationFrame(s)))));
        for (const m of await p.evaluate(() => window.mueveFiguras())) fallas.push({ ruta: r, ancho: w, ...m });
      } catch (e) { fallas.push({ ruta: r, ancho: w, donde: "página", cuando: "", que: `no se pudo mirar: ${e.message.split("\n")[0]}` }); w0 = 0; }
    }
  }));
  for (const f of fallas) console.log(`  FALLA ${f.ruta} a ${f.ancho}, ${f.donde}, ${f.cuando}: ${f.que}`);
  console.log(fallas.length ? `${fallas.length} fallas en ${total} vistas.` : `Ninguna flecha tacha un texto en ${total} vistas.`);
  console.log(`${Math.round(performance.now() / 1000)} segundos.`);
  if (json) fs.writeFileSync(json, JSON.stringify(fallas));
  process.exitCode = fallas.length ? 1 : 0;
} finally { await b?.close(); sirve.kill(); fs.rmSync(tmp, { recursive: true, force: true }); }

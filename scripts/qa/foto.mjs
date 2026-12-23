// node scripts/qa/foto.mjs <salida.png> <ruta> [ancho] [tema] [entera]
import { createRequire } from "node:module";
const { chromium } = createRequire(import.meta.url)("playwright");
const [, , salida, ruta, ancho = "1440", tema = "light", entera] = process.argv;
const b = await chromium.launch(), p = await b.newPage({ viewport: { width: Number(ancho), height: Number(ancho) < 600 ? 844 : 932 }, colorScheme: tema });
p.on("console", (m) => m.type() === "error" && console.log("consola:", m.text())); p.on("pageerror", (e) => console.log("error:", e.message));
await p.goto(`http://127.0.0.1:${process.env.PORT || 5310}/#${ruta}`); await p.waitForTimeout(900);
if (/^\d+$/.test(entera ?? "")) { await p.evaluate((y) => scrollTo(0, y), Number(entera)); await p.waitForTimeout(400); }
await p.screenshot({ path: salida, fullPage: entera === "1" });
console.log(await p.evaluate(() => [document.documentElement.scrollWidth, innerWidth, document.documentElement.scrollHeight]));
await b.close();

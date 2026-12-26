// Recorre en Chromium lo que una persona escribe y espera que se conserve: respuestas, calculadoras, textos para copiar, notas, repaso y búsquedas.
// Usa una carpeta temporal. Necesita `npm run build` antes.
import { spawn } from "node:child_process";
import assert from "node:assert/strict";
import fs from "node:fs";
import { createRequire } from "node:module";
import os from "node:os";
import path from "node:path";

const { chromium } = createRequire(import.meta.url)("playwright");
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "alejandria-respuestas-")), carpeta = path.join(tmp, "carpeta"), port = Number(process.env.PORT ?? 5393), url = `http://127.0.0.1:${port}/`, fotos = process.argv[2];
const s = spawn(process.execPath, ["node_modules/vite/bin/vite.js", "preview"], { env: { ...process.env, PORT: String(port), ALEJANDRIA_CARPETA: carpeta, ALEJANDRIA_ESPEJO: path.join(tmp, "espejo") }, stdio: ["ignore", "ignore", "inherit"] });
for (let i = 0; i < 300; i += 1) { if (await fetch(url).then(() => true, () => false)) break; await new Promise((r) => setTimeout(r, 100)); }
const lineas = () => (fs.existsSync(carpeta) ? fs.readdirSync(carpeta).flatMap((a) => fs.readFileSync(path.join(carpeta, a), "utf8").trim().split("\n")).map((l) => JSON.parse(l)) : []);
const espera = async (f, que) => { for (let i = 0; i < 60; i += 1) { if (await f()) return; await new Promise((r) => setTimeout(r, 100)); } throw new Error(que); };
const b = await chromium.launch(), c = await b.newContext({ viewport: { width: 1280, height: 900 }, deviceScaleFactor: fotos ? 2 : 1 });
await c.grantPermissions(["clipboard-read", "clipboard-write"]);
let p = await c.newPage(), fallas = 0;
p.setDefaultTimeout(8000);
const va = async (ruta) => { await p.goto("about:blank"); await p.goto(`${url}#${ruta}`); await p.waitForSelector("main h1"); };
const paso = async (que, f) => { try { await f(); console.log(`bien: ${que}`); } catch (e) { fallas += 1; console.log(`FALLA: ${que}. ${String(e.message).split("\n")[0]}`); } finally { await p.unroute("**/api/avance"); } };
const problema = (n) => p.locator("#s-problemas .pro > li").nth(n - 1);
const responde = async (ficha, n, t) => { await va(`/ficha/${ficha}`); await problema(n).locator("input").fill(t); await problema(n).getByRole("button", { name: "Comprobar" }).click(); return problema(n).locator(".dicho b").first().innerText(); };
const foto = async (l, n) => { if (fotos) await l.screenshot({ path: path.join(fotos, `${n}.png`) }); };
/** En Estudiar, avanza hasta el paso con ese nombre. */
const hasta = async (t) => { for (let k = 0; k < 12 && !(await p.locator(".paso-actual").innerText()).endsWith(`: ${t}`); k++) await p.getByRole("button", { name: /^Seguir: / }).click(); assert.match(await p.locator(".paso-actual").innerText(), new RegExp(`: ${t}$`)); };
const campo = (t) => p.locator(".calc label", { hasText: t }).locator("input").first();

try {
  await paso("1. \"70.5 %\" es la respuesta cuando se pide un porcentaje", async () => assert.equal(await responde("poder", 1, "70.5 %"), "Correcto"));
  await paso("2. \"3,120\" es tres mil ciento veinte en un problema", async () => assert.equal(await responde("peso-idea", 1, "3,120"), "Correcto"));
  for (const t of ["1,200", "1.200"]) await paso(`2. una población de ${t} pide 292 personas`, async () => { await va("/ficha/cuanta-gente"); await campo("Población").fill(t); assert.equal(await p.locator(".calc .dato").innerText(), "292"); await foto(p.locator(".calc"), "calculadora-miles"); });
  await paso("2. la proporción 0.5 y la confianza 0.95 piden 385", async () => { await va("/ficha/cuanta-gente"); await campo("Proporción").fill("0.5"); await campo("Confianza").fill("0.95"); assert.equal(await p.locator(".calc .dato").innerText(), "385"); });
  await paso("3. el texto de la guía sigue a la calculadora", async () => {
    await va("/guia/cuanta-gente"); await campo("Margen").fill("3");
    await p.getByRole("button", { name: "Copiar el texto" }).click();
    await p.getByText("Copiado.").waitFor();
    const t = await p.evaluate(() => navigator.clipboard.readText());
    assert.match(t, /1549 entrevistas.*±3 puntos.*2384 viviendas/);
    await foto(p.locator(".pasos-guia"), "guia-texto");
  });
  await paso("4. una nota sin guardar sigue ahí al cambiar de paso y de ficha", async () => {
    await va("/ficha/error-estandar"); await p.locator(".notas textarea").fill("Nota a medias");
    await p.getByRole("button", { name: "Estudiar", exact: true }).click(); await p.locator(".opciones button").first().click();
    await hasta("Explicación propia"); const suya = p.getByRole("textbox", { name: "Explicación propia" });
    await suya.fill("Explicación a medias"); await p.getByText("Borrador guardado").waitFor(); await p.getByRole("button", { name: "Paso anterior" }).click();
    await p.getByRole("button", { name: /^Seguir: / }).click();
    assert.equal(await suya.inputValue(), "Explicación a medias");
    await p.evaluate(() => { location.hash = "/ficha/varianzas"; }); await p.locator("[data-ficha=varianzas]").waitFor();
    await va("/ficha/error-estandar"); assert.equal(await p.locator(".notas textarea").inputValue(), "Nota a medias");
    await p.getByText("Guardar la nota").click(); assert.equal(await p.locator(".notas textarea").inputValue(), "");
  });
  await paso("la explicación propia se compara con el modelo y se guarda", async () => {
    await va("/ficha/error-estandar/estudiar"); await p.getByRole("heading", { name: /Explicación propia$/ }).waitFor(); // Se retoma donde quedó.
    assert.equal(await p.locator(".explicacion h4", { hasText: "Modelo" }).count(), 0);
    await p.getByRole("button", { name: "Comparar con el modelo" }).click(); await p.locator(".explicacion h4", { hasText: "Modelo" }).waitFor(); await foto(p.locator(".explicacion"), "modelo");
    await p.getByRole("button", { name: "Guardar la explicación" }).click(); await p.getByText("Explicación guardada.").waitFor();
    await espera(() => lineas().some((e) => e.tipo === "nota" && e.clase === "explicacion" && e.texto === "Explicación a medias"), "no llegó a la carpeta");
  });
  await paso("Estudiar se retoma en el paso donde quedó y puede empezar de nuevo", async () => {
    await va("/ficha/agrupados/estudiar"); await p.locator(".opciones button").first().click(); await hasta("Problemas");
    await espera(() => lineas().some((e) => e.clave === "paso:agrupados" && /^\d\/\d\/problemas$/.test(e.valor)), "no se guardó el paso");
    await p.evaluate(() => sessionStorage.clear()); await va("/ficha/agrupados"); await p.getByRole("button", { name: "Seguir en Problemas" }).click();
    await p.getByText("Retomada donde quedó.").waitFor(); await p.getByRole("heading", { name: /: Problemas$/ }).waitFor(); await foto(p.locator("article"), "retomada");
    await p.getByRole("button", { name: "Empezar de nuevo" }).click(); await p.getByRole("heading", { name: /^Paso 1 de/ }).waitFor();
    assert.equal(await p.locator(".opciones button[disabled]").count(), 0);
  });
  await paso("Estudiar se retoma aunque el avance tarde en leerse", async () => {
    await va("/ficha/icc/estudiar"); await p.locator(".opciones button").first().click(); await hasta("Problemas");
    await espera(() => lineas().some((e) => e.clave === "paso:icc" && /problemas$/.test(e.valor)), "no se guardó el paso");
    const c = await p.context().browser().newContext(), q = await c.newPage(); // Sin nada en el navegador: el avance llega de la carpeta, un segundo después.
    await q.route("**/api/avance", async (r) => { await new Promise((s) => setTimeout(s, 1000)); await r.continue(); });
    await q.goto(`${url}#/ficha/icc/estudiar`); await q.locator(".paso-actual", { hasText: "Apuesta" }).waitFor(); await q.locator(".paso-actual", { hasText: "Problemas" }).waitFor({ timeout: 8000 }); await q.getByText("Retomada donde quedó.").waitFor({ timeout: 8000 }); await c.close();
  });
  await paso("el cierre cuenta los problemas, lleva al pendiente y muestra un error repetido", async () => {
    await responde("boot-no", 1, "80"); await responde("ficha-tecnica", 1, "5.33"); // El mismo error, falta la raíz, en dos fichas.
    await va("/ficha/ficha-tecnica/estudiar"); if (await p.locator(".opciones button:not([disabled])").count()) await p.locator(".opciones button").first().click();
    await hasta("Cierre"); await p.locator(".cierre").waitFor(); assert.match(await p.locator(".cierre").innerText(), /Problemas resueltos sin ayuda/); await foto(p.locator("article"), "cierre"); await p.getByText(/^Error repetido/).waitFor(); await p.getByRole("button", { name: "Quitar de la lista" }).click(); await p.getByText(/^Error repetido/).waitFor({ state: "detached" });
    await p.getByRole("button", { name: "Problema pendiente" }).click(); await p.getByRole("heading", { name: /: Problemas$/ }).waitFor();
  });
  await paso("un cálculo ajeno se revisa por líneas y dos errores ofrecen una ficha previa", async () => {
    await va("/ficha/estratos"); const ajeno = p.locator("#s-problemas .pro > li").filter({ hasText: "Cálculo ajeno" }), linea = (k) => ajeno.locator(".opciones button").nth(k - 1);
    await linea(1).getByText("Peso de cada zona").waitFor(); await linea(5).click(); await ajeno.getByText("El error empieza antes.").waitFor();
    assert.equal(await p.locator(".sugerencia").count(), 0);
    await problema(2).locator(".opciones button").filter({ hasNotText: "El nivel socioeconómico" }).first().click(); await problema(2).locator(".sugerencia").getByText(/^Ficha previa: /).waitFor(); await foto(problema(2), "previa");
    await linea(3).click(); await ajeno.getByText("Línea corregida:").waitFor(); await foto(ajeno, "calculo");
  });
  await paso("después de la solución, el problema se repite con otros números y cuenta como hecho con ayuda", async () => {
    await va("/ficha/reparto"); await problema(1).getByText("Ver la solución").click(); await problema(1).getByRole("button", { name: "Repetir con otros números" }).click();
    const g = problema(1).locator(".gemelo"); await g.getByText("Otro reparto entre dos estratos").waitFor(); await g.locator("input").fill("1"); await g.getByRole("button", { name: "Comprobar" }).click(); await foto(problema(1), "gemelo");
    await espera(() => lineas().some((e) => /^gemelo-reparto@/.test(e.ejercicio)), "no llegó a la carpeta"); assert.equal(lineas().find((e) => /^gemelo-reparto@/.test(e.ejercicio)).ayuda, true);
  });
  await paso("la demostración va de a un paso, pide completar el último y se puede ver entera", async () => {
    await va("/ficha/error-estandar/estudiar"); if (await p.getByRole("button", { name: "Empezar de nuevo" }).count()) await p.getByRole("button", { name: "Empezar de nuevo" }).click();
    if (await p.locator(".opciones button:not([disabled])").count()) await p.locator(".opciones button").first().click();
    await hasta("Demostración"); const pasos = p.locator("#s-demostracion .paso h3"); assert.equal(await pasos.count(), 1);
    await p.getByRole("button", { name: "Paso 2 de 9" }).click(); assert.equal(await pasos.count(), 2); assert.match(await p.evaluate(() => document.activeElement.textContent), /^2\./); await foto(p.locator(".por-pasos"), "por-pasos");
    for (let k = 3; k < 9; k++) await p.getByRole("button", { name: `Paso ${k} de 9` }).click();
    await p.locator(".por-pasos .opciones button").first().click(); assert.equal(await pasos.count(), 9);
    await va("/ficha/error-estandar"); await p.waitForTimeout(300); if (await p.getByRole("button", { name: "Consultar" }).getAttribute("aria-pressed") !== "true") await p.getByRole("button", { name: "Consultar" }).click(); assert.equal(await pasos.count(), 9);
  });
  await paso("la hoja escribe con el ratón, deshace, limpia y se conserva al salir y volver", async () => {
    await va("/ficha/estratos"); const s = p.locator("#s-problemas .pro > li").filter({ has: p.locator(".hoja") }).first(), k = s.locator("canvas"), tinta = () => k.evaluate((c) => { const d = c.getContext("2d").getImageData(0, 0, c.width, 30).data; let n = 0; for (let i = 3; i < d.length; i += 4) n += d[i] > 0; return n; });
    await s.getByRole("button", { name: "Hoja para resolver" }).click(); await k.scrollIntoViewIfNeeded();
    let r = await k.boundingBox(); for (let igual = 0; igual < 3;) { await p.waitForTimeout(100); const y = await k.boundingBox(); igual = y.y === r.y ? igual + 1 : 0; r = y; } // La página termina de acomodarse después del salto.
    assert.equal(await tinta(), 0);
    await p.mouse.move(r.x + 40, r.y + 10); await p.mouse.down(); await p.mouse.move(r.x + 200, r.y + 25, { steps: 8 }); await p.mouse.up(); const n = await tinta(); assert.ok(n > 50, "no escribió");
    await s.getByRole("button", { name: "Limpiar" }).click(); assert.equal(await tinta(), 0); await s.getByRole("button", { name: "Deshacer" }).click(); assert.equal(await tinta(), n); await foto(s, "hoja");
    await p.evaluate(() => { location.hash = "/ficha/varianzas"; }); await p.locator("[data-ficha=varianzas]").waitFor(); await p.evaluate(() => { location.hash = "/ficha/estratos"; }); await p.locator("[data-ficha=estratos]").waitFor(); await k.scrollIntoViewIfNeeded(); assert.ok((await tinta()) > 50, "no se conservó");
    await s.getByRole("button", { name: "Deshacer" }).click(); assert.equal(await tinta(), 0);
  });
  await paso("los problemas mezclados se responden con el teclado, y los atajos se apagan en Ajustes", async () => {
    await va("/capitulo/17"); await p.getByRole("button", { name: "Empezar los problemas" }).click(); await p.getByText(/^Problema 1 de/).waitFor();
    await p.keyboard.press("?"); assert.equal(await p.locator(".atajos").getAttribute("open"), ""); await foto(p.locator("#mezcla"), "atajos"); await p.keyboard.press("?"); assert.equal(await p.locator(".atajos").getAttribute("open"), null);
    let letras = 0, numeros = 0;
    for (let k = 1; k < 7; k++) {
      const este = p.getByText(new RegExp(`^Problema ${k} de`)); if (!(await este.count())) break;
      if (await p.locator("#mezcla .opciones").count()) { letras++; await p.keyboard.press("b"); assert.equal(await p.locator("#mezcla .dicho").count(), 0); assert.ok(await p.evaluate(() => document.activeElement === document.querySelectorAll("#mezcla .opciones .b")[1])); }
      else { numeros++; await p.keyboard.type("7"); assert.equal(await p.locator("#mezcla .resp input").inputValue(), "7"); }
      await p.keyboard.press("Enter"); await p.locator("#mezcla .dicho").first().waitFor(); await p.keyboard.press("Enter"); await este.waitFor({ state: "detached" });
    }
    assert.ok(letras + numeros > 2); await p.getByText(/^Resueltos sin ayuda/).waitFor();
    await va("/ajustes"); await p.getByRole("button", { name: "Apagados" }).click(); await va("/capitulo/17"); await p.getByRole("button", { name: "Empezar los problemas" }).click(); await p.getByText(/^Problema 1 de/).waitFor(); await p.keyboard.press("?"); assert.equal(await p.locator(".atajos").count(), 0);
    await va("/ajustes"); await p.getByRole("button", { name: "Encendidos" }).click();
  });
  await paso("5. un acierto después de abrir y ocultar la solución cuenta como hecho con ayuda", async () => {
    await va("/ficha/fpc"); await problema(1).getByText("Ver la solución").click(); await problema(1).getByText("Ocultar la solución").click();
    await problema(1).locator("input").fill("0.8"); await problema(1).getByRole("button", { name: "Comprobar" }).click();
    await espera(() => lineas().some((e) => e.ejercicio === "fpc-p1"), "no llegó a la carpeta");
    const e = lineas().find((x) => x.ejercicio === "fpc-p1"); assert.deepEqual([e.bien, e.ayuda], [true, true]);
  });
  await paso("5. la ayuda abierta sigue contando si la app se recarga", async () => {
    await va("/ficha/deff"); await problema(1).getByText("Ver la solución").click(); await va("/ficha/deff"); await problema(1).locator("input").fill("2.8"); await problema(1).getByRole("button", { name: "Comprobar" }).click();
    await espera(() => lineas().some((e) => e.ejercicio === "deff-p1"), "no llegó a la carpeta"); assert.equal(lineas().find((x) => x.ejercicio === "deff-p1").ayuda, true);
  });
  await paso("6. la solución nombra la opción correcta", async () => { await va("/ficha/estratos"); await problema(2).getByText("Ver la solución").click(); assert.match(await problema(2).locator(".ayuda").innerText(), /La opción correcta es: El nivel socioeconómico/); await foto(problema(2), "solucion"); });
  await paso("7. una nota de 30 000 letras no detiene la copia", async () => {
    await va("/ficha/varianzas"); await p.locator(".notas textarea").fill("larga ".repeat(5000)); await p.getByText("Guardar la nota").click();
    await p.locator(".notas textarea").fill("La de después"); await p.getByText("Guardar la nota").click();
    await espera(() => lineas().some((e) => e.texto === "La de después") && lineas().some((e) => e.texto?.length > 29_000), "no llegaron las dos");
  });
  await paso("8. el aviso de no cerrar sigue mientras haya algo sin guardar", async () => {
    await va("/ficha/fpc"); await p.waitForTimeout(500); await p.route("**/api/avance", (r) => r.abort());
    await p.evaluate(() => { const de = IDBObjectStore.prototype.put; globalThis.falla = true; IDBObjectStore.prototype.put = function (...a) { if (globalThis.falla || a[0].texto === "Primera") throw new DOMException("lleno", "QuotaExceededError"); return de.apply(this, a); }; });
    const nota = async (t) => { await p.locator(".notas textarea").fill(t); await p.getByText("Guardar la nota").click(); await p.waitForTimeout(400); };
    await nota("Primera"); await p.getByText("No cierres la app").waitFor();
    await p.evaluate(() => { globalThis.falla = false; }); await nota("Segunda");
    assert.equal(await p.getByText("No cierres la app").count(), 1);
    await p.unroute("**/api/avance"); await va("/ficha/fpc");
  });
  await paso("10. la prueba de entrada cambia de orden", async () => {
    const vistos = new Set(); for (let i = 0; i < 6; i += 1) { await va("/capitulo/1"); vistos.add(await p.locator("#entrada .opciones").innerText()); }
    assert(vistos.size > 1, "seis veces el mismo orden");
  });
  await paso("11. en el repaso, un problema trae el dato del que depende y no delata su ficha", async () => {
    // Densidad 2 ("Percentil 81") es el segundo problema de la ficha: sale con una respuesta previa.
    const e = { v: 1, id: "prueba-repaso-1", t: Date.now() - 5 * 86_400_000, aparato: "eq-prueba", tipo: "respuesta", ficha: "densidad", ejercicio: "densidad-p1", bien: true, ayuda: false, clase: "calcular" };
    assert.equal(await p.evaluate(async (x) => (await fetch("/api/avance", { method: "POST", headers: { "X-Alejandria": "1" }, body: JSON.stringify([x]) })).status, e), 200);
    await va("/repaso"); await p.locator(".rep-problema .contexto").waitFor(); assert.equal(await p.getByText("Percentil 81", { exact: true }).count(), 0);
    assert.match(await p.locator(".contexto").innerText(), /Datos del problema/); await foto(p.locator("main .ancho").first(), "repaso");
  });
  await paso("12. en el repaso, la seguridad comprueba, la respuesta se deshace y el resumen dice cuándo vuelve", async () => {
    const boton = (n) => p.getByRole("button", { name: n, exact: true }), dichas = () => lineas().filter((e) => e.tipo === "respuesta" && e.ejercicio === "densidad-p2");
    await boton("Seguro").click(); await p.getByText("Falta un número").waitFor(); assert.equal(dichas().length, 0, "un campo vacío no cuenta como intento");
    await p.locator(".resp input").fill("99999"); await boton("Seguro").click(); await p.getByText("Incorrecto", { exact: true }).waitFor(); await p.locator(".rep-origen", { hasText: "Percentil 81" }).waitFor();
    await espera(() => dichas().at(-1)?.seguridad === "seguro", "no guardó la seguridad");
    await boton("Deshacer la respuesta").click(); await espera(() => lineas().some((e) => e.tipo === "anula" && e.de === dichas()[0].id), "no anuló la respuesta");
    await p.locator(".resp input").fill("0.9"); await p.keyboard.press("Enter"); await p.getByText("Correcto", { exact: true }).waitFor(); await p.getByText("El plazo era de 2 días").waitFor();
    await espera(() => dichas().length === 2 && dichas().some((e) => e.bien && e.seguridad === "creo"), "Enter no guardó la respuesta con seguridad media");
    assert.equal(await p.evaluate(() => document.activeElement.textContent), "Ver el resumen"); await p.keyboard.press("Enter");
    await p.getByText("Correctas: 1 de 1").waitFor(); await foto(p.locator("main .ancho").first(), "repaso-resumen");
  });
  await paso("13. una ficha se quita del repaso y vuelve, y una guía pregunta solo lo que se abrió", async () => {
    const boton = (n) => p.getByRole("button", { name: n, exact: true });
    await va("/ficha/icc"); await boton("Agregar al repaso").or(boton("Quitar del repaso")).waitFor(); if (await boton("Agregar al repaso").count()) await boton("Agregar al repaso").click();
    await p.getByText("Próximo repaso:").waitFor(); await boton("Quitar del repaso").click(); await p.getByText("Fuera del repaso").waitFor(); await foto(p.locator(".en-repaso"), "en-repaso");
    await espera(() => lineas().some((e) => e.tipo === "ajuste" && e.clave === "repaso:icc" && e.valor === "fuera"), "no guardó la marca");
    await va("/guia/alumnos-aula"); await boton("Repasar las fichas de esta guía").click(); await p.getByText("Problema 1 de 1").waitFor();
    await boton("No lo sé").or(boton("Ver la solución")).click(); if (await boton("Por revisar").count()) await boton("Por revisar").click();
    await p.getByText("La ficha está fuera del repaso").waitFor(); await boton("Ver el resumen").click(); await p.getByText("Fichas sin abrir").waitFor(); await foto(p.locator("main .ancho").first(), "repaso-guia");
    await va("/repaso"); await p.locator("summary", { hasText: "Fuera del repaso" }).click(); await boton("Agregar Correlación intraclase").or(p.getByRole("button", { name: /^Agregar / })).first().click(); await p.locator("summary", { hasText: "Fuera del repaso" }).waitFor({ state: "detached" });
  });
  const apuesta = async (id, t, antes = async () => {}) => { await va(`/laboratorio/${id}`); await p.locator("#mesa .decision").waitFor({ state: "attached" }); await antes(); await p.locator(".cifra input").fill(t); await p.locator("[data-seguridad=seguro]").click(); };
  const revela = async () => { for (let i = 0; i < 6 && !(await p.locator("#despues").count()); i += 1) await p.locator("#mesa .figura > .fila button:visible").last().click(); await p.locator("#despues").waitFor(); };
  await paso("laboratorio: la apuesta y los mandos siguen ahí al salir y volver", async () => {
    await apuesta("encargo", "1.5", async () => { const r = p.locator("#mesa .decision input"); await r.nth(0).fill("10"); await r.nth(1).fill("5"); });
    await espera(() => lineas().some((e) => e.tipo === "apuesta" && e.dinamica === "encargo"), "no llegó a la carpeta");
    await va("/laboratorio"); await p.getByText("sin resultado todavía").waitFor();
    await va("/laboratorio/encargo"); await p.getByText("Apuesta: 1.5 soles").waitFor(); await p.getByText("10 manzanas y 50 entrevistas").waitFor(); await revela();
    await espera(() => lineas().some((e) => e.tipo === "dinamica" && e.dinamica === "encargo" && /10x5/.test(e.decision)), "no guardó el resultado");
    await va("/laboratorio/encargo"); await p.locator(".cifra input").waitFor();
  });
  await paso("laboratorio: una apuesta grande se dibuja en su sitio", async () => {
    await apuesta("montana", "35");
    const [a, z] = await p.evaluate(() => { // el valor que marca cada tope, leído contra el eje
      const s = document.querySelector("#mesa .figura svg"), t = [...s.querySelectorAll("text")].filter((x) => /^−?[\d.]+$/.test(x.textContent)).map((x) => [Number(x.textContent.replace("−", "-")), x.getBoundingClientRect()]).map(([v, r]) => [v, r.x + r.width / 2]);
      const [v1, x1] = t[0], [v2, x2] = t.at(-1); return [...s.querySelectorAll("line[stroke-dasharray='4 5'],path[stroke-dasharray='4 5']")].map((l) => { const r = l.getBoundingClientRect(); return v1 + ((r.x + r.width / 2 - x1) / (x2 - x1)) * (v2 - v1); });
    });
    await foto(p.locator("#mesa"), "apuesta-grande"); assert(Math.abs(z - a - 35) < 0.6, `se dibuja ${z - a}`);
  });
  await paso("laboratorio: con números negativos la comparación conserva el sentido", async () => { await apuesta("segunda", "-6"); await revela(); await p.getByText("El resultado está más cerca de cero que la apuesta").waitFor(); await foto(p.locator("#mesa"), "negativos"); });
  await paso("laboratorio: la apuesta de la multa no se califica", async () => {
    await apuesta("multa", "2"); await revela(); await p.getByText("dentro del intervalo del tercer estudio").waitFor(); await foto(p.locator("article"), "multa");
    await espera(() => lineas().some((e) => e.tipo === "dinamica" && e.dinamica === "multa"), "no llegó"); assert.equal(lineas().find((e) => e.tipo === "dinamica" && e.dinamica === "multa").cerca, undefined);
  });
  await paso("una búsqueda con resultado no se anota como pendiente", async () => {
    for (const [q, hay] of [["bootstrap", true], ["zzzzqq", false]]) { await va("/"); await p.keyboard.press("Control+k"); await p.locator(".buscador input").fill(q); if (hay) { await p.locator("#hall button").first().waitFor(); await p.keyboard.press("Enter"); } else { await p.getByText("No hay resultados").waitFor(); await p.keyboard.press("Escape"); } await p.waitForTimeout(400); }
    assert.deepEqual(lineas().filter((e) => e.tipo === "busqueda").map((e) => e.texto), ["zzzzqq"]);
  });
  await paso("buscador: significados, fórmulas, funciones de R, guías y aviso de tema sin ficha", async () => {
    const busca = async (q) => { await va("/"); await p.keyboard.press("Control+k"); await p.locator(".buscador input").fill(q); await p.waitForTimeout(700); return p.locator("#hall button").first().innerText(); };
    assert.match(await busca("media"), /Esperanza/); assert.equal(await p.locator("#hall .sentidos button").count(), 4); await foto(p.locator(".buscador"), "busca-media");
    await p.keyboard.press("ArrowDown"); await p.keyboard.press("Enter"); await p.waitForURL(/ficha\/error-estandar/);
    assert.match(await busca("s/sqrt(n)"), /Error estándar[\s\S]*Usa esta fórmula/); assert.match(await busca("svychisq"), /Rao-Scott/); assert.match(await busca("svyratio"), /Usa svyratio en su código de R/);
    assert.match(await busca("cuantos alumnos por aula"), /pasos[\s\S]*Responde/); await foto(p.locator(".buscador"), "busca-guia");
    await busca("redes neuronales"); await p.getByText("Ninguna ficha coincide con toda la búsqueda").waitFor(); await foto(p.locator(".buscador"), "busca-cercanos"); await p.keyboard.press("Escape");
    await espera(() => lineas().some((e) => e.clave === "sin-abrir:redes neuronales" && e.valor === "1"), "no se anotó");
    await busca("varianza"); await p.keyboard.press("Escape"); await p.waitForTimeout(400); assert(!lineas().some((e) => e.clave === "sin-abrir:varianza"), "se anotó el nombre de una ficha");
  });
  await paso("buscador: calcula, pregunta lo que falta y lleva los números a la ficha", async () => {
    const escribe = async (q) => { await p.locator(".buscador input").first().fill(q); await p.waitForTimeout(700); };
    await va("/"); await p.keyboard.press("Control+k"); await escribe("margen con 1200"); await p.getByText("Falta indicar a qué dato corresponde 1200").waitFor(); assert.equal(await p.locator(".calculada .dato").count(), 0);
    await escribe("deff 1200 20 0.10"); assert.equal(await p.locator(".calculada .dato").innerText(), "2.90"); await foto(p.locator(".buscador"), "busca-cuenta");
    await p.locator(".calculada input").nth(1).fill("10"); assert.equal(await p.locator(".calculada .dato").innerText(), "1.90"); await p.getByRole("button", { name: "Abrir la ficha con estos datos" }).click();
    await p.waitForURL(/ficha\/deff/); await p.locator("main .calc").waitFor(); assert.deepEqual(await p.locator("main .calc input").evaluateAll((l) => l.map((x) => x.value)), ["1200", "10", "0.10"]);
    await p.keyboard.press("Control+k"); await escribe("deff 600 5 0.2"); await p.keyboard.press("Enter"); await espera(async () => (await p.locator("main .calc input").first().inputValue()) === "600", "la ficha abierta no cambió");
  });
  await paso("buscador: al cerrarlo, el foco vuelve al campo de la Portada", async () => {
    await va("/"); await p.locator("button.campo").first().click(); await p.locator(".buscador input").first().waitFor(); await p.keyboard.press("Escape"); await espera(() => p.evaluate(() => document.activeElement?.matches("button.campo")), "el foco se perdió");
    const c = await p.locator("button.campo").first().boundingBox(), alto = await p.evaluate(() => innerHeight);
    if (c.y + 420 <= alto) { await p.locator("button.campo").first().click(); await p.waitForTimeout(300); const d = await p.locator(".buscador").boundingBox(); assert(Math.abs(d.y - c.y) < 3 && Math.abs(d.x - c.x) < 3 && Math.abs(d.width - c.width) < 3, JSON.stringify([c, d])); await p.keyboard.press("Escape"); }
  });
  await paso("laboratorio: un diseño fuera del presupuesto no se simula", async () => {
    await apuesta("encargo", "1.5"); await revela(); const r = p.locator("#mesa .decision input"); await r.nth(0).fill(String(await r.nth(0).getAttribute("max"))); await r.nth(1).fill(String(await r.nth(1).getAttribute("max")));
    const b1 = p.getByRole("button", { name: "Repetir la simulación" }); await espera(() => b1.isDisabled(), "el botón sigue activo"); await p.getByText("no se simula").waitFor(); await r.nth(0).fill("2"); await r.nth(1).fill("2"); await espera(() => b1.isEnabled(), "no volvió");
  });
  await paso("laboratorio: al ir a la ficha y volver, el resultado y la explicación siguen ahí", async () => {
    await apuesta("a-quien", "-4"); await revela(); const antes = await p.locator(".tras").innerText(); await p.locator("#frase").fill("Reciben quienes tienen menos");
    await p.evaluate(() => { location.hash = "/ficha/sorteo"; }); await p.locator("main .fic h1").waitFor(); await p.goBack(); await p.locator("#despues").waitFor(); await p.locator(".tras b").first().waitFor(); // la figura vuelve un instante después que la explicación
    assert.match(antes, /Resultado: −12/); assert.equal(await p.locator(".tras").innerText(), antes); assert.equal(await p.locator("#frase").inputValue(), "Reciben quienes tienen menos");
    const n = lineas().filter((e) => e.tipo === "dinamica" && e.dinamica === "a-quien").length; await p.locator("#mesa .figura > .fila button:visible").last().click(); await p.waitForTimeout(1500); assert.equal(lineas().filter((e) => e.tipo === "dinamica" && e.dinamica === "a-quien").length, n);
  });
  await paso("laboratorio: la segunda apuesta trae otros datos, y la recta se arrastra", async () => {
    await va("/laboratorio/montana"); await p.locator("#mesa .figura svg, .cifra input").first().waitFor({ state: "attached" });
    if (await p.getByText("Apuesta: ", { exact: false }).count()) { await revela(); await va("/laboratorio/montana"); } // quedaba una apuesta sin resultado
    const campo = p.locator(".cifra input"); await campo.fill("5"); const asa = p.locator("#mesa [data-asa='1']"), c = await asa.boundingBox();
    await p.mouse.move(c.x + c.width / 2, c.y + 22); await p.mouse.down(); await p.mouse.move(c.x + c.width / 2 + 60, c.y + 22, { steps: 4 }); await p.mouse.up(); const v = Number(await campo.inputValue()); assert(v > 5.3 && v < 12, `quedó en ${v}`);
    await asa.focus(); await p.keyboard.press("ArrowRight"); assert.equal(Number(await campo.inputValue()).toFixed(1), (v + 0.2).toFixed(1));
    await p.locator("[data-seguridad=creo]").click(); await revela(); await p.getByText("Leer sin escribir").click(); await p.getByText("Apostar con estos datos").click(); await p.getByText("25 hogares en lugar de 100").waitFor(); await campo.fill("13.3"); await p.locator("[data-seguridad=creo]").click(); await revela();
    await p.locator(".tras").getByText("el ancho se duplica").waitFor(); await p.locator(".tras").getByText("Primer caso").waitFor(); await foto(p.locator("#mesa"), "segunda-apuesta");
    await espera(() => lineas().some((e) => e.tipo === "dinamica" && e.dinamica === "montana" && e.decision === "n=25"), "no guardó la segunda"); await va("/laboratorio"); await p.getByRole("button", { name: /La montaña de promedios/ }).click(); await p.getByText("Última: apuesta 13.3, resultado 7.").waitFor(); await foto(p.locator(".historial"), "historial");
  });
  await paso("laboratorio: las parcelas elegidas a ojo vuelven con la apuesta", async () => {
    await va("/laboratorio/ojo"); await p.getByText("Elige cinco parcelas en el mapa.").waitFor(); assert(await p.locator("[data-seguridad=creo]").isDisabled());
    for (const i of [2, 6, 8, 4, 12]) await p.locator(`[data-i="${i}"]`).click();
    await p.locator(".cifra input").fill("4"); await p.locator("[data-seguridad=creo]").click(); await va("/laboratorio"); await va("/laboratorio/ojo"); await p.getByText("5 de 5 parcelas elegidas").waitFor(); await revela();
    await espera(() => lineas().some((e) => e.tipo === "dinamica" && e.dinamica === "ojo" && e.decision === "a ojo 7.4"), "no guardó la muestra a ojo"); await foto(p.locator("#mesa"), "parcelas");
  });
  await paso("laboratorio: la montaña dibujada da el ancho y vuelve con la apuesta", async () => {
    await va("/laboratorio/montana"); await p.locator(".forma button").nth(1).click(); const c = p.locator("[data-columna]"); await c.focus(); await p.keyboard.press("ArrowUp"); assert.equal(await p.locator(".cifra input").inputValue(), "1.9"); await p.keyboard.press("ArrowLeft"); await p.keyboard.press("ArrowUp"); assert.equal(await p.locator(".cifra input").inputValue(), "3.8");
    await p.locator("[data-seguridad=creo]").click(); await va("/laboratorio"); await va("/laboratorio/montana"); await revela(); await p.getByText("La línea punteada es el dibujo, con centro en 22.0").waitFor(); await foto(p.locator("#mesa"), "montana-dibujada");
  });
  await paso("la dinámica antes de leer y el presupuesto con otros precios", async () => {
    await va("/ficha/cuantos-manzana/estudiar"); await p.locator(".antes-de-leer").getByText("Apuesta: 1.5. Resultado:").waitFor(); await foto(p.locator(".antes-de-leer"), "antes-de-leer");
    await va("/ficha/cuantos-manzana"); const c = p.locator(".calc"); assert.equal(await c.locator(".dato").innerText(), "150 manzanas de 10"); await c.locator("input").nth(3).fill("0.2"); await c.getByText("218 manzanas de 5").waitFor(); assert(await c.locator("svg polyline").count()); await foto(c, "presupuesto");
  });
  await paso("un problema de la ficha conserva su respuesta y cuenta un solo intento al día", async () => {
    assert.equal(await responde("icc", 1, "998"), "Incorrecto"); const cuantas = () => lineas().filter((e) => e.tipo === "respuesta" && e.ejercicio === "icc-p1").length;
    await espera(() => cuantas() === 1, "no llegó"); await p.evaluate(() => { location.hash = "/ficha/deff"; }); await p.getByRole("heading", { level: 1, name: /Efecto de diseño/ }).waitFor();
    await p.evaluate(() => { location.hash = "/ficha/icc"; }); await p.getByRole("heading", { level: 1, name: /intraclase/ }).waitFor(); await espera(async () => (await problema(1).locator("input").inputValue()) === "998", "perdió la respuesta");
    await problema(1).locator("input").fill("997"); assert.equal(await problema(1).locator(".dicho").count(), 0, "el mensaje anterior sigue"); await problema(1).getByRole("button", { name: "Comprobar" }).click(); await problema(1).getByText("997 no es el resultado").waitFor(); await p.waitForTimeout(500); assert.equal(cuantas(), 1);
  });
  await paso("un redondeo, una proporción o una unidad distinta se corrigen sin contar como error", async () => {
    const cuantas = (e) => lineas().filter((x) => x.tipo === "respuesta" && x.ejercicio === e).length;
    for (const [f, n, t, que] of [["conglomerados", 1, "3.7", "Falta precisión"], ["poder", 4, "0.4286", "Falta pasar a porcentaje"], ["mal-elegidos", 1, "4.33 soles", "Otra unidad"]]) { assert.equal(await responde(f, n, t), que); await p.waitForTimeout(300); assert.equal(cuantas(`${f}-p${n}`), 0); }
    assert.equal(await responde("conglomerados", 1, "√13.5"), "Correcto"); await espera(() => cuantas("conglomerados-p1") === 1, "no llegó");
  });
  await paso("se guarda qué error se reconoció, y al segundo se dice qué ayuda hay", async () => {
    assert.equal(await responde("estratos", 1, "2"), "Incorrecto"); await espera(() => lineas().some((e) => e.ejercicio === "estratos-p1"), "no llegó"); assert.equal(lineas().find((e) => e.ejercicio === "estratos-p1").error, "2");
    await va("/ficha/estratos"); assert.equal(await problema(1).locator("input").inputValue(), "2", "se perdió al recargar"); await problema(1).locator("input").fill("77"); await problema(1).getByRole("button", { name: "Comprobar" }).click(); await problema(1).getByText("Debajo hay una pista").waitFor(); await foto(problema(1), "dos-errores");
    await problema(1).locator("input").fill("√2"); await problema(1).getByText("Leído como 1.4142").waitFor(); await problema(1).getByRole("button", { name: "Comprobar" }).click(); await problema(1).getByRole("button", { name: "Responder de nuevo" }).click(); assert.equal(await problema(1).locator("input").inputValue(), ""); await problema(1).getByText("Respondido hoy.").waitFor();
  });
  await paso("la opción elegida y la correcta quedan marcadas", async () => {
    await va("/ficha/estratos"); const li = problema(2), buena = "El nivel socioeconómico"; await li.getByText("Ocultar la solución").click(); await li.locator(".opciones button").filter({ hasNotText: buena }).first().click(); await li.getByText("Tu respuesta").waitFor(); assert.equal(await li.getByText("Correcta", { exact: true }).count(), 0);
    await li.locator(".opciones button", { hasText: buena }).click(); await li.locator(".buena").getByText("Correcta", { exact: true }).waitFor(); await foto(li, "opciones");
  });
  await paso("una nota quitada se recupera", async () => {
    await va("/ficha/deff"); await p.locator(".notas textarea").fill("Nota que vuelve"); await p.getByText("Guardar la nota").click(); const nota = p.locator(".notas li", { hasText: "Nota que vuelve" });
    await nota.getByText("Quitar").click(); await nota.waitFor({ state: "detached" }); await p.getByText("Deshacer").click(); await nota.waitFor();
  });
  await paso("la nota de un paso queda junto a él y en la lista, y se corrige sin borrar la anterior", async () => {
    await va("/ficha/covarianza"); const s = p.locator("#s-demostracion .paso").nth(1), l = p.locator(".notas li");
    await s.getByText("Anotar este paso").click(); await s.locator("textarea").fill("El 2 cuenta los dos órdenes"); await p.reload(); await p.locator("[data-ficha=covarianza]").waitFor();
    assert.equal(await s.locator("textarea").inputValue(), "El 2 cuenta los dos órdenes", "se perdió el borrador"); await s.getByText("Guardar la nota").click(); await s.locator(".dice").waitFor();
    assert.equal(await p.locator("#s-demostracion .nota-paso .dice").count(), 1); await l.getByText("Cuadrado de una suma").waitFor();
    await s.getByText("Editar").click(); await s.locator("textarea").fill("Cada pareja cuenta dos veces"); await s.getByText("Guardar la nota").click(); await s.getByText("Cada pareja cuenta dos veces").waitFor(); assert.equal(await l.count(), 1);
    await s.getByText("Quitar").click(); await s.locator(".dice").waitFor({ state: "detached" }); await s.getByText("Deshacer").click(); await s.locator(".dice").waitFor();
    await l.getByText("Ver el paso").click(); await p.waitForTimeout(900); const y = (await s.boundingBox()).y; assert(y > 0 && y < 500, `el paso quedó en ${y}`);
  });
  await paso("el camino de la consulta vuelve al punto donde se dejó cada ficha y empieza de cero desde el buscador", async () => {
    await va("/indice"); const ir = async (x) => { await p.evaluate((x) => { location.hash = `/ficha/${x}`; }, x); await p.locator(`[data-ficha=${x}]`).waitFor(); }, c = p.locator(".camino-consulta"), dice = async () => (await c.innerText()).split(/\n+/).filter(Boolean).join(", ");
    await ir("deff"); assert.equal(await c.count(), 0); await p.evaluate(() => scrollTo(0, 1500)); await p.waitForTimeout(200); await ir("icc"); await ir("varianzas"); assert.equal(await dice(), "Efecto de diseño, Correlación intraclase, Cuatro varianzas");
    await c.getByText("Efecto de diseño").click(); await p.locator("[data-ficha=deff]").waitFor(); await p.waitForTimeout(500); const y = await p.evaluate(() => scrollY); assert(Math.abs(y - 1500) < 60, `volvió a ${y}`); assert.equal(await dice(), "Efecto de diseño, Correlación intraclase, Cuatro varianzas");
    await p.reload(); await p.locator("[data-ficha=deff]").waitFor(); await p.evaluate(() => scrollTo(0, 0)); await c.getByText("Cuatro varianzas").click(); await p.locator("[data-ficha=varianzas]").waitFor(); await p.goBack(); await p.locator("[data-ficha=icc]").waitFor(); await ir("fpc"); assert.equal(await dice(), "Efecto de diseño, Correlación intraclase, Corrección por población finita");
    await c.getByText("Efecto de diseño").click(); await p.locator("[data-ficha=deff]").waitFor(); await p.evaluate(() => { location.hash = "/indice"; }); await p.locator(".indice").waitFor(); await p.goBack(); await p.locator("[data-ficha=deff]").waitFor(); assert.equal(await c.count(), 0, "ofrece fichas que ya no están en el historial"); await ir("fpc"); assert.equal(await dice(), "Efecto de diseño, Corrección por población finita");
    await p.keyboard.press("Control+k"); await p.locator(".buscador input").fill("poder"); await p.locator("#hall button").first().waitFor(); await p.waitForTimeout(300); await p.keyboard.press("Enter"); await p.locator("[data-ficha]:not([data-ficha=fpc])").waitFor(); assert.equal(await c.count(), 0);
  });
  await paso("el formulario agrega, quita, deshace y conserva la hoja, y en papel solo sale la hoja", async () => {
    await va("/formulario"); await p.locator(".formulario h1").waitFor(); const n = p.locator(".hoja article"), antes = await n.count();
    for (const x of ["Error estándar", "Peso muestral"]) { await p.getByLabel("Buscar una ficha").fill(x); const b = p.getByRole("button", { name: `Agregar ${x}`, exact: true }); if (await b.count()) await b.click(); }
    await n.filter({ hasText: "Límite" }).nth(1).waitFor(); const van = await n.count(); assert(van >= 2 && van >= antes);
    await p.getByRole("button", { name: "Quitar Peso muestral" }).click(); assert.equal(await n.count(), van - 1); await p.getByRole("button", { name: "Deshacer" }).click(); assert.equal(await n.count(), van);
    await p.evaluate(() => { location.hash = "/indice"; }); await p.locator(".indice").waitFor(); await p.evaluate(() => { location.hash = "/formulario"; }); await n.first().waitFor(); assert.equal(await n.count(), van);
    await p.getByRole("button", { name: "Vaciar la hoja" }).click(); assert.equal(await n.count(), 0); await p.getByRole("button", { name: "Deshacer" }).click(); assert.equal(await n.count(), van);
    await p.emulateMedia({ media: "print" }); assert(!(await p.locator(".formulario .elige").isVisible()) && !(await p.getByRole("button", { name: /^Quitar/ }).first().isVisible()) && await n.first().isVisible()); await p.emulateMedia({ media: "screen" });
  });
  await paso("copiar el código de R no lleva la salida, y cambiar la base deja cada bloque en su lugar", async () => {
    await va("/ficha/pesos-regresion"); await p.evaluate(() => { Object.defineProperty(navigator, "clipboard", { value: { writeText: async (t) => { window.copiado = t; } } }); });
    await p.locator("#s-r").getByLabel("Base", { exact: true }).fill("encuesta"); await p.locator("#s-r").getByText("Copiar el código").click(); const t = await p.evaluate(() => window.copiado);
    assert(!/Estimate|Pr\(/.test(t), "copió la salida"); assert(/data = encuesta/.test(t)); assert(/svydesign[\s\S]*data = encuesta/.test(await p.locator("#s-r pre>code").last().innerText())); await p.locator("#s-r").getByText("Nombres del ejemplo").click();
  });
  await paso("la prueba de entrada se conserva, dice su alcance y el teclado sigue en la pregunta", async () => {
    await va("/capitulo/7"); await p.locator("#entrada .opciones button").first().focus(); await p.keyboard.press("Enter"); await p.locator("#entrada .dicho").waitFor();
    assert(await p.evaluate(() => document.activeElement.className === "dicho"), "el foco no pasó a la explicación");
    await p.evaluate(() => { location.hash = "/ficha/ultimo"; }); await p.locator("main .fic h1").waitFor(); await p.evaluate(() => { location.hash = "/capitulo/7"; }); await p.locator("#entrada .dicho").waitFor();
    for (let i = 0; i < 5; i += 1) { if (i) await p.locator("#entrada .opciones button").first().click(); await p.locator("#entrada").getByRole("button", { name: /^(Siguiente|Ver el resultado)$/ }).click(); }
    await p.getByText("La prueba no incluye estas fichas").waitFor(); await foto(p.locator("#entrada"), "entrada");
  });
  await paso("el camino hasta una ficha nombra todas sus previas y la primera se abre", async () => {
    await va("/ficha/horvitz"); await p.getByRole("button", { name: "Camino hasta esta ficha" }).last().click();
    const d = p.locator(".camino"); await d.getByText("Peso muestral", { exact: true }).waitFor(); await d.getByRole("button", { name: /^Empezar por / }).click();
    await p.waitForFunction(() => !location.hash.endsWith("/horvitz") && !document.querySelector("dialog[open]"));
  });
  await paso("el título viaja del capítulo a la ficha y vuelve, y dos cambios seguidos terminan bien", async () => {
    await va("/capitulo/2"); await p.evaluate(() => { window.viajes = 0; const o = document.startViewTransition.bind(document); document.startViewTransition = (f) => { const t = o(f); t.ready.then(() => { if (document.getAnimations().some((x) => x.effect.pseudoElement?.includes("(titulo)"))) window.viajes += 1; }, () => {}); return t; }; });
    await p.locator('.lista a[href="#/ficha/promedio-grupo"]').click(); await p.waitForFunction(() => window.viajes === 1); await p.goBack(); await p.waitForFunction(() => window.viajes === 2);
    await p.evaluate(() => { document.querySelector('.lista a[href="#/ficha/promedio-grupo"]').click(); setTimeout(() => history.back(), 60); setTimeout(() => history.forward(), 110); });
    await p.waitForTimeout(900); assert.equal(await p.locator("main h1").innerText().then((t) => t.replace(/\s+/g, " ")), "Promedio por grupo"); assert.equal(await p.locator("[data-viaja],[data-paso]").count(), 0);
  });
  await paso("tocar Índice en el Índice no hace perder el lugar al volver de una ficha", async () => {
    await va("/indice"); await p.locator("#lista-indice li").first().waitFor(); await p.getByRole("link", { name: "Índice", exact: true }).click(); await p.evaluate(() => { scrollTo(0, 3000); location.hash = "/ficha/varianzas"; });
    await p.locator("[data-ficha=varianzas]").waitFor(); await p.goBack(); await p.locator("#lista-indice li").first().waitFor(); await p.waitForTimeout(300); assert.equal(await p.evaluate(() => Math.round(scrollY)), 3000);
  });
  await paso("del Índice al capítulo, por sus fichas en orden y al capítulo siguiente", async () => {
    await va("/indice"); await p.locator("#lista-indice a[href='#/capitulo/3']").click(); const c = p.locator("[data-capitulo='3']"); await c.waitFor();
    const ids = await c.locator("#fichas .lista a").evaluateAll((l) => l.map((x) => x.getAttribute("href").slice(8))); assert.ok(ids.length > 2);
    assert.equal(await c.locator("#fichas .sigue-aqui").count(), 1); assert.equal(await c.locator("#fichas li", { has: p.locator(".sigue-aqui") }).locator("a").getAttribute("href"), await c.locator(".partida .b").getAttribute("href"));
    await c.locator("#fichas .lista a").first().click();
    for (const [i, id] of ids.entries()) { await p.locator(`[data-ficha="${id}"]`).waitFor(); await p.getByText(`Ficha ${i + 1} de ${ids.length}`, { exact: true }).waitFor(); await p.locator("#s-continuacion a").first().click(); }
    await p.locator("[data-capitulo='4']").waitFor(); await p.locator("#sigue a", { hasText: "Capítulo anterior: 3" }).waitFor();
  });
  await paso("el Índice avisa cuando una lista no tiene resultados", async () => { await va("/indice"); await p.getByRole("button", { name: "Capítulos" }).click(); for (const [t, k] of [["yute", "historias"], ["zzz", ""]]) { await p.locator("input[type=search]").fill(t); await p.getByText("No hay resultados para").waitFor(); if (k) await foto(p.locator("main .ancho").first(), "indice-vacio"); } });
  await paso("lo que no se encuentra dice por qué y ofrece Buscar", async () => { for (const r of ["ficha/zzz", "capitulo/99", "guia/zzz", "historia/zzz", "laboratorio/zzz"]) { await va(`/${r}`); await p.locator("main h1", { hasText: /no encontrad/ }).waitFor(); await p.locator("main .sin-nada p").waitFor(); await p.locator("main").getByRole("button", { name: "Buscar" }).click(); await p.locator(".buscador input").waitFor(); await p.keyboard.press("Escape"); } });
  await paso("una dirección mal escrita no deja la app en blanco", async () => { await va("/ficha/%E0%A4%A"); await p.locator("header, nav").first().waitFor(); });
  await paso("con las flechas, el resultado elegido se ve", async () => {
    await p.setViewportSize({ width: 1280, height: 560 }); await va("/"); await p.keyboard.press("Control+k"); await p.locator(".buscador input").fill("varianza"); await p.locator("#hall button").nth(6).waitFor(); for (let i = 0; i < 6; i += 1) await p.keyboard.press("ArrowDown");
    const [h, campo2, d] = await p.evaluate(() => ["[aria-selected=true]", ".buscador input", ".buscador"].map((x) => document.querySelector(x).getBoundingClientRect().toJSON())); await foto(p.locator(".buscador"), "buscador"); await p.setViewportSize({ width: 1280, height: 900 });
    assert(h.bottom <= d.bottom + 1 && campo2.top >= d.top - 1 && h.top >= campo2.top, JSON.stringify([h.top, h.bottom, d.bottom]));
  });
  await paso("ninguna fórmula de un teorema se corta en la Mac ni en el iPad", async () => {
    const ids = fs.readFileSync("contenido/temario.txt", "utf8").split("\n").map((l) => l.split("|")).filter((x) => x[2] === "C").map((x) => x[0]), mal = [];
    for (const id of ids) { await va(`/ficha/${id}`); await p.waitForSelector("#s-teorema"); for (const w of [820, 1024, 1112, 1180, 1280, 1440]) { await p.setViewportSize({ width: w, height: 900 }); await p.waitForTimeout(120); if (await p.evaluate(() => [...document.querySelectorAll("#s-teorema :is(.ec,.anota-ec)")].some((e) => e.clientWidth && /auto|hidden/.test(getComputedStyle(e).overflowX) && e.scrollWidth > e.clientWidth + 4))) mal.push(`${id} a ${w}`); } }
    await p.setViewportSize({ width: 1280, height: 900 }); assert.deepEqual(mal, []);
  });
  await paso("los títulos largos caben en el iPad horizontal", async () => {
    for (const w of [980, 1024, 1080, 1133]) { await p.setViewportSize({ width: w, height: 768 }); for (const f of ["perpendicular", "emparejar", "svd"]) { await va(`/ficha/${f}`); const x = await p.evaluate(() => { const r = document.createRange(); r.selectNodeContents(document.querySelector("main h1")); return Math.max(document.documentElement.scrollWidth, r.getBoundingClientRect().right) - innerWidth; }); assert(x <= 0, `${f} a ${w}: ${x}`); } }
    await p.setViewportSize({ width: 1280, height: 900 });
  });
} finally { await b.close(); s.kill(); fs.rmSync(tmp, { recursive: true, force: true }); }
process.exitCode = fallas ? 1 : 0;

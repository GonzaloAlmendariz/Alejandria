// Escribe dist/sw.js: la lista de todo lo que el iPad guarda para abrir Alejandría sin internet.
// La versión sale del contenido de los archivos, así que solo cambia cuando cambia la app.
import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";

const FUERA = /^(sw\.js|alejandria-512\.png)$|\.(woff|ttf|map)$/; // las letras van en woff2

export function archivosDe(dir) {
  return fs.readdirSync(dir, { recursive: true, withFileTypes: true }).filter((e) => e.isFile()).map((e) => path.relative(dir, path.join(e.parentPath, e.name)).replaceAll(path.sep, "/")).filter((a) => !FUERA.test(a)).sort();
}

export function complementoSinInternet() {
  let sale;
  return {
    name: "alejandria-sin-internet",
    apply: "build",
    configResolved(c) { sale = path.resolve(c.root, c.build.outDir); },
    closeBundle() {
      if (!fs.existsSync(path.join(sale, "index.html"))) return; // la construcción falló antes
      const archivos = archivosDe(sale), huella = createHash("sha256"), molde = fs.readFileSync(path.join(import.meta.dirname, "sw.js"), "utf8");
      huella.update(molde);
      for (const a of archivos) huella.update(a).update(fs.readFileSync(path.join(sale, a)));
      fs.writeFileSync(path.join(sale, "sw.js"), `const VERSION = "alejandria-${huella.digest("hex").slice(0, 12)}";\nconst ARCHIVOS = ${JSON.stringify(archivos)};\n${molde}`);
    },
  };
}

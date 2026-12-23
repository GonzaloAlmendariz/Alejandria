// Junta los prototipos en un solo HTML, con letras y todo, para abrirlo sin servidor.
// Uso, desde la raíz del repo: npx vite build -c docs/investigacion/prototipos/vite.config.mjs
import fs from "node:fs";
import path from "node:path";
import { defineConfig } from "vite";

const raiz = path.resolve(import.meta.dirname, "../../..");
/** De cada letra queda solo el formato woff2 y el alfabeto latino. */
const soloLatino = { name: "solo-latino", enforce: "pre", transform(c, id) {
  if (!/\.css$/.test(id) || !/node_modules/.test(id)) return;
  return c.replace(/@font-face\s*\{[^}]*\}/g, (f) => (/(cyrillic|greek|vietnamese)[^)]*\.woff2/.test(f) ? "" : f.replace(/,\s*url\([^)]*\.(woff|ttf)\)\s*format\([^)]*\)/g, "")));
} };
const unArchivo = { name: "un-archivo", enforce: "post", generateBundle(_, b) {
  const html = Object.values(b).find((x) => x.fileName.endsWith(".html"));
  let h = String(html.source);
  for (const x of Object.values(b)) {
    const n = path.basename(x.fileName);
    if (x === html) continue;
    if (n.endsWith(".css")) h = h.replace(new RegExp(`<link[^>]*${n}[^>]*>`), () => `<style>${x.source}</style>`);
    else if (x.type === "chunk") h = h.replace(new RegExp(`<script[^>]*${n}[^>]*></script>`), "").replace("</body>", () => `<script type="module">${x.code.replace(/<\/script/g, "<\\/script")}</script>\n</body>`);
    else this.warn(`quedó suelto: ${n}`);
    delete b[x.fileName];
  }
  html.source = h;
} };

export default defineConfig({
  root: import.meta.dirname, base: "./", plugins: [soloLatino, unArchivo],
  server: { host: "127.0.0.1", fs: { allow: [fs.realpathSync(raiz)] } },
  build: { outDir: path.join(raiz, "out/prototipos"), emptyOutDir: true, assetsInlineLimit: 1e7, cssCodeSplit: false, modulePreload: false, chunkSizeWarningLimit: 4000 },
});

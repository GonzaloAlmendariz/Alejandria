import { execFileSync } from "node:child_process";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { complementoAvance } from "./scripts/avance-local.mjs";
import { complementoContenido } from "./scripts/contenido.mjs";
import { letra } from "./scripts/letra.mjs";
import { complementoSinInternet } from "./scripts/sin-internet.mjs";

const port = Number(process.env.PORT) || 5310;

/** La fecha del último cambio de la app. Los que solo tocan documentos o pruebas no cuentan. */
function version() {
  try { return execFileSync("git", ["log", "-1", "--format=%cI", "--", "src", "contenido", "electron", "scripts/sw.js", "index.html", "public", "package.json"], { cwd: import.meta.dirname, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim(); } catch { return ""; } // sin git, la app no muestra su versión
}

export default defineConfig({
  base: "./",
  define: { VERSION_APP: JSON.stringify(version()) },
  css: { postcss: { plugins: [letra()] } },
  plugins: [react(), complementoContenido(import.meta.dirname), complementoAvance(), complementoSinInternet()],
  server: { host: "127.0.0.1", port, strictPort: true, watch: { ignored: ["**/.ipad/**"] } },
  preview: { host: "127.0.0.1", port, strictPort: true },
  build: { chunkSizeWarningLimit: 900, assetsInlineLimit: 0 },
  test: { include: ["pruebas/**/*.test.ts"] },
});

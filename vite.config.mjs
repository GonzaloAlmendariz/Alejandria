import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { complementoAvance } from "./scripts/avance-local.mjs";
import { complementoContenido } from "./scripts/contenido.mjs";
import { complementoSinInternet } from "./scripts/sin-internet.mjs";

const port = Number(process.env.PORT) || 5310;

export default defineConfig({
  base: "./",
  plugins: [react(), complementoContenido(import.meta.dirname), complementoAvance(), complementoSinInternet()],
  server: { host: "127.0.0.1", port, strictPort: true, watch: { ignored: ["**/.ipad/**"] } },
  preview: { host: "127.0.0.1", port, strictPort: true },
  build: { chunkSizeWarningLimit: 900, assetsInlineLimit: 0 },
  test: { include: ["pruebas/**/*.test.ts"] },
});

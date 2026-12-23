// Guarda el avance en la carpeta también cuando la app se abre en un navegador
// con `npm run dev` o `npm run preview`. Solo atiende a esta misma máquina.
import { createRequire } from "node:module";
import os from "node:os";
import path from "node:path";

const { carpetaSugerida, creaAlmacen } = createRequire(import.meta.url)("../electron/avance.cjs");
const LOCAL = /^(127\.0\.0\.1|localhost)(:\d+)?$/;

export function complementoAvance() {
  let almacen;
  const instala = (servidor) => {
    almacen ??= creaAlmacen({
      carpeta: process.env.ALEJANDRIA_CARPETA || carpetaSugerida(),
      espejo: process.env.ALEJANDRIA_ESPEJO || path.join(os.homedir(), ".alejandria", "avance"),
    });
    servidor.middlewares.use("/api/avance", (pedido, respuesta) => {
      const contesta = (codigo, datos) => {
        respuesta.statusCode = codigo;
        respuesta.setHeader("Content-Type", "application/json; charset=utf-8");
        respuesta.setHeader("Cache-Control", "no-store");
        respuesta.end(JSON.stringify(datos));
      };
      // El encabezado propio impide que otra página abierta en el navegador escriba aquí.
      const origen = pedido.headers.origin;
      if (!LOCAL.test(pedido.headers.host ?? "") || (origen && !LOCAL.test(new URL(origen).host)) || pedido.headers["x-alejandria"] !== "1") return contesta(403, { ok: false });
      const intenta = (f) => { try { contesta(200, { ok: true, ...f() }); } catch (e) { contesta(400, { ok: false, mensaje: e.message }); } };
      if (pedido.method === "GET") return intenta(() => almacen.leer());
      if (pedido.method !== "POST") return contesta(405, { ok: false });
      const trozos = [];
      let largo = 0;
      pedido.on("data", (t) => { largo += t.length; if (largo > 20_000_000) pedido.destroy(); else trozos.push(t); });
      pedido.on("end", () => intenta(() => almacen.guardar(JSON.parse(Buffer.concat(trozos).toString("utf8")))));
    });
  };
  return { name: "alejandria-avance", configureServer: instala, configurePreviewServer: instala };
}

// Abre la app de escritorio sobre el servidor de Vite. Es lo que usa el lanzador de la Mac.
import { spawn } from "node:child_process";
import electron from "electron";

const port = process.env.PORT || "5310";
const url = `http://127.0.0.1:${port}`;
let vite = null, ventana = null, cerrando = false;

function cierra(senal = "SIGTERM") {
  if (cerrando) return;
  cerrando = true;
  ventana?.kill(senal);
  vite?.kill(senal);
}
process.on("SIGINT", () => cierra("SIGINT"));
process.on("SIGTERM", () => cierra("SIGTERM"));

async function quienAtiende() {
  try {
    const r = await fetch(url, { signal: AbortSignal.timeout(1000) });
    return (await r.text()).includes("<title>Alejandría</title>") ? "alejandria" : "otro";
  } catch {
    return "nadie";
  }
}

try {
  const hay = await quienAtiende();
  if (hay === "otro") throw new Error(`Otro programa usa el puerto ${port}. Ciérralo o define otro PORT.`);
  if (hay === "nadie") {
    vite = spawn(process.platform === "win32" ? "npm.cmd" : "npm", ["run", "dev"], { stdio: "inherit", env: { ...process.env, PORT: port } });
    for (let i = 0; (await quienAtiende()) !== "alejandria"; i += 1) {
      if (vite.exitCode !== null || i > 150) throw new Error("El servidor de Alejandría no llegó a abrir.");
      await new Promise((s) => setTimeout(s, 150));
    }
  }
  ventana = spawn(electron, ["."], { stdio: "inherit", env: { ...process.env, ALEJANDRIA_DEV_URL: url } });
  ventana.on("exit", (codigo) => { cierra(); process.exitCode = codigo ?? 0; });
} catch (e) {
  console.error(e.message);
  cierra();
  process.exitCode = 1;
}

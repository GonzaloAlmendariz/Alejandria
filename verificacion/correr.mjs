// Corre las comprobaciones de cada capítulo. Necesita Python 3, sin paquetes extra.
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

let mal = 0;
for (const a of fs.readdirSync(import.meta.dirname).filter((x) => /^(cap\d+|guias|historias|laboratorio|errores|calculos|gemelos|recorridos|pasos(_1_a_16)?|parecidos|salidas|repite)\.py$/.test(x)).sort()) {
  const r = spawnSync("python3", [path.join(import.meta.dirname, a)], { encoding: "utf8" });
  process.stdout.write(r.stdout ?? "");
  if (r.status !== 0) { mal++; process.stdout.write(`${a}: FALLA\n${r.stderr ?? r.error}\n`); }
}
const f = spawnSync("python3", [path.join(import.meta.dirname, "comun.py")], { encoding: "utf8" });
process.stdout.write(f.stdout + f.stderr);
process.exitCode = mal || f.status ? 1 : 0;

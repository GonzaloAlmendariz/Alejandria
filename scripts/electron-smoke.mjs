import { spawn } from "node:child_process";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import electronPath from "electron";

const userData = await mkdtemp(path.join(tmpdir(), "alejandria-humo-"));
const executablePath = process.argv[2] || electronPath;

try {
  const result = await new Promise((resolve, reject) => {
    let stdout = "";
    const child = spawn(executablePath, process.argv[2] ? [] : [".", ...(process.env.CI || process.getuid?.() === 0 ? ["--no-sandbox"] : [])], {
      stdio: ["inherit", "pipe", "pipe"],
      env: {
        ...process.env,
        ALEJANDRIA_HUMO: "1",
        ALEJANDRIA_DATOS: userData,
        ALEJANDRIA_CARPETA: path.join(userData, "carpeta")
      }
    });
    child.stdout.on("data", (chunk) => {
      const text = chunk.toString();
      stdout += text;
      process.stdout.write(text);
    });
    child.stderr.on("data", (chunk) => process.stderr.write(chunk));
    child.once("error", reject);
    child.once("exit", (code) => resolve({ exitCode: code ?? 1, stdout }));
  });
  if (result.exitCode !== 0 || !result.stdout.includes("ALEJANDRIA_HUMO ")) {
    if (result.exitCode === 0) console.error("Electron terminó sin completar la prueba de runtime.");
    process.exitCode = result.exitCode || 1;
  }
} finally {
  await rm(userData, { recursive: true, force: true });
}

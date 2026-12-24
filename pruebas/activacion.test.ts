import fs from "node:fs";
import { createRequire } from "node:module";
import os from "node:os";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { pasoActual, pasos } from "../src/avance/activacion";
import type { EstadoIpad } from "../src/avance/almacen";

const { hayIpad, mira } = createRequire(import.meta.url)("../electron/ipad.cjs");
const toca = (e: Partial<EstadoIpad>) => { const p = pasos({ ok: true, ...e }); return p[pasoActual(p)]?.id ?? "listo"; };
const red = (iOS: object[] = []) => ({ BackendState: "Running", Self: { DNSName: "mac.red-de-prueba.ts.net.", UserID: 7 }, User: { 7: { LoginName: "ana@ejemplo.com" } }, Peer: Object.fromEntries(iOS.map((p, i) => [`k${i}`, p])) });

describe("activación del iPad por pasos", () => {
  const mac = { hay: true, conectado: true, activo: true }, visto = { t: 1, version: "", icono: false };
  it("muestra el primer paso que falta", () => {
    expect(toca({})).toBe("tailscale-mac");
    expect(toca({ hay: true })).toBe("cuenta");
    expect(toca({ hay: true, conectado: true })).toBe("permiso");
    expect(toca(mac)).toBe("tailscale-ipad");
    expect(toca({ ...mac, ipadEnRed: true })).toBe("abrir");
    expect(toca({ ...mac, visto })).toBe("icono");
    expect(toca({ ...mac, visto: { ...visto, icono: true } })).toBe("listo");
  });
  it("vuelve al paso que se deshizo", () => {
    const listo = { ...mac, visto: { ...visto, icono: true } };
    expect(toca({ ...listo, conectado: false })).toBe("cuenta");
    expect(toca({ ...listo, problema: "La dirección cambió" })).toBe("permiso");
  });
  it("reconoce el iPad por la misma cuenta, no por ser un equipo ajeno compartido", () => {
    expect(hayIpad(red([{ OS: "iOS", UserID: 7 }]))).toBe(true);
    expect(hayIpad(red([{ OS: "iOS", UserID: 8 }, { OS: "macOS", UserID: 7 }]))).toBe(false);
    expect(hayIpad({})).toBe(false);
  });
  it("pregunta a Tailscale sin cambiar nada", async () => {
    const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "alejandria-activacion-")), programa = path.join(tmp, "tailscale");
    const contesta = (x: object) => fs.writeFileSync(programa, `#!/bin/sh\necho "$@" >> "${tmp}/pedidos"\ncat <<'FIN'\n${JSON.stringify(x)}\nFIN\n`, { mode: 0o755 });
    contesta(red([{ OS: "iOS", UserID: 7 }]));
    expect(await mira(programa)).toEqual({ conectado: true, motivo: "", ipadEnRed: true });
    contesta({ ...red(), BackendState: "Stopped" });
    expect(await mira(programa)).toMatchObject({ conectado: false, motivo: expect.stringContaining("no conectado") });
    expect(new Set(fs.readFileSync(`${tmp}/pedidos`, "utf8").trim().split("\n"))).toEqual(new Set(["status --json"]));
    fs.rmSync(tmp, { recursive: true });
  });
});

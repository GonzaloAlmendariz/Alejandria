import { execFileSync } from "node:child_process";
import { expect, it } from "vitest";

/** Archivos de una misma carpeta que solo se distinguen por mayúsculas, sin contar la extensión. */
const chocan = (rutas: string[]) => {
  const m = new Map<string, Set<string>>();
  // Una carpeta también choca con otra, así que se mira cada tramo de la ruta.
  for (const r of rutas) { const t = r.split("/"); t.forEach((_, i) => { const x = t.slice(0, i + 1).join("/").replace(/(?<=[^/])\.[^/]*$/, ""), k = x.toLowerCase(); m.set(k, (m.get(k) ?? new Set()).add(x)); }); }
  return [...m.values()].filter((v) => v.size > 1).map((v) => [...v].sort().join(" y "));
};

it("ningún archivo choca con otro en la Mac, que no distingue mayúsculas", () => {
  expect(chocan(["src/comun/Camino.tsx", "src/comun/camino.ts", "src/pantallas/Camino.tsx", "a/b.css", "a/b.ts"])).toEqual(["src/comun/Camino y src/comun/camino"]);
  const rutas = execFileSync("git", ["ls-files", "--cached", "--others", "--exclude-standard", "-z"], { cwd: `${import.meta.dirname}/..`, encoding: "utf8" }).split("\0").filter(Boolean);
  expect(rutas.length).toBeGreaterThan(300);
  expect(chocan(rutas)).toEqual([]);
});

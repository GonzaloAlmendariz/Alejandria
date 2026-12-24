import { expect, it } from "vitest";
// @ts-expect-error: guion de compilación, sin tipos
import { agranda } from "../scripts/letra.mjs";

it("multiplica la letra y su interlínea, y deja lo demás", () => {
  expect(agranda("400 18px/28px var(--lectura)")).toBe("400 calc(18px*var(--letra))/calc(28px*var(--letra)) var(--lectura)");
  expect(agranda("500 56px/56px var(--lectura)")).toBe("500 calc(56px*var(--letra-titulo))/calc(56px*var(--letra-titulo)) var(--lectura)");
  expect(agranda("600 20px/1 var(--interfaz)")).toBe("600 calc(20px*var(--letra))/1 var(--interfaz)");
  for (const v of ["1.04em", "var(--t-nota)", "min(56px,4.7vw)", "calc(18px*var(--letra))"]) expect(agranda(v)).toBe(v);
});

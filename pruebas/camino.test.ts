import { expect, it } from "vitest";
import { sigueCamino, type Parada } from "../src/comun/camino";

const p = (id: string, n: number, k = `${id}${n}`): Parada => ({ id, k, n }), ids = (l: Parada[]) => l.map((x) => x.id).join(" ");

it("crece al pasar de una ficha a otra y empieza de cero desde otra pantalla", () => {
  let l = sigueCamino([], p("a", 1), null);
  l = sigueCamino(l, p("b", 2), "a1"); l = sigueCamino(l, p("c", 3), "b2");
  expect(ids(l)).toBe("a b c");
  expect(ids(sigueCamino(l, p("z", 9), null))).toBe("z");
});
it("volver conserva las de adelante, y seguir desde ahí las olvida", () => {
  const l = [p("a", 1), p("b", 2), p("c", 3)];
  expect(sigueCamino(l, p("a", 1), "c3")).toBe(l);
  expect(ids(sigueCamino(l, p("d", 2), "a1"))).toBe("a d");
});
it("guarda cinco como máximo y no repite una ficha", () => {
  const l = ["a", "b", "c", "d", "e"].map((x, i) => p(x, i));
  expect(ids(sigueCamino(l, p("f", 5), "e4"))).toBe("b c d e f");
  expect(ids(sigueCamino(l, p("a", 5), "e4"))).toBe("b c d e a");
});

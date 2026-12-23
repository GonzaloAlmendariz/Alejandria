import { expect, it } from "vitest";
import { propios } from "../src/comun/algebra";

it("halla los valores propios de matrices simétricas", () => {
  expect(propios([[5, 3], [3, 5]]).l.map((x) => +x.toFixed(9))).toEqual([8, 2]);
  expect(propios([[1, 0.5, 0.5], [0.5, 1, 0.5], [0.5, 0.5, 1]]).l.map((x) => +x.toFixed(9))).toEqual([2, 0.5, 0.5]);
});
it("cada vector propio sale por la misma recta", () => {
  const S = [[4, 1, -2], [1, 3, 0.5], [-2, 0.5, 6]], { l, v } = propios(S);
  v.forEach((w, k) => S.forEach((r, i) => expect(r.reduce((a, b, j) => a + b * w[j], 0)).toBeCloseTo(l[k] * w[i], 9)));
});

import { expect, it } from "vitest";
import { combina, cuantil, lee, num, Phi, S2, Sxy } from "../src/comun/numeros";

it("lee lo que escribe una persona", () => {
  for (const [t, v] of [["−3/50", -0.06], ["0,5", 0.5], [".25", 0.25], ["40 %", 0.4], ["-2", -2]] as const) expect(lee(t)).toBeCloseTo(v, 12);
  for (const t of ["", "abc", "1/", "1/2/3", "--2"]) expect(lee(t)).toBeNaN();
});
it("varianza, covarianza y combinaciones", () => { expect(S2([2, 4, 6, 8])).toBeCloseTo(20 / 3, 12); expect(Sxy([1, 2, 3], [2, 4, 6])).toBe(2); expect(combina([1, 2, 3, 4, 5], 2)).toHaveLength(10); });
it("la normal coincide con valores conocidos", () => { expect(Phi(1.96)).toBeCloseTo(0.9750021, 6); expect(Phi(-1)).toBeCloseTo(0.1586553, 6); expect(Phi(3.5)).toBeCloseTo(0.9997674, 6); expect(cuantil(0.975)).toBeCloseTo(1.959964, 5); });
it("el menos es tipográfico y no hay menos cero", () => { expect(num(-0.001)).toBe("0"); expect(num(-1.5)).toBe("−1.5"); });

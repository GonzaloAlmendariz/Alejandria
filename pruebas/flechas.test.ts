import { describe, expect, it } from "vitest";
import { despejado, salidas, tacha, tira, trazo, type Arco, type Caja } from "../src/comun/flechas";

const arco = (p: [number, number], q: [number, number], k: number): Arco => ({ p, q, c: tira(p, q, k) });
/** La nota "cada punto es el promedio de una muestra: toca uno", como sale en la computadora. */
const NOTA: Caja[] = [{ x: 2, r: 190, y: 9, b: 22 }, { x: 2, r: 184, y: 30, b: 43 }], MARCO: Caja = { x: 0, r: 1090, y: 0, b: 210 };

describe("flechas de las notas", () => {
  it("la flecha que tachaba su propia nota sale por otro lado", () => {
    const antes = arco([56, 48], [464, 118], -0.16);
    expect(tacha(antes, NOTA)).toBeGreaterThan(0);
    const b = despejado(antes, NOTA, { inicios: salidas(NOTA), marco: MARCO });
    expect(tacha(b, NOTA)).toBe(0);
    expect(b.q).toEqual(antes.q);
  });
  it("la que no tacha nada queda igual", () => {
    const a = arco([56, 60], [80, 160], 0.16);
    expect(despejado(a, NOTA, { inicios: salidas(NOTA) })).toBe(a);
  });
  it("un arco largo no se salta una letra angosta", () => {
    expect(tacha(arco([0, 0], [1200, 0], 0), [{ x: 605, r: 613, y: -5, b: 5 }])).toBeGreaterThan(0);
  });
  it("rodea un texto que queda en medio", () => {
    const n: Caja[] = [{ x: 45, r: 57, y: 40, b: 60 }], a = arco([50, 100], [50, 20], 0.02);
    expect(tacha(despejado(a, n), n)).toBe(0);
  });
  it("si nada queda limpio, devuelve un arco que se puede dibujar", () => {
    expect(trazo(despejado(arco([10, 10], [90, 90], 0.1), [{ x: -500, r: 500, y: -500, b: 500 }]))).not.toMatch(/NaN|Infinity/);
  });
});

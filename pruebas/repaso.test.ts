import { describe, expect, it } from "vitest";
import { preguntaDe } from "../src/avance/repaso";
import type { Evento } from "../src/avance/eventos";
import type { Problema } from "../src/tipos";

const problema = (titulo: string, mas: Partial<Problema> = {}): Problema => ({ titulo, html: "", errores: [], pistas: [], solucion: "s", ...mas });

const veces = (n: number): Evento[] => Array.from({ length: n }, (_, i) => ({ v: 1, id: `evento-${i}-prueba`, t: i, aparato: "eq-prueba", tipo: "respuesta", ficha: "f", ejercicio: "otro", bien: true, ayuda: false, clase: "calcular" }));

describe("qué pregunta el repaso", () => {
  const ps = [problema("calcular", { respuesta: { valor: 1, tol: 0, dice: "" } }), problema("elegir", { opciones: [] }), problema("demostrar")];
  it("también hace volver los problemas de demostrar", () => {
    const vistos = [0, 1, 2, 3].map((v) => preguntaDe("f", ["x"], ps, veces(v))).map((q) => (q && "p" in q ? q.p.titulo : "variante"));
    expect(vistos).toEqual(["variante", "calcular", "elegir", "demostrar"]);
  });
  it("vuelve a empezar al terminar la vuelta", () => expect(preguntaDe("f", [], ps, veces(3))).toEqual({ p: ps[0], k: 0 }));
  it("sin problemas no pregunta nada", () => expect(preguntaDe("f", [], [], veces(5))).toBeNull());
});

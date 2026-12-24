import { describe, expect, it } from "vitest";
import { motivoDe, preguntaDe } from "../src/avance/repaso";
import { avanceDe, dia, type Evento, type Seguridad } from "../src/avance/eventos";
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

describe("motivo y seguridad", () => {
  const cero = Date.UTC(2026, 0, 5, 17), r = (d: number, bien = true, seguridad?: Seguridad, ayuda = false) => ({ v: 1, id: `r-${d}-${bien}-prueba`, t: cero + d * 86_400_000, aparato: "eq-prueba", tipo: "respuesta", ficha: "f", ejercicio: "f-p1", bien, ayuda, clase: "calcular", ...(seguridad && { seguridad }) }) as Extract<Evento, { tipo: "respuesta" }>;
  const motivo = (antes: Evento[], u: ReturnType<typeof r>) => motivoDe(avanceDe("f", antes), avanceDe("f", [...antes, u]), u, dia(u.t));
  it("un acierto al tanteo repite el plazo y no adelanta la fecha", () => {
    const e = [r(0), r(2)];
    expect(avanceDe("f", [...e, r(9, true, "tanteo")])).toMatchObject({ escalon: 1, debe: dia(cero) + 16 });
    expect(avanceDe("f", [...e, r(9, true, "seguro")])).toMatchObject({ escalon: 2, debe: dia(cero) + 30 });
    expect(avanceDe("f", [...e, r(3, true, "tanteo")]).debe, "antes de tiempo no mueve la fecha").toBe(dia(cero) + 9);
  });
  it("lo respondido antes, sin seguridad, se calcula igual que con «Creo que sí»", () => expect(avanceDe("f", [r(0), r(2), r(9)])).toEqual(avanceDe("f", [r(0), r(2), r(9, true, "creo")])));
  it("dice por qué vuelve en esa fecha", () => {
    expect(motivo([], r(0))).toBe("Es la primera respuesta de esta ficha.");
    expect(motivo([r(0), r(2)], r(12))).toBe("Acertaste 10 días después del último repaso. El plazo era de 7 días.");
    expect(motivo([r(0), r(2)], r(4))).toBe("La respuesta llegó antes de tiempo y la fecha no cambia.");
    expect(motivo([r(0), r(2)], r(9, true, "tanteo"))).toBe("Un acierto al tanteo no alarga el plazo, que sigue en 7 días.");
    expect(motivo([r(0), r(2)], r(9, false))).toBe("Con un acierto, el plazo siguiente será de 2 días.");
    expect(motivo([r(0), r(2), r(9, false)], r(11))).toBe("Error corregido. El plazo vuelve a ser de 2 días.");
    expect(motivo([r(0), r(2)], r(9, true, "seguro", true))).toBe("La ayuda abierta hoy cuenta como un error. Con un acierto, el plazo siguiente será de 2 días.");
  });
});

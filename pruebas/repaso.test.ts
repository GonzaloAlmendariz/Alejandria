import { describe, expect, it } from "vitest";
import { diasAbierta, fichasDe, gemeloDe, motivoDe, preguntaDe, quitadas, sesionDe } from "../src/avance/repaso";
import { avanceDe, dia, paraHoy, type Evento, type Seguridad } from "../src/avance/eventos";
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
  it("un problema con versiones cambia de números y, si falló, vuelve él", () => {
    const cambia = (id: string) => id === "f-p2", u = (ejercicio: string, bien = false): Evento => ({ ...veces(1)[0], id: `u-${ejercicio}`.replace("@", "-"), ejercicio, bien } as Evento);
    expect(preguntaDe("f", [], ps, veces(1), cambia)).toEqual({ e: "f-p2", semilla: 3 });
    expect(preguntaDe("f", [], ps, [u("f-p2")], cambia), "falló en la ficha").toEqual({ e: "f-p2", semilla: 3 });
    expect(preguntaDe("f", [], ps, [...veces(3), u("f-p2@5")], cambia), "falló en el repaso").toEqual({ e: "f-p2", semilla: 6 });
    expect(preguntaDe("f", [], ps, [u("f-p2@5")]), "si la versión desaparece, vuelve el de la ficha").toEqual({ p: ps[1], k: 1 });
  });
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

describe("fichas dentro y fuera del repaso", () => {
  const cero = Date.UTC(2026, 0, 5, 17), hoy = dia(cero), base = (d: number) => ({ v: 1 as const, t: cero + d * 86_400_000, aparato: "eq-prueba" });
  const marca = (d: number, valor: string): Evento => ({ ...base(d), id: `marca-${d}-${valor}`, tipo: "ajuste", clave: "repaso:f", valor }), abrio = (d: number, k = 0): Evento => ({ ...base(d), id: `abrio-${d}-${k}`, tipo: "abrio", ficha: "f" });
  const r = (d: number): Evento => ({ ...base(d), id: `r-${d}-prueba`, tipo: "respuesta", ficha: "f", ejercicio: "f-p1", bien: true, ayuda: false, clase: "calcular" }), f = [{ id: "f", cap: 1 }];
  it("una ficha agregada sale a los dos días, y deshacerlo la deja fuera", () => {
    expect(paraHoy(f, [abrio(0), marca(0, "dentro")], hoy + 1)).toEqual([]);
    expect(paraHoy(f, [abrio(0), marca(0, "dentro")], hoy + 2).map((x) => x.id)).toEqual(["f"]);
    expect(avanceDe("f", [abrio(0), marca(0, "dentro"), marca(0, "")]).debe).toBeNull();
  });
  it("una ficha quitada no sale, conserva su avance y puede volver", () => {
    const e = [r(0), marca(1, "fuera")];
    expect(avanceDe("f", e)).toMatchObject({ estado: "en marcha", debe: null, ultimo: hoy }); expect(quitadas(e)).toEqual(["f"]); expect(paraHoy(f, e, hoy + 30)).toEqual([]);
    expect(avanceDe("f", [...e, marca(3, "dentro")])).toEqual(avanceDe("f", [r(0)]));
  });
  it("cuenta días distintos, no aperturas", () => expect(diasAbierta("f", [abrio(0), abrio(0, 1), abrio(2)])).toBe(2));
  it("las fichas de una guía salen una vez y en orden", () => expect(fichasDe({ html: '<a data-termino="b">b</a>', pasos: [{ html: '<a data-termino="a">a</a><a data-termino="b">b</a>' }] })).toEqual(["b", "a"]));
});

describe("el problema gemelo en la sesión", () => {
  const cero = Date.UTC(2026, 0, 5, 17), hoy = dia(cero), base = (d: number, id: string) => ({ v: 1 as const, id: `${id}-${d}-prueba`, t: cero + d * 86_400_000, aparato: "eq-prueba" });
  const apuesta = (d: number, dinamica = "x"): Evento => ({ ...base(d, `d-${dinamica}`), tipo: "dinamica", dinamica, apuesta: 1, seguridad: "creo", real: 2, cerca: false, decision: "", semilla: 1 });
  const abrio = (ficha: string): Evento => ({ ...base(0, `a-${ficha}`), tipo: "abrio", ficha }), r = (d: number, ficha: string, ejercicio = `${ficha}-p1`): Evento => ({ ...base(d, `r-${ejercicio}`), tipo: "respuesta", ficha, ejercicio, bien: true, ayuda: false, clase: "calcular" });
  const ds = [{ id: "x", fichas: ["g"] }, { id: "y", fichas: ["h"] }], fs = ["a", "b", "c", "d", "e", "f", "g", "h"].map((id, k) => ({ id, cap: k + 1 })), ids = (e: Evento[], d: number) => sesionDe(fs, ds, e, hoy + d).map((f) => f.id);
  const llena = ["a", "b", "c", "d", "e", "f"].map((f) => r(0, f));
  it("llega a los dos días de la apuesta, si la ficha se abrió", () => {
    expect(ids([abrio("g"), apuesta(0)], 1)).toEqual([]); expect(ids([abrio("g"), apuesta(0)], 2)).toEqual(["g"]); expect(ids([apuesta(0)], 5)).toEqual([]);
  });
  it("ocupa un lugar y no agrega otro", () => {
    expect(ids(llena, 2)).toHaveLength(5);
    expect(ids([...llena, abrio("g"), apuesta(0)], 2)).toEqual(["a", "b", "c", "d", "g"]);
  });
  it("respondido hoy, sigue contando y no sale otro el mismo día", () => {
    const e = [...llena, abrio("g"), abrio("h"), apuesta(0), apuesta(0, "y"), r(2, "g", "laboratorio-x")];
    expect(gemeloDe(ds, e, hoy + 2)).toBeNull(); expect(ids(e, 2)).toHaveLength(4); expect(gemeloDe(ds, e, hoy + 3)?.id).toBe("y");
    expect(ids([...e, r(2, "a"), r(2, "b"), r(2, "c"), r(2, "d")], 2)).toEqual([]);
  });
  it("no vuelve si ya se respondió ni si la ficha salió del repaso", () => {
    expect(gemeloDe(ds, [abrio("g"), apuesta(0), r(0, "g", "laboratorio-x")], hoy + 9)).toBeNull();
    expect(gemeloDe(ds, [abrio("g"), apuesta(0), { ...base(1, "fuera"), tipo: "ajuste", clave: "repaso:g", valor: "fuera" }], hoy + 9)).toBeNull();
  });
});

import { describe, expect, it, vi, beforeEach } from "vitest";
import { quitados, vigentes, type Datos, type Evento } from "../src/avance/eventos";
import { filas, resumen } from "../src/avance/historial";

let n = 0;
const T = Date.UTC(2026, 0, 5, 17), ev = (d: Datos, x: Partial<Evento> = {}) => ({ v: 1, id: `evento-${String(++n).padStart(6, "0")}`, t: T + n * 1000, aparato: "eq-prueba", ...d, ...x }) as Evento;
const nota = (texto: string) => ev({ tipo: "nota", ficha: "varianzas", clase: "duda", texto }), anula = (de: string) => ev({ tipo: "anula", de });

describe("quitar y recuperar", () => {
  it("anular el anula devuelve el registro, y se puede repetir", () => {
    const a = nota("a"), q = anula(a.id), r = anula(q.id), q2 = anula(a.id), v = (...e: Evento[]) => vigentes(e, T + 86_400_000).length;
    expect([v(a), v(a, q), v(a, q, r), v(a, q, r, q2), v(q2, r, q, a)]).toEqual([1, 0, 1, 0, 0]);
  });
  it("si dos equipos quitaron lo mismo, recuperar uno solo no alcanza", () => {
    const a = nota("a"), q = anula(a.id), otro = anula(a.id);
    expect(quitados([a, q, otro, anula(q.id)]).has(a.id)).toBe(true);
    expect(quitados([a, q, otro, anula(q.id), anula(otro.id)]).has(a.id)).toBe(false);
  });
  it("un archivo dañado con un círculo no detiene la app", () => {
    const x = ev({ tipo: "anula", de: "evento-circulo-b" }, { id: "evento-circulo-a" }), y = ev({ tipo: "anula", de: "evento-circulo-a" }, { id: "evento-circulo-b" });
    expect(() => quitados([x, y, nota("a")])).not.toThrow();
  });
});

describe("lista del historial", () => {
  const nombres = { ficha: () => "Cuatro varianzas", dinamica: (x: string) => x };
  const r = ev({ tipo: "respuesta", ficha: "varianzas", ejercicio: "varianzas-p2", bien: true, ayuda: false, clase: "calcular" }), a = nota("hola"), aj = ev({ tipo: "ajuste", clave: "guardada:x", valor: "1" });
  it("dice qué se hizo, lo más nuevo primero y sin ajustes", () => {
    expect(filas([r, a, aj], new Map(), "todo", nombres).map((f) => [f.que, f.mas])).toEqual([["Nota en Cuatro varianzas", 'Duda: "hola"'], ["Respuesta correcta en Cuatro varianzas", "Problema 2, sin ayuda"]]);
    expect(filas([r, a], new Map([[a.id, 1]]), "todo", nombres)).toHaveLength(1);
    expect(filas([r, a], new Map([[a.id, 1]]), "quitados", nombres)).toMatchObject([{ id: a.id, quitado: true }]);
  });
  it("resume lo que trajo una copia", () => expect(resumen([r, a])).toBe("Registros agregados: 2. Respuestas: 1. Notas: 1. Fecha: 5 de enero de 2026."));
});

describe("cargar una copia y deshacer", () => {
  let m: typeof import("../src/avance/almacen");
  // Traer el módulo va aquí, con su propio plazo: la primera vez puede tardar y no debe contar como falla del avance.
  beforeEach(async () => { vi.resetModules(); vi.stubGlobal("location", { hostname: "ejemplo.invalid", protocol: "http:" }); vi.stubGlobal("window", {}); vi.stubGlobal("matchMedia", () => ({ matches: false })); vi.stubGlobal("indexedDB", undefined); m = await import("../src/avance/almacen"); }, 60_000);
  it("deshacer deja la app como estaba sin borrar nada, y cargar de nuevo lo devuelve", async () => {
    const mia = m.anota({ tipo: "nota", ficha: "varianzas", clase: "duda", texto: "mía" });
    const suya = nota("de la copia"), otra = nota("quitada en el otro equipo"), copia = [suya, otra, anula(otra.id), anula(mia.id)].map((e) => JSON.stringify(e)).join("\n");
    const textos = () => m.avanceActual().eventos.flatMap((e) => (e.tipo === "nota" ? [e.texto] : []));
    const una = await m.trae(copia);
    expect(una.agregados).toHaveLength(4); expect(textos()).toEqual(["de la copia"]);
    const habia = m.completo().eventos.length;
    m.deshaceCarga(una.agregados.map((e) => e.id));
    expect(textos()).toEqual(["mía"]); expect(m.completo().eventos.length).toBeGreaterThan(habia);
    const dos = await m.trae(copia);
    expect(dos.agregados).toHaveLength(4); expect(textos()).toEqual(["de la copia"]);
    expect((await m.trae(copia)).agregados).toHaveLength(0);
    m.quita([suya.id]); // a mano
    await m.trae(copia); expect(textos()).toEqual([]);
  });
});

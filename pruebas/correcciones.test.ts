import { expect, it } from "vitest";
import datos from "../contenido/correcciones.json";
import { claveDe, corregidas, diaDe } from "../src/avance/correcciones";
import { dia, reconoce, type Datos, type Evento } from "../src/avance/eventos";
// @ts-expect-error módulo de construcción sin tipos
import { todo } from "../scripts/contenido.mjs";

let n = 0;
const en = (f: string) => Date.parse(`${f}:00-05:00`), e = (f: string, d: Datos): Evento => ({ v: 1, id: `prueba-${String(++n).padStart(6, "0")}`, t: en(f), aparato: "mac-prueba", ...d });
const C = [{ id: "a", fecha: "2026-12-24", parte: "Problemas", fichas: ["deff", "icc"], antes: "x", ahora: "y", motivo: "z" }];
const abrio = (f: string, ficha: string) => e(f, { tipo: "abrio", ficha });

it("avisa solo de fichas leídas antes de corregirse", () => {
  const l = [abrio("2026-12-23T10:00", "deff"), abrio("2026-12-26T10:00", "deff"), abrio("2026-12-25T10:00", "icc")];
  expect([...corregidas(l, Infinity, C).keys()]).toEqual(["deff"]);
  expect(corregidas(l, Infinity, C).get("deff")![0].leida).toBe(en("2026-12-26T10:00"));
  // La visita que empieza ahora no cuenta como lectura anterior.
  expect(corregidas([abrio("2026-12-24T10:00", "icc")], en("2026-12-24T10:00"), C).size).toBe(0);
  // Diez de la noche del 24 en Lima todavía es 24.
  expect(dia(en("2026-12-24T22:00"))).toBe(diaDe("2026-12-24"));
});

it("marcada como leída no vuelve, y deshacer la recupera sin borrar nada", () => {
  const l = [abrio("2026-12-23T10:00", "deff")], leida = e("2026-12-26T10:00", { tipo: "ajuste", clave: claveDe(C[0], "deff"), valor: "leida" });
  expect(reconoce(leida)).toBe(true);
  expect(corregidas([...l, leida], Infinity, C).size).toBe(0);
  expect(corregidas([...l, leida, e("2026-12-26T10:01", { tipo: "ajuste", clave: claveDe(C[0], "deff"), valor: "" })], Infinity, C).size).toBe(1);
});

/** Se leen una sola vez, y fuera de las pruebas: con cientos de fichas tarda más de lo que se le da a una sola. */
const { fichas } = todo(`${import.meta.dirname}/..`);

it("los pasos de una sección tienen títulos distintos: con el título se ubican las notas", () => {
  for (const f of fichas) for (const s of f.secciones) { const t = (s.partes ?? []).map((p: { titulo: string }) => p.titulo); expect(new Set(t).size, `${f.id}, ${s.tipo}`).toBe(t.length); }
});

it("cada corrección tiene su clave, su fecha y fichas que existen", () => {
  const ids = new Set(fichas.map((f: { id: string }) => f.id));
  expect(new Set(datos.map((c) => c.id)).size).toBe(datos.length);
  for (const c of datos) { expect(c.id).toMatch(/^[a-z0-9-]+$/); expect(Number.isInteger(diaDe(c.fecha)), c.id).toBe(true); expect(c.fichas.filter((f) => !ids.has(f)), c.id).toEqual([]); }
});

import path from "node:path";
import { describe, expect, it } from "vitest";
import { media } from "../src/comun/numeros";
import { GASTO, MU, PARADAS } from "../src/figuras/ciudad3d";
// @ts-expect-error módulo de construcción sin tipos
import { todo } from "../scripts/contenido.mjs";
import { JUEGOS } from "../src/laboratorio";
import { apuestas, calibra, cerca, compara, explica, historial, porRevisar, sinResultado, type Apuesta } from "../src/laboratorio/apuestas";
import { algunGrupo, diferencia, encuentra, errorDerrame, FALSOS, mira, peores, sesgoPerdida, subePeores } from "../src/laboratorio/impacto";
import { ATENCION, atraso, concurso, espera, esperaMedia, ganancia, todasATiempo } from "../src/laboratorio/empresa";
import { empresa, inscritos, mejora, prueba } from "../src/laboratorio/conducta";
import { cincoAlAzar, CUADROS, PROMEDIO } from "../src/laboratorio/parcelas";
import { CON, conRitmo, paralelo } from "../src/laboratorio/sinPrograma";
import type { Dinamica, Ficha } from "../src/tipos";
import { audita, brecha, cercanos, cuesta, dosEtapas, encuestaRegiones, errorCuatro, errorDosEtapas, estudio, mejor, ordenaBien, PILOTOS, promedio, REGIONES, repite, reparte, segunPiloto, tramoDibujado, visita, VISITAS, type Medida } from "../src/laboratorio/cuentas";

const desv = (l: number[], c = media(l)) => Math.sqrt(media(l.map((x) => (x - c) ** 2)));

describe("laboratorio", () => {
  it("cinco parcelas al azar aciertan en promedio y un punto del mapa favorece a las grandes", () => {
    expect(CUADROS.length).toBe(101); expect(CUADROS.reduce((a, b) => a + b)).toBe(200);
    expect(Math.abs(media(repite(8000, 3, (r) => cincoAlAzar("parcela", r))) - PROMEDIO)).toBeLessThan(0.05);
    expect(Math.abs(media(repite(8000, 3, (r) => cincoAlAzar("punto", r))) - 6.07)).toBeLessThan(0.1);
  });
  it("la doble resta y el ritmo previo dan los puntos del texto", () => { expect([paralelo(CON.igual), paralelo(CON.mas), conRitmo(CON.igual), conRitmo(CON.mas)]).toEqual([19, 19, 19, 21]); });
  it("los peores suben solos lo que dice la cuenta, y los elegidos al azar no", () => {
    for (const parte of [0.8, 0.5, 0.2]) for (const malos of [true, false]) expect(Math.abs(media(repite(3000, 4, (r) => { const y = peores(parte, malos, r); return y.despues - y.antes; })) - subePeores(parte, malos)), `${parte} ${malos}`).toBeLessThan(0.15);
  });
  it("mirar varias veces da las falsas alarmas anunciadas", () => {
    for (const k of [1, 2, 5, 10]) expect(Math.abs(100 * media(repite(40000, 8, (r) => (mira(k, r).si ? 1 : 0))) - FALSOS[k]), `${k}`).toBeLessThan(0.6);
  });
  it("las personas que faltan inclinan la comparación solo si faltan en un grupo", () => {
    for (const p of ["mucho", "poco"] as const) for (const dos of [true, false]) expect(Math.abs(media(repite(3000, 6, (r) => encuentra(p, dos, r).x)) - sesgoPerdida(p, dos)), `${p} ${dos}`).toBeLessThan(1.5);
  });
  it("el derrame y los subgrupos dan los números del texto", () => {
    expect([diferencia(6, false), diferencia(6, true)]).toEqual([4, 10]);
    expect(1.96 * errorDerrame(true)).toBeCloseTo(4.6, 1); expect(1.96 * errorDerrame(false)).toBeCloseTo(2.6, 1);
    expect([algunGrupo(10, false), algunGrupo(20, false), algunGrupo(10, true)].map(Math.round)).toEqual([40, 64, 5]);
  });
  it("la oferta más baja, la fila y las tareas juntas dan lo que dice la cuenta", () => {
    for (const n of [2, 5, 10]) for (const u of [0.1, 0.2]) expect(Math.abs(media(repite(8000, 5, (r) => concurso(n, u, r).x)) - ganancia(n, u)), `${n} ${u}`).toBeLessThan(0.6);
    for (const [k, p] of [[1, 0.8], [2, 0.8], [5, 0.8], [10, 0.8], [5, 0.9], [5, 0.95]]) expect(Math.abs(100 * media(repite(20000, 7, (r) => (atraso(k, p, r) <= 0 ? 1 : 0))) - todasATiempo(k, p)), `${k} ${p}`).toBeLessThan(1.2);
    for (const o of [0.5, 0.8, 0.9]) for (const v of [1, 2] as const) expect(Math.abs(media(repite(60000, 9, (r) => espera(o, v, r))) / esperaMedia(o, v) - 1), `${o} ${v}`).toBeLessThan(0.03);
  });
  it("la espera de la cuenta sale también al atender a una persona tras otra", () => {
    const [total] = repite(1, 11, (r) => { let libre = 0, llega = 0, suma = 0; const n = 400000; for (let i = 0; i < n; i++) { llega += (-ATENCION / 0.8) * Math.log(1 - r()); const empieza = Math.max(llega, libre); suma += empieza - llega; libre = empieza - ATENCION * Math.log(1 - r()); } return suma / n; });
    expect(Math.abs(total / esperaMedia(0.8, 1) - 1)).toBeLessThan(0.05);
  });
  it("el ancho de una montaña dibujada", () => {
    expect(tramoDibujado([0, 0, 0], 2)).toBe(0);
    expect(tramoDibujado([0, 5, 0], 2)).toBeCloseTo(1.9);
    expect(tramoDibujado([5, 5, 5, 5], 2)).toBeCloseTo(7.6);
    expect(tramoDibujado([1, 0, 0, 9], 2)).toBeCloseTo(2 * (3 + 0.875 / 0.9 - 0.25));
  });
  it("seguir una prueba piloto chica empeora el reparto si los distritos se parecen", () => {
    const prueba = (S: number[]) => { const l = repite(4000, 21, (r) => segunPiloto(S, 5, r)), igual = errorCuatro([25, 25, 25, 25], S); for (const y of l.slice(0, 50)) { expect(y.n.reduce((a, b) => a + b)).toBe(100); expect(Math.min(...y.n)).toBeGreaterThanOrEqual(5); } return [media(l.map((y) => (y.x > igual + 1e-9 ? 100 : 0))), 100 * (media(l.map((y) => y.x)) / igual - 1)]; };
    const [peor, sube] = prueba(PILOTOS.iguales), [mal, baja] = prueba(PILOTOS.distintos);
    expect(peor).toBeGreaterThan(86); expect(peor).toBeLessThan(95); expect(sube).toBeGreaterThan(5); expect(sube).toBeLessThan(7);
    expect(mal).toBeLessThan(5); expect(baja).toBeLessThan(-13); expect(baja).toBeGreaterThan(-17);
  });
  it("la región que de verdad está primera sale primera 23 de cada 100 veces", () => {
    const veces = (n: number) => media(repite(8000, 5, (r) => { const y = encuestaRegiones(n, r); return y.indexOf(Math.max(...y)) === REGIONES.indexOf(48) ? 100 : 0; }));
    expect(Math.abs(veces(100) - 23)).toBeLessThan(2); expect(Math.abs(veces(1600) - 60)).toBeLessThan(4);
  });
  it("la fórmula de dos etapas coincide con repetir la encuesta", () => {
    for (const [m, k, d] of [[6, 22, false], [20, 4, false], [20, 4, true]] as const) {
      const Y = PARADAS.mezclados, sim = desv(repite(4000, 5, (r) => promedio(Y, dosEtapas(m, k, d, r))), MU);
      expect(Math.abs(sim / errorDosEtapas(Y, m, k, d) - 1), `${m}x${k}`).toBeLessThan(0.05);
    }
  });
  it("las cifras que citan los textos salen de La Ciudad", () => {
    const Y = PARADAS.mezclados;
    expect(errorDosEtapas(Y, 6, 22, false)).toBeCloseTo(1.91, 2);
    expect(errorDosEtapas(Y, 20, 4, false)).toBeCloseTo(1.09, 2);
    expect(mejor(Y, false).e).toBeLessThanOrEqual(errorDosEtapas(Y, 20, 4, false));
  });
  it("solo elevar al cuadrado y promediar ordena bien los pueblos", () => {
    const bien: Medida[] = [];
    for (const de of ["extremos", "promedio"] as const) for (const signo of ["abs", "cuad"] as const) for (const junta of ["media", "mayor"] as const) if (ordenaBien({ de, signo, junta })) bien.push({ de, signo, junta });
    expect(bien).toEqual([{ de: "promedio", signo: "cuad", junta: "media" }]);
  });
  it("repartir a los pobres da −12, y el sorteo acierta en promedio", () => {
    expect(brecha(GASTO, reparte("pobres", GASTO, Math.random)) + 3).toBeCloseTo(-12, 0);
    const h = repite(1500, 3, (r) => brecha(GASTO, reparte("hogar", GASTO, r))), z = repite(1500, 4, (r) => brecha(GASTO, reparte("manzana", GASTO, r)));
    expect(Math.abs(media(h))).toBeLessThan(0.1);
    expect(Math.abs(media(z))).toBeLessThan(0.3);
    expect(desv(z) / desv(h)).toBeGreaterThan(4);
    const Y = PARADAS.mezclados, zm = repite(1500, 4, (r) => brecha(Y, reparte("manzana", Y, r))), hm = repite(1500, 3, (r) => brecha(Y, reparte("hogar", Y, r)));
    expect(desv(zm) / desv(hm)).toBeGreaterThan(2.5); expect(desv(zm) / desv(hm)).toBeLessThan(3.1);
    expect(media(repite(200, 5, (r) => brecha(GASTO, reparte("anotan", GASTO, r))))).toBeGreaterThan(6);
  });
  it("cuando el presupuesto no alcanza, ofrece los dos diseños más cercanos que sí", () => {
    expect(cercanos(20, 22, false)).toEqual([[20, 4], [6, 22]]);
    expect(cercanos(20, 22, true)).toEqual([[20, 4], [4, 22]]);
    for (const d of [false, true]) for (let m = d ? 4 : 2; m <= 32; m += d ? 4 : 1) for (let k = 1; k <= 25; k++) if (cuesta(m, k) > 2400) { const l = cercanos(m, k, d); expect(l.length, `${m}x${k}`).toBeGreaterThan(0); for (const [a, b] of l) expect(cuesta(a, b)).toBeLessThanOrEqual(2400); }
  });
  it("los que publican exageran", () => {
    const f = (n: number) => { const l = repite(4000, 9, (r) => estudio(5, n, r)), s = l.filter((x) => x.sale); return [s.length / l.length, media(s.map((x) => Math.abs(x.d)))]; };
    const [p2, m2] = f(200), [p5, m5] = f(500);
    expect(p2).toBeGreaterThan(0.38); expect(p2).toBeLessThan(0.46); expect(m2).toBeCloseTo(7.6, 0);
    expect(p5).toBeGreaterThan(0.76); expect(p5).toBeLessThan(0.83); expect(m5).toBeLessThan(6);
  });
  it("el margen de muestra simple falla con cuatro manzanas, y el corregido casi cumple", () => {
    for (const b of ["parecidos", "mezclados", "revueltos"] as const) {
      const l = repite(3000, 7, (r) => audita(PARADAS[b], r)), malo = media(l.map((x) => (Math.abs(x.m - MU) < x.malo ? 1 : 0))), bueno = media(l.map((x) => (Math.abs(x.m - MU) < x.bueno ? 1 : 0)));
      expect(malo, b).toBeLessThan(0.86); expect(bueno, b).toBeGreaterThan(0.88);
    }
  });
  it("volver a la misma casa se equivoca la mitad que tocar más puertas", () => {
    const Y = PARADAS.mezclados, s = Object.fromEntries(VISITAS.map(([k]) => { const l = repite(1500, 11, (r) => visita(k, Y, r)); return [k, { sesgo: media(l.map((x) => x.m)) - MU, toques: media(l.map((x) => x.toques)), n: media(l.map((x) => x.quien.length)) }]; }));
    expect(s.una.n / 400).toBeGreaterThan(0.45); expect(s.una.n / 400).toBeLessThan(0.56);
    expect(s.tres.sesgo / s.una.sesgo).toBeLessThan(0.58);
    expect(s.vecino.sesgo / s.una.sesgo).toBeGreaterThan(0.6); expect(s.vecino.sesgo / s.una.sesgo).toBeLessThan(0.85);
    expect(s.vecino.n).toBeGreaterThan(199);
    expect(s.tres.toques).toBeLessThan(400); expect(s.tres.n).toBeLessThan(s.una.n);
  });
});

const { fichas, dinamicas } = todo(path.resolve(import.meta.dirname, "..")) as { fichas: Ficha[]; dinamicas: Dinamica[] };
it.each(dinamicas.map((d) => [d.id, d] as const))("dinámica %s", (id, d) => {
  const ids = new Set(fichas.map((f) => f.id)), t = JSON.stringify({ ...d, segunda: d.segunda.map((s) => s.dice) }).replace(/<svg.*?<\/svg>/g, "");
  expect(JUEGOS[id], "tiene su figura").toBeTruthy();
  for (const x of [...d.fichas, ...[...t.matchAll(/data-termino=\\"([^"\\]+)/g)].map((m) => m[1])]) expect(ids.has(x), x).toBe(true);
  if (d.antes) expect(d.fichas, "la ficha que la ofrece también la enlaza").toContain(d.antes);
  expect(fichas.find((f) => f.id === d.fichas[0])!.cap, "la primera ficha es del capítulo").toBe(d.capitulo);
  expect(t).not.toMatch(/:::|·|—|“|”|\d,\d/);
});
it("la simulación de los programas confirma su cuenta exacta", () => {
  for (const d of [true, false]) for (const a of [0.3, 0.6, 0.9]) expect(Math.abs(media(repite(4000, 3, (r) => empresa(d, a, r).x)) - inscritos(d, a)), `${d} ${a}`).toBeLessThan(0.4);
  for (const [k, n] of [[1, 200], [3, 200], [7, 200], [7, 1000]]) expect(Math.abs(media(repite(3000, 4, (r) => prueba(k, n, r).x)) - mejora(k, n)), `${k} ${n}`).toBeLessThan(0.25);
});
it("compara la apuesta sin perder el signo", () => {
  expect(cerca(3.3, 3.29)).toBe(true);
  expect(cerca(3, -3)).toBe(false);
  expect(cerca(-10, -12)).toBe(true);
  expect(compara(3, -12)).toBe("Salió con el signo contrario.");
  expect(compara(-6, -3.81)).toBe("El signo es correcto. El resultado está más cerca de cero que la apuesta.");
  expect(compara(-1, -12)).toBe("El signo es correcto. El resultado está más lejos de cero que la apuesta.");
  expect(compara(0, -12)).toBe("El resultado está por debajo de cero.");
  expect(compara(6.6, 3.3)).toBe("Es el doble.");
  expect(compara(1.65, 3.3)).toBe("Era cerca del doble.");
});
it("explica un número reconocible solo con la decisión que le toca", () => {
  const r = dinamicas.find((d) => d.id === "a-quien")!.apuesta.rangos;
  expect(explica(r, 3, "pobres", false)).toMatch(/efecto del programa/);
  expect(explica(r, 3, "distritos mezclados", false)).toMatch(/efecto del programa/);
  expect(explica(r, 3, "hogar", true)).toBeUndefined();
  expect(explica(r, -15, "pobres", true)).toMatch(/3 soles/);
  expect(explica(dinamicas.find((d) => d.id === "auditoria")!.apuesta.rangos, 92, "mezclados", true)).toBeUndefined();
});
it("la segunda apuesta trae otros datos y sus errores previsibles se explican", () => {
  const con = dinamicas.filter((d) => d.segunda.length);
  expect(con.map((d) => d.id).sort()).toEqual(["a-quien", "a-tiempo", "auditoria", "de-entrada", "encargo", "fila", "filtro", "ganador", "mirar-antes", "montana", "peores", "publica", "segunda", "siete-textos", "sin-encontrar", "subgrupos", "vecinos"]);
  for (const d of con) for (const s of d.segunda) { expect(s.dice.length, d.id).toBeGreaterThan(20); expect(s.mandos.some((x) => x !== null), d.id).toBe(true); }
  const r = (id: string) => dinamicas.find((d) => d.id === id)!.apuesta.rangos;
  expect(explica(r("montana"), 13.3, "n=25", false)).toMatch(/se duplica/);
  expect(explica(r("montana"), 13.3, "n=100", false)).toBeUndefined();
  expect(explica(r("filtro"), 40, "50 0.9 0.15", false)).toMatch(/primer caso/);
  expect(explica(r("filtro"), 90, "", false)).toMatch(/^El 90.% es lo que acierta/);
  expect(explica(r("filtro"), 90, "50 0.9 0.15", true)).toBeUndefined();
  expect(explica(r("a-quien"), -12, "hogar", false)).toMatch(/menos gastan/);
  expect(explica(r("peores"), 0, "peores 0.5", false)).toMatch(/efecto real/);
  expect(explica(r("vecinos"), 10, "familia 6", false)).toMatch(/comparación/);
  expect(explica(r("vecinos"), 10, "pueblo 6", true)).toBeUndefined();
  expect(explica(r("subgrupos"), 50, "k=10 cinco", false)).toMatch(/Sumaste/);
  expect(explica(r("mirar-antes"), 5, "k=2", false)).toMatch(/una sola vez/);
  expect(explica(r("ganador"), 20, "n=10 0.1", false)).toMatch(/calcular menos/);
  expect(explica(r("fila"), 6, "o=0.9 v=1", false)).toMatch(/una sola persona/);
  expect(explica(r("a-tiempo"), 80, "k=5 0.8", false)).toMatch(/las cinco/);
  expect(explica(r("de-entrada"), 60, "d=1 a=0.3", false)).toMatch(/quieren el plan/);
  expect(explica(r("siete-textos"), 0, "k=7 n=200", false)).toMatch(/mejor salió/);
  expect(explica(r("encargo"), 2.5, "mezclados 20x4", false)).toMatch(/número de entrevistas/);
});
it("el historial cuenta la primera apuesta de cada pregunta y separa los signos contrarios", () => {
  const e = (t: number, dinamica: string, apuesta: number, real: number, decision: string, cerca = false) => ({ v: 1, id: String(t), t, aparato: "eq-prueba", tipo: "dinamica", dinamica, apuesta, real, decision, cerca, seguridad: "seguro", semilla: t }) as Apuesta;
  const l = [e(1, "montana", 33, 3.3, "n=100"), e(2, "montana", 3.3, 3.3, "n=100", true), e(3, "a-quien", 3, -12, "pobres"), e(4, "multa", 2, 1.2, "")];
  expect(historial(l).map((x) => [x.id, x.va && Math.round(x.va), x.vz])).toEqual([["montana", 10, null], ["a-quien", null, null]]);
  const otros = (id: string) => id !== "piloto";
  expect(porRevisar(l, otros).map((x) => x.id)).toEqual(["3", "1"]); // repetir la misma pregunta no la saca
  const m = [...l, e(5, "montana", 7, 7, "n=25", true)];
  const n = [e(6, "piloto", 20, 91, "k"), e(7, "piloto", 90, 91, "k", true)]; // sin otros datos, repetirla sí la saca
  expect(porRevisar(n.slice(0, 1), otros).length).toBe(1); expect(porRevisar(n, otros)).toEqual([]);
  expect(historial(m)[0].vz).toBe(1);
  expect(porRevisar(m, otros).map((x) => x.id)).toEqual(["3"]);
});
it("recuerda la apuesta sin resultado y no califica la de la multa", () => {
  const base = { v: 1, aparato: "eq-prueba", apuesta: 2, seguridad: "seguro" } as const;
  const a = { ...base, tipo: "apuesta", id: "a", t: 1, dinamica: "multa", semilla: 9, mandos: [] } as const, r = { ...base, tipo: "dinamica", id: "r", t: 2, dinamica: "multa", semilla: 9, real: 1.2, cerca: false, decision: "" } as const;
  expect(sinResultado("multa", [a])?.id).toBe("a");
  expect(sinResultado("montana", [a])).toBeNull();
  expect(sinResultado("multa", [a, r])).toBeNull();
  expect(apuestas([a, r])).toHaveLength(1);
  expect(calibra(apuestas([a, r])).every((x) => x.n === 0)).toBe(true);
  expect(calibra(apuestas([{ ...r, dinamica: "montana" }])).find((x) => x.k === "seguro")!.n).toBe(1);
});

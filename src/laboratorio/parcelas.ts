import { fijo, media, sortea, type Azar } from "../comun/numeros";
import { C, dice, el, elige, filete, svg } from "../figuras/kit";
import { banco, grupo, oculto, type Juego } from "./banco";

/** Las parcelas de más de un cuadro: columna, fila, ancho y alto en un mapa de 20 por 10. */
const GRANDES = [[7, 0, 4, 3], [11, 3, 4, 3], [1, 5, 4, 4], [14, 6, 5, 3], [1, 1, 3, 3], [8, 5, 3, 3], [18, 0, 2, 3], [5, 5, 3, 2], [6, 3, 2, 2], [16, 3, 2, 2], [11, 0, 3, 2], [4, 0, 2, 3], [5, 7, 1, 2], [15, 1, 2, 1], [10, 8, 1, 2], [0, 9, 2, 1], [4, 3, 1, 2], [14, 9, 2, 1]];
const libre = (x: number, y: number) => !GRANDES.some(([a, b, w, h]) => x >= a && x < a + w && y >= b && y < b + h);
/** Las grandes y, en lo que queda del mapa, una por cuadro. */
export const PARCELAS = [...GRANDES, ...Array.from({ length: 200 }, (_, i) => [i % 20, Math.floor(i / 20), 1, 1]).filter(([x, y]) => libre(x, y))];
export const CUADROS = PARCELAS.map(([, , w, h]) => w * h), PROMEDIO = media(CUADROS);
const INDICES = CUADROS.map((_, i) => i), DUENO = INDICES.flatMap((i) => Array<number>(CUADROS[i]).fill(i)); // a qué parcela pertenece cada cuadro
/** Promedio de cinco parcelas: elegidas entre todas, o por el lugar donde caen cinco puntos del mapa. */
export const cincoAlAzar = (como: "parcela" | "punto", r: Azar) => media((como === "parcela" ? sortea(INDICES, 5, r) : Array.from({ length: 5 }, () => DUENO[Math.floor(r() * 200)])).map((i) => CUADROS[i]));

export const ojo: Juego = (m) => {
  let como: "parcela" | "punto" = "parcela", visto = false;
  m.mandos.hidden = true;
  // Las elegidas van en cinco campos sin pantalla: así se guardan con la apuesta y vuelven si se sale antes del resultado.
  const campos = Array.from({ length: 5 }, () => oculto(m, -1, () => marca()));
  const elegidas = () => campos.map((c) => Number(c.value)).filter((i) => i >= 0), aOjo = () => media(elegidas().map((i) => CUADROS[i]));
  elige(grupo(m, "Selección al azar"), [["parcela", "Entre las parcelas"], ["punto", "Por un punto del mapa"]], como, (v) => { como = v; b.rehace(); });
  const marco = el("div", "ciudad-marco parcelas", "", m.raiz), mapa = svg(marco, "Mapa de 101 parcelas"), cuenta = dice(marco);
  mapa.s.setAttribute("role", "group");
  let foco = 0;
  const sitio = (i: number) => mapa.s.querySelector<SVGElement>(`[data-i="${i}"]`);
  const marca = () => {
    const l = elegidas(), faltan = 5 - l.length;
    mapa.s.querySelectorAll<SVGElement>("[data-i]").forEach((r) => { const si = l.includes(Number(r.dataset.i)); r.setAttribute("aria-checked", String(si)); r.setAttribute("fill", si ? C.tinta : "#fff"); });
    cuenta.textContent = `${l.length} de 5 parcelas elegidas.${faltan ? "" : " Para cambiar una, tócala otra vez."}`;
    if (!visto) m.listo(faltan ? `Elige ${faltan === 5 ? "cinco parcelas" : faltan === 1 ? "una parcela más" : `${faltan} parcelas más`} en el mapa.` : "");
    else if (!faltan) b.pinta();
  };
  const cambia = (i: number) => {
    if (m.mandos.disabled) return;
    const suyo = campos.find((c) => Number(c.value) === i) ?? campos.find((c) => Number(c.value) < 0);
    if (!suyo) return;
    suyo.value = Number(suyo.value) === i ? "-1" : String(i);
    marca();
  };
  mapa.s.addEventListener("click", (e) => { const r = (e.target as Element).closest<SVGElement>("[data-i]"); if (r) { enfoca(Number(r.dataset.i)); cambia(foco); } });
  const enfoca = (i: number) => { sitio(foco)?.setAttribute("tabindex", "-1"); foco = i; sitio(i)?.setAttribute("tabindex", "0"); };
  mapa.s.addEventListener("keydown", (e) => {
    if (e.key === " " || e.key === "Enter") { e.preventDefault(); return cambia(foco); }
    const d = ({ ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] } as Record<string, number[]>)[e.key];
    if (!d) return;
    e.preventDefault();
    // La más próxima hacia ese lado. Desviarse cuesta el doble que avanzar.
    const c = (i: number) => { const r = sitio(i)!; return ["x", "y"].map((k, j) => Number(r.getAttribute(k)) + Number(r.getAttribute(j ? "height" : "width")) / 2); }, [x, y] = c(foco);
    const va = INDICES.map((i) => { const [a, z] = c(i), avanza = (a - x) * d[0] + (z - y) * d[1]; return { i, avanza, lejos: avanza + 2 * Math.abs((a - x) * d[1] + (z - y) * d[0]) }; }).filter((z) => z.avanza > 1).sort((a, z) => a.lejos - z.lejos)[0];
    if (va) { enfoca(va.i); sitio(foco)?.focus(); }
  });
  m.dibuja(() => {
    // En el teléfono el mapa va de pie, para que cada cuadro se pueda tocar.
    const w = Math.min(760, mapa.ancho()), depie = w < 560, u = depie ? Math.min(30, w / 10) : w / 20;
    mapa.s.style.maxWidth = `${depie ? u * 10 : w}px`;
    mapa.pon(depie ? u * 10 : w, u * (depie ? 20 : 10), PARCELAS.map(([x, y, a, h], i) => {
      const [x1, y1, w1, h1] = (depie ? [y, x, h, a] : [x, y, a, h]).map((v) => v * u);
      return `<rect data-i="${i}" role="checkbox" tabindex="${i === foco ? 0 : -1}" aria-label="Parcela ${i + 1}" x="${x1 + 1.5}" y="${y1 + 1.5}" width="${w1 - 3}" height="${h1 - 3}" ${filete}/>`;
    }).join(""));
    marca();
  });
  const b = banco(m, {
    rotulo: "Tamaño promedio de muchas muestras de cinco parcelas.", eje: () => [0, 10], pie: "Tamaño promedio de cinco parcelas, en cuadros",
    una: (r) => ({ x: cincoAlAzar(como, r) }), diceUno: (y) => `Estas cinco parcelas elegidas al azar promedian ${fijo(y.x, 1)} cuadros.`,
    botones: ["Elegir cinco al azar", "Repetir mil veces"], linea: () => [PROMEDIO, "Promedio real"], apuesta: (v) => [v, v], otra: () => [aOjo(), "Cinco a ojo"],
    alRevelar: () => { visto = true; },
    cuenta: (l) => ({ real: PROMEDIO, decision: `a ojo ${fijo(aOjo(), 1)}`, dice: `${como === "parcela" ? "Las muestras elegidas entre las parcelas" : "Las muestras elegidas por un punto del mapa"} promedian ${fijo(media(l.map((y) => y.x)), 1)} cuadros. Las cinco elegidas a ojo, ${fijo(aOjo(), 1)}.` }),
  });
  return { alApostar: b.alApostar };
};

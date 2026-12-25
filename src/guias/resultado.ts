import { miles, n, uno, type Modelo } from "./modelo";

const soles = (x: number) => (x < 100 ? uno(x) : miles(Math.round(x)));

/** De las personas a las que apunta un programa a las que cambian gracias a él, y lo que cuesta cada una. */
export const resultado: Modelo = {
  campos: {
    G: { r: "Personas a las que apunta el programa", de: "10000" },
    c: { r: "Llega a, en %", de: "70" },
    u: { r: "Lo usan, de cada 100 a quienes llega", de: "50" },
    y: { r: "Lo lograrían sin el programa, en %", de: "40" },
    e: { r: "Sube en quienes lo usan, en puntos", de: "12" },
    C: { r: "Costo total, en soles", de: "630000" },
    m: { r: "Meta escrita, en personas", de: "2000", opcional: true, nota: "Se puede dejar vacía." },
  },
  hace: ({ G, c, u, y, e, C, m }) => {
    if (!(G >= 1)) return "El programa debe apuntar al menos a una persona.";
    if (!(c > 0 && c <= 100)) return "La parte a la que llega va de más de 0 a 100 %.";
    if (!(u > 0 && u <= 100)) return "La parte que lo usa va de más de 0 a 100.";
    if (!(y >= 0 && y < 100)) return "La parte que lo lograría sin el programa va de 0 a menos de 100 %.";
    if (!(e > 0)) return "El aumento debe ser mayor que cero. Un programa sin efecto no tiene costo por resultado.";
    if (y + e > 100) return `Con ${n(y)} % que lo lograría sin el programa, el aumento no puede pasar de ${n(100 - y)} puntos.`;
    if (!(C > 0)) return "El costo debe ser mayor que cero.";
    if (Number.isFinite(m) && !(m > 0)) return "La meta debe ser mayor que cero.";
    const llega = (G * c) / 100, usa = (llega * u) / 100, mas = (usa * e) / 100, total = (usa * (y + e)) / 100, hay = Number.isFinite(m), pide = (100 * m) / usa;
    if (mas < 0.5) return "Con estos datos el programa no cambia ni a una persona. Revisa la llegada, el uso y el aumento.";
    const r = (x: number) => miles(Math.round(x + 1e-9)), corto = hay && Math.round(mas + 1e-9) < m;
    return {
      cifras: [{ r: "Usan el programa", v: r(usa) }, { r: "Lo logran gracias al programa", v: r(mas) }, { r: "Costo por cada una de ellas", v: `S/ ${soles(C / mas)}` }, { r: "Cambio en toda la población", v: `${uno((100 * mas) / G)} puntos` }],
      avisos: [
        ...(corto ? [`La meta de ${r(m)} personas ${pide > 100 - y ? "no se alcanza con este uso: ni un resultado perfecto en todas las que lo usan bastaría" : `pide un aumento de ${uno(pide)} puntos en quienes lo usan, no de ${n(e)}`}.`] : []),
        ...(y >= 70 ? ["La mayoría lo lograría sin el programa. Conviene dirigirlo a quienes no."] : []),
      ],
      texto: `El programa apunta a ${r(G)} personas, llega a ${r(llega)} y lo usan ${r(usa)}. De ellas, ${r(total)} tendrán el resultado, y ${r(total - mas)} lo tendrían también sin el programa. La diferencia, ${r(mas)} personas, es lo que se le puede atribuir. Cada una cuesta S/ ${soles(C / mas)}.${hay ? (corto ? ` La meta de ${r(m)} personas no tiene respaldo en este cálculo.` : ` La meta de ${r(m)} personas cabe en este cálculo.`) : ""}`,
      fichas: ["contrafactual", "adicionalidad", ...(corto ? ["fijar-meta"] : [])],
    };
  },
};

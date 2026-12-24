import { useMemo, useSyncExternalStore } from "react";
import { CAPITULOS } from "../catalogo";
import { circ, lin, pol } from "../figuras/kit";

const T = "#15171b", A = "#f3be3e", R = "#cf3a26";
/** Con el dedo las ventanas quedan muy chicas para acertar. Ahí son solo dibujo, y los capítulos se abren desde el temario. */
const conRaton = matchMedia("(hover:hover) and (min-width:761px)");
const oye = (f: () => void) => { conRaton.addEventListener("change", f); return () => conRaton.removeEventListener("change", f); };

/** Una ventana por capítulo, que con el ratón lo abre: 0 apagada, 1 encendida a medias y 2 entera. `nuevas` son las que se acaban de ganar, y se encienden una vez.
 *  El temario de la Portada tiene los mismos enlaces y las mismas marcas, así que el dibujo no se lee dos veces ni se recorre con el teclado. */
export function Faro({ luces, nuevas }: { luces: number[]; nuevas: ReadonlySet<number> }) {
  const abre = useSyncExternalStore(oye, () => conRaton.matches);
  const dibujo = useMemo(() => {
    const ventana = (cap: number, x: number, y: number, w: number, h: number) => {
      const l = luces[cap - 1], alto = l === 2 ? h : h / 2;
      const vidrio = `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${T}"/>${l ? `<rect x="${x}" y="${y + h - alto}" width="${w}" height="${alto}" fill="${A}"${nuevas.has(cap) ? ' class="nueva"' : ""}/>` : ""}`;
      return abre ? `<a href="#/capitulo/${cap}" tabindex="-1"><title>${cap}. ${CAPITULOS[cap - 1].titulo}</title><rect x="${x - 12}" y="${y - 9}" width="${w + 24}" height="${h + 18}" fill="transparent"/>${vidrio}</a>` : vidrio;
    };
    let s = `<rect width="760" height="960" fill="var(--parte-estadistica)"/>`;
    s += pol([[452, 158], [-20, 10], [-20, 300]], "#fff", 'opacity=".13"') + pol([[452, 158], [-20, 88], [-20, 222]], "#fff", 'opacity=".17"') + pol([[452, 158], [780, 40], [780, 276]], "#fff", 'opacity=".13"') + pol([[452, 158], [780, 104], [780, 212]], "#fff", 'opacity=".17"');
    s += `<rect y="700" width="760" height="260" fill="#123062"/>`;
    for (let i = -16; i <= 16; i++) s += lin([452 + i * 24, 700], [452 + i * 150, 960], "#fff", 1.6, 'opacity=".34"');
    for (let k = 1; k < 7; k++) s += lin([0, 700 + 260 / (8 - k)], [760, 700 + 260 / (8 - k)], "#fff", 1.6, 'opacity=".34"');
    for (const [y, w] of [[812, 46], [834, 70], [858, 58], [884, 92], [914, 74], [942, 112]]) s += `<rect x="${452 - w / 2}" y="${y}" width="${w}" height="8" fill="${A}"/>`;
    s += pol([[262, 744], [300, 706], [352, 690], [560, 690], [612, 708], [668, 728], [690, 744]], T);
    s += pol([[348, 694], [362, 440], [494, 440], [494, 694]], "#fff") + pol([[494, 694], [494, 440], [542, 440], [560, 694]], "#9fb2d3") + pol([[354, 440], [354, 424], [498, 424], [498, 440]], "#fff") + pol([[498, 440], [498, 424], [550, 424], [550, 440]], "#9fb2d3") + lin([354, 441], [550, 441], T, 3);
    [300, 362, 470, 532, 594].forEach((x, i) => { s += `<rect x="${x - 2}" y="710" width="30" height="18" fill="#5b6470"/>${ventana(15 + i, x, 712, 26, 14)}`; });
    [[1, 2], [4, 11], [12, 20]].forEach(([a, b], i) => { const y = [606, 542, 478][i]; s += ventana(a, 396, y, 20, 32) + ventana(b, 456, y, 20, 32); });
    s += `<path d="M409 694v-32a17 17 0 0 1 34 0v32z" fill="${R}"/>`;
    s += pol([[394, 424], [400, 284], [424, 284], [420, 424]], "#c9d4e6") + pol([[420, 424], [424, 284], [480, 284], [484, 424]], "#fff") + pol([[484, 424], [480, 284], [504, 284], [510, 424]], "#8299c2") + pol([[393, 284], [393, 272], [511, 272], [511, 284]], "#fff") + lin([393, 285], [511, 285], T, 3);
    [[5, 6], [7, 8], [9, 10]].forEach(([a, b], i) => { const y = [382, 342, 302][i]; s += ventana(a, 432, y, 13, 24) + ventana(b, 460, y, 13, 24); });
    for (const [c, a, b] of [["#dfe6f1", 421, 433], ["#fff", 433, 458], ["#c3cfe2", 458, 470], ["#8ea3c8", 470, 483]] as const) s += `<rect x="${a}" y="194" width="${b - a}" height="78" fill="${c}"/>`;
    s += [3, 13, 14].map((c, i) => ventana(c, 438, [248, 224, 200][i], 14, 16)).join("") + `<rect x="411" y="184" width="82" height="10" fill="${T}"/>`;
    for (let x = 413; x <= 491; x += 13) s += `<rect x="${x - 1}" y="172" width="2.4" height="13" fill="${T}"/>`;
    s += `<rect x="411" y="170" width="82" height="3" fill="${T}"/><rect x="430" y="132" width="44" height="52" fill="${A}"/>`;
    for (const x of [430, 443.5, 457, 471]) s += `<rect x="${x}" y="132" width="3" height="52" fill="${T}"/>`;
    s += `<path d="M422 132a30 30 0 0 1 60 0z" fill="${T}"/><rect x="450.500" y="78" width="3" height="28" fill="${T}"/>${circ(452, 78, 5, T)}`;
    return s + `<g transform="translate(0 94)"><g class="bote">${pol([[118, 806], [118, 716], [176, 806]], R)}${pol([[110, 806], [110, 738], [70, 806]], "#fff")}${pol([[58, 814], [186, 814], [168, 836], [78, 836]], T)}</g></g>`;
  }, [luces, nuevas, abre]);
  return <svg viewBox="0 0 760 960" aria-hidden="true" dangerouslySetInnerHTML={{ __html: dibujo }} />;
}

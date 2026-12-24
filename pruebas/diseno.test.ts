import fs from "node:fs";
import path from "node:path";
import { expect, it } from "vitest";

const raiz = path.resolve(import.meta.dirname, ".."), css = fs.readdirSync(path.join(raiz, "src/estilos")).filter((n) => !["variables.css", "mano.css"].includes(n)).map((n) => fs.readFileSync(path.join(raiz, "src/estilos", n), "utf8")).join("\n"), vars = fs.readFileSync(path.join(raiz, "src/estilos/variables.css"), "utf8");
const luz = (h: string) => { const [r, g, b] = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const contraste = (a: string, b: string) => { const [x, y] = [luz(a), luz(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
const valor = (n: string, noche: boolean) => { const b = vars.slice(vars.indexOf("[data-theme=dark]")), busca = (t: string) => t.match(new RegExp(`--${n}:(#[0-9a-f]{6})`))?.[1]; return (noche ? busca(b) : undefined) ?? busca(vars)!; };

it.each([false, true])("los textos se leen bien (noche: %s)", (noche) => {
  for (const [a, b, m] of [["tinta", "papel", 7], ["tinta-2", "papel", 4.5], ["tinta-2", "papel-2", 4.5], ["escena-tinta", "escena", 7], ["azul-texto", "papel", 4.5], ["linea-control", "papel", 3]] as const) expect(contraste(valor(a, noche), valor(b, noche)), `${a} sobre ${b}`).toBeGreaterThanOrEqual(m);
  for (const p of ["estadistica", "muestreo", "impacto", "matematica"]) expect(contraste("#ffffff", valor(`parte-${p}`, noche)), p).toBeGreaterThanOrEqual(4.5);
});
it("los colores salen de variables.css", () => { expect([...css.matchAll(/#[0-9a-f]{3,8}\b/gi)].map((m) => m[0]).filter((c) => c.toLowerCase() !== "#fff")).toEqual([]); });
it("sin degradados, vidrio, sombras de brillo ni franjas laterales", () => { expect(css).not.toMatch(/gradient|backdrop-filter|border-left|text-shadow/); });
it("nada de letra menor a 14 px", () => { expect([...css.matchAll(/(?:font-size:|\s)(\d+)px\/?/g)].length).toBeGreaterThan(0); expect([...css.matchAll(/font(?:-size)?:[^;}]*?\b(\d+)px/g)].filter((m) => Number(m[1]) < 14).map((m) => m[0])).toEqual([]); });
it("la interfaz no usa punto medio, raya ni emojis", () => {
  const ve = (d: string): string[] => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? ve(path.join(d, e.name)) : /\.tsx?$/.test(e.name) ? [path.join(d, e.name)] : []));
  for (const a of ve(path.join(raiz, "src"))) { const t = fs.readFileSync(a, "utf8").replace(/\/\*[\s\S]*?\*\/|\/\/.*$/gm, ""); expect(t.match(/.{0,20}(·|—|\p{Emoji_Presentation}).{0,20}/u)?.[0], a).toBeUndefined(); }
});

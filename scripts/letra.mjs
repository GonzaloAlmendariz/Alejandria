// Al compilar, cada tamaño de letra escrito en píxeles queda multiplicado por el tamaño elegido en Ajustes.
// Los estilos se siguen escribiendo como siempre: `font:400 18px/28px ...`. Los factores están en src/estilos/letra.css.
const TITULO = 40; // desde este tamaño ya se lee de lejos, y crece menos para no llenar la pantalla
const por = (px) => (Number(px) >= TITULO ? "var(--letra-titulo)" : "var(--letra)");

/** "400 18px/28px var(--lectura)" pasa a "400 calc(18px*var(--letra))/calc(28px*var(--letra)) var(--lectura)". La interlínea sigue a su letra. */
export function agranda(valor) {
  if (valor.includes("--letra") || /\b(min|max|clamp|calc)\(/.test(valor)) return valor;
  return valor.replace(/([\d.]+)px(?:\/([\d.]+)px)?/g, (_, a, b) => `calc(${a}px*${por(a)})${b ? `/calc(${b}px*${por(a)})` : ""}`);
}

/** Complemento de PostCSS. Los estilos de los paquetes no se tocan. */
export const letra = () => ({
  postcssPlugin: "alejandria-letra",
  Declaration(d) {
    if (!/src\/estilos\//.test(d.source?.input.file?.replaceAll("\\", "/") ?? "")) return;
    if (/^(font|font-size|--t-.+)$/.test(d.prop)) { const v = agranda(d.value); if (v !== d.value) d.value = v; }
    else if (d.prop === "line-height" && /^[\d.]+px$/.test(d.value)) {
      const t = d.parent?.nodes?.find((x) => x.prop === "font-size" || x.prop === "font")?.value.match(/([\d.]+)px/)?.[1];
      d.value = `calc(${d.value}*${por(t ?? parseFloat(d.value) * 0.85)})`;
    }
  },
});

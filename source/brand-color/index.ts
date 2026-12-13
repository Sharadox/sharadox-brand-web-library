import { SHARADOX_COLOR } from "@sharadox/sharadox-brand-web-library/brand-drawing";
import type { SharadoxColorStyle, SharadoxPalette } from "@sharadox/sharadox-brand-web-library/brand-color/type";

/**
 * The CSS color of a Sharadox palette in a color style. `inherit` gives `light-dark(<white style>, <black style>)`,
 * which the browser resolves from the element's CSS `color-scheme`: a site's style library sets it on the root for each
 * color style (style-web-library writes `color-scheme` for every option with a `scheme`), and a dark band on a light
 * page (a dark footer) sets `color-scheme: dark` on itself, so the logo is right wherever it is drawn, from the first
 * paint, without script. Where no scheme is set the page is light, so the logo is black.
 *
 * @example
 * brandColor(); // "light-dark(#000000, #ffffff)"
 * brandColor("inherit", "middleground"); // "light-dark(#5e5e5e, #a1a1a1)"
 * brandColor("black"); // "#ffffff": the black style's white drawing
 */
export function brandColor(colorStyle: SharadoxColorStyle = "inherit", palette: SharadoxPalette = "brand"): string {
  if (colorStyle === "current") return "currentColor";
  if (colorStyle === "inherit") return `light-dark(${SHARADOX_COLOR.white[palette]}, ${SHARADOX_COLOR.black[palette]})`;
  return SHARADOX_COLOR[colorStyle][palette];
}

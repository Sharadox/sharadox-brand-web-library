import type { Drawing } from "@sharadox/sharadox-brand-web-library/drawing-read/type";
import type { DrawingSvgOptions } from "@sharadox/sharadox-brand-web-library/drawing-svg/type";

/**
 * A drawing as a standalone SVG document, in one color, for places that take an image rather than a React element: a
 * data address in a share image, a file written by a build script, an email logo rendered to PNG.
 *
 * @example
 * import { SHARADOX_ICON } from "@sharadox/sharadox-brand-web-library/brand-drawing";
 * const icon = drawingSvg(SHARADOX_ICON, { color: "#FFFFFF", height: 256 });
 * const address = `data:image/svg+xml;base64,${Buffer.from(icon).toString("base64")}`;
 */
export function drawingSvg(
  { width, height, paths }: Drawing,
  { color = "currentColor", height: shown = height }: DrawingSvgOptions = {},
): string {
  if (/["<>&]/.test(color)) throw new Error(`not a color: ${color}`);
  const outlines = paths
    .map(
      ({ d, x, y, evenOdd }) =>
        `<path d="${d}"${x || y ? ` transform="translate(${x} ${y})"` : ""}${evenOdd ? ' fill-rule="evenodd"' : ""}/>`,
    )
    .join("");
  const shownWidth = Math.round(((width * shown) / height) * 1000) / 1000;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${shownWidth}" height="${shown}" fill="${color}">${outlines}</svg>`;
}

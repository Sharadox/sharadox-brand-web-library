/**
 * Reads the one color of a brand SVG, as sharadox-brand-generator writes `index.svg` for the `black` and `white` color
 * styles: the root's `fill="rgb(r g b)"`, as six lowercase hex digits. A drawing whose color it can't read this way
 * (an `inherit` file, which sets its colors in a style element) is refused rather than guessed.
 *
 * @example
 * readColor('<svg viewBox="0 0 32 32" fill="rgb(94 94 94)">…</svg>'); // "#5e5e5e"
 */
export function readColor(svg: string): string {
  const root = /<svg\b[^>]*>/.exec(svg)?.[0] ?? "";
  const rgb = /\sfill="rgb\((\d+) (\d+) (\d+)\)"/.exec(root);
  if (!rgb) throw new Error("the drawing's root has no rgb() fill");
  return `#${rgb
    .slice(1)
    .map((channel) => Number(channel).toString(16).padStart(2, "0"))
    .join("")}`;
}

import type { Drawing, DrawingPath } from "@sharadox/sharadox-brand-web-library/drawing-read/type";

/** One attribute's value in an element's opening tag, if it has it. */
const attribute = (tag: string, name: string) => new RegExp(`\\s${name}="([^"]*)"`).exec(tag)?.[1];

/** How far a `transform` attribute moves; only translations are read. */
function translation(transform: string | undefined): [number, number] {
  if (transform === undefined) return [0, 0];
  const match = /^translate\((-?[\d.]+) (-?[\d.]+)\)$/.exec(transform);
  if (!match) throw new Error(`can't read the transform "${transform}"`);
  return [Number(match[1]), Number(match[2])];
}

/**
 * Reads a one-color drawing from a brand SVG, as sharadox-brand-generator writes `index.svg`: the view box (from 0 0),
 * then every path in order, each moved by the translations of the groups around it and its own. Style elements and
 * colors are left out (the drawing takes the color of wherever it is drawn); anything else it can't follow exactly
 * (another transform, a view box not starting at 0 0) is refused rather than drawn wrong.
 *
 * @example
 * readDrawing('<svg viewBox="0 0 32 32"><g transform="translate(4 0)"><path d="M 0 0 L 8 0 L 8 8 Z"/></g></svg>');
 * // { width: 32, height: 32, paths: [{ d: "M 0 0 L 8 0 L 8 8 Z", x: 4, y: 0, evenOdd: false }] }
 */
export function readDrawing(svg: string): Drawing {
  const root = /<svg\b[^>]*>/.exec(svg)![0];
  const viewBox = /^0 0 ([\d.]+) ([\d.]+)$/.exec(attribute(root, "viewBox") ?? "");
  if (!viewBox) throw new Error("the drawing's view box must start at 0 0");
  const evenOddRoot = attribute(root, "fill-rule") === "evenodd";
  const moves: [number, number][] = [[0, 0]];
  const paths: DrawingPath[] = [];
  for (const [tag] of svg.slice(root.length).matchAll(/<\/?(?:g|path)\b[^>]*>/g)) {
    if (tag === "</g>") {
      moves.pop();
      continue;
    }
    const [x, y] = translation(attribute(tag, "transform"));
    const [aroundX, aroundY] = moves.at(-1)!;
    if (tag.startsWith("<g")) {
      moves.push([aroundX + x, aroundY + y]);
      continue;
    }
    const d = attribute(tag, "d");
    if (d === undefined) throw new Error("a path without d");
    const fillRule = attribute(tag, "fill-rule");
    paths.push({
      d,
      x: round(aroundX + x),
      y: round(aroundY + y),
      evenOdd: fillRule ? fillRule === "evenodd" : evenOddRoot,
    });
  }
  if (!paths.length) throw new Error("the drawing has no path");
  return { width: Number(viewBox[1]), height: Number(viewBox[2]), paths };
}

/** A sum of translations without floating-point dust (40 + 86.614 is 126.614, not 126.61399999999999). */
const round = (value: number) => Math.round(value * 1e9) / 1e9;

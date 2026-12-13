/**
 * Writes `source/brand-drawing/index.ts` from the sharadox-brand checkout beside this one (in the workspace):
 * `pnpm brand-drawings`, after any change to the brand's logotype or icon. A test fails while the committed drawings
 * and the brand's files disagree.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { findBrandFolder } from "@sharadox/sharadox-brand-web-library/brand-folder-find";
import { readColor } from "@sharadox/sharadox-brand-web-library/color-read";
import { readDrawing } from "@sharadox/sharadox-brand-web-library/drawing-read";

const SOURCE = {
  logotype: "source/logotype/left-to-right/left-to-right/sans-serif/emphasis/emphasis/rounded/black/brand/index.svg",
  icon: "source/icon/rounded/inherit/brand/index.svg",
  name: "source/name/left-to-right/sans-serif/emphasis/emphasis/black/brand/index.svg",
  product: { design: "source/design/name/left-to-right/sans-serif/emphasis/emphasis/black/brand/index.svg" },
};

/** Where each color style's colors are read: the logotype in `brand`, the description in `middleground`. */
const COLOR_SOURCE = Object.fromEntries(
  (["black", "white"] as const).map((style) => [
    style,
    {
      brand: `source/logotype/left-to-right/left-to-right/sans-serif/emphasis/emphasis/rounded/${style}/brand/index.svg`,
      middleground: `source/description/english/left-to-right/sans-serif/text/uppercase/${style}/middleground/index.svg`,
    },
  ]),
) as Record<"black" | "white", Record<"brand" | "middleground", string>>;

const brand = findBrandFolder(fileURLToPath(new URL("../../../", import.meta.url)));
if (!brand) throw new Error("no sharadox-brand checkout beside this repository");
const drawing = (path: string) => JSON.stringify(readDrawing(readFileSync(join(brand, path), "utf8")), null, 2);
const colors = JSON.stringify(
  Object.fromEntries(
    Object.entries(COLOR_SOURCE).map(([style, palettes]) => [
      style,
      Object.fromEntries(
        Object.entries(palettes).map(([palette, path]) => [
          palette,
          readColor(readFileSync(join(brand, path), "utf8")),
        ]),
      ),
    ]),
  ),
  null,
  2,
);

writeFileSync(
  new URL("../index.ts", import.meta.url),
  `import type { SharadoxColors } from "@sharadox/sharadox-brand-web-library/brand-color/type";
import type { SharadoxProduct } from "@sharadox/sharadox-brand-web-library/sharadox-product-name/type";
import type { Drawing } from "@sharadox/sharadox-brand-web-library/drawing-read/type";

/*
 * Generated from the sharadox-brand repository by \`pnpm brand-drawings\`; never edit it by hand. A test checks it
 * against the brand's files wherever the workspace has them.
 */

/** Where in the sharadox-brand repository each drawing comes from. */
export const BRAND_DRAWING_SOURCE = ${JSON.stringify(SOURCE, null, 2)};

/**
 * The Sharadox logotype: the rounded icon, then the name "Sharadox" to its right, on a grid 32 high (the letters on
 * the middle half of it). One color: draw it in the color of its place.
 *
 * @example
 * drawingSvg(SHARADOX_LOGOTYPE, { color: "#000000", height: 64 });
 */
export const SHARADOX_LOGOTYPE: Drawing = ${drawing(SOURCE.logotype)};

/**
 * The Sharadox icon, with rounded corners, on a 32 by 32 grid. One color: draw it in the color of its place.
 *
 * @example
 * drawingSvg(SHARADOX_ICON, { color: "#FFFFFF", height: 512 });
 */
export const SHARADOX_ICON: Drawing = ${drawing(SOURCE.icon)};

/**
 * The name "Sharadox" alone, as the logotype draws it after the icon (the logotype is the icon, a gap of 8, then this),
 * on the same 32 high grid.
 *
 * @example
 * drawingSvg(SHARADOX_NAME, { color: "#000000", height: 64 });
 */
export const SHARADOX_NAME: Drawing = ${drawing(SOURCE.name)};

/**
 * The names of the Sharadox products, each drawn exactly like the Sharadox name (typeface, weight, height, baseline):
 * \`design\` is "Design", for Sharadox Design.
 *
 * @example
 * drawingSvg(SHARADOX_PRODUCT_NAME.design, { color: "#ffffff", height: 64 });
 */
export const SHARADOX_PRODUCT_NAME: Record<SharadoxProduct, Drawing> = {
  design: ${drawing(SOURCE.product.design)},
};

/** Where in the sharadox-brand repository each color style's colors are read. */
export const BRAND_COLOR_SOURCE = ${JSON.stringify(COLOR_SOURCE, null, 2)};

/**
 * The brand's colors on web pages, per color style: \`black\` (a black background: the logo white) and \`white\` (a white
 * background: the logo black); \`brand\` is the logo's color, \`middleground\` the quieter one beside it.
 *
 * @example
 * SHARADOX_COLOR.black.brand; // "#ffffff"
 */
export const SHARADOX_COLOR: Record<"black" | "white", SharadoxColors> = ${colors};
`,
);

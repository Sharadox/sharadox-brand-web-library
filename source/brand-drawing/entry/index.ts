/**
 * Writes `source/brand-drawing/index.ts` from this library's own generated files: `pnpm brand-drawings`, after
 * `pnpm brand-generate` changed the logotype, icon, names or colors. A test fails while they disagree.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { readColor } from "@sharadox/sharadox-brand-web-library/color-read";
import { readDrawing } from "@sharadox/sharadox-brand-web-library/drawing-read";
import { findProducts } from "@sharadox/sharadox-brand-web-library/product-find";
import { findProductIcons } from "@sharadox/sharadox-brand-web-library/product-icon-find";

const brand = fileURLToPath(new URL("../../../", import.meta.url));

/** Every product and main section the configuration declares (a phrase `<key>/name`): "design", "portfolio"… */
const CONFIGURATION = JSON.parse(readFileSync(join(brand, "source/generator/input/index.json"), "utf8")) as {
  phrases: { name: string }[];
  icon: { folders?: string[] };
};
const PRODUCTS = findProducts(CONFIGURATION);
/** The products with a header icon (an icon folder `<key>/glyph`): "calendar", "credentials". */
const PRODUCT_ICONS = findProductIcons(CONFIGURATION);

const SOURCE = {
  logotype: "source/logotype/left-to-right/left-to-right/sans-serif/emphasis/emphasis/rounded/black/brand/index.svg",
  icon: "source/icon/rounded/inherit/brand/index.svg",
  name: "source/name/left-to-right/sans-serif/emphasis/emphasis/black/brand/index.svg",
  product: Object.fromEntries(
    PRODUCTS.map((product) => [
      product,
      `source/${product}/name/left-to-right/sans-serif/emphasis/emphasis/black/brand/index.svg`,
    ]),
  ),
  productIcon: Object.fromEntries(
    PRODUCT_ICONS.map((product) => [product, `source/${product}/glyph/rounded/inherit/brand/index.svg`]),
  ),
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

const drawing = (path: string) => JSON.stringify(readDrawing(readFileSync(join(brand, path), "utf8")), null, 2);
const product = (key: string) => `  ${JSON.stringify(key)}: ${drawing(SOURCE.product[key]!)},`;
const productIcon = (key: string) => `  ${JSON.stringify(key)}: ${drawing(SOURCE.productIcon[key]!)},`;
const text = (key: string) => readFileSync(join(brand, "source", key, "name", "index.txt"), "utf8").trim();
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
import type { Drawing } from "@sharadox/sharadox-brand-web-library/drawing-read/type";

/*
 * Generated from this library's generated brand files by \`pnpm brand-drawings\`; never edit it by hand. A test
 * checks it against them.
 */

/** Where in this library each drawing comes from. */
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
 * The names of the Sharadox products and of the Sharadox sites' main sections, each drawn exactly like the Sharadox
 * name (typeface, weight, height, baseline), one per phrase \`<key>/name\` in the configuration: \`design\` is "Design",
 * for Sharadox Design; \`portfolio\` is "Portfolio", for sharadox.com's portfolio.
 *
 * @example
 * drawingSvg(SHARADOX_PRODUCT_NAME.design, { color: "#ffffff", height: 64 });
 */
export const SHARADOX_PRODUCT_NAME: Record<${PRODUCTS.map((key) => JSON.stringify(key)).join(" | ")}, Drawing> = {
${PRODUCTS.map(product).join("\n")}
};

/**
 * The header icons of the Sharadox products that have one (owner's rule, 2026-12-26: their lockup is "[icon] /
 * [product icon] [product name]"), one per icon folder \`<key>/glyph\` in the configuration, with rounded corners on
 * a 32 by 32 grid like the Sharadox icon: \`calendar\`, a calendar page; \`credentials\`, a padlock.
 *
 * @example
 * drawingSvg(SHARADOX_PRODUCT_ICON.calendar, { color: "#ffffff", height: 28 });
 */
export const SHARADOX_PRODUCT_ICON: Record<${PRODUCT_ICONS.map((key) => JSON.stringify(key)).join(" | ")}, Drawing> = {
${PRODUCT_ICONS.map(productIcon).join("\n")}
};

/**
 * Each product's and main section's name as written (\`source/<key>/name/index.txt\`), for its full name
 * ("Sharadox Design").
 *
 * @example
 * SHARADOX_PRODUCT_TEXT.portfolio; // "Portfolio"
 */
export const SHARADOX_PRODUCT_TEXT: Record<keyof typeof SHARADOX_PRODUCT_NAME, string> = ${JSON.stringify(
    Object.fromEntries(PRODUCTS.map((key) => [key, text(key)])),
    null,
    2,
  )};

/** Where in this library each color style's colors are read. */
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

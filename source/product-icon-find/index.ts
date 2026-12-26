/** The part of the brand's configuration (`source/generator/input/index.json`) that names its products' icons. */
export interface ProductIconConfiguration {
  icon?: { folders?: string[] };
}

/**
 * The Sharadox products with a header icon of their own (owner's rule, 2026-12-26: "[icon] / [product icon] [product
 * name]"), in the order the configuration declares them: every icon folder named `<key>/glyph` (drawn by hand in
 * `source/generator/input/<key>/glyph/…`).
 *
 * @example
 * findProductIcons({ icon: { folders: ["calendar/icon", "calendar/glyph"] } }); // ["calendar"]
 */
export function findProductIcons({ icon }: ProductIconConfiguration): string[] {
  return (icon?.folders ?? [])
    .map((folder) => /^([a-z-]+)\/glyph$/.exec(folder)?.[1])
    .filter((key) => key !== undefined);
}

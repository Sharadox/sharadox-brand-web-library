/** The part of the brand's configuration (`source/generator/input/index.json`) that names its products. */
export interface ProductConfiguration {
  phrases?: { name: string }[];
}

/**
 * The Sharadox products and main sections with a name of their own in the brand ("[icon] Sharadox / Design"), in the
 * order the configuration declares them: every phrase named `<key>/name` (its text in
 * `source/generator/input/<key>/name/index.txt`). Declaring one there is the one step that gives a product or a main
 * section of a Sharadox site its name asset, its drawing (`SHARADOX_PRODUCT_NAME`), its lockup and its share card.
 *
 * @example
 * findProducts({ phrases: [{ name: "name" }, { name: "design/name" }, { name: "portfolio/name" }] }); // ["design", "portfolio"]
 */
export function findProducts({ phrases = [] }: ProductConfiguration): string[] {
  const keys = phrases.map(({ name }) => /^([a-z-]+)\/name$/.exec(name)?.[1]).filter((key) => key !== undefined);
  return [...new Set(keys)];
}

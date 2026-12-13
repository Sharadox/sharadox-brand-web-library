import type { SharadoxColorStyle } from "@sharadox/sharadox-brand-web-library/brand-color/type";

/** The Sharadox products with a name of their own in the brand: `design`, Sharadox Design (a free product). */
export type SharadoxProduct = "design";

/** How `SharadoxProductName` is named and styled. */
export interface SharadoxProductNameProperties {
  /** Which product's name. */
  product: SharadoxProduct;
  /** Its accessible name: the product's full name ("Sharadox Design") by default; empty when something names it. */
  label?: string;
  /** Its colors: `inherit` by default, the brand color of the place (see `SharadoxLogotype`). */
  colorStyle?: SharadoxColorStyle;
  /** Classes for the svg element: its size (one em high by default). */
  className?: string;
}

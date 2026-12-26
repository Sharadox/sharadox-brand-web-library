import type { SharadoxColorStyle } from "@sharadox/sharadox-brand-web-library/brand-color/type";
import type { SharadoxProduct } from "@sharadox/sharadox-brand-web-library/sharadox-product-name/type";

/** How `SharadoxProductLockup` is named and styled. */
export interface SharadoxProductLockupProperties {
  /** Which product. */
  product: SharadoxProduct;
  /** Its accessible name: the product's full name ("Sharadox Design") by default; empty when something names it. */
  label?: string;
  /** Its colors: `inherit` by default, the brand color of the place (the slash in its middleground). */
  colorStyle?: SharadoxColorStyle;
  /** Classes for the lockup's span: its size (`font-size`: every part is one em high) and placement. */
  className?: string;
}

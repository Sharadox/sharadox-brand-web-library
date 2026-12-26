import type { SharadoxColorStyle } from "@sharadox/sharadox-brand-web-library/brand-color/type";
import type { SharadoxProduct } from "@sharadox/sharadox-brand-web-library/sharadox-product-name/type";

/** How `SharadoxProductLockup` is named and styled. */
export interface SharadoxProductLockupProperties {
  /** Which product. */
  product: SharadoxProduct;
  /**
   * One part only, for a header that makes two links (a product with a header icon): `owner` (the Sharadox icon),
   * `separator` (the slash) or `product` (the product's icon and name). Side by side with the lockup's gap they draw
   * the whole lockup. None: the whole.
   */
  part?: "owner" | "separator" | "product";
  /** Its accessible name: the product's full name ("Sharadox Design") by default (a part: hidden by default); empty when something names it. */
  label?: string;
  /** Its colors: `inherit` by default, the brand color of the place (the slash in its middleground). */
  colorStyle?: SharadoxColorStyle;
  /** Classes for the lockup's span: its size (`font-size`: every part is one em high) and placement. */
  className?: string;
}

import { SHARADOX_PRODUCT_NAME } from "@sharadox/sharadox-brand-web-library/brand-drawing";
import { brandColor } from "@sharadox/sharadox-brand-web-library/brand-color";
import { DrawingGraphic } from "@sharadox/sharadox-brand-web-library/drawing-graphic";
import type {
  SharadoxProduct,
  SharadoxProductNameProperties,
} from "@sharadox/sharadox-brand-web-library/sharadox-product-name/type";

/** Each product's full name, for assistive technology. */
export const SHARADOX_PRODUCT_LABEL: Record<SharadoxProduct, string> = { design: "Sharadox Design" };

/**
 * A Sharadox product's name ("Design") as the brand draws it, exactly like the Sharadox name in the logotype: inline
 * SVG one em high on the same 32 high grid, so beside the logotype at the same height it shares its baseline. In the
 * brand color of its place, like the logotype (`colorStyle`, `inherit` by default).
 *
 * @example
 * <SharadoxProductName product="design" className={styles.product} />
 */
export function SharadoxProductName({ product, label, colorStyle, className }: SharadoxProductNameProperties) {
  return (
    <DrawingGraphic
      drawing={SHARADOX_PRODUCT_NAME[product]}
      label={label ?? SHARADOX_PRODUCT_LABEL[product]}
      color={brandColor(colorStyle)}
      className={className}
    />
  );
}

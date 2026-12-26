import type { CSSProperties } from "react";
import { Icon } from "@sharadox/icon-web-library/icon";
import { classNames } from "@sharadox/web-library/class-name";
import {
  SHARADOX_ICON,
  SHARADOX_NAME,
  SHARADOX_PRODUCT_ICON,
  SHARADOX_PRODUCT_NAME,
} from "@sharadox/sharadox-brand-web-library/brand-drawing";
import { brandColor } from "@sharadox/sharadox-brand-web-library/brand-color";
import { DrawingGraphic } from "@sharadox/sharadox-brand-web-library/drawing-graphic";
import { SHARADOX_PRODUCT_LABEL } from "@sharadox/sharadox-brand-web-library/sharadox-product-name";
import type { SharadoxProductLockupProperties } from "@sharadox/sharadox-brand-web-library/sharadox-product-lockup/type";
import styles from "./index.module.scss";

/**
 * A Sharadox product's lockup. A product with a header icon (`SHARADOX_PRODUCT_ICON`: Sharadox Calendar, Sharadox
 * Credentials; owner's rule, 2026-12-26) is "[icon] / [product icon] Calendar": the Sharadox icon, icon-web-library's
 * `slash` (with the weight of the type, in the brand's middleground), the product's icon and its name drawn like the
 * Sharadox name, the same on phones. Its `part`s, `owner` (the icon), `separator` (the slash) and `product` (the
 * product's icon and name), side by side in a row with the lockup's gap (`0.25em`), draw the whole exactly, so a header
 * makes the owner's icon one link (the owner's home) and the product another (the product's home). A part is hidden
 * unless given a `label`.
 *
 * Deprecated for the others (Design, Portfolio, Account): "[icon] Sharadox / Design", the old lockup, kept for released
 * sites until they show the plain Sharadox logo; `--sharadox-product-lockup-name-display: none` hides its Sharadox name.
 *
 * Every part is one em high on the brand's grid, on one baseline, centered with the icon; `font-size` sizes it. The logo
 * parts are in the brand color of the place, like the logotype (`colorStyle`, `inherit` by default). One image, named
 * after the product.
 *
 * @example
 * <span className={styles.logo}>
 *   <Link href="https://sharadox.com/en" aria-label="Sharadox Home"><SharadoxProductLockup product="calendar" part="owner" /></Link>
 *   <SharadoxProductLockup product="calendar" part="separator" />
 *   <Link href="/en" aria-label="Sharadox Calendar Home"><SharadoxProductLockup product="calendar" part="product" /></Link>
 * </span>
 * // .logo { display: flex; align-items: center; gap: 0.25em; font-size: 28px; }
 */
export function SharadoxProductLockup({
  product,
  part,
  label,
  colorStyle,
  className,
}: SharadoxProductLockupProperties) {
  const name = label ?? (part ? "" : SHARADOX_PRODUCT_LABEL[product]);
  const named = name ? { role: "img", "aria-label": name } : { "aria-hidden": true };
  const color = brandColor(colorStyle);
  const glyph = (SHARADOX_PRODUCT_ICON as Partial<Record<string, typeof SHARADOX_ICON>>)[product];
  const shown = (piece: "owner" | "separator" | "product") => part === undefined || part === piece;
  return (
    <span className={classNames(styles.lockup, className)} {...named}>
      {shown("owner") && <DrawingGraphic drawing={SHARADOX_ICON} label="" color={color} className={styles.icon} />}
      {!glyph && <DrawingGraphic drawing={SHARADOX_NAME} label="" color={color} className={styles.name} />}
      {shown("separator") && (
        <span
          className={styles.separator}
          style={{ "--sharadox-brand-color": brandColor(colorStyle, "middleground") } as CSSProperties}
          aria-hidden
        >
          <Icon name="slash" corner="square" />
        </span>
      )}
      {glyph && shown("product") && <DrawingGraphic drawing={glyph} label="" color={color} className={styles.glyph} />}
      {shown("product") && (
        <DrawingGraphic drawing={SHARADOX_PRODUCT_NAME[product]} label="" color={color} className={styles.product} />
      )}
    </span>
  );
}

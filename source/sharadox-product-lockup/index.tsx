import type { CSSProperties } from "react";
import { Icon } from "@sharadox/icon-web-library/icon";
import { classNames } from "@sharadox/web-library/class-name";
import {
  SHARADOX_ICON,
  SHARADOX_NAME,
  SHARADOX_PRODUCT_NAME,
} from "@sharadox/sharadox-brand-web-library/brand-drawing";
import { brandColor } from "@sharadox/sharadox-brand-web-library/brand-color";
import { DrawingGraphic } from "@sharadox/sharadox-brand-web-library/drawing-graphic";
import { SHARADOX_PRODUCT_LABEL } from "@sharadox/sharadox-brand-web-library/sharadox-product-name";
import type { SharadoxProductLockupProperties } from "@sharadox/sharadox-brand-web-library/sharadox-product-lockup/type";
import styles from "./index.module.scss";

/**
 * A Sharadox product's lockup, "[icon] Sharadox / Design": the icon and the Sharadox name as the logotype draws them,
 * icon-web-library's `slash` (with the weight of the type, in the brand's middleground), then the product's name drawn
 * like the Sharadox name. Every part is one em high on the brand's grid, so they read as one lockup on one baseline,
 * centered with the icon; `font-size` sizes it. The logo parts are in the brand color of the place, like the logotype
 * (`colorStyle`, `inherit` by default). Where the site has no room for the Sharadox name (its phone width), setting
 * `--sharadox-product-lockup-name-display: none` leaves "[icon] / Design". One image, named after the product.
 *
 * @example
 * <Link href="/" aria-label="Sharadox Design"><SharadoxProductLockup product="design" label="" className={styles.lockup} /></Link>
 * // .lockup { font-size: 24px; } @media (width < 1280px) { .lockup { --sharadox-product-lockup-name-display: none; } }
 */
export function SharadoxProductLockup({ product, label, colorStyle, className }: SharadoxProductLockupProperties) {
  const name = label ?? SHARADOX_PRODUCT_LABEL[product];
  const named = name ? { role: "img", "aria-label": name } : { "aria-hidden": true };
  const color = brandColor(colorStyle);
  return (
    <span className={classNames(styles.lockup, className)} {...named}>
      <DrawingGraphic drawing={SHARADOX_ICON} label="" color={color} className={styles.icon} />
      <DrawingGraphic drawing={SHARADOX_NAME} label="" color={color} className={styles.name} />
      <span
        className={styles.separator}
        style={{ "--sharadox-brand-color": brandColor(colorStyle, "middleground") } as CSSProperties}
        aria-hidden
      >
        <Icon name="slash" corner="square" />
      </span>
      <DrawingGraphic drawing={SHARADOX_PRODUCT_NAME[product]} label="" color={color} className={styles.product} />
    </span>
  );
}

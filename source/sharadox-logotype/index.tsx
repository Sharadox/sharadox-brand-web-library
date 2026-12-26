import { SHARADOX_LOGOTYPE } from "@sharadox/sharadox-brand-web-library/brand-drawing";
import { brandColor } from "@sharadox/sharadox-brand-web-library/brand-color";
import { DrawingGraphic } from "@sharadox/sharadox-brand-web-library/drawing-graphic";
import type { SharadoxLogotypeProperties } from "@sharadox/sharadox-brand-web-library/sharadox-logotype/type";

/**
 * The Sharadox logo: the rounded icon and the name, left to right, as inline SVG one em high (the width in proportion),
 * always in the Sharadox brand color of the place's color style: black where the CSS `color-scheme` is light, white
 * where it is dark, so it follows every color style of the page without a second file (`colorStyle`, `inherit` by
 * default; see `brandColor`). Named "Sharadox" for assistive technology unless `label` says otherwise.
 *
 * @example
 * <Link href="/" aria-label="Sharadox"><SharadoxLogotype label="" className={styles.logo} /></Link>
 * // .logo { height: 24px; width: auto; }
 */
export function SharadoxLogotype({ label = "Sharadox", colorStyle, className }: SharadoxLogotypeProperties) {
  return (
    <DrawingGraphic drawing={SHARADOX_LOGOTYPE} label={label} color={brandColor(colorStyle)} className={className} />
  );
}

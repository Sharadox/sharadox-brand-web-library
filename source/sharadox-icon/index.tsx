import { SHARADOX_ICON } from "@sharadox/sharadox-brand-web-library/brand-drawing";
import { brandColor } from "@sharadox/sharadox-brand-web-library/brand-color";
import { DrawingGraphic } from "@sharadox/sharadox-brand-web-library/drawing-graphic";
import type { SharadoxIconProperties } from "@sharadox/sharadox-brand-web-library/sharadox-icon/type";

/**
 * The Sharadox icon with rounded corners, as inline SVG one em square, in the Sharadox brand color of the place's color
 * style: black where the CSS `color-scheme` is light, white where it is dark (`colorStyle`, `inherit` by default; see
 * `brandColor`). Named "Sharadox" unless `label` says otherwise.
 *
 * @example
 * <SharadoxIcon className={styles.mark} />
 * // .mark { font-size: 32px; }
 */
export function SharadoxIcon({ label = "Sharadox", colorStyle, className }: SharadoxIconProperties) {
  return <DrawingGraphic drawing={SHARADOX_ICON} label={label} color={brandColor(colorStyle)} className={className} />;
}

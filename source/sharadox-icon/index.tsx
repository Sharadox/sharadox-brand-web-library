import { SHARADOX_ICON } from "@sharadox/sharadox-brand-web-library/brand-drawing";
import { DrawingGraphic } from "@sharadox/sharadox-brand-web-library/drawing-graphic";
import type { SharadoxIconProperties } from "@sharadox/sharadox-brand-web-library/sharadox-icon/type";

/**
 * The Sharadox icon with rounded corners, as inline SVG one em square and filled in the current color, so it follows
 * the font size and every color style of the page. Named "Sharadox" unless `label` says otherwise.
 *
 * @example
 * <SharadoxIcon className={styles.mark} />
 * // .mark { font-size: 32px; }
 */
export function SharadoxIcon({ label = "Sharadox", className }: SharadoxIconProperties) {
  return <DrawingGraphic drawing={SHARADOX_ICON} label={label} className={className} />;
}

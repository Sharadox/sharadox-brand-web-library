import { SHARADOX_LOGOTYPE } from "@sharadox/sharadox-brand-web-library/brand-drawing";
import { DrawingGraphic } from "@sharadox/sharadox-brand-web-library/drawing-graphic";
import type { SharadoxLogotypeProperties } from "@sharadox/sharadox-brand-web-library/sharadox-logotype/type";

/**
 * The Sharadox logo: the rounded icon and the name, left to right, as inline SVG one em high (the width in proportion)
 * and filled in the current color, so it follows the font size and every color style of the page (light, dark or any
 * other) without a second file. Named "Sharadox" for assistive technology unless `label` says otherwise.
 *
 * @example
 * <Link href="/" aria-label="Sharadox"><SharadoxLogotype label="" className={styles.logo} /></Link>
 * // .logo { height: 24px; width: auto; color: var(--foreground); }
 */
export function SharadoxLogotype({ label = "Sharadox", className }: SharadoxLogotypeProperties) {
  return <DrawingGraphic drawing={SHARADOX_LOGOTYPE} label={label} className={className} />;
}

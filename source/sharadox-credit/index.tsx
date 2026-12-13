import { classNames } from "@sharadox/web-library/class-name";
import { newTab } from "@sharadox/web-library/navigation/new-tab";
import { SharadoxLogotype } from "@sharadox/sharadox-brand-web-library/sharadox-logotype";
import type { SharadoxCreditProperties } from "@sharadox/sharadox-brand-web-library/sharadox-credit/type";
import styles from "./index.module.scss";

/**
 * The credit line of every site Sharadox makes: the site's own words, then the Sharadox logotype in place of the name,
 * linking to sharadox.com in a new tab. The logotype is sized to the line's text and centered on it, in the brand color
 * of the CSS color scheme where it is drawn (black on light, white on dark; a dark footer on a light page sets
 * `color-scheme: dark` on itself), whatever the color of the words or the site's links; its defaults are zero-weight (`:where()`), so a `className` wins, and the custom property
 * `--sharadox-credit-logotype-height` (1.5em by default: its name as tall as the capitals around it) sets its height; the name sits on the text's baseline.
 *
 * @example
 * <p className={styles.credit}>
 *   <SharadoxCredit>{translate({ en: "Website by", pt: "Site por" }, locale)}</SharadoxCredit>
 * </p>
 */
export function SharadoxCredit({
  children,
  href = "https://sharadox.com",
  colorStyle,
  className,
}: SharadoxCreditProperties) {
  return (
    <span className={classNames(styles.credit, className)}>
      {children}{" "}
      <a href={href} {...newTab(href)} className={styles.link} aria-label="Sharadox">
        <SharadoxLogotype label="" colorStyle={colorStyle} className={styles.logotype} />
      </a>
    </span>
  );
}

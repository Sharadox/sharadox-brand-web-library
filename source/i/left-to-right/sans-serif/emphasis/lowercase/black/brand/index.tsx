import type { SVGProps } from "react";

/**
 * `source/i/left-to-right/sans-serif/emphasis/lowercase/black/brand/index.svg` as inline SVG. Named `label` for assistive technology (hidden from it
 * without one); other properties go to the `<svg>` (a `className`, a size).
 *
 * @example
 * <ILeftToRightSansSerifEmphasisLowercaseBlackBrand label="i" className={styles.image} />
 */
export function ILeftToRightSansSerifEmphasisLowercaseBlackBrand({
  label,
  ...properties
}: SVGProps<SVGSVGElement> & { label?: string }) {
  const named = label ? { role: "img", "aria-label": label } : { "aria-hidden": true };
  return (
    <svg viewBox="0 0 2.926 32" fill="rgb(255 255 255)" stroke="none" strokeWidth="0" {...named} {...properties}>
      <path d="M 0 10.69 L 2.926 10.69 L 2.926 8.182 L 0 8.182 Z M 0.044 24 L 2.86 24 L 2.86 12.252 L 0.044 12.252 Z" />
    </svg>
  );
}

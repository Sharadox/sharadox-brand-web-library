import type { SVGProps } from "react";

/**
 * `source/x/left-to-right/sans-serif/emphasis/lowercase/black/brand/index.svg` as inline SVG. Named `label` for assistive technology (hidden from it
 * without one); other properties go to the `<svg>` (a `className`, a size).
 *
 * @example
 * <XLeftToRightSansSerifEmphasisLowercaseBlackBrand label="x" className={styles.image} />
 */
export function XLeftToRightSansSerifEmphasisLowercaseBlackBrand({
  label,
  ...properties
}: SVGProps<SVGSVGElement> & { label?: string }) {
  const named = label ? { role: "img", "aria-label": label } : { "aria-hidden": true };
  return (
    <svg viewBox="0 0 11.792 32" fill="rgb(255 255 255)" stroke="none" strokeWidth="0" {...named} {...properties}>
      <path d="M 0 24 L 3.124 24 L 5.94 19.776 L 8.734 24 L 11.792 24 L 7.59 18.038 L 11.638 12.252 L 8.536 12.252 L 5.896 16.256 L 3.212 12.252 L 0.154 12.252 L 4.224 18.016 Z" />
    </svg>
  );
}

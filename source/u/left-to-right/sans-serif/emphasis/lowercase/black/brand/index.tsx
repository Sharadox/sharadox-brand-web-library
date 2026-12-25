import type { SVGProps } from "react";

/**
 * `source/u/left-to-right/sans-serif/emphasis/lowercase/black/brand/index.svg` as inline SVG. Named `label` for assistive technology (hidden from it
 * without one); other properties go to the `<svg>` (a `className`, a size).
 *
 * @example
 * <ULeftToRightSansSerifEmphasisLowercaseBlackBrand label="u" className={styles.image} />
 */
export function ULeftToRightSansSerifEmphasisLowercaseBlackBrand({
  label,
  ...properties
}: SVGProps<SVGSVGElement> & { label?: string }) {
  const named = label ? { role: "img", "aria-label": label } : { "aria-hidden": true };
  return (
    <svg viewBox="0 0 10.032 32" fill="rgb(255 255 255)" stroke="none" strokeWidth="0" {...named} {...properties}>
      <path d="M 3.872 24.264 C 5.588 24.264 6.798 23.516 7.414 22.086 L 7.458 24 L 10.032 24 L 10.032 12.252 L 7.216 12.252 L 7.216 19.006 C 7.216 20.942 6.336 21.976 4.818 21.976 C 3.454 21.976 2.816 21.096 2.816 19.116 L 2.816 12.252 L 0 12.252 L 0 19.82 C 0 22.614 1.474 24.264 3.872 24.264 Z" />
    </svg>
  );
}

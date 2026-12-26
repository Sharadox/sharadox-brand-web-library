import type { SVGProps } from "react";

/**
 * `source/f/left-to-right/sans-serif/emphasis/lowercase/black/brand/index.svg` as inline SVG. Named `label` for assistive technology (hidden from it
 * without one); other properties go to the `<svg>` (a `className`, a size).
 *
 * @example
 * <FLeftToRightSansSerifEmphasisLowercaseBlackBrand label="f" className={styles.image} />
 */
export function FLeftToRightSansSerifEmphasisLowercaseBlackBrand({
  label,
  ...properties
}: SVGProps<SVGSVGElement> & { label?: string }) {
  const named = label ? { role: "img", "aria-label": label } : { "aria-hidden": true };
  return (
    <svg viewBox="0 0 7.568 32" fill="rgb(255 255 255)" stroke="none" strokeWidth="0" {...named} {...properties}>
      <path d="M 1.672 24 L 4.488 24 L 4.488 14.43 L 7.414 14.43 L 7.414 12.252 L 4.488 12.252 L 4.488 11.944 C 4.488 11.042 4.884 10.558 5.808 10.558 L 7.568 10.558 L 7.568 8.38 L 5.28 8.38 C 2.794 8.38 1.672 9.678 1.672 11.79 L 1.672 12.252 L 0 12.252 L 0 14.43 L 1.672 14.43 Z" />
    </svg>
  );
}

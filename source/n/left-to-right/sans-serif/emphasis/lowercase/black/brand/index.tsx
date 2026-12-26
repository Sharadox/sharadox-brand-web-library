import type { SVGProps } from "react";

/**
 * `source/n/left-to-right/sans-serif/emphasis/lowercase/black/brand/index.svg` as inline SVG. Named `label` for assistive technology (hidden from it
 * without one); other properties go to the `<svg>` (a `className`, a size).
 *
 * @example
 * <NLeftToRightSansSerifEmphasisLowercaseBlackBrand label="n" className={styles.image} />
 */
export function NLeftToRightSansSerifEmphasisLowercaseBlackBrand({
  label,
  ...properties
}: SVGProps<SVGSVGElement> & { label?: string }) {
  const named = label ? { role: "img", "aria-label": label } : { "aria-hidden": true };
  return (
    <svg viewBox="0 0 10.142 32" fill="rgb(255 255 255)" stroke="none" strokeWidth="0" {...named} {...properties}>
      <path d="M 0 24 L 2.816 24 L 2.816 17.356 C 2.816 15.376 3.762 14.276 5.28 14.276 C 6.798 14.276 7.326 15.376 7.326 17.356 L 7.326 24 L 10.142 24 L 10.142 16.454 C 10.142 13.814 8.734 11.988 6.138 11.988 C 4.576 11.988 3.256 12.648 2.618 14.254 L 2.552 12.252 L 0 12.252 Z" />
    </svg>
  );
}

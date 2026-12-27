import type { SVGProps } from "react";

/**
 * `source/c/left-to-right/sans-serif/emphasis/uppercase/black/brand/index.svg` as inline SVG. Named `label` for assistive technology (hidden from it
 * without one); other properties go to the `<svg>` (a `className`, a size).
 *
 * @example
 * <CLeftToRightSansSerifEmphasisUppercaseBlackBrand label="c" className={styles.image} />
 */
export function CLeftToRightSansSerifEmphasisUppercaseBlackBrand({
  label,
  ...properties
}: SVGProps<SVGSVGElement> & { label?: string }) {
  const named = label ? { role: "img", "aria-label": label } : { "aria-hidden": true };
  return (
    <svg viewBox="0 0 14.146 32" fill="rgb(255 255 255)" stroke="none" strokeWidth="0" {...named} {...properties}>
      <path d="M 7.238 24.352 C 11.176 24.352 13.53 22.108 14.146 18.434 L 11.154 18.28 C 10.802 20.524 9.57 21.866 7.238 21.866 C 4.642 21.866 2.948 19.732 2.948 16.212 C 2.948 12.736 4.598 10.514 7.26 10.514 C 9.416 10.514 10.67 11.768 11.066 13.814 L 14.058 13.66 C 13.376 10.118 11.242 8.028 7.26 8.028 C 2.882 8.028 0 11.196 0 16.212 C 0 21.316 2.97 24.352 7.238 24.352 Z" />
    </svg>
  );
}

import type { SVGProps } from "react";

/**
 * `source/c/left-to-right/sans-serif/emphasis/lowercase/black/brand/index.svg` as inline SVG. Named `label` for assistive technology (hidden from it
 * without one); other properties go to the `<svg>` (a `className`, a size).
 *
 * @example
 * <CLeftToRightSansSerifEmphasisLowercaseBlackBrand label="c" className={styles.image} />
 */
export function CLeftToRightSansSerifEmphasisLowercaseBlackBrand({
  label,
  ...properties
}: SVGProps<SVGSVGElement> & { label?: string }) {
  const named = label ? { role: "img", "aria-label": label } : { "aria-hidden": true };
  return (
    <svg viewBox="0 0 11.264 32" fill="rgb(255 255 255)" stroke="none" strokeWidth="0" {...named} {...properties}>
      <path d="M 5.786 24.264 C 8.8 24.264 10.934 22.482 11.264 19.666 L 8.36 19.534 C 8.14 21.184 7.15 21.976 5.786 21.976 C 3.96 21.976 2.926 20.568 2.926 18.126 C 2.926 15.706 3.96 14.276 5.786 14.276 C 7.15 14.276 8.118 15.068 8.36 16.564 L 11.264 16.41 C 10.912 13.616 8.756 11.988 5.786 11.988 C 2.288 11.988 0 14.43 0 18.126 C 0 21.844 2.288 24.264 5.786 24.264 Z" />
    </svg>
  );
}

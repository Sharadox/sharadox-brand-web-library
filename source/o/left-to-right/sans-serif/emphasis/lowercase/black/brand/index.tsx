import type { SVGProps } from "react";

/**
 * `source/o/left-to-right/sans-serif/emphasis/lowercase/black/brand/index.svg` as inline SVG. Named `label` for assistive technology (hidden from it
 * without one); other properties go to the `<svg>` (a `className`, a size).
 *
 * @example
 * <OLeftToRightSansSerifEmphasisLowercaseBlackBrand label="o" className={styles.image} />
 */
export function OLeftToRightSansSerifEmphasisLowercaseBlackBrand({
  label,
  ...properties
}: SVGProps<SVGSVGElement> & { label?: string }) {
  const named = label ? { role: "img", "aria-label": label } : { "aria-hidden": true };
  return (
    <svg viewBox="0 0 11.55 32" fill="rgb(255 255 255)" stroke="none" strokeWidth="0" {...named} {...properties}>
      <path d="M 5.786 24.264 C 9.262 24.264 11.55 21.844 11.55 18.126 C 11.55 14.408 9.262 11.988 5.786 11.988 C 2.288 11.988 0 14.408 0 18.126 C 0 21.844 2.288 24.264 5.786 24.264 Z M 5.786 21.976 C 3.96 21.976 2.926 20.568 2.926 18.126 C 2.926 15.706 3.96 14.276 5.786 14.276 C 7.59 14.276 8.624 15.706 8.624 18.126 C 8.624 20.568 7.59 21.976 5.786 21.976 Z" />
    </svg>
  );
}

import type { SVGProps } from "react";

/**
 * `source/d/left-to-right/sans-serif/emphasis/lowercase/black/brand/index.svg` as inline SVG. Named `label` for assistive technology (hidden from it
 * without one); other properties go to the `<svg>` (a `className`, a size).
 *
 * @example
 * <DLeftToRightSansSerifEmphasisLowercaseBlackBrand label="d" className={styles.image} />
 */
export function DLeftToRightSansSerifEmphasisLowercaseBlackBrand({
  label,
  ...properties
}: SVGProps<SVGSVGElement> & { label?: string }) {
  const named = label ? { role: "img", "aria-label": label } : { "aria-hidden": true };
  return (
    <svg viewBox="0 0 11.264 32" fill="rgb(255 255 255)" stroke="none" strokeWidth="0" {...named} {...properties}>
      <path d="M 4.862 24.264 C 6.49 24.264 7.854 23.516 8.514 22.262 L 8.58 24 L 11.264 24 L 11.264 8.38 L 8.448 8.38 L 8.448 13.924 C 7.81 12.714 6.512 11.988 4.862 11.988 C 1.914 11.988 0 14.364 0 18.126 C 0 21.888 1.87 24.264 4.862 24.264 Z M 5.72 21.976 C 4.026 21.976 2.926 20.48 2.926 18.126 C 2.926 15.728 4.004 14.276 5.72 14.276 C 7.48 14.276 8.448 15.618 8.448 18.126 C 8.448 20.612 7.458 21.976 5.72 21.976 Z" />
    </svg>
  );
}

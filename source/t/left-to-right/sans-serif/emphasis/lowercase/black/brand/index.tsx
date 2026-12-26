import type { SVGProps } from "react";

/**
 * `source/t/left-to-right/sans-serif/emphasis/lowercase/black/brand/index.svg` as inline SVG. Named `label` for assistive technology (hidden from it
 * without one); other properties go to the `<svg>` (a `className`, a size).
 *
 * @example
 * <TLeftToRightSansSerifEmphasisLowercaseBlackBrand label="t" className={styles.image} />
 */
export function TLeftToRightSansSerifEmphasisLowercaseBlackBrand({
  label,
  ...properties
}: SVGProps<SVGSVGElement> & { label?: string }) {
  const named = label ? { role: "img", "aria-label": label } : { "aria-hidden": true };
  return (
    <svg viewBox="0 0 7.766 32" fill="rgb(255 255 255)" stroke="none" strokeWidth="0" {...named} {...properties}>
      <path d="M 5.258 24 L 7.766 24 L 7.766 21.822 L 6.116 21.822 C 5.126 21.822 4.664 21.47 4.664 20.37 L 4.664 14.43 L 7.766 14.43 L 7.766 12.252 L 4.664 12.252 L 4.664 9.502 L 1.848 9.502 L 1.848 12.252 L 0 12.252 L 0 14.43 L 1.848 14.43 L 1.848 20.634 C 1.848 22.966 2.926 24 5.258 24 Z" />
    </svg>
  );
}

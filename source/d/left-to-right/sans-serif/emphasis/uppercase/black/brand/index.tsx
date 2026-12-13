import type { SVGProps } from "react";

/**
 * `source/d/left-to-right/sans-serif/emphasis/uppercase/black/brand/index.svg` as inline SVG. Named `label` for assistive technology (hidden from it
 * without one); other properties go to the `<svg>` (a `className`, a size).
 *
 * @example
 * <DLeftToRightSansSerifEmphasisUppercaseBlackBrand label="d" className={styles.image} />
 */
export function DLeftToRightSansSerifEmphasisUppercaseBlackBrand({
  label,
  ...properties
}: SVGProps<SVGSVGElement> & { label?: string }) {
  const named = label ? { role: "img", "aria-label": label } : { "aria-hidden": true };
  return (
    <svg viewBox="0 0 12.958 32" fill="rgb(255 255 255)" stroke="none" strokeWidth="0" {...named} {...properties}>
      <path d="M 0 24 L 5.324 24 C 10.23 24 12.958 21.206 12.958 16.212 C 12.958 11.196 10.164 8.38 5.192 8.38 L 0 8.38 Z M 2.86 21.514 L 2.86 10.866 L 5.192 10.866 C 8.448 10.866 10.01 12.604 10.01 16.212 C 10.01 19.776 8.448 21.514 5.192 21.514 Z" />
    </svg>
  );
}

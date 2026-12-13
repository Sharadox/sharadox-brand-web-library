import type { SVGProps } from "react";

/**
 * `source/r/left-to-right/sans-serif/emphasis/lowercase/black/brand/add/template/index.svg` as inline SVG. Named `label` for assistive technology (hidden from it
 * without one); other properties go to the `<svg>` (a `className`, a size).
 *
 * @example
 * <RLeftToRightSansSerifEmphasisLowercaseBlackBrandAddTemplate label="r" className={styles.image} />
 */
export function RLeftToRightSansSerifEmphasisLowercaseBlackBrandAddTemplate({
  label,
  ...properties
}: SVGProps<SVGSVGElement> & { label?: string }) {
  const named = label ? { role: "img", "aria-label": label } : { "aria-hidden": true };
  return (
    <svg viewBox="0 0 6.6 32" {...named} {...properties}>
      <path
        d="M 0 24 L 2.816 24 L 2.816 17.224 C 2.816 15.42 3.696 14.672 5.5 14.672 L 6.6 14.672 L 6.6 12.252 L 5.522 12.252 C 4.07 12.252 3.168 12.956 2.706 14.54 L 2.64 12.252 L 0 12.252 Z"
        fill="rgb(255 255 255)"
        stroke="none"
        strokeWidth="0"
      />
      <g fill="none" stroke="rgb(0 255 255)" strokeWidth="0.05">
        <g>
          <line x1="0" y1="24" x2="6.6" y2="24" />
          <line x1="0" y1="16" x2="6.6" y2="16" />
          <line x1="0" y1="8" x2="6.6" y2="8" />
        </g>
        <rect x="0" y="0" width="6.6" height="32" rx="0" ry="0" />
      </g>
    </svg>
  );
}

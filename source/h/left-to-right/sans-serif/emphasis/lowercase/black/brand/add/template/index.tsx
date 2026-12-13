import type { SVGProps } from "react";

/**
 * `source/h/left-to-right/sans-serif/emphasis/lowercase/black/brand/add/template/index.svg` as inline SVG. Named `label` for assistive technology (hidden from it
 * without one); other properties go to the `<svg>` (a `className`, a size).
 *
 * @example
 * <HLeftToRightSansSerifEmphasisLowercaseBlackBrandAddTemplate label="h" className={styles.image} />
 */
export function HLeftToRightSansSerifEmphasisLowercaseBlackBrandAddTemplate({
  label,
  ...properties
}: SVGProps<SVGSVGElement> & { label?: string }) {
  const named = label ? { role: "img", "aria-label": label } : { "aria-hidden": true };
  return (
    <svg viewBox="0 0 10.142 32" {...named} {...properties}>
      <path
        d="M 0 24 L 2.816 24 L 2.816 17.202 C 2.816 15.288 3.784 14.276 5.324 14.276 C 6.688 14.276 7.326 15.222 7.326 17.136 L 7.326 24 L 10.142 24 L 10.142 16.454 C 10.142 13.836 8.756 11.988 6.16 11.988 C 4.708 11.988 3.454 12.582 2.816 13.814 L 2.816 8.38 L 0 8.38 Z"
        fill="rgb(255 255 255)"
        stroke="none"
        strokeWidth="0"
      />
      <g fill="none" stroke="rgb(0 255 255)" strokeWidth="0.05">
        <g>
          <line x1="0" y1="24" x2="10.142" y2="24" />
          <line x1="0" y1="16" x2="10.142" y2="16" />
          <line x1="0" y1="8" x2="10.142" y2="8" />
        </g>
        <rect x="0" y="0" width="10.142" height="32" rx="0" ry="0" />
      </g>
    </svg>
  );
}

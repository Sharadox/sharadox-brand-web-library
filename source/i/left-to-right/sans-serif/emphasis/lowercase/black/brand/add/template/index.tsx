import type { SVGProps } from "react";

/**
 * `source/i/left-to-right/sans-serif/emphasis/lowercase/black/brand/add/template/index.svg` as inline SVG. Named `label` for assistive technology (hidden from it
 * without one); other properties go to the `<svg>` (a `className`, a size).
 *
 * @example
 * <ILeftToRightSansSerifEmphasisLowercaseBlackBrandAddTemplate label="i" className={styles.image} />
 */
export function ILeftToRightSansSerifEmphasisLowercaseBlackBrandAddTemplate({
  label,
  ...properties
}: SVGProps<SVGSVGElement> & { label?: string }) {
  const named = label ? { role: "img", "aria-label": label } : { "aria-hidden": true };
  return (
    <svg viewBox="0 0 2.926 32" {...named} {...properties}>
      <path
        d="M 0 10.69 L 2.926 10.69 L 2.926 8.182 L 0 8.182 Z M 0.044 24 L 2.86 24 L 2.86 12.252 L 0.044 12.252 Z"
        fill="rgb(255 255 255)"
        stroke="none"
        strokeWidth="0"
      />
      <g fill="none" stroke="rgb(0 255 255)" strokeWidth="0.05">
        <g>
          <line x1="0" y1="24" x2="2.926" y2="24" />
          <line x1="0" y1="16" x2="2.926" y2="16" />
          <line x1="0" y1="8" x2="2.926" y2="8" />
        </g>
        <rect x="0" y="0" width="2.926" height="32" rx="0" ry="0" />
      </g>
    </svg>
  );
}

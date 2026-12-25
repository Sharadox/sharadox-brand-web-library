import type { SVGProps } from "react";

/**
 * `source/a/left-to-right/sans-serif/emphasis/uppercase/black/brand/add/template/index.svg` as inline SVG. Named `label` for assistive technology (hidden from it
 * without one); other properties go to the `<svg>` (a `className`, a size).
 *
 * @example
 * <ALeftToRightSansSerifEmphasisUppercaseBlackBrandAddTemplate label="a" className={styles.image} />
 */
export function ALeftToRightSansSerifEmphasisUppercaseBlackBrandAddTemplate({
  label,
  ...properties
}: SVGProps<SVGSVGElement> & { label?: string }) {
  const named = label ? { role: "img", "aria-label": label } : { "aria-hidden": true };
  return (
    <svg viewBox="0 0 14.762 32" {...named} {...properties}>
      <path
        d="M 0 24 L 2.992 24 L 4.29 20.304 L 10.472 20.304 L 11.77 24 L 14.762 24 L 9.13 8.38 L 5.632 8.38 Z M 5.126 17.862 L 7.392 11.262 L 9.636 17.862 Z"
        fill="rgb(255 255 255)"
        stroke="none"
        strokeWidth="0"
      />
      <g fill="none" stroke="rgb(0 255 255)" strokeWidth="0.05">
        <g>
          <line x1="0" y1="24" x2="14.762" y2="24" />
          <line x1="0" y1="16" x2="14.762" y2="16" />
          <line x1="0" y1="8" x2="14.762" y2="8" />
        </g>
        <rect x="0" y="0" width="14.762" height="32" rx="0" ry="0" />
      </g>
    </svg>
  );
}

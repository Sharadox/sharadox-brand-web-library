import type { SVGProps } from "react";

/**
 * `source/l/left-to-right/sans-serif/emphasis/lowercase/black/brand/add/template/index.svg` as inline SVG. Named `label` for assistive technology (hidden from it
 * without one); other properties go to the `<svg>` (a `className`, a size).
 *
 * @example
 * <LLeftToRightSansSerifEmphasisLowercaseBlackBrandAddTemplate label="l" className={styles.image} />
 */
export function LLeftToRightSansSerifEmphasisLowercaseBlackBrandAddTemplate({
  label,
  ...properties
}: SVGProps<SVGSVGElement> & { label?: string }) {
  const named = label ? { role: "img", "aria-label": label } : { "aria-hidden": true };
  return (
    <svg viewBox="0 0 4.554 32" {...named} {...properties}>
      <path
        d="M 2.816 24 L 4.554 24 L 4.554 21.822 L 3.696 21.822 C 3.124 21.822 2.816 21.558 2.816 20.942 L 2.816 8.38 L 0 8.38 L 0 21.228 C 0 23.186 1.1 24 2.816 24 Z"
        fill="rgb(255 255 255)"
        stroke="none"
        strokeWidth="0"
      />
      <g fill="none" stroke="rgb(0 255 255)" strokeWidth="0.05">
        <g>
          <line x1="0" y1="24" x2="4.554" y2="24" />
          <line x1="0" y1="16" x2="4.554" y2="16" />
          <line x1="0" y1="8" x2="4.554" y2="8" />
        </g>
        <rect x="0" y="0" width="4.554" height="32" rx="0" ry="0" />
      </g>
    </svg>
  );
}

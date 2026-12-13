import type { SVGProps } from "react";

/**
 * `source/design/name/left-to-right/sans-serif/emphasis/emphasis/black/brand/add/background/square/black/background/template/index.svg` as inline SVG. Named `label` for assistive technology (hidden from it
 * without one); other properties go to the `<svg>` (a `className`, a size).
 *
 * @example
 * <DesignNameLeftToRightSansSerifEmphasisEmphasisBlackBrandAddBackgroundSquareBlackBackgroundTemplate label="design" className={styles.image} />
 */
export function DesignNameLeftToRightSansSerifEmphasisEmphasisBlackBrandAddBackgroundSquareBlackBackgroundTemplate({
  label,
  ...properties
}: SVGProps<SVGSVGElement> & { label?: string }) {
  const named = label ? { role: "img", "aria-label": label } : { "aria-hidden": true };
  return (
    <svg viewBox="0 0 101.762 48" fill="none" stroke="rgb(0 255 255)" strokeWidth="0.05" {...named} {...properties}>
      <g transform="translate(16 8)">
        <g>
          <line x1="0" y1="24" x2="69.762" y2="24" />
          <line x1="0" y1="16" x2="69.762" y2="16" />
          <line x1="0" y1="8" x2="69.762" y2="8" />
        </g>
        <rect x="0" y="0" width="69.762" height="32" rx="0" ry="0" />
      </g>
      <rect x="0" y="0" width="101.762" height="48" rx="0" ry="0" />
    </svg>
  );
}

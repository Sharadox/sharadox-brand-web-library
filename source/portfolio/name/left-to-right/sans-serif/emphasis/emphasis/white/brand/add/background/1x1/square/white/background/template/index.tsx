import type { SVGProps } from "react";

/**
 * `source/portfolio/name/left-to-right/sans-serif/emphasis/emphasis/white/brand/add/background/1x1/square/white/background/template/index.svg` as inline SVG. Named `label` for assistive technology (hidden from it
 * without one); other properties go to the `<svg>` (a `className`, a size).
 *
 * @example
 * <PortfolioNameLeftToRightSansSerifEmphasisEmphasisWhiteBrandAddBackground1x1SquareWhiteBackgroundTemplate label="portfolio" className={styles.image} />
 */
export function PortfolioNameLeftToRightSansSerifEmphasisEmphasisWhiteBrandAddBackground1x1SquareWhiteBackgroundTemplate({
  label,
  ...properties
}: SVGProps<SVGSVGElement> & { label?: string }) {
  const named = label ? { role: "img", "aria-label": label } : { "aria-hidden": true };
  return (
    <svg viewBox="0 0 1080 1080" fill="none" stroke="rgb(0 255 255)" strokeWidth="1.6875" {...named} {...properties}>
      <g transform="translate(270 442.355228063831) scale(6.102798246011)" strokeWidth="0.05">
        <g>
          <line x1="0" y1="24" x2="88.484" y2="24" />
          <line x1="0" y1="16" x2="88.484" y2="16" />
          <line x1="0" y1="8" x2="88.484" y2="8" />
        </g>
        <rect x="0" y="0" width="88.484" height="32" rx="0" ry="0" />
      </g>
      <circle cx="540" cy="540" r="405" />
      <rect x="0" y="0" width="1080" height="1080" rx="0" ry="0" />
    </svg>
  );
}

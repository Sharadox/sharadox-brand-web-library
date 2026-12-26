import type { SVGProps } from "react";

/**
 * `source/credentials/name/left-to-right/sans-serif/emphasis/emphasis/black/brand/add/background/9x16/square/black/background/template/index.svg` as inline SVG. Named `label` for assistive technology (hidden from it
 * without one); other properties go to the `<svg>` (a `className`, a size).
 *
 * @example
 * <CredentialsNameLeftToRightSansSerifEmphasisEmphasisBlackBrandAddBackground9x16SquareBlackBackgroundTemplate label="credentials" className={styles.image} />
 */
export function CredentialsNameLeftToRightSansSerifEmphasisEmphasisBlackBrandAddBackground9x16SquareBlackBackgroundTemplate({
  label,
  ...properties
}: SVGProps<SVGSVGElement> & { label?: string }) {
  const named = label ? { role: "img", "aria-label": label } : { "aria-hidden": true };
  return (
    <svg viewBox="0 0 1080 1920" fill="none" stroke="rgb(0 255 255)" strokeWidth="1.6875" {...named} {...properties}>
      <g transform="translate(270 887.594529364441) scale(4.525341914722)" strokeWidth="0.05">
        <g>
          <line x1="0" y1="24" x2="119.328" y2="24" />
          <line x1="0" y1="16" x2="119.328" y2="16" />
          <line x1="0" y1="8" x2="119.328" y2="8" />
        </g>
        <rect x="0" y="0" width="119.328" height="32" rx="0" ry="0" />
      </g>
      <rect x="0" y="0" width="1080" height="1920" rx="0" ry="0" />
    </svg>
  );
}

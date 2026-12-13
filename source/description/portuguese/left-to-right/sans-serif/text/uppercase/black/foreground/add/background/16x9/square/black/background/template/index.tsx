import type { SVGProps } from "react";

/**
 * `source/description/portuguese/left-to-right/sans-serif/text/uppercase/black/foreground/add/background/16x9/square/black/background/template/index.svg` as inline SVG. Named `label` for assistive technology (hidden from it
 * without one); other properties go to the `<svg>` (a `className`, a size).
 *
 * @example
 * <DescriptionPortugueseLeftToRightSansSerifTextUppercaseBlackForegroundAddBackground16x9SquareBlackBackgroundTemplate label="description" className={styles.image} />
 */
export function DescriptionPortugueseLeftToRightSansSerifTextUppercaseBlackForegroundAddBackground16x9SquareBlackBackgroundTemplate({
  label,
  ...properties
}: SVGProps<SVGSVGElement> & { label?: string }) {
  const named = label ? { role: "img", "aria-label": label } : { "aria-hidden": true };
  return (
    <svg viewBox="0 0 1920 1080" fill="none" stroke="rgb(0 255 255)" strokeWidth="1.6875" {...named} {...properties}>
      <g transform="translate(480 505.920739093971) scale(2.129953806627)" strokeWidth="0.05">
        <g>
          <line x1="0" y1="24" x2="450.714" y2="24" />
          <line x1="0" y1="16" x2="450.714" y2="16" />
          <line x1="0" y1="8" x2="450.714" y2="8" />
        </g>
        <rect x="0" y="0" width="450.714" height="32" rx="0" ry="0" />
      </g>
      <rect x="0" y="0" width="1920" height="1080" rx="0" ry="0" />
    </svg>
  );
}

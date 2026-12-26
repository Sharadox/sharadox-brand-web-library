import type { SVGProps } from "react";

/**
 * `source/r/left-to-right/sans-serif/interactive/lowercase/black/foreground/add/template/index.svg` as inline SVG. Named `label` for assistive technology (hidden from it
 * without one); other properties go to the `<svg>` (a `className`, a size).
 *
 * @example
 * <RLeftToRightSansSerifInteractiveLowercaseBlackForegroundAddTemplate label="r" className={styles.image} />
 */
export function RLeftToRightSansSerifInteractiveLowercaseBlackForegroundAddTemplate({
  label,
  ...properties
}: SVGProps<SVGSVGElement> & { label?: string }) {
  const named = label ? { role: "img", "aria-label": label } : { "aria-hidden": true };
  return (
    <svg viewBox="0 0 6.116 32" {...named} {...properties}>
      <path
        d="M 0 24 L 2.332 24 L 2.332 17.092 C 2.332 15.244 3.212 14.386 4.994 14.386 L 6.116 14.386 L 6.116 12.296 L 4.994 12.296 C 3.564 12.296 2.64 12.978 2.2 14.518 L 2.134 12.296 L 0 12.296 Z"
        fill="rgb(255 255 255)"
        stroke="none"
        strokeWidth="0"
      />
      <g fill="none" stroke="rgb(0 255 255)" strokeWidth="0.05">
        <g>
          <line x1="0" y1="24" x2="6.116" y2="24" />
          <line x1="0" y1="16" x2="6.116" y2="16" />
          <line x1="0" y1="8" x2="6.116" y2="8" />
        </g>
        <rect x="0" y="0" width="6.116" height="32" rx="0" ry="0" />
      </g>
    </svg>
  );
}

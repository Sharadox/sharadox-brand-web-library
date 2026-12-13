import type { SVGProps } from "react";

/**
 * `source/x/left-to-right/sans-serif/interactive/lowercase/black/foreground/add/template/index.svg` as inline SVG. Named `label` for assistive technology (hidden from it
 * without one); other properties go to the `<svg>` (a `className`, a size).
 *
 * @example
 * <XLeftToRightSansSerifInteractiveLowercaseBlackForegroundAddTemplate label="x" className={styles.image} />
 */
export function XLeftToRightSansSerifInteractiveLowercaseBlackForegroundAddTemplate({
  label,
  ...properties
}: SVGProps<SVGSVGElement> & { label?: string }) {
  const named = label ? { role: "img", "aria-label": label } : { "aria-hidden": true };
  return (
    <svg viewBox="0 0 11.286 32" {...named} {...properties}>
      <path
        d="M 0 24 L 2.64 24 L 5.676 19.534 L 8.69 24 L 11.286 24 L 7.084 18.06 L 11.11 12.296 L 8.448 12.296 L 5.654 16.498 L 2.772 12.296 L 0.176 12.296 L 4.246 18.016 Z"
        fill="rgb(255 255 255)"
        stroke="none"
        strokeWidth="0"
      />
      <g fill="none" stroke="rgb(0 255 255)" strokeWidth="0.05">
        <g>
          <line x1="0" y1="24" x2="11.286" y2="24" />
          <line x1="0" y1="16" x2="11.286" y2="16" />
          <line x1="0" y1="8" x2="11.286" y2="8" />
        </g>
        <rect x="0" y="0" width="11.286" height="32" rx="0" ry="0" />
      </g>
    </svg>
  );
}

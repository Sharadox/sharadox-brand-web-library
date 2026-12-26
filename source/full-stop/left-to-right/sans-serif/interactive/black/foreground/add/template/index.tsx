import type { SVGProps } from "react";

/**
 * `source/full-stop/left-to-right/sans-serif/interactive/black/foreground/add/template/index.svg` as inline SVG. Named `label` for assistive technology (hidden from it
 * without one); other properties go to the `<svg>` (a `className`, a size).
 *
 * @example
 * <FullStopLeftToRightSansSerifInteractiveBlackForegroundAddTemplate label="full-stop" className={styles.image} />
 */
export function FullStopLeftToRightSansSerifInteractiveBlackForegroundAddTemplate({
  label,
  ...properties
}: SVGProps<SVGSVGElement> & { label?: string }) {
  const named = label ? { role: "img", "aria-label": label } : { "aria-hidden": true };
  return (
    <svg viewBox="0 0 2.838 32" {...named} {...properties}>
      <path d="M 0 24 L 2.838 24 L 2.838 21.228 L 0 21.228 Z" fill="rgb(255 255 255)" stroke="none" strokeWidth="0" />
      <g fill="none" stroke="rgb(0 255 255)" strokeWidth="0.05">
        <g>
          <line x1="0" y1="24" x2="2.838" y2="24" />
          <line x1="0" y1="16" x2="2.838" y2="16" />
          <line x1="0" y1="8" x2="2.838" y2="8" />
        </g>
        <rect x="0" y="0" width="2.838" height="32" rx="0" ry="0" />
      </g>
    </svg>
  );
}

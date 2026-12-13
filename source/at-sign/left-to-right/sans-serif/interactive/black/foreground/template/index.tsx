import type { SVGProps } from "react";

/**
 * `source/at-sign/left-to-right/sans-serif/interactive/black/foreground/template/index.svg` as inline SVG. Named `label` for assistive technology (hidden from it
 * without one); other properties go to the `<svg>` (a `className`, a size).
 *
 * @example
 * <AtSignLeftToRightSansSerifInteractiveBlackForegroundTemplate label="at-sign" className={styles.image} />
 */
export function AtSignLeftToRightSansSerifInteractiveBlackForegroundTemplate({
  label,
  ...properties
}: SVGProps<SVGSVGElement> & { label?: string }) {
  const named = label ? { role: "img", "aria-label": label } : { "aria-hidden": true };
  return (
    <svg viewBox="0 0 18.414 32" fill="none" stroke="rgb(0 255 255)" strokeWidth="0.05" {...named} {...properties}>
      <g>
        <line x1="0" y1="24" x2="18.414" y2="24" />
        <line x1="0" y1="16" x2="18.414" y2="16" />
        <line x1="0" y1="8" x2="18.414" y2="8" />
      </g>
      <rect x="0" y="0" width="18.414" height="32" rx="0" ry="0" />
    </svg>
  );
}

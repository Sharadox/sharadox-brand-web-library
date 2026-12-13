import type { SVGProps } from "react";

/**
 * `source/o/left-to-right/sans-serif/text/uppercase/black/middleground/add/template/index.svg` as inline SVG. Named `label` for assistive technology (hidden from it
 * without one); other properties go to the `<svg>` (a `className`, a size).
 *
 * @example
 * <OLeftToRightSansSerifTextUppercaseBlackMiddlegroundAddTemplate label="o" className={styles.image} />
 */
export function OLeftToRightSansSerifTextUppercaseBlackMiddlegroundAddTemplate({
  label,
  ...properties
}: SVGProps<SVGSVGElement> & { label?: string }) {
  const named = label ? { role: "img", "aria-label": label } : { "aria-hidden": true };
  return (
    <svg viewBox="0 0 14.278 32" {...named} {...properties}>
      <path
        d="M 7.128 24.352 C 11.594 24.352 14.278 21.272 14.278 16.212 C 14.278 11.152 11.594 8.028 7.128 8.028 C 2.684 8.028 0 11.152 0 16.212 C 0 21.272 2.684 24.352 7.128 24.352 Z M 7.128 22.504 C 3.916 22.504 1.98 20.172 1.98 16.212 C 1.98 12.252 3.916 9.876 7.128 9.876 C 10.362 9.876 12.298 12.252 12.298 16.212 C 12.298 20.172 10.362 22.504 7.128 22.504 Z"
        fill="rgb(161 161 161)"
        stroke="none"
        strokeWidth="0"
      />
      <g fill="none" stroke="rgb(0 255 255)" strokeWidth="0.05">
        <g>
          <line x1="0" y1="24" x2="14.278" y2="24" />
          <line x1="0" y1="16" x2="14.278" y2="16" />
          <line x1="0" y1="8" x2="14.278" y2="8" />
        </g>
        <rect x="0" y="0" width="14.278" height="32" rx="0" ry="0" />
      </g>
    </svg>
  );
}

import type { SVGProps } from "react";

/**
 * `source/c/left-to-right/sans-serif/text/uppercase/black/middleground/add/template/index.svg` as inline SVG. Named `label` for assistive technology (hidden from it
 * without one); other properties go to the `<svg>` (a `className`, a size).
 *
 * @example
 * <CLeftToRightSansSerifTextUppercaseBlackMiddlegroundAddTemplate label="c" className={styles.image} />
 */
export function CLeftToRightSansSerifTextUppercaseBlackMiddlegroundAddTemplate({
  label,
  ...properties
}: SVGProps<SVGSVGElement> & { label?: string }) {
  const named = label ? { role: "img", "aria-label": label } : { "aria-hidden": true };
  return (
    <svg viewBox="0 0 13.596 32" {...named} {...properties}>
      <path
        d="M 7.018 24.352 C 10.758 24.352 13.024 22.064 13.596 18.676 L 11.594 18.544 C 11.198 20.986 9.746 22.504 7.018 22.504 C 4.026 22.504 1.98 20.172 1.98 16.212 C 1.98 12.252 4.026 9.876 7.018 9.876 C 9.614 9.876 11.022 11.262 11.462 13.484 L 13.464 13.352 C 12.804 10.074 10.802 8.028 7.018 8.028 C 2.838 8.028 0 11.152 0 16.212 C 0 21.272 2.838 24.352 7.018 24.352 Z"
        fill="rgb(161 161 161)"
        stroke="none"
        strokeWidth="0"
      />
      <g fill="none" stroke="rgb(0 255 255)" strokeWidth="0.05">
        <g>
          <line x1="0" y1="24" x2="13.596" y2="24" />
          <line x1="0" y1="16" x2="13.596" y2="16" />
          <line x1="0" y1="8" x2="13.596" y2="8" />
        </g>
        <rect x="0" y="0" width="13.596" height="32" rx="0" ry="0" />
      </g>
    </svg>
  );
}

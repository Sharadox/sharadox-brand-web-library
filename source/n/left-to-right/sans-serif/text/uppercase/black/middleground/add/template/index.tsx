import type { SVGProps } from "react";

/**
 * `source/n/left-to-right/sans-serif/text/uppercase/black/middleground/add/template/index.svg` as inline SVG. Named `label` for assistive technology (hidden from it
 * without one); other properties go to the `<svg>` (a `className`, a size).
 *
 * @example
 * <NLeftToRightSansSerifTextUppercaseBlackMiddlegroundAddTemplate label="n" className={styles.image} />
 */
export function NLeftToRightSansSerifTextUppercaseBlackMiddlegroundAddTemplate({
  label,
  ...properties
}: SVGProps<SVGSVGElement> & { label?: string }) {
  const named = label ? { role: "img", "aria-label": label } : { "aria-hidden": true };
  return (
    <svg viewBox="0 0 12.298 32" {...named} {...properties}>
      <path
        d="M 0 24 L 1.892 24 L 1.892 10.536 L 9.482 24 L 12.298 24 L 12.298 8.38 L 10.406 8.38 L 10.406 22.108 L 2.684 8.38 L 0 8.38 Z"
        fill="rgb(161 161 161)"
        stroke="none"
        strokeWidth="0"
      />
      <g fill="none" stroke="rgb(0 255 255)" strokeWidth="0.05">
        <g>
          <line x1="0" y1="24" x2="12.298" y2="24" />
          <line x1="0" y1="16" x2="12.298" y2="16" />
          <line x1="0" y1="8" x2="12.298" y2="8" />
        </g>
        <rect x="0" y="0" width="12.298" height="32" rx="0" ry="0" />
      </g>
    </svg>
  );
}

import type { SVGProps } from "react";

/**
 * `source/email/address/left-to-right/sans-serif/interactive/lowercase/white/foreground/add/background/16x9/square/white/background/template/index.svg` as inline SVG. Named `label` for assistive technology (hidden from it
 * without one); other properties go to the `<svg>` (a `className`, a size).
 *
 * @example
 * <EmailAddressLeftToRightSansSerifInteractiveLowercaseWhiteForegroundAddBackground16x9SquareWhiteBackgroundTemplate label="email" className={styles.image} />
 */
export function EmailAddressLeftToRightSansSerifInteractiveLowercaseWhiteForegroundAddBackground16x9SquareWhiteBackgroundTemplate({
  label,
  ...properties
}: SVGProps<SVGSVGElement> & { label?: string }) {
  const named = label ? { role: "img", "aria-label": label } : { "aria-hidden": true };
  return (
    <svg viewBox="0 0 1920 1080" fill="none" stroke="rgb(0 255 255)" strokeWidth="1.6875" {...named} {...properties}>
      <g transform="translate(480 476.093197420429) scale(3.994175161223)" strokeWidth="0.05">
        <g>
          <line x1="0" y1="24" x2="240.35" y2="24" />
          <line x1="0" y1="16" x2="240.35" y2="16" />
          <line x1="0" y1="8" x2="240.35" y2="8" />
        </g>
        <rect x="0" y="0" width="240.35" height="32" rx="0" ry="0" />
      </g>
      <rect x="0" y="0" width="1920" height="1080" rx="0" ry="0" />
    </svg>
  );
}

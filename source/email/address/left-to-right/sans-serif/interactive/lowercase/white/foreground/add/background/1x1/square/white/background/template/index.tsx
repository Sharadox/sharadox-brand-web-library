import type { SVGProps } from "react";

/**
 * `source/email/address/left-to-right/sans-serif/interactive/lowercase/white/foreground/add/background/1x1/square/white/background/template/index.svg` as inline SVG. Named `label` for assistive technology (hidden from it
 * without one); other properties go to the `<svg>` (a `className`, a size).
 *
 * @example
 * <EmailAddressLeftToRightSansSerifInteractiveLowercaseWhiteForegroundAddBackground1x1SquareWhiteBackgroundTemplate label="email" className={styles.image} />
 */
export function EmailAddressLeftToRightSansSerifInteractiveLowercaseWhiteForegroundAddBackground1x1SquareWhiteBackgroundTemplate({
  label,
  ...properties
}: SVGProps<SVGSVGElement> & { label?: string }) {
  const named = label ? { role: "img", "aria-label": label } : { "aria-hidden": true };
  return (
    <svg viewBox="0 0 1080 1080" fill="none" stroke="rgb(0 255 255)" strokeWidth="1.6875" {...named} {...properties}>
      <g transform="translate(270 504.052423548991) scale(2.246723528188)" strokeWidth="0.05">
        <g>
          <line x1="0" y1="24" x2="240.35" y2="24" />
          <line x1="0" y1="16" x2="240.35" y2="16" />
          <line x1="0" y1="8" x2="240.35" y2="8" />
        </g>
        <rect x="0" y="0" width="240.35" height="32" rx="0" ry="0" />
      </g>
      <circle cx="540" cy="540" r="405" />
      <rect x="0" y="0" width="1080" height="1080" rx="0" ry="0" />
    </svg>
  );
}

import type { SVGProps } from "react";

/**
 * `source/website/qr-code/box/rounded/white/foreground/add/background/1x1/square/white/background/template/index.svg` as inline SVG. Named `label` for assistive technology (hidden from it
 * without one); other properties go to the `<svg>` (a `className`, a size).
 *
 * @example
 * <WebsiteQrCodeBoxRoundedWhiteForegroundAddBackground1x1SquareWhiteBackgroundTemplate label="website" className={styles.image} />
 */
export function WebsiteQrCodeBoxRoundedWhiteForegroundAddBackground1x1SquareWhiteBackgroundTemplate({
  label,
  ...properties
}: SVGProps<SVGSVGElement> & { label?: string }) {
  const named = label ? { role: "img", "aria-label": label } : { "aria-hidden": true };
  return (
    <svg viewBox="0 0 1080 1080" fill="none" stroke="rgb(0 255 255)" strokeWidth="1.6875" {...named} {...properties}>
      <g transform="translate(270 270) scale(11.020408163265)" strokeWidth="0.05">
        <rect x="0.5" y="0.5" width="48" height="48" rx="1.5" ry="1.5" />
        <rect x="8.5" y="8.5" width="32" height="32" rx="0" ry="0" />
        <rect x="0" y="0" width="49" height="49" rx="0" ry="0" />
      </g>
      <circle cx="540" cy="540" r="405" />
      <rect x="0" y="0" width="1080" height="1080" rx="0" ry="0" />
    </svg>
  );
}

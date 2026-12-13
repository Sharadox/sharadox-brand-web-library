import type { SVGProps } from "react";

/**
 * `source/website/qr-code/box/square/black/foreground/add/background/9x16/square/black/background/template/index.svg` as inline SVG. Named `label` for assistive technology (hidden from it
 * without one); other properties go to the `<svg>` (a `className`, a size).
 *
 * @example
 * <WebsiteQrCodeBoxSquareBlackForegroundAddBackground9x16SquareBlackBackgroundTemplate label="website" className={styles.image} />
 */
export function WebsiteQrCodeBoxSquareBlackForegroundAddBackground9x16SquareBlackBackgroundTemplate({
  label,
  ...properties
}: SVGProps<SVGSVGElement> & { label?: string }) {
  const named = label ? { role: "img", "aria-label": label } : { "aria-hidden": true };
  return (
    <svg viewBox="0 0 1080 1920" fill="none" stroke="rgb(0 255 255)" strokeWidth="1.6875" {...named} {...properties}>
      <g transform="translate(270 690) scale(11.020408163265)" strokeWidth="0.05">
        <rect x="0.5" y="0.5" width="48" height="48" rx="0" ry="0" />
        <rect x="8.5" y="8.5" width="32" height="32" rx="0" ry="0" />
        <rect x="0" y="0" width="49" height="49" rx="0" ry="0" />
      </g>
      <rect x="0" y="0" width="1080" height="1920" rx="0" ry="0" />
    </svg>
  );
}

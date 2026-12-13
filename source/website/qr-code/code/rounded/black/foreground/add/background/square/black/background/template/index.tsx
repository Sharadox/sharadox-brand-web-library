import type { SVGProps } from "react";

/**
 * `source/website/qr-code/code/rounded/black/foreground/add/background/square/black/background/template/index.svg` as inline SVG. Named `label` for assistive technology (hidden from it
 * without one); other properties go to the `<svg>` (a `className`, a size).
 *
 * @example
 * <WebsiteQrCodeCodeRoundedBlackForegroundAddBackgroundSquareBlackBackgroundTemplate label="website" className={styles.image} />
 */
export function WebsiteQrCodeCodeRoundedBlackForegroundAddBackgroundSquareBlackBackgroundTemplate({
  label,
  ...properties
}: SVGProps<SVGSVGElement> & { label?: string }) {
  const named = label ? { role: "img", "aria-label": label } : { "aria-hidden": true };
  return (
    <svg viewBox="0 0 64 64" fill="none" stroke="rgb(0 255 255)" strokeWidth="0.05" {...named} {...properties}>
      <g transform="translate(16 16)">
        <rect x="0" y="0" width="32" height="32" rx="0" ry="0" />
        <rect x="0" y="0" width="32" height="32" rx="0" ry="0" />
      </g>
      <circle cx="32" cy="32" r="24" />
      <rect x="0" y="0" width="64" height="64" rx="0" ry="0" />
    </svg>
  );
}

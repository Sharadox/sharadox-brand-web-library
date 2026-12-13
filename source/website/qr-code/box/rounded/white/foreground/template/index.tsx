import type { SVGProps } from "react";

/**
 * `source/website/qr-code/box/rounded/white/foreground/template/index.svg` as inline SVG. Named `label` for assistive technology (hidden from it
 * without one); other properties go to the `<svg>` (a `className`, a size).
 *
 * @example
 * <WebsiteQrCodeBoxRoundedWhiteForegroundTemplate label="website" className={styles.image} />
 */
export function WebsiteQrCodeBoxRoundedWhiteForegroundTemplate({
  label,
  ...properties
}: SVGProps<SVGSVGElement> & { label?: string }) {
  const named = label ? { role: "img", "aria-label": label } : { "aria-hidden": true };
  return (
    <svg viewBox="0 0 49 49" fill="none" stroke="rgb(0 255 255)" strokeWidth="0.05" {...named} {...properties}>
      <rect x="0.5" y="0.5" width="48" height="48" rx="1.5" ry="1.5" />
      <rect x="8.5" y="8.5" width="32" height="32" rx="0" ry="0" />
      <rect x="0" y="0" width="49" height="49" rx="0" ry="0" />
    </svg>
  );
}

import type { SVGProps } from "react";

/**
 * `source/i/left-to-right/sans-serif/text/uppercase/black/foreground/index.svg` as inline SVG. Named `label` for assistive technology (hidden from it
 * without one); other properties go to the `<svg>` (a `className`, a size).
 *
 * @example
 * <ILeftToRightSansSerifTextUppercaseBlackForeground label="i" className={styles.image} />
 */
export function ILeftToRightSansSerifTextUppercaseBlackForeground({
  label,
  ...properties
}: SVGProps<SVGSVGElement> & { label?: string }) {
  const named = label ? { role: "img", "aria-label": label } : { "aria-hidden": true };
  return (
    <svg viewBox="0 0 1.892 32" fill="rgb(255 255 255)" stroke="none" strokeWidth="0" {...named} {...properties}>
      <path d="M 0 24 L 1.892 24 L 1.892 8.38 L 0 8.38 Z" />
    </svg>
  );
}

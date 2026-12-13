import type { SVGProps } from "react";

/**
 * `source/full-stop/left-to-right/sans-serif/interactive/black/foreground/index.svg` as inline SVG. Named `label` for assistive technology (hidden from it
 * without one); other properties go to the `<svg>` (a `className`, a size).
 *
 * @example
 * <FullStopLeftToRightSansSerifInteractiveBlackForeground label="full-stop" className={styles.image} />
 */
export function FullStopLeftToRightSansSerifInteractiveBlackForeground({
  label,
  ...properties
}: SVGProps<SVGSVGElement> & { label?: string }) {
  const named = label ? { role: "img", "aria-label": label } : { "aria-hidden": true };
  return (
    <svg viewBox="0 0 2.838 32" fill="rgb(255 255 255)" stroke="none" strokeWidth="0" {...named} {...properties}>
      <path d="M 0 24 L 2.838 24 L 2.838 21.228 L 0 21.228 Z" />
    </svg>
  );
}

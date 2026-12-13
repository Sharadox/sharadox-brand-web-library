import type { SVGProps } from "react";

/**
 * `source/t/left-to-right/sans-serif/interactive/lowercase/black/foreground/index.svg` as inline SVG. Named `label` for assistive technology (hidden from it
 * without one); other properties go to the `<svg>` (a `className`, a size).
 *
 * @example
 * <TLeftToRightSansSerifInteractiveLowercaseBlackForeground label="t" className={styles.image} />
 */
export function TLeftToRightSansSerifInteractiveLowercaseBlackForeground({
  label,
  ...properties
}: SVGProps<SVGSVGElement> & { label?: string }) {
  const named = label ? { role: "img", "aria-label": label } : { "aria-hidden": true };
  return (
    <svg viewBox="0 0 7.216 32" fill="rgb(255 255 255)" stroke="none" strokeWidth="0" {...named} {...properties}>
      <path d="M 5.038 24 L 7.216 24 L 7.216 22.086 L 5.544 22.086 C 4.576 22.086 4.114 21.756 4.114 20.656 L 4.114 14.21 L 7.216 14.21 L 7.216 12.296 L 4.114 12.296 L 4.114 9.546 L 1.782 9.546 L 1.782 12.296 L 0 12.296 L 0 14.21 L 1.782 14.21 L 1.782 20.832 C 1.782 23.032 2.816 24 5.038 24 Z" />
    </svg>
  );
}

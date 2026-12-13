import type { SVGProps } from "react";

/**
 * `source/h/left-to-right/sans-serif/interactive/lowercase/black/foreground/index.svg` as inline SVG. Named `label` for assistive technology (hidden from it
 * without one); other properties go to the `<svg>` (a `className`, a size).
 *
 * @example
 * <HLeftToRightSansSerifInteractiveLowercaseBlackForeground label="h" className={styles.image} />
 */
export function HLeftToRightSansSerifInteractiveLowercaseBlackForeground({
  label,
  ...properties
}: SVGProps<SVGSVGElement> & { label?: string }) {
  const named = label ? { role: "img", "aria-label": label } : { "aria-hidden": true };
  return (
    <svg viewBox="0 0 9.702 32" fill="rgb(255 255 255)" stroke="none" strokeWidth="0" {...named} {...properties}>
      <path d="M 0 24 L 2.332 24 L 2.332 17.136 C 2.332 15.09 3.432 13.99 5.148 13.99 C 6.644 13.99 7.37 15.002 7.37 17.092 L 7.37 24 L 9.702 24 L 9.702 16.476 C 9.702 13.858 8.316 12.032 5.764 12.032 C 4.224 12.032 2.948 12.648 2.332 13.99 L 2.332 8.38 L 0 8.38 Z" />
    </svg>
  );
}

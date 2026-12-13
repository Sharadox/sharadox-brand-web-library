import type { SVGProps } from "react";

/**
 * `source/m/left-to-right/sans-serif/interactive/lowercase/black/foreground/index.svg` as inline SVG. Named `label` for assistive technology (hidden from it
 * without one); other properties go to the `<svg>` (a `className`, a size).
 *
 * @example
 * <MLeftToRightSansSerifInteractiveLowercaseBlackForeground label="m" className={styles.image} />
 */
export function MLeftToRightSansSerifInteractiveLowercaseBlackForeground({
  label,
  ...properties
}: SVGProps<SVGSVGElement> & { label?: string }) {
  const named = label ? { role: "img", "aria-label": label } : { "aria-hidden": true };
  return (
    <svg viewBox="0 0 16.148 32" fill="rgb(255 255 255)" stroke="none" strokeWidth="0" {...named} {...properties}>
      <path d="M 0 24 L 2.332 24 L 2.332 17.136 C 2.332 15.178 3.278 13.99 4.774 13.99 C 6.336 13.99 6.952 15.156 6.952 17.136 L 6.952 24 L 9.174 24 L 9.174 17.136 C 9.174 15.156 10.12 13.99 11.594 13.99 C 13.09 13.99 13.816 15.024 13.816 17.048 L 13.816 24 L 16.148 24 L 16.148 16.476 C 16.148 13.616 14.74 12.032 12.276 12.032 C 10.604 12.032 9.416 12.89 8.888 14.452 C 8.382 12.934 7.172 12.032 5.434 12.032 C 3.96 12.032 2.75 12.868 2.178 14.298 L 2.134 12.296 L 0 12.296 Z" />
    </svg>
  );
}

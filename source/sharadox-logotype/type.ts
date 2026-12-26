import type { SharadoxColorStyle } from "@sharadox/sharadox-brand-web-library/brand-color/type";

/** How `SharadoxLogotype` is named and styled. */
export interface SharadoxLogotypeProperties {
  /** Its accessible name: "Sharadox" by default; empty when something around it already names it. */
  label?: string;
  /**
   * Its colors: `inherit` (the default) is the brand color of the CSS color scheme where it is drawn, black on light
   * and white on dark. `black`, `white` or `current` (the text's color) only where the owner approved it.
   */
  colorStyle?: SharadoxColorStyle;
  /** Classes for the svg element: its size (one em high by default). */
  className?: string;
}

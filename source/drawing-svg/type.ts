/** How `drawingSvg` draws. */
export interface DrawingSvgOptions {
  /** The fill, any CSS color (`currentColor` by default, so it takes the color of the text around it). */
  color?: string;
  /** The height in pixels (the drawing's own height by default); the width follows the drawing's proportions. */
  height?: number;
}

import type { Drawing } from "@sharadox/sharadox-brand-web-library/drawing-read/type";

/** What `DrawingGraphic` draws, and how it is named. */
export interface DrawingGraphicProperties {
  drawing: Drawing;
  /** Its accessible name; empty when it only decorates (it is then hidden from assistive technology). */
  label: string;
  className?: string;
}

import type { DrawingGraphicProperties } from "@sharadox/sharadox-brand-web-library/drawing-graphic/type";

/**
 * A drawing as inline SVG, one em high (its width in proportion) and filled in the current color, so it follows the
 * text's size and the page's color styles (light, dark or any other). Its size attributes give way to any CSS
 * (`className`). Named by `label`, or hidden from assistive technology when the label is empty.
 *
 * @example
 * <DrawingGraphic drawing={SHARADOX_ICON} label="Sharadox" />
 */
export function DrawingGraphic({ drawing: { width, height, paths }, label, className }: DrawingGraphicProperties) {
  const named = label ? { role: "img", "aria-label": label } : { "aria-hidden": true };
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={`0 0 ${width} ${height}`}
      width={`${width / height}em`}
      height="1em"
      fill="currentColor"
      focusable="false"
      className={className}
      {...named}
    >
      {paths.map(({ d, x, y, evenOdd }, index) => (
        <path
          key={index}
          d={d}
          transform={x || y ? `translate(${x} ${y})` : undefined}
          fillRule={evenOdd ? "evenodd" : undefined}
        />
      ))}
    </svg>
  );
}

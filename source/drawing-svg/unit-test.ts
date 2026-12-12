// @vitest-environment node
import { expect, test } from "vitest";
import { drawingSvg } from "@sharadox/sharadox-brand-web-library/drawing-svg";

const DRAWING = {
  width: 40,
  height: 32,
  paths: [
    { d: "M 0 0 Z", x: 0, y: 0, evenOdd: true },
    { d: "M 1 1 Z", x: 8.5, y: 0, evenOdd: false },
  ],
};

test("draws a drawing as a standalone SVG in the current color", () => {
  expect(drawingSvg(DRAWING)).toBe(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 32" width="40" height="32" fill="currentColor">' +
      '<path d="M 0 0 Z" fill-rule="evenodd"/><path d="M 1 1 Z" transform="translate(8.5 0)"/></svg>',
  );
});

test("takes a color and a height, the width following the drawing's proportions", () => {
  expect(drawingSvg(DRAWING, { color: "#fff", height: 64 })).toContain(
    'viewBox="0 0 40 32" width="80" height="64" fill="#fff"',
  );
});

test("refuses a color that would break out of its attribute", () => {
  expect(() => drawingSvg(DRAWING, { color: '"><script>' })).toThrow(/color/);
});

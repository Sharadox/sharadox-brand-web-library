// @vitest-environment node
import { expect, test } from "vitest";
import { readDrawing } from "@sharadox/sharadox-brand-web-library/drawing-read";

test("reads the view box and every path, with the translations of its groups added up", () => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 138.406 32" fill="rgb(255 255 255)" stroke="none">
  <g transform="translate(40 0)">
    <path
      d="M 0 24 L 3 24 Z"
      transform="translate(86.614 0)"
    />
    <path d="M 1 1 Z" />
  </g>
  <path d="M 2 2 Z" fill-rule="evenodd" />
</svg>`;
  expect(readDrawing(svg)).toEqual({
    width: 138.406,
    height: 32,
    paths: [
      { d: "M 0 24 L 3 24 Z", x: 126.614, y: 0, evenOdd: false },
      { d: "M 1 1 Z", x: 40, y: 0, evenOdd: false },
      { d: "M 2 2 Z", x: 0, y: 0, evenOdd: true },
    ],
  });
});

test("a fill rule on the root applies to every path, and a style element is skipped", () => {
  const svg = `<svg viewBox="0 0 32 32" fill-rule="evenodd"><style>:root { fill: rgb(0 0 0); }</style>
  <g transform="translate(1.5 -2)"><path d="M 1 0 Z"/></g></svg>`;
  expect(readDrawing(svg)).toEqual({
    width: 32,
    height: 32,
    paths: [{ d: "M 1 0 Z", x: 1.5, y: -2, evenOdd: true }],
  });
});

test("refuses a drawing it can't read exactly", () => {
  expect(() => readDrawing(`<svg viewBox="1 0 32 32"><path d="M 0 0 Z"/></svg>`)).toThrow(/view box/);
  expect(() => readDrawing(`<svg><path d="M 0 0 Z"/></svg>`)).toThrow(/view box/);
  expect(() => readDrawing(`<svg viewBox="0 0 32 32"></svg>`)).toThrow(/no path/);
  expect(() => readDrawing(`<svg viewBox="0 0 32 32"><path/></svg>`)).toThrow(/without d/);
  expect(() => readDrawing(`<svg viewBox="0 0 32 32"><g transform="scale(2)"><path d="M 0 0 Z"/></g></svg>`)).toThrow(
    /transform/,
  );
});

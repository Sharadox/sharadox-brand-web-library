// @vitest-environment node
import { expect, test } from "vitest";
import { readColor } from "@sharadox/sharadox-brand-web-library/color-read";

test("reads the drawing's one color from the root's fill, as six lowercase hex digits", () => {
  expect(readColor('<svg viewBox="0 0 32 32" fill="rgb(255 255 255)" stroke="none"><path d="M 0 0 Z"/></svg>')).toBe(
    "#ffffff",
  );
  expect(readColor('<svg fill="rgb(94 94 94)">')).toBe("#5e5e5e");
  expect(readColor('<svg fill="rgb(0 10 161)">')).toBe("#000aa1");
});

test("refuses a drawing whose color it can't read rather than guessing", () => {
  expect(() => readColor('<svg viewBox="0 0 32 32"><style>:root { fill: rgb(0 0 0); }</style></svg>')).toThrow(
    "the drawing's root has no rgb() fill",
  );
  expect(() => readColor('<svg fill="currentColor">')).toThrow("the drawing's root has no rgb() fill");
  expect(() => readColor("not a drawing")).toThrow("the drawing's root has no rgb() fill");
});

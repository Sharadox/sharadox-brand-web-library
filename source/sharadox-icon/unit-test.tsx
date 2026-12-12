import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import { SharadoxIcon } from "@sharadox/sharadox-brand-web-library/sharadox-icon";

afterEach(cleanup);

test("draws the rounded icon one em square in the current color, named Sharadox", () => {
  render(<SharadoxIcon className="custom" />);
  const icon = screen.getByRole("img", { name: "Sharadox" });
  expect(icon.getAttribute("viewBox")).toBe("0 0 32 32");
  expect(icon.getAttribute("fill")).toBe("currentColor");
  expect(icon.getAttribute("width")).toBe("1em");
  expect(icon.getAttribute("height")).toBe("1em");
  expect(icon.getAttribute("class")).toBe("custom");
  expect(icon.querySelector("path")!.getAttribute("fill-rule")).toBe("evenodd");
});

test("is only decoration with an empty label", () => {
  const { container } = render(<SharadoxIcon label="" />);
  expect(container.querySelector("svg")!.getAttribute("aria-hidden")).toBe("true");
});

import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import { SHARADOX_LOGOTYPE } from "@sharadox/sharadox-brand-web-library/brand-drawing";
import { SharadoxLogotype } from "@sharadox/sharadox-brand-web-library/sharadox-logotype";

afterEach(cleanup);

test("draws the logotype one em high in the brand color of the color scheme around it, named Sharadox", () => {
  render(<SharadoxLogotype className="custom" />);
  const logotype = screen.getByRole("img", { name: "Sharadox" });
  expect(logotype.tagName.toLowerCase()).toBe("svg");
  expect(logotype.getAttribute("viewBox")).toBe(`0 0 ${SHARADOX_LOGOTYPE.width} 32`);
  expect(logotype.getAttribute("fill")).toBe("currentColor");
  expect(logotype.getAttribute("height")).toBe("1em");
  expect(logotype.getAttribute("width")).toBe(`${SHARADOX_LOGOTYPE.width / 32}em`);
  expect(logotype.getAttribute("class")).toBe("drawing custom");
  expect(logotype.style.getPropertyValue("--sharadox-brand-color")).toBe("light-dark(#000000, #ffffff)");
  expect(logotype.querySelectorAll("path")).toHaveLength(SHARADOX_LOGOTYPE.paths.length);
});

test("takes another name, or none when it only decorates", () => {
  const { container, rerender } = render(<SharadoxLogotype label="Sharadox home" />);
  expect(screen.getByRole("img", { name: "Sharadox home" })).toBeTruthy();
  rerender(<SharadoxLogotype label="" />);
  const svg = container.querySelector("svg")!;
  expect(svg.getAttribute("aria-hidden")).toBe("true");
  expect(svg.getAttribute("role")).toBeNull();
  expect(svg.getAttribute("aria-label")).toBeNull();
});

test("a place the owner approved can fix the color style, or draw it in the text's color", () => {
  const { container, rerender } = render(<SharadoxLogotype colorStyle="black" />);
  const svg = () => container.querySelector("svg")!;
  expect(svg().style.getPropertyValue("--sharadox-brand-color")).toBe("#ffffff");
  rerender(<SharadoxLogotype colorStyle="white" />);
  expect(svg().style.getPropertyValue("--sharadox-brand-color")).toBe("#000000");
  rerender(<SharadoxLogotype colorStyle="current" />);
  expect(svg().style.getPropertyValue("--sharadox-brand-color")).toBe("currentColor");
});

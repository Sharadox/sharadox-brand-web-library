import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import { SHARADOX_PRODUCT_NAME } from "@sharadox/sharadox-brand-web-library/brand-drawing";
import { SharadoxProductName } from "@sharadox/sharadox-brand-web-library/sharadox-product-name";

afterEach(cleanup);

test("draws a product's name one em high in the brand color of its place, named after the product", () => {
  render(<SharadoxProductName product="design" className="custom" />);
  const name = screen.getByRole("img", { name: "Sharadox Design" });
  expect(name.getAttribute("viewBox")).toBe(`0 0 ${SHARADOX_PRODUCT_NAME.design.width} 32`);
  expect(name.getAttribute("height")).toBe("1em");
  expect(name.getAttribute("class")).toBe("drawing custom");
  expect(name.style.getPropertyValue("--sharadox-brand-color")).toBe("light-dark(#000000, #ffffff)");
});

test("takes another name or none, and a color style the owner approved", () => {
  const { container } = render(<SharadoxProductName product="design" label="" colorStyle="black" />);
  const svg = container.querySelector("svg")!;
  expect(svg.getAttribute("aria-hidden")).toBe("true");
  expect(svg.style.getPropertyValue("--sharadox-brand-color")).toBe("#ffffff");
});

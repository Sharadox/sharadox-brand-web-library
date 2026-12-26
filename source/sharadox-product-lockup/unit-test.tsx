import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import { ICON_PATHS } from "@sharadox/icon-web-library/icon-path";
import {
  SHARADOX_ICON,
  SHARADOX_NAME,
  SHARADOX_PRODUCT_ICON,
  SHARADOX_PRODUCT_NAME,
} from "@sharadox/sharadox-brand-web-library/brand-drawing";
import { SharadoxProductLockup } from "@sharadox/sharadox-brand-web-library/sharadox-product-lockup";

afterEach(cleanup);

test("the icon, the Sharadox name, a slash and the product's name, one image named after the product", () => {
  render(<SharadoxProductLockup product="design" className="custom" />);
  const lockup = screen.getByRole("img", { name: "Sharadox Design" });
  expect(lockup.tagName.toLowerCase()).toBe("span");
  expect(lockup.className).toBe("lockup custom");
  const parts = [...lockup.children];
  expect(parts.map((part) => part.getAttribute("class"))).toEqual([
    "drawing icon",
    "drawing name",
    "separator",
    "drawing product",
  ]);
  // Each part is hidden: the lockup names itself once.
  for (const part of parts) expect(part.getAttribute("aria-hidden")).toBe("true");
  const [icon, name, separator, product] = parts;
  expect(icon!.querySelector("path")!.getAttribute("d")).toBe(SHARADOX_ICON.paths[0]!.d);
  expect(name!.querySelectorAll("path")).toHaveLength(SHARADOX_NAME.paths.length);
  expect(separator!.querySelector("path")!.getAttribute("d")).toBe(ICON_PATHS.slash.square);
  expect(product!.querySelectorAll("path")).toHaveLength(SHARADOX_PRODUCT_NAME.design.paths.length);
});

test("the logo parts in the brand color of the place, the slash in its middleground", () => {
  const { container } = render(<SharadoxProductLockup product="design" />);
  const color = (selector: string) =>
    (container.querySelector(selector) as HTMLElement).style.getPropertyValue("--sharadox-brand-color");
  expect(color(".icon")).toBe("light-dark(#000000, #ffffff)");
  expect(color(".name")).toBe("light-dark(#000000, #ffffff)");
  expect(color(".product")).toBe("light-dark(#000000, #ffffff)");
  expect(color(".separator")).toBe("light-dark(#5e5e5e, #a1a1a1)");
});

test("a fixed color style where the owner approved one; an empty label when something around it names it", () => {
  const { container } = render(<SharadoxProductLockup product="design" label="" colorStyle="white" />);
  const lockup = container.firstElementChild as HTMLElement;
  expect(lockup.getAttribute("role")).toBeNull();
  expect(lockup.getAttribute("aria-hidden")).toBe("true");
  expect((lockup.querySelector(".name") as HTMLElement).style.getPropertyValue("--sharadox-brand-color")).toBe(
    "#000000",
  );
  expect((lockup.querySelector(".separator") as HTMLElement).style.getPropertyValue("--sharadox-brand-color")).toBe(
    "#5e5e5e",
  );
});

test("a product with a header icon: the owner icon, a slash, the product's icon and name, without the Sharadox name", () => {
  render(<SharadoxProductLockup product="calendar" />);
  const lockup = screen.getByRole("img", { name: "Sharadox Calendar" });
  const parts = [...lockup.children];
  expect(parts.map((part) => part.getAttribute("class"))).toEqual([
    "drawing icon",
    "separator",
    "drawing glyph",
    "drawing product",
  ]);
  const [icon, , glyph, product] = parts;
  expect(icon!.querySelector("path")!.getAttribute("d")).toBe(SHARADOX_ICON.paths[0]!.d);
  expect(glyph!.querySelector("path")!.getAttribute("d")).toBe(SHARADOX_PRODUCT_ICON.calendar.paths[0]!.d);
  expect(product!.querySelectorAll("path")).toHaveLength(SHARADOX_PRODUCT_NAME.calendar.paths.length);
  expect(lockup.querySelector(".name")).toBeNull();
});

test("its parts, side by side, are the whole lockup: the owner's icon, the slash, the product's icon and name", () => {
  const whole = render(<SharadoxProductLockup product="credentials" label="" />).container.firstElementChild!;
  cleanup();
  const markup = (["owner", "separator", "product"] as const).map((part) => {
    const { container } = render(<SharadoxProductLockup product="credentials" part={part} className="link" />);
    const element = container.firstElementChild!;
    expect(element.className).toBe("lockup link");
    expect(element.getAttribute("aria-hidden")).toBe("true");
    const inner = element.innerHTML;
    cleanup();
    return inner;
  });
  expect(markup.join("")).toBe(whole.innerHTML);
});

test("a named part, for a link with no other name", () => {
  render(<SharadoxProductLockup product="calendar" part="product" label="Sharadox Calendar Home" />);
  expect(screen.getByRole("img", { name: "Sharadox Calendar Home" }).children).toHaveLength(2);
});

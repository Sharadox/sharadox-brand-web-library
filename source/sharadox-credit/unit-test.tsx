import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import { SharadoxCredit } from "@sharadox/sharadox-brand-web-library/sharadox-credit";

afterEach(cleanup);

test("the site's own words, then the logotype linking to sharadox.com in a new tab", () => {
  const { container } = render(<SharadoxCredit className="custom">Site por</SharadoxCredit>);
  const credit = container.firstElementChild!;
  expect(credit.tagName.toLowerCase()).toBe("span");
  expect(credit.className).toBe("credit custom");
  expect(credit.textContent).toBe("Site por ");
  const link = screen.getByRole("link", { name: "Sharadox" });
  expect(link.getAttribute("href")).toBe("https://sharadox.com");
  expect(link.getAttribute("target")).toBe("_blank");
  expect(link.getAttribute("rel")).toBe("noopener noreferrer");
  expect(link.className).toBe("link");
  expect(link.querySelector("svg")!.getAttribute("class")).toBe("drawing logotype");
  // The logotype is in the brand color of the color scheme around it, never the link's color.
  expect(link.querySelector("svg")!.style.getPropertyValue("--sharadox-brand-color")).toBe(
    "light-dark(#000000, #ffffff)",
  );
  // The link names itself; the drawing inside it adds nothing for assistive technology.
  expect(link.querySelector("svg")!.getAttribute("aria-hidden")).toBe("true");
  expect(link.getAttribute("aria-label")).toBe("Sharadox");
});

test("links where it is told, still in a new tab when it leaves the site", () => {
  render(<SharadoxCredit href="https://sharadox.com/en">Website by</SharadoxCredit>);
  const link = screen.getByRole("link", { name: "Sharadox" });
  expect(link.getAttribute("href")).toBe("https://sharadox.com/en");
  expect(link.getAttribute("target")).toBe("_blank");
});

test("passes a color style the owner approved on to the logotype", () => {
  render(<SharadoxCredit colorStyle="black">Website by</SharadoxCredit>);
  const svg = screen.getByRole("link", { name: "Sharadox" }).querySelector("svg")!;
  expect(svg.style.getPropertyValue("--sharadox-brand-color")).toBe("#ffffff");
});

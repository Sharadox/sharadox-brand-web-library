import { expect, test } from "vitest";
import { findProducts } from "@sharadox/sharadox-brand-web-library/product-find";

test("a product or main section is a phrase named <key>/name in the configuration, in the order declared", () => {
  const configuration = {
    phrases: [
      { name: "name" },
      { name: "design/name" },
      { name: "description" },
      { name: "description" },
      { name: "portfolio/name" },
      { name: "email" },
      { name: "design/name" },
    ],
  };
  expect(findProducts(configuration)).toEqual(["design", "portfolio"]);
});

test("a configuration without phrases has no products", () => {
  expect(findProducts({})).toEqual([]);
});

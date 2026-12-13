# @sharadox/sharadox-brand-web-library

The Sharadox logotype, icon and website credit as React components, always in the Sharadox brand color of the page's
color style. The drawings
come from the brand's own files ([sharadox-brand](https://github.com/Sharadox/sharadox-brand)), copied in by a
generator and checked against them by a test, so they never drift from the brand.

## Install

```sh
pnpm add @sharadox/sharadox-brand-web-library
```

React 19 or later for the components (`sharadox-product-lockup` also draws `@sharadox/icon-web-library`'s slash) (`drawing-svg`, `brand-drawing` and `brand-color` need nothing). The components
are one em high, so they take the text's size.

## The brand color, in every color style

The Sharadox logo is always in the Sharadox brand color (owner's rule, 2026-12-13): the brand's color style matching
the place's. On a dark style it is the brand's `black` color style (the logo white, `#ffffff`); on a light style its
`white` color style (the logo black, `#000000`); never the site's own accent or link color. The colors come from the
brand's files (the generator's `colorStyles`), copied by `pnpm brand-drawings` like the drawings.

How a component knows the place's style, on every site whatever its style system: the CSS `color-scheme` and
`light-dark()`. The components fill their drawing with `light-dark(#000000, #ffffff)`, which the browser resolves from
the `color-scheme` of the element, inherited from its ancestors, at the first paint and with no script:

- style-web-library (sharadox.com, the design site) writes `color-scheme` on `<html>` for every color style with a
  `scheme`, so the logo changes with the visitor's choice and System;
- a site with one style declares it once: `:root { color-scheme: dark; }` (Luis Pires Decor), or nothing for a light
  one (the browser's default is light);
- a band whose background is the other way round (a dark footer on a light site, a dark notice) declares its own:
  `.footer { color-scheme: dark; }`. It is the right declaration anyway: the browser then draws the band's scrollbars,
  focus rings and form controls for a dark surface.

Where the owner approved a different color for one place, the components take `colorStyle`: `black` or `white` (one
fixed color style) or `current` (the text's color). A `className` that sets `color` wins too (the default is
zero-weight), so sites pass none.

## The credit line

Every site Sharadox makes credits it, usually in the footer. The site keeps its own words, in its own languages; the
logotype takes the place of the name and links to sharadox.com in a new tab.

```tsx
import { SharadoxCredit } from "@sharadox/sharadox-brand-web-library/sharadox-credit";

<p className={styles.credit}>
  <SharadoxCredit>{translate({ en: "Website by", pt: "Site por" }, locale)}</SharadoxCredit>
</p>;
```

The logotype is 1.5 em high, so its name is as tall as the capitals around it, and its name sits on the line's
baseline, the icon centered on the text. Its link's accessible name is "Sharadox". Restyle it with a `className` (the
defaults are zero-weight, `:where()`) or the custom property `--sharadox-credit-logotype-height`.

## API

- **`sharadox-logotype`:** `SharadoxLogotype({ label?, colorStyle?, className? })`: the logo, the rounded icon and the
  name left to right, as inline SVG one em high (the width in proportion, about 4.3 em), in the brand color of its
  place (`colorStyle`, `inherit` by default; see above). Named
  "Sharadox" (`role="img"`); an empty `label` hides it from assistive technology when something around it names it (a
  link with its own `aria-label`). Its size attributes give way to any CSS: `.logo { height: 24px; width: auto }`.
- **`sharadox-icon`:** `SharadoxIcon({ label?, colorStyle?, className? })`: the icon with rounded corners, one em
  square, in the brand color of its place; named like the logotype.
- **`sharadox-product-name`:** `SharadoxProductName({ product, label?, colorStyle?, className? })`: a Sharadox
  product's name (`design`: "Design", for Sharadox Design, a free product) drawn exactly like the Sharadox name in the
  logotype, one em high on the same grid, so it shares the logotype's baseline at the same height; named after the
  product ("Sharadox Design"). Type `SharadoxProduct` from `sharadox-product-name/type`; `SHARADOX_PRODUCT_LABEL` the
  full names.
- **`sharadox-product-lockup`:** `SharadoxProductLockup({ product, label?, colorStyle?, className? })`: a product's
  lockup, "[icon] Sharadox / Design": the icon and the Sharadox name as the logotype draws them (gap 8 of 32),
  icon-web-library's `slash` (with the weight of the type) in the brand's middleground (`#5e5e5e` on light, `#a1a1a1`
  on dark), then the product's name, 8 of 32 from the slash's ink on each side. Every part is one em high, so they sit on
  one baseline, centered with the icon; size it with `font-size`. Where the site has no room for the Sharadox name (its
  phone menu width), `--sharadox-product-lockup-name-display: none` leaves "[icon] / Design". One image named after the
  product (an empty `label` hides it when a link around it is named).
- **`sharadox-credit`:** `SharadoxCredit({ children, href?, colorStyle?, className? })`: the credit line above, its
  logotype in the brand color of its place whatever the color of the words and the site's links; `children` are the
  words before the logotype, `href` is https://sharadox.com by default (opened in a new tab through web-library's
  `newTab()` whenever it leaves the site).
- **`drawing-svg`:** `drawingSvg(drawing, { color?, height? })`: a drawing as a standalone SVG document, for places that
  take an image rather than a React element (a data address in a share image, a build script, an email logo rendered
  to PNG). `color` is any CSS color (`currentColor` by default); `height` in pixels (the drawing's own 32 by
  default), the width in proportion.
- **`brand-color`:** `brandColor(colorStyle = "inherit", palette = "brand")`: the CSS color of a brand palette
  (`brand`, the logo's; `middleground`, the quieter one beside it, `#5e5e5e` on light and `#a1a1a1` on dark) in a color
  style: `inherit` gives `light-dark(<white style>, <black style>)`, `black` and `white` their hex, `current`
  `currentColor`. Types `SharadoxColorStyle`, `SharadoxPalette` and `SharadoxColors` from `brand-color/type`.
- **`brand-drawing`:** `SHARADOX_LOGOTYPE` and `SHARADOX_ICON`, the drawings (`Drawing`: `width`, `height` and
  `paths`, each `{ d, x, y, evenOdd }`), `SHARADOX_NAME` (the name alone, as the logotype draws it 40 after its start), `SHARADOX_PRODUCT_NAME` (each product's
  name), `SHARADOX_COLOR` (each color style's `brand` and `middleground`), and
  `BRAND_DRAWING_SOURCE` and `BRAND_COLOR_SOURCE`, the brand files they come from. Generated; never edit it by hand.
- **`color-read`:** `readColor(svg)`: the one color of a brand `index.svg` (its root's `rgb()` fill) as hex.
- **`drawing-read`:** `readDrawing(svg)`: reads a brand `index.svg` (as sharadox-brand-generator writes it) into a
  `Drawing`: the view box and every path, with its groups' translations added up; colors and style elements are left
  out. Types `Drawing` and `DrawingPath` from `drawing-read/type`.
- **`drawing-graphic`:** `DrawingGraphic({ drawing, label, color, className? })`: any `Drawing` as inline SVG, filled
  in `color` (through `--sharadox-brand-color` and a zero-weight rule), as the components above draw theirs.
- **`brand-folder-find`:** `findBrandFolder(start)`: the `sharadox-brand` checkout beside `start` or beside a folder
  above it (Node only; used by the generator and the drift test).

## The drawings

| Export                         | Brand file (in sharadox-brand)                                                                           |
| ------------------------------ | -------------------------------------------------------------------------------------------------------- |
| `SHARADOX_LOGOTYPE`            | `source/logotype/left-to-right/left-to-right/sans-serif/emphasis/emphasis/rounded/black/brand/index.svg` |
| `SHARADOX_ICON`                | `source/icon/rounded/inherit/brand/index.svg`                                                            |
| `SHARADOX_NAME`                | `source/name/left-to-right/sans-serif/emphasis/emphasis/black/brand/index.svg`                           |
| `SHARADOX_PRODUCT_NAME.design` | `source/design/name/left-to-right/sans-serif/emphasis/emphasis/black/brand/index.svg`                    |

Each drawing is in one color, so only the shapes are copied, and the colors once from the logotype (`brand`) and the
description (`middleground`) in the `black` and `white` color styles. After the brand changes them, run `pnpm brand-drawings` in a workspace (it reads the `sharadox-brand` checkout beside this one)
and release a new version. The test `brand-drawing/unit-test.ts` fails while the committed drawings and the brand's
files disagree; continuous integration has no brand checkout, so it runs wherever the workspace has one.

## License

The Sharadox Verifiable Source License (Licença de Código Verificável Sharadox): see [LICENSE.md](LICENSE.md). The
code can be read and verified, not freely used; the Sharadox name, logo and visual identity grant no rights.

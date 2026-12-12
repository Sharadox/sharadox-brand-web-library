# @sharadox/sharadox-brand-web-library

The Sharadox logotype, icon and website credit as React components that follow the page's color style. The drawings
come from the brand's own files ([sharadox-brand](https://github.com/Sharadox/sharadox-brand)), copied in by a
generator and checked against them by a test, so they never drift from the brand.

## Install

```sh
pnpm add @sharadox/sharadox-brand-web-library
```

React 19 or later for the components (`drawing-svg` and `brand-drawing` need nothing). Nothing to configure: the
components are filled in `currentColor`, so they take the color of the text around them in every color style (light,
dark or any other), and are one em high, so they take its size.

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

- **`sharadox-logotype`:** `SharadoxLogotype({ label?, className? })`: the logo, the rounded icon and the name left to
  right, as inline SVG one em high (the width in proportion, about 4.3 em), filled in the current color. Named
  "Sharadox" (`role="img"`); an empty `label` hides it from assistive technology when something around it names it (a
  link with its own `aria-label`). Its size attributes give way to any CSS: `.logo { height: 24px; width: auto }`.
- **`sharadox-icon`:** `SharadoxIcon({ label?, className? })`: the icon with rounded corners, one em square, filled in
  the current color; named like the logotype.
- **`sharadox-credit`:** `SharadoxCredit({ children, href?, className? })`: the credit line above; `children` are the
  words before the logotype, `href` is https://sharadox.com by default (opened in a new tab through web-library's
  `newTab()` whenever it leaves the site).
- **`drawing-svg`:** `drawingSvg(drawing, { color?, height? })`: a drawing as a standalone SVG document, for places that
  take an image rather than a React element (a data address in a share image, a build script, an email logo rendered
  to PNG). `color` is any CSS color (`currentColor` by default); `height` in pixels (the drawing's own 32 by
  default), the width in proportion.
- **`brand-drawing`:** `SHARADOX_LOGOTYPE` and `SHARADOX_ICON`, the drawings (`Drawing`: `width`, `height` and
  `paths`, each `{ d, x, y, evenOdd }`), and `BRAND_DRAWING_SOURCE`, the brand files they come from. Generated; never
  edit it by hand.
- **`drawing-read`:** `readDrawing(svg)`: reads a brand `index.svg` (as sharadox-brand-generator writes it) into a
  `Drawing`: the view box and every path, with its groups' translations added up; colors and style elements are left
  out. Types `Drawing` and `DrawingPath` from `drawing-read/type`.
- **`drawing-graphic`:** `DrawingGraphic({ drawing, label, className? })`: any `Drawing` as inline SVG, as the two
  components above draw theirs.
- **`brand-folder-find`:** `findBrandFolder(start)`: the `sharadox-brand` checkout beside `start` or beside a folder
  above it (Node only; used by the generator and the drift test).

## The drawings

| Export              | Brand file (in sharadox-brand)                                                                           |
| ------------------- | -------------------------------------------------------------------------------------------------------- |
| `SHARADOX_LOGOTYPE` | `source/logotype/left-to-right/left-to-right/sans-serif/emphasis/emphasis/rounded/black/brand/index.svg` |
| `SHARADOX_ICON`     | `source/icon/rounded/inherit/brand/index.svg`                                                            |

The brand's palette is one color, so only the shapes are copied: each place draws them in its own color. After the
brand changes them, run `pnpm brand-drawings` in a workspace (it reads the `sharadox-brand` checkout beside this one)
and release a new version. The test `brand-drawing/unit-test.ts` fails while the committed drawings and the brand's
files disagree; continuous integration has no brand checkout, so it runs wherever the workspace has one.

## License

The Sharadox Verifiable Source License (Licença de Código Verificável Sharadox): see [LICENSE.md](LICENSE.md). The
code can be read and verified, not freely used; the Sharadox name, logo and visual identity grant no rights.

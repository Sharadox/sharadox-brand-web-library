# sharadox-brand-web-library: agent guide

Read the workspace guide first, [`../sharadox-tool/AGENTS.md`](https://github.com/Sharadox/sharadox-tool/blob/index/AGENTS.md): its rules are never broken, and its topic files in `../sharadox-tool/agent/topic/` (`brand.md`, `library.md` and `engineering-standard.md` here) hold the details. This file holds only what is particular to this repository.

## What it is for

The Sharadox brand, whole: its hand-drawn inputs and configuration (`source/generator/input/`), every asset generated
from them by brand-generator-web-library (`source/<item>/…`: SVG, PNG, favicon, PDF, text and a React component per
SVG), and the logotype, the icon and the credit line every site Sharadox makes carries ("Website by" + the logotype,
linking to sharadox.com), as React components always in the Sharadox brand color of the place's color style
(`light-dark()` from the CSS `color-scheme`; see the guide). It replaces the `sharadox-brand` repository (archived
by the owner): its generated files were proven byte-identical, and `source/generator/checksum.txt` started as their
exact SHA-256 list.

## Layout

The standard layout (see `engineering-standard.md`), and in `source/`:

- `sharadox-logotype/`, `sharadox-icon/`, `sharadox-credit/`: the components
- `generator/input/`: the hand-drawn inputs (never changed but by the owner's drawing) and `index.json`, the brand's
  whole configuration (brand-generator-web-library's AGENTS.md documents every key)
- **generated** (`pnpm brand-generate`): `icon/`, `logotype/`, `background/`, `name/`, `design/`, `portfolio/`,
  `account/`, `calendar/` and `credentials/` (names, and the product app icons `calendar/icon/`, `credentials/icon/`),
  `description/`, `email/`, `website/`, `text/separator/`, and the character folders (`a/`, `at-sign/`,
  `full-stop/`…), each folder with its files and `index.tsx`
- `brand-asset-check/`: the test that every generated file matches the checksum list and every component draws its SVG
- `product-find/`: the products and main sections the configuration declares (phrases `<key>/name`)
- `product-icon-find/`: the products with a header icon (icon folders `<key>/glyph`)
- `brand-drawing/`: the drawings, **generated** by `brand-drawing/entry` (`pnpm brand-drawings`) from the generated
  files; never edit it by hand
- `drawing-read/` (reads a brand SVG), `drawing-svg/` (writes one), `drawing-graphic/` (inline SVG),
  `brand-folder-find/` (finds the brand checkout)

## Commands

`pnpm install`, then `pnpm verify` runs every quick check. Also:

- **Generate:** `pnpm brand-generate` (Inkscape, ImageMagick and the Geist fonts in `/usr/share/fonts/OTF`) rewrites
  every generated folder, the components, the checksum list and the drawings; `pnpm brand-generate --no-image` skips
  the PNGs while iterating. Commit only after a full run. The skill `brand-library` is the step-by-step.
- **Drawings:** `pnpm brand-drawings` writes `source/brand-drawing/index.ts` again from the generated files (part of
  `brand-generate`); the test `brand-drawing/unit-test.ts` fails while they disagree.
- **Documentation:** `pnpm documentation:build`.

## Particular to it

- **The logo is always in the brand color** (owner's rule, 2026-12-13): `brandColor()` from the brand's own
  `black`/`white` color styles, chosen by the CSS `color-scheme` where it is drawn; never a site's accent.
  `colorStyle` (`black`, `white`, `current`) only where the owner approved it.
- **Products and main sections:** each Sharadox product and each main section of a Sharadox site (Portfolio, a Blog
  later) declares its name once, here: its text in `source/generator/input/<key>/name/index.txt` and a phrase
  `<key>/name` in `index.json` (the key is the section's first path segment), then `pnpm brand-generate`. What
  follows from it is in the guide ("A product's or main section's name").

## Specialist

An agent opened here is this repository's specialist (the workspace guide's "Agents and worktrees"): it changes only this repository, ships with `ship`, `check` and `merge`, and reports back to the orchestrator. Work another repository needs (the generator, the sites using the assets) goes back to the orchestrator.

## License

Sharadox Verifiable Source License (`LICENSE.md`; see `license.md`). The repository is public; the brand grants no
rights.

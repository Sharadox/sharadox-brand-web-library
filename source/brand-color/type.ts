/**
 * Which colors a Sharadox drawing is in. `inherit` (the default everywhere) follows the CSS color scheme where it is
 * drawn: the brand's `white` color style (black drawing) where the scheme is light, its `black` color style (white
 * drawing) where it is dark. `black` and `white` fix one color style; `current` draws it in the text's color. Fixed
 * styles and `current` are only for places the owner approved.
 */
export type SharadoxColorStyle = "inherit" | "black" | "white" | "current";

/** The brand's palettes a drawing on a web page uses: the logo's `brand`, and `middleground` for what sits beside it. */
export type SharadoxPalette = "brand" | "middleground";

/** One color style's colors, as six lowercase hex digits. */
export type SharadoxColors = Record<SharadoxPalette, string>;

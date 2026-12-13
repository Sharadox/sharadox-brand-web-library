import type { ReactNode } from "react";
import type { SharadoxColorStyle } from "@sharadox/sharadox-brand-web-library/brand-color/type";

/** What `SharadoxCredit` says and where it links. */
export interface SharadoxCreditProperties {
  /** The words before the logotype, in the page's language, from the site's own translations ("Website by", "Site por"). */
  children: ReactNode;
  /** Where the logotype links: https://sharadox.com by default. */
  href?: string;
  /** The logotype's colors: `inherit` by default (see `SharadoxLogotype`); another only where the owner approved it. */
  colorStyle?: SharadoxColorStyle;
  /** Classes for the credit's span (`gap`, `color`, and `--sharadox-credit-logotype-height` for the logotype's height). */
  className?: string;
}

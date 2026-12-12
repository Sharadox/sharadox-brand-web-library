import type { ReactNode } from "react";

/** What `SharadoxCredit` says and where it links. */
export interface SharadoxCreditProperties {
  /** The words before the logotype, in the page's language, from the site's own translations ("Website by", "Site por"). */
  children: ReactNode;
  /** Where the logotype links: https://sharadox.com by default. */
  href?: string;
  /** Classes for the credit's span (`gap`, `color`, and `--sharadox-credit-logotype-height` for the logotype's height). */
  className?: string;
}

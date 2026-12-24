import * as stylex from "@stylexjs/stylex";

import { colors } from "./tokens.stylex";

/** The site's one action button: a pill in the page's reversed colours. */
export const button = stylex.create({
  dark: {
    borderWidth: 0,
    borderRadius: "999px",
    paddingBlock: "6px",
    paddingInline: "14px",
    backgroundColor: { default: colors.invertBg, ":hover": colors.soft },
    color: colors.invertInk,
    fontSize: "14px",
    fontWeight: 600,
    lineHeight: "normal",
    cursor: "pointer",
  },
});

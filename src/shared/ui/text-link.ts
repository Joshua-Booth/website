import * as stylex from "@stylexjs/stylex";

import { colors } from "./tokens.stylex";

/** The underlined link, whose underline thickens on hover. */
export const textLink = stylex.create({
  link: {
    fontSize: "15px",
    fontWeight: 500,
    lineHeight: 1.5,
    color: colors.ink,
    textDecorationLine: "underline",
    textDecorationThickness: { default: "1px", ":hover": "2px" },
    textUnderlineOffset: "4px",
  },
});

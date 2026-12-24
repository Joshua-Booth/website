import * as stylex from "@stylexjs/stylex";

import { colors } from "./tokens.stylex";

export const button = stylex.create({
  pill: {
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

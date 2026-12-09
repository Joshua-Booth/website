import * as stylex from "@stylexjs/stylex";

import { breakpoints, colors } from "./tokens.stylex";

/**
 * The top of a page other than home: its title, the line under it, the
 * actions under that and a quieter note.
 */
export const pageHead = stylex.create({
  title: {
    marginTop: { default: "96px", [breakpoints.narrow]: "56px" },
    marginInline: 0,
    marginBottom: 0,
    fontSize: { default: "48px", [breakpoints.narrow]: "40px" },
    fontWeight: 500,
    lineHeight: 1.05,
    letterSpacing: "-0.02em",
    color: colors.ink,
  },
  lead: {
    maxWidth: "620px",
    marginTop: { default: "16px", [breakpoints.narrow]: "12px" },
    marginInline: 0,
    marginBottom: 0,
    fontSize: { default: "20px", [breakpoints.narrow]: "18px" },
    lineHeight: 1.45,
    color: colors.soft,
  },
  // The 404 page's home link, and the error page's button and link
  actions: {
    marginTop: { default: "28px", [breakpoints.narrow]: "20px" },
  },
  note: {
    maxWidth: "620px",
    marginTop: { default: "32px", [breakpoints.narrow]: "24px" },
    marginInline: 0,
    marginBottom: 0,
    fontSize: "16px",
    lineHeight: 1.45,
    color: colors.soft,
  },
});

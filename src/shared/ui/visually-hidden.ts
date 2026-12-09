import * as stylex from "@stylexjs/stylex";

export const visuallyHidden = stylex.create({
  text: {
    position: "absolute",
    // A heading's default margin would move where a link to it lands
    margin: 0,
    width: "1px",
    height: "1px",
    overflow: "hidden",
    clipPath: "inset(50%)",
    whiteSpace: "nowrap",
  },
});

import * as stylex from "@stylexjs/stylex";

const DARK = "@media (prefers-color-scheme: dark)";

// The site's one look, in light and dark: near-black ink on white, or the
// other way round, with grey for quieter text and rules
export const colors = stylex.defineVars({
  ground: { default: "#fff", [DARK]: "#0e0e10" },
  ink: { default: "#0e0e10", [DARK]: "#f4f4f5" },
  soft: { default: "#424448", [DARK]: "#b4b6bb" },
  faint: { default: "#74767b", [DARK]: "#85878d" },
  rule: { default: "#e4e4e7", [DARK]: "#29292d" },
  invertBg: { default: "#0e0e10", [DARK]: "#f4f4f5" },
  invertInk: { default: "#fff", [DARK]: "#0e0e10" },
  // The ground a project's picture sits on
  mat: { default: "#f3f3f1", [DARK]: "#1c1c1f" },
  // A filter chip's border at rest, a step stronger than rule
  chipBorder: { default: "#d4d4d8", [DARK]: "#3f3f45" },
});

export const fonts = stylex.defineVars({
  sans: "var(--font-archivo), ui-sans-serif, system-ui, sans-serif",
});

export const space = stylex.defineVars({
  gutter: "clamp(16px, 1.6vw, 20px)",
});

export const sizes = stylex.defineConsts({
  // The header, main and footer all stop here
  page: "1200px",
});

// Narrow is the site's width, not the window's, so a copy of any part lays out
// the same
export const breakpoints = stylex.defineConsts({
  narrow: "@container (max-width: 760px)",
  mid: "@container (min-width: 761px) and (max-width: 1040px)",
});

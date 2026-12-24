---
name: joshuabooth.nz
description: Near-black ink on white, or near-white on black in dark mode, Archivo at medium weights, and project pictures on quiet grey mats.
colors:
  ground: "#fff"
  ink: "#0e0e10"
  soft: "#424448"
  faint: "#74767b"
  rule: "#e4e4e7"
  invert-bg: "#0e0e10"
  invert-ink: "#fff"
  mat: "#f3f3f1"
  chip-border: "#d4d4d8"
  ground-dark: "#0e0e10"
  ink-dark: "#f4f4f5"
  soft-dark: "#b4b6bb"
  faint-dark: "#85878d"
  rule-dark: "#29292d"
  invert-bg-dark: "#f4f4f5"
  invert-ink-dark: "#0e0e10"
  mat-dark: "#1c1c1f"
  chip-border-dark: "#3f3f45"
typography:
  name:
    fontFamily: "var(--font-archivo), ui-sans-serif, system-ui, sans-serif"
    fontSize: "64px"
    fontWeight: 500
    lineHeight: 1.05
    letterSpacing: "-0.025em"
  page-title:
    fontFamily: "var(--font-archivo), ui-sans-serif, system-ui, sans-serif"
    fontSize: "48px"
    fontWeight: 500
    lineHeight: 1.05
    letterSpacing: "-0.02em"
  email:
    fontFamily: "var(--font-archivo), ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(28px, 7cqw, 56px)"
    fontWeight: 500
    lineHeight: 1.1
    letterSpacing: "-0.025em"
  tile-name:
    fontFamily: "var(--font-archivo), ui-sans-serif, system-ui, sans-serif"
    fontSize: "24px"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "-0.01em"
  intro:
    fontFamily: "var(--font-archivo), ui-sans-serif, system-ui, sans-serif"
    fontSize: "20px"
    fontWeight: 400
  body:
    fontFamily: "var(--font-archivo), ui-sans-serif, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.45
  label:
    fontFamily: "var(--font-archivo), ui-sans-serif, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 500
    lineHeight: 1.3
  meta:
    fontFamily: "var(--font-archivo), ui-sans-serif, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.1
rounded:
  pill: "999px"
  mat: "12px"
  small-mat: "8px"
spacing:
  gutter: "clamp(16px, 1.6vw, 20px)"
  page: "1200px"
components:
  pill:
    backgroundColor: "{colors.invert-bg}"
    textColor: "{colors.invert-ink}"
    rounded: "{rounded.pill}"
    padding: "6px 14px"
  filter-chip:
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "7px 14px 5px"
  filter-chip-on:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.ground}"
    rounded: "{rounded.pill}"
    padding: "7px 14px 5px"
  mat:
    backgroundColor: "{colors.mat}"
    rounded: "{rounded.mat}"
---

# Design System: joshuabooth.nz

Read this file before any UI, layout, styling or visible copy change on the site. Every value here is copied from the code, and each group names the file it comes from. If the code and this file disagree, the code wins, so fix this file in the same pull request.

The site's job is to show the work is well made, so the site has to be well made too. The look is quiet on purpose: near-black type on white, or the other way round in dark mode, and the work's own pictures carrying the colour.

The Figma file holds the source mocks: the home page, the Projects page, the 404 and error pages, and every tile's mat.

## Colours

The site has one look, in light and dark. It follows the visitor's system setting, with no switch on the page. Source: `src/shared/ui/tokens.stylex.ts` (`colors`), where every token has both values, so components never ask which mode they're in.

Three files hold copies of tokens, so change a copy whenever its token changes: `src/app/styles/global.css` has `invertBg` and `invertInk` for selection and `ink` for the focus ring, which StyleX can't target, `app/layout.tsx` has `ground` for the theme colour, and `app/global-error.tsx` has `ground`, `ink` and `soft`, as it can't load the site's styles.

| Role         | Token                   | Light             | Dark                 | Where                                                       |
| ------------ | ----------------------- | ----------------- | -------------------- | ----------------------------------------------------------- |
| Canvas       | `ground`                | `#fff`            | `#0e0e10`            | The page, the html element and the theme colour             |
| Text         | `ink`                   | `#0e0e10`         | `#f4f4f5`            | Headings, names, the intro, links and focus rings           |
| Muted text   | `soft`                  | `#424448`         | `#b4b6bb`            | Descriptions, nav links, roles, and the pill button's hover |
| Quieter text | `faint`                 | `#74767b`         | `#85878d`            | Tags, years, small tile lines, earlier roles and the footer |
| Rule         | `rule`                  | `#e4e4e7`         | `#29292d`            | Hairlines under labels, the hero, each job and the footer   |
| Action       | `invertBg`, `invertInk` | `#0e0e10`, `#fff` | `#f4f4f5`, `#0e0e10` | The pill button and text selection                          |
| Mat          | `mat`                   | `#f3f3f1`         | `#1c1c1f`            | The ground a project's picture sits on                      |
| Chip border  | `chipBorder`            | `#d4d4d8`         | `#3f3f45`            | A filter chip's border at rest, a step stronger than `rule` |

`faint` is the lightest grey of its hue that passes WCAG AA for body text on white: 4.55:1 against the 4.5:1 it needs. `soft` is dark enough, at 9.76:1, to stay a clear step above it, so an earlier role reads as quieter than the current one. Don't lighten either of them, and don't set `faint` on `mat`, where it drops to 4.09:1.

In dark mode `faint` is 5.37:1 on the page and `soft` is 9.50:1, so the same step holds.

**No accent.** The only colour on the site comes from the projects' own pictures. Don't add a colour that doesn't mean something.

## Typography

Archivo is for everything, at weights 400 to 600. Source: `src/shared/ui/tokens.stylex.ts` (`fonts`) and `src/app/styles/fonts.ts`, which loads Archivo with its `wdth` axis. The body is 18px at line height 1.5, from `app/layout.tsx`, and components set their own sizes.

| Use                                | Size                      | Weight   | Line height | Letter spacing | Source                                          |
| ---------------------------------- | ------------------------- | -------- | ----------- | -------------- | ----------------------------------------------- |
| The name on the home page          | 64px, 44px narrow         | 500      | 1.05        | -0.025em       | `src/pages/home/ui/home-page.tsx`               |
| Page titles (Projects, 404, error) | 48px, 40px narrow         | 500      | 1.05        | -0.02em        | `src/shared/ui/page-head.ts`                    |
| 404 and error lead                 | 20px, 18px narrow         | 400      | 1.45        |                | `page-head.ts`                                  |
| The email address                  | `clamp(28px, 7cqw, 56px)` | 500      | 1.1         | -0.025em       | `home-page.tsx`                                 |
| Big tile name                      | 24px                      | 600      | 1.1         | -0.01em        | `src/entities/project/ui/tiles.tsx`             |
| Role and intro                     | 20px, 18px narrow         | 400      |             |                | `home-page.tsx`                                 |
| Employer                           | 18px                      | 600      | 1.3         |                | `home-page.tsx`                                 |
| Section label                      | 16px                      | 500      | 1.3         |                | `src/shared/ui/section-label.tsx`               |
| Tile description, role line        | 16px                      | 400      | 1.45, 1.4   |                | `tiles.tsx`, `home-page.tsx`                    |
| Small tile name                    | 16px                      | 600      | 1.1         |                | `tiles.tsx`                                     |
| Site name                          | 15px                      | 600      |             |                | `src/widgets/site-header/ui/site-header.tsx`    |
| Nav, text links                    | 15px                      | 400, 500 | 1.5         |                | `site-header.tsx`, `src/shared/ui/text-link.ts` |
| Years in the work list             | 15px                      | 400      | 1.4         |                | `home-page.tsx`                                 |
| Pill button                        | 14px                      | 600      | normal      |                | `src/shared/ui/button.ts`                       |
| Filter chips                       | 14px                      | 500      | 1.2         |                | `project-list.tsx`                              |
| Tags, small tile years and line    | 13px                      | 400      | 1.1         |                | `tiles.tsx`                                     |
| Footer                             | 13px                      | 400      |             |                | `app/layout.tsx`                                |

**The Tabular Rule.** Numbers that line up use tabular numerals: tile tags and the years in the work list.

Keep Inter and JetBrains Mono out, along with all-mono labels and `//` separators. The case study pages still use the old wide uppercase display type from `src/shared/ui/display.ts` until they're redesigned.

## Spacing and layout

Source: `src/shared/ui/tokens.stylex.ts` (`space`, `sizes`, `breakpoints`) and each page's styles.

- **Page width** (1200px, `sizes.page`): the header, main and footer all stop here. Every page's main is `Main` from `src/shared/ui/page-frame.tsx`, apart from the global error page (`app/global-error.tsx`), which replaces the root layout and so can't rely on the site's styles. It has a plain `main` and its own inline styles.
- **Gutter** (`clamp(16px, 1.6vw, 20px)`, `space.gutter`): the page's side padding.
- **Narrow** (`@container (max-width: 760px)`) and **mid** (`@container (min-width: 761px) and (max-width: 1040px)`): container queries on the site, not media queries, so a copy of any part lays out the same.

There's no spacing scale token. The recurring steps:

- Page titles and the home hero start 96px below the header, 56px narrow.
- On the 404 and error pages, the links or buttons under the lead sit 28px below it, 20px narrow, from `pageHead` in `src/shared/ui/page-head.ts`.
- Sections are 120px apart, 80px narrow. The first is 64px below the hero.
- A section label has 12px under its text, a hairline, then 32px to its content, from `SectionLabel` in `src/shared/ui/section-label.tsx`. Its `tight` prop drops the 32px for content that sets its own space, like the work list.
- Big tiles: three columns, two at mid, one narrow, with 33px between columns and 56px between rows (48px narrow). A wide tile spans two.
- Small tiles: four columns, three at mid, two narrow, with 20px (16px narrow) between columns and 40px (32px narrow) between rows.
- The footer sits 120px below the page, under a 1px hairline with 16px above its text, from `app/layout.tsx`.
- Anchored sections stop 24px from the top when scrolled to, from `global.css`.

Check every page at 390 and 360 wide, with no sideways scroll.

## Surfaces and borders

The site is flat. Depth comes from the mats, not from shadows.

- **Rules** are 1px solid `rule`: under the hero, under each section label, under each job and above the footer.
- **Mats** are `mat` with 12px corners, 8px on small tiles, and clip the picture inside.
- **Focus** is a 3px solid `ink` outline, offset 4px, from `global.css`. A section focused by an in-page link shows no outline.

Keep glassmorphism, rounded cards with a coloured stripe down one side, and copycat brutalism off the site.

## Components

### Header

From `src/widgets/site-header/ui/site-header.tsx`. Away from home, the name sits on the left in 15px weight 600 and links home. The nav is Projects, Work and Contact on the right, in `soft`, turning `ink` on hover. The current page's link is `ink`. On the home page, Work and Contact jump to their sections.

### Project tiles

From `src/entities/project/ui/tiles.tsx`, with the projects in `src/entities/project/model/showcase.ts`.

- **Big tile**: the picture on a mat, then the name with a quiet tag beside it (like "Open source"), a 16px line about it in `soft`, and underlined text links. A link that only works on a computer, like a Unity game's, becomes "Plays on a computer" in `faint` at narrow widths.
- **Small tile**: the picture on a small mat, the name with its year, one 13px line in `faint`, and an optional "View the code" link.

On the Projects page, the big tiles sit under a "Main projects" heading that only screen readers hear, from `src/pages/projects/ui/project-list.tsx`, using `visuallyHidden` from `src/shared/ui/visually-hidden.ts`. The page's outline then goes Projects, Main projects, Designs and tools, with no visible label over the big tiles. On the home and 404 pages, they sit under the visible Projects label.

Tile pictures are exported from the Figma mats at 2x (big tiles 756px wide, small ones 570px) into `public/projects/` as WebP, one on each mat: `recipes.webp` and `recipes-dark.webp`. The dark one shows the project's own dark theme where it has one. A design that was never made for dark mode keeps its original screens, so don't repaint one. If its light picture has a panel behind the screens, like Chat's, the dark one leaves the panel out. A picture that fills its tile, like Just Drive's, has square corners and no dark version, as the tile rounds it. A wide big tile keeps its height when it drops to one column and loses its sides.

### Text links

Links keep `ink` with a 1px underline 4px below the text, which thickens to 2px on hover, from `textLink` in `src/shared/ui/text-link.ts`. Every link that opens a new tab says so to screen readers, from `src/shared/ui/new-tab-note.tsx`.

### Buttons

- **Pill**: the site's one action button, from `src/shared/ui/button.ts`: `invertBg` with `invertInk` text, so dark on a light page and light on a dark one, 14px weight 600, 6px by 14px padding, softening to `soft` on hover. Copy email on the home page and Try again on the error page both use it, so a new action button should too. Filter chips, below, are toggles and have their own look.
- **Copy email**: from `src/pages/home/ui/copy-email.tsx`. Every label sits in one grid cell with the inactive ones hidden, so the button stays as wide as its longest label. After a copy, "Copied" or "Selected" shows for 1600ms, from `src/pages/home/model/copy-labels.ts`, and is read out by a polite live region.
- **Filter chips**: on the Projects page. 14px weight 500, 1px `chipBorder` border that turns `ink` on hover. A pressed chip is `ink` with `ground` text. The padding is 7px on top and 5px below, because Archivo's caps sit a pixel above the middle of the line box.

### Work list

A role ledger, from `home-page.tsx`: the employer on the left, then one line per role with its years on the right, latest first. Earlier roles are `faint`. Every role has an end year, as none is current, so nothing says "now" or "present".

### Prose

Case study pages use `Para`, `Label`, `Big`, `Facts` and `CutList` from `src/shared/ui/prose.tsx`. They're switched off and get redesigned before they come back.

### Icons

Icons are Lucide at 1em, stroke 2.25, from `src/shared/ui/icon.ts`. No emoji in the UI.

## Motion

There's almost none. Links thicken their underline on hover, buttons change colour, and smooth scrolling is on within a page unless reduced motion is set, from `global.css`.

## Never

Keep these off the site:

1. Decorative gradients.
2. Colours that mean nothing.
3. Pulsing or redundant badges and dots.
4. Rounded cards with a coloured stripe down one side.
5. Emoji in the UI.
6. Elements out of line. Measure baselines and optical centres instead of eyeballing them.
7. Inter or JetBrains Mono by default, all-mono labels, or `//` separators.
8. Text that only makes sense inside the project. Internal names never show up in visible text, though they're fine in code comments.
9. Glassmorphism, or copycat brutalism.
10. Hype words, landing-page subtitles, and intro lines Josh didn't write.
11. Repeats on a page, and item counts on section labels.
12. Timelines, gaps or contribution graphs, or anything else that makes quiet periods look like inactivity.

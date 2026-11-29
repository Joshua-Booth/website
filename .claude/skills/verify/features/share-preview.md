# Share preview

When someone shares a page, the link preview uses the page's title, meta description, canonical URL and the share
image at `/og.png`.

## Sub-features

- `meta-title`: `Joshua Booth` on the home page, and `<Page> · Joshua Booth` elsewhere, in `<title>`, `og:title`
  and `twitter:title`.
- `meta-description`: the page's description in the meta description, `og:description` and `twitter:description`.
  The home page's comes from `DESCRIPTION` in `src/shared/config/site.ts`, and the others' from `PAGES` in
  `src/shared/config/pages.ts`.
- `og-image`: `og:image` and `twitter:image` point at `/og.png`, 1200 × 630, with alt text that describes it.

## How to get to it (user POV)

- Paste a page URL into Slack, LinkedIn or iMessage. Locally, read the tags a crawler would read.

## Driving it with curl

Preconditions: a build served, with the flags you want to check.

- **Tags.** For each page in the sitemap, run
  `curl -s localhost:4321/projects | grep -oE '<title>[^<]*</title>|<meta (property|name)="(og|twitter):[^>]*>|<meta name="description"[^>]*>|<link rel="canonical"[^>]*>'`.
  It lists the title, description, canonical, `og:title`, `og:description`, `og:url`, `og:image` with its width,
  height and alt, and the matching `twitter:` tags with `twitter:card` set to `summary_large_image`.
- **Image.** `curl -s --create-dirs -o "${TMPDIR:-/tmp}/website-verify/og.png" localhost:4321/og.png`, then run
  `file` on it and look at it. `file` prints `PNG image data, 1200 x 630`, and what's on the image matches the alt
  text.

## Gotchas

- `public/og.png` is rendered from `scripts/og/og.html` by `mise run og`, which loads the fonts from Google Fonts.
  Change the template and render again rather than editing the PNG. The alt text in
  `src/shared/lib/page-metadata.ts` is written by hand, so update it to match.
- The canonical URL, `og:url` and `og:image` are resolved against `SITE_URL`, so locally they still point at
  `https://joshuabooth.nz`. That's expected.
- Social platforms cache previews. Only the local tags prove a change before it deploys.

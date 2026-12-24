---
name: verify
description: Drive a production build of joshuabooth.nz in a real browser and prove a change works, and check what visitors see. Use after any change to a page, the header, links, focus, hover or what a shared link shows, before saying a site change is done.
---

# Verify joshuabooth.nz

The site is a static Next.js export. Verification builds it with a set of flags, serves `out/`, and drives it with
Playwright through `mise run audit`. Read `features/README.md` for what to check and how.

## Launch

1. Pick the flags. `SITE_FLAGS=none` is what's live. `SITE_FLAGS=all` adds the two case studies, which are
   switched off until they're redesigned. Never use `all` to judge whether something is ready to ship.
2. Build: `SITE_FLAGS=none mise run build`. Ready when it prints the route table and exits 0.
3. Serve on a port of your own, in the background, and keep its PID:
   `npx serve out -l 4321 & echo $! > /tmp/verify.pid`. Ready when `curl -s localhost:4321/sitemap.xml`
   answers.

Rebuild after every source change. The server serves files, so a stale `out/` shows stale work.

## Doctor

Run this before driving, and again when a result looks wrong:

```sh
curl -s localhost:4321/sitemap.xml | grep -o '<loc>[^<]*'
```

The sitemap lists the pages this build has on. If it isn't what you built, the port belongs to another server or `out/` is stale.

## Drive

`AUDIT_URL=http://localhost:4321 mise run audit` runs `scripts/audit/checks.ts` on every page in the sitemap: text that overlaps or clips, broken images and sideways scroll at 1440, 1280,
1024, 768, 390 and 360; every link on this site answers 200 and every hash has its id; Tab reaches every control
with a ring, on screen and uncovered; every link and button changes on hover (the current page and a chosen
filter are exempt); the header's Projects, Work and Contact links land, and after Work or Contact the next Tab
starts in that section. It runs in light mode only. `mise run lint:ui` checks contrast in light and dark.

If Playwright's own browser isn't installed (a cloud container with a different Playwright), point the audit at one
with `AUDIT_CHROME=/opt/pw-browsers/chromium`.

For a specific behaviour, drive it with a short Playwright script against the same server, using the handles in
the feature files: roles, `aria-label`, `aria-current`, `aria-pressed` and ids, not coordinates.

## Evidence

- The audit's stdout, with its exit code. Exit 0 and no `FAIL` lines is a pass.
- Full-page screenshots at 1440, 390 and 360 of every page you touched, in light and in dark (Playwright's
  `colorScheme`), taken with reduced motion after scrolling the page once so lazy images load. Look at them; a pass
  from the audit doesn't prove the page looks right.
- Keep both outside the repo or in `audit-output/`, which git ignores. Name each file with its page, width and mode.

## Cleanup

`kill $(cat /tmp/verify.pid)`. Kill only the server you started, never by process name. Leave
`audit-output/` and your screenshots.

## Gotchas

- `SITE_FLAGS` empty asks PostHog. Set it explicitly for verification.
- Never change a flag in PostHog to test something. The live site builds from PostHog's flags, so use `SITE_FLAGS`.
- If the port is taken, `serve` moves to another one without failing, and the Doctor's `curl` then reaches
  whatever else is listening there. `--no-port-switching` doesn't stop it. Check the port first with
  `lsof -nP -iTCP:4321 -sTCP:LISTEN`, pick another if it's in use, and use that port everywhere.
- `html` has smooth scrolling. Emulate reduced motion before measuring anything after a scroll.

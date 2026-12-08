<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Working on this site

- Read `DESIGN.md` before any UI, layout, styling or visible copy change, so new work matches the site.
- Read `PRODUCT.md` before adding a page or changing what the site says, so new work stays true to who it's for.
- No barrel files. Import from the file that defines the thing.
- The empty root `pages/` folder stops Next.js reading `src/pages` as the Pages Router. Keep it.
- Commits use gitmoji. See `.claude/CLAUDE.md` and `commitlint.config.ts`.

## Feature flags

Parts of the site are behind PostHog feature flags, listed in `src/shared/config/flags.ts`. Locally they're all
off. Set `SITE_FLAGS` to `all`, or a comma list of flag keys, to turn parts on, or leave it empty to ask PostHog.
Flags are read when the site is built, so set it for the build. The live site asks PostHog when Netlify builds it,
so a flag flipped in PostHog shows up after the next deploy. Deploy previews ask PostHog too.

## Audit

`mise run audit` checks a production build: `mise run build && mise run preview`, then
`AUDIT_URL=<the address it prints> mise run audit`. It checks layout at six widths, links, keyboard focus, hover and
the header's links on every page in the sitemap. Build with `SITE_FLAGS=none` for what's live.

The `verify` skill in `.claude/skills/` has the full loop and what to check on each page. Keep that name, as
agent playbooks look for a project skill called `verify`.

## Analytics

PostHog starts only on `joshuabooth.nz`, so local builds, audits and deploy previews send no events.

<!-- git-workflow:start -->

## Commits

- Commits use gitmoji with a lowercase imperative subject, checked by commitlint. Don't skip the hooks.
- Before the first commit in a fresh clone, install the hooks with `pnpm install`.
- Commits on a branch get a short body with context. PRs are squash-merged, so the default branch gets one subject-only commit.
- A PR's title is the subject its squash commit lands with, in the same style, even where another tool suggests a different format.

## Merging

- Merge with a lone `gh pr merge <n> --squash --match-head-commit <sha>`, never chained with other commands. Never use `--admin` or `--auto`. In a cloud session, use the GitHub MCP merge tool with `merge_method` set to `squash` and `expectedHeadSha` set to the head commit.
- The git-workflow skill's merge check prints each PR's outcome and the steps it needs.
- `merge`, for a PR of only docs and notes, merges once CI is green.
- `verify`, for code, tests, config, agent instructions and everything else, merges once CI is green and an independent verifier that didn't write the code passes it.
- `ask`, for security, data, deploys, CI workflows, agent permissions and PRs from a fork or an unknown author, merges once CI is green, a verifier passes it and Joshua approves the guard hook's prompt.
- If you can't run the merge check, treat the PR as `ask`.
- Land a PR as soon as its steps are met, without waiting to be asked. Anything Joshua said in the session, like "don't merge yet", still wins.

<!-- git-workflow:end -->

<!-- renderlint:start -->

## UI checks

renderlint renders pages in Chromium at 375, 768 and 1280 and reports low contrast, overflow, overlap, clipped
text, small tap targets and missing focus styles, each with the component that renders it. `renderlint.config.json`
points it at the dev server on port 3000, and it starts `next dev` with every flag on when nothing is running there.
If your own dev server is already up, it checks that one instead, so start it with `SITE_FLAGS=all` to have the case
studies checked. Nothing links to the PCOS case study, so the config lists it, and a 404 there is ignored for when its
flag is off.

- After a UI change, run `mise run lint:ui` and fix every error before saying the work is done. The Stop hook in
  `.claude/settings.json` runs it for you when UI files have changed, and keeps the turn going while errors remain,
  up to four times.
- Fix the cause. Don't hide overflow, shrink text or lighten colours to get past a rule.
- If a finding is on purpose, mark the element with `data-renderlint-ignore="<rule>"` and
  `data-renderlint-reason="…"`. Use it rarely.
- Warnings don't fail the run. The work list's long-word `fragile-layout` warning is expected, as company names are
  fixed.
- Annotated screenshots go to `.renderlint/screens/`, and `npx renderlint explain <rule>` describes a rule. The
  `renderlint-fix` skill in `.claude/skills/` covers fixes rule by rule.
- It doesn't replace `mise run audit`, which checks hover, focus and navigation on a production build.

<!-- renderlint:end -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

import Link from "next/link";

import * as stylex from "@stylexjs/stylex";

import { SiteHeader } from "@/widgets/site-header/ui/site-header";

import { BIG_PROJECTS } from "@/entities/project/model/showcase";
import { BigTile, BigTiles } from "@/entities/project/ui/tiles";

import { EMAIL } from "@/shared/config/site";
import { Main } from "@/shared/ui/page-frame";
import { pageHead } from "@/shared/ui/page-head";
import { SectionLabel } from "@/shared/ui/section-label";
import { textLink } from "@/shared/ui/text-link";
import { breakpoints } from "@/shared/ui/tokens.stylex";

// Three tiles from the middle row, as in the Figma 404 mock
const SHOWN = new Set(["creact", "Recipes", "Tax Calculator"]);

const styles = stylex.create({
  home: {
    display: "inline-block",
    marginTop: { default: "28px", [breakpoints.narrow]: "20px" },
  },
  section: {
    marginTop: { default: "72px", [breakpoints.narrow]: "48px" },
  },
});

/** The 404 page, from the Figma 404 mock (option B). */
export function NotFoundPage() {
  return (
    <>
      <SiteHeader />
      <Main>
        <h1 {...stylex.props(pageHead.title)}>Page not found</h1>
        <p {...stylex.props(pageHead.lead)}>
          There&apos;s no page at this address. The link may be old, or the
          address has a typo.
        </p>
        <Link href="/" {...stylex.props(textLink.link, styles.home)}>
          Go to the home page
        </Link>
        <p {...stylex.props(pageHead.note)}>
          If a link on this site sent you here, email me at{" "}
          <a href={`mailto:${EMAIL}`} {...stylex.props(textLink.link)}>
            {EMAIL}
          </a>{" "}
          and I&apos;ll fix it.
        </p>

        <section
          aria-labelledby="not-found-projects"
          {...stylex.props(styles.section)}
        >
          <SectionLabel
            id="not-found-projects"
            link={{ href: "/projects", text: "All projects" }}
          >
            Projects
          </SectionLabel>
          <BigTiles>
            {BIG_PROJECTS.filter((project) => SHOWN.has(project.name)).map(
              (project) => (
                <BigTile key={project.name} project={project} />
              )
            )}
          </BigTiles>
        </section>
      </Main>
    </>
  );
}

"use client";

import Link from "next/link";

import * as stylex from "@stylexjs/stylex";

import { SiteHeader } from "@/widgets/site-header/ui/site-header";

import { EMAIL } from "@/shared/config/site";
import { button } from "@/shared/ui/button";
import { Main } from "@/shared/ui/page-frame";
import { pageHead } from "@/shared/ui/page-head";
import { textLink } from "@/shared/ui/text-link";
import { breakpoints } from "@/shared/ui/tokens.stylex";

const styles = stylex.create({
  actions: {
    display: "flex",
    flexWrap: "wrap",
    alignItems: "center",
    gap: "24px",
    marginTop: { default: "28px", [breakpoints.narrow]: "20px" },
  },
});

/** Shown when a script breaks in the browser, in place of a blank screen. */
export function ErrorPage({ retry }: { retry: () => void }) {
  return (
    <>
      <SiteHeader />
      <Main>
        <h1 {...stylex.props(pageHead.title)}>Something went wrong</h1>
        <p {...stylex.props(pageHead.lead)}>
          This page hit an error while loading. It&apos;s most likely a one-off,
          so try again.
        </p>
        <div {...stylex.props(styles.actions)}>
          <button type="button" onClick={retry} {...stylex.props(button.dark)}>
            Try again
          </button>
          <Link href="/" {...stylex.props(textLink.link)}>
            Go to the home page
          </Link>
        </div>
        <p {...stylex.props(pageHead.note)}>
          If it keeps happening, email me at{" "}
          <a href={`mailto:${EMAIL}`} {...stylex.props(textLink.link)}>
            {EMAIL}
          </a>
          .
        </p>
      </Main>
    </>
  );
}

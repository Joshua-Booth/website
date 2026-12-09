import type { Route } from "next";
import Link from "next/link";
import type { ReactNode } from "react";

import * as stylex from "@stylexjs/stylex";

import { textLink } from "./text-link";
import { colors } from "./tokens.stylex";

const styles = stylex.create({
  label: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "baseline",
    gap: "16px",
    marginBottom: "32px",
    paddingBottom: "12px",
    borderBottomWidth: "1px",
    borderBottomStyle: "solid",
    borderBottomColor: colors.rule,
    fontSize: "16px",
    fontWeight: 500,
    lineHeight: 1.3,
  },
  // For content that sets its own space below the hairline, like the work list
  tight: {
    marginBottom: 0,
  },
  text: {
    margin: 0,
    fontSize: "inherit",
    fontWeight: "inherit",
  },
});

/**
 * A section's heading, with a hairline under it and maybe a link at its right.
 */
export function SectionLabel({
  id,
  children,
  link,
  tight = false,
}: {
  id: string;
  children: ReactNode;
  link?: { href: Route; text: string };
  tight?: boolean;
}) {
  return (
    <div {...stylex.props(styles.label, tight && styles.tight)}>
      <h2 id={id} {...stylex.props(styles.text)}>
        {children}
      </h2>
      {link && (
        <Link href={link.href} {...stylex.props(textLink.link)}>
          {link.text}
        </Link>
      )}
    </div>
  );
}

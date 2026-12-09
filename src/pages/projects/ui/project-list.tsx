"use client";

import { useState } from "react";

import * as stylex from "@stylexjs/stylex";

import type { ProjectKind } from "@/entities/project/model/showcase";
import {
  BIG_PROJECTS,
  KIND_LABELS,
  SMALL_PROJECTS,
} from "@/entities/project/model/showcase";
import {
  BigTile,
  BigTiles,
  SmallTile,
  SmallTiles,
} from "@/entities/project/ui/tiles";

import { SectionLabel } from "@/shared/ui/section-label";
import { breakpoints, colors } from "@/shared/ui/tokens.stylex";
import { visuallyHidden } from "@/shared/ui/visually-hidden";

type Filter = "all" | ProjectKind;

const FILTERS: readonly Filter[] = ["all", "apps", "designs", "games", "tools"];

const styles = stylex.create({
  filters: {
    display: "flex",
    flexWrap: "wrap",
    gap: { default: "8px", [breakpoints.narrow]: "6px" },
    marginTop: { default: "48px", [breakpoints.narrow]: "28px" },
    marginBottom: { default: "40px", [breakpoints.narrow]: "28px" },
  },
  chip: {
    borderWidth: "1px",
    borderStyle: "solid",
    borderColor: { default: colors.chipBorder, ":hover": colors.ink },
    borderRadius: "999px",
    backgroundColor: "transparent",
    color: colors.ink,
    // Archivo's caps sit a pixel above the line box's middle, so the label
    // takes a pixel from the bottom padding to look centred
    paddingTop: "7px",
    paddingBottom: "5px",
    paddingInline: { default: "14px", [breakpoints.narrow]: "12px" },
    fontSize: "14px",
    fontWeight: 500,
    lineHeight: 1.2,
    cursor: "pointer",
  },
  on: {
    borderColor: colors.ink,
    backgroundColor: colors.ink,
    color: colors.ground,
  },
  small: {
    marginTop: { default: "120px", [breakpoints.narrow]: "80px" },
  },
  first: {
    marginTop: 0,
  },
});

/** Every project, big ones first, with a filter by what they are. */
export function ProjectList() {
  const [filter, setFilter] = useState<Filter>("all");
  const shows = (kind: ProjectKind) => filter === "all" || filter === kind;
  const anyBig = BIG_PROJECTS.some((p) => shows(p.kind));
  const anySmall = SMALL_PROJECTS.some((p) => shows(p.kind));

  return (
    <>
      <div role="group" aria-label="Show" {...stylex.props(styles.filters)}>
        {FILTERS.map((key) => (
          <button
            key={key}
            type="button"
            aria-pressed={filter === key}
            onClick={() => {
              setFilter(key);
            }}
            {...stylex.props(styles.chip, filter === key && styles.on)}
          >
            {KIND_LABELS[key]}
          </button>
        ))}
      </div>

      {/* The big tiles' heading is for screen readers, so the page's outline
          goes Projects, Main projects, then Designs and tools */}
      {anyBig && (
        <section aria-labelledby="main-projects">
          <h2 id="main-projects" {...stylex.props(visuallyHidden.text)}>
            Main projects
          </h2>
          <BigTiles>
            {BIG_PROJECTS.map((project, i) => (
              <BigTile
                key={project.name}
                project={project}
                hidden={!shows(project.kind)}
                eager={i < 2}
              />
            ))}
          </BigTiles>
        </section>
      )}

      {anySmall && (
        <section
          aria-labelledby="designs-and-tools"
          {...stylex.props(styles.small, !anyBig && styles.first)}
        >
          <SectionLabel id="designs-and-tools">Designs and tools</SectionLabel>
          <SmallTiles>
            {SMALL_PROJECTS.map((project) => (
              <SmallTile
                key={project.name}
                project={project}
                hidden={!shows(project.kind)}
              />
            ))}
          </SmallTiles>
        </section>
      )}
    </>
  );
}

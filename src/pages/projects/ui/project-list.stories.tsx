import { expect, within } from "storybook/test";

import {
  BIG_PROJECTS,
  SMALL_PROJECTS,
} from "@/entities/project/model/showcase";

import preview from "../../../../.storybook/preview";
import {
  FIRST_PAINT_SCRIPT,
  PROJECT_FILTERS,
} from "../model/use-project-filter";
import { ProjectList } from "./project-list";

const PROJECTS = [...BIG_PROJECTS, ...SMALL_PROJECTS];

function setShow(show: string | null) {
  const url = new URL(location.href);

  if (show === null) url.searchParams.delete("show");
  else url.searchParams.set("show", show);

  history.replaceState(null, "", url);
}

/** Runs the script as the built page does, before React. */
function runFirstPaintScript() {
  const script = document.createElement("script");

  script.textContent = FIRST_PAINT_SCRIPT;
  document.head.append(script);
  script.remove();
}

const firstPaintStyle = () =>
  document.querySelector("#project-filter-first-paint");

const showParam = () => new URLSearchParams(location.search).get("show");

const meta = preview.meta({
  component: ProjectList,
  beforeEach: () => () => {
    setShow(null);
    firstPaintStyle()?.remove();
  },
});

export const Default = meta.story();

export const FromLink = meta.story({
  beforeEach: async () => {
    setShow("designs");
    runFirstPaintScript();
    await expect(firstPaintStyle()).not.toBeNull();
  },
});

export const FromUnknownLink = meta.story({
  beforeEach: () => {
    setShow("sculptures");
  },
});

Default.test(
  "puts the big tiles under a Main projects heading",
  async ({ canvas }) => {
    const main = canvas.getByRole("region", { name: "Main projects" });

    await expect(
      canvas.getByRole("heading", { level: 2, name: "Main projects" })
    ).toBeInTheDocument();

    await expect(main).toContainElement(
      canvas.getByRole("heading", { level: 3, name: "creact" })
    );

    await expect(
      canvas.getAllByRole("heading", { level: 2 }).map((h) => h.textContent)
    ).toEqual(["Main projects", "Designs and tools"]);
  }
);

Default.test(
  "drops the heading when no big tile shows",
  async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Designs" }));

    await expect(
      canvas.queryByRole("heading", { name: "Main projects" })
    ).not.toBeInTheDocument();

    await expect(
      canvas.getByRole("heading", { level: 2, name: "Designs and tools" })
    ).toBeInTheDocument();
  }
);

Default.test(
  "keeps the chosen filter in the URL",
  async ({ canvas, userEvent }) => {
    const entries = history.length;

    await userEvent.click(canvas.getByRole("button", { name: "Games" }));
    await expect(showParam()).toBe("games");

    await userEvent.click(canvas.getByRole("button", { name: "All" }));
    await expect(showParam()).toBeNull();

    await expect(history).toHaveLength(entries);
  }
);

Default.test(
  "filters the built page before React runs",
  async ({ canvasElement }) => {
    // React doesn't update a copy, so it's like the page before React runs
    const page = document.createElement("div");
    const built = within(page);

    page.innerHTML = canvasElement.innerHTML;
    canvasElement.after(page);

    const shown = (level: number) =>
      built.getAllByRole("heading", { level }).map((h) => h.textContent);

    const shownFor = (filter: string) => {
      setShow(filter);
      runFirstPaintScript();

      const names = shown(3);

      firstPaintStyle()?.remove();

      return names;
    };

    try {
      await expect(PROJECT_FILTERS.map(shownFor)).toEqual(
        PROJECT_FILTERS.map((filter) =>
          PROJECTS.filter(
            ({ kind }) => filter === "all" || kind === filter
          ).map(({ name }) => name)
        )
      );

      setShow("designs");
      runFirstPaintScript();
      await expect(shown(2)).toEqual(["Designs and tools"]);

      await expect(
        built.getByRole("region", { name: "Designs and tools" })
      ).toHaveStyle({ marginTop: "0px" });
    } finally {
      page.remove();
    }
  }
);

FromLink.test("drops the first paint's style once React runs", async () => {
  await expect(firstPaintStyle()).toBeNull();
});

FromLink.test("opens on the filter in the URL", async ({ canvas }) => {
  await expect(canvas.getByRole("button", { name: "Designs" })).toHaveAttribute(
    "aria-pressed",
    "true"
  );

  await expect(
    canvas.queryByRole("heading", { level: 3, name: "creact" })
  ).not.toBeInTheDocument();

  await expect(
    canvas.getByRole("heading", { level: 3, name: "Coffee shop" })
  ).toBeInTheDocument();
});

FromUnknownLink.test(
  "shows everything for a filter it doesn't know",
  async ({ canvas }) => {
    await expect(canvas.getByRole("button", { name: "All" })).toHaveAttribute(
      "aria-pressed",
      "true"
    );
  }
);

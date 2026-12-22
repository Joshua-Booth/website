import { expect } from "storybook/test";

import preview from "../../../../.storybook/preview";
import { ProjectList } from "./project-list";

function setShow(show: string | null) {
  const url = new URL(location.href);

  if (show === null) url.searchParams.delete("show");
  else url.searchParams.set("show", show);

  history.replaceState(null, "", url);
}

const showParam = () => new URLSearchParams(location.search).get("show");

const meta = preview.meta({
  component: ProjectList,
  beforeEach: () => () => {
    setShow(null);
  },
});

export const Default = meta.story();

export const FromLink = meta.story({
  beforeEach: () => {
    setShow("designs");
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

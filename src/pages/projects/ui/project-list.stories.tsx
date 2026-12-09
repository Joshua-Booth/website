import { expect } from "storybook/test";

import preview from "../../../../.storybook/preview";
import { ProjectList } from "./project-list";

const meta = preview.meta({ component: ProjectList });

export const Default = meta.story();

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

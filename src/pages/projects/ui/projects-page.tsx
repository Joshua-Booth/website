import * as stylex from "@stylexjs/stylex";

import { SiteHeader } from "@/widgets/site-header/ui/site-header";

import { Main } from "@/shared/ui/page-frame";
import { pageHead } from "@/shared/ui/page-head";

import { ProjectList } from "./project-list";

export function ProjectsPage() {
  return (
    <>
      <SiteHeader current="projects" />
      <Main>
        <h1 {...stylex.props(pageHead.title)}>Projects</h1>
        <ProjectList />
      </Main>
    </>
  );
}

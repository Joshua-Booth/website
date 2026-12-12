import type { ModelContext, ModelContextTool } from "./model-context";

import { JOBS } from "@/entities/job/model/jobs";
import type { ProjectKind } from "@/entities/project/model/showcase";
import {
  BIG_PROJECTS,
  KIND_LABELS,
  SMALL_PROJECTS,
} from "@/entities/project/model/showcase";

import type { PagePath } from "@/shared/config/pages";
import { exportPath, pageListing, pageUrl } from "@/shared/config/pages";
import { dropFullStop } from "@/shared/lib/markdown";

const KINDS = Object.keys(KIND_LABELS).filter(
  (kind): kind is ProjectKind => kind !== "all"
);

const READ_ONLY = { readOnlyHint: true };

function listProjects(kind: unknown) {
  const big = BIG_PROJECTS.map(({ name, kind, about, tag, links }) => ({
    name,
    kind,
    about,
    tag,
    links: links.map(({ label, href }) => ({ label, url: href })),
  }));

  const small = SMALL_PROJECTS.map(({ name, kind, what, when, code }) => ({
    name,
    kind,
    about: what,
    when,
    links: code ? [{ label: "View the code", url: code }] : [],
  }));

  return [...big, ...small].filter(
    (project) => kind === undefined || project.kind === kind
  );
}

function listWork(pages: readonly PagePath[]) {
  return JOBS.map(({ employer, roles, study }) => ({
    employer,
    roles,
    caseStudy:
      study && pages.includes(study.href) ? pageUrl(study.href) : undefined,
  }));
}

async function readPage(
  pages: readonly PagePath[],
  path: unknown,
  signal: AbortSignal
) {
  const page = pages.find((live) => live === path);

  if (!page) throw new Error(`No page at ${String(path)}`);

  const res = await fetch(exportPath(page, "md"), { signal });

  if (!res.ok) throw new Error(`${page} returned ${res.status}`);

  return res.text();
}

export function siteTools(pages: readonly PagePath[]): ModelContextTool[] {
  return [
    {
      name: "list_projects",
      title: "List projects",
      description:
        "Lists Joshua Booth's projects (apps, app designs, games and tools), with what each is and links to try it or read its code.",
      inputSchema: {
        type: "object",
        properties: {
          kind: {
            type: "string",
            enum: KINDS,
            description: "Only list projects of this kind.",
          },
        },
      },
      annotations: READ_ONLY,
      execute: async ({ kind }) => listProjects(kind),
    },
    {
      name: "list_work",
      title: "List work history",
      description:
        "Lists Joshua Booth's jobs, latest first, with each role's title and years, and a link to a case study where there is one.",
      inputSchema: { type: "object", properties: {} },
      annotations: READ_ONLY,
      execute: async () => listWork(pages),
    },
    {
      name: "read_page",
      title: "Read a page",
      description:
        "Returns a page of joshuabooth.nz as Markdown, such as the home page with contact details, the Projects page or a case study.",
      inputSchema: {
        type: "object",
        properties: {
          path: {
            type: "string",
            enum: pages,
            description: pages
              .map((path) => {
                const { label, note } = pageListing(path);

                return `${path} is ${label}: ${dropFullStop(note)}.`;
              })
              .join(" "),
          },
        },
        required: ["path"],
      },
      annotations: READ_ONLY,
      execute: async ({ path }, { signal }) => readPage(pages, path, signal),
    },
  ];
}

export function registerTools(
  context: ModelContext,
  pages: readonly PagePath[],
  signal: AbortSignal
): void {
  void Promise.allSettled(
    siteTools(pages).map((tool) => context.registerTool(tool, { signal }))
  );
}

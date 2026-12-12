import { afterEach, describe, expect, it, vi } from "vitest";

import {
  BIG_PROJECTS,
  SMALL_PROJECTS,
} from "@/entities/project/model/showcase";

import type { PagePath } from "@/shared/config/pages";

import type { ModelContextTool } from "./model-context";
import { registerTools, siteTools } from "./tools";

afterEach(() => {
  vi.unstubAllGlobals();
});

const signal = new AbortController().signal;

function tool(name: string, pages: readonly PagePath[] = ["/", "/projects"]) {
  const found = siteTools(pages).find((t) => t.name === name);

  if (!found) throw new Error(`No ${name} tool`);

  return found;
}

describe("siteTools", () => {
  it("are all read-only", () => {
    expect(siteTools(["/"]).map((t) => t.annotations.readOnlyHint)).toEqual([
      true,
      true,
      true,
    ]);
  });

  it("lists every project, or those of one kind", async () => {
    const all = await tool("list_projects").execute({}, { signal });
    const games = await tool("list_projects").execute(
      { kind: "games" },
      { signal }
    );

    expect(all).toHaveLength(BIG_PROJECTS.length + SMALL_PROJECTS.length);
    expect(games).toEqual(
      BIG_PROJECTS.filter((p) => p.kind === "games").map((p) =>
        expect.objectContaining({ name: p.name, kind: "games" })
      )
    );
  });

  it("links a job's case study only when its page is live", async () => {
    const jobs = (pages: readonly PagePath[]) =>
      tool("list_work", pages).execute({}, { signal });

    expect(JSON.stringify(await jobs(["/"]))).not.toContain("pcos-protocol");
    expect(JSON.stringify(await jobs(["/", "/work/pcos-protocol"]))).toContain(
      "https://joshuabooth.nz/work/pcos-protocol"
    );
  });

  it("reads a live page's Markdown and refuses any other path", async () => {
    const fetch = vi.fn(async () => new Response("# Projects"));
    vi.stubGlobal("fetch", fetch);

    await expect(
      tool("read_page").execute({ path: "/projects" }, { signal })
    ).resolves.toBe("# Projects");
    expect(fetch).toHaveBeenCalledWith("/projects.md", { signal });

    await expect(
      tool("read_page").execute({ path: "/work/pcos-protocol" }, { signal })
    ).rejects.toThrow("No page at /work/pcos-protocol");
  });
});

describe("registerTools", () => {
  it("registers each tool with the signal that unregisters it", () => {
    const registered: ModelContextTool[] = [];
    const context = {
      registerTool: vi.fn(async (t: ModelContextTool) => {
        registered.push(t);
      }),
    };

    registerTools(context, ["/"], signal);

    expect(registered.map((t) => t.name)).toEqual([
      "list_projects",
      "list_work",
      "read_page",
    ]);
    expect(context.registerTool).toHaveBeenCalledWith(expect.anything(), {
      signal,
    });
  });
});

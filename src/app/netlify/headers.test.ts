import { afterEach, describe, expect, it, vi } from "vitest";

import {
  BIG_PROJECTS,
  SMALL_PROJECTS,
} from "@/entities/project/model/showcase";

import { ALL_OFF, ALL_ON } from "@/shared/config/flags";

import { netlifyHeaders } from "./headers";

afterEach(() => {
  vi.unstubAllEnvs();
});

describe("netlifyHeaders", () => {
  it("links each live page to llms.txt, and its Markdown back to it, with every flag off", () => {
    expect(netlifyHeaders(ALL_OFF, [])).toBe(`/
  Link: </llms.txt>; rel="describedby"

/index.html
  Link: </llms.txt>; rel="describedby"

/index.md
  Content-Type: text/markdown; charset=utf-8
  Link: <https://joshuabooth.nz>; rel="canonical", </llms.txt>; rel="describedby"

/projects
  Link: </llms.txt>; rel="describedby"

/projects.html
  Link: </llms.txt>; rel="describedby"

/projects.md
  Content-Type: text/markdown; charset=utf-8
  Link: <https://joshuabooth.nz/projects>; rel="canonical", </llms.txt>; rel="describedby"

/llms.txt
  Content-Type: text/plain; charset=utf-8

/llms-full.txt
  Content-Type: text/plain; charset=utf-8
`);
  });

  it("covers every live page and its Markdown with every flag on", () => {
    expect(netlifyHeaders(ALL_ON, []).match(/^\S+$/gm)).toEqual([
      "/",
      "/index.html",
      "/index.md",
      "/work/pcos-protocol",
      "/work/pcos-protocol.html",
      "/work/pcos-protocol.md",
      "/writing/this-site",
      "/writing/this-site.html",
      "/writing/this-site.md",
      "/projects",
      "/projects.html",
      "/projects.md",
      "/llms.txt",
      "/llms-full.txt",
    ]);
  });

  it("has browsers keep each picture, by its exact name", () => {
    expect(netlifyHeaders(ALL_OFF, ["creact.webp", "vpn.webp"]))
      .toContain(`/projects/creact.webp
  Cache-Control: public, max-age=86400, stale-while-revalidate=604800

/projects/vpn.webp
  Cache-Control: public, max-age=86400, stale-while-revalidate=604800
`);
  });
});

describe("the _headers route file", () => {
  it("has a rule for every project's picture, light and dark", async () => {
    vi.stubEnv("SITE_FLAGS", "none");

    // The folder's name has a %5F in it, so its % is escaped here
    const { GET }: { GET: () => Promise<Response> } = await import(
      /* @vite-ignore */ new URL(
        "../../../app/%255Fheaders/route.ts",
        import.meta.url
      ).href
    );

    const paths = (await (await GET()).text()).match(/^\/projects\/.+$/gm);

    const pictures = [...BIG_PROJECTS, ...SMALL_PROJECTS].flatMap(
      ({ picture: { src, dark } }) => (dark === undefined ? [src] : [src, dark])
    );

    expect(paths).toEqual(expect.arrayContaining(pictures));
  });
});

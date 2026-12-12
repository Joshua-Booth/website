import { describe, expect, it } from "vitest";

import { ALL_OFF, ALL_ON } from "@/shared/config/flags";

import { netlifyHeaders } from "./headers";

describe("netlifyHeaders", () => {
  it("links each live page to llms.txt, and its Markdown back to it, with every flag off", () => {
    expect(netlifyHeaders(ALL_OFF)).toBe(`/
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
    expect(netlifyHeaders(ALL_ON).match(/^\S+$/gm)).toEqual([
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

  it("sends the WebMCP origin trial token on every page when there is one", () => {
    expect(netlifyHeaders(ALL_OFF, "token123")).toMatch(
      /^\/\*\n {2}Origin-Trial: token123\n\n\/\n/
    );

    expect(netlifyHeaders(ALL_OFF, "")).not.toContain("Origin-Trial");
  });
});

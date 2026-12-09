import { createElement } from "react";

import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import GlobalError from "../../app/global-error";

describe("the global error page", () => {
  const html = renderToStaticMarkup(
    createElement(GlobalError, { error: new Error("test"), retry: () => {} })
  );

  it("puts its content in one main landmark", () => {
    expect(html.match(/<main\b/g)).toHaveLength(1);

    expect(html).toMatch(
      /<main\b[^>]*>[\s\S]*Something went wrong[\s\S]*Try again[\s\S]*mailto:[\s\S]*<\/main>/
    );
  });
});

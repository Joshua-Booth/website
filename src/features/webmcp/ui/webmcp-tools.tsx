"use client";

import { useEffect } from "react";

import type { PagePath } from "@/shared/config/pages";

/**
 * Offers the site's read-only WebMCP tools to AI agents in the browser. The
 * tools load only where the browser supports WebMCP.
 */
export function WebMcpTools({ pages }: { pages: readonly PagePath[] }) {
  useEffect(() => {
    const context = document.modelContext;

    if (!context) return;

    const controller = new AbortController();

    void import("../model/tools").then(({ registerTools }) =>
      registerTools(context, pages, controller.signal)
    );

    return () => controller.abort();
  }, [pages]);

  return null;
}

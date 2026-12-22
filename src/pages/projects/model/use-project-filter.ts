import { useSyncExternalStore } from "react";

import type { ProjectKind } from "@/entities/project/model/showcase";

export type ProjectFilter = "all" | ProjectKind;

export const PROJECT_FILTERS: readonly ProjectFilter[] = [
  "all",
  "apps",
  "designs",
  "games",
  "tools",
];

const PARAM = "show";
const CHOSEN_EVENT = "project-filter";
const FIRST_PAINT_ID = "project-filter-first-paint";

/**
 * Filters the built page before the browser first shows it. Without this, a
 * link to a filter shows every project until the page's script runs, then the
 * page jumps. It adds a style, which goes once React takes over.
 */
export const FIRST_PAINT_SCRIPT = `{
  const show = new URLSearchParams(location.search).get("${PARAM}");

  if (${JSON.stringify(PROJECT_FILTERS.slice(1))}.includes(show)) {
    const tile = '[data-kind="' + show + '"]';
    const empty = "[data-tiles]:not(:has(" + tile + "))";
    const style = document.createElement("style");

    style.id = "${FIRST_PAINT_ID}";
    style.textContent =
      "[data-kind]:not(" + tile + ") { display: none !important }" +
      empty + " { display: none !important }" +
      empty + " + [data-tiles] { margin-top: 0 !important }";
    document.head.append(style);
  }
}`;

function readFilter(): ProjectFilter {
  const show = new URLSearchParams(location.search).get(PARAM);

  return PROJECT_FILTERS.find((filter) => filter === show) ?? "all";
}

function subscribe(onChange: () => void) {
  document.getElementById(FIRST_PAINT_ID)?.remove();

  // A link to this page, like the header's, changes the URL while React is
  // still finishing a render, so wait for that before reading it
  const onEntryChange = () => {
    queueMicrotask(onChange);
  };

  addEventListener(CHOSEN_EVENT, onChange);
  addEventListener("popstate", onChange);

  // Older browsers don't have this, so the header's link won't clear the filter
  if ("navigation" in window) {
    navigation.addEventListener("currententrychange", onEntryChange);
  }

  return () => {
    removeEventListener(CHOSEN_EVENT, onChange);
    removeEventListener("popstate", onChange);

    if ("navigation" in window) {
      navigation.removeEventListener("currententrychange", onEntryChange);
    }
  };
}

function chooseFilter(filter: ProjectFilter) {
  const url = new URL(location.href);

  if (filter === "all") url.searchParams.delete(PARAM);
  else url.searchParams.set(PARAM, filter);

  // Replaced, not pushed, so Back leaves the page instead of undoing filters
  history.replaceState(null, "", url);
  dispatchEvent(new Event(CHOSEN_EVENT));
}

/**
 * The filter in the page's URL, as in `/projects?show=designs`. It doesn't use
 * `useSearchParams`, which would have the browser build the whole list again.
 */
export function useProjectFilter() {
  const filter = useSyncExternalStore<ProjectFilter>(
    subscribe,
    readFilter,
    () => "all"
  );

  return [filter, chooseFilter] as const;
}

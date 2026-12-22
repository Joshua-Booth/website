import type { SiteFlags } from "@/shared/config/flags";
import { exportPath, livePages, pageUrl } from "@/shared/config/pages";
import { MARKDOWN_TYPE } from "@/shared/lib/markdown";

const DESCRIBED_BY = '</llms.txt>; rel="describedby"';
const PLAIN_TYPE = "text/plain; charset=utf-8";
const LLMS_FILES = ["/llms.txt", "/llms-full.txt"] as const;

// Pictures keep their names when they change, so browsers keep them for a day,
// then for a week show their copy while they check for a new one
const PICTURE_CACHE = "public, max-age=86400, stale-while-revalidate=604800";

/**
 * Each picture gets its own rule, as one for `/projects/*.webp` would also have
 * browsers keep the 404 for a missing picture.
 */
export function netlifyHeaders(
  flags: SiteFlags,
  pictures: readonly string[]
): string {
  return [
    ...livePages(flags).flatMap((path) => [
      `${path}\n  Link: ${DESCRIBED_BY}\n`,
      `${exportPath(path, "html")}\n  Link: ${DESCRIBED_BY}\n`,
      `${exportPath(path, "md")}\n  Content-Type: ${MARKDOWN_TYPE}\n  Link: <${pageUrl(path)}>; rel="canonical", ${DESCRIBED_BY}\n`,
    ]),
    ...LLMS_FILES.map((path) => `${path}\n  Content-Type: ${PLAIN_TYPE}\n`),
    ...pictures.map(
      (file) => `/projects/${file}\n  Cache-Control: ${PICTURE_CACHE}\n`
    ),
  ].join("\n");
}

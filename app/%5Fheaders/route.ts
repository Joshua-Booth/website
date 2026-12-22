import { readdir } from "node:fs/promises";

import { netlifyHeaders } from "@/app/netlify/headers";

import { getSiteFlags } from "@/shared/api/site-flags";

export const dynamic = "force-static";

export async function GET() {
  const [flags, files] = await Promise.all([
    getSiteFlags(),
    readdir("public/projects"),
  ]);

  const pictures = files.filter((file) => file.endsWith(".webp")).toSorted();

  return new Response(netlifyHeaders(flags, pictures));
}

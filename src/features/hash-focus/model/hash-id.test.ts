import { describe, expect, it } from "vitest";

import { hashId } from "./hash-id";

describe("the id a hash points at", () => {
  it.each([
    ["", ""],
    ["#work", "work"],
    ["#caf%C3%A9", "café"],
    ["#50%25", "50%"],
  ])("decodes %j to %j", (hash, id) => {
    expect(hashId(hash)).toBe(id);
  });

  it.each([
    ["#%", "%"],
    ["#100%", "100%"],
    ["#%E0%A4%A", "%E0%A4%A"],
  ])("keeps %j as it's written, as it can't be decoded", (hash, id) => {
    expect(hashId(hash)).toBe(id);
  });
});

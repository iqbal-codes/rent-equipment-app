import { describe, expect, it } from "vitest";
import en from "../../messages/en.json";
import id from "../../messages/id.json";

function flattenKeys(value: unknown, prefix = ""): string[] {
  if (typeof value !== "object" || value === null) {
    return [prefix];
  }
  return Object.entries(value).flatMap(([key, child]) =>
    flattenKeys(child, prefix ? `${prefix}.${key}` : key),
  );
}

describe("messages", () => {
  it("keeps Indonesian and English locale keys aligned", () => {
    expect(flattenKeys(en).sort()).toEqual(flattenKeys(id).sort());
  });
});

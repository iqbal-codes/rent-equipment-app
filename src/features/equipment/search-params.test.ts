import { describe, expect, it } from "vitest";
import { equipmentSearchParamsCache } from "./search-params";

describe("equipment search params", () => {
  it("parses defaults", async () => {
    const parsed = await equipmentSearchParamsCache.parse({});
    expect(parsed).toEqual({
      q: "",
      status: "all",
      page: 1,
      perPage: 10,
      sort: "createdAt.desc",
    });
  });
});

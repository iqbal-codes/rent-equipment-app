import { describe, expect, it } from "vitest";
import { customerSearchParamsCache } from "./search-params";

describe("customer search params", () => {
  it("parses defaults", async () => {
    const parsed = await customerSearchParamsCache.parse({});
    expect(parsed).toEqual({
      q: "",
      page: 1,
      perPage: 10,
      sort: "createdAt.desc",
    });
  });
});

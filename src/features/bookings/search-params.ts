export type BookingsSearchParams = {
  page: number;
  perPage: number;
  sort: string;
};

export const bookingsSearchParamsCache = {
  parse(
    params: Record<string, string | string[] | undefined>,
  ): BookingsSearchParams {
    const p = params.page;
    const pp = params.perPage;
    const s = params.sort;
    return {
      page: typeof p === "string" ? Number(p) : 1,
      perPage: typeof pp === "string" ? Number(pp) : 10,
      sort: typeof s === "string" ? s : "createdAt.desc",
    };
  },
};

import { useSearchParams } from "next/navigation";
import { useTransition } from "react";

export type BookingsSearchParams = {
  page: number;
  perPage: number;
  sort: string;
};

export function useBookingsSearchParams() {
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  const page = Number(searchParams.get("page") ?? "1");
  const perPage = Number(searchParams.get("perPage") ?? "10");
  const sort = searchParams.get("sort") ?? "createdAt.desc";

  const setParams = (updates: Partial<BookingsSearchParams>) => {
    startTransition(() => {
      const params = new URLSearchParams(searchParams.toString());
      if (updates.page !== undefined) {
        if (updates.page === 1) params.delete("page");
        else params.set("page", String(updates.page));
      }
      if (updates.perPage !== undefined) {
        if (updates.perPage === 10) params.delete("perPage");
        else params.set("perPage", String(updates.perPage));
      }
      if (updates.sort !== undefined) {
        params.set("sort", updates.sort);
      }
      window.location.href = `?${params.toString()}`;
    });
  };

  return { page, perPage, sort, isPending, setParams };
}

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

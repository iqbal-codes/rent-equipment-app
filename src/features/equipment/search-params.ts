import {
  createSearchParamsCache,
  parseAsInteger,
  parseAsString,
  parseAsStringLiteral,
} from "nuqs/server";

export const equipmentSearchParamsCache = createSearchParamsCache({
  q: parseAsString.withDefault(""),
  status: parseAsStringLiteral([
    "all",
    "available",
    "maintenance",
    "inactive",
  ] as const).withDefault("all"),
  page: parseAsInteger.withDefault(1),
  perPage: parseAsInteger.withDefault(10),
  sort: parseAsStringLiteral([
    "createdAt.desc",
    "name.asc",
    "name.desc",
    "dailyRate.asc",
    "dailyRate.desc",
  ] as const).withDefault("createdAt.desc"),
});

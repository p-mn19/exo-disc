import { useQuery } from "@tanstack/react-query";
import { api } from "@shared/routes";
import { z } from "zod";

function parseWithLogging<T>(schema: z.ZodSchema<T>, data: unknown, label: string): T {
  const result = schema.safeParse(data);
  if (!result.success) {
    console.error(`[Zod] ${label} validation failed:`, result.error.format());
    throw result.error;
  }
  return result.data;
}

export function useStars() {
  return useQuery({
    queryKey: [api.stars.list.path],
    queryFn: async () => {
      const res = await fetch(api.stars.list.path, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch stars");
      const data = await res.json();
      return parseWithLogging(api.stars.list.responses[200], data, "stars.list");
    },
    staleTime: Infinity, // Star data rarely changes
  });
}

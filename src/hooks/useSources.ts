import { useQuery } from "@tanstack/react-query";
import { NewsAPIResponse } from "@/src/types/article";
import { Source } from "@/src/types/source";

interface SourceFilters {
  category?: string;
  language?: string;
  country?: string;
}

export function useSources(filters: SourceFilters = {}) {
  return useQuery<NewsAPIResponse<Source>>({
    queryKey: ["sources", filters],
    queryFn: async () => {
      const searchParams = new URLSearchParams();
      Object.entries(filters).forEach(([key, value]) => {
        if (value !== undefined && value !== "") {
          searchParams.append(key, String(value));
        }
      });
      const res = await fetch(`/api/news/sources?${searchParams.toString()}`);
      if (!res.ok) throw new Error("Network response was not ok");
      return res.json();
    },
    staleTime: 0,
    retry: 0,
  });
}

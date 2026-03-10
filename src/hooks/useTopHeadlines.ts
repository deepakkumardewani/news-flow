import { useQuery } from "@tanstack/react-query";
import { TopHeadlinesFilters } from "@/src/types/filters";
import { NewsAPIResponse, Article } from "@/src/types/article";

export function useTopHeadlines(filters: TopHeadlinesFilters) {
  return useQuery<NewsAPIResponse<Article>>({
    queryKey: ["topHeadlines", filters],
    queryFn: async () => {
      const searchParams = new URLSearchParams();
      Object.entries(filters).forEach(([key, value]) => {
        if (value !== undefined && value !== "") {
          searchParams.append(key, String(value));
        }
      });
      const res = await fetch(`/api/news/headlines?${searchParams.toString()}`);
      if (!res.ok) throw new Error("Network response was not ok");
      return res.json();
    },
    staleTime: 0,
    retry: 0,
  });
}

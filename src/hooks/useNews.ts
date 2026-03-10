import { useQuery } from "@tanstack/react-query";
import { NewsAPIResponse, Article } from "@/src/types/article";

interface NewsFilters {
  query?: string;
  language?: string;
  from?: string;
  to?: string;
  sortBy?: "publishedAt" | "relevancy" | "popularity";
  sources?: string;
  country?: string;
  category?: string;
  isTopHeadlines?: boolean;
  [key: string]: string | boolean | string[] | undefined;
}

export function useNews(filters: NewsFilters) {
  return useQuery<NewsAPIResponse<Article>>({
    queryKey: ["news", filters],
    queryFn: async () => {
      const searchParams = new URLSearchParams();
      Object.entries(filters).forEach(([key, value]) => {
        if (value !== undefined && value !== "") {
          searchParams.append(key, String(value));
        }
      });

      const isTopHeadlines = !!filters.isTopHeadlines;
      const endpoint = isTopHeadlines
        ? "/api/news/headlines"
        : "/api/news/search";

      if (isTopHeadlines) {
        searchParams.delete("isTopHeadlines");
        searchParams.delete("sources");
        searchParams.delete("language");
      } else {
        searchParams.delete("isTopHeadlines");
        searchParams.delete("country");
        searchParams.delete("category");
      }

      const res = await fetch(`${endpoint}?${searchParams.toString()}`);
      if (!res.ok) throw new Error("Network response was not ok");
      return res.json();
    },
    staleTime: 0,
    retry: 0,
  });
}

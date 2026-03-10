import { useQuery } from "@tanstack/react-query";
import { NewsAPIResponse, Article } from "@/src/types/article";

export function useRelatedArticles(sourceId?: string | null, keyword?: string) {
  return useQuery<NewsAPIResponse<Article>>({
    queryKey: ["relatedArticles", { sourceId, keyword }],
    queryFn: async () => {
      const searchParams = new URLSearchParams();
      if (sourceId) {
        searchParams.append("sources", sourceId);
      } else if (keyword) {
        searchParams.append("q", keyword);
      } else {
        return { status: "ok", articles: [] } as NewsAPIResponse<Article>;
      }

      searchParams.append("pageSize", "3"); // Only fetch 3 for related

      const res = await fetch(`/api/news/search?${searchParams.toString()}`);
      if (!res.ok) throw new Error("Network response was not ok");
      return res.json();
    },
    enabled: !!(sourceId || keyword),
    staleTime: 10 * 60 * 1000,
    retry: 0,
  });
}

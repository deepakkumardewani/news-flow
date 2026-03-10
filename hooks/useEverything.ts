import { useQuery } from '@tanstack/react-query';
import { EverythingFilters } from '@/types/filters';
import { NewsAPIResponse, Article } from '@/types/article';

export function useEverything(filters: EverythingFilters) {
  return useQuery<NewsAPIResponse<Article>>({
    queryKey: ['everything', filters],
    queryFn: async () => {
      const searchParams = new URLSearchParams();
      Object.entries(filters).forEach(([key, value]) => {
        if (value !== undefined && value !== '') {
          searchParams.append(key, String(value));
        }
      });
      const res = await fetch(`/api/news/search?${searchParams.toString()}`);
      if (!res.ok) throw new Error('Network response was not ok');
      return res.json();
    },
    staleTime: 10 * 60 * 1000,
  });
}

export interface Article {
  source: {
    id: string | null;
    name: string;
  };
  author: string | null;
  title: string;
  description: string | null;
  url: string;
  urlToImage: string | null;
  publishedAt: string; // ISO 8601 UTC
  content: string | null;
}

export interface NewsAPIResponse<T> {
  status: 'ok' | 'error';
  totalResults?: number;
  articles?: T[];
  sources?: T[];
  code?: string;
  message?: string;
}

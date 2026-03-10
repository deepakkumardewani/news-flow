import { create } from "zustand";
import { Article } from "@/src/types/article";

interface ArticleStoreState {
  selectedArticle: Article | null;
  setSelectedArticle: (article: Article) => void;
}

export const useArticleStore = create<ArticleStoreState>((set) => ({
  selectedArticle: null,
  setSelectedArticle: (article) => set({ selectedArticle: article }),
}));

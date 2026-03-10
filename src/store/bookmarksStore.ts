import { create } from "zustand";
import { persist } from "zustand/middleware";
import { Article } from "@/src/types/article";

interface BookmarksState {
  bookmarks: Article[];
  addBookmark: (article: Article) => void;
  removeBookmark: (url: string) => void;
  isBookmarked: (url: string) => boolean;
  clearBookmarks: () => void;
}

export const useBookmarksStore = create<BookmarksState>()(
  persist(
    (set, get) => ({
      bookmarks: [],
      addBookmark: (article) =>
        set((state) => {
          if (state.bookmarks.find((b) => b.url === article.url)) return state;
          return { bookmarks: [...state.bookmarks, article] };
        }),
      removeBookmark: (url) =>
        set((state) => ({
          bookmarks: state.bookmarks.filter((b) => b.url !== url),
        })),
      isBookmarked: (url) => get().bookmarks.some((b) => b.url === url),
      clearBookmarks: () => set({ bookmarks: [] }),
    }),
    {
      name: "newsflow-bookmarks",
    },
  ),
);

"use client";

import { Navbar } from "@/src/components/layout/Navbar";
import { Footer } from "@/src/components/layout/Footer";
import { ArticleCard } from "@/src/components/articles/ArticleCard";
import { useBookmarksStore } from "@/src/store/bookmarksStore";
import { buttonVariants } from "@/src/components/ui/button";
import { Button } from "@/src/components/ui/button";
import { Trash2, BookmarkX } from "lucide-react";
import Link from "next/link";

export default function BookmarksPage() {
  const { bookmarks, clearBookmarks } = useBookmarksStore();

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="flex flex-col sm:flex-row items-center justify-between mb-8 pb-4 border-b gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-foreground">
              Saved Articles
            </h1>
            <p className="text-muted-foreground mt-1">
              {bookmarks.length} {bookmarks.length === 1 ? "item" : "items"}{" "}
              saved for later reading
            </p>
          </div>

          {bookmarks.length > 0 && (
            <Button
              variant="destructive"
              size="sm"
              onClick={clearBookmarks}
              className="gap-2"
            >
              <Trash2 className="h-4 w-4" />
              Clear All
            </Button>
          )}
        </div>

        {bookmarks.length === 0 ? (
          <div className="flex flex-col flex-1 items-center justify-center py-24 text-center">
            <div className="bg-muted p-6 rounded-full mb-6">
              <BookmarkX className="h-12 w-12 text-muted-foreground opacity-50" />
            </div>
            <h2 className="text-2xl font-semibold tracking-tight text-foreground mb-3">
              No saved articles yet
            </h2>
            <p className="text-muted-foreground max-w-md mx-auto mb-8">
              Articles you save while browsing will appear here so you can read
              them whenever you have time.
            </p>
            <Link href="/news" className={buttonVariants({ size: "lg" })}>
              Discover Top News
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {bookmarks.map((article, index) => (
              <ArticleCard key={`${article.url}-${index}`} article={article} />
            ))}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}

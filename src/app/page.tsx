"use client";

import { Navbar } from "@/src/components/layout/Navbar";
import { Footer } from "@/src/components/layout/Footer";
import { CategoryTabs } from "@/src/components/layout/CategoryTabs";
import { ArticleCard } from "@/src/components/articles/ArticleCard";
import { SkeletonCard } from "@/src/components/common/SkeletonCard";
import { useTopHeadlines } from "@/src/hooks/useTopHeadlines";
import { useFiltersStore } from "@/src/store/filtersStore";
import { ErrorState } from "@/src/components/common/ErrorState";
import { EmptyState } from "@/src/components/common/EmptyState";

export default function Home() {
  const { category, country } = useFiltersStore();
  const { data, isLoading, isError, refetch } = useTopHeadlines({
    category: category || undefined,
    // Top-headlines always needs at least one param — default to 'us' if no country selected
    country: country || "us",
    pageSize: 20,
  });

  const articles = data?.articles || [];

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <main className="flex-1 container mx-auto px-4 py-8">
        <CategoryTabs />

        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <SkeletonCard className="sm:col-span-2 lg:col-span-2 h-full min-h-[400px]" />
            {[...Array(6)].map((_, i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        ) : isError ? (
          <ErrorState onRetry={() => refetch()} />
        ) : articles.length === 0 ? (
          <EmptyState />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {articles.map((article, index) => (
              <ArticleCard
                key={`${article.url}-${index}`}
                article={article}
                size={index === 0 ? "large" : "default"}
                className={
                  index === 0
                    ? "col-span-1 sm:col-span-2 lg:col-span-2 row-span-2"
                    : ""
                }
              />
            ))}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}

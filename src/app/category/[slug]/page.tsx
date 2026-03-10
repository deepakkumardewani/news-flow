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
import { useEffect, use } from "react";

export default function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const { country, setFilter } = useFiltersStore();

  useEffect(() => {
    setFilter("category", slug);
  }, [slug, setFilter]);

  const { data, isLoading, isError, refetch } = useTopHeadlines({
    category: slug,
    country,
    pageSize: 20,
  });

  const articles = data?.articles || [];

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="mb-6">
          <h1 className="text-3xl font-bold tracking-tight text-foreground capitalize">
            {slug} News
          </h1>
          <p className="text-muted-foreground mt-2">
            Latest breaking headlines in {slug}
          </p>
        </div>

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

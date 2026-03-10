"use client";

import { Navbar } from "@/src/components/layout/Navbar";
import { Footer } from "@/src/components/layout/Footer";
import { FilterSidebar } from "@/src/components/filters/FilterSidebar";
import { ArticleCard } from "@/src/components/articles/ArticleCard";
import { ArticleTable } from "@/src/components/articles/ArticleTable";
import { useNews } from "@/src/hooks/useNews";
import { useFiltersStore } from "@/src/store/filtersStore";
import { useUIStore } from "@/src/store/uiStore";
import { Button } from "@/src/components/ui/button";
import { LayoutGrid, List, SlidersHorizontal } from "lucide-react";
import { SortSelect } from "@/src/components/filters/SortSelect";
import { ErrorState } from "@/src/components/common/ErrorState";
import { EmptyState } from "@/src/components/common/EmptyState";
import { SkeletonCard } from "@/src/components/common/SkeletonCard";
import { useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";

function NewsContent() {
  const { viewMode, setViewMode, setSidebarOpen } = useUIStore();
  const searchParams = useSearchParams();

  const query = searchParams.get("q") || "";
  const language = searchParams.get("language") || "";
  const country = searchParams.get("country") || "";
  const category = searchParams.get("category") || "";
  const from = searchParams.get("from") || "";
  const to = searchParams.get("to") || "";
  const sortBy =
    (searchParams.get("sortBy") as
      | "publishedAt"
      | "relevancy"
      | "popularity") || "publishedAt";
  const sourcesParam = searchParams.get("sources") || "";
  const sources = sourcesParam ? sourcesParam.split(",") : [];
  const isTopHeadlines = searchParams.get("isTopHeadlines") === "true";

  useEffect(() => {
    useFiltersStore.setState({
      query,
      language,
      country,
      category,
      from,
      to,
      sortBy,
      sources,
      isTopHeadlines,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  // Build filter params respecting endpoint constraints:
  // /everything: supports q, language, from, to, sortBy, sources (NOT country/category)
  // /top-headlines: supports q, country, category (NOT language, from, to, sources)
  const newsFilters = isTopHeadlines
    ? {
        q: query || undefined,
        country: country || "us",
        category: category || undefined,
        isTopHeadlines: true,
      }
    : {
        q: query || "latest",
        language: language || undefined,
        from: from || undefined,
        to: to || undefined,
        sortBy,
        sources: sourcesParam || undefined,
        isTopHeadlines: false,
      };

  const { data, isLoading, isError, refetch } = useNews(newsFilters);

  const articles = data?.articles || [];

  return (
    <div className="flex flex-col h-[100dvh] overflow-hidden">
      <Navbar />

      <div className="flex-1 flex flex-col md:flex-row overflow-hidden relative">
        <FilterSidebar />

        <main className="flex-1 overflow-y-auto w-full flex flex-col">
          <div className="max-w-7xl mx-auto p-4 md:p-8 flex-1 w-full">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
              <div>
                <h1 className="text-2xl font-bold tracking-tight text-foreground">
                  Search Results
                </h1>
                {!isLoading && data?.totalResults !== undefined && (
                  <p className="text-muted-foreground text-sm mt-1">
                    Showing top results{" "}
                    {query ? (
                      <span className="font-medium">
                        for &quot;{query}&quot;
                      </span>
                    ) : (
                      ""
                    )}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2 sm:gap-4 self-stretch sm:self-auto">
                <Button
                  variant="outline"
                  size="sm"
                  className="md:hidden"
                  onClick={() => setSidebarOpen(true)}
                >
                  <SlidersHorizontal className="h-4 w-4 mr-2" />
                  Filters
                </Button>

                <SortSelect />

                <div className="flex items-center border rounded-md">
                  <Button
                    variant={viewMode === "grid" ? "secondary" : "ghost"}
                    size="icon"
                    className="h-9 w-9 rounded-none rounded-l-md"
                    onClick={() => setViewMode("grid")}
                    title="Grid View"
                  >
                    <LayoutGrid className="h-4 w-4" />
                  </Button>
                  <Button
                    variant={viewMode === "table" ? "secondary" : "ghost"}
                    size="icon"
                    className="h-9 w-9 rounded-none rounded-r-md"
                    onClick={() => setViewMode("table")}
                    title="Table View"
                  >
                    <List className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>

            {isError ? (
              <ErrorState onRetry={() => refetch()} />
            ) : viewMode === "table" ? (
              <ArticleTable data={articles} isLoading={isLoading} />
            ) : isLoading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {[...Array(9)].map((_, i) => (
                  <SkeletonCard key={i} />
                ))}
              </div>
            ) : articles.length === 0 ? (
              <EmptyState />
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 flex-1">
                {articles.map((article, i) => (
                  <ArticleCard key={`${article.url}-${i}`} article={article} />
                ))}
              </div>
            )}
          </div>
          <Footer />
        </main>
      </div>
    </div>
  );
}

export default function NewsPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center p-8 text-muted-foreground">
          Loading NewsFlow...
        </div>
      }
    >
      <NewsContent />
    </Suspense>
  );
}
